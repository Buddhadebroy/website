/**
 * Pages copied from a WordPress site that already uses Kadence (website/vuloform): their HTML is Kadence's own
 * markup. A Row Layout (.kb-row-layout-wrap > .kt-row-column-wrap > columns) becomes a Row Layout again and a
 * Section (.wp-block-kadence-column > .kt-inside-inner-col) a Section, each ONE block with its original classes
 * (kadence-column16_…, kb-row-layout-id16_…), so the old site's block CSS still matches. Kadence's own wrappers are
 * not converted a second time, and these blocks get no settings from computed styles: the old CSS styles them.
 */
import type { Element } from "domhandler";
import { decodeHTML } from "entities";
import { column, commentAttrs, SECTION_TAGS } from "../blocks.ts";
import { blockInfo } from "./attrs.ts";
import { columnAttrs } from "../style-map.ts";
import { isElement } from "./classify.ts";
import { inSection, pageWidth, takePage, type ConvertContext } from "./context.ts";
import { childBlocks, elementBlock } from "./index.ts";

const kids = (el: Element) => el.children.filter(isElement);
const has = (el: Element, c: string) => (el.attribs.class ?? "").split(/\s+/).includes(c);
const OWN = /^(wp-block-kadence-column|wp-block-kadence-rowlayout|kb-row-layout-wrap|inner-column-\d+|kb-section-has-link)$/;
const keep = (cls?: string) => (cls ?? "").split(/\s+/).filter((c) => c && !OWN.test(c)).join(" ") || undefined;

export const isKadenceColumn = (el: Element) => has(el, "wp-block-kadence-column") && kids(el).some((k) => has(k, "kt-inside-inner-col"));
export const isKadenceRow = (el: Element) => has(el, "kb-row-layout-wrap") && kids(el).some((k) => has(k, "kt-row-column-wrap"));

export function kadenceColumnBlock(el: Element, ctx: ConvertContext): string {
  ctx.stats.blocks++;
  const inner = kids(el).find((k) => has(k, "kt-inside-inner-col"))!;
  const overlay = kids(el).find((k) => k.name === "a" && has(k, "kb-section-link-overlay"));
  const info = blockInfo(el, ctx, "kadence", el.name);
  const tag = SECTION_TAGS.has(el.name) ? el.name : "div";
  return column(
    ctx.nextId(),
    {
      tag,
      className: keep(info.className),
      anchor: info.anchor,
      link: overlay?.attribs.href ? decodeHTML(overlay.attribs.href) : undefined,
      linkTarget: overlay?.attribs.target === "_blank",
      attrs: { ...layoutOf(inner, ctx, info.dynamic), ...pageWidth(el, ctx), kitAttrs: info.kitAttrs, ...takePage(ctx) },
    },
    inSection(ctx, () => childBlocks(inner, ctx)),
  );
}

/**
 * Kadence prints a Section's direction, wrapping, alignment and gaps for every Section (flex-direction:column when
 * none is set), and that beats the old site CSS: they are set from the layout the HTML site really has (measured
 * on its .kt-inside-inner-col).
 */
const LAYOUT_KEYS = ["direction", "wrapContent", "justifyContent", "verticalAlignment", "verticalAlignmentTablet", "verticalAlignmentMobile", "gutter", "gutterVariable", "rowGap", "rowGapVariable"];
function layoutOf(inner: Element, ctx: ConvertContext, dyn: Set<string>) {
  const c = ctx.computed.get(inner.attribs["data-kid"] ?? "");
  const all = columnAttrs(c, dyn) as Record<string, unknown>;
  return Object.fromEntries(LAYOUT_KEYS.filter((k) => all[k] !== undefined).map((k) => [k, all[k]]));
}

/** Kadence's layout classes on .kt-row-column-wrap → the Row's settings. */
function layout(wrap: Element) {
  const c = wrap.attribs.class ?? "";
  const get = (re: RegExp) => re.exec(c)?.[1];
  return {
    columns: Number(get(/\bkt-has-(\d)-columns\b/) ?? 1),
    colLayout: get(/\bkt-row-layout-(\S+)/) ?? "equal",
    tabletLayout: get(/\bkt-tab-layout-(\S+)/),
    mobileLayout: get(/\bkt-mobile-layout-(\S+)/),
    verticalAlignment: get(/\bkt-row-valign-(\S+)/),
    inheritMaxWidth: /\bkb-theme-content-width\b/.test(c) || undefined,
    // "Make inner columns height 100%": cards of one row stay equally tall.
    columnsInnerHeight: /\bkt-inner-column-height-full\b/.test(c) || undefined,
  };
}

