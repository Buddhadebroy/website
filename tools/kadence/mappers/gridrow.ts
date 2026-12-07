/**
 * A grid of equal boxes (cards side by side) → Kadence Row Layout with that many columns, as on dualcube.com: the
 * number of columns per device and the gutters are Row settings. Only when every box becomes a Section, there is
 * one box per column, and no box spans or is placed by hand; every other grid stays a Section with the site CSS.
 */
import type { Element } from "domhandler";
import { commentAttrs } from "../blocks.ts";
import { rowAttrs } from "../style-map.ts";
import { blockInfo } from "./attrs.ts";
import { hasText, holdsLinks, inlineOnly, isElement, isEmpty, isGraphicTag, VOID_TAGS } from "./classify.ts";
import { takePage, type ConvertContext } from "./context.ts";
import { columnBlock } from "./column.ts";
import { holdsOnlyIcon } from "./icon.ts";
import { isSimpleList } from "./list.ts";
import { isFaq } from "./faq.ts";

const kids = (el: Element) => el.children.filter(isElement);
const num = (v?: string) => (v && /^[\d.]+px$/.test(v) ? parseFloat(v) : v === "normal" ? 0 : undefined);
const LAYOUT: Record<number, string> = { 1: "row", 2: "two-grid", 3: "three-grid" };

export function isGridRow(el: Element, ctx: ConvertContext): boolean {
  if (el.name !== "div" || hasText(el) || isFaq(el)) return false;
  const c = ctx.computed.get(el.attribs["data-kid"] ?? "");
  const boxes = kids(el);
  const n = boxes.length;
  if (!c || n < 2 || n > 6) return false;
  if (c.desktop.display !== "grid" || Number(c.desktop.gridCols) !== n || c.desktop.gridEq !== "1") return false;
  // Tablet and mobile: a column count Kadence has a layout for, or unknown (it changes inside the breakpoint).
  for (const d of ["tablet", "mobile"] as const) {
    const cols = Number(c[d].gridCols || 0);
    if (cols && cols !== n && !LAYOUT[cols]) return false;
  }
  if (num(c.desktop.columnGap) === undefined || num(c.desktop.rowGap) === undefined) return false;
  return boxes.every((b) => {
    if (!["div", "article", "a"].includes(b.name) || ctx.graphics.isGraphic(b) || isGraphicTag(b) || isFaq(b) || isSimpleList(b)) return false;
    if (VOID_TAGS.has(b.name) || isEmpty(b) || holdsOnlyIcon(b)) return false;
    if (inlineOnly(b) && !(b.name !== "a" && holdsLinks(b))) return false;
    const bc = ctx.computed.get(b.attribs["data-kid"] ?? "");
    return !!bc && !(["desktop", "tablet", "mobile"] as const).some((d) => bc[d].gridPlaced || bc[d].display === "none");
  });
}

export function gridRowBlock(el: Element, ctx: ConvertContext): string {
  ctx.stats.blocks++;
  const info = blockInfo(el, ctx, "grid", "div");
  const c = info.computed!;
  const n = kids(el).length;
  const uid = ctx.nextId();
  const per = (k: "columnGap" | "rowGap") => {
    const d = num(c.desktop[k])!;
    const t = num(c.tablet[k]) ?? d;
    const m = num(c.mobile[k]) ?? t;
    return [d, t === d ? "" : t, m === t ? "" : m];
  };
  const layout = (d: "tablet" | "mobile") => {
    const cols = Number(c[d].gridCols || 0);
    // Unknown: what Kadence pages usually do, two columns on tablet and one on mobile.
    if (!cols) return d === "tablet" && n > 2 ? "two-grid" : d === "tablet" ? "equal" : "row";
    return cols === n ? "equal" : LAYOUT[cols];
  };
  const { bgColor: _bg, ...base } = rowAttrs(c, info.dynamic) as Record<string, unknown>;
  const attrs = {
    uniqueID: uid, columns: n, colLayout: "equal", tabletLayout: layout("tablet"), mobileLayout: layout("mobile"),
    columnGutter: "custom", customGutter: per("columnGap"), collapseGutter: "custom", customRowGutter: per("rowGap"),
    columnsInnerHeight: true, kbVersion: 2, ...base, kitAttrs: info.kitAttrs, ...takePage(ctx),
    className: ["kit-grid", info.className].filter(Boolean).join(" "), anchor: info.anchor,
  };
  const wasRow = ctx.inRow;
  ctx.inRow = true;
  const cols = kids(el).map((b) => columnBlock(b, ctx));
  ctx.inRow = wasRow;
  return `<!-- wp:kadence/rowlayout${commentAttrs(attrs)} -->\n${cols.join("\n\n")}\n<!-- /wp:kadence/rowlayout -->`;
}
