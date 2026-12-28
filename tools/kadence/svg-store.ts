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
import { siteDir } from "../lib/paths.ts";
import type { Computed } from "./capture.ts";

/** Grey for the editor preview (the image cannot inherit the text colour). */
const INK = "#1f2937";

/** data: URL of an SVG, readable in the block code. currentColor becomes the colour it had on the site (an image cannot
 *  inherit the text colour). */
const dataUrl = (svg: string, color = INK) =>
  "data:image/svg+xml," + encodeURIComponent(svg.replace(/currentColor/g, color)).replace(/%20/g, " ").replace(/%3D/g, "=").replace(/%3A/g, ":").replace(/%2F/g, "/").replace(/%22/g, "'");

export class SvgStore {
  readonly icons = new Set<string>();
  readonly drawings = new Map<string, string>();
  private symbols?: Map<string, { view: string; inner: string }>;
  /**
   * Icon boxes that became Kadence's own button icon (<a class="dd-i"><span class="dd-ic"><svg>…): box class →
   * classes of the buttons. The site CSS for the box is copied to Kadence's icon wrapper in those buttons
   * (tools/theme/build-theme.ts, css.ts iconWrapCss).
   */
  readonly iconWraps = new Map<string, Set<string>>();
  /** The page's computed styles (capture.ts), for the size and colour each SVG had on the site. */
  computed?: Map<string, Computed>;

  /** @param sprite the brand's icon sprite (iconSprite()) */
  constructor(private readonly sprite: string) {}

  /** A symbol of the sprite: its viewBox and drawing. */
  private symbol(name: string): { view: string; inner: string } | undefined {
    if (!this.symbols) {
      this.symbols = new Map();
      const doc = parseDocument(this.sprite, { decodeEntities: false });
      const all: Element[] = [];
      const walk = (nodes: never[]) => nodes.forEach((n: Element) => { if (n.type === "tag") { if (n.name === "symbol") all.push(n); walk(n.children as never[]); } });
      walk(doc.children as never[]);
      for (const s of all) this.symbols.set(s.attribs.id, { view: s.attribs.viewBox ?? s.attribs.viewbox ?? "0 0 24 24", inner: render(s.children, { decodeEntities: false } as never) });
    }
    return this.symbols.get(name);
  }

  /** The sprite's icon as standalone SVG code (stroke icons, like svg.i on the site). */
  iconSvg(name: string): string {
    const s = this.symbol(name);
    return s
      ? `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${s.view}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${s.inner}</svg>`
      : "";
  }

  /**
   * The editor image of an SVG. kid: its data-kid, for the size and colour it had on the site (capture.ts), so the
   * editor shows it at that size (the site CSS sizes the svg element, which the image is not).
   */
  image(what: { icon: string } | { svg: string }, kid?: string): Element {
    const seen = kid ? this.computed?.get(kid)?.desktop : undefined;
    const size: Record<string, string> = {};
    const w = parseFloat(seen?.boxWidth ?? ""), h = parseFloat(seen?.boxHeight ?? "");
    if (w > 0 && h > 0) Object.assign(size, { width: String(Math.round(w)), height: String(Math.round(h)) });
    const color = seen?.color && seen.color !== "rgba(0, 0, 0, 0)" ? seen.color : INK;
    if ("icon" in what) {
      this.icons.add(what.icon);
      return new Element("img", { class: "kit-i", "data-i": what.icon, alt: "", ...size, src: dataUrl(this.iconSvg(what.icon) || "<svg xmlns='http://www.w3.org/2000/svg'/>", color) });
    }
    // The capture's data-kid marks differ between builds: without them the hash stays the same for the same drawing.
    const svg = what.svg.replace(/\sdata-kid=(?:"[^"]*"|'[^']*')/g, "");
    const hash = createHash("md5").update(svg).digest("hex").slice(0, 10);
    this.drawings.set(hash, svg);
    const file = this.painted(this.standalone(svg), seen);
    return new Element("img", { class: "kit-svg", "data-svg": hash, alt: "", ...size, src: dataUrl(file, color) });
  }

  /**
   * The fill and stroke the drawing's shapes had on the site, on its <svg> (where the shapes inherit them, their own
   * attributes still win): the site CSS that paints them ("path{fill:none;stroke:…}") does not reach an image.
   */
  private painted(svg: string, seen?: Partial<Record<string, string>>): string {
    if (!seen?.shapeFill && !seen?.shapeStroke) return svg;
    const rgb = (v?: string) => (v && v !== "none" && !/^rgba\(0, 0, 0, 0\)$/.test(v) ? v : "none");
    const add: Record<string, string> = { fill: rgb(seen.shapeFill), stroke: rgb(seen.shapeStroke) };
    if (add.stroke !== "none") {
      if (seen.shapeStrokeWidth) add["stroke-width"] = String(parseFloat(seen.shapeStrokeWidth));
      if (seen.shapeLinecap && seen.shapeLinecap !== "butt") add["stroke-linecap"] = seen.shapeLinecap;
    }
    const root = /^<svg\b[^>]*>/.exec(svg);
    if (!root) return svg;
    const attrs = Object.entries(add)
      .filter(([k]) => !new RegExp(`\\s${k}=`).test(root[0]))
      .map(([k, v]) => ` ${k}="${v}"`)
      .join("");
    return attrs ? svg.replace(/^<svg\b/, `<svg${attrs}`) : svg;
  }

  /**
   * SVG code an image can draw by itself: xmlns added, and a <use href="#icon"> of the sprite replaced by the icon's
   * own drawing and viewBox (an image cannot reach the page's sprite, so it would be empty).
   */
  private standalone(svg: string): string {
    const withNs = /xmlns=/.test(svg) ? svg : svg.replace(/^<svg\b/, '<svg xmlns="http://www.w3.org/2000/svg"');
    const m = /^<svg\b([^>]*)>\s*<use\b[^>]*\bhref=["']#([\w-]+)["'][^>]*?\/?>(?:\s*<\/use>)?\s*<\/svg>$/.exec(withNs.trim());
    const sym = m ? this.symbol(m[2]) : undefined;
    if (!m || !sym) return withNs;
    const attrs = m[1].replace(/\s(?:viewBox|width|height|class)=(?:"[^"]*"|'[^']*')/gi, "");
    return `<svg${attrs} viewBox="${sym.view}">${sym.inner}</svg>`;
  }
}

/**
 * The brand's icon sprite: src/icons.html, or the hidden SVGs with <symbol>s in a built page, as one sprite (a page can
 * split its sprite over several <svg>s: every symbol is kept, the first <svg> holds them).
 */
export function iconSprite(site: string, firstPage: string): string {
  const src = join(siteDir(site), "src", "icons.html");
  if (existsSync(src)) return readFileSync(src, "utf8");
  const doc = parseDocument(readFileSync(join(siteDir(site), firstPage), "utf8"), { decodeEntities: false });
  const sprites = findAll((e) => e.name === "svg" && e.children.some((s) => s.type === "tag" && (s as Element).name === "symbol"), doc.children);
  if (!sprites.length) return '<svg width="0" height="0" style="position:absolute" aria-hidden="true"></svg>';
  const [first, ...rest] = sprites;
  const extra = rest.map((s) => render(s.children, { decodeEntities: false } as never)).join("");
  const own = render(first.children, { decodeEntities: false } as never);
  const open = render(first, { decodeEntities: false } as never).replace(/>[^]*$/, ">");
  return `${open}${own}${extra}</svg>`;
}
