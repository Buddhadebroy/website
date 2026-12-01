/** Text elements (h1–h6, p, span, li, button, label …) → Kadence Advanced Heading. */
import type { ChildNode, Element } from "domhandler";
import { heading } from "../blocks.ts";
import { HEADING_TAGS, INLINE_TAGS, richNodes, richText, splitAttrs } from "./classify.ts";
import { takePage, type ConvertContext } from "./context.ts";

/** Tag the block is saved with: the same tag when Kadence has it, else span (inline) or div. */
export const savedTag = (tag: string) => (HEADING_TAGS.has(tag) ? tag : INLINE_TAGS.has(tag) ? "span" : "div");

export function headingBlock(el: Element, ctx: ConvertContext): string {
  ctx.stats.blocks++;
  const { className, attrs } = splitAttrs(el);
  return heading(ctx.nextId(), savedTag(el.name), className, { kitTag: el.name, kitAttrs: attrs, ...takePage(ctx) }, richText(el, ctx.svgs));
}

/** Loose text (and inline elements) between block elements: a heading that prints only its text. */
export function textRunBlock(nodes: ChildNode[], ctx: ConvertContext): string {
  ctx.stats.blocks++;
  return heading(ctx.nextId(), "span", undefined, { kitTag: "none", ...takePage(ctx) }, richNodes(nodes, ctx.svgs));
}
