/** Links with text only (a.btn, text links, menu links) → Kadence Buttons + Single Button. */
import type { Element } from "domhandler";
import { decodeHTML } from "entities";
import { button, buttons } from "../blocks.ts";
import { buttonAttrs } from "../style-map.ts";
import { richText } from "./classify.ts";
import { blockInfo } from "./attrs.ts";
import { takePage, type ConvertContext } from "./context.ts";

const styledByClass = (className?: string) => !!className && className.split(/\s+/).some((c) => c && !/^kit-/.test(c));

export function buttonGroup(links: Element[], ctx: ConvertContext): string {
  const uid = ctx.nextId();
  const page = takePage(ctx);
  const inner = links.map((a) => {
    ctx.stats.blocks++;
    const info = blockInfo(a, ctx, "button", "a", ["href", "target"]);
    return button(ctx.nextId(), {
      text: richText(a, ctx.svgs),
      link: a.attribs.href != null ? decodeHTML(a.attribs.href) : undefined,
      target: a.attribs.target === "_blank" ? "_blank" : undefined,
      // A button with a class is styled by that class, written once in the site CSS (.btn, .btn-ghost …; the
      // primary one by Customize → Global → Buttons, kadence/buttons.ts). Only a link without one gets settings.
      ...(styledByClass(info.className) ? {} : buttonAttrs(info.computed, info.dynamic)),
      className: info.className,
      anchor: info.anchor,
      kitAttrs: info.kitAttrs,
    });
  });
  return buttons(uid, inner, page);
}
