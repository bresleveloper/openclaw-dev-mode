import{E as createSubsystemLogger}from"./runtime-worker-url-B49fW7O3.mjs";
//!src/infra/windows-appcontainer-spawn-log.runtime.ts
function logAppContainerTokenProbeFailure(e){createSubsystemLogger(`process`).debug(`AppContainer token probe failed; allowing spawn`,{error:String(e)})}export{logAppContainerTokenProbeFailure};