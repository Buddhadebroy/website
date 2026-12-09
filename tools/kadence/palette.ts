/**
 * The site's main colours → Astra's 9 global colours (Appearance → Customize → Global → Colors), and the blocks use
 * them as var(--ast-global-color-N), like the demo pages in demo-kadance/. Change a colour there once and every
 * block that uses it follows.
 *
 * The colours come from the site CSS's :root variables, by name:
 *   0 brand (--brand, --primary …)      1 brand, darker (--brand-600/700, --primary-dark …)
 *   2 headings (--ink, --heading …)      3 body text (body { color }, --text, --ink-2 …)
 *   4 white                              5 light background (--bg, --surface …)
 *   6 dark (--navy-2, --dark …)          7 border (--line, --border …)
 *   8 muted text (--muted, --faint …)
 * (Astra's order since 4.8.9.) A slot the site has no colour for keeps Astra's default.
 *
 * withPalette() swaps a block setting's colour for its var() when it is exactly one of these colours.
 */
import postcss from "postcss";

export const ASTRA_DEFAULT = ["#046bd2", "#045cb4", "#1e293b", "#334155", "#ffffff", "#f0f5fa", "#111111", "#d1d5db", "#111111"];

/** Variable names per slot, best first. */
const SLOTS: [number, string[]][] = [
  [0, ["brand", "primary", "theme-color", "theme", "accent", "p", "blue"]],
  [1, ["brand-600", "brand-700", "brand-dark", "brand-hover", "primary-600", "primary-700", "primary-dark", "primary-hover", "brand-800", "theme-dark", "p-d"]],
  [2, ["ink", "heading", "headings", "title", "text-strong", "text-dark"]],
  [3, ["text", "body", "text-body", "ink-2", "copy", "ink-soft"]],
  [5, ["bg", "background", "bg-soft", "soft", "light", "page", "paper", "surface"]],
  [6, ["navy-2", "dark", "ink-900", "navy", "black"]],
  [7, ["line", "border", "stroke", "divider"]],
  [8, ["muted", "text-muted", "faint", "subtle", "grey", "gray", "mut", "ink-mute"]],
];

/** "#ABC" / "#aabbcc" / "rgb(…)" → "#aabbcc", or undefined for anything else (gradients, var(), alpha). */
export function hex(v: string): string | undefined {
  const s = v.trim().toLowerCase();
  let m = /^#([0-9a-f]{3})$/.exec(s);
  if (m) return "#" + [...m[1]].map((c) => c + c).join("");
  m = /^#([0-9a-f]{6})$/.exec(s);
  if (m) return s;
  const r = /^rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)\s*(?:[,/]\s*(1|1\.0+))?\s*\)$/.exec(s);
  if (r) return "#" + [r[1], r[2], r[3]].map((n) => Number(n).toString(16).padStart(2, "0")).join("");
  return undefined;
}

/** The 9 global colours for a site, from its CSS files. */
export function sitePalette(sources: string[]): string[] {
  const vars = new Map<string, string>();
  let bodyColor: string | undefined;
  for (const css of sources) {
    let root;
    try {
      root = postcss.parse(css);
    } catch {
      continue;
    }
    root.walkRules((rule) => {
      if (rule.parent?.type === "atrule") return;
      const sels = rule.selectors.map((x) => x.trim());
      if (sels.includes(":root") || sels.includes("html")) {
        rule.walkDecls(/^--/, (d) => {
          const h = hex(d.value);
          if (h && !vars.has(d.prop.slice(2))) vars.set(d.prop.slice(2), h);
        });
      }
      if (sels.includes("body")) {
        rule.walkDecls("color", (d) => {
          const v = d.value.trim();
          const fromVar = /^var\(--([\w-]+)\)$/.exec(v)?.[1];
          bodyColor ??= fromVar ? `var:${fromVar}` : hex(v);
        });
      }
    });
  }
  const out = [...ASTRA_DEFAULT];
  const found = new Set<number>();
  for (const [slot, names] of SLOTS) {
    const name = names.find((n) => vars.has(n));
    if (name) {
      out[slot] = vars.get(name)!;
      found.add(slot);
    }
  }
  // Body text: the body's colour, unless that is the heading colour (then the site's own text variable stays).
  const body = bodyColor?.startsWith("var:") ? vars.get(bodyColor.slice(4)) : bodyColor;
  // Astra's own default body text (#808285, printed by every Astra site) is not the site's choice.
  if (body && body !== "#808285" && (body !== out[2] || !found.has(3))) {
    out[3] = body;
    found.add(3);
  }
  // The site's own Astra colours (--ast-global-color-N in its CSS) win, unless they are Astra's untouched defaults
  // (a copied Astra site that never set its palette, as vulomail.com: its colours are its own variables).
  const astra = ASTRA_DEFAULT.map((_, i) => vars.get(`ast-global-color-${i}`));
  const untouched = astra.every((v, i) => !v || v === ASTRA_DEFAULT[i]);
  for (let i = 0; i < 9 && !untouched; i++) {
    const v = vars.get(`ast-global-color-${i}`);
    if (v) (out[i] = v), found.add(i);
  }
  out[4] = "#ffffff";
  // No darker brand: the brand itself (Astra uses slot 1 for link hover).
  if (!found.has(1) && found.has(0)) out[1] = out[0];
  if (!found.has(3) && found.has(2)) out[3] = out[2];
  return out;
}

/**
 * Block settings in Kadence code: every colour value ("#5007aa") that is exactly a palette colour becomes
 * "var(--ast-global-color-N)". Only inside block comments (the settings), never in the HTML.
 */
export function withPalette(code: string, palette: string[]): string {
  const index = new Map<string, number>();
  palette.forEach((c, i) => {
    // The first slot wins when two slots share a colour (white is 4, not a later duplicate).
    if (!index.has(c.toLowerCase())) index.set(c.toLowerCase(), i);
  });
  // White stays a plain value: it is the same on every site and reads better as #ffffff in the sidebar.
  index.delete("#ffffff");
  return code.replace(/<!-- wp:[\w/-]+ \{[^]*?\} \/?-->/g, (comment) =>
    comment.replace(/"(#[0-9a-fA-F]{6}|#[0-9a-fA-F]{3})"/g, (m, c) => {
      const i = index.get(hex(c) ?? "");
      return i === undefined ? m : `"var(\\u002d\\u002dast-global-color-${i})"`;
    }),
  );
}
