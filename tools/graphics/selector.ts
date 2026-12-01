/** A tiny matcher for simple selectors: ".a.b", "div", "[attr]", "[attr=value]" and combinations, comma-separated. */
import type { Element } from "domhandler";

interface Simple {
  tag?: string;
  classes: string[];
  attrs: [string, string | undefined][];
}

function parse(selector: string): Simple {
  const out: Simple = { classes: [], attrs: [] };
  const re = /([a-z][a-z0-9-]*)|\.([\w-]+)|\[([\w:-]+)(?:=["']?([^\]"']*)["']?)?\]/gi;
  for (const m of selector.trim().matchAll(re)) {
    if (m[1]) out.tag = m[1].toLowerCase();
    else if (m[2]) out.classes.push(m[2]);
    else out.attrs.push([m[3], m[4]]);
  }
  return out;
}

/** Elements inside an element (stops counting at `max`). */
function descendants(el: Element, max: number): number {
  let n = 0;
  const walk = (e: Element) => {
    for (const c of e.children) {
      if (n >= max) return;
      if (c.type === "tag") {
        n++;
        walk(c as Element);
      }
    }
  };
  walk(el);
  return n;
}

/**
 * A graphic block instead of Kadence blocks:
 *   - data-graphic on the element (set while the site is built)
 *   - a class from the site's `graphics: [...]` list
 *   - a drawing the site hides from screen readers: aria-hidden="true" on an element (not a lone <svg> icon) with
 *     3+ elements inside: mockups, animated illustrations, demo windows. Its parts are decoration, not content to
 *     edit, so they stay one piece.
 */
export function matcher(selectors: string[] = []) {
  const list = selectors.flatMap((s) => s.split(",")).filter((s) => s.trim()).map(parse);
  return (el: Element): boolean => {
    if (el.attribs["data-graphic"] != null) return true;
    if (el.attribs["aria-hidden"] === "true" && el.name !== "svg" && descendants(el, 3) >= 3) return true;
    const cls = new Set((el.attribs.class ?? "").split(/\s+/));
    return list.some(
      (s) =>
        (!s.tag || s.tag === el.name) &&
        s.classes.every((c) => cls.has(c)) &&
        s.attrs.every(([k, v]) => el.attribs[k] != null && (v === undefined || el.attribs[k] === v)),
    );
  };
}
