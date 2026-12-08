/**
 * <ul>/<ol> of text items → Kadence Icon List, every item editable.
 *
 * Items that start with a sprite icon (<svg class="i"><use href="#check"/></svg>, or a box that holds only one)
 * get that same icon as the list item's Kadence icon (registered by the theme, inc/icons.php), styled by the Icon
 * List's own settings: icon colour, size, line width, background/padding/radius (the "stacked" style), gap to the
 * text, alignment, the text's typography and columns. Settings shared by most items go on the list; an item that differs (a purple globe among green
 * ticks) gets its own. A list where only some items have an icon keeps
 * them in the text.
 * Without icons the site CSS draws the bullets (icon "").
 */
import type { Element } from "domhandler";
import { removeElement } from "domutils";
import { iconList, listItem } from "../blocks.ts";
import { color } from "../style-map.ts";
import { blockInfo } from "./attrs.ts";
import { iconName, inlineOnly, isElement, richText } from "./classify.ts";
import { takePage, type ConvertContext } from "./context.ts";
import type { Computed } from "../capture.ts";

/** A list Kadence's Icon List can hold: only <li> children with text (a class on them is kept). */
export function isSimpleList(el: Element) {
  if (el.name !== "ul" && el.name !== "ol") return false;
  if (el.children.some((c) => c.type === "text" && c.data.trim())) return false;
  const items = el.children.filter(isElement);
  return (
    items.length > 0 &&
    items.every((li) => li.name === "li" && Object.keys(li.attribs).every((k) => k === "data-kid" || k === "class") && inlineOnly(li) && li.children.length > 0)
  );
}

const px = (v?: string) => (v && /^-?[\d.]+px$/.test(v) ? Math.round(parseFloat(v)) : undefined);
const num = (v?: string) => px(v) ?? 0;

interface Lead {
  /** The node to take out of the text: the icon, or the box around it. */
  node: Element;
  svg: Element;
  box?: Element;
  icon: string;
}

/** The sprite icon an item starts with; the theme registers it with Kadence (inc/icons.php). */
function leadIcon(li: Element, ctx: ConvertContext): Lead | undefined {
  const first = li.children.find((c) => !(c.type === "text" && !c.data.trim()) && c.type !== "comment");
  if (!first || !isElement(first)) return undefined;
  let svg: Element | undefined;
  let box: Element | undefined;
  if (iconName(first) || (first.name === "svg" && kadenceIcon(first, ctx))) svg = first;
  else if (first.name !== "svg" && first.children.every((c) => (c.type === "text" && !c.data.trim()) || (isElement(c) && !!iconName(c)))) {
    const kids = first.children.filter(isElement);
    if (kids.length === 1) (svg = kids[0]), (box = first);
  }
  const name = svg && iconName(svg);
  // Kadence's own icon when the drawing is one (a tick → fe_check, as on dualcube.com), else the brand's icon.
  const icon = (svg && kadenceIcon(svg, ctx)) ?? (name && ctx.svgs.iconSvg(name) ? `fe_kit-${ctx.prefix}-${name}` : undefined);
  return svg && icon ? { node: box ?? svg, svg, box, icon } : undefined;
}

/** Drawings that are one of Kadence's built-in (Feather) icons, by their shape. */
const KADENCE_ICONS: [RegExp, string][] = [
  [/^(M5 12l5 5 9-10|M20 6 9 17l-5-5|M20 6L9 17l-5-5|points=20 6 9 17 4 12|M4 12l5 5L20 6|M5 13l4 4L19 7)$/, "fe_check"],
  [/^(M18 6 6 18M6 6l12 12|M18 6L6 18M6 6l12 12)$/, "fe_x"],
  [/^(M5 12h14M12 5l7 7-7 7|M5 12h14m-7-7 7 7-7 7)$/, "fe_arrowRight"],
];

/** The Kadence icon an <svg> (inline, or a sprite icon) draws, if it is one. */
function kadenceIcon(svg: Element, ctx: ConvertContext): string | undefined {
  const name = iconName(svg);
  const code = name ? ctx.svgs.iconSvg(name) : "";
  const shapes = name ? [...code.matchAll(/<(path|polyline)\b[^>]*?(?:\bd|\bpoints)="([^"]+)"/g)].map((m) => (m[1] === "polyline" ? "points=" : "") + m[2])
    : svg.children.filter(isElement).map((e) => (e.name === "polyline" ? "points=" + (e.attribs.points ?? "") : e.name === "path" ? e.attribs.d ?? "" : "?"));
  if (shapes.length !== 1) return undefined;
  const d = shapes[0].trim().replace(/\s+/g, " ").replace(/,/g, " ");
  return KADENCE_ICONS.find(([re]) => re.test(d))?.[1];
}

