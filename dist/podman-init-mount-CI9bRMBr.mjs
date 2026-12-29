import path from"node:path";
//!src/agents/sandbox/podman-init-mount.ts
const PODMAN_INIT_PATH=`/run/podman-init`;function mountTargetCoversPodmanInit(e){const t=path.posix.normalize(e);return t===`/`||t===`/run/podman-init`||`/run/podman-init`.startsWith(`${t}/`)||t.startsWith(`${`/run/podman-init`}/`)}export{mountTargetCoversPodmanInit as n,PODMAN_INIT_PATH as t};