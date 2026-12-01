/**
 * Computed styles (capture.ts) → Kadence block settings.
 *
 * Only plain values become settings: px sizes, solid colours, flex direction and alignment. Gradients, %, auto
 * margins, and every property the site changes on hover or from JS ("dynamic", see css-analyze.ts) stay in the
 * CSS, because a Kadence setting would win over the hover rule.
 *
 * Kadence prints some CSS even for empty settings (column gap, border width 0, centred content on tablet and
 * mobile). Those settings are always written, with the page's real values, so the defaults never show.
 */
import type { Computed, Device } from "./capture.ts";
import { DEVICES } from "./capture.ts";

type Attrs = Record<string, unknown>;
type Values = Computed[Device];

/** "12px" → 12; anything else → undefined. */
const px = (v?: string) => (v && /^-?[\d.]+px$/.test(v) ? Math.round(parseFloat(v) * 100) / 100 : undefined);

/** rgb()/rgba() → #rrggbb, or rgba(…) with alpha, or "transparent". */
export function color(v?: string): string | undefined {
  if (!v) return undefined;
  const m = /^rgba?\(\s*(\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\s*\)$/.exec(v);
  if (!m) return undefined;
  const a = m[4] === undefined ? 1 : Number(m[4]);
  if (a === 0) return "transparent";
  if (a < 1) return `rgba(${m[1]},${m[2]},${m[3]},${a})`;
  return "#" + [m[1], m[2], m[3]].map((n) => Number(n).toString(16).padStart(2, "0")).join("");
}

/** Four px values (top, right, bottom, left) or undefined when one is not plain px. */
function box(v: Values, keys: [string, string, string, string], skip = false): number[] | undefined {
  if (skip) return undefined;
  const out = keys.map((k) => px((v as Record<string, string>)[k]));
  return out.every((n) => n !== undefined) ? (out as number[]) : undefined;
}

/** Margins: left/right only when 0 (a computed "auto" margin is a px number that must not be fixed). */
function margins(v: Values): (number | string)[] | undefined {
  const m = box(v, ["marginTop", "marginRight", "marginBottom", "marginLeft"]);
  if (!m) return undefined;
  return [m[0], m[1] === 0 ? 0 : "", m[2], m[3] === 0 ? 0 : ""];
}

const SIDES = ["Top", "Right", "Bottom", "Left"] as const;
const RADII = ["borderTopLeftRadius", "borderTopRightRadius", "borderBottomRightRadius", "borderBottomLeftRadius"] as const;

/** Kadence border object: { top: [colour, style, width], …, unit: "px" }. */
function border(v: Values): Attrs | undefined {
  const out: Attrs = { unit: "px" };
  for (const s of SIDES) {
    const width = px(v[`border${s}Width`]);
    const style = v[`border${s}Style`];
    const c = color(v[`border${s}Color`]);
    if (width === undefined || !style) return undefined;
    out[s.toLowerCase()] = style === "none" || width === 0 ? ["", "", 0] : [c ?? "", style, width];
  }
  return out;
}

/** Same setting for desktop, tablet and mobile: [d, t, m] with "" where unknown. */
function per<T>(c: Computed, f: (v: Values) => T | undefined): (T | "")[] {
  return DEVICES.map((d) => f(c[d]) ?? "");
}
const any = (a: unknown[]) => a.some((x) => x !== "" && x !== undefined);

/** Properties the CSS changes on hover/focus/JS for this element: never Kadence settings. */
export type Dynamic = Set<string>;
const has = (dyn: Dynamic, ...props: string[]) => props.some((p) => [...dyn].some((d) => d === p || d.startsWith(p + "-")));

const BG = (v: Values) => (v.backgroundImage && v.backgroundImage !== "none" ? undefined : color(v.backgroundColor));

function responsive(attrs: Attrs, names: [string, string, string], values: unknown[]) {
  DEVICES.forEach((_, i) => {
    if (values[i] !== undefined && values[i] !== "") attrs[names[i]] = values[i];
  });
}

/** Kadence Section (column). */
export function columnAttrs(c: Computed | undefined, dyn: Dynamic): Attrs {
  if (!c) return {};
  const a: Attrs = {};
  if (!has(dyn, "padding")) {
    responsive(a, ["padding", "tabletPadding", "mobilePadding"], DEVICES.map((d) => box(c[d], ["paddingTop", "paddingRight", "paddingBottom", "paddingLeft"])));
    if (a.padding || a.tabletPadding || a.mobilePadding) a.paddingType = "px";
  }
  if (!has(dyn, "margin")) {
    responsive(a, ["margin", "tabletMargin", "mobileMargin"], DEVICES.map((d) => margins(c[d])));
    if (a.margin || a.tabletMargin || a.mobileMargin) a.marginType = "px";
  }
  if (!has(dyn, "background")) {
    const bg = BG(c.desktop);
    if (bg && bg !== "transparent") a.background = bg;
  }
  if (!has(dyn, "border-radius")) {
    responsive(a, ["borderRadius", "tabletBorderRadius", "mobileBorderRadius"], DEVICES.map((d) => box(c[d], [...RADII] as never)));
    if (a.borderRadius || a.tabletBorderRadius || a.mobileBorderRadius) a.borderRadiusUnit = "px";
  }
  // Kadence prints border-width:0 when no border is set, so always write the real border.
  if (!has(dyn, "border")) {
    responsive(a, ["borderStyle", "tabletBorderStyle", "mobileBorderStyle"], DEVICES.map((d) => (border(c[d]) ? [border(c[d])] : "")));
  }

  // Layout. Kadence: "vertical" = flex column (or a normal block), "horizontal" = flex row.
  const dir = per(c, (v) => {
    if (!v.display) return undefined;
    if (!/flex$/.test(v.display)) return "vertical";
    return { row: "horizontal", "row-reverse": "horizontal-reverse", column: "vertical", "column-reverse": "vertical-reverse" }[v.flexDirection ?? ""];
  });
  if (any(dir) && !has(dyn, "display", "flex-direction")) a.direction = dir;
  const isRow = (i: number) => /^horizontal/.test(String(dir[i] || dir[0]));
  const valign = (v?: string) =>
    ({ normal: "stretch", stretch: "stretch", "flex-start": "top", start: "top", center: "center", "flex-end": "bottom", end: "bottom" })[v ?? ""];
  const vjustify = (v?: string) =>
    ({ normal: "top", "flex-start": "top", start: "top", left: "top", center: "center", "flex-end": "bottom", end: "bottom", right: "bottom", "space-between": "space-between", "space-around": "space-around", "space-evenly": "space-evenly", stretch: "stretch" })[v ?? ""];
  const hjustify = (v?: string) => ({ normal: "flex-start", start: "flex-start", left: "flex-start", end: "flex-end", right: "flex-end" })[v ?? ""] ?? v;
  // Alignment only for flex elements: these settings make Kadence print display:flex (breaks grids).
  const isFlex = DEVICES.some((d) => /flex$/.test(c[d].display ?? ""));
  if (isFlex && !has(dyn, "justify-content", "align-items")) {
    const just: unknown[] = [];
    const va: unknown[] = [];
    DEVICES.forEach((d, i) => {
      const v = c[d];
      if (isRow(i)) {
        just.push(hjustify(v.justifyContent) ?? "");
        va.push(valign(v.alignItems) ?? "");
      } else {
        just.push(v.alignItems ?? "");
        va.push(vjustify(v.justifyContent) ?? "");
      }
    });
    if (any(just)) a.justifyContent = just;
    responsive(a, ["verticalAlignment", "verticalAlignmentTablet", "verticalAlignmentMobile"], va);
  }
  if (!has(dyn, "flex-wrap")) {
    const wrap = per(c, (v) => v.flexWrap);
    if (any(wrap)) a.wrapContent = wrap;
  }
  // Gaps: "custom" so 0 is printed as 0 (else Kadence uses its own gap).
  if (!has(dyn, "gap", "column-gap")) {
    a.gutter = per(c, (v) => (v.columnGap === "normal" ? 0 : px(v.columnGap)));
    a.gutterUnit = "px";
    a.gutterVariable = ["custom", "custom", "custom"];
  }
  if (!has(dyn, "gap", "row-gap")) {
    a.rowGap = per(c, (v) => (v.rowGap === "normal" ? 0 : px(v.rowGap)));
    a.rowGapUnit = "px";
    a.rowGapVariable = ["custom", "custom", "custom"];
  }
  if (!has(dyn, "text-align")) {
    const ta = per(c, (v) => ({ start: "left", end: "right", "-webkit-left": "left", "-webkit-center": "center", "-webkit-right": "right" })[v.textAlign ?? ""] ?? v.textAlign);
    if (any(ta)) a.textAlign = ta;
  }
  return a;
}

/** Kadence Advanced Heading. */
export function headingAttrs(c: Computed | undefined, dyn: Dynamic): Attrs {
  if (!c) return {};
  const a: Attrs = {};
  const d = c.desktop;
  if (!has(dyn, "color")) {
    const col = color(d.color);
    if (col) a.color = col;
  }
  if (!has(dyn, "font-size", "font")) {
    const size = per(c, (v) => px(v.fontSize));
    if (any(size)) {
      a.fontSize = size;
      a.sizeType = "px";
    }
  }
  if (!has(dyn, "line-height", "font")) {
    const lh = per(c, (v) => px(v.lineHeight));
    if (any(lh)) {
      a.fontHeight = lh;
      a.fontHeightType = "px";
    }
  }
  if (!has(dyn, "font-weight", "font") && d.fontWeight) a.fontWeight = d.fontWeight;
  if (!has(dyn, "font-style", "font") && d.fontStyle) a.fontStyle = d.fontStyle;
  if (!has(dyn, "letter-spacing")) {
    const ls = per(c, (v) => (v.letterSpacing === "normal" ? 0 : px(v.letterSpacing)));
    responsive(a, ["letterSpacing", "tabletLetterSpacing", "mobileLetterSpacing"], ls);
    if (any(ls)) a.letterSpacingType = "px";
  }
  if (!has(dyn, "text-transform") && d.textTransform && d.textTransform !== "none") a.textTransform = d.textTransform;
  if (!has(dyn, "text-align")) {
    const ta = per(c, (v) => ({ start: "left", end: "right" })[v.textAlign ?? ""] ?? v.textAlign);
    responsive(a, ["align", "tabletAlign", "mobileAlign"], ta);
  }
  if (!has(dyn, "margin")) {
    responsive(a, ["margin", "tabletMargin", "mobileMargin"], DEVICES.map((x) => margins(c[x])));
    if (a.margin || a.tabletMargin || a.mobileMargin) a.marginType = "px";
  }
  if (!has(dyn, "padding")) {
    responsive(a, ["padding", "tabletPadding", "mobilePadding"], DEVICES.map((x) => box(c[x], ["paddingTop", "paddingRight", "paddingBottom", "paddingLeft"])));
    if (a.padding || a.tabletPadding || a.mobilePadding) a.paddingType = "px";
  }
  if (!has(dyn, "background")) {
    const bg = BG(d);
    if (bg && bg !== "transparent") a.background = bg;
  }
  // <mark> inside the text: Kadence has its own mark colour (orange) unless set.
  if (d.markColor) {
    a.markColor = color(d.markColor) ?? "";
    a.markBG = color(d.markBackground) === "transparent" ? "" : (color(d.markBackground) ?? "");
  }
  return a;
}

/** Kadence Single Button. */
export function buttonAttrs(c: Computed | undefined, dyn: Dynamic): Attrs {
  if (!c) return {};
  const a: Attrs = {};
  const d = c.desktop;
  if (!has(dyn, "color")) {
    const col = color(d.color);
    if (col) a.color = col;
  }
  if (!has(dyn, "background")) {
    const bg = BG(d);
    if (bg) a.background = bg;
  }
  if (!has(dyn, "padding")) {
    responsive(a, ["padding", "tabletPadding", "mobilePadding"], DEVICES.map((x) => box(c[x], ["paddingTop", "paddingRight", "paddingBottom", "paddingLeft"])));
    if (a.padding || a.tabletPadding || a.mobilePadding) a.paddingUnit = "px";
  }
  if (!has(dyn, "border-radius")) {
    responsive(a, ["borderRadius", "tabletBorderRadius", "mobileBorderRadius"], DEVICES.map((x) => box(c[x], [...RADII] as never)));
    if (a.borderRadius || a.tabletBorderRadius || a.mobileBorderRadius) a.borderRadiusUnit = "px";
  }
  if (!has(dyn, "border")) {
    responsive(a, ["borderStyle", "tabletBorderStyle", "mobileBorderStyle"], DEVICES.map((x) => (border(c[x]) ? [border(c[x])] : "")));
  }
  const typo: Attrs = { family: "", google: false, variant: "", subset: "", loadGoogle: false, style: "", weight: "", textTransform: "" };
  let typed = false;
  if (!has(dyn, "font-size", "font")) {
    const size = per(c, (v) => px(v.fontSize));
    if (any(size)) Object.assign(typo, { size, sizeType: "px" }), (typed = true);
  }
  if (!has(dyn, "line-height", "font")) {
    const lh = per(c, (v) => px(v.lineHeight));
    if (any(lh)) Object.assign(typo, { lineHeight: lh, lineType: "px" }), (typed = true);
  }
  if (!has(dyn, "letter-spacing")) {
    const ls = per(c, (v) => (v.letterSpacing === "normal" ? 0 : px(v.letterSpacing)));
    if (any(ls)) Object.assign(typo, { letterSpacing: ls, letterType: "px" }), (typed = true);
  }
  if (!has(dyn, "font-weight", "font") && d.fontWeight) (typo.weight = d.fontWeight), (typed = true);
  if (!has(dyn, "font-style", "font") && d.fontStyle) (typo.style = d.fontStyle), (typed = true);
  if (!has(dyn, "text-transform") && d.textTransform && d.textTransform !== "none") (typo.textTransform = d.textTransform), (typed = true);
  if (typed) a.typography = [typo];
  return a;
}
