import { createHash } from "node:crypto";

/**
 * Stable Kadence uniqueIDs: prefix + 6 chars from the page name + counter.
 * The same page always gets the same IDs, so rebuilding does not create new Kadence CSS.
 */
export function idMaker(prefix: string, scope: string) {
  const base = prefix + createHash("md5").update(scope).digest("hex").slice(0, 6);
  let n = 0;
  return () => `${base}_${(++n).toString(16).padStart(4, "0")}`;
}
export type NextId = ReturnType<typeof idMaker>;
