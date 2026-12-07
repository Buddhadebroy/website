import { createHash } from "node:crypto";

/**
 * Stable Kadence uniqueIDs: prefix _ 6 chars from the page name _ counter (mvx_60bc47_0003).
 * The same page always gets the same IDs, so rebuilding does not create new Kadence CSS.
 * Three parts on purpose: Kadence replaces any two-part ID ("a_b") whose first part is not the post ID, on every
 * block when the editor opens. On a big page that left the editor blank for minutes and made the page "changed".
 */
export function idMaker(prefix: string, scope: string) {
  const base = `${prefix}_${createHash("md5").update(scope).digest("hex").slice(0, 6)}`;
  let n = 0;
  return () => `${base}_${(++n).toString(16).padStart(4, "0")}`;
}
export type NextId = ReturnType<typeof idMaker>;
