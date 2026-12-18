/**
 * Computed styles (capture.ts) → Kadence block settings.
 *
 * Only plain values become settings: px sizes, solid colours, flex direction and alignment. Gradients, %, auto
 * margins, and every property the site changes on hover or from JS ("dynamic", see css-analyze.ts) stay in the
 * CSS, because a Kadence setting would win over the hover rule.
 *
 * Settings are saved the way the Kadence editor saves them (see demo-kadance/): the desktop value, tablet and
 * mobile only where they differ, and nothing for 0 / default values. Kept even when 0: a row's padding and a
 * column's row gap (Kadence has its own defaults), a heading's margin (Astra's) and a button's box (Kadence's).
 */
import type { Computed, Device } from "./capture.ts";
import { DEVICES } from "./capture.ts";

type Attrs = Record<string, unknown>;
type Values = Computed[Device];

/** "12px" → 12; anything else → undefined. */
const px = (v?: string) => (v && /^-?[\d.]+px$/.test(v) ? Math.round(parseFloat(v) * 100) / 100 : undefined);

/** Chrome's computed oklab(L a b / alpha) of a color-mix() → rgb()/rgba(); other colours unchanged. Without it a border had
 *  a width but no colour, which Kadence prints as "transparent". */
function toRgb(v: string): string {
  const m = /^oklab\(\s*([-\d.e]+)\s+([-\d.e]+)\s+([-\d.e]+)(?:\s*\/\s*([-\d.e]+))?\s*\)$/.exec(v);
  if (!m) return v;
  const [L, a, b] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const n = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  const rgb = [4.0767416621 * l - 3.3077115913 * n + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * n - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * n + 1.707614701 * s];
  const to8 = (x: number) => Math.round(255 * Math.min(1, Math.max(0, x <= 0.0031308 ? 12.92 * x : 1.055 * x ** (1 / 2.4) - 0.055)));
  return `rgba(${rgb.map(to8).join(", ")}, ${m[4] ?? 1})`;
}

/** rgb()/rgba() → #rrggbb, or rgba(…) with alpha, or "transparent". */
export function color(v?: string): string | undefined {
  if (!v) return undefined;
  v = toRgb(v);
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
  // A box with a max-width and equal side margins is centred (mx-auto): Kadence's own margin rule would otherwise
  // reset the sides to 0 as soon as the top or bottom margin is set.
  const centred = m[1] > 0 && m[1] === m[3] && px(v.maxWidth) !== undefined;
  return [m[0], m[1] === 0 ? 0 : centred ? "auto" : "", m[2], m[3] === 0 ? 0 : centred ? "auto" : ""];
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

/**
 * Responsive values the way Kadence saves them: the desktop value, then tablet and mobile only where they differ
 * from the device above ("" = inherit).
 */
const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);
function slim<T>(v: (T | "" | undefined)[]): (T | "")[] {
  const d = v[0] ?? "";
  const t = v[1] ?? "";
  const m = v[2] ?? "";
  const tEff = t === "" ? d : t;
  return [d, same(t, d) ? "" : t, same(m, tEff) ? "" : m];
}

/** Same setting for desktop, tablet and mobile: [d, t, m], "" where unknown or inherited. */
function per<T>(c: Computed, f: (v: Values) => T | undefined): (T | "")[] {
  return slim(DEVICES.map((d) => f(c[d]) ?? ""));
}
const any = (a: unknown[]) => a.some((x) => x !== "" && x !== undefined);
const zero = (v: unknown) => v === undefined || v === "" || (Array.isArray(v) ? v.every(zero) : v === 0);

/** Properties the CSS changes on hover/focus/JS for this element: never Kadence settings. */
export type Dynamic = Set<string>;
const has = (dyn: Dynamic, ...props: string[]) => props.some((p) => [...dyn].some((d) => d === p || d.startsWith(p + "-")));

const BG = (v: Values) => (v.backgroundImage && v.backgroundImage !== "none" ? undefined : color(v.backgroundColor));

/** names = [desktop, tablet, mobile] attributes; only written when set, and nothing when all are 0 (unless keepZero). */
function responsive(attrs: Attrs, names: [string, string, string], values: unknown[], keepZero = false) {
  const v = slim(values);
  if (!keepZero && v.every(zero)) return;
  DEVICES.forEach((_, i) => {
    if (v[i] !== undefined && v[i] !== "") attrs[names[i]] = v[i];
  });
}

