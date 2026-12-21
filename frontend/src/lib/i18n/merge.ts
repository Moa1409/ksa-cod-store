/** Overlay translated fields onto the French source without dropping images, prices, or ids. */
export function mergeCopy<T>(base: T, patch: unknown): T {
  if (patch === undefined) return base;
  if (
    typeof base === "string" ||
    typeof base === "number" ||
    typeof base === "boolean" ||
    base == null
  ) {
    return patch as T;
  }
  if (Array.isArray(base)) {
    if (!Array.isArray(patch)) return base;
    return base.map((item, i) =>
      i < patch.length && patch[i] !== undefined ? mergeCopy(item, patch[i]) : item,
    ) as T;
  }
  if (typeof base === "object" && typeof patch === "object" && patch) {
    const out = { ...(base as object) } as Record<string, unknown>;
    for (const [key, value] of Object.entries(patch as object)) {
      if (value === undefined) continue;
      out[key] = key in out ? mergeCopy(out[key], value) : value;
    }
    return out as T;
  }
  return base;
}
