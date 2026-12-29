import "./types.gateway-D8S21s0v.js";
type ResourceProfile = "standard" | "lean";
declare function getResourceProfile(): ResourceProfile;
declare function onResourceProfileChange(listener: (profile: ResourceProfile) => void): () => void;
export { getResourceProfile as n, onResourceProfileChange as r, ResourceProfile as t };