/** The look of one item's icon, as Kadence Icon List settings. */
function iconLook(lead: Lead, ctx: ConvertContext) {
  const get = (el?: Element): Computed | undefined => (el?.attribs["data-kid"] ? ctx.computed.get(el.attribs["data-kid"]) : undefined);
  const s = get(lead.svg)?.desktop;
  const b = get(lead.box)?.desktop ?? s;
  const look: Record<string, unknown> = {};
  const stroke = parseFloat(s?.strokeWidth ?? "");
  if (stroke > 0 && stroke !== 2) look.width = stroke;
  // A line icon is drawn in its stroke colour (stroke: var(--brand)), else in the text colour (currentColor).
  const c = color(s?.strokeColor) ?? color(s?.color);
  if (c && c !== "transparent") look.color = c;
  const size = px(get(lead.svg)?.desktop.boxWidth);
  // The box around the icon (its own background, or the wrapper's): Kadence's "stacked" style.
  const bg = color(b?.backgroundColor);
  if (bg && bg !== "transparent") {
    look.style = "stacked";
    look.background = bg;
    const boxSize = px(b?.boxWidth);
    const pad = b === s ? num(s?.paddingLeft) : boxSize && size ? Math.max(0, Math.round((boxSize - size) / 2)) : num(b?.paddingLeft);
    look.padding = pad;
    // Kadence's radius here is a % of the box: 50 = a circle.
    const rv = b?.borderTopLeftRadius ?? "";
    const r = /%$/.test(rv) ? parseFloat(rv) : px(rv) && boxSize ? (px(rv)! / boxSize) * 100 : 0;
    if (r) look.borderRadius = Math.min(50, Math.round(r));
    // Kadence's stacked style has a border by default: none unless the site draws one.
    const bw = b?.borderTopStyle !== "none" ? num(b?.borderTopWidth) : 0;
    look.borderWidth = bw;
    if (bw) look.border = color(b?.borderTopColor);
    // In a box the icon's own size is the drawing without the padding.
    if (size && b === s) look.size = Math.max(1, size - 2 * pad);
    else if (size) look.size = size;
  } else if (size) look.size = size;
  return look;
}

const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);

