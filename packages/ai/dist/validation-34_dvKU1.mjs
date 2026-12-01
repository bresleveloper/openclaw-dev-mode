import { s as parseStrictFiniteNumber } from "./number-coercion-BO6bhGm6.mjs";
import { t as filterStringEntries } from "./string-normalization-CS77PHD3.mjs";
import "typebox/guard";
import { CheckContext, CheckSchema, Pointer, Stack } from "typebox/schema";
import { Compile } from "typebox/compile";
import { Convert, Errors } from "typebox/value";
// packages/normalization-core/src/json-schema.ts
/** Decode a local URI fragment before recognizing or splitting its JSON Pointer. */
function decodeLocalSchemaRefFragment(ref) {
	if (!ref.startsWith("#")) return;
	try {
		return decodeURIComponent(ref.slice(1));
	} catch {
		return;
	}
}
function decodeJsonPointerSegment(segment) {
	return segment.replaceAll("~1", "/").replaceAll("~0", "~");
}
/** Encoded slashes separate tokens; ~1 remains inside a single token. */
function parseLocalSchemaRefPointer(ref) {
	const fragment = decodeLocalSchemaRefFragment(ref);
	return fragment?.startsWith("/") ? fragment.slice(1).split("/").map(decodeJsonPointerSegment) : void 0;
}
// standalone-runtime-profile.mjs
let runtimeExecutionProfile;
function resolveRuntimeExecutionProfile(build) {
	return build?.mode === "aot" ? "embedded-aot" : "dynamic-execution";
}
/** Compiler bootstrap installs image facts before any application entry or worker executes. */
function getRuntimeExecutionProfile() {
	return runtimeExecutionProfile ??= resolveRuntimeExecutionProfile(globalThis.__openclawStandaloneBuildInfo);
}
// packages/llm-core/src/validation.ts
const validatorCache = /* @__PURE__ */ new WeakMap();
function isObjectBackedRecord(value) {
	return typeof value === "object" && value !== null;
}
function isJsonSchemaObject(value) {
	return isObjectBackedRecord(value);
}
function hasSchemaScope(schema) {
	return [
		"$id",
		"id",
		"$defs",
		"definitions"
	].some((key) => key in schema);
}
function resolveRootSchemaRef(schema, root) {
	const tokens = typeof schema.$ref === "string" ? parseLocalSchemaRefPointer(schema.$ref) : void 0;
	const [tableName, name] = tokens ?? [];
	if (!root || tokens?.length !== 2 || tableName !== "$defs" && tableName !== "definitions" || !name || hasSchemaScope(schema)) return;
	const table = tableName === "$defs" ? root.$defs : root.definitions;
	const target = table && Object.hasOwn(table, name) ? table[name] : void 0;
	return isJsonSchemaObject(target) && !hasSchemaScope(target) ? target : void 0;
}
function getSchemaTypes(initialSchema, root) {
	let schema = initialSchema;
	const seen = /* @__PURE__ */ new Set();
	while (schema.type === void 0 && !seen.has(schema)) {
		seen.add(schema);
		const target = resolveRootSchemaRef(schema, root);
		if (!target) break;
		schema = target;
	}
	if (typeof schema.type === "string") return [schema.type];
	return filterStringEntries(schema.type);
}
function matchesJsonType(value, type) {
	switch (type) {
		case "number": return typeof value === "number";
		case "integer": return typeof value === "number" && Number.isInteger(value);
		case "boolean": return typeof value === "boolean";
		case "string": return typeof value === "string";
		case "null": return value === null;
		case "array": return Array.isArray(value);
		case "object": return isObjectBackedRecord(value) && !Array.isArray(value);
		default: return false;
	}
}
function isValidatorSchema(value) {
	return isObjectBackedRecord(value);
}
function getSubSchemaValidator(schema, root) {
	if (!isValidatorSchema(schema)) return;
	try {
		return getValidator(schema, hasSchemaScope(schema) ? void 0 : root);
	} catch {
		return;
	}
}
function coercePrimitiveByType(value, type) {
	switch (type) {
		case "number":
		case "integer":
			if (value === null) return 0;
			if (typeof value === "string") {
				const parsed = parseStrictFiniteNumber(value);
				if (parsed !== void 0 && (type === "number" || Number.isSafeInteger(parsed))) return parsed;
			}
			if (typeof value === "boolean") return value ? 1 : 0;
			return value;
		case "boolean":
			if (value === null || value === "false" || value === 0) return false;
			if (value === "true" || value === 1) return true;
			return value;
		case "string":
			if (value === null) return "";
			if (typeof value === "number" || typeof value === "boolean") return String(value);
			return value;
		case "array":
		case "object":
			if (typeof value === "string" && value.trim() !== "") try {
				const parsed = JSON.parse(value);
				if (matchesJsonType(parsed, type)) return parsed;
			} catch {}
			return value;
		case "null":
			if (value === "" || value === 0 || value === false) return null;
			return value;
		default: return value;
	}
}
function coerceWithUnionSchema(value, schemas, root, refs) {
	for (const schema of schemas) if (getSubSchemaValidator(schema, root)?.Check(value)) return value;
	for (const schema of schemas) {
		const types = getSchemaTypes(schema, root);
		if (value !== null && types.length === 1 && types[0] === "null") continue;
		const coerced = coerceWithJsonSchema(structuredClone(value), schema, root, refs);
		if (getSubSchemaValidator(schema, root)?.Check(coerced)) return coerced;
	}
	return value;
}
function coerceWithJsonSchema(value, schema, contextRoot, refs) {
	if (!isJsonSchemaObject(schema)) return value;
	const root = "$id" in schema || "id" in schema || schema !== contextRoot && hasSchemaScope(schema) ? void 0 : contextRoot;
	let nextValue = value;
	const target = resolveRootSchemaRef(schema, root);
	if (target && !refs?.has(target)) {
		const nextRefs = new Set(refs);
		nextRefs.add(target);
		nextValue = coerceWithJsonSchema(nextValue, target, root, nextRefs);
	}
	if (Array.isArray(schema.allOf)) for (const nested of schema.allOf) nextValue = coerceWithJsonSchema(nextValue, nested, root, refs);
	for (const keyword of ["anyOf", "oneOf"]) if (Array.isArray(schema[keyword])) nextValue = coerceWithUnionSchema(nextValue, schema[keyword], root, refs);
	const schemaTypes = getSchemaTypes(schema, root);
	const matchesUnionMember = schemaTypes.length > 1 && schemaTypes.some((schemaType) => matchesJsonType(nextValue, schemaType));
	if (schemaTypes.length > 0 && !matchesUnionMember) for (const schemaType of schemaTypes) {
		if (schemaType === "null" && nextValue !== null && schemaTypes.length > 1) continue;
		const candidate = coercePrimitiveByType(nextValue, schemaType);
		if (candidate !== nextValue) {
			nextValue = candidate;
			break;
		}
	}
	if (schemaTypes.includes("object") && isObjectBackedRecord(nextValue) && !Array.isArray(nextValue)) {
		const properties = schema.properties;
		const propertyKeys = properties ? Object.keys(properties) : [];
		if (properties) {
			for (const [key, propertySchema] of Object.entries(properties)) if (key in nextValue) nextValue[key] = coerceWithJsonSchema(nextValue[key], propertySchema, root);
		}
		if (schema.additionalProperties && isJsonSchemaObject(schema.additionalProperties)) {
			const definedKeys = new Set(propertyKeys);
			for (const [key, propertyValue] of Object.entries(nextValue)) if (!definedKeys.has(key)) nextValue[key] = coerceWithJsonSchema(propertyValue, schema.additionalProperties, root);
		}
	}
	if (schemaTypes.includes("array") && Array.isArray(nextValue)) {
		const items = schema.items;
		if (!isJsonSchemaObject(items)) return nextValue;
		for (let index = 0; index < nextValue.length; index++) {
			const itemSchema = Array.isArray(items) ? items[index] : items;
			if (itemSchema) nextValue[index] = coerceWithJsonSchema(nextValue[index], itemSchema, root);
		}
	}
	return nextValue;
}
function getValidator(schema, root) {
	const scope = root ?? schema;
	let validators = validatorCache.get(scope);
	const cached = validators?.get(schema);
	if (cached) return cached;
	const scopedSchema = root && root !== schema ? {
		$defs: root.$defs,
		definitions: root.definitions,
		allOf: [schema]
	} : schema;
	let validator;
	if (getRuntimeExecutionProfile() === "embedded-aot") {
		const stack = Stack({}, scopedSchema);
		validator = {
			Check: (value) => CheckSchema(stack, new CheckContext(), scopedSchema, value),
			Convert: (value) => Convert(scopedSchema, value),
			Errors: (value) => Errors(scopedSchema, value)
		};
	} else validator = Compile(scopedSchema);
	if (!validators) {
		validators = /* @__PURE__ */ new WeakMap();
		validatorCache.set(scope, validators);
	}
	validators.set(schema, validator);
	return validator;
}
function formatValidationPath(error) {
	const path = Pointer.Indices(error.instancePath).join(".").replace(/\//g, ".");
	if (error.keyword === "required") {
		const requiredProperty = error.params.requiredProperties?.[0];
		if (requiredProperty) return path ? `${path}.${requiredProperty}` : requiredProperty;
	}
	return path || "root";
}
/** Finds the target tool and validates/coerces a model-emitted tool call. */
function validateToolCall(tools, toolCall) {
	const tool = tools.find((t) => t.name === toolCall.name);
	if (!tool) throw new Error(`Tool "${toolCall.name}" not found`);
	return validateToolArguments(tool, toolCall);
}
/** Explains a string sent where the schema wants an object or array, including its JSON parse error. */
function describeStringForContainer(args, error) {
	if (error.keyword !== "type") return "";
	const expected = error.params.type;
	if (!(Array.isArray(expected) ? expected : [expected]).some((type) => type === "object" || type === "array")) return "";
	const value = Pointer.Get(args, error.instancePath);
	if (typeof value !== "string") return "";
	try {
		JSON.parse(value);
		return " (received a JSON string; pass the value itself, not a string)";
	} catch (parseError) {
		return ` (received a string that is not valid JSON: ${String(parseError)}; pass the value itself, not a string)`;
	}
}
/** Lists each tool argument validation error as "  - path: message", one per line. */
function formatToolArgumentErrors(errors, args) {
	return Array.from(errors, (error) => `  - ${formatValidationPath(error)}: ${error.message}${describeStringForContainer(args, error)}`).join("\n") || "Unknown validation error";
}
function introducesNullValue(previous, converted) {
	if (converted === null) return previous !== null;
	if (!isObjectBackedRecord(previous) || !isObjectBackedRecord(converted)) return false;
	return Object.entries(converted).some(([key, value]) => introducesNullValue(previous[key], value));
}
/** Validates tool arguments against TypeBox or plain JSON-schema parameters. */
function validateToolArguments(tool, toolCall) {
	const args = structuredClone(toolCall.arguments);
	const validator = getValidator(tool.parameters);
	if (isJsonSchemaObject(tool.parameters)) {
		const coerced = coerceWithJsonSchema(args, tool.parameters, tool.parameters);
		if (coerced !== args) {
			if (isObjectBackedRecord(args) && isObjectBackedRecord(coerced)) {
				for (const key of Object.keys(args)) delete args[key];
				Object.assign(args, coerced);
			} else return validator.Check(coerced) ? coerced : args;
		}
	}
	if (validator.Check(args)) return args;
	const converted = validator.Convert(structuredClone(args));
	if (!introducesNullValue(args, converted) && validator.Check(converted)) return converted;
	const errors = formatToolArgumentErrors(validator.Errors(args), args);
	throw new Error(`Validation failed for tool "${toolCall.name}":\n${errors}\n\nReceived arguments:\n${JSON.stringify(toolCall.arguments, null, 2)}`);
}
export { parseLocalSchemaRefPointer as i, validateToolArguments as n, validateToolCall as r, formatToolArgumentErrors as t };
