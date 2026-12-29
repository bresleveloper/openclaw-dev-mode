import{n as runExec}from"./exec-5VkL3mD3.mjs";import{r as defaultRuntime}from"./runtime-Bqo3Lsc9.mjs";
//!src/infra/binaries.ts
async function ensureBinary(e,t=runExec,n=defaultRuntime){await t(`which`,[e]).catch(()=>{n.error(`Missing required binary: ${e}. Please install it.`);n.exit(1)})}export{ensureBinary};