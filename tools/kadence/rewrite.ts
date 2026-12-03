/**
 * Turns static-site links into WordPress links:
 *   pricing.html#plans  → /pricing/#plans      index.html → /
 *   assets/img/home/a.png → <site>/wp-content/uploads/<brand>-home-a.png   (an image of the Media Library; also assets/uploads/)
 *   assets/…              → <theme url>/assets/…
 *
 * Images are not part of the theme: the build copies them to theme/kadence-code/<brand>/images/ under these
 * names (mediaName), the user uploads them in Media → Add New, and the theme points each such link at the uploaded
 * file, wherever WordPress stored it (inc/media.php).
 */

/** Media Library file name of a site image: assets/img/home/h0.png → multivendorx-home-h0.png. */
export const mediaName = (brand: string, path: string) =>
  `${brand}-${path.replace(/^(\.\/)?assets\/(img|uploads)\//, "").split("/").join("-")}`.toLowerCase();

/** Site images that go to the Media Library (the icon sprite stays in the theme). */
export const isMediaImage = (path: string) => /^(\.\/)?assets\/(img|uploads)\/.+\.(png|jpe?g|gif|webp|avif|svg)$/i.test(path) && !/\/icons\.svg$/.test(path);
import type { Element } from "domhandler";

export interface Rewriter {
  url(value: string): string;
  style(value: string): string;
}

export function rewriter(themeUrl: string, home = "/", brand = ""): Rewriter {
  const base = home.endsWith("/") ? home : home + "/";
  const url = (v: string) => {
    if (/^(?:[a-z][a-z0-9+.-]*:|\/\/|#|\/)/i.test(v)) return v; // absolute, protocol, anchor or root path
    const clean = v.replace(/^\.\//, "");
    const [path, rest = ""] = clean.split(/(?=[?#])/);
    if (brand && isMediaImage(path)) return `${base}wp-content/uploads/${mediaName(brand, path)}${rest}`;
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
