/** Text elements (h1–h6, p, span, li, small …) → Kadence Advanced Heading. */
import type { Element } from "domhandler";
import { heading } from "../blocks.ts";
import { HEADING_TAGS, richText, splitAttrs } from "./classify.ts";
import { takePage, type ConvertContext } from "./context.ts";

export function headingBlock(el: Element, ctx: ConvertContext): string {
  ctx.stats.blocks++;
  const { className, attrs } = splitAttrs(el);
  const tag = HEADING_TAGS.has(el.name) ? el.name : "div";
  return heading(ctx.nextId(), tag, className, { kitTag: el.name, kitAttrs: attrs, ...takePage(ctx) }, richText(el, ctx.prefix));
}
