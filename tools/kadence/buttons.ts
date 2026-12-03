/**
 * The site's primary button follows WordPress's Customizer: Appearance → Customize → Global → Buttons (Astra).
 *
 * The primary button class (theme.primaryButton in site.config.ts, else the first of btn-primary, btn-p,
 * button-primary that the CSS has) keeps its rules, but its colours and corner radius become variables the theme
 * fills from Astra's button settings (inc/class-brand.php):
 *
 *   --kit-btn-bg / --kit-btn-bg-hover        Button → Background / Background hover
 *   --kit-btn-color / --kit-btn-color-hover  Button → Text / Text hover
 *   --kit-btn-radius                          Button → Border radius (on the base class too, e.g. .btn)
 *
 * The site's values are the defaults (data/buttons.json), written into Astra's settings once. Every other button
 * style stays a class rule, written once in the site CSS (.btn-ghost, .btn-o …); the blocks carry only the class.
 */
import postcss from "postcss";

export interface ButtonDefaults {
  /** Primary button class, e.g. btn-primary. */
  primary: string;
  /** Class every button has (btn), when there is one. */
  base: string;
  bg?: string;
  color?: string;
  bgHover?: string;
  colorHover?: string;
  /** Corner radius in px. */
  radius?: number;
}

const CANDIDATES = ["btn-primary", "btn-p", "button-primary", "btn-main"];

/** The primary button class: the configured one, else the first known name the CSS has a rule for. */
export function primaryClass(css: string[], configured?: string): string | undefined {
  if (configured) return configured;
  const all = css.join("\n");
  return CANDIDATES.find((c) => new RegExp(`\\.${c}(?![\\w-])`).test(all));
}

/** The class that the primary button shares with the others ("btn" in class="btn btn-primary"), from the page code. */
export function baseClass(code: string[], primary: string): string {
  const count = new Map<string, number>();
  for (const c of code) {
    for (const m of c.matchAll(/"className":"([^"]*)"/g)) {
      const list = m[1].split(/\s+/);
      if (!list.includes(primary)) continue;
      for (const x of list) if (x !== primary && !/^kit-/.test(x)) count.set(x, (count.get(x) ?? 0) + 1);
    }
  }
  return [...count.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ?? "";
}

const isOnly = (sel: string, cls: string, hover: boolean) => sel.trim() === `.${cls}${hover ? ":hover" : ""}`;
const last = (sel: string) => sel.trim().split(/[\s>+~]+/).pop() ?? "";
const hasClass = (compound: string, cls: string) => new RegExp(`\\.${cls}(?![\\w-])`).test(compound);

/**
 * The CSS texts with the primary button's colours and radius as Customizer variables, and the site's values.
 * Values are read after the colours became Customizer colours (tokens.ts), so the defaults are global colours.
 */
export function primaryButton(texts: string[], primary: string, base: string): { texts: string[]; defaults: ButtonDefaults } {
  const d: ButtonDefaults = { primary, base };
  const roots = texts.map((t) => {
    try {
      return postcss.parse(t);
    } catch {
      return undefined;
    }
  });
  // 1. The site's values: from the rules for the class alone (.btn-primary, .btn-primary:hover, .btn).
  for (const root of roots) {
    root?.walkRules((r) => {
      for (const sel of r.selectors) {
        r.each((n) => {
          if (n.type !== "decl") return;
          const v = n.value.trim();
          if (isOnly(sel, primary, false)) {
            if (n.prop === "background" || n.prop === "background-color") d.bg = v;
            if (n.prop === "color") d.color = v;
          } else if (isOnly(sel, primary, true)) {
            if (n.prop === "background" || n.prop === "background-color") d.bgHover = v;
            if (n.prop === "color") d.colorHover = v;
          }
          if (n.prop === "border-radius" && (isOnly(sel, primary, false) || (base && isOnly(sel, base, false)))) {
            const px = /^(\d+(?:\.\d+)?)px$/.exec(v);
            d.radius = px ? Number(px[1]) : undefined;
          }
        });
      }
    });
  }
  // A site variable (background: var(--brand)) → its value in :root, so the default is a Customizer colour.
  const vars = new Map<string, string>();
  for (const root of roots) {
    root?.walkRules((r) => {
      if (!r.selectors.some((x) => /^(:root|html)$/.test(x.trim()))) return;
      r.walkDecls((n) => {
        if (n.prop.startsWith("--")) vars.set(n.prop, n.value.trim());
      });
    });
  }
  const resolve = (v?: string): string | undefined => {
    for (let i = 0; v && i < 5; i++) {
      const m = /^var\((--[\w-]+)\)$/.exec(v);
      if (!m || !vars.has(m[1])) break;
      v = vars.get(m[1]);
    }
    return v;
  };
  for (const k of ["bg", "color", "bgHover", "colorHover"] as const) d[k] = resolve(d[k]);
  // A background with an image or gradient is not a colour the Customizer can hold: left as the site wrote it.
  const plain = (v?: string) => (v && !/gradient|url\(/.test(v) ? v : undefined);
  d.bg = plain(d.bg);
  d.bgHover = plain(d.bgHover) ?? d.bg;
  d.colorHover = d.colorHover ?? d.color;
  // 2. Replace them: in every rule whose element is a primary button (also .pg-home main .btn.btn-primary), the
  // site's value becomes the variable; the radius also on the base class rules.
  const swap: [string, string | undefined, boolean, string][] = [
    ["background", d.bg, false, "--kit-btn-bg"],
    ["background-color", d.bg, false, "--kit-btn-bg"],
    ["color", d.color, false, "--kit-btn-color"],
    ["background", d.bgHover, true, "--kit-btn-bg-hover"],
    ["background-color", d.bgHover, true, "--kit-btn-bg-hover"],
    ["color", d.colorHover, true, "--kit-btn-color-hover"],
  ];
  const out = roots.map((root, i) => {
    if (!root) return texts[i];
    root.walkRules((r) => {
      const els = r.selectors.map(last);
      const primaryEl = els.every((e) => hasClass(e, primary));
      if (!primaryEl && !(base && els.every((e) => hasClass(e, base)))) return;
      const hover = els.every((e) => /:hover|:focus/.test(e));
      r.walkDecls((n) => {
        if (n.prop === "border-radius" && d.radius !== undefined && /^\d+(?:\.\d+)?px$/.test(n.value.trim())) {
          if (Number(n.value.trim().slice(0, -2)) === d.radius) n.value = "var(--kit-btn-radius)";
          return;
        }
        if (!primaryEl) return;
        for (const [prop, value, h, name] of swap) {
          if (n.prop === prop && h === hover && value && resolve(n.value.trim()) === value) n.value = `var(${name})`;
        }
      });
    });
    return root.toString();
  });
  return { texts: out, defaults: d };
}
