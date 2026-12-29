import{s as measureGatewayBootstrapStep}from"./startup-trace-CoAr2sTY.mjs";
//!src/commands/doctor-config-preflight-measure.ts
async function measureDoctorConfigPreflightStep(e,t,n,r){const tracedRun=()=>measureGatewayBootstrapStep(`cli.bootstrap.${e}`,t,r);return n?await n(`doctor.config-preflight.${e}`,tracedRun):await tracedRun()}export{measureDoctorConfigPreflightStep as t};