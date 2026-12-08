/** Links with text only (a.btn, text links, menu links) → Kadence Buttons + Single Button. */
import type { ChildNode, Element } from "domhandler";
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
/** A sprite icon in a box: <svg><use href="#name"/></svg>, with or without the "i" class iconName() asks for. */
function spriteIcon(el: Element): string | null {
  if (el.name !== "svg") return null;
  const kids = el.children.filter(isElement);
  const href = kids.length === 1 && kids[0].name === "use" ? (kids[0].attribs.href ?? kids[0].attribs["xlink:href"] ?? "") : "";
  return href.startsWith("#") ? href.slice(1) : null;
}

function buttonIcon(a: Element, ctx: ConvertContext, buttonClass?: string): { icon?: string; iconSide?: string; nodes: Element["children"] } {
  const nodes = a.children.filter((c) => !(c.type === "text" && !c.data.trim()));
  // An icon alone in a box (<span class="dd-ic"><svg><use href="#i-loop"/></svg></span>): the box's look goes with it
  // (its CSS is copied to Kadence's icon wrapper, see SvgStore.iconWraps), only for a button with a class of its own.
  const boxed = (c: ChildNode): Element | undefined => {
    if (!isElement(c) || !buttonClass || !c.attribs.class) return undefined;
    const kids = c.children.filter((k) => !(k.type === "text" && !k.data.trim()));
    return kids.length === 1 && isElement(kids[0]) && spriteIcon(kids[0]) ? kids[0] : undefined;
  };
  const icons = nodes.filter((c) => (isElement(c) && !!iconName(c as Element)) || !!boxed(c));
  if (icons.length !== 1 || nodes.length < 2) return { nodes: a.children };
  const node = icons[0] as Element;
  const svg = boxed(node) ?? node;
  const name = (iconName(svg) ?? spriteIcon(svg))!;
  const at = nodes.indexOf(node);
  if ((at !== 0 && at !== nodes.length - 1) || !ctx.svgs.iconSvg(name)) return { nodes: a.children };
  if (svg !== node) {
    const box = node.attribs.class.split(/\s+/).filter(Boolean)[0];
    if (!ctx.svgs.iconWraps.has(box)) ctx.svgs.iconWraps.set(box, new Set());
    ctx.svgs.iconWraps.get(box)!.add(buttonClass!);
  }
  return { icon: `fe_kit-${ctx.prefix}-${name}`, iconSide: at === 0 ? "left" : undefined, nodes: a.children.filter((c) => c !== node) };
}

const styledByClass = (className?: string) => !!className && className.split(/\s+/).some((c) => c && !/^kit-/.test(c));

export function buttonGroup(links: Element[], ctx: ConvertContext): string {
  const uid = ctx.nextId();
  const page = takePage(ctx);
  const inner = links.map((a) => {
    ctx.stats.blocks++;
    const info = blockInfo(a, ctx, "button", "a", ["href", "target"]);
    const inner = innerText(a);
    const ic = buttonIcon(inner, ctx, (info.className ?? "").split(/\s+/).find((c) => c && !/^kit-/.test(c)));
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