/**
 * The old row's custom column widths (40/60 …, from the old block CSS): Kadence's settings for them, else Kadence's
 * CSS for the new row (equal columns) beats the old rule. Desktop widths also apply on tablet, as they did.
 */
const ORD = ["first", "second", "third", "fourth", "fifth", "sixth"];
function columnWidths(el: Element, ctx: ConvertContext, columns: number) {
  const id = /\bkb-row-layout-id([\w-]+)/.exec(el.attribs.class ?? "")?.[1];
  const w = id ? ctx.rowWidths?.get(id) : undefined;
  const out: Record<string, unknown> = {};
  // The old gap: Kadence subtracts its own gutter from the widths, and prints it as column-gap.
  const names = { desktop: "columnGutter", tablet: "tabletGutter", mobile: "mobileGutter" } as const;
  const custom: (number | string)[] = ["", "", ""];
  (["desktop", "tablet", "mobile"] as const).forEach((d, i) => {
    const g = w?.gap?.[d];
    if (g === undefined) return;
    if (typeof g === "number") {
      out[names[d]] = "custom";
      custom[i] = g;
    } else out[names[d]] = g;
  });
  if (custom.some((x) => x !== "")) Object.assign(out, { customGutter: custom, gutterType: "px" });
  const set = (pct: number[] | undefined, suffix: string) => {
    if (!pct || pct.length !== columns || pct.every((x) => Math.abs(x - pct[0]) < 0.5)) return;
    pct.forEach((x, i) => (out[`${ORD[i]}ColumnWidth${suffix}`] = Math.round(x * 100) / 100));
  };
  set(w?.desktop, "");
  if (w?.tablet && JSON.stringify(w.tablet) !== JSON.stringify(w.desktop)) set(w.tablet, "Tablet");
  // Phone widths of their own (the old rule for max-width:767px): else Kadence's mobile layout (equal, row) applies.
  if (w?.mobile) set(w.mobile, "Mobile");
  return out;
}

/** The row had no max-width on the old site at desktop width (measured). */
function unboxed(el: Element, ctx: ConvertContext) {
  const c = ctx.computed.get(el.attribs["data-kid"] ?? "");
  return !!c && c.desktop.maxWidth === "none";
}

export function kadenceRowBlock(el: Element, ctx: ConvertContext): string {
  ctx.stats.blocks++;
  const wrap = kids(el).find((k) => has(k, "kt-row-column-wrap"))!;
  const info = blockInfo(el, ctx, "kadence", el.name);
  const uid = ctx.nextId();
  const wasRow = ctx.inRow;
  ctx.inRow = true;
  const before: string[] = [];
  const cols = kids(wrap).map((k) => {
    if (isKadenceColumn(k)) return kadenceColumnBlock(k, ctx);
    // Anything else in the row (rare): its own Section.
    return column(ctx.nextId(), { tag: "div", attrs: {} }, [elementBlock(k, ctx)].filter(Boolean));
  });
  ctx.inRow = wasRow;
  const l = layout(wrap);
  const attrs = {
    uniqueID: uid,
    ...l,
    ...columnWidths(el, ctx, l.columns),
    tabletLayout: l.tabletLayout === "inherit" ? undefined : l.tabletLayout,
    // The source's own setting (kt-has-N-columns): Kadence lays more Sections than columns out in rows (vulomail.com:
    // six cards in a 2-column row), so the count of Sections is only the fallback.
    columns: /\bkt-has-\d-columns\b/.test(wrap.attribs.class ?? "") ? l.columns : Math.max(1, cols.length),
    // Full width: marked so (alignfull), or a top-level row the old site's own CSS let span the page (vulomail.com:
    // "alignnone" rows, .vm-canvas .entry-content > *{max-width:none}). Without it the theme caps a row at the
    // content width (.kit-page .entry-content > .wp-block-kadence-rowlayout:not(.alignfull)).
    align: has(el, "alignfull") || (!wasRow && !has(el, "alignwide") && unboxed(el, ctx)) ? "full" : undefined,
    htmlTag: el.name !== "div" ? el.name : undefined,
    // No Kadence padding: the old block CSS sets it on .kt-row-column-wrap.
    padding: ["", "", "", ""],
    kbVersion: 2,
    kitAttrs: info.kitAttrs,
    ...takePage(ctx),
    className: keep(info.className)?.replace(/\balign(full|none)\b/g, "").replace(/\s+/g, " ").trim() || undefined,
    anchor: info.anchor,
  };
  return [...before, `<!-- wp:kadence/rowlayout${commentAttrs(attrs)} -->\n${cols.join("\n\n")}\n<!-- /wp:kadence/rowlayout -->`].join("\n\n");
}
