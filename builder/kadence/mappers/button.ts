/** Links with text only (a.btn, text links, menu links) → Kadence Advanced Button + Single Button. */
import type { Element } from "domhandler";
import { decodeHTML } from "entities";
import { button, buttons } from "../blocks.ts";
import { richText, splitAttrs } from "./classify.ts";
import { takePage, type ConvertContext } from "./context.ts";

export function buttonGroup(links: Element[], ctx: ConvertContext, isTight = false): string {
  const uid = ctx.nextId();
  const page = takePage(ctx);
  const inner = links.map((a, i) => {
    ctx.stats.blocks++;
    const { className, attrs } = splitAttrs(a, ["href", "target"]);
    return button(ctx.nextId(), {
      text: richText(a, ctx.prefix),
      link: a.attribs.href != null ? decodeHTML(a.attribs.href) : undefined,
      target: a.attribs.target === "_blank" ? "_blank" : undefined,
      className,
      kitTag: "a",
      kitAttrs: attrs,
      ...(i === 0 ? page : {}),
    });
  });
  return buttons(uid, inner, isTight);
}
