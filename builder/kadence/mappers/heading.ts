/** Text elements (h1–h6, p, span, li, button, label …) → Kadence Advanced Heading. */
import type { ChildNode, Element } from "domhandler";
import { heading } from "../blocks.ts";
import { headingAttrs } from "../style-map.ts";
import { HEADING_TAGS, INLINE_TAGS, richNodes, richText } from "./classify.ts";
import { blockInfo } from "./attrs.ts";
import { takePage, type ConvertContext } from "./context.ts";

/** Tag the block is saved with: the same tag when Kadence has it, else span (inline) or div. */
export const savedTag = (tag: string) => (HEADING_TAGS.has(tag) ? tag : INLINE_TAGS.has(tag) ? "span" : "div");

export function headingBlock(el: Element, ctx: ConvertContext): string {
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
