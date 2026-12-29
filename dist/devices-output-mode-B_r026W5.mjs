import{c as getRootOptionAwareCommandPath}from"./cli-root-options-Bcc6vpaj.mjs";
//!src/cli/devices-output-mode.ts
function isDevicesMachineOutput(e){const[,t]=getRootOptionAwareCommandPath(e,2);return t===`rotate`||t===`revoke`}export{isDevicesMachineOutput as t};