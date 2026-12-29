import { o as clampTimerTimeoutMs } from "./number-coercion-6oMkiEUS.mjs";
import { types } from "node:util";
// packages/ai/src/utils/stream-first-event-timeout.ts
function getFirstStreamEventTimeoutMs(options) {
	return options?.firstEventTimeoutMs;
}
function getFirstStreamEventTimeoutHandler(options) {
	return options?.onFirstEventTimeout;
}
function formatOptionalField(name, value) {
	return value ? ` ${name}=${value}` : "";
}
function createFirstStreamEventTimeoutError(context) {
	const stage = context.stage ? `${context.stage} ` : "";
	const details = [
		formatOptionalField("provider", context.provider),
		formatOptionalField("api", context.api),
		formatOptionalField("model", context.model)
	].join("");
	return Object.assign(/* @__PURE__ */ new Error(`${stage}HTTP stream opened but did not deliver a first SSE event within ${context.timeoutMs}ms after streaming headers (first-event timeout).${details}` + (context.hint ? ` ${context.hint}` : "")), { name: "FirstStreamEventTimeoutError" });
}
function createFirstStreamEventAbortController(parentSignal) {
	const controller = new AbortController();
	const abortFromParent = () => {
		controller.abort(parentSignal?.reason);
	};
	if (parentSignal?.aborted) abortFromParent();
	else parentSignal?.addEventListener("abort", abortFromParent, { once: true });
	return {
		signal: controller.signal,
		abort(reason) {
			controller.abort(reason);
		},
		dispose() {
			parentSignal?.removeEventListener("abort", abortFromParent);
		}
	};
}
function withFirstStreamEventTimeout(stream, context) {
	const timeoutMs = clampTimerTimeoutMs(context.timeoutMs);
	if (timeoutMs === void 0 || context.timeoutMs <= 0) return stream;
	const timeoutContext = {
		...context,
		timeoutMs
	};
	return { [Symbol.asyncIterator]() {
		let source;
		let closed = false;
		let active;
		let tail;
		function enqueue(operation) {
			const previous = tail;
			const request = Promise.withResolvers();
			tail = request;
			if (previous) {
				const start = () => {
					active = request;
					operation();
				};
				previous.promise.then(start, start);
			} else {
				active = request;
				operation();
			}
			return request.promise;
		}
		function release() {
			if (active === tail) tail = void 0;
			return active;
		}
		function close() {
			if (!closed) {
				closed = true;
				source?.return?.().catch(() => void 0);
			}
		}
		function fail(error) {
			let rejection = error;
			try {
				close();
			} catch (closeError) {
				rejection = closeError;
			}
			release().reject(rejection);
		}
		function finish(value) {
			closed = true;
			release().resolve({
				done: true,
				value
			});
		}
		async function readFirst(iterator) {
			let timer;
			try {
				return await new Promise((resolve, reject) => {
					timer = setTimeout(() => {
						const timeoutError = createFirstStreamEventTimeoutError(timeoutContext);
						timeoutContext.onTimeout?.(timeoutError);
						reject(timeoutError);
						timeoutContext.abort?.(timeoutError);
					}, timeoutMs);
					timer.unref?.();
					iterator.next().then(resolve, reject);
				});
			} finally {
				clearTimeout(timer);
			}
		}
		async function read() {
			if (closed) {
				finish();
				return;
			}
			try {
				let result;
				if (source) result = await source.next();
				else {
					source = stream[Symbol.asyncIterator]();
					result = await readFirst(source);
				}
				if (result.done) {
					finish();
					return;
				}
				let value = result.value;
				if (types.isPromise(value)) value = await value;
				else if (typeof value === "object" && value !== null || typeof value === "function") {
					const then = Reflect.get(value, "then");
					if (typeof then === "function") {
						const receiver = value;
						const pending = Promise.withResolvers();
						queueMicrotask(() => {
							try {
								Reflect.apply(then, receiver, [pending.resolve, pending.reject]);
							} catch (error) {
								pending.reject(error);
							}
						});
						value = await pending.promise;
					}
				}
				release().resolve({
					done: false,
					value
				});
			} catch (error) {
				fail(error);
			}
		}
		const startRead = () => {
			read();
		};
		async function end(value) {
			try {
				const resolved = await value;
				close();
				finish(resolved);
			} catch (error) {
				fail(error);
			}
		}
		const iterator = {
			[Symbol.asyncIterator]() {
				return this;
			},
			next() {
				return enqueue(startRead);
			},
			return(value) {
				return enqueue(() => {
					end(value);
				});
			},
			throw(error) {
				return enqueue(() => fail(error));
			},
			async [Symbol.asyncDispose]() {
				await iterator.return?.();
			}
		};
		return iterator;
	} };
}
export { withFirstStreamEventTimeout as a, getFirstStreamEventTimeoutMs as i, createFirstStreamEventTimeoutError as n, getFirstStreamEventTimeoutHandler as r, createFirstStreamEventAbortController as t };
