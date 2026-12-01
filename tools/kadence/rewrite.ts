/**
 * Turns static-site links into WordPress links:
 *   pricing.html#plans  → /pricing/#plans      index.html → /
 *   assets/img/a.png    → <theme url>/assets/img/a.png
 */
import type { Element } from "domhandler";

export interface Rewriter {
  url(value: string): string;
  style(value: string): string;
}

export function rewriter(themeUrl: string, home = "/"): Rewriter {
  const base = home.endsWith("/") ? home : home + "/";
  const url = (v: string) => {
    if (/^(?:[a-z][a-z0-9+.-]*:|\/\/|#|\/)/i.test(v)) return v; // absolute, protocol, anchor or root path
    const clean = v.replace(/^\.\//, "");
    if (clean.startsWith("assets/")) return `${themeUrl}/${clean}`;
    const m = /^([\w-]+)\.html((?:[?#].*)?)$/.exec(clean);
    if (m) return (m[1] === "index" ? base : `${base}${m[1]}/`) + m[2];
    return v;
  };
  const style = (v: string) => v.replace(/url\((['"]?)(.*?)\1\)/g, (_, q, u) => `url(${q}${url(u)}${q})`);
  return { url, style };
}

const URL_ATTRS = ["href", "src", "poster", "data-src", "data-href", "action"];

/** Rewrite every link in an element tree, in place. */
export function rewriteTree(node: Element, rw: Rewriter) {
  for (const a of URL_ATTRS) if (node.attribs[a] != null) node.attribs[a] = rw.url(node.attribs[a]);
  if (node.attribs.srcset) {
    node.attribs.srcset = node.attribs.srcset
      .split(",")
      .map((s) => s.trim().replace(/^\S+/, (u) => rw.url(u)))
      .join(", ");
  }
  if (node.attribs.style) node.attribs.style = rw.style(node.attribs.style);
  for (const c of node.children) if (c.type === "tag" || c.type === "script" || c.type === "style") rewriteTree(c as Element, rw);
}
