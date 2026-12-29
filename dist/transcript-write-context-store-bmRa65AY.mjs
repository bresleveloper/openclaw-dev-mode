import{t as AsyncContext}from"./async-context-D4i8WbBE.mjs";
//!src/config/sessions/transcript-write-context-store.ts
const ownedTranscriptWriteContext=new AsyncContext(Symbol(`ownedTranscriptWriteContext`));function runWithoutOwnedSessionTranscriptWrites(e){return ownedTranscriptWriteContext.exit(e)}export{runWithoutOwnedSessionTranscriptWrites as n,ownedTranscriptWriteContext as t};