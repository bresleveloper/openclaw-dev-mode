import{n as e}from"./worker-chunk-Dg_qD-QxNq6UGLr0T1ChTz.mjs";import{U0 as t,oY as n}from"./worker-chunk-IzF82AFkPp5cprhpDjfNoa.mjs";import{Cm as r,Xm as i,_p as a,bm as o,sh as s}from"./worker-chunk-YmDQBUhbpV6TJYyn5t1-B3.mjs";import{XQ as c,cQ as l,s$ as u}from"./worker-chunk-PjhBOMQfkvSgxNF7qO5VtU.mjs";import{H_n as d,ivn as f,mvn as p}from"./worker-chunk-GV3TKSpvveh4FI9dIONVKl.mjs";import{TD as m,fD as h}from"./worker-chunk-7CVRljB5lI-x_9PNZzobX9.mjs";import{t as g}from"./worker-chunk-ZHZrn-hSUArLEl83WELkkB.mjs";import{r as _}from"./worker-chunk-LcoaSOIrkFarpdiDD5hSzW.mjs";import{t as v}from"./worker-chunk-ADY8aQduceOT3rS7F-tCn3.mjs";function init_remote_workspace_file(){return(init_remote_workspace_file=e((()=>{p(),String.raw`
try {
  const fs = require("node:fs"), path = require("node:path");
  const [file, maxText, offsetText, chunkText, workspace] = process.argv.slice(1);
  const max = Number(maxText), offset = Number(offsetText), chunk = Number(chunkText);
  if (!Number.isSafeInteger(max) || max < 0) throw Error("invalid media byte limit");
  if (!Number.isSafeInteger(offset) || offset < 0 || !Number.isSafeInteger(chunk) || chunk <= 0) throw Error("invalid media chunk");
  if (fs.lstatSync(file).isSymbolicLink()) throw Error("symbolic links are not allowed");
  const fd = fs.openSync(file, fs.constants.O_RDONLY | (fs.constants.O_NOFOLLOW ?? 0));
  try {
    const before = fs.fstatSync(fd);
    if (!before.isFile()) throw Error("not a regular file");
    if (workspace) {
      const descriptor = process.platform === "linux" ? fs.realpathSync("/proc/self/fd/" + fd) : fs.realpathSync(file);
      const relative = path.relative(fs.realpathSync(workspace), descriptor);
      if (!relative || relative === ".." || relative.startsWith(".." + path.sep) || path.isAbsolute(relative)) throw Error("file escapes remote workspace");
      const verified = fs.statSync(descriptor);
      if (verified.dev !== before.dev || verified.ino !== before.ino) throw Error("file changed while being opened");
    }
    if (offset > before.size) throw Error("file changed while being read");
    // Return metadata alone for oversized sources; the host owns the typed refusal.
    const expected = before.size > max ? 0 : Math.min(chunk, before.size - offset), buffer = Buffer.allocUnsafe(expected);
    let total = 0;
    while (total < buffer.length) {
      const count = fs.readSync(fd, buffer, total, buffer.length - total, offset + total);
      if (count === 0) break;
      total += count;
    }
    if (total !== expected) throw Error("file changed while being read");
    const after = fs.fstatSync(fd);
    const revision = stat => [stat.dev, stat.ino, stat.size, stat.mtimeMs, stat.ctimeMs].join(":");
    if (!after.isFile() || revision(after) !== revision(before)) throw Error("file changed while being read");
    process.stdout.write(JSON.stringify({ dataBase64: buffer.toString("base64"), size: before.size, revision: revision(before) }));
  } finally { fs.closeSync(fd); }
} catch (error) { process.stderr.write(error instanceof Error ? error.message : String(error)); process.exitCode = 1; }
`})))()}function fileExists(e){try{return!t(e).missing}catch{return!1}}function init_file_access_runtime(){return(init_file_access_runtime=e((()=>{i(),a(),m(),init_remote_workspace_file()})))()}function init_channel_metadata(){return(init_channel_metadata=e((()=>{h(),f()})))()}function init_security_runtime(){return(init_security_runtime=e((()=>{init_file_access_runtime(),init_channel_metadata(),f(),n(),i(),o(),c(),u(),l(),s(),g(),_(),a(),r(),d(),v()})))()}export{fileExists as n,init_file_access_runtime as r,init_security_runtime as t};