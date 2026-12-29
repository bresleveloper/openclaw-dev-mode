import{t as exclusiveBytes}from"../backup-gzip-bytes-C1MwRUko.mjs";import{n as serveWorkerTasks}from"../worker-task-server-Crgswfti.mjs";import{gzipSync}from"node:zlib";
//!src/infra/backup-gzip.worker.ts
serveWorkerTasks(e=>exclusiveBytes(gzipSync(e)),{transferList:e=>[e.buffer]});export{};