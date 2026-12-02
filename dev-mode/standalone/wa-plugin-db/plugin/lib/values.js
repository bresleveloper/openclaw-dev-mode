// protobuf values, which arrive in several shapes.

/** Integers arrive as numbers, Long objects, strings or bigints. */
export function toNumber(value) {
  if (typeof value === "number") {
    return Number.isFinite(value) ? value : null;
  }
  if (typeof value === "bigint" || (typeof value === "string" && value.trim() !== "")) {
    const number = Number(value);
    return Number.isFinite(number) ? number : null;
  }
  if (value && typeof value.low === "number") {
    return (value.high ?? 0) * 2 ** 32 + (value.low >>> 0);
  }
  return null;
}

/** Bytes arrive as Buffers or typed arrays; after a trip through JSON, as base64 strings. */
export function toBase64(value) {
  if (!value) {
    return null;
  }
  if (typeof value === "string") {
    return value;
  }
  const bytes = Buffer.from(value.type === "Buffer" ? value.data : value);
  return bytes.length > 0 ? bytes.toString("base64") : null;
}