const PAD = ["paddingTop", "paddingRight", "paddingBottom", "paddingLeft"] as [string, string, string, string];
const hasBorder = (b?: Attrs) => !!b && ["top", "right", "bottom", "left"].some((s) => Number((b[s] as unknown[])[2]) > 0);

/** One CSS shadow ("rgba(0, 41, 145, 0.18) 0px 20px 50px -28px [inset]"); undefined for none or several. */
function shadow(v?: string) {
  if (!v || v === "none") return undefined;
  if ((v.match(/rgba?\(/g) ?? []).length !== 1) return undefined;
  const m = /^(rgba?\([^)]*\))\s+(-?[\d.]+)px\s+(-?[\d.]+)px(?:\s+(-?[\d.]+)px)?(?:\s+(-?[\d.]+)px)?(\s+inset)?$/.exec(v.trim());
  if (!m) return undefined;
  const c = /^rgba?\(\s*(\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?/.exec(m[1])!;
  const hex = "#" + [c[1], c[2], c[3]].map((n) => Number(n).toString(16).padStart(2, "0")).join("");
  return { rgba: m[1].replace(/\s+/g, ""), hex, opacity: c[4] === undefined ? 1 : Number(c[4]), h: +m[2], v: +m[3], blur: +(m[4] ?? 0), spread: +(m[5] ?? 0), inset: !!m[6] };
}

/** Kadence Row Layout: the section's padding (always, so Kadence's default padding never shows) and background. */
export function rowAttrs(c: Computed | undefined, dyn: Dynamic): Attrs {
  const a: Attrs = {};
  if (!c) return { padding: [0, 0, 0, 0] };
  if (!has(dyn, "padding")) responsive(a, ["padding", "tabletPadding", "mobilePadding"], DEVICES.map((d) => box(c[d], PAD)), true);
  if (!a.padding) a.padding = [0, 0, 0, 0];
  if (!has(dyn, "background")) {
    const bg = BG(c.desktop);
    if (bg && bg !== "transparent") a.bgColor = bg;
  }
  return a;
}

/** Kadence Section (column). */
export function columnAttrs(c: Computed | undefined, dyn: Dynamic): Attrs {
  if (!c) return {};
  const a: Attrs = {};
  if (!has(dyn, "padding")) responsive(a, ["padding", "tabletPadding", "mobilePadding"], DEVICES.map((d) => box(c[d], PAD)));
  if (!has(dyn, "margin")) responsive(a, ["margin", "tabletMargin", "mobileMargin"], DEVICES.map((d) => margins(c[d])));
  if (!has(dyn, "background")) {
    const bg = BG(c.desktop);
    if (bg && bg !== "transparent") a.background = bg;
  }
  if (!has(dyn, "border-radius")) responsive(a, ["borderRadius", "tabletBorderRadius", "mobileBorderRadius"], DEVICES.map((d) => box(c[d], [...RADII] as never)));
  if (!has(dyn, "border") && DEVICES.some((d) => hasBorder(border(c[d])))) {
    responsive(a, ["borderStyle", "tabletBorderStyle", "mobileBorderStyle"], DEVICES.map((d) => (border(c[d]) ? [border(c[d])] : "")), true);
  }
  if (!has(dyn, "box-shadow")) {
    const sh = shadow(c.desktop.boxShadow);
    if (sh) {
      a.displayShadow = true;
      a.shadow = [{ color: sh.hex, opacity: sh.opacity, spread: sh.spread, blur: sh.blur, hOffset: sh.h, vOffset: sh.v, inset: sh.inset }];
    }
  }

  // Layout. Kadence: "vertical" = flex column (or a normal block), "horizontal" = flex row.
  const dir = per(c, (v) => {
    if (!v.display) return undefined;
    if (!/flex$/.test(v.display)) return "vertical";
    return { row: "horizontal", "row-reverse": "horizontal-reverse", column: "vertical", "column-reverse": "vertical-reverse" }[v.flexDirection ?? ""];
  });
  const horizontal = dir.some((x) => /^horizontal/.test(String(x)));
  // A rule that shows/hides the element (display) is kept on the block itself, so the direction is still a setting.
  if (!has(dyn, "flex-direction") && dir.some((x) => x !== "" && x !== "vertical")) a.direction = dir;
  const isRow = (i: number) => /^horizontal/.test(String(dir.slice(0, i + 1).filter((x) => x !== "").pop() ?? ""));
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
        just.push(v.alignItems === "normal" || v.alignItems === "stretch" ? "" : (v.alignItems ?? ""));
        va.push(vjustify(v.justifyContent) ?? "");
      }
    });
    const j = slim(just);
    // A horizontal Section needs the value for every size: Kadence prints "flex-start" for an empty tablet or mobile.
    const full = horizontal ? just.map((x, i) => x || just.slice(0, i).filter(Boolean).pop() || "") : j;
    if (any(j) && !(j[0] === "flex-start" && !j[1] && !j[2])) a.justifyContent = full;
    const v = slim(va);
    // "top" is the default only of a vertical Section: Kadence centres the items of a horizontal one.
    if (horizontal || !(v[0] === "top" && !v[1] && !v[2])) responsive(a, ["verticalAlignment", "verticalAlignmentTablet", "verticalAlignmentMobile"], v);
  }
  if (!has(dyn, "flex-wrap")) {
    const wrap = per(c, (v) => v.flexWrap);
    // Kadence makes a horizontal Section wrap by default; the site's rows usually don't (nowrap), so that is written too.
    if (wrap.some((x) => x === "wrap" || x === "wrap-reverse") || (horizontal && wrap.some((x) => x === "nowrap"))) a.wrapContent = wrap;
  }
  // Gaps. Kadence has its own default gap, so the row gap is always written ("none" when 0).
  // Also for vertical Sections: Kadence prints its default column-gap on their inner box, which the site CSS may make a grid.
  if (!has(dyn, "gap", "column-gap")) {
    a.gutter = per(c, (v) => (v.columnGap === "normal" ? 0 : px(v.columnGap)));
    a.gutterVariable = ["custom", "", ""];
  }
  if (!has(dyn, "gap", "row-gap")) {
    const g = per(c, (v) => (v.rowGap === "normal" ? 0 : px(v.rowGap)));
    a.rowGap = g;
    a.rowGapVariable = g.every((x) => x === 0) ? ["none", "", ""] : ["custom", "", ""]; // "" = set by the site CSS (em, var …): Kadence prints nothing
  }
  if (!has(dyn, "text-align")) {
    const ta = per(c, (v) => ({ start: "left", end: "right", "-webkit-left": "left", "-webkit-center": "center", "-webkit-right": "right" })[v.textAlign ?? ""] ?? v.textAlign);
    if (ta.some((x) => x !== "" && x !== "left")) a.textAlign = ta;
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
    if (any(size)) a.fontSize = size;
  }
  if (!has(dyn, "line-height", "font")) {
    // Unitless (line height ÷ font size), as the site CSS writes it: inline children with another font size (<b>,
    // <small> …) then get their own line height, as in the HTML. A px value would be inherited as is.
    const lh = per(c, (v) => {
      const l = px(v.lineHeight), f = px(v.fontSize);
      return typeof l === "number" && typeof f === "number" && f > 0 ? Math.round((l / f) * 1000) / 1000 : undefined;
    });
    if (any(lh)) {
      a.fontHeight = lh;
      a.fontHeightType = "";
    }
  }
  if (!has(dyn, "font-weight", "font") && d.fontWeight) a.fontWeight = d.fontWeight;
  if (!has(dyn, "font-style", "font") && d.fontStyle && d.fontStyle !== "normal") a.fontStyle = d.fontStyle;
  if (!has(dyn, "letter-spacing")) {
    responsive(a, ["letterSpacing", "tabletLetterSpacing", "mobileLetterSpacing"], DEVICES.map((x) => (c[x].letterSpacing === "normal" ? 0 : px(c[x].letterSpacing))));
    if (a.letterSpacing !== undefined || a.tabletLetterSpacing !== undefined || a.mobileLetterSpacing !== undefined) a.letterSpacingType = "px";
  }
  if (!has(dyn, "text-transform") && d.textTransform && d.textTransform !== "none") a.textTransform = d.textTransform;
  if (!has(dyn, "text-align")) {
    const ta = per(c, (v) => ({ start: "left", end: "right" })[v.textAlign ?? ""] ?? v.textAlign);
    if (ta.some((x) => x !== "" && x !== "left")) responsive(a, ["align", "tabletAlign", "mobileAlign"], ta);
  }
  // Margin always: Astra gives h1–h6 and p a margin of their own.
  if (!has(dyn, "margin")) responsive(a, ["margin", "tabletMargin", "mobileMargin"], DEVICES.map((x) => margins(c[x])), true);
  if (!has(dyn, "padding")) responsive(a, ["padding", "tabletPadding", "mobilePadding"], DEVICES.map((x) => box(c[x], PAD)));
  if (!has(dyn, "background")) {
    const bg = BG(d);
    if (bg && bg !== "transparent") a.background = bg;
  }
  if (!has(dyn, "border") && DEVICES.some((x) => hasBorder(border(c[x])))) {
    responsive(a, ["borderStyle", "tabletBorderStyle", "mobileBorderStyle"], DEVICES.map((x) => (border(c[x]) ? [border(c[x])] : "")), true);
  }
  if (!has(dyn, "border-radius")) {
    responsive(a, ["borderRadius", "tabletBorderRadius", "mobileBorderRadius"], DEVICES.map((x) => box(c[x], [...RADII] as never)));
    if (a.borderRadius || a.tabletBorderRadius || a.mobileBorderRadius) a.borderRadiusUnit = "px";
  }
  if (!has(dyn, "text-shadow")) {
    const sh = shadow(d.textShadow);
    if (sh && !sh.inset) a.textShadow = [{ enable: true, color: sh.rgba, blur: sh.blur, hOffset: sh.h, vOffset: sh.v }];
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
    responsive(a, ["padding", "tabletPadding", "mobilePadding"], DEVICES.map((x) => box(c[x], PAD)), true);
    if (a.padding || a.tabletPadding || a.mobilePadding) a.paddingUnit = "px";
  }
  if (!has(dyn, "border-radius")) {
    responsive(a, ["borderRadius", "tabletBorderRadius", "mobileBorderRadius"], DEVICES.map((x) => box(c[x], [...RADII] as never)), true);
    if (a.borderRadius || a.tabletBorderRadius || a.mobileBorderRadius) a.borderRadiusUnit = "px";
  }
  if (!has(dyn, "border")) {
    responsive(a, ["borderStyle", "tabletBorderStyle", "mobileBorderStyle"], DEVICES.map((x) => (border(c[x]) ? [border(c[x])] : "")), true);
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

/** One px value that is the same on every device (tablet and mobile inherit), else undefined. */
function sameEverywhere(c: Computed, f: (v: Values) => string | undefined): number | undefined {
  const v = per(c, (x) => px(f(x)));
  return typeof v[0] === "number" && v[1] === "" && v[2] === "" ? v[0] : undefined;
}

/**
 * The theme's Icon block: the icon's width/height and, for a box that holds only the icon (<span class="ico">),
 * the box's background colour, width, height and corner radius — one block, no Section around it.
 * Sizes that change between devices, and properties the site changes on hover, stay in the site CSS.
 */
export function iconAttrs(icon: Computed | undefined, box: Computed | undefined, boxDyn: Dynamic): Attrs {
  const a: Attrs = {};
  if (icon) {
    const w = sameEverywhere(icon, (v) => v.boxWidth);
    const h = sameEverywhere(icon, (v) => v.boxHeight);
    if (w) a.iconWidth = w;
    if (h) a.iconHeight = h;
  }
  if (box) {
    if (!has(boxDyn, "background")) {
      const bg = BG(box.desktop);
      if (bg && bg !== "transparent") a.background = bg;
    }
    if (!has(boxDyn, "width")) {
      const w = sameEverywhere(box, (v) => v.boxWidth);
      if (w) a.boxWidth = w;
    }
    if (!has(boxDyn, "height")) {
      const h = sameEverywhere(box, (v) => v.boxHeight);
      if (h) a.boxHeight = h;
    }
    if (!has(boxDyn, "border-radius")) {
      const r = per(box, (v) => {
        const b = box4(v);
        return b && b.every((n) => n === b[0]) ? b[0] : undefined;
      });
      if (typeof r[0] === "number" && r[1] === "" && r[2] === "") a.boxRadius = r[0];
    }
  }
  return a;
}
const box4 = (v: Values) => box(v, [...RADII] as never);
