import{syncDirectorySync}from"@openclaw/fs-safe/durability";import{Type}from"typebox";
//!extensions/knowledge/src/directory-sync.ts
function syncKnowledgeDirectory(e){const t=syncDirectorySync(e,{label:`Knowledge directory`});if(t.status!==`synced`&&process.platform!==`win32`)throw new Error(`Knowledge directory synchronization unsupported: ${t.code??`unknown`}`)}
//!extensions/knowledge/src/store-manifest.ts
const uuid=Type.String({pattern:`^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$`});const Manifest=Type.Object({format:Type.Literal(`knowledge-vault-v2`),vaultId:uuid,generation:Type.Integer({minimum:0}),publicationId:uuid},{additionalProperties:false});const checkpointKey=e=>`store:${e}`;export{checkpointKey as n,syncKnowledgeDirectory as r,Manifest as t};