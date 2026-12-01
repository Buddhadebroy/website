/** <ul>/<ol> whose items hold only text → Kadence Icon List (no icon: the site CSS draws the bullets). */
import type { Element } from "domhandler";
import { iconList, listItem } from "../blocks.ts";
import { blockInfo } from "./attrs.ts";
import { inlineOnly, isElement, richText } from "./classify.ts";
import { takePage, type ConvertContext } from "./context.ts";
import type { Computed } from "../capture.ts";


/** A list Kadence's Icon List can hold: only <li> children with text, and no attributes on them. */
export function isSimpleList(el: Element) {
  if (el.name !== "ul" && el.name !== "ol") return false;
  if (el.children.some((c) => c.type === "text" && c.data.trim())) return false;
  const items = el.children.filter(isElement);
  return (
    items.length > 0 &&
    items.every((li) => li.name === "li" && Object.keys(li.attribs).every((k) => k === "data-kid") && inlineOnly(li) && li.children.length > 0)
  );
}

const px = (v?: string) => (v && /^-?[\d.]+px$/.test(v) ? Math.round(parseFloat(v)) : undefined);

export function listBlock(el: Element, ctx: ConvertContext): string {
  ctx.stats.blocks++;
  const info = blockInfo(el, ctx, "list", "div");
  const uid = ctx.nextId();
  const items = el.children.filter(isElement);
  // Space between items: the list's gap (flex/grid) or the first item's bottom margin.
  const first: Computed | undefined = items[0].attribs["data-kid"] ? ctx.computed.get(items[0].attribs["data-kid"]) : undefined;
  const d = info.computed?.desktop;
  const gap = d && /flex|grid/.test(d.display ?? "") ? px(d.rowGap) : px(first?.desktop.marginBottom);
  const attrs = { listGap: gap ?? 0, anchor: info.anchor, kitAttrs: info.kitAttrs, ...takePage(ctx) };
  const lis = items.map((li) => {
    ctx.stats.blocks++;
    ctx.entries.push({ type: "list", tag: "li", classes: [] });
    return listItem(ctx.nextId(), richText(li, ctx.svgs));
  });
  return iconList(uid, info.className, attrs, lis);
}