export function listBlock(el: Element, ctx: ConvertContext): string {
  ctx.stats.blocks++;
  const info = blockInfo(el, ctx, "list", "div");
  const uid = ctx.nextId();
  const items = el.children.filter(isElement);
  const kid = (e?: Element): Computed | undefined => (e?.attribs["data-kid"] ? ctx.computed.get(e.attribs["data-kid"]) : undefined);
  // Space between items: the list's gap (flex/grid) or the first item's bottom margin.
  const first = kid(items[0]);
  const d = info.computed?.desktop;
  const grid = /grid/.test(d?.display ?? "");
  const gap = d && /flex|grid/.test(d.display ?? "") ? px(d.rowGap) : px(first?.desktop.marginBottom);
  const attrs: Record<string, unknown> = { listGap: gap ?? 0, anchor: info.anchor, kitAttrs: info.kitAttrs, ...takePage(ctx) };
  // Columns: a grid list's tracks (Kadence's Columns setting, per device).
  if (grid && info.computed) {
    const cols = (dev: "desktop" | "tablet" | "mobile") => {
      return Number(info.computed![dev].gridCols ?? 0);
    };
    const [dc, tc, mc] = [cols("desktop"), cols("tablet"), cols("mobile")];
    if (dc > 1) attrs.columns = dc;
    if (tc && tc !== dc) attrs.tabletColumns = tc;
    if (mc && mc !== (tc || dc)) attrs.mobileColumns = mc;
    const cg = px(d?.columnGap);
    if (cg !== undefined && dc > 1) attrs.columnGap = cg;
  }

  const leads = items.map((li) => leadIcon(li, ctx));
  const withIcons = leads.every(Boolean);
  if (withIcons) {
    const looks = leads.map((l) => iconLook(l!, ctx));
    // The list's settings: the look and icon most items have.
    const count = (keyOf: (i: number) => string) => {
      const n = new Map<string, number>();
      items.forEach((_x, i) => n.set(keyOf(i), (n.get(keyOf(i)) ?? 0) + 1));
      return [...n.entries()].sort((a, b) => b[1] - a[1])[0][0];
    };
    const mainLook = JSON.parse(count((i) => JSON.stringify(looks[i]))) as Record<string, unknown>;
    const mainIcon = count((i) => leads[i]!.icon);
    attrs.icon = mainIcon;
    const { size, ...rest } = mainLook;
    Object.assign(attrs, rest);
    if (size) attrs.iconSize = [size, "", ""];
    // Gap between icon and text: the icon's (or box's) right margin plus the item's flex gap.
    const lead = leads[0]!;
    const iconBox = kid(lead.box ?? lead.svg)?.desktop;
    const li0 = first?.desktop;
    attrs.listLabelGap = num(iconBox?.marginRight) + (/flex|grid/.test(li0?.display ?? "") ? num(li0?.columnGap) : 0);
    const align = li0?.alignItems;
    attrs.iconAlign = align === "flex-start" || align === "start" ? "top" : align === "flex-end" || align === "end" ? "bottom" : "middle";
    // The text's look: Icon List → List Items typography.
    // The text's look of most items (the first may be a highlighted one).
    const styleKey = (e: Element) => {
      const v = kid(e)?.desktop;
      return v ? [v.fontSize, v.lineHeight, v.fontWeight, v.color].join("|") : "";
    };
    const common = count((i) => styleKey(items[i]));
    const li = kid(items.find((e) => styleKey(e) === common) ?? items[0])?.desktop;
    if (li) {
      const st: Record<string, unknown> = {
        size: [px(li.fontSize) ?? "", "", ""], sizeType: "px", lineHeight: [px(li.lineHeight) ?? "", "", ""], lineType: "px",
        letterSpacing: "", family: "", google: false, style: "", weight: li.fontWeight && li.fontWeight !== "400" ? li.fontWeight : "",
        variant: "", subset: "", loadGoogle: true, color: color(li.color) ?? "", textTransform: "",
      };
      // Kadence sets the text's look per list, not per item: what a highlighted item changes is left to the site CSS.
      const differs = (p: "fontSize" | "lineHeight" | "fontWeight" | "color") => new Set(items.map((e) => kid(e)?.desktop[p])).size > 1;
      if (differs("fontSize")) st.size = ["", "", ""];
      if (differs("lineHeight")) st.lineHeight = ["", "", ""];
      if (differs("fontWeight")) st.weight = "";
      if (differs("color")) st.color = "";
      attrs.listStyles = [st];
    }
    const lis = items.map((item, i) => {
      ctx.stats.blocks++;
      ctx.entries.push({ type: "list", tag: "li", classes: (item.attribs.class ?? "").split(/\s+/).filter(Boolean) });
      removeElement(leads[i]!.node);
      // The item's own settings: only where it differs from the list.
      const own: Record<string, unknown> = {};
      const look = looks[i];
      if (leads[i]!.icon !== mainIcon || look.width !== mainLook.width) own.icon = leads[i]!.icon;
      if (!same(look, mainLook)) {
        for (const [k, v] of Object.entries(look)) if (!same(v, mainLook[k])) own[k] = v;
        // Kadence applies an item's own colours and box only with the item's own style.
        if (look.style) Object.assign(own, { style: look.style, padding: look.padding, borderRadius: look.borderRadius, borderWidth: look.borderWidth });
      }
      if (item.attribs.class) own.className = item.attribs.class;
      return listItem(ctx.nextId(), richText(item, ctx.svgs).trim(), own);
    });
    // kit-ilist: the gap between icon and text is the block's setting (assets/kit/bridge.css).
    return iconList(uid, `kit-ilist ${info.className ?? ""}`.trim(), attrs, lis);
  }

  const lis = items.map((item) => {
    ctx.stats.blocks++;
    ctx.entries.push({ type: "list", tag: "li", classes: (item.attribs.class ?? "").split(/\s+/).filter(Boolean) });
    return listItem(ctx.nextId(), richText(item, ctx.svgs), item.attribs.class ? { className: item.attribs.class } : {});
  });
  return iconList(uid, info.className, attrs, lis);
}
