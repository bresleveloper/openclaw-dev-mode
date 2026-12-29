import{D as parseStrictFiniteNumber,o as asDateTimestampMs}from"./number-coercion-CHaFvUXC.mjs";
//!src/cron/schedule-number.ts
function coerceFiniteScheduleNumber(e){const t=parseStrictFiniteNumber(e);return asDateTimestampMs(t)}export{coerceFiniteScheduleNumber as t};