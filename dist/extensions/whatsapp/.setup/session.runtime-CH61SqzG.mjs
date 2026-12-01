import { t as __exportAll } from "./rolldown-runtime-782esTHO.mjs";
import { BufferJSON, DEFAULT_CONNECTION_CONFIG, fetchLatestBaileysVersion, fetchLatestWaWebVersion, makeCacheableSignalKeyStore, makeWASocket, useMultiFileAuthState } from "baileys";
// extensions/whatsapp/src/session.runtime.ts
var session_runtime_exports = /* @__PURE__ */ __exportAll({
	BufferJSON: () => BufferJSON,
	createBaileysSignalRepository: () => createBaileysSignalRepository,
	fetchLatestBaileysVersion: () => fetchLatestBaileysVersion,
	fetchLatestWaWebVersion: () => fetchLatestWaWebVersion,
	makeCacheableSignalKeyStore: () => makeCacheableSignalKeyStore,
	makeWASocket: () => makeWASocket,
	useMultiFileAuthState: () => useMultiFileAuthState
});
function createBaileysSignalRepository(...args) {
	return DEFAULT_CONNECTION_CONFIG.makeSignalRepository(...args);
}
export { makeCacheableSignalKeyStore as a, useMultiFileAuthState as c, fetchLatestWaWebVersion as i, createBaileysSignalRepository as n, makeWASocket as o, fetchLatestBaileysVersion as r, session_runtime_exports as s, BufferJSON as t };
