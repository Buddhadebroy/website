/**
 * Inline SVGs inside text (icons and small drawings).
 *
 * In the block editor they are images whose src is the SVG itself (a data: URL), so no image files are needed:
 *   <img class="kit-i" data-i="arrow" src="data:image/svg+xml,…">     an icon of the brand's sprite
 *   <img class="kit-svg" data-svg="hash" src="data:image/svg+xml,…">  any other drawing (data/svgs.json)
 * The theme prints the original SVG on the front end (inc/kit.php astra_child_swap_svgs).
 */
import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { Element } from "domhandler";
import { parseDocument } from "htmlparser2";
import { findAll } from "domutils";
import render from "dom-serializer";
import { SITES } from "../lib/paths.ts";

/** Grey for the editor preview (the image cannot inherit the text colour). */
const INK = "#1f2937";

/** data: URL of an SVG, readable in the block code. */
const dataUrl = (svg: string) =>
  "data:image/svg+xml," + encodeURIComponent(svg.replace(/currentColor/g, INK)).replace(/%20/g, " ").replace(/%3D/g, "=").replace(/%3A/g, ":").replace(/%2F/g, "/").replace(/%22/g, "'");

export class SvgStore {
  readonly icons = new Set<string>();
  readonly drawings = new Map<string, string>();
  private symbols?: Map<string, { view: string; inner: string }>;

  /** @param sprite the brand's icon sprite (iconSprite()) */
  constructor(private readonly sprite: string) {}

  /** The sprite's icon as standalone SVG code (stroke icons, like svg.i on the site). */
  iconSvg(name: string): string {
    if (!this.symbols) {
      this.symbols = new Map();
      const doc = parseDocument(this.sprite, { decodeEntities: false });
      const all: Element[] = [];
      const walk = (nodes: never[]) => nodes.forEach((n: Element) => { if (n.type === "tag") { if (n.name === "symbol") all.push(n); walk(n.children as never[]); } });
      walk(doc.children as never[]);
      for (const s of all) this.symbols.set(s.attribs.id, { view: s.attribs.viewBox ?? s.attribs.viewbox ?? "0 0 24 24", inner: render(s.children, { decodeEntities: false } as never) });
    }
    const s = this.symbols.get(name);
    return s
      ? `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${s.view}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${s.inner}</svg>`
      : "";
  }

  image(what: { icon: string } | { svg: string }): Element {
    if ("icon" in what) {
      this.icons.add(what.icon);
      return new Element("img", { class: "kit-i", "data-i": what.icon, alt: "", src: dataUrl(this.iconSvg(what.icon) || "<svg xmlns='http://www.w3.org/2000/svg'/>") });
    }
    // The capture's data-kid marks differ between builds: without them the hash stays the same for the same drawing.
    const svg = what.svg.replace(/\sdata-kid=(?:"[^"]*"|'[^']*')/g, "");
    const hash = createHash("md5").update(svg).digest("hex").slice(0, 10);
    this.drawings.set(hash, svg);
    const file = /xmlns=/.test(svg) ? svg : svg.replace(/^<svg\b/, '<svg xmlns="http://www.w3.org/2000/svg"');
    return new Element("img", { class: "kit-svg", "data-svg": hash, alt: "", src: dataUrl(file) });
  }
}

/**
 * The brand's icon sprite: src/icons.html, or the hidden SVGs with <symbol>s in a built page, as one sprite (a page can
 * split its sprite over several <svg>s: every symbol is kept, the first <svg> holds them).
 */
export function iconSprite(site: string, firstPage: string): string {
  const src = join(SITES, site, "src", "icons.html");
  if (existsSync(src)) return readFileSync(src, "utf8");
  const doc = parseDocument(readFileSync(join(SITES, site, firstPage), "utf8"), { decodeEntities: false });
  const sprites = findAll((e) => e.name === "svg" && e.children.some((s) => s.type === "tag" && (s as Element).name === "symbol"), doc.children);
  if (!sprites.length) return '<svg width="0" height="0" style="position:absolute" aria-hidden="true"></svg>';
  const [first, ...rest] = sprites;
  const extra = rest.map((s) => render(s.children, { decodeEntities: false } as never)).join("");
  const own = render(first.children, { decodeEntities: false } as never);
  const open = render(first, { decodeEntities: false } as never).replace(/>[^]*$/, ">");
  return `${open}${own}${extra}</svg>`;
}
