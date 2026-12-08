/**
 * Icons that stand on their own → the theme's Icon block (<site>/icon, theme/astra-child/blocks/icon/): its SVG code,
 * size and colour are settings in the block sidebar, and the theme prints the <svg> itself with its classes (no
 * wrapper), so the site CSS (".mm-i > svg.i", ".ico svg.i" …) styles it like on the site.
 *
 * A sprite icon (<svg class="i"><use href="#arrow"/></svg>) gets the real drawing from the page's sprite, so the SVG
 * code is the whole icon, ready to edit. Icons inside text stay in the text (heading.ts).
 */
import render from "dom-serializer";
import type { Element } from "domhandler";
import { commentAttrs } from "../blocks.ts";
import { iconAttrs } from "../style-map.ts";
import { blockInfo } from "./attrs.ts";
import { iconName, isElement } from "./classify.ts";
import type { ConvertContext } from "./context.ts";

/** Sprite symbols of the page being converted: id → { viewBox, inner SVG }. Set by convert.ts for each page. */
let symbols = new Map<string, { viewBox: string; inner: string }>();

export function setIconSymbols(map: Map<string, { viewBox: string; inner: string }>) {
  symbols = map;
}

/** An <svg> icon on its own: a sprite icon, or a small inline SVG with class "i". */
export function isIcon(el: Element): boolean {
  if (el.name !== "svg") return false;
  if (iconName(el)) return true;
  return /(^|\s)i(\s|$)/.test(el.attribs.class ?? "");
}

/** An element that holds one icon and nothing else (no text): <span class="ico"><svg class="i">…</svg></span>. */
export function holdsOnlyIcon(el: Element): boolean {
  if (el.name === "svg" || el.name === "a" || el.name === "button") return false;
  if (el.children.some((c) => c.type === "text" && c.data.trim())) return false;
  const kids = el.children.filter(isElement);
  return kids.length === 1 && isIcon(kids[0]);
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;");

/** The icon's SVG code: the sprite symbol drawn inline, with the <svg>'s own attributes. */
function svgCode(el: Element): string {
  const attrs = Object.entries(el.attribs).filter(([k]) => k !== "data-kid" && k !== "aria-hidden");
  const name = iconName(el);
  const sym = name ? symbols.get(name) : undefined;
  if (name && sym) {
    const own = attrs.filter(([k]) => k !== "viewBox" && k !== "viewbox");
    const head = [`xmlns="http://www.w3.org/2000/svg"`, `viewBox="${esc(sym.viewBox)}"`, ...own.map(([k, v]) => `${k}="${esc(v)}"`)].join(" ");
    return `<svg ${head}>${sym.inner}</svg>`;
  }
  const clean = { ...el, attribs: Object.fromEntries(attrs) } as Element;
  return render(clean, { decodeEntities: false, xmlMode: true } as never).replace(/\s+/g, " ").replace(/>\s+</g, "><").trim();
}

const computedOf = (el: Element, ctx: ConvertContext) => (el.attribs["data-kid"] ? ctx.computed.get(el.attribs["data-kid"]) : undefined);

/** An icon on its own: the Icon block with its SVG code and the icon's width/height. */
export function iconBlock(el: Element, ctx: ConvertContext): string {
  ctx.entries.push({ type: "graphic", tag: "svg", classes: (el.attribs.class ?? "").split(/\s+/).filter(Boolean), id: el.attribs.id });
  const size = iconAttrs(computedOf(el, ctx), undefined, new Set());
  return `<!-- wp:${ctx.graphics.namespace}/icon${commentAttrs({ svg: svgCode(el), ...size })} /-->`;
}

/**
 * A box that holds only an icon (<span class="ico"><svg class="i">…</svg></span>): ONE Icon block. The box's
 * background colour, width, height and radius are the block's Background settings, and the box's classes, id and
 * other attributes stay on the block (the theme prints them on the box), so no Section wraps the icon.
 */
export function boxedIconBlock(el: Element, ctx: ConvertContext): string {
  const svg = el.children.find(isElement) as Element;
  ctx.entries.push({ type: "graphic", tag: "svg", classes: (svg.attribs.class ?? "").split(/\s+/).filter(Boolean), id: svg.attribs.id });
  const info = blockInfo(el, ctx, "column", "span");
  const attrs = {
    svg: svgCode(svg),
    box: true,
    ...iconAttrs(computedOf(svg, ctx), info.computed, info.dynamic),
    className: info.className,
    anchor: info.anchor,
    kitAttrs: info.kitAttrs,
  };
  return `<!-- wp:${ctx.graphics.namespace}/icon${commentAttrs(attrs)} /-->`;
}

/** The sprite <symbol>s of a page. */
export function spriteSymbols(nodes: Element[]): Map<string, { viewBox: string; inner: string }> {
  const out = new Map<string, { viewBox: string; inner: string }>();
  const walk = (list: Element[]) => {
    for (const n of list) {
      if (n.name === "symbol" && n.attribs.id) {
        const inner = n.children.map((c) => render(c, { decodeEntities: false, xmlMode: true } as never)).join("").replace(/\s+/g, " ").replace(/>\s+</g, "><").trim();
        out.set(n.attribs.id, { viewBox: n.attribs.viewBox ?? n.attribs.viewbox ?? "0 0 24 24", inner });
      } else walk(n.children.filter(isElement));
    }
  };
  walk(nodes);
  return out;
}
