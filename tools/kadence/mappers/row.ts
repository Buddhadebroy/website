/**
 * A page's top-level <section> → Kadence Row Layout (like the hand-made pages in demo-kadance/): the section's
 * padding and background are row settings, its content container is the row's column. When the section holds
 * several elements, one plain column (kit-row-col) holds them.
 */
import type { Element } from "domhandler";
import { column, row } from "../blocks.ts";
import { rowAttrs } from "../style-map.ts";
import { blockInfo } from "./attrs.ts";
import { isElement, inlineOnly, hasText } from "./classify.ts";
import { takePage, type ConvertContext } from "./context.ts";
import { columnBlock } from "./column.ts";
import { childBlocks } from "./index.ts";

export const ROW_TAG = "section";

export function rowBlock(el: Element, ctx: ConvertContext): string {
  ctx.stats.blocks++;
  const info = blockInfo(el, ctx, "row", el.name);
  const uid = ctx.nextId();
  const attrs = { ...rowAttrs(info.computed, info.dynamic), kitAttrs: info.kitAttrs, ...takePage(ctx) };
  ctx.inRow = true;
  const kids = el.children.filter(isElement);
  const only = kids.length === 1 && !hasText(el) ? kids[0] : null;
  // A container that is itself a theme block (site.config.ts "blocks") stays that block, inside the plain column.
  const container =
    only && !ctx.themeBlock?.(only) && !ctx.graphics.isGraphic(only) && only.name !== "a" && only.name !== "img" && !inlineOnly(only) && ["div", "section", "article", "header", "footer", "aside", "nav", "main"].includes(only.name);
  let col: string;
  if (container) col = columnBlock(only!, ctx);
  else {
    ctx.stats.blocks++;
    ctx.entries.push({ type: "column", tag: "div", classes: ["kit-row-col"] });
    col = column(ctx.nextId(), { tag: "div", className: "kit-row-col", attrs: { rowGap: [0, "", ""], rowGapVariable: ["none", "", ""] } }, childBlocks(el, ctx));
  }
  ctx.inRow = false;
  return row(uid, { tag: el.name, className: info.className, anchor: info.anchor, attrs }, [col]);
}
