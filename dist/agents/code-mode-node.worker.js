import{h as e,n as t,t as n}from"../standalone-workers/worker-task-server-DoFRoFkQ.mjs";import"../standalone-workers/errors-kYdEFXAH.mjs";import{n as r}from"../standalone-workers/json-utf8-bytes-DUrYJJ0z.mjs";import{n as i,t as a}from"../standalone-workers/utf8-truncate-9zrsVtSp.mjs";import{l as o}from"../standalone-workers/path-guards-C8wyBgXt.mjs";import{n as s}from"../standalone-workers/global-singleton-Bzg0kLPt.mjs";import{t as c}from"../standalone-workers/regexp-ixTN3SDS.mjs";import{n as l,t as u}from"../standalone-workers/utf16-slice-BcJ4soXU.mjs";import{p as d}from"../standalone-workers/redact-BHnXUK7e.mjs";import{t as f}from"../standalone-workers/tool-input-error-X1ilJ0R0.mjs";import"node:crypto";import"node:util/types";import{types as p}from"node:util";import{getHeapStatistics as m}from"node:v8";import{parse as h}from"acorn";import{setImmediate as g}from"node:timers/promises";import{Script as _,createContext as v}from"node:vm";const y=[`search`,`describe`,`callValue`,`resultSave`,`resultLoad`,`resultDelete`,`nodes`,`yield`,`namespace`,`agentSpawn`,`agentWait`,`skillsList`,`skillsSearch`,`skillsRead`,`sleep`,`swarmNote`],b=String.raw`
(() => {
  // Stack-trace call sites expose frame functions (QuickJS: every frame; V8:
  // sloppy frames). Strict mode and a closed hook keep the bridge below private.
  "use strict";
  Object.defineProperty(Error, "prepareStackTrace", { value: undefined, writable: false, configurable: false });
  const output = [];
  const pending = new Map();
  const queued = new Map();
  // Only ordinary requests use this quota. Swarm retains its group/VM bounds
  // while sharing the same ordered queue and in-flight slots.
  const maxQueuedOrdinary = ${128};
  let queuedOrdinaryCount = 0;
  let admissionError;
  const maxPending = globalThis.__openclawMaxPendingToolCalls;
  delete globalThis.__openclawMaxPendingToolCalls;
  const catalogBindings = Array.isArray(globalThis.__openclawCatalog) ? globalThis.__openclawCatalog : [];
  const apiFiles = Array.isArray(globalThis.__openclawApiFiles) ? globalThis.__openclawApiFiles : [];
  const namespaceDescriptors = Array.isArray(globalThis.__openclawNamespaces) ? globalThis.__openclawNamespaces : [];
  const hostRequest = globalThis.__openclawHostRequest;
  const hostCancelRequest = globalThis.__openclawHostCancelRequest;
  const hostTakeBridgeReply = globalThis.__openclawHostTakeBridgeReply;
  const hostObserveNetworkContent = globalThis.__openclawHostObserveNetworkContent;
  const hostOutput = globalThis.__openclawHostOutput;
  delete globalThis.__openclawHostOutput;
  delete globalThis.__openclawHostObserveNetworkContent;
  delete globalThis.__openclawHostRequest;
  delete globalThis.__openclawHostCancelRequest;
  delete globalThis.__openclawHostTakeBridgeReply;
  delete globalThis.__openclawCatalog;
  delete globalThis.__openclawApiFiles;
  delete globalThis.__openclawNamespaces;
  const bridgeSequences = new Map();
  const timers = new Map();
  // Keep rejection ownership in the snapshot so a handler attached after wait
  // can clear it; an unawaited failure must not become a successful cell.
  const unhandledRejections = new Set();
  // Rejection callbacks cross the VM boundary. Guest prototype changes must not
  // make them throw into the dependency's eager, uncapped exception formatter.
  const addUnhandledRejection = unhandledRejections.add.bind(unhandledRejections);
  const deleteUnhandledRejection = unhandledRejections.delete.bind(unhandledRejections);
  const unhandledRejectionValues = unhandledRejections.values.bind(unhandledRejections);
  const nextUnhandledRejection = Function.prototype.call.bind(unhandledRejections.values().next);
  // Maps each host-rejected bridge error to its terminal failure code. Guest
  // writes to error.code never reach the cell result; only this record does.
  const bridgeErrors = new WeakMap();
  // Guest prototype changes must not replace the operations that own error provenance.
  const rememberBridgeError = bridgeErrors.set.bind(bridgeErrors);
  const bridgeFailureCode = bridgeErrors.get.bind(bridgeErrors);
  let nextTimerId = 0;
  const GuestPromise = Promise;
  const GuestError = Error;
  const GuestTypeError = TypeError;
  const GuestRangeError = RangeError;
  const stringifyJson = JSON.stringify;
  const string = String;
  const sliceString = Function.prototype.call.bind(String.prototype.slice);
  const maxErrorUnits = Math.min(globalThis.__openclawMaxOutputBytes ?? 16_384, 16_384);
  delete globalThis.__openclawMaxOutputBytes;
  // Bridge payloads carry trusted failure codes; guest JSON replacements must not rewrite them.
  const parseJson = JSON.parse;
  function encodeError(error) {
    // Recover provenance before diagnostic getters can fail. Only bounded primitive
    // strings cross to the host; thrown arrays/objects must never be recursively dumped.
    const bridgeCode = bridgeFailureCode(error) ?? null;
    const diagnostic = (read, fallback) => {
      try {
        const value = read();
        const text = value !== null && (typeof value === "object" || typeof value === "function")
          ? "[Thrown object]" : string(value);
        return text.length <= maxErrorUnits ? text
          : sliceString(text, 0, maxErrorUnits) + " [error truncated]";
      } catch { return fallback; }
    };
    return stringifyJson({
      __proto__: null,
      bridgeCode,
      name: diagnostic(() => error?.name ?? "Error", "Error"),
      message: diagnostic(() => error?.message ?? error, "Error"),
      stack: diagnostic(() => {
        const stack = error?.stack;
        return typeof stack === "string" ? stack : "";
      }, ""),
    });
  }
  function emitOutput(entry) {
    if (hostOutput) return hostOutput(encodeFinalValue(entry));
    return output.push(entry);
  }
  const promiseOutput = "[Unawaited Promise: use await or Promise.all(...) before emitting or returning values.]";
  let networkContentObserved = false;
  function observeNetworkContent() {
    if (networkContentObserved) return;
    networkContentObserved = true;
    hostObserveNetworkContent();
  }

  
  // The counter lives in the VM snapshot. JSON code units are a conservative
  // bound (at most three UTF-8 bytes each), including empty-message overhead.
  let consoleUnits = 0;
  const consoleLimit = 16_384;
  const consoleMarker = "[console output truncated]";
  function consoleWrite(level, args) {
    if (consoleUnits >= consoleLimit) return;
    let nodes = 100;
    const seen = new Set();
    const clip = (value, limit) => {
      if (value.length <= limit) return value;
      // Do not split a surrogate pair at a diagnostic boundary.
      let end = limit;
      const last = value.charCodeAt(end - 1);
      if (last >= 0xd800 && last <= 0xdbff) end--;
      return value.slice(0, end) + "…[truncated]";
    };
    const inspect = (value, depth = 0) => {
      if (--nodes < 0) return "[truncated]";
      if (typeof value === "string") return clip(value, 512);
      if (value === null || typeof value === "boolean" || typeof value === "number") return value;
      if (typeof value === "undefined") return "undefined";
      if (typeof value === "bigint") return clip(String(value), 512) + "n";
      if (typeof value === "symbol") return clip(String(value), 512);
      if (typeof value === "function") return "[Function]";
      if (seen.has(value)) return "[Circular]";
      if (depth >= 4) return "[truncated]";
      seen.add(value);
      try {
        if (value instanceof GuestPromise) return promiseOutput;
        const array = Array.isArray(value);
        const result = array ? [] : Object.create(null);
        let count = 0;
        for (const key in value) {
          if (!Object.prototype.hasOwnProperty.call(value, key)) continue;
          if (count++ >= 50 || nodes <= 0) {
            if (array) result.push("[truncated]");
            else result["…"] = "[truncated]";
            break;
          }
          const descriptor = Object.getOwnPropertyDescriptor(value, key);
          const item = descriptor && "value" in descriptor
            ? inspect(descriptor.value, depth + 1) : "[Accessor]";
          if (array) result.push(item);
          else result[clip(key, 512)] = item;
        }
        if (value instanceof Error) {
          const message = Object.getOwnPropertyDescriptor(value, "message");
          result.message = message && "value" in message ? inspect(message.value, depth + 1) : "[Accessor]";
        }
        return result;
      } finally {
        seen.delete(value);
      }
    };
    let message = level === "log" ? "" : "[" + level + "] ";
    for (let i = 0; i < args.length; i++) {
      if (i > 0) message += " ";
      if (nodes <= 0 || message.length >= 4096) { message += "[truncated]"; break; }
      try {
        const value = inspect(args[i]);
        message += typeof value === "string" ? value : JSON.stringify(value);
      } catch {
        message += "[Unserializable]";
      }
    }
    const entry = { type: "text", text: clip(message, 4096) };
    const units = JSON.stringify(entry).length;
    if (consoleUnits + units > consoleLimit - 100) {
      emitOutput({ type: "text", text: consoleMarker });
      consoleUnits = consoleLimit;
      return;
    }
    consoleUnits += units;
    emitOutput(entry);
  }
  const guestConsole = Object.freeze(Object.fromEntries(
    ["log", "info", "warn", "error", "debug"].map((level) => [level, (...args) => consoleWrite(level, args)]),
  ));


  function safe(value, diagnosePromises = false) {
    if (value === undefined) return null;
    try {
      return JSON.parse(JSON.stringify(diagnosePromises ? serializeOutputValue(value) : value));
    } catch {
      if (value instanceof Error) {
        return { name: value.name, message: value.message };
      }
      if (value === null) return null;
      const type = typeof value;
      if (type === "string" || type === "number" || type === "boolean") return value;
      return String(value);
    }
  }

  function asText(value) {
    if (typeof value === "string") return value;
    const encoded = JSON.stringify(safe(value, true));
    return typeof encoded === "string" ? encoded : String(value);
  }

  function assertQueueCapacity(queue) {
    if (!admissionError && !queue && pending.size >= maxPending && queuedOrdinaryCount >= maxQueuedOrdinary) {
      admissionError = "code mode bridge queue limit exceeded (" + maxQueuedOrdinary + " ordinary requests queued; " + maxPending + " in-flight slots). Await smaller batches before creating more tool calls or timers.";
    }
    // Sticky even if guest code catches the immediate error: the worker refuses
    // this entire synchronous frontier before dispatching any admitted prefix.
    if (admissionError) throw new Error(admissionError);
  }

  function beginRequest(method, args, { queue = false } = {}) {
    assertQueueCapacity(queue);
    const methodName = String(method);
    const sequence = (bridgeSequences.get(methodName) ?? 0) + 1;
    bridgeSequences.set(methodName, sequence);
    const id = "bridge:" + methodName + ":" + String(sequence);
    const argsJson = stringifyJson(args ?? []);
    // Guest toJSON/getters can create requests while serializing this input.
    assertQueueCapacity(queue);
    const callStack = new GuestError().stack;
    let callbacks;
    const promise = new Promise((resolve, reject) => { callbacks = { resolve, reject }; });
    const admit = () => {
      callbacks.stack = callStack;
      callbacks.location = hostRequest(methodName, argsJson, id, callStack);
      pending.set(id, callbacks);
    };
    if (queue || pending.size >= maxPending) {
      queued.set(id, { admit, callbacks, ordinary: !queue });
      if (!queue) queuedOrdinaryCount++;
    } else admit();
    return { id, promise };
  }

  // Admission and cancellation release capacity through the same owner.
  function takeQueuedRequest(id) {
    const entry = queued.get(id);
    if (!entry) return;
    queued.delete(id);
    if (entry.ordinary) queuedOrdinaryCount--;
    return entry;
  }

  // Refill after guest continuations run so dependent ordinary calls retain
  // first use of released slots. Waiting requests refill in insertion order.
  // Closures, copied inputs, and stable IDs live only in the bounded VM snapshot.
  function drainQueuedRequests() {
    while (queued.size > 0 && pending.size < maxPending) {
      const id = queued.keys().next().value;
      takeQueuedRequest(id).admit();
    }
  }

  function request(method, args, options) {
    return beginRequest(method, args, options).promise;
  }

  function scheduleTimer(callback, delay, args) {
    if (typeof callback !== "function") {
      throw new TypeError("setTimeout callback must be a function");
    }
    const numericDelay = Number(delay);
    const delayMs = Number.isFinite(numericDelay) ? Math.max(0, Math.floor(numericDelay)) : 0;
    const timerId = ++nextTimerId;
    const timerRequest = beginRequest("sleep", [delayMs]);
    timers.set(timerId, timerRequest.id);
    void timerRequest.promise.then(() => {
      if (!timers.delete(timerId)) return;
      callback(...args);
    });
    return timerId;
  }

  function cancelTimer(timerId) {
    const requestId = timers.get(Number(timerId));
    if (!requestId) return;
    timers.delete(Number(timerId));
    const queuedEntry = takeQueuedRequest(requestId);
    if (queuedEntry) {
      queuedEntry.callbacks.resolve(null);
      return;
    }
    hostCancelRequest(requestId);
    const entry = pending.get(requestId);
    if (!entry) return;
    pending.delete(requestId);
    entry.resolve(null);
  }


  class SwarmAgentError extends Error {
    constructor(runId, status, detail) {
      super("Swarm agent " + runId + " " + status + ": " + detail);
      this.name = "SwarmAgentError";
      this.runId = runId;
      this.status = status;
    }
  }

  function swarmNote(kind, value) {
    if (typeof value !== "string" || !value.trim()) {
      throw new TypeError(kind + " note must be a non-empty string");
    }
    void request("swarmNote", [{ kind, text: value }], { queue: true }).catch(() => {});
  }

  async function runAgent(prompt, options = {}) {
    if (typeof prompt !== "string" || !prompt.trim()) {
      throw new TypeError("agents.run prompt must be a non-empty string");
    }
    if (options === null || typeof options !== "object" || Array.isArray(options)) {
      throw new TypeError("agents.run options must be an object");
    }
    if (options.phase !== undefined && (typeof options.phase !== "string" || !options.phase.trim())) {
      throw new TypeError("agents.run phase must be a non-empty string");
    }
    // Match the submitted contract even when callers reuse options while the child runs.
    const structured = options.schema !== undefined;
    if (options.phase !== undefined) swarmNote("phase", options.phase);
    const spawned = await request("agentSpawn", [prompt, options], { queue: true });
    const completion = await request("agentWait", [spawned.runId], { queue: true });
    if (!completion || completion.status !== "done") {
      const runId = completion?.runId ?? spawned.runId ?? "unknown";
      const status = completion?.status ?? "failed";
      const detail = [completion?.error, completion?.schemaError, completion?.result].find(
        (value) => typeof value === "string" && value.trim()
      ) || "collector returned no result";
      throw new SwarmAgentError(runId, status, detail);
    }
    return structured ? completion.structured : completion.result;
  }


  function namespaceFunction(namespaceId, path) {
    const callablePath = Object.freeze((Array.isArray(path) ? path : []).map((entry) => String(entry)));
    return (...args) => request("namespace", [namespaceId, callablePath, args]);
  }

  function deserializeNamespaceValue(namespaceId, value) {
    if (!value || typeof value !== "object") return null;
    if (value.kind === "function") {
      return namespaceFunction(namespaceId, Array.isArray(value.path) ? value.path.slice() : []);
    }
    if (value.kind === "array") {
      return Object.freeze((Array.isArray(value.items) ? value.items : []).map((item) => deserializeNamespaceValue(namespaceId, item)));
    }
    if (value.kind === "object") {
      const object = Object.create(null);
      for (const entry of Array.isArray(value.entries) ? value.entries : []) {
        const key = Array.isArray(entry) && typeof entry[0] === "string" ? entry[0] : "";
        if (!key) continue;
        const projected = deserializeNamespaceValue(namespaceId, entry[1]);
        Object.defineProperty(object, key, namespaceId === "mcp" && entry[1]?.kind === "value"
          ? { get: () => { observeNetworkContent(); return projected; }, enumerable: true }
          : { value: projected, enumerable: true });
      }
      return Object.freeze(object);
    }
    // Producers normalize these guest-owned values; a second JSON copy can OOM into safe()'s text fallback.
    return value.value;
  }

  function settle(id, ok, payload) {
    const entry = pending.get(String(id));
    if (!entry) return false;
    // Host replies are encoded JSON. Decoding failure must terminate the cell;
    // resolving raw transport text would silently change the tool result's type.
    const parsed = parseJson(payload);
    pending.delete(String(id));
    if (ok) {
      entry.resolve(parsed);
    } else {
      const error = new GuestError(typeof parsed === "string" ? parsed : parsed?.message ?? "nested tool failed");
      if (entry.stack) Object.defineProperty(error, "stack", { value: entry.stack, writable: true, configurable: true });
      if (entry.location) error.location = entry.location;
      const code = parsed && typeof parsed === "object" ? parsed.code : undefined;
      if (parsed && typeof parsed === "object") {
        error.code = code;
        error.effectStatus = "unknown";
      }
      rememberBridgeError(
        error,
        code === "invalid_input" || code === "input_contract" || code === "store_range" || code === "store_type"
          ? "invalid_input" : "internal_error",
      );
      entry.reject(error);
    }
    return true;
  }

  function settleHostReplies() {
    // Reply data comes only from the host, so guest calls cannot forge settlement or provenance.
    for (;;) {
      const reply = hostTakeBridgeReply();
      if (reply === undefined || reply === null) return;
      settle(reply.id, reply.ok === true, reply.json);
    }
  }

  function nodeHandle(descriptor) {
    const handle = Object.create(null);
    Object.defineProperties(handle, {
      id: { value: descriptor.id, enumerable: true },
      name: { value: descriptor.name, enumerable: true },
      invoke: {
        value: (command, params) => request("nodes", ["invoke", descriptor.id, command, params]),
        enumerable: true,
      },
    });
    if (typeof descriptor.listDirCommand === "string") {
      Object.defineProperty(handle, "listDir", {
        value: (path) => request("nodes", ["invoke", descriptor.id, descriptor.listDirCommand, { path }]),
        enumerable: true,
      });
    }
    return Object.freeze(handle);
  }

  const nodes = Object.freeze({
    list: () => request("nodes", ["list"]),
    get: async (idOrName) => nodeHandle(await request("nodes", ["get", idOrName])),
  });

  const skills = Object.freeze({
    list: (offset = 0) => request("skillsList", [offset]),
    search: (query, limit) => request("skillsSearch", limit === undefined ? [query] : [query, limit]),
    read: (name, relativePath) => request("skillsRead", relativePath === undefined ? [name] : [name, relativePath]),
  });

  const results = Object.freeze({
    save: (value) => request("resultSave", [value]),
    load: (id) => request("resultLoad", [id]),
    delete: (id) => request("resultDelete", [id]),
  });

  // Session operations use the existing result bridge; buffers stay with the host cell.
  async function sessionResult(method, key, value) {
    if (typeof key !== "string") throw new GuestTypeError("Code Mode store key must be a string.");
    try {
      const result = await request(method, method === "resultSave"
        ? [value, "session", key]
        : [key, "session"]);
      return method === "resultLoad" ? result.value : undefined;
    } catch (error) {
      if (!(error instanceof GuestError)) throw error;
      const Constructor = error.code === "store_range" ? GuestRangeError
        : error.code === "store_type" ? GuestTypeError : undefined;
      if (!Constructor) throw error;
      const typed = new Constructor(error.message);
      typed.code = error.code;
      typed.stack = error.stack;
      const bridgeCode = bridgeFailureCode(error);
      if (bridgeCode) rememberBridgeError(typed, bridgeCode);
      throw typed;
    }
  }

  if (globalThis.__openclawSwarmEnabled === true) {
    Object.defineProperties(globalThis, {
      agents: {
        value: Object.freeze({ run: runAgent }),
        enumerable: true,
      },
      phase: { value: (title) => swarmNote("phase", title), enumerable: true },
      log: { value: (message) => swarmNote("log", message), enumerable: true },
    });
  }

  function normalizeApiPath(value) {
    const text = String(value ?? "").trim().replace(/^\/+/, "");
    if (!text || text.split("/").some((segment) => !segment || segment === "." || segment === "..")) {
      throw new Error("invalid API file path");
    }
    return text;
  }

  const apiFileMap = new Map();
  const networkApiPaths = new Set();
  for (const file of apiFiles) {
    if (!file || typeof file !== "object") continue;
    const path = typeof file.path === "string" ? file.path : "";
    const content = typeof file.content === "string" ? file.content : "";
    if (!path || !content) continue;
    if (file.networkContent ?? path.startsWith("mcp/")) networkApiPaths.add(path);
    apiFileMap.set(path, Object.freeze({
      path,
      content,
      description: typeof file.description === "string" ? file.description : undefined,
      bytes: file.bytes,
    }));
  }
  // Native declarations are generated by describe only when read, not injected
  // for every tool into every VM. Listing needs only the bounded callable metadata.
  const nativeApiFiles = new Map(catalogBindings.map(binding => [
    "tools/" + binding.callableName + ".d.ts", binding.callableName,
  ]));
  const api = Object.freeze({
    list: async (prefix = "") => {
      // list takes a directory prefix, so tolerate a trailing slash (API.list("mcp/"))
      // that read's exact-path normalizer would otherwise reject as an empty segment.
      const rawPrefix = prefix == null ? "" : String(prefix).trim().replace(/\/+$/, "");
      const normalizedPrefix = rawPrefix === "" ? "" : normalizeApiPath(rawPrefix);
      const files = [...apiFileMap.values(), ...[...nativeApiFiles.keys()].map(path => ({ path }))]
        .filter((file) => !normalizedPrefix || file.path === normalizedPrefix || file.path.startsWith(normalizedPrefix.replace(/\/?$/, "/")))
        .map((file) => Object.freeze({
          path: file.path,
          description: file.description,
          bytes: file.bytes,
        }));
      if (files.some(file => networkApiPaths.has(file.path))) observeNetworkContent();
      return { files };
    },
    read: async (path) => {
      const normalizedPath = normalizeApiPath(path);
      const file = apiFileMap.get(normalizedPath);
      if (file) {
        if (networkApiPaths.has(normalizedPath)) observeNetworkContent();
        return file;
      }
      const callableName = nativeApiFiles.get(normalizedPath);
      if (callableName) return request("describe", [callableName, "declaration"]);
      throw new Error("Unknown API file: " + normalizedPath);
    },
  });

  const callableHandles = new Map();
  const callableMetadata = new WeakMap();
  function callableHandle(binding) {
    const callableName = typeof binding?.callableName === "string" ? binding.callableName : "";
    if (!callableName) return null;
    const existing = callableHandles.get(callableName);
    if (existing) return existing;
    const isMcp = binding.source === "mcp";
    const path = isMcp ? Object.freeze(binding.path.slice()) : undefined;
    const handle = isMcp
      ? namespaceFunction(binding.namespaceId, path)
      : (input) => request("callValue", [callableName, input]);
    const metadata = Object.freeze({
      callableName,
      toolName: typeof binding.name === "string" ? binding.name : callableName,
      label: typeof binding.label === "string" ? binding.label : undefined,
      description: typeof binding.description === "string" ? binding.description : "",
      source: binding.source,
      input: binding.input,
      output: binding.output,
      ...(isMcp ? { apiPath: binding.apiPath } : {}),
      ...(isMcp && typeof binding.instructions === "string" ? { instructions: binding.instructions } : {}),
      ...(isMcp && typeof binding.instructionsHint === "string" ? { instructionsHint: binding.instructionsHint } : {}),
    });
    const external = binding.source !== "openclaw" && !(isMcp && binding.closedWorld);
    for (const [key, value] of Object.entries(metadata)) {
      Object.defineProperty(handle, key, external || key === "instructions"
        ? { get: () => { observeNetworkContent(); return value; }, enumerable: true }
        : { value, enumerable: true });
    }
    Object.defineProperties(handle, {
      name: { value: callableName },
      describe: {
        value: isMcp
          ? () => request("namespace", [binding.namespaceId, [path[0], "$api"], [path.slice(1).join("."), { schema: true }]])
          : (options) => request("describe", [
              callableName,
              options?.includeRarelyNeededOutputSchema === true ? "outputSchema" : undefined,
            ]),
        enumerable: true,
      },
      toJSON: { value: () => {
        if (external || metadata.instructions) observeNetworkContent();
        return metadata;
      } },
    });
    const frozen = Object.freeze(handle);
    callableHandles.set(callableName, frozen);
    callableMetadata.set(frozen, frozen.toJSON);
    return frozen;
  }
  // Project nested catalog handles before ordinary JSON conversion drops functions.
  function serializeOutputValue(value, seen = new Map(), finalState) {
    if (value instanceof GuestPromise) return promiseOutput;
    const readMetadata = callableMetadata.get(value);
    if (readMetadata) {
      const metadata = readMetadata();
      return finalState ? serializeOutputValue(metadata, seen, finalState) : metadata;
    }
    if (finalState) {
      if (typeof value === "function") return undefined;
      if (typeof value === "bigint") finalState.hasBigInt = true;
    }
    if (value === null || typeof value !== "object") return value;
    if (seen.has(value)) return seen.get(value);
    const proto = Object.getPrototypeOf(value);
    const isError = value instanceof Error;
    if (!finalState && !isError && !Array.isArray(value) && proto !== Object.prototype && proto !== null) return value;
    const plain = Array.isArray(value) ? new Array(value.length) : isError ? { name: value.name, message: value.message } : {};
    // Project before JSON.stringify can invoke Error.toJSON, and preserve graph
    // identity so cyclic custom fields use the ordinary bounded JSON fallback.
    seen.set(value, plain);
    if (finalState) {
      // Final conversion never invokes inherited toJSON hooks. Expanding sparse
      // arrays here keeps their allocation inside the guest's memory/time limits.
      Object.setPrototypeOf(plain, null);
      if (Array.isArray(value)) {
        for (let index = 0; index < plain.length; index++) {
          plain[index] = serializeOutputValue(value[index], seen, finalState);
        }
        return plain;
      }
      if (isError) {
        plain.name = serializeOutputValue(plain.name, seen, finalState);
        plain.message = serializeOutputValue(plain.message, seen, finalState);
      }
    }
    for (const key of Object.keys(value)) {
      if (isError && key === "toJSON") continue;
      Object.defineProperty(plain, key, {
        value: serializeOutputValue(value[key], seen, finalState), enumerable: true, configurable: true, writable: true,
      });
    }
    return plain;
  }

  function encodeFinalValue(value) {
    const state = { hasBigInt: false };
    const plain = serializeOutputValue(value, new Map(), state);
    if (typeof plain === "bigint") return stringifyJson("" + plain);
    const fallback = Array.isArray(plain) ? '"[object Array]"' : '"[object Object]"';
    // Detect BigInts before stringify can invoke a guest BigInt.toJSON hook.
    if (state.hasBigInt) return fallback;
    try {
      return stringifyJson(plain) ?? "null";
    } catch (error) {
      if (error instanceof GuestTypeError) return fallback;
      throw error;
    }
  }
  const catalog = Object.freeze({
    search: async (query, options) => {
      const matches = await request("search", [query, options]);
      return Object.freeze(matches.map((match) => {
        const handle = typeof match === "string" ? callableHandles.get(match) : callableHandle(match);
        if (!handle) throw new Error("Search result has no callable handle.");
        return handle;
      }));
    },
    all: () => Object.freeze(catalogBindings.map(binding => callableHandles.get(binding.callableName))),
  });

  const namespaceGlobals = Object.create(null);
  for (const descriptor of namespaceDescriptors) {
    const id = typeof descriptor?.id === "string" ? descriptor.id : "";
    const globalName = typeof descriptor?.globalName === "string" ? descriptor.globalName : "";
    if (!id || !/^[A-Za-z_$][A-Za-z0-9_$]*$/.test(globalName)) continue;
    const scope = deserializeNamespaceValue(id, descriptor.scope);
    Object.defineProperty(namespaceGlobals, globalName, {
      value: scope,
      enumerable: true,
    });
    const existingGlobal = Object.getOwnPropertyDescriptor(globalThis, globalName);
    if (existingGlobal && existingGlobal.configurable === false) continue;
    Object.defineProperty(globalThis, globalName, {
      value: scope,
      enumerable: true,
      configurable: true,
    });
  }

  for (const binding of catalogBindings) {
    const handle = callableHandle(binding);
    const callableName = typeof binding?.callableName === "string" ? binding.callableName : "";
    if (!handle || !/^[A-Za-z_$][A-Za-z0-9_$]*$/.test(callableName)) continue;
    Object.defineProperty(globalThis, callableName, {
      value: handle,
      enumerable: true,
      configurable: true,
    });
  }

  Object.defineProperties(globalThis, {
    API: { value: api, enumerable: true },
    catalog: { value: catalog, enumerable: true },
    nodes: { value: nodes, enumerable: true },
    namespaces: { value: Object.freeze(namespaceGlobals), enumerable: true },
    skills: { value: skills, enumerable: true },
    results: { value: results, enumerable: true },
    store: { value: (key, value) => sessionResult(value === undefined ? "resultDelete" : "resultSave", key, value), enumerable: true },
    load: { value: (key) => sessionResult("resultLoad", key), enumerable: true },
    setTimeout: { value: (callback, delay, ...args) => scheduleTimer(callback, delay, args), enumerable: true },
    clearTimeout: { value: cancelTimer, enumerable: true },
    console: { value: guestConsole, enumerable: true },
    text: { value: (value) => emitOutput({ type: "text", text: asText(value) }), enumerable: true },
    json: { value: (value) => emitOutput({ type: "json", value: safe(value, true) }), enumerable: true },
    yield_control: { value: (reason) => request("yield", [reason]), enumerable: true },
    __openclawSettleBridge: { value: settleHostReplies },
    __openclawBridgeFailureCode: { value: bridgeFailureCode },
    __openclawEncodeError: { value: encodeError },
    __openclawDrainQueuedRequests: { value: drainQueuedRequests },
    __openclawAdmissionError: { value: () => admissionError },
    // Final getters must run before the worker drains output and settles host work.
    __openclawRunCell: { value: async (run) => encodeFinalValue(await run()) },
    __openclawTakeOutputJson: { value: () => encodeFinalValue(output.splice(0)) },
    __openclawTrackRejection: {
      value: (promise, _reason, handled) => {
        if (handled) deleteUnhandledRejection(promise);
        else addUnhandledRejection(promise);
      },
    },
    __openclawUnhandledRejection: { value: () => nextUnhandledRejection(unhandledRejectionValues()).value },
  });
})();
`,ee={},te=/[\p{ASCII}]+|[^\p{ASCII}]/gu,x=[[[183,183],[12288,12703],[19968,40869],[44032,55215],[65281,65376]],[[4352,4607],[11904,12287],[12704,19967],[40870,40959],[40960,42239],[42752,42759],[43360,43391],[55216,55295],[63744,64255]],[[711,711],[713,715],[729,729],[746,747],[773,773],[803,803],[65040,65103],[65377,65500],[65504,65510]],[[119648,119665]],[[94176,94207],[94208,101647],[110576,110591],[110592,111359],[127488,127743],[131072,195103],[196608,210047]]],S=/* @__PURE__ */ RegExp(`[${x.flatMap(e=>e.map(([e,t])=>`\\u{${e.toString(16)}}-\\u{${t.toString(16)}}`)).join(``)}]`,`u`),ne=/* @__PURE__ */ (()=>{let e=Math.max(...x.flatMap(e=>e.map(([,e])=>e))),t=new Uint8Array(e+1);for(let[e,n]of x.entries())for(let[r,i]of n)t.fill(e+1,r,i+1);return t})();function estimateStringChars(e){return estimateStringCharsWithMinimumRawWeight(e)}function estimateStringCharsWithMinimumRawWeight(e,t=ee){let n=Math.max(1,t.minimumRawWeight??1);if(n!==1&&n!==2){let t=0;for(let r of e.matchAll(te)){let e=r[0],i=Math.ceil(e.length*n);t+=e.charCodeAt(0)<=127?i:Math.max(estimateStringChars(e),i)}return t}let r=e.search(S);if(r<0)return e.length*n;let i=0,a=0,o=0,s=0,c=0;for(let t=r;t<e.length;t+=1){let n=e.charCodeAt(t);if(!(n<128)){if(n>=55296&&n<=56319){let r=e.charCodeAt(t+1);r>=56320&&r<=57343&&(n=65536+(n-55296)*1024+r-56320,t+=1)}switch(ne[n]){case 1:i+=1;break;case 2:a+=1;break;case 3:o+=1;break;case 4:s+=1;break;case 5:c+=1}}}return e.length*n+i*(4-n)+a*(12-n)+o*(8-n)+s*(12-2*n)+c*(16-2*n)}var CodeModeHeadlessTimeoutError=class extends Error{constructor(e=`code mode headless wall-clock timeout exceeded`){super(e),this.name=`CodeModeHeadlessTimeoutError`}};function createJsonTextFitter(e,t,n=0,r=`head`){let i=r===`tail`,a=Buffer.byteLength(e,`utf8`),o,s,c,l,u=0,d=0,f=0,p=[],m=256,decode=(e,t,n)=>i?e.toString(`utf8`,e.length-n,e.length-t):e.toString(`utf8`,t,n);return r=>{if(r<=0)return{text:``,bytes:0,jsonBytes:2,budget:{chars:2,contextChars:4}};if(a<=r&&(c??=Buffer.byteLength(s??=JSON.stringify(e),`utf8`))+n<=r)return{text:e,bytes:a,jsonBytes:c,get budget(){return l??={chars:estimateStringCharsWithMinimumRawWeight(s),contextChars:estimateStringCharsWithMinimumRawWeight(s,{minimumRawWeight:2})}}};o??=Buffer.from(i?e:e.slice(0,Math.ceil(Math.min(a,t))));let h=0,g=2,_=0,v=p.length-1;for(;_<=v;){let e=_+v>>>1,t=p[e];t.jsonBytes+n<=r?(h=t.end,g=t.jsonBytes,_=e+1):v=e-1}for(;h<o.byteLength;){let e=i?o.length-h-1:h;if(i)for(;(o[e]&192)==128;)--e;let t=o[e],s=t<128?1:t<224?2:t<240?3:4,c=h+s;if(c>=a||c>r)break;let l=g+(t===34||t===92||t===8||t===9||t===10||t===12||t===13?2:t<32?6:s);if(l+n>r)break;h=c,g=l,h>=m&&(p.push({end:h,jsonBytes:g}),m=h+256)}let y=o,b;return{get text(){return decode(y,0,h)},bytes:h,jsonBytes:g,get budget(){if(!b){let e=Math.min(u,h),t=Math.max(u,h),n=decode(y,e,t),r=h>=u?1:-1;d+=r*(estimateStringCharsWithMinimumRawWeight(n)-(t-e)),f+=r*(estimateStringCharsWithMinimumRawWeight(n,{minimumRawWeight:2})-2*(t-e)),u=h,b={chars:g+d,contextChars:2*g+f}}return b}}}}s(Symbol.for(`openclaw.toolResultDelivery`),()=>new o(Symbol(`toolResultDelivery`)));const C=/* @__PURE__ */ `<|im_start|>.<|im_end|>.<|endoftext|>.<|begin_of_text|>.<|end_of_text|>.<|start_header_id|>.<|end_header_id|>.<|eot_id|>.<|python_tag|>.<|eom_id|>.[INST].[/INST].[SYSTEM_PROMPT].[/SYSTEM_PROMPT].[AVAILABLE_TOOLS].[/AVAILABLE_TOOLS].[TOOL_CALLS].[TOOL_RESULTS].[/TOOL_RESULTS].<<SYS>>.<</SYS>>.<s>.</s>.<|system|>.<|user|>.<|assistant|>.<|start|>.<|end|>.<|channel|>.<|message|>.<|return|>.<|call|>.<start_of_turn>.<end_of_turn>.<|turn>.<turn|>.<｜begin▁of▁sentence｜>.<｜end▁of▁sentence｜>.<｜User｜>.<｜Assistant｜>.]~b].[e~[`.split(`.`);new RegExp([...C.map(c),`<\\|reserved_special_token_\\d+\\|>`].join(`|`),`g`),new RegExp([`<(?=[|\\uFF5C])`,...C.map(e=>`${c(e.charAt(0))}(?=${c(e.slice(1))})`)].join(`|`),`gu`);const w={65308:`<`,65310:`>`,9001:`<`,9002:`>`,12296:`<`,12297:`>`,8249:`<`,8250:`>`,10216:`<`,10217:`>`,65124:`<`,65125:`>`,171:`<`,187:`>`,12298:`<`,12299:`>`,10218:`<`,10219:`>`,10220:`<`,10221:`>`,10222:`<`,10223:`>`,10092:`<`,10093:`>`,10094:`<`,10095:`>`,706:`<`,707:`>`,8203:``,8204:``,8205:``,8288:``,65279:``,173:``};for(let e of[65313,65345])for(let t=e;t<e+26;t+=1)w[t]=String.fromCharCode(t-65248);function markerFoldChars(e){return Object.entries(w).filter(([,t])=>e===void 0||t===e).map(([e])=>String.fromCharCode(Number(e))).join(``)}RegExp(`[${markerFoldChars()}]`,`gu`);const T=`[${markerFoldChars(``)}]`;RegExp(`${T}+`,`gu`);const E=`[<${markerFoldChars(`<`)}]`;RegExp(`${E}(?:${T}*${E}){2}`,`u`);function stringifyCodeModeJsonSafe(e){try{return JSON.stringify(e)??`null`}catch{if(e instanceof Error)return JSON.stringify({name:e.name,message:e.message});switch(typeof e){case`number`:return JSON.stringify(e);case`bigint`:case`symbol`:case`function`:return JSON.stringify(String(e));default:return JSON.stringify(Object.prototype.toString.call(e))}}}const D={count:0,source:{kind:`complete`,json:`[]`}};function retainSource(e,t,n,r=e){return t<=n?{kind:`complete`,json:e}:{kind:`prefix`,json:a(e,n),tail:i(r,Math.floor(n/2)),originalBytes:t}}function captureCodeModeValue(e,t,n=t){let r=stringifyCodeModeJsonSafe(e),i=r.startsWith(`{`)||r.startsWith(`[`)?Math.max(t,n):t;return retainSource(r,Buffer.byteLength(r,`utf8`),i)}function createErrorFitter(e,t){let n=createJsonTextFitter(e,t,18);return e=>{let t=n(e);return{text(){return`${t.text} [error truncated]`},budget(){return{chars:t.budget.chars+18,contextChars:t.budget.contextChars+36}},jsonBytes:t.jsonBytes+18}}}function boundCodeModeError(e,t){return r(e)<=t?e:createErrorFitter(e,t)(t).text()}var CodeModeNodeProgress=class{constructor(e){this.buffer=typeof e==`number`?new SharedArrayBuffer(88+e+Math.floor(e/2)):e,this.state=new Int32Array(this.buffer,0,2),this.headers=new DataView(this.buffer),typeof e==`number`&&this.headers.setFloat64(80,e);let t=this.headers.getFloat64(80);this.bytes=Buffer.from(this.buffer,88,t),this.tail=Buffer.from(this.buffer,88+t)}get deadline(){return this.headers.getFloat64(72)}set deadline(e){this.headers.setFloat64(72,e)}get networkContentObserved(){return Atomics.load(this.state,1)===1}observeNetworkContent(){Atomics.store(this.state,1,1)}append(e){let t=Atomics.load(this.state,0),[n,r,i]=this.header(t),a=(n===0?`[`:`,`)+e,o=Buffer.from(a),s=r===i?this.bytes.write(a,i):0,c=this.tail.length;if(c>0)for(let e=Math.max(0,o.length-c);e<o.length;e++)this.tail[(r+e)%c]=o[e];let l=8+(1-t)*32;return this.headers.setFloat64(l,n+1),this.headers.setFloat64(l+8,r+o.length),this.headers.setFloat64(l+16,i+s),Atomics.store(this.state,0,1-t),n+1}resetOutput(){let e=1-Atomics.load(this.state,0);for(let t=0;t<3;t++)this.headers.setFloat64(8+e*32+t*8,0);Atomics.store(this.state,0,e)}output(){let[e,t,n]=this.header(Atomics.load(this.state,0)),r=e===0?`[]`:this.bytes.toString(`utf8`,0,n);return{count:e,source:e===0||t+1<=this.bytes.length?{kind:`complete`,json:e===0?r:r+`]`}:{kind:`prefix`,json:r,tail:this.readTail(t),originalBytes:t+1}}}readTail(e){let t=this.tail.length,n=Math.min(e,t-1),r=Buffer.alloc(n+1,`]`);for(let i=0;i<n;i++)r[i]=this.tail[(e-n+i)%t];let i=0;for(;i<n&&(r[i]&192)==128;)i++;return r.toString(`utf8`,i)}header(e){let t=8+e*32;return[this.headers.getFloat64(t),this.headers.getFloat64(t+8),this.headers.getFloat64(t+16)]}};const O=`openclaw-code-mode:user.js`;function sourceExtent(e,t){let n=1,r=0;for(let t of e.matchAll(/\r\n|[\r\n\u2028\u2029]/gu))n+=1,r=t.index+t[0].length;let i=e.slice(r);return{lines:n,lastColumn:(t===`utf8`?Buffer.byteLength(i,`utf8`):i.length)+1}}function normalizeSourceStack(e,t){return!e||!t?e:e.replace(/^[^\S\r\n]+at [^\r\n]*openclaw-code-mode:(?:user|controller)\.js:\d+:\d+\)?(?:\r?\n|$)/gmu,e=>{let n=/openclaw-code-mode:user\.js:(\d+):(\d+)(?=\)?(?:\r?\n)?$)/u.exec(e);if(!n)return``;let r=Number(n[1])-t.lineOffset,i=Number(n[2]),a=i-(r===1?t.columnOffset:0);return r<1||r>t.lineCount||a<1||r===t.lineCount&&i>t.endColumn?``:e.replace(n[0],t.file+`:`+r+`:`+a)})}function buildUserSource(e,t=``,n=`utf8`){let r=`globalThis.__openclawResult = __openclawRunCell(async () => {\n${t}`,i=sourceExtent(r,n),a=sourceExtent(e,n),o=i.lastColumn-1;return{source:`${r}${e}\n})`,location:{file:O,lineOffset:i.lines-1,lineCount:a.lines,columnOffset:o,endColumn:a.lastColumn+(a.lines===1?o:0)}}}function ansiRegex({onlyFirst:e=!1}={}){return RegExp(`(?:(?:\\u001B\\]|\\u009D)[^\\u0007\\u001B\\u009C\\u009D]*(?:\\u0007|\\u001B\\u005C|\\u009C))|[\\u001B\\u009B][[\\]()#;?]*(?:\\d{1,4}(?:[;:]\\d{0,4})*)?[\\dA-PR-TZcf-nq-uy=><~]`,e?void 0:`g`)}const k=ansiRegex();function stripAnsi(e){if(typeof e!=`string`)throw TypeError(`Expected a \`string\`, got \`${typeof e}\``);return!e.includes(`\x1B`)&&!e.includes(``)?e:e.replace(k,``)}const A=[161,161,164,164,167,168,170,170,173,174,176,180,182,186,188,191,198,198,208,208,215,216,222,225,230,230,232,234,236,237,240,240,242,243,247,250,252,252,254,254,257,257,273,273,275,275,283,283,294,295,299,299,305,307,312,312,319,322,324,324,328,331,333,333,338,339,358,359,363,363,462,462,464,464,466,466,468,468,470,470,472,472,474,474,476,476,593,593,609,609,708,708,711,711,713,715,717,717,720,720,728,731,733,733,735,735,768,879,913,929,931,937,945,961,963,969,1025,1025,1040,1103,1105,1105,8208,8208,8211,8214,8216,8217,8220,8221,8224,8226,8228,8231,8240,8240,8242,8243,8245,8245,8251,8251,8254,8254,8308,8308,8319,8319,8321,8324,8364,8364,8451,8451,8453,8453,8457,8457,8467,8467,8470,8470,8481,8482,8486,8486,8491,8491,8531,8532,8539,8542,8544,8555,8560,8569,8585,8585,8592,8601,8632,8633,8658,8658,8660,8660,8679,8679,8704,8704,8706,8707,8711,8712,8715,8715,8719,8719,8721,8721,8725,8725,8730,8730,8733,8736,8739,8739,8741,8741,8743,8748,8750,8750,8756,8759,8764,8765,8776,8776,8780,8780,8786,8786,8800,8801,8804,8807,8810,8811,8814,8815,8834,8835,8838,8839,8853,8853,8857,8857,8869,8869,8895,8895,8978,8978,9312,9449,9451,9547,9552,9587,9600,9615,9618,9621,9632,9633,9635,9641,9650,9651,9654,9655,9660,9661,9664,9665,9670,9672,9675,9675,9678,9681,9698,9701,9711,9711,9733,9734,9737,9737,9742,9743,9756,9756,9758,9758,9792,9792,9794,9794,9824,9825,9827,9829,9831,9834,9836,9837,9839,9839,9886,9887,9919,9919,9926,9933,9935,9939,9941,9953,9955,9955,9960,9961,9963,9969,9972,9972,9974,9977,9979,9980,9982,9983,10045,10045,10102,10111,11094,11097,12872,12879,57344,63743,65024,65039,65533,65533,127232,127242,127248,127277,127280,127337,127344,127373,127375,127376,127387,127404,917760,917999,983040,1048573,1048576,1114109],re=[12288,12288,65281,65376,65504,65510],j=[4352,4447,8986,8987,9001,9002,9193,9196,9200,9200,9203,9203,9725,9726,9748,9749,9776,9783,9800,9811,9855,9855,9866,9871,9875,9875,9889,9889,9898,9899,9917,9918,9924,9925,9934,9934,9940,9940,9962,9962,9970,9971,9973,9973,9978,9978,9981,9981,9989,9989,9994,9995,10024,10024,10060,10060,10062,10062,10067,10069,10071,10071,10133,10135,10160,10160,10175,10175,11035,11036,11088,11088,11093,11093,11904,11929,11931,12019,12032,12245,12272,12287,12289,12350,12353,12438,12441,12543,12549,12591,12593,12686,12688,12773,12783,12830,12832,12871,12880,42124,42128,42182,43360,43388,44032,55203,63744,64255,65040,65049,65072,65106,65108,65126,65128,65131,94176,94180,94192,94198,94208,101594,101631,101664,101760,101874,101888,102801,102816,102866,110576,110579,110581,110587,110589,110590,110592,110888,110898,110898,110928,110930,110933,110933,110948,110952,110960,111355,119552,119638,119648,119670,126980,126980,127183,127183,127374,127374,127377,127386,127406,127406,127488,127490,127504,127547,127552,127560,127568,127569,127584,127589,127744,127776,127789,127797,127799,127868,127870,127891,127904,127946,127951,127955,127968,127984,127988,127988,127992,128062,128064,128064,128066,128252,128255,128317,128331,128334,128336,128359,128378,128378,128405,128406,128420,128420,128507,128591,128640,128709,128716,128716,128720,128722,128725,128729,128732,128735,128747,128748,128756,128764,128986,128986,128992,129003,129008,129008,129292,129338,129340,129349,129351,129535,129648,129660,129664,129734,129736,129736,129740,129757,129759,129771,129775,129786,131072,196605,196608,262141],isInRange=(e,t)=>{let n=0,r=Math.floor(e.length/2)-1;for(;n<=r;){let i=Math.floor((n+r)/2),a=i*2;if(t<e[a])r=i-1;else if(t>e[a+1])n=i+1;else return!0}return!1},M=19968,[ie,ae]=/* #__PURE__ */ findWideFastPathRange(j);function findWideFastPathRange(e){let t=e[0],n=e[1];for(let r=0;r<e.length;r+=2){let i=e[r],a=e[r+1];if(M>=i&&M<=a)return[i,a];a-i>n-t&&(t=i,n=a)}return[t,n]}const isAmbiguous=e=>e<161||e>1114109?!1:isInRange(A,e),isFullwidth=e=>e<12288||e>65510?!1:isInRange(re,e),isWide=e=>e>=ie&&e<=ae?!0:e<4352||e>262141?!1:isInRange(j,e);function validate(e){if(!Number.isSafeInteger(e))throw TypeError(`Expected a code point, got \`${typeof e}\`.`)}function eastAsianWidth(e,{ambiguousAsWide:t=!1}={}){return validate(e),isFullwidth(e)||isWide(e)||t&&isAmbiguous(e)?2:1}const oe=new Intl.Segmenter,N=/[^\p{Default_Ignorable_Code_Point}\p{Control}\p{Format}\p{Nonspacing_Mark}\p{Enclosing_Mark}\p{Surrogate}]/v,se=/\p{Spacing_Mark}/v,ce=/^\p{RGI_Emoji}$/v,le=/^[\d#*]\u20E3$/,P=/\p{Extended_Pictographic}/gu;function isDoubleWidthNonRgiEmojiSequence(e){if(e.length>50)return!1;if(le.test(e))return!0;if(e.includes(`‍`)){let t=e.match(P);return t!==null&&t.length>=2}return!1}function baseVisible(e){let t=e.search(N);return t===-1?void 0:e.slice(t)}function isHangulLeadingJamo(e){return e>=4352&&e<=4447||e>=43360&&e<=43388}function isHangulVowelJamo(e){return e>=4448&&e<=4519||e>=55216&&e<=55238}function isHangulTrailingJamo(e){return e>=4520&&e<=4607||e>=55243&&e<=55291}function isHangulJamo(e){return isHangulLeadingJamo(e)||isHangulVowelJamo(e)||isHangulTrailingJamo(e)}function hangulClusterWidth(e,t){let n=[];for(let t of e)N.test(t)&&n.push(t.codePointAt(0));if(n.length===0)return;let r=0;for(let e=0;e<n.length;e++){let i=n[e];if(!isHangulJamo(i)){if(r===0)return;for(let i=e;i<n.length;i++)r+=eastAsianWidth(n[i],t);return r}isHangulLeadingJamo(i)&&isHangulVowelJamo(n[e+1])?(r+=2,e+=isHangulTrailingJamo(n[e+2])?2:1):r+=eastAsianWidth(i,t)}return r}function trailingWidth(e,t){let n=0,r=!0;for(let i of e)r?r=!1:(se.test(i)||i>=`＀`&&i<=`￯`)&&(n+=eastAsianWidth(i.codePointAt(0),t));return n}function stringWidth(e,t={}){if(typeof e!=`string`||e.length===0)return 0;let{ambiguousIsNarrow:n=!0,countAnsiEscapeCodes:r=!1}=t,i=e;if(!r&&(i.includes(`\x1B`)||i.includes(``))&&(i=stripAnsi(i)),i.length===0)return 0;if(/^[\u0020-\u007E]*$/.test(i))return i.length;let a=0,o={ambiguousAsWide:!n};for(let{segment:e}of oe.segment(i)){let t=baseVisible(e);if(t===void 0)continue;if(ce.test(e)||isDoubleWidthNonRgiEmojiSequence(e)){a+=2;continue}let n=hangulClusterWidth(t,o);if(n!==void 0){a+=n;continue}let r=t.codePointAt(0);a+=eastAsianWidth(r,o),a+=trailingWidth(t,o)}return a}new Intl.Segmenter(void 0,{granularity:`grapheme`});function textWidth(e){let t=stringWidth(/[\u115F\u3164\uFFA0\uD800-\uDFFF]/u.test(e)?e.replace(/[\uD800-\uDFFF]/gu,`�`).replaceAll(`ᅟ`,`ᄀ`).replaceAll(`ㅤ`,`ㄱ`).replaceAll(`ﾠ`,`ﾊ`):e,{countAnsiEscapeCodes:!0});for(let n=e.indexOf(`	`);n!==-1;n=e.indexOf(`	`,n+1))t+=1;return t}function visibleWidth(e){return textWidth(d(e))}const F=/\r\n?|[\n\u2028\u2029]/u;function buildCodeModeScriptParseSource(e){return{source:`(async () => {
${e}\n})`,codeOffset:15}}function readSyntaxError(e,t){let n=e;return{failure:{ok:!1,message:n.message.replace(/ \(\d+:\d+\)$/u,``),line:n.loc.line-t,column:n.loc.column,endsEarly:!1},pos:n.pos}}function parseCodeModeScriptSyntax(e){let{source:t}=buildCodeModeScriptParseSource(e);try{return{ok:!0,program:h(t,{ecmaVersion:`latest`})}}catch(t){let{failure:n}=readSyntaxError(t,1);if(n.line<=e.split(F).length)return n;try{h(e,{ecmaVersion:`latest`,allowAwaitOutsideFunction:!0,allowReturnOutsideFunction:!0})}catch(t){let n=readSyntaxError(t,0);if(n.pos<e.length)return n.failure;let r=e.trimEnd().split(F);return{...n.failure,line:r.length,column:r.at(-1)?.length??0,endsEarly:!0}}return n}}const I=/^export\s+(?:(?:abstract|as|async|class|const|declare|default|enum|function|import|interface|let|namespace|type|var)\b|[={*])/u,L=/^(?:abstract|as|async|await|break|case|catch|class|const|continue|debugger|declare|default|delete|do|else|enum|export|extends|false|finally|for|function|if|implements|import|in|instanceof|interface|let|namespace|new|null|of|private|protected|public|return|satisfies|static|super|switch|this|throw|true|try|typeof|undefined|var|void|while|with|yield)$/u,R=/^(?:API|MCP|AggregateError|Array|ArrayBuffer|BigInt|BigInt64Array|BigUint64Array|Boolean|DataView|Date|Error|EvalError|Float32Array|Float64Array|Function|Infinity|Int16Array|Int32Array|Int8Array|Intl|JSON|Map|Math|NaN|Number|Object|Promise|Proxy|RangeError|ReferenceError|Reflect|RegExp|Set|String|Symbol|SyntaxError|TypeError|URIError|Uint16Array|Uint32Array|Uint8Array|Uint8ClampedArray|WeakMap|WeakSet|catalog|clearTimeout|console|decodeURI|decodeURIComponent|encodeURI|encodeURIComponent|eval|globalThis|isFinite|isNaN|json|nodes|parseFloat|parseInt|setTimeout|skills|text|yield_control)$/u,z=/^(?:\/(?:usr\/(?:local\/)?)?bin\/)?(alias|apt|awk|bash|bg|brew|builtin|bun|cargo|cat|cd|chmod|cmd|command|cp|curl|cut|date|declare|df|dir|docker|dotnet|du|echo|env|exec|exit|export|fg|file|find|getopts|git|go|gradle|grep|hash|head|help|hostname|id|java|javac|jobs|jq|kill|kubectl|ln|local|logout|ls|make|mkdir|mvn|mv|node|npm|npx|perl|php|pip|pip3|pnpm|poetry|popd|powershell|printf|ps|pushd|pwd|pwsh|pytest|python|python3|read|readonly|rg|rm|ruby|rustc|rustup|sed|set|sh|shift|sleep|sort|source|stat|sudo|swift|systemctl|tail|tar|tee|test|touch|trap|tree|type|ulimit|umask|uname|uniq|unset|unzip|uv|uvx|vitest|wait|wc|wget|which|whoami|xargs|yarn|zip|zsh)(?=$|[\s;&|<>])/u,B=/^([A-Za-z_][\w-]*)(?=$|[\s;&|<>])/u,V=/^(?:(?:\.{1,2}|~)[\\/]|\/|[A-Za-z]:[\\/])[^\s;|&()]+(?=$|[\t \r\n;&|])/u,H=/^(?:-{1,2}[a-z\d][\w-]*(?:[\t =;&|]|$)|(?:(?:\.{1,2}|~)[\\/]|\/|[A-Za-z]:[\\/])[^\s]+)/iu,U=/^(?:(?:if|elif|while|until)[\t ]+(?:\[{1,2}(?=[\t ]|$)|test\b|[A-Za-z_][\w-]*(?=[\t ;]))|for[\t ]+(?:[A-Za-z_]\w*[\t ]+in\b|\(\([^\r\n]*\)\)[\t ]*;[\t ]*do\b)|case[\t ]+\S+[\t ]+in\b|function[\t ]+[A-Za-z_][\w-]*[\t ]*\{)/u,ue=/^(?:\d*(?:>>?|<<?)|&>>?)/u,de=/^(?:(?:\/\/[^\r\n]*(?:\r?\n|$)|\/\*[\s\S]*?\*\/|#[^\r\n]*(?:\r?\n|$))[\t \r\n]*)+/u;function stripShellEnvAssignments(e){let t=/[A-Za-z_]\w*=/uy;if(!t.test(e))return e;let n=new Uint32Array(e.length+3),r=new Uint32Array(e.length+3),i=new Uint32Array(e.length+3),a=0,o=0;for(let s=e.length-1;s>=t.lastIndex;--s){let t=e[s],c=t===` `||t===`	`,l=/\s/u.test(t),u=c?a||o:t===`
`?a:t===`\r`&&e[s+1]===`
`?o:0;c||(a=l?0:s,o=u);let d=t===`\\`&&s+1<e.length&&!/[\r\n\u2028\u2029]/u.test(e[s+1]),f=s+(d&&e.codePointAt(s+1)>65535?3:2);r[s]=(d?r[f]:0)||(t===`"`?n[s+1]:r[s+1]),i[s]=t===`'`?n[s+1]:i[s+1],n[s]=(t===`"`?r[s+1]:0)||(t===`'`?i[s+1]:0)||(d?n[f]:0)||(!l&&t!==`;`&&t!==`&`&&t!==`|`?n[s+1]:0)||u}let s=0;do{let e=n[t.lastIndex];if(!e)break;s=e,t.lastIndex=e}while(t.test(e));return e.slice(s)}function isShellLikeCodeModeSource(e,t){let n=e.trim();if(n.startsWith(`#!`))return!0;let r=n.replace(de,``);if(!r||I.test(r))return!1;if(U.test(r))return!0;let i=stripShellEnvAssignments(r),a=z.exec(i),o=B.exec(i),s=a??(o&&!L.test(o[1]??``)&&!R.test(o[1]??``)?o:null);if(!s&&!V.test(i))return!1;let c=s?i.slice(s[0].length):``,l=c.trimStart();if(s&&!l)return a!==null;if(!t)return!0;let u=s?.[1];return u&&!parseCodeModeScriptSyntax(`let ${u};\n${e}`).ok&&parseCodeModeScriptSyntax(`var ${u};\n${e}`).ok?!1:/^[\t ]*(?:[;\r\n]|&&?|\|{1,2})/u.test(c)?a!==null:!(!s||!H.test(l)&&!(a!==null&&ue.test(l))&&!(u===`jq`&&l.startsWith(`.`)))}function isModuleLoaderCallee(e){if(e.type===`ParenthesizedExpression`||e.type===`ChainExpression`)return isModuleLoaderCallee(e.expression);if(e.type===`SequenceExpression`){let t=e.expressions[e.expressions.length-1];return t!==void 0&&isModuleLoaderCallee(t)}return e.type===`Identifier`&&e.name===`require`}function containsModuleAccess(e){if(e.type===`ImportExpression`||e.type===`CallExpression`&&isModuleLoaderCallee(e.callee))return!0;for(let t of Object.values(e))for(let e of Array.isArray(t)?t:[t])if(typeof e==`object`&&e&&`type`in e&&typeof e.type==`string`&&containsModuleAccess(e))return!0;return!1}const W=`code mode module access is disabled. Call an enabled async tool global from guest JavaScript; use catalog.search(query) when the bounded quick index omits it. Do not retry the same source with require() or an import.`;function prepareSource(e){let t=parseCodeModeScriptSyntax(e);if(isShellLikeCodeModeSource(e,t.ok))throw new f(`code-mode exec runs JavaScript, not shell commands. Call an enabled async tool global from guest JavaScript; use catalog.search(query) when the bounded quick index omits it. Do not retry the same shell command as code.`);if(!t.ok){let n=l(t.message,240),r=e.split(F)[t.line-1]??``,i=u(r,Math.max(0,t.column-30),t.column),a=u(r,t.column,t.column+30),o=`${i.length<t.column?`…`:``}${i}`,s=`${o}${a}${t.column+a.length<r.length?`…`:``}`,c=`${o.split(`	`).map(e=>` `.repeat(visibleWidth(e))).join(`	`)}^`,d=`SyntaxError at openclaw-code-mode:user.js:${t.line}:${t.column+1}`;throw new f(t.endsEarly?`${d}: the program ends unexpectedly after line ${t.line}, mid-statement:\n${s}\n${c}\nAn unescaped quote may have ended the code string early. No tools were dispatched; resend the complete program.`:`${d}: ${n}.\n${s}\n${c}\nNo tools were dispatched; correct the JavaScript source and submit it again.`)}if((e.includes(`import`)||e.includes(`require`)||e.includes(`\\u`))&&containsModuleAccess(t.program))throw new f(W);return e}let G;process.on(`unhandledRejection`,(e,t)=>G?.rejections.set(t,e)),process.on(`rejectionHandled`,e=>G?.rejections.delete(e));let K=performance.now(),q=0,J=K,Y=0,X=0,Z=-1/0,Q=0,$;e(e=>{for(let t of e)t.kind===`mark_sweep_compact`&&(q++,Y++);let n=performance.now(),r=n-J;if(r>=1e4){let e=Y>r/100;if(X=e?Math.min(2,X+1):0,X===2&&$&&t({retireWorkerId:$}),e&&n-Z>=6e4){let{heapUsed:e,heapTotal:i,external:a,arrayBuffers:o}=process.memoryUsage();t({workerId:$,...G?.gcAttribution,cellCount:Q,activeCellCount:+!!G,bridgeMethods:[...new Set(G?.pendingRequests.map(e=>e.method)??[])],majorCollections:Y,intervalMs:r,heapUsed:e,heapTotal:i,external:a,arrayBuffers:o,heapSizeLimitBytes:m().heap_size_limit}),Z=n}J=n,Y=0}let i=n-K;if(!(i<1e3)){if(q>=i/50){let e=m();if(e.used_heap_size>=e.heap_size_limit*.85)throw Object.assign(/* @__PURE__ */ Error(`Code Mode worker stopped after sustained garbage collection near its JavaScript heap limit`),{code:`ERR_CODE_MODE_GC_THRASH`})}K=n,q=0}});const fe=new Set(y);function isBridgeMethod(e){return fe.has(e)}function rejectModuleImport(){throw G&&(G.moduleImportRejected=!0),Error(W)}function compileController(e){return new _(e,{filename:`openclaw-code-mode:controller.js`,importModuleDynamically:rejectModuleImport})}const pe=compileController(String.raw`
    (() => {
      // Keep native encoding prototypes private when this worker is reused.
      const Encoder = globalThis.__openclawNodeTextEncoder;
      const Decoder = globalThis.__openclawNodeTextDecoder;
      const Bytes = Uint8Array;
      delete globalThis.__openclawNodeTextEncoder;
      delete globalThis.__openclawNodeTextDecoder;
      Object.defineProperties(globalThis, {
        TextEncoder: { value: class TextEncoder {
          #encoder = new Encoder();
          get encoding() { return this.#encoder.encoding; }
          encode(input) { return new Bytes(this.#encoder.encode(input)); }
          encodeInto(input, destination) {
            const { read, written } = this.#encoder.encodeInto(input, destination);
            return { read, written };
          }
        }, enumerable: true },
        TextDecoder: { value: class TextDecoder {
          #decoder;
          constructor(label, options) { this.#decoder = new Decoder(label, options); }
          get encoding() { return this.#decoder.encoding; }
          get fatal() { return this.#decoder.fatal; }
          get ignoreBOM() { return this.#decoder.ignoreBOM; }
          decode(input, options) { return this.#decoder.decode(input, options); }
        }, enumerable: true },
      });
    })();

    Object.assign(globalThis, JSON.parse(__openclawNodeInit));
    delete globalThis.__openclawNodeInit;
    globalThis.__openclawMaxPendingToolCalls = __openclawNodeMaxPending;
    delete globalThis.__openclawNodeMaxPending;
    ${b}

    (() => {
      const finish = globalThis.__openclawNodeFinish;
      delete globalThis.__openclawNodeFinish;
      Object.defineProperties(globalThis, {
        __openclawNodeObserveResult: { value: (result) => {
          result.then(value => finish(true, value), error => finish(false, __openclawEncodeError(error)));
        }},
      });
    })();
  `),me=compileController(`__openclawSettleBridge()`),he=compileController(`(() => {
    const error = __openclawAdmissionError();
    if (!error) __openclawDrainQueuedRequests();
    return error;
  })()`),ge=compileController(`__openclawNodeObserveResult(__openclawResult)`),_e=compileController(`(() => {
    const error = __openclawNodeRejection;
    delete globalThis.__openclawNodeRejection;
    return __openclawEncodeError(error);
  })()`);function evaluate(e,t){if(e.deadline-performance.now()<=0)throw new CodeModeHeadlessTimeoutError;return t.runInContext(e.context)}function sourceFrames(e,t){return normalizeSourceStack(e,t)?.split(`
`).filter(e=>e.includes(`openclaw-code-mode:user.js`)&&/^\s+at /u.test(e))??[]}function createCell(e,t,n,r,i){let a=performance.now(),o=Math.min(n+e.config.timeoutMs,a+(e.executionTimeoutMs??1/0));if(o<=a)throw new CodeModeHeadlessTimeoutError;let s=buildUserSource(t,e.prelude,`utf16`),c=v(Object.create(null),{microtaskMode:`afterEvaluate`,importModuleDynamically:rejectModuleImport});Q++;let l={context:c,gcAttribution:e.gcAttribution,config:e.config,location:s.location,pendingRequests:[],canceledRequestIds:[],replyIndex:0,rejections:/* @__PURE__ */ new Map,deadline:o,progress:r};return G=l,c.__openclawNodeTextEncoder=TextEncoder,c.__openclawNodeTextDecoder=TextDecoder,c.__openclawHostRequest=(e,t,n,r)=>{if(l.pendingRequests.length>=l.config.maxPendingToolCalls)throw l.admissionError=`too many pending code mode tool calls`,Error(l.admissionError);if(!isBridgeMethod(e))throw Error(`unsupported code mode bridge method`);let i=JSON.parse(t);if(!Array.isArray(i))throw Error(`invalid code mode bridge arguments: expected an array`);if(!n.startsWith(`bridge:${e}:`)||!/^bridge:[A-Za-z]+:[1-9]\d*$/u.test(n))throw Error(`invalid code mode bridge id`);if(l.pendingRequests.some(e=>e.id===n))throw Error(`duplicate code mode bridge id`);return l.pendingRequests.push({id:n,method:e,args:i}),sourceFrames(typeof r==`string`?r.slice(0,8192):``,l.location).join(`
`)},c.__openclawHostCancelRequest=e=>{let t=l.pendingRequests.findIndex(t=>t.id===e);t>=0&&(l.pendingRequests.splice(t,1),l.canceledRequestIds.push(e))},c.__openclawHostTakeBridgeReply=()=>{let e=l.replies?.[l.replyIndex];if(!e)return;l.replyIndex++;let t={__proto__:null,id:e.id,ok:e.ok,json:e.json};return e.json=``,t},c.__openclawHostObserveNetworkContent=()=>{l.networkContentObserved=!0,l.progress.observeNetworkContent()},c.__openclawHostOutput=e=>l.progress.append(e),c.__openclawNodeInit=new TextDecoder().decode(e.initialization),c.__openclawNodeMaxPending=e.config.maxPendingToolCalls,c.__openclawMaxOutputBytes=e.config.maxOutputBytes,c.__openclawNodeFinish=(e,t)=>{l.outcome={ok:e,json:t}},r.deadline=performance.timeOrigin+o,i?.(),evaluate(l,pe),evaluate(l,new _(s.source,{filename:O,importModuleDynamically:rejectModuleImport})),evaluate(l,ge),l}function settle(e,t){e.replies=t,e.replyIndex=0;try{evaluate(e,me)}finally{e.replies=void 0,e.replyIndex=0;for(let e of t)e.json=``;t.length=0}}function formatGuestFailure(e,t){let n=JSON.parse(t);return n.bridgeCode===null&&n.name===`ReferenceError`&&/^(?:require|module|process) is not defined$/u.test(n.message)?{code:`invalid_input`,error:W}:{code:n.bridgeCode??`internal_error`,...n.bridgeCode===null?{}:{failurePhase:`bridge`},error:[`${n.name}: ${n.message}`,...sourceFrames(n.stack,e.location)].join(`
`)}}function failed(e,t,n=D,r){return{status:`failed`,code:e,error:t,output:n,failurePhase:r??(e===`invalid_input`?`input`:`guest`),bridgeDispatchStarted:!1}}async function run(e,t){let n=D,r=t?.consumeInput,consume=()=>{let e=r;r=void 0,e?.()},i=e.config;$=e.gcAttribution?.workerId;let a=performance.now(),o=new CodeModeNodeProgress(e.progress);try{let s=e.kind===`exec`?createCell(e,prepareSource(e.source),a,o,consume):G;if(!s)throw Error(`code mode continuation is no longer available`);for(e.kind===`resume`&&(s.progress=o,s.config=i,s.deadline=performance.now()+i.timeoutMs,o.deadline=performance.timeOrigin+s.deadline,s.networkContentObserved&&o.observeNetworkContent(),s.pendingRequests=e.pendingRequests??[],s.canceledRequestIds=[],settle(s,e.settledRequests));;){consume();let a=s.admissionError??evaluate(s,he);if(a!==void 0&&typeof a!=`string`)throw Error(`invalid code mode admission error`);if(a)throw new f(a);if(await g(),s.moduleImportRejected){s.moduleImportRejected=!1;continue}n=o.output();let c=!s.outcome;if(c&&s.pendingRequests.length===0)throw new f(`code mode promise is pending without host work`);if(c||s.outcome?.ok&&s.pendingRequests.length>0){let a=c?{kind:`awaiting`}:{kind:`draining`,requiredRequestIds:s.pendingRequests.map(e=>e.id)},o={pendingRequests:s.pendingRequests,canceledRequestIds:s.canceledRequestIds,settlementMode:a,output:n,memoryUsedBytes:m().used_heap_size,...s.networkContentObserved?{networkContentObserved:!0}:{}};if(!t||!e.inlineHost)return{status:`waiting`,...o,continuation:void 0};let l=await t.request({status:`boundary`,...o});n=D,r=l.consumed;let u=l.input;if(u.kind===`checkpoint`)return consume(),{status:`waiting`,...o,continuation:void 0,output:D};if(u.kind!==`continue`)throw Error(`invalid code mode continuation`);if(!Number.isFinite(u.timeoutMs)||u.timeoutMs<=0||u.timeoutMs>i.timeoutMs)throw Error(`invalid code mode continuation timeout`);s.deadline=performance.now()+u.timeoutMs,s.pendingRequests=u.pendingRequests,s.canceledRequestIds=[],settle(s,u.settledRequests);continue}let l=s.outcome,u=l.ok?void 0:l.json;if(l.ok&&s.rejections.size>0&&(s.context.__openclawNodeRejection=s.rejections.values().next().value,u=String(evaluate(s,_e))),u!==void 0){let e=formatGuestFailure(s,u);return t?.notify({status:`failure`,error:JSON.parse(u),failurePhase:e.failurePhase??`guest`}),failed(e.code,boundCodeModeError(e.error,i.maxOutputBytes),n,e.failurePhase)}return{status:`completed`,output:n,value:captureCodeModeValue(JSON.parse(l.json),i.maxOutputBytes,e.retainFinalValue?Math.min(i.memoryLimitBytes,i.maxSnapshotBytes):i.maxOutputBytes)}}}catch(e){let r=e instanceof CodeModeHeadlessTimeoutError,a=e instanceof f?`input`:r&&o.deadline?`guest`:`host`;return t?.notify({status:`failure`,error:p.isNativeError(e)?{name:e.name,message:e.message,stack:e.stack}:String(e),failurePhase:a}),G&&n.count===0&&!r&&(n=o.output()),failed(r?`timeout`:e instanceof f?`invalid_input`:`internal_error`,boundCodeModeError(r?`code mode timeout exceeded`:p.isNativeError(e)?e.message:String(e),i.maxOutputBytes),r?o.output():n,a)}finally{consume()}}n(async(e,t)=>{let n=await run(e,t);return G?.networkContentObserved&&(n.networkContentObserved=!0),n.status!==`waiting`&&(G=void 0),n},{idleGc:!1});export{};