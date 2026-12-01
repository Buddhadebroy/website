/** Elements that hold other elements (div, ul, li, table, form, a card link …) → Kadence Column. */
import type { Element } from "domhandler";
import { column } from "../blocks.ts";
import { isEmpty, splitAttrs, tight, VOID_TAGS } from "./classify.ts";
import { takePage, type ConvertContext } from "./context.ts";
import { childBlocks } from "./index.ts";

export function columnBlock(el: Element, ctx: ConvertContext): string {
  ctx.stats.blocks++;
  const { className, attrs } = splitAttrs(el);
  const uid = ctx.nextId();
  const extra = { kitTag: el.name, kitAttrs: attrs, kitTight: tight(el.children) || undefined, ...takePage(ctx) };
  return column(uid, className, extra, VOID_TAGS.has(el.name) || isEmpty(el) ? [] : childBlocks(el, ctx));
}
