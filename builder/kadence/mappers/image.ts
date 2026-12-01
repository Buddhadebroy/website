/** <img> → core Image block. The theme prints the original <img> (with the src and alt set in the editor). */
import type { Element } from "domhandler";
import { decodeHTML } from "entities";
import { image } from "../blocks.ts";
import { splitAttrs } from "./classify.ts";
import { takePage, type ConvertContext } from "./context.ts";

export function imageBlock(el: Element, ctx: ConvertContext): string {
  ctx.stats.blocks++;
  const { className, attrs } = splitAttrs(el, ["src", "alt"]);
  return image({
    url: decodeHTML(el.attribs.src ?? ""),
    alt: el.attribs.alt != null ? decodeHTML(el.attribs.alt) : "",
    className,
    kitTag: "img",
    kitAttrs: attrs,
    ...takePage(ctx),
  });
}
