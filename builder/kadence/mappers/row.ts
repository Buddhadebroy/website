/** Top-level sections of the page → Kadence Row Layout with one Column. */
import type { Element } from "domhandler";
import { column, row } from "../blocks.ts";
import { ROW_TAGS, splitAttrs, tight } from "./classify.ts";
import { takePage, type ConvertContext } from "./context.ts";
import { childBlocks } from "./index.ts";

export function rowBlock(el: Element, ctx: ConvertContext): string {
  ctx.stats.blocks++;
  const { className, attrs } = splitAttrs(el);
  const rowAttrs = {
    uniqueID: ctx.nextId(),
    htmlTag: ROW_TAGS.has(el.name) ? el.name : undefined,
    className,
    kitTag: el.name,
    kitAttrs: attrs,
    ...takePage(ctx),
  };
  // The column only exists for the editor: kitTag "none" removes it on the front end.
  const inner = column(ctx.nextId(), undefined, { kitTag: "none", kitTight: tight(el.children) || undefined }, childBlocks(el, ctx));
  return row(rowAttrs, [inner]);
}
