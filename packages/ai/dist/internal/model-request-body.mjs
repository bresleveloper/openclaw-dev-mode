// packages/ai/src/transports/model-request-body.ts
const REQUEST_BODY = Symbol("modelRequestBody");
const payloadObservers = /* @__PURE__ */ new WeakMap();
function markModelPayloadObserver(observer, wrapped, isObserver) {
	payloadObservers.set(observer, {
		wrapped,
		isObserver
	});
	return observer;
}
function hasMutableModelPayloadHook(hook) {
	if (hook === void 0) return false;
	const observer = payloadObservers.get(hook);
	return !observer || observer.isObserver?.() === false || hasMutableModelPayloadHook(observer.wrapped);
}
var ModelRequestJson = class ModelRequestJson {
	constructor(json) {
		this.json = json;
	}
	*members() {
		const object = this.json[0] === "{";
		if (!object && this.json[0] !== "[") return;
		let index = 1;
		let item = 0;
		const skipWhitespace = () => {
			while (index < this.json.length && " 	\r\n".includes(this.json.charAt(index))) index++;
		};
		while (index < this.json.length - 1) {
			skipWhitespace();
			if (index >= this.json.length - 1) break;
			let key = String(item++);
			if (object) {
				const end = this.valueEnd(index);
				const encodedKey = this.json.slice(index + 1, end - 1);
				key = encodedKey.includes("\\") ? JSON.parse(this.json.slice(index, end)) : encodedKey;
				index = end;
				skipWhitespace();
				index++;
			}
			skipWhitespace();
			const end = this.valueEnd(index);
			yield [key, new ModelRequestJson(this.json.slice(index, end))];
			index = end;
			skipWhitespace();
			index++;
		}
	}
	valueEnd(start) {
		let depth = 0;
		for (let index = start; index < this.json.length; index++) {
			const char = this.json[index];
			if (char === "\"") {
				let escaped;
				do {
					index = this.json.indexOf("\"", index + 1);
					if (index < 0) throw new SyntaxError("Unterminated JSON string in model request body");
					let slash = index - 1;
					while (this.json[slash] === "\\") slash--;
					escaped = (index - slash) % 2 === 0;
				} while (escaped);
				if (depth === 0) return index + 1;
			} else if (char === "{" || char === "[") depth++;
			else if (char === "}" || char === "]") {
				if (depth === 0) return index;
				depth--;
				if (depth === 0) return index + 1;
			} else if (depth === 0 && (char === "," || char === ":")) return index;
		}
		return this.json.length;
	}
};
function readSerializedModelRequestProperty(json, property) {
	let encoded;
	for (const [key, value] of new ModelRequestJson(json.trim()).members()) if (key === property) encoded = value;
	return encoded === void 0 ? void 0 : JSON.parse(encoded.json);
}
function modelRequestBodyState(options, inheritFrom) {
	const state = Reflect.get(options, REQUEST_BODY) ?? (inheritFrom && Reflect.get(inheritFrom, REQUEST_BODY)) ?? {};
	Reflect.set(options, REQUEST_BODY, state);
	return state;
}
function withModelRequestBodyBytes(options, fetch) {
	const state = modelRequestBodyState(options ?? {});
	state.reportsBytes = true;
	return (input, init) => {
		if (typeof init?.body === "string") state.onBytes?.(Buffer.byteLength(init.body, "utf8"));
		else if (init?.body instanceof Blob) state.onBytes?.(init.body.size);
		else if (init?.body instanceof Uint8Array) state.onBytes?.(init.body.byteLength);
		return fetch(input, init);
	};
}
function serializeModelRequestBody(payload, onSerializedPayload) {
	const json = JSON.stringify(payload);
	const request = json === void 0 ? void 0 : new ModelRequestJson(json);
	let stream = false;
	if (request?.json[0] === "{") {
		for (const [key, value] of request.members()) if (key === "stream") {
			stream = value.json === "true";
			break;
		}
	}
	if (onSerializedPayload) onSerializedPayload(json === void 0 ? void 0 : JSON.parse(json));
	return {
		body: new TextEncoder().encode(json),
		stream,
		json: request
	};
}
const encodedBodyStreams = /* @__PURE__ */ new WeakMap();
function markEncodedModelRequestBody(body, stream) {
	encodedBodyStreams.set(body, stream);
}
function encodedModelRequestBodyStream(body) {
	return typeof body === "object" && body !== null ? encodedBodyStreams.get(body) : void 0;
}
function prepareFinalModelRequestJson(options, finalizePayload) {
	if (!finalizePayload && (!options || !modelRequestBodyState(options).hasFinalPolicy)) return;
	const encode = prepareModelRequestBody(options, finalizePayload);
	return async (wireJson) => (await encode(JSON.parse(wireJson))).body;
}
function prepareModelRequestBody(options, finalizePayload, selectedProperty) {
	const state = options ? modelRequestBodyState(options) : {};
	state.enabled = true;
	return async (payload) => {
		let calls = 0;
		let active = true;
		let failed = false;
		let failure;
		const finalize = finalizePayload ? (value) => {
			if (!active || ++calls !== 1) throw new Error("Model request finalizer must run exactly once before encoding");
			try {
				return finalizePayload(value);
			} catch (error) {
				failed = true;
				failure = error;
				throw error;
			}
		} : void 0;
		let encoded;
		let serializedValue;
		try {
			let serializedBody;
			if (state.encode) {
				encoded = await state.encode(payload, finalize);
				serializedBody = encoded.body;
			} else {
				const serialized = serializeModelRequestBody(finalize ? finalize(payload) : payload);
				encoded = serialized;
				serializedBody = serialized.json?.json ?? "";
			}
			if (failed) throw failure;
			if (finalize && calls !== 1) throw new Error("Model request encoder did not apply its finalizer");
			if (selectedProperty) serializedValue = encoded.serializedFields && Object.hasOwn(encoded.serializedFields, selectedProperty) ? encoded.serializedFields[selectedProperty] : readSerializedModelRequestProperty(typeof serializedBody === "string" ? serializedBody : new TextDecoder().decode(serializedBody), selectedProperty);
		} finally {
			active = false;
		}
		const body = encoded.body;
		state.onBytes?.(body.byteLength);
		markEncodedModelRequestBody(body, encoded.stream);
		return {
			body,
			headers: { "content-type": "application/json" },
			...selectedProperty ? { serializedValue } : {}
		};
	};
}
export { encodedModelRequestBodyStream, hasMutableModelPayloadHook, markEncodedModelRequestBody, markModelPayloadObserver, modelRequestBodyState, prepareFinalModelRequestJson, prepareModelRequestBody, readSerializedModelRequestProperty, serializeModelRequestBody, withModelRequestBodyBytes };
