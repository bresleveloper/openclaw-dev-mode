import{c as isJobEnabled}from"./jobs-scheduling-Caj8VLJK.mjs";
//!src/gateway/openclaw-id/reset-schedule-preview.ts
function resetSchedulePreview(e,t){if(!e||!t)return null;const n=t.filter(isJobEnabled).length;if(n<e.enabled||t.length-n<e.disabled)return null;return{suspended:e.enabled,retained:n-e.enabled}}export{resetSchedulePreview as t};