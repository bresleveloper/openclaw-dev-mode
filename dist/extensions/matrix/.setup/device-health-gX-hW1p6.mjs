import { t as __exportAll } from "./rolldown-runtime-nwUcYXjP.mjs";
// extensions/matrix/src/matrix/device-health.ts
var device_health_exports = /* @__PURE__ */ __exportAll({ listStaleOpenClawMatrixDevices: () => listStaleOpenClawMatrixDevices });
function listStaleOpenClawMatrixDevices(devices) {
	return devices.filter((device) => !device.current && device.displayName?.startsWith("OpenClaw ") === true);
}
export { listStaleOpenClawMatrixDevices as n, device_health_exports as t };
