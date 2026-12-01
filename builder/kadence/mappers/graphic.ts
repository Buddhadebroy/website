/** Graphics (UI mockups, drawings, form controls, video …) → the theme's one Graphic block (builder/graphics). */
import type { Element } from "domhandler";
import { takePage, type ConvertContext } from "./context.ts";

/** data-kid marks (capture.ts) are not part of the graphic's HTML. */
function unmark(el: Element) {
  delete el.attribs["data-kid"];
  for (const c of el.children) if (c.type === "tag" || c.type === "script" || c.type === "style") unmark(c as Element);
}

export function graphicBlock(el: Element, ctx: ConvertContext): string {
  ctx.stats.graphics++;
  unmark(el);
  ctx.entries.push({ type: "graphic", tag: el.name, classes: (el.attribs.class ?? "").split(/\s+/).filter(Boolean), id: el.attribs.id });
  return ctx.graphics.block(el, ctx.where, takePage(ctx));
}
