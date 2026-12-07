/** Links with text only (a.btn, text links, menu links) → Kadence Buttons + Single Button. */
import type { Element } from "domhandler";
import { decodeHTML } from "entities";
import { button, buttons } from "../blocks.ts";
import { buttonAttrs } from "../style-map.ts";
import { iconName, isElement, richNodes, richText } from "./classify.ts";
import { blockInfo } from "./attrs.ts";
import { takePage, type ConvertContext } from "./context.ts";

const innerText = (a: Element): Element => {
  const kids = a.children.filter((c) => !(c.type === "text" && !c.data.trim()));
  const only = kids.length === 1 && kids[0].type === "tag" ? (kids[0] as Element) : null;
  return only && (only.attribs.class ?? "").split(/\s+/).includes("kt-btn-inner-text") ? only : a;
};

/**
 * A sprite icon at the start or end of the button's text → Kadence's own button icon (the brand's icons are
 * registered with Kadence as fe_kit-<prefix>-<name>, inc/icons.php), not an icon inside the text.
 */
function buttonIcon(a: Element, ctx: ConvertContext): { icon?: string; iconSide?: string; nodes: Element["children"] } {
  const nodes = a.children.filter((c) => !(c.type === "text" && !c.data.trim()));
  const icons = nodes.filter((c) => isElement(c) && !!iconName(c as Element));
  if (icons.length !== 1 || nodes.length < 2) return { nodes: a.children };
  const svg = icons[0] as Element;
  const name = iconName(svg)!;
  const at = nodes.indexOf(svg);
  if ((at !== 0 && at !== nodes.length - 1) || !ctx.svgs.iconSvg(name)) return { nodes: a.children };
  return { icon: `fe_kit-${ctx.prefix}-${name}`, iconSide: at === 0 ? "left" : undefined, nodes: a.children.filter((c) => c !== svg) };
}

const styledByClass = (className?: string) => !!className && className.split(/\s+/).some((c) => c && !/^kit-/.test(c));

export function buttonGroup(links: Element[], ctx: ConvertContext): string {
  const uid = ctx.nextId();
  const page = takePage(ctx);
  const inner = links.map((a) => {
    ctx.stats.blocks++;
    const info = blockInfo(a, ctx, "button", "a", ["href", "target"]);
    const inner = innerText(a);
    const ic = buttonIcon(inner, ctx);
    return button(ctx.nextId(), {
      // A copied Kadence button already holds Kadence's <span class="kt-btn-inner-text">: only its content.
      text: ic.icon ? richNodes(ic.nodes, ctx.svgs) : richText(inner, ctx.svgs),
      icon: ic.icon,
      iconSide: ic.iconSide,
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
