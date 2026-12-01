/** Graphics (UI mockups, drawings, form controls, video …) → the theme's one Graphic block (builder/graphics). */
import type { Element } from "domhandler";
import { takePage, type ConvertContext } from "./context.ts";

export function graphicBlock(el: Element, ctx: ConvertContext): string {
  ctx.stats.graphics++;
  return ctx.graphics.block(el, ctx.where, takePage(ctx));
}
