/** Elements that hold other elements (div, section, ul, li, a card link …) → Kadence Section (kadence/column). */
import type { Element } from "domhandler";
import { decodeHTML } from "entities";
import { column, SECTION_TAGS } from "../blocks.ts";
import { columnAttrs } from "../style-map.ts";
import { isEmpty, VOID_TAGS } from "./classify.ts";
import { blockInfo } from "./attrs.ts";
import { inSection, pageWidth, takePage, type ConvertContext } from "./context.ts";
import { childBlocks } from "./index.ts";

export function columnBlock(el: Element, ctx: ConvertContext): string {
  ctx.stats.blocks++;
  // A <form>'s box is a <div> (class kit-form, so the site's form.x rules still match): the VuloForm block inside it
  // prints its own <form>, and a browser drops a form nested in a form (form.vuloform would never exist).
  const tag = el.name === "form" ? "div" : SECTION_TAGS.has(el.name) ? el.name : "div";
  // A link that holds blocks (a card) → the Section's own link setting.
  const isLink = el.name === "a" && el.attribs.href != null;
  const info = blockInfo(el, ctx, "column", tag, isLink ? ["href", "target", "rel"] : []);
  const uid = ctx.nextId();
  const attrs = { ...columnAttrs(info.computed, info.dynamic), ...pageWidth(el, ctx), kitAttrs: info.kitAttrs, ...takePage(ctx) };
  return column(
    uid,
    {
      tag,
      className: info.className,
      anchor: info.anchor,
      link: isLink ? decodeHTML(el.attribs.href) : undefined,
      linkTarget: isLink && el.attribs.target === "_blank",
      attrs,
    },
    VOID_TAGS.has(el.name) || isEmpty(el) ? [] : inSection(ctx, () => childBlocks(el, ctx)),
  );
}
