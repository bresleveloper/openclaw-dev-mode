import{p as asPositiveSafeInteger}from"./number-coercion-CHaFvUXC.mjs";
//!src/agents/model-profile-size.ts
function resolveModelSizeClass(e,t){if(e!==`embedded`||t?.nativeRuntime)return;const n=asPositiveSafeInteger(t?.parameterCount);if(n===void 0)return;if(n<=1e9)return`tiny`;if(n<=2e10)return`small`;return n<=5e10?`medium`:`large`}export{resolveModelSizeClass as t};