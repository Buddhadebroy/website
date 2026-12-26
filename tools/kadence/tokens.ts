/**
 * No hardcoded colours or fonts in a brand's CSS: every colour and font-family becomes a Customizer value.
 *
 * Colours → Astra's 9 global colours (Appearance → Customize → Global → Colors), the same palette the blocks use:
 *   a palette colour            var(--ast-global-color-N)
 *   a shade between two of them color-mix(in srgb, var(--ast-global-color-N) 12%, var(--ast-global-color-M))
 *   a transparent version       color-mix(in srgb, <one of the above> 40%, transparent)
 * A colour no mix of the palette comes close to (a green tick, a partner's logo colour) becomes a brand colour
 * var(--kit-color-N): data/tokens.json holds its value and the brand's Customizer section edits it.
 *
 * Fonts → none: every font-family declaration and font variable is removed, and the font shorthand becomes its
 * longhands without the family (font: 600 16px/1 var(--body) → font-weight, font-size, line-height), so text inherits
 * Astra's Global → Typography. A shorthand left with a removed variable is invalid: the browser then drops the whole
 * declaration and, on <body>, falls back to Times New Roman.
 *
 * Change a colour or font in the Customizer and every rule that used it follows.
 */
import postcss from "postcss";

export interface Tokens {
  /** kit-color-N → #rrggbb */
  colors: Record<string, string>;
  /** body | heading | mono | font-N → the site's font stack */
  fonts: Record<string, string>;
}

type RGB = [number, number, number];

/** How close (CIE76 ΔE) a mix must be to replace a colour: about the smallest difference the eye notices side by side. */
const CLOSE = 4;

const NAMED: Record<string, string> = { white: "#ffffff", black: "#000000" };
const COLOR = /#[0-9a-fA-F]{3,8}\b|rgba?\([^()]*\)|hsla?\([^()]*\)|(?<![\w-])(?:white|black)(?![\w-])/g;
const GENERIC = /\b(sans-serif|serif|monospace|system-ui|ui-monospace|ui-sans-serif|cursive)\b/;

const KEYWORD = /^(inherit|initial|unset|revert|revert-layer)$/i;

/** Splits a CSS value at its top-level spaces (not inside brackets or quotes). */
function words(v: string): string[] {
  return v.trim().match(/(?:"[^"]*"|'[^']*'|\((?:[^()]|\((?:[^()]|\([^()]*\))*\))*\)|[^\s"'()])+/g) ?? [];
}

/**
 * The font shorthand as longhands without its family. The shorthand resets what it does not name, so every longhand is
 * written. Undefined when it names no family (inherit, or a value the browser ignores anyway).
 */
export function fontLonghands(value: string): [string, string][] | undefined {
  const w = words(value.replace(/\s*\/\s*/g, "/"));
  const at = w.findIndex((t) => !/^\d+$/.test(t) && /^(\.?\d|clamp\(|calc\(|min\(|max\(|var\(--[\w-]*size|(x{1,3}-)?(small|large)(\/|$)|medium(\/|$)|smaller|larger)/i.test(t));
  const family = w.slice(at + 1).join(" ");
  if (at < 0 || !family || KEYWORD.test(family)) return undefined;
  const before = w.slice(0, at);
  // "16px/1.4", "clamp(…)/1": the line height follows the slash outside the brackets.
  const [, size, lineHeight] = /^((?:[^/()]|\((?:[^()]|\((?:[^()]|\([^()]*\))*\))*\))+)(?:\/(.+))?$/.exec(w[at]) ?? [, w[at], undefined];
  return [
    ["font-style", before.find((t) => /^(italic|oblique)$/i.test(t)) ?? "normal"],
    ["font-weight", before.find((t) => /^(\d+|bold|bolder|lighter|var\(.*\))$/i.test(t)) ?? "400"],
    ["font-size", size!],
    ["line-height", lineHeight ?? "normal"],
  ];
}

/** Removes every font family from a CSS text (see the header comment). Icon fonts' @font-face rules stay. */
export function stripFonts(root: postcss.Root) {
  root.walkDecls((d) => {
    if (d.parent?.type === "atrule" && (d.parent as postcss.AtRule).name === "font-face") return;
    if (isFontFamily(d.prop, d.value)) d.remove();
    else if (/^font$/i.test(d.prop)) {
      const long = fontLonghands(d.value);
      if (long) d.replaceWith(...long.map(([prop, value]) => d.clone({ prop, value })));
    }
  });
}

/** A style="…" value without its font-family (quotes there are &quot;, whose ";" does not end the declaration). */
export function stripInlineFonts(style: string): string {
  return style.replace(/(?<![\w-])font-family\s*:(?!\s*inherit)(?:&(?:quot|#0?39|apos);|[^;])*;?\s*/gi, "");
}

/** A font-family value, or a custom property that holds a font family. */
function isFontFamily(prop: string, value: string): boolean {
  const v = value.trim();
  // var(--x, inherit): a block's own font setting (the FAQ block), the Customizer's font when it is not set.
  if (KEYWORD.test(v) || /^var\(--[\w-]+,\s*inherit\)$/.test(v)) return false;
  if (/^font-family$/i.test(prop)) return true;
  if (!prop.startsWith("--") || /[;{}]/.test(v)) return false;
  return GENERIC.test(v) || (/font/i.test(prop) && !/size|weight|style|feature|variation|stretch|spacing|height/i.test(prop) && /^(["']|var\(--[\w-]*font)/i.test(v));
}

/** A colour literal → [r, g, b, alpha], or undefined. */
function parse(v: string): [number, number, number, number] | undefined {
  const s = v.trim().toLowerCase();
  if (NAMED[s]) return parse(NAMED[s]);
  let m = /^#([0-9a-f]{3,8})$/.exec(s);
  if (m) {
    let h = m[1];
    if (h.length === 3 || h.length === 4) h = [...h].map((c) => c + c).join("");
    if (h.length !== 6 && h.length !== 8) return undefined;
    const n = (i: number) => parseInt(h.slice(i, i + 2), 16);
    return [n(0), n(2), n(4), h.length === 8 ? n(6) / 255 : 1];
  }
  m = /^rgba?\((.*)\)$/.exec(s);
  if (m) {
    const parts = m[1].split(/[\s,/]+/).filter(Boolean);
    if (parts.length < 3) return undefined;
    const ch = (p: string) => (p.endsWith("%") ? (parseFloat(p) * 255) / 100 : parseFloat(p));
    const a = parts[3] === undefined ? 1 : parts[3].endsWith("%") ? parseFloat(parts[3]) / 100 : parseFloat(parts[3]);
    const out = [ch(parts[0]), ch(parts[1]), ch(parts[2]), a] as [number, number, number, number];
    return out.every((x) => Number.isFinite(x)) ? out : undefined;
  }
  m = /^hsla?\((.*)\)$/.exec(s);
  if (m) {
    const parts = m[1].split(/[\s,/]+/).filter(Boolean);
    if (parts.length < 3) return undefined;
    const h = parseFloat(parts[0]) / 360;
    const sat = parseFloat(parts[1]) / 100;
    const l = parseFloat(parts[2]) / 100;
    const a = parts[3] === undefined ? 1 : parts[3].endsWith("%") ? parseFloat(parts[3]) / 100 : parseFloat(parts[3]);
    const q = l < 0.5 ? l * (1 + sat) : l + sat - l * sat;
    const p = 2 * l - q;
    const f = (t: number) => {
      t = (t + 1) % 1;
      return 255 * (t < 1 / 6 ? p + (q - p) * 6 * t : t < 1 / 2 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p);
    };
    const out = [f(h + 1 / 3), f(h), f(h - 1 / 3), a] as [number, number, number, number];
    return out.every((x) => Number.isFinite(x)) ? out : undefined;
  }
  return undefined;
}

const hex = (c: RGB) => "#" + c.map((n) => Math.round(Math.max(0, Math.min(255, n))).toString(16).padStart(2, "0")).join("");

function lab([r, g, b]: RGB): RGB {
  const lin = (c: number) => ((c /= 255) <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  const [R, G, B] = [lin(r), lin(g), lin(b)];
  const f = (t: number) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116);
  const x = f((R * 0.4124 + G * 0.3576 + B * 0.1805) / 0.95047);
  const y = f(R * 0.2126 + G * 0.7152 + B * 0.0722);
  const z = f((R * 0.0193 + G * 0.1192 + B * 0.9505) / 1.08883);
  return [116 * y - 16, 500 * (x - y), 200 * (y - z)];
}
const dist = (a: RGB, b: RGB) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);

interface Candidate {
  lab: RGB;
  expr: string;
}

/** Maps colours and fonts of one brand to Customizer values; collects the brand colours and fonts it needs. */
export class Tokenizer {
  private candidates: Candidate[] = [];
  private pal: { rgb: RGB; expr: string }[] = [];
  private colorUse = new Map<string, number>();
  private cache = new Map<string, string>();
  private extras: { rgb: RGB; lab: RGB; name: string }[] = [];
  /** Brand colours of the brand's last build that no colour of this build has taken yet. */
  private known: { rgb: RGB; lab: RGB; name: string }[] = [];
  private lastNumber = 0;
  private fontNames = new Map<string, string>();
  private fontStacks = new Map<string, Map<string, number>>();
  private familyUse = new Map<string, number>();
  private headingFamilies = new Set<string>();

  /**
   * @param known the brand colours of the last build (data/tokens.json). A colour keeps its number, and new colours get
   *   the next free ones: pages already published use these numbers.
   */
  constructor(palette: string[], known: Record<string, string> = {}) {
    for (const [name, value] of Object.entries(known)) {
      const n = Number(/^kit-color-(\d+)$/.exec(name)?.[1]);
      const rgb = parse(value)?.slice(0, 3) as RGB | undefined;
      if (!n || !rgb) continue;
      this.known.push({ rgb, lab: lab(rgb), name });
      this.lastNumber = Math.max(this.lastNumber, n);
    }
    const pal = palette.map((c) => parse(c)!.slice(0, 3) as RGB);
    const v = (i: number) => `var(--ast-global-color-${i})`;
    const seen = new Set<string>();
    pal.forEach((c, i) => {
      if (seen.has(hex(c))) return;
      seen.add(hex(c));
      this.candidates.push({ lab: lab(c), expr: v(i) });
      this.pal.push({ rgb: c, expr: v(i) });
    });
    // Shades: every pair of different palette colours, 1–99 %.
    for (let i = 0; i < pal.length; i++) {
      for (let j = 0; j < pal.length; j++) {
        if (i === j || hex(pal[i]) === hex(pal[j]) || palette.indexOf(palette[i]) !== i || palette.indexOf(palette[j]) !== j) continue;
        for (let p = 1; p < 100; p++) {
          const t = p / 100;
          const mix = pal[i].map((x, k) => x * t + pal[j][k] * (1 - t)) as RGB;
          this.candidates.push({ lab: lab(mix), expr: `color-mix(in srgb, ${v(i)} ${p}%, ${v(j)})` });
        }
      }
    }
  }

  /** The brand colour of the last build that looks the same (the closest one), if it is still free. */
  private takeKnown(l: RGB) {
    const near = this.known.filter((k) => dist(k.lab, l) <= CLOSE).sort((a, b) => dist(a.lab, l) - dist(b.lab, l))[0];
    if (near) this.known.splice(this.known.indexOf(near), 1);
    return near;
  }

  /** The Customizer expression for an opaque colour. */
  private opaque(rgb: RGB): string {
    const key = hex(rgb);
    const hit = this.cache.get(key);
    if (hit) return hit;
    const l = lab(rgb);
    let best: Candidate | undefined;
    let bestD = Infinity;
    for (const c of this.candidates) {
      const d = dist(l, c.lab);
      if (d < bestD) (bestD = d), (best = c);
    }
    let expr: string;
    if (best && bestD <= CLOSE) expr = best.expr;
    else {
      // A brand colour (one per group of colours the eye cannot tell apart).
      let extra = this.extras.find((e) => dist(e.lab, l) <= CLOSE);
      if (!extra) {
        extra = this.takeKnown(l) ?? { rgb, lab: l, name: `kit-color-${++this.lastNumber}` };
        this.extras.push(extra);
        // Its tints and shades (mixed with a palette colour) can stand for other colours too.
        const ev = `var(--${extra.name})`;
        for (const p of this.pal) {
          for (let k = 1; k < 100; k++) {
            const t = k / 100;
            const mix = rgb.map((x, n) => x * t + p.rgb[n] * (1 - t)) as RGB;
            this.candidates.push({ lab: lab(mix), expr: `color-mix(in srgb, ${ev} ${k}%, ${p.expr})` });
          }
        }
      }
      expr = `var(--${extra.name})`;
    }
    this.cache.set(key, expr);
    return expr;
  }

  /** One colour literal → its Customizer expression (the literal itself when it is not a colour). */
  color(literal: string): string {
    const c = parse(literal);
    if (!c) return literal;
    const [r, g, b, a] = c;
    if (a <= 0) return "transparent";
    const base = this.opaque([r, g, b]);
    if (a >= 0.995) return base;
    return `color-mix(in srgb, ${base} ${Math.round(a * 1000) / 10}%, transparent)`;
  }

  /** Every colour in a CSS value (not inside url(…)). */
  value(v: string): string {
    if (!COLOR.test(v)) return v;
    COLOR.lastIndex = 0;
    return v
      .split(/(url\([^)]*\))/)
      .map((part, i) => (i % 2 ? part : part.replace(COLOR, (m) => this.color(m))))
      .join("");
  }

  /** The first family of a font stack, normalised ("Mulish", "geist mono" …). */
  private static family(stack: string): string {
    return stack.split(",")[0].trim().replace(/^["']|["']$/g, "").toLowerCase();
  }

  /**
   * First pass over every CSS text: which family is the body font (the most used one), and how often each colour
   * is used, so the most used colours are matched first (and become the brand colours others are mixed from).
   */
  collect(css: string) {
    let root;
    try {
      root = postcss.parse(css);
    } catch {
      return;
    }
    root.walkDecls((d) => {
      for (const part of d.value.split(/url\([^)]*\)/)) {
        for (const m of part.match(COLOR) ?? []) {
          const c = parse(m);
          if (c && c[3] > 0) {
            const key = hex([c[0], c[1], c[2]]);
            this.colorUse.set(key, (this.colorUse.get(key) ?? 0) + 1);
          }
        }
      }
      if (!this.isStack(d.prop, d.value)) return;
      const fam = Tokenizer.family(d.value);
      this.familyUse.set(fam, (this.familyUse.get(fam) ?? 0) + 1);
      const stacks = this.fontStacks.get(fam) ?? new Map<string, number>();
      stacks.set(d.value.trim(), (stacks.get(d.value.trim()) ?? 0) + 1);
      this.fontStacks.set(fam, stacks);
      const rule = d.parent && d.parent.type === "rule" ? (d.parent as postcss.Rule).selector : "";
      if (/(^|[\s,>+~])h[1-6]\b|heading|title/i.test(rule)) this.headingFamilies.add(fam);
    });
  }

  /** A font-family value, or a custom property that holds a font stack. */
  private isStack(prop: string, value: string): boolean {
    return !value.trim().startsWith("var(") && isFontFamily(prop, value);
  }

  /** The token of a font family: body (most used), mono, heading, or font-N. */
  private font(stack: string): string {
    const fam = Tokenizer.family(stack);
    const hit = this.fontNames.get(fam);
    if (hit) return hit;
    const ranked = [...this.familyUse.entries()].filter(([f]) => !/mono|menlo|consolas|courier|monospace/.test(f)).sort((a, b) => b[1] - a[1]);
    let name: string;
    if (/mono|menlo|consolas|courier|monospace/.test(fam) || /\bmonospace\b/.test(stack)) name = "mono";
    else if (ranked[0]?.[0] === fam || ["system-ui", "sans-serif", "ui-sans-serif", "-apple-system"].includes(fam)) name = "body";
    else if (!this.namesUsed().has("heading") && (this.headingFamilies.has(fam) || ranked[1]?.[0] === fam)) name = "heading";
    else name = `font-${[...this.namesUsed()].filter((n) => n.startsWith("font-")).length + 1}`;
    this.fontNames.set(fam, name);
    return name;
  }
  private namesUsed() {
    return new Set(this.fontNames.values());
  }

  /** After collect(): match the colours, most used first. */
  resolve() {
    for (const [key] of [...this.colorUse.entries()].sort((a, b) => b[1] - a[1])) this.opaque(parse(key)!.slice(0, 3) as RGB);
  }

  /** A CSS text with every colour and font-family replaced. */
  css(css: string): string {
    let root;
    try {
      root = postcss.parse(css);
    } catch {
      // CSS postcss cannot read (copied from a live site): at least no font family.
      return css.replace(/(?<![\w-])font-family\s*:(?!\s*(?:inherit|initial|unset|revert|var\(--[\w-]+,\s*inherit\))\s*[;}!])[^;{}]*;?/gi, "");
    }
    // No font family anywhere: text inherits Astra's Global → Typography (Inherit = the system font).
    stripFonts(root);
    root.walkDecls((d) => {
      // @font-face declares a font; its family name is not a use of it.
      if (d.parent?.type === "atrule" && (d.parent as postcss.AtRule).name === "font-face") return;
      // Astra prints the global colours from the Customizer; the site's own copy of them would override that.
      if (/^--ast-global-color-\d+$/.test(d.prop)) {
        d.remove();
        return;
      }
      const value = this.value(d.value);
      // A custom property must not become a reference to itself (a cycle makes every use of it invalid).
      if (d.prop.startsWith("--") && value.includes(`var(${d.prop})`)) return;
      d.value = value;
    });
    return root.toString();
  }

  /** Kadence block settings (block comments): every colour value becomes its Customizer expression. */
  markup(code: string): string {
    return code
      .replace(/<!-- wp:[\w/-]+ \{[^]*?\} \/?-->/g, (comment) =>
        comment.replace(/"(#[0-9a-fA-F]{3,8}|rgba?\([^()"]*\))"/g, (m, c: string) => {
          const expr = this.color(c);
          return expr === c ? m : JSON.stringify(expr).replace(/--/g, "\\u002d\\u002d");
        }),
      )
      .replace(/(<[a-z][^<>]*?\sstyle=")([^"]*)"/g, (_m, head: string, style: string) => `${head}${this.value(stripInlineFonts(style))}"`);
  }

  /** Drawings (graphics, inline SVG): the colours in style="…" and in fill/stroke/stop-color attributes. */
  drawing(html: string): string {
    return html.replace(
      /(\s(?:style|fill|stroke|stop-color|flood-color|lighting-color|color)=)("|')([^"']*)\2/g,
      (_m, attr: string, q: string, v: string) => `${attr}${q}${this.value(/style=$/.test(attr) ? stripInlineFonts(v) : v)}${q}`,
    );
  }

  /** The brand colours and fonts the Customizer section edits (data/tokens.json). */
  tokens(): Tokens {
    const fonts: Record<string, string> = {};
    // Also the colours only the last build used: a published page may still use them.
    const number = (name: string) => Number(name.replace("kit-color-", ""));
    const all = [...this.extras, ...this.known].sort((a, b) => number(a.name) - number(b.name));
    return { colors: Object.fromEntries(all.map((e) => [e.name, hex(e.rgb)])), fonts };
  }
}
