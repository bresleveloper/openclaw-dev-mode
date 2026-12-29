import{i as throwExpectedCliError}from"./expected-cli-error-CKiXYCHl.mjs";
//!src/commands/channels/account-selector.ts
function parseAccountSelector(e){if(e!==void 0&&!e.trim())throwExpectedCliError(`--account must not be blank`);return e}export{parseAccountSelector as t};