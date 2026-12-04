/** <img> → Kadence Image block: classes on its <figure> (display: contents), the site CSS on the <img>. */
import type { Element } from "domhandler";
import { decodeHTML } from "entities";
import { kadenceImage } from "../blocks.ts";
import { blockInfo } from "./attrs.ts";
import { takePage, type ConvertContext } from "./context.ts";

const size = (v?: string) => (v && /^\d+$/.test(v) ? Number(v) : undefined);

export function imageBlock(el: Element, ctx: ConvertContext): string {
  ctx.stats.blocks++;
  const info = blockInfo(el, ctx, "image", "img", ["src", "alt", "width", "height"]);
  return kadenceImage(ctx.nextId(), {
    url: decodeHTML(el.attribs.src ?? ""),
    alt: el.attribs.alt != null ? decodeHTML(el.attribs.alt) : "",
    width: size(el.attribs.width),
    height: size(el.attribs.height),
    className: info.className,
    anchor: info.anchor,
    attrs: { kitAttrs: info.kitAttrs, ...takePage(ctx) },
  });
}
