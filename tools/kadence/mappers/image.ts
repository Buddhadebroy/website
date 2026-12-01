/** <img> → core Image block (classes on its <figure>, which is display: contents). */
import type { Element } from "domhandler";
import { decodeHTML } from "entities";
import { image } from "../blocks.ts";
import { blockInfo } from "./attrs.ts";
import { takePage, type ConvertContext } from "./context.ts";

export function imageBlock(el: Element, ctx: ConvertContext): string {
  ctx.stats.blocks++;
  const info = blockInfo(el, ctx, "image", "img", ["src", "alt"]);
  return image({
    url: decodeHTML(el.attribs.src ?? ""),
    alt: el.attribs.alt != null ? decodeHTML(el.attribs.alt) : "",
    className: info.className,
    anchor: info.anchor,
    kitAttrs: info.kitAttrs,
    ...takePage(ctx),
  });
}
