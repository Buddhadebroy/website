/** Text elements (h1–h6, p, span, li, button, label …) → Kadence Advanced Heading. */
import type { ChildNode, Element } from "domhandler";
import { column, heading, SECTION_TAGS } from "../blocks.ts";
import { columnAttrs } from "../style-map.ts";
import { iconBlock, isIcon } from "./icon.ts";
import { headingAttrs } from "../style-map.ts";
import { HEADING_TAGS, INLINE_TAGS, isElement, richNodes, richText } from "./classify.ts";
import { blockInfo } from "./attrs.ts";
import { takePage, type ConvertContext } from "./context.ts";

/** Tag the block is saved with: the same tag when Kadence has it, else span (inline) or div. */
export const savedTag = (tag: string) => (HEADING_TAGS.has(tag) ? tag : INLINE_TAGS.has(tag) ? "span" : "div");

/** Tags that hold an icon next to their text as a Section (not h1–h6: a heading stays a heading). */
const ICON_TEXT_TAGS = new Set(["span", "div", "p", "li", "small", "b", "strong", "em", "label", "button", "i", "time"]);

/**
 * Text with an icon of its own (<span class="note"><svg class="i">…</svg> 15-day money-back</span>): a Section with
 * the element's tag and classes, holding the theme's Icon block and the text, so the icon is a block, not text.
 */
function iconTextBlock(el: Element, ctx: ConvertContext): string | null {
  if (!ICON_TEXT_TAGS.has(el.name)) return null;
  const nodes = el.children.filter((c) => !(c.type === "text" && !c.data.trim()) && c.type !== "comment");
  if (!nodes.some((c) => isElement(c) && isIcon(c)) || !nodes.some((c) => !(isElement(c) && isIcon(c)))) return null;
  ctx.stats.blocks++;
  const tag = SECTION_TAGS.has(el.name) ? el.name : "div";
  const info = blockInfo(el, ctx, "column", tag);
  const uid = ctx.nextId();
  const attrs: Record<string, unknown> = { ...columnAttrs(info.computed, info.dynamic), kitAttrs: info.kitAttrs, ...takePage(ctx) };
  // The gap between icon and text is always a setting: without one Kadence puts its default 16px gap there, which
  // beats the site CSS (a 6px gap) and can push the text onto a second line.
  const gap = (v?: string) => (v && /^[\d.]+px$/.test(v) ? Math.round(parseFloat(v) * 100) / 100 : 0);
  const d = info.computed?.desktop;
  if (attrs.gutter === undefined) Object.assign(attrs, { gutter: [gap(d?.columnGap), "", ""], gutterVariable: ["custom", "", ""] });
  if (attrs.rowGap === undefined) Object.assign(attrs, { rowGap: [gap(d?.rowGap), "", ""], rowGapVariable: ["custom", "", ""] });
  const inner: string[] = [];
  let run: ChildNode[] = [];
  const flush = () => {
    if (run.some((n) => n.type !== "text" || n.data.trim())) inner.push(textRunBlock(run, ctx));
    run = [];
  };
  for (const n of el.children) {
    if (n.type === "comment") continue;
    if (isElement(n) && isIcon(n)) {
      flush();
      inner.push(iconBlock(n, ctx));
    } else run.push(n);
  }
  flush();
  return column(uid, { tag, className: info.className, anchor: info.anchor, attrs }, inner);
}

export function headingBlock(el: Element, ctx: ConvertContext): string {
  const withIcon = iconTextBlock(el, ctx);
  if (withIcon) return withIcon;
  ctx.stats.blocks++;
  const tag = savedTag(el.name);
  const info = blockInfo(el, ctx, "heading", tag);
  const attrs = { ...headingAttrs(info.computed, info.dynamic), anchor: info.anchor, kitAttrs: info.kitAttrs, ...takePage(ctx) };
  return heading(ctx.nextId(), tag, info.className, attrs, richText(el, ctx.svgs));
}

/** Loose text (and inline elements) between block elements: a text-only heading. */
export function textRunBlock(nodes: ChildNode[], ctx: ConvertContext): string {
  ctx.stats.blocks++;
  return heading(ctx.nextId(), "span", "kit-text", { ...takePage(ctx) }, richNodes(nodes, ctx.svgs));
}
