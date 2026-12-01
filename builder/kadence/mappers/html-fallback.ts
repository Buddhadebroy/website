/** Anything Kadence cannot edit well (forms, tables, SVG drawings, scripts, mixed content) → Custom HTML block. */
import type { Element } from "domhandler";
import { column, raw } from "../blocks.ts";
import { outerHTML } from "./classify.ts";
import { takePage, type ConvertContext } from "./context.ts";

export function htmlBlock(el: Element, ctx: ConvertContext): string {
  ctx.stats.html++;
  const page = takePage(ctx);
  // A page that starts with an HTML block still needs its page key: put it on an empty marker.
  const marker = page.kitPage ? column(ctx.nextId(), undefined, { kitTag: "none", ...page }, []) + "\n\n" : "";
  return marker + raw(outerHTML(el));
}
