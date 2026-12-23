/**
 * The site CSS and the Kadence markup.
 *
 * 1. dynamicProps(): which properties the CSS changes on hover/focus or after JS adds a class. Those never become
 *    Kadence settings (a Kadence setting would win over the hover rule), they stay in the CSS.
 *
 * 2. rewriteCss(): the site CSS made to fit the HTML Kadence prints, in the "site" CSS layer so a Kadence setting
 *    (unlayered CSS) always wins over it:
 *      - A Section (column) is two elements: the block (classes, margin, width, position …) and its inner
 *        .kt-inside-inner-col (padding, background, border, display/flex/grid, gap …). Box properties of a rule
 *        for a Section go to the inner element.
 *      - a > b: Kadence adds wrappers (.kt-inside-inner-col, .kb-buttons-wrap, the image <figure>), so the
 *        selector also gets those steps, inside :where() so the specificity stays the same.
 *      - Tags Kadence cannot print (li saved as div …) get a class: li → :where(li, .kit-li).
 *      - Images: the block's classes are on the <figure> (display: contents), the rules go to its <img>.
 *      - A Row Layout (a page's <section>): its padding also goes to .kt-row-column-wrap (where Kadence puts the
 *        row's padding; bridge.css clears it on the row itself), its flex/grid layout to the plain column that
 *        holds the section's elements.
 *      - Icon List (ul of text items): ul > li steps through ul.kt-svg-icon-list, li > x through the text span.
 */
import postcss, { type Declaration, type Root, type Rule } from "postcss";
import selectorParser from "postcss-selector-parser";
import { INLINE_TAGS } from "./mappers/classify.ts";

/**
 * Elements Kadence prints as <span> that were another tag on the website (a card title <b> → an Advanced Heading
 * <span class="kit-b">, mappers/attrs.ts): a site rule for "span" (".ab-life .t span", the icon box) is not for them.
 */
const NOT_SPAN = [...INLINE_TAGS].filter((t) => t !== "span").map((t) => `.kit-${t}`).join(", ");

/** "kadence": a block copied from a Kadence site (mappers/kadence-src.ts): its CSS already fits the markup. */
export type BlockType = "column" | "heading" | "button" | "image" | "graphic" | "row" | "list" | "grid" | "kadence" | "form";

/** One converted element: what it became and how CSS can select it. */
export interface Entry {
  type: BlockType;
  tag: string;
  classes: string[];
  id?: string;
  /** The element's attribute names (data-panel …), when known: attribute selectors are matched against them. */
  attrs?: string[];
}

interface Compound {
  tag?: string;
  classes: string[];
  ids: string[];
  /** Attribute names the compound requires ([data-panel], [aria-expanded="true"] …). */
  attrs: string[];
}

type SelNode = selectorParser.Node;
type Sel = selectorParser.Selector;

/** Split a complex selector into compounds and the combinators between them. */
function compounds(sel: Sel): { parts: SelNode[][]; combinators: string[] } {
  const parts: SelNode[][] = [[]];
  const combinators: string[] = [];
  for (const n of sel.nodes) {
    if (n.type === "combinator") {
      combinators.push(n.value.trim() || " ");
      parts.push([]);
    } else if (n.type !== "comment") parts[parts.length - 1].push(n);
  }
  return { parts, combinators };
}

function describe(nodes: SelNode[]): Compound {
  const c: Compound = { classes: [], ids: [], attrs: [] };
  for (const n of nodes) {
    if (n.type === "tag" && n.value !== "*") c.tag = n.value.toLowerCase();
    else if (n.type === "class") c.classes.push(n.value);
    else if (n.type === "id") c.ids.push(n.value);
    else if (n.type === "attribute") c.attrs.push((n as selectorParser.Attribute).attribute.toLowerCase());
  }
  return c;
}

/**
 * Does a compound select this element? Attribute selectors count when the element's attribute names are known
 * ([data-panel].on is not every .on element); without them the rule is assumed to match (the cautious side).
 */
const matches = (c: Compound, e: Pick<Entry, "tag" | "classes" | "id" | "attrs">) =>
  (!c.tag || c.tag === e.tag) &&
  c.classes.every((x) => e.classes.includes(x)) &&
  c.ids.every((x) => x === e.id) &&
  (!e.attrs || c.attrs.every((a) => a === "class" || a === "id" || e.attrs!.includes(a)));

// ---------------------------------------------------------------------------------------------------------------
// 1. Dynamic properties
// ---------------------------------------------------------------------------------------------------------------

const STATE_PSEUDO = /^:(hover|focus|focus-visible|focus-within|active|checked|target|visited|open|popover-open)$/;
const STATE_ATTR = /^(aria-(expanded|selected|current|pressed|checked|hidden)|open|data-state|data-active|data-open)$/;

/** Classes the site JS adds or removes (classList.add/remove/toggle, jQuery addClass …). */
export function jsClasses(js: string[]): Set<string> {
  const out = new Set<string>();
  for (const src of js) {
    for (const m of src.matchAll(/classList\.(?:add|remove|toggle|replace)\(([^)]*)\)/g)) {
      for (const s of m[1].matchAll(/['"`]([\w-]+)['"`]/g)) out.add(s[1]);
    }
    for (const m of src.matchAll(/(?:add|remove|toggle)Class\(\s*['"`]([\w\s-]+)['"`]/g)) for (const c of m[1].split(/\s+/)) if (c) out.add(c);
  }
  return out;
}

export interface DynamicRule {
  subject: Compound;
  props: string[];
}

/** Rules that change something on hover/focus/JS state. */
/** A copied Kadence row's custom column widths in % per device (Row Layout firstColumnWidth …). */
export interface RowWidths {
  desktop?: number[];
  tablet?: number[];
  mobile?: number[];
  /** column-gap per device: a Kadence gap size (none, xs, sm, md, lg) or a px number. */
  gap?: { desktop?: string | number; tablet?: string | number; mobile?: string | number };
}

/**
 * Kadence prints custom column widths as grid-template-columns:minmax(0, calc(40% - …))minmax(0, calc(60% - …)) on
 * .kb-row-layout-id<id> > .kt-row-column-wrap. The converted row needs them as its own settings: Kadence's CSS for the
 * new row (equal columns) would beat the old rule.
 */
export function kadenceRowWidths(css: string[]): Map<string, RowWidths> {
  const out = new Map<string, RowWidths>();
  for (const text of css) {
    if (!text.includes("kt-row-column-wrap")) continue;
    let root: Root;
    try {
      root = postcss.parse(text);
    } catch {
      continue;
    }
    root.walkRules((rule) => {
      const id = /\.kb-row-layout-id([\w-]+)\s*>\s*\.kt-row-column-wrap\s*$/.exec(rule.selector.trim())?.[1];
      if (!id) return;
      let cols: string | undefined;
      let gap: string | undefined;
      rule.walkDecls("grid-template-columns", (d) => void (cols = d.value));
      rule.walkDecls("column-gap", (d) => void (gap = d.value));
      const media = rule.parent?.type === "atrule" ? (rule.parent as unknown as { params: string }).params : "";
      const max = Number(/max-width:\s*(\d+)px/.exec(media)?.[1] ?? 0);
      const dev = !max ? "desktop" : max < 768 ? "mobile" : "tablet";
      const w = out.get(id) ?? {};
      if (gap !== undefined) {
        const v = /--global-kb-gap-(none|xs|sm|md|lg)\b/.exec(gap)?.[1] ?? (/^\s*(\d+(?:\.\d+)?)px\s*$/.test(gap) ? parseFloat(gap) : undefined);
        if (v !== undefined) (w.gap ??= {})[dev] = v;
        out.set(id, w);
      }
      if (cols === undefined) return;
      const pct = [...cols.matchAll(/(\d+(?:\.\d+)?)%/g)].map((m) => Number(m[1]));
      // A later rule for the same device replaces it; no percentages (1fr, repeat(…)): no custom widths there.
      if (pct.length >= 2) w[dev] = pct;
      else delete w[dev];
      out.set(id, w);
    });
  }
  return out;
}

export function dynamicRules(css: string[], toggled: Set<string>): DynamicRule[] {
  const out: DynamicRule[] = [];
  for (const text of css) {
    let root: Root;
    try {
      root = postcss.parse(text);
    } catch {
      continue;
    }
    root.walkRules((rule) => {
      if (isKeyframes(rule)) return;
      const props = rule.nodes.filter((n): n is Declaration => n.type === "decl").map((d) => d.prop.toLowerCase());
      if (!props.length) return;
      try {
        selectorParser((sels) => {
          sels.each((sel) => {
            let state = false;
            sel.walk((n) => {
              if (n.type === "pseudo" && STATE_PSEUDO.test(n.value)) state = true;
              if (n.type === "class" && toggled.has(n.value)) state = true;
              if (n.type === "attribute" && STATE_ATTR.test(n.attribute)) state = true;
            });
            if (!state) return;
            const { parts } = compounds(sel);
            out.push({ subject: describe(parts[parts.length - 1]), props });
          });
        }).processSync(rule.selector);
      } catch {
        /* selectors the parser cannot read stay as they are */
      }
    });
  }
  return out;
}

/** Properties some dynamic rule changes on this element. */
export function dynamicProps(rules: DynamicRule[], el: Pick<Entry, "tag" | "classes" | "id" | "attrs">): Set<string> {
  const out = new Set<string>();
  for (const r of rules) {
    if (!r.subject.tag && !r.subject.classes.length && !r.subject.ids.length) continue;
    if (matches(r.subject, el)) for (const p of r.props) out.add(p);
  }
  return out;
}

const isKeyframes = (rule: Rule) => {
  for (let p: postcss.Node | undefined = rule.parent as postcss.Node | undefined; p; p = p.parent as postcss.Node | undefined) {
    if (p.type === "atrule" && /keyframes$/i.test((p as postcss.AtRule).name)) return true;
  }
  return false;
};

// ---------------------------------------------------------------------------------------------------------------
// 2. Rewrite
// ---------------------------------------------------------------------------------------------------------------

/** Properties that belong to the inner .kt-inside-inner-col of a Section. Everything else stays on the block. */
const INNER = /^(flex-direction|flex-wrap|flex-flow|justify-content|justify-items|align-items|align-content|place-content|place-items|gap|row-gap|column-gap|grid|grid-template.*|grid-auto.*|padding.*|background.*|border.*|box-shadow|backdrop-filter|column-count|column-width|columns|column-rule.*|list-style.*|counter-reset)$/;
/* On both: display (hide/show a block, and its inner box lays out the children), overflow (a height set on the
   block still clips), transitions. */
const BOTH = /^(display|overflow.*|transition.*|will-change)$/;

const INNER_COL = ":where(.kt-inside-inner-col)";
const ROW_WRAP = ":where(.kt-row-column-wrap)";
const ROW_COL = `${ROW_WRAP} > :where(.kit-row-col) > ${INNER_COL}`;
/** Block types that put wrappers between an element and its children. */
const WRAPPED = new Set<string>(["column", "row", "list", "grid"]);
const ROW_PAD = /^padding.*$/;
const ROW_LAYOUT = /^(display|flex-direction|flex-wrap|flex-flow|justify-content|justify-items|align-items|align-content|place-content|place-items|gap|row-gap|column-gap|grid|grid-template.*|grid-auto.*)$/;
const MAX_VARIANTS = 16;

export interface RewriteOptions {
  /** CSS layer for the rewritten rules. */
  layer?: string;
  /** Section inner-box rules beat the site's generic `.wrapper .kt-inside-inner-col` resets (ThemeOptions.strongInner). */
  strongInner?: boolean;
  /** Grid templates the site sets on Kadence Rows (`> .kt-row-column-wrap`) stay unlayered (ThemeOptions.siteRowGrid). */
  siteRowGrid?: boolean;
}

/** The elements without exact repeats (a site has 100,000s, most the same): every rule is checked against all of them. */
const uniques = new WeakMap<Entry[], Entry[]>();
function unique(entries: Entry[]): Entry[] {
  let u = uniques.get(entries);
  if (!u) uniques.set(entries, (u = [...new Map(entries.map((e) => [JSON.stringify(e), e])).values()]));
  return u;
}

export function rewriteCss(css: string, entries: Entry[], opts: RewriteOptions = {}): string {
  // Rules between "website only" and "end website only" comments are for the static website: a theme block has them
  // (for example the status label colours, blocks/release-notes/style.css), so they never go into a brand's CSS.
  css = css.replace(/\/\* website only\b[^*]*\*\/[\s\S]*?\/\* end website only \*\/\n?/g, "");
  // A copied Kadence site styles each heading by its old id attribute ([data-kb-block="kb-adv-heading16_x"]). The
  // converted block has a new id there but keeps the old id class, so the rule is written for that (same specificity).
  css = css.replace(/\[data-kb-block=["']?kb-(adv-heading\d[\w-]*)["']?\]/g, ".kt-$1");
  let root: postcss.Root;
  try {
    root = postcss.parse(css);
  } catch (e) {
    // A stylesheet that does not parse (a copied site's broken CSS): kept as it is, the build goes on.
    console.warn(`  ! CSS that does not parse, kept unchanged: ${(e as Error).message}`);
    return css;
  }
  const changedTags = new Set(entries.filter((e) => e.classes.includes(`kit-${e.tag}`)).map((e) => e.tag));
  entries = unique(entries);
  const seen = new Map<string, Set<BlockType | "any">>();
  const typesOf = (c: Compound): Set<BlockType | "any"> => {
    if (!c.tag && !c.classes.length && !c.ids.length) return new Set(["any"]);
    const key = JSON.stringify(c);
    let types = seen.get(key);
    if (!types) seen.set(key, (types = new Set(entries.filter((e) => matches(c, e)).map((e) => e.type))));
    return types;
  };

  dropFormControlRules(root, entries);
  const added = new WeakSet<Rule>();
  root.walkRules((rule) => {
    if (isKeyframes(rule) || added.has(rule)) return;
    let result: ReturnType<typeof rewriteSelector> = null;
    try {
      result = rewriteSelector(rule.selector, typesOf, changedTags, opts.strongInner);
    } catch {
      return;
    }
    if (!result) return;
    const decls = rule.nodes.filter((n): n is Declaration => n.type === "decl");
    const toInner = (d: Declaration) => INNER.test(d.prop.toLowerCase()) || BOTH.test(d.prop.toLowerCase());
    const innerDecls = result.inner.length ? decls.filter(toInner) : [];
    if (innerDecls.length) {
      // Also the list's other selectors (text, buttons …): they have no inner box, the properties stay on them.
      const inner = rule.clone({ selector: [...result.inner, ...result.plain].join(", ") });
      inner.removeAll();
      for (const d of innerDecls) inner.append(d.clone());
      // An inner box that clips (overflow) loses its content-based min-height in the column's flex layout, so it
      // shrinks with the block: a block opened from height:0 (.pr-full "show more") would measure and stay 0 tall.
      if (innerDecls.some((d) => /^overflow/i.test(d.prop))) inner.append(postcss.decl({ prop: "flex-shrink", value: "0" }));
      for (const d of innerDecls) if (!BOTH.test(d.prop.toLowerCase())) d.remove();
      // Nested conditions go with their property (".bg-flare\\/30 { background: flare; @supports (…) { background: 30% } }"):
      // left behind, the solid colour of the new rule, which comes later, would win over the transparent one.
      for (const at of rule.nodes.filter((n): n is postcss.AtRule => n.type === "atrule" && /^(supports|media)$/i.test(n.name))) {
        if (!at.nodes?.length || !at.nodes.every((n) => n.type === "decl" && toInner(n))) continue;
        inner.append(at.clone());
        if (at.nodes.every((n) => !BOTH.test((n as Declaration).prop.toLowerCase()))) at.remove();
      }
      added.add(inner);
      rule.after(inner);
    }
    // Row Layout: padding → the row's inner wrap, flex/grid → the column holding the section's elements.
    for (const [sels, re] of [
      [result.rowPad, ROW_PAD],
      [result.rowLayout, ROW_LAYOUT],
    ] as const) {
      const moved = sels.length ? decls.filter((d) => d.parent && re.test(d.prop.toLowerCase())) : [];
      if (!moved.length) continue;
      const r = rule.clone({ selector: sels.join(", ") });
      r.removeAll();
      for (const d of moved) r.append(d.clone());
      added.add(r);
      rule.after(r);
    }
    rule.selector = result.outer.join(", ");
    if (!rule.nodes.length) rule.remove();
  });

  // The site's universal reset (* { margin:0; padding:0 } …): layer "reset". The theme puts that layer just under
  // "site" on converted pages (same result as before) and under everything on other pages, so WordPress/Astra content
  // there (a plain Refund Policy page …) keeps Astra's container and spacing (inc/class-brand.php, wp_head).
  let reset = "";
  if (opts.layer) {
    const universal = /^\*?(::?(before|after|backdrop|marker))?$/;
    root.each((node) => {
      if (node.type !== "rule") return;
      const sels = (node as Rule).selectors.map((x) => x.trim().replace(/\s+/g, ""));
      if (sels.length && sels.every((x) => x !== "" && universal.test(x))) {
        reset += node.toString() + "\n";
        node.remove();
      }
    });
  }

  // The site's grids for Kadence Rows: unlayered, so they win over Kadence's CSS for each Row (as on the old site).
  let rowGrid = "";
  if (opts.layer && opts.siteRowGrid) {
    // A class of the site's (or an old Row's own id class), not one every Kadence Row has.
    const siteClass = (x: string) => (x.match(/\.(-?[_a-zA-Z][\w-]*)/g) ?? []).some((c) => /^\.(?!kt-|wp-block-|kb-row-layout-wrap|kb-theme-)/.test(c) || /^\.kb-row-layout-id/.test(c));
    const rowWrap = /(^|[\s>+~])\.kt-row-column-wrap(?![\w-])[^\s>+~]*$/;
    root.walkRules((rule) => {
      // Only the site's own rules (a class before the wrap), not Kadence's CSS copied into a layer (site.vendor).
      if (isKeyframes(rule) || !rule.selectors.every((x) => rowWrap.test(x.trim()) && siteClass(x))) return;
      for (let p: postcss.Node | undefined = rule.parent as postcss.Node | undefined; p; p = p.parent as postcss.Node | undefined) if (p.type === "atrule" && /^layer$/i.test((p as postcss.AtRule).name)) return;
      const grid = rule.nodes.filter((n): n is Declaration => n.type === "decl" && /^grid-template(-columns|-areas)?$/i.test(n.prop));
      if (!grid.length) return;
      let copy: postcss.Node = rule.clone({ nodes: grid.map((d) => d.clone()) });
      for (let p = rule.parent; p && p.type === "atrule"; p = p.parent) copy = (p as postcss.AtRule).clone({ nodes: [copy as postcss.ChildNode] });
      rowGrid += copy.toString() + "\n";
      for (const d of grid) d.remove();
      if (!rule.nodes.length) rule.remove();
    });
  }

  let out = root.toString();
  if (opts.layer) {
    // @charset / @import must stay first, outside the layer.
    const head: string[] = [];
    out = out.replace(/@(charset|import)\s[^;]+;\s*/g, (m) => (head.push(m.trim()), ""));
    out = `${head.join("\n")}${head.length ? "\n" : ""}${reset ? `@layer reset {\n${reset}}\n` : ""}@layer ${opts.layer} {\n${out}\n}\n${rowGrid}`;
  }
  return out;
}

/** Tags of a form's controls: VuloForm prints them now (mappers/form.ts), styled by assets/vuloform/vuloform.css. */
const FORM_CONTROLS = new Set(["input", "select", "textarea", "button", "label", "fieldset", "legend", "option"]);

/**
 * Every form is a VuloForm block (mappers/form.ts): the site's own rules for the controls of its forms would style the
 * VuloForm fields too (".sp-form input", ".news button:hover"), so they go; the one form design is
 * assets/vuloform/vuloform.css. A selector goes when it names a control tag (or something inside one) and one of its compounds is a
 * <form> (the tag, or a class only <form> elements carry). Controls outside forms (a pricing toggle's <input>,
 * a menu <button>) keep their rules.
 */
function dropFormControlRules(root: postcss.Root, entries: Entry[]) {
  const formOnly = new Set(entries.filter((e) => e.tag === "form").flatMap((e) => e.classes));
  for (const e of entries) if (e.tag !== "form" && e.type !== "form") for (const c of e.classes) formOnly.delete(c);
  // The boxes around a form that hold no other control (".news" around "<label><form>"): mappers/form.ts.
  for (const e of entries) if (e.type === "form") for (const c of e.classes) formOnly.add(c);
  const inForm = (sel: string): boolean => {
    let drop = false;
    selectorParser((s) => {
      s.each((one) => {
        const { parts } = compounds(one);
        // A control, or anything inside one (".sp-form label em").
        if (!parts.some((p) => FORM_CONTROLS.has(describe(p).tag ?? ""))) return;
        drop = parts.some((p) => {
          const c = describe(p);
          return c.tag === "form" || c.classes.some((x) => formOnly.has(x));
        });
      });
    }).processSync(sel);
    return drop;
  };
  root.walkRules((rule) => {
    if (isKeyframes(rule)) return;
    let sels: string[];
    try {
      sels = rule.selectors;
    } catch {
      return;
    }
    const keep = sels.filter((s) => {
      try {
        return !inForm(s);
      } catch {
        return true;
      }
    });
    if (keep.length === sels.length) return;
    if (keep.length) rule.selectors = keep;
    else rule.remove();
  });
}

/**
 * New selectors for one rule: `outer` for the block itself, `inner` (only when the rule may style a Section)
 * for box properties.
 */
function rewriteSelector(
  selector: string,
  typesOf: (c: Compound) => Set<BlockType | "any">,
  changedTags: Set<string>,
  strongInner = false,
): { outer: string[]; inner: string[]; rowPad: string[]; rowLayout: string[]; plain: string[] } | null {
  const outer: string[] = [];
  /** Selectors of the list that cannot style a Section: they keep the box properties themselves. */
  const plain: string[] = [];
  const inner: string[] = [];
  const rowPad: string[] = [];
  const rowLayout: string[] = [];
  let changed = false;
  selectorParser((sels) => {
    sels.each((sel) => {
      const { parts, combinators } = compounds(sel);
      const info = parts.map((p) => describe(p));
      const types = info.map(typesOf);
      const text = parts.map((p, i) => compoundText(p, changedTags, () => (changed = true), i === parts.length - 1 && types[i].has("image")));

      // Variants for each ">" step.
      let variants = [text[0]];
      for (let i = 0; i < combinators.length; i++) {
        const comb = combinators[i];
        const L = types[i];
        const R = types[i + 1];
        let steps = [""];
        if (comb === ">") {
          const via: string[] = [];
          const anyL = L.has("any");
          if (L.has("column") || anyL) via.push(`${INNER_COL} > `);
          if (L.has("row")) via.push(`${ROW_WRAP} > `, `${ROW_COL} > `);
          if (L.has("grid")) via.push(`${ROW_WRAP} > `);
          if (L.has("list")) via.push(info[i].tag === "li" ? ":where(.kt-svg-icon-list-text) > " : ":where(ul.kt-svg-icon-list) > ");
          if (L.has("button")) via.push(":where(.kt-btn-inner-text) > ");
          if (info[i].tag === "main") via.push(":where(article) > :where(.entry-content) > ");
          const ownWrap = info[i + 1].classes.some((c) => c === "kt-inside-inner-col" || c === "kt-row-column-wrap");
          // <main>: also the plain form (main > section), for templates that print HTML, not blocks (templates/single-post.php).
          // A left side that matches no converted element (Kadence's own wrappers, a graphic's inner parts …) keeps the
          // rule as written: without a direct step the whole selector would be dropped.
          const keepDirect = anyL || ownWrap || L.size === 0 || info[i].tag === "main" || [...L].some((t) => !WRAPPED.has(t));
          steps = [...(keepDirect ? [""] : []), ...via];
          if (R.has("button")) steps = [...new Set(steps.flatMap((s) => [s, `${s}:where(.kb-buttons-wrap) > `]))];
          if (R.has("image") || info[i + 1].tag === "img") steps = [...new Set(steps.flatMap((s) => [s, `${s}:where(figure.wp-block-image, figure.wp-block-kadence-image) > `]))];
          if (steps.length > 1 || steps[0] !== "") changed = true;
        }
        const glue = comb === " " ? " " : ` ${comb} `;
        const next: string[] = [];
        for (const v of variants) for (const s of steps) next.push(`${v}${glue}${s}${text[i + 1]}`);
        variants = next;
        if (variants.length > MAX_VARIANTS) {
          // Too many combinations: loosen this ">" to a descendant step instead.
          variants = variants.slice(0, 1).map(() => text.slice(0, i + 2).join(" "));
          changed = true;
        }
      }

      // Images: the block's classes are on the <figure>, the rules go to its <img>.
      const subject = types[types.length - 1];
      const last = parts[parts.length - 1];
      const hasPseudoElement = last.some((n) => n.type === "pseudo" && (n.value.startsWith("::") || /^:(before|after)$/.test(n.value)));
      if (subject.has("image") && !hasPseudoElement) {
        const figureText = compoundText(last, changedTags, () => {}, false, true);
        const prefix = variants.map((v) => v.slice(0, v.length - text[text.length - 1].length));
        for (const p of prefix) outer.push(`${p}${figureText} > img`);
        changed = true;
      }

      if ((subject.has("column") || (subject.has("any") && combinators.length)) && !hasPseudoElement) {
        for (const v of variants) {
          inner.push(`${v}:where(:not(.wp-block-kadence-column))`);
          inner.push(`${v} > ${strongInner ? ".kt-inside-inner-col.kt-inside-inner-col" : INNER_COL}`);
        }
        changed = true;
      } else plain.push(...variants);
      if (subject.has("row") && !hasPseudoElement) {
        for (const v of variants) {
          rowPad.push(`${v} > ${ROW_WRAP}`);
          rowLayout.push(`${v} > ${ROW_COL}`);
        }
        changed = true;
      }
      // Grid row (gridrow.ts): padding and grid go to the wrap that holds its columns.
      if (subject.has("grid") && !hasPseudoElement) {
        for (const v of variants) {
          rowPad.push(`${v}:where(.kit-grid) > ${ROW_WRAP}`);
          rowLayout.push(`${v}:where(.kit-grid) > ${ROW_WRAP}`);
        }
        changed = true;
      }
      outer.push(...variants);
    });
  }).processSync(selector);
  if (!changed) return null;
  return { outer: [...new Set(outer)], inner: [...new Set(inner)], rowPad: [...new Set(rowPad)], rowLayout: [...new Set(rowLayout)], plain: [...new Set(plain)] };
}

/** One compound as text, with tags Kadence cannot print widened to their kit-<tag> class. */
function compoundText(nodes: SelNode[], changedTags: Set<string>, onChange: () => void, _isImage = false, asFigure = false): string {
  return nodes
    .map((n) => {
      if (n.type === "tag" && n.value !== "*") {
        const t = n.value.toLowerCase();
        if (asFigure && t === "img") return ":where(figure)";
        // Kadence's own text span in an Icon List item is not one of the site's <span>s (a rule for the icon box
        // the site had there, "li span{color:…}", would colour the item's text). Nor are the spans only the block
        // editor has around a heading's text and a button. Same specificity as before.
        // Likewise a rule for <div> must not style the wrapper <div>s Kadence adds (double padding, lost grids).
        const notKadence = t === "div" ? ":not(.kt-inside-inner-col, .kt-row-column-wrap, .kb-buttons-wrap, .kadence-inner-column-inner, .innerblocks-wrap, .kit-list)" : t === "span" ? `:not(.kt-svg-icon-list-text, .kb-adv-heading-inner, .kadence-advancedheading-text, .tooltip-ref-wrap, ${NOT_SPAN})` : "";
        if (changedTags.has(t)) {
          onChange();
          return `:where(${t}${notKadence}, .kit-${t})`;
        }
        if (notKadence) {
          onChange();
          return `${n.toString()}:where(${notKadence})`;
        }
      }
      return n.toString();
    })
    .join("")
    .trim();
}

// ---------------------------------------------------------------------------------------------------------------
// 3. Editor: elements the site's JS reveals
// ---------------------------------------------------------------------------------------------------------------

const REVEAL = /^(opacity|transform|translate|scale|rotate|visibility|filter|clip-path|transition.*|animation.*)$/;

/**
 * In the editor the site's JS does not run, so elements it reveals on scroll (opacity 0 until it adds "is-in" …)
 * would stay invisible. For every rule that only reveals (opacity, transform, visibility …) through a class the JS
 * adds, the same rule without that class: the editor shows the final state.
 */
/** A declaration that shows the element or only times it (not one that hides, turns or moves it). */
function showing(d: Declaration): boolean {
  const p = d.prop.toLowerCase();
  const v = d.value.trim().toLowerCase();
  if (p === "opacity") return parseFloat(v) > 0;
  if (p === "visibility") return v === "visible";
  // none, or the rest position: translate(0) / translateY(0,0) / scale(1)
  if (/^(transform|translate|scale|rotate|filter)$/.test(p)) return v === "none" || v === "0" || /^((translate[xyz3d]*\(\s*0(px|%|rem|em)?(\s*,\s*0(px|%|rem|em)?)*\s*\)|scale[xy3d]*\(\s*1(\s*,\s*1)*\s*\))\s*)+$/.test(v);
  if (p === "clip-path") return v === "none" || /^inset\(0/.test(v);
  return true;
}

/**
 * @param present classes the blocks always carry: never removed; "a.b": class b the markup already puts on an
 *   element with class a (its initial state, kept for that element).
 */
export function editorRevealCss(css: string, toggled: Set<string>, present: Set<string> = new Set()): string {
  const out: string[] = [];
  let root: Root;
  try {
    root = postcss.parse(css);
  } catch {
    return "";
  }
  // Decorations the JS moves around the page (a bird that follows the scroll: ".pilot{position:absolute;
  // pointer-events:none}"): no final state, they stay as the markup starts (hidden).
  const decor = new Set<string>();
  root.walkRules((rule) => {
    const m = /^\.([\w-]+)$/.exec(rule.selector.trim());
    if (!m) return;
    let pos = false;
    let events = false;
    rule.walkDecls((d) => {
      if (d.prop === "position" && /^(absolute|fixed)$/.test(d.value.trim())) pos = true;
      if (d.prop === "pointer-events" && d.value.trim() === "none") events = true;
    });
    if (pos && events) decor.add(`.${m[1]}`);
  });
  root.walkRules((rule) => {
    if (isKeyframes(rule)) return;
    const decls = rule.nodes.filter((n): n is Declaration => n.type === "decl");
    if (!decls.length || !decls.every((d) => REVEAL.test(d.prop.toLowerCase()))) return;
    // Only a reveal (opacity 1, transform none …): a state the JS sets on click or by direction (a flipped card
    // "transform:rotateY(180deg)", a hidden toast "opacity:0", a mirrored image) stays as the markup starts.
    if (!decls.every(showing)) return;
    let found = false;
    let selector = "";
    try {
      selector = selectorParser((sels) => {
        // The first class of each compound stays (".rv.in" → ".rv", ".rv.l.in" → ".rv.l"): it names the element, and
        // the JS may add it too. The other classes the JS adds are removed, unless the blocks carry them already.
        sels.each((sel) => {
          let first = true;
          let name = "";
          for (const n of [...sel.nodes]) {
            if (n.type === "combinator") {
              first = true;
              continue;
            }
            if (n.type !== "class") continue;
            if (first) {
              first = false;
              name = n.value;
              continue;
            }
            if (toggled.has(n.value) && !present.has(n.value) && !present.has(`${name}.${n.value}`)) {
              found = true;
              n.remove();
            }
          }
        });
      }).processSync(rule.selector);
    } catch {
      return;
    }
    if (!found || !selector.trim() || selector.split(",").every((sel) => decor.has(sel.trim()))) return;
    out.push(`${selector}{${decls.map((d) => `${d.prop}:${d.value}${d.important ? " !important" : ""}`).join(";")}}`);
  });
  return out.join("\n");
}

/**
 * Editor copy of the site CSS, for Kadence's editor markup:
 *   - rules written for <main> also match the editor canvas (.is-root-container holds the page's blocks there; the
 *     editor has no <main>). :where() keeps the rule's specificity a little under the original.
 *   - a Section's inner box is .kadence-inner-column-inner in the editor (.kt-inside-inner-col on the site), and the
 *     Section has .kadence-column instead of .wp-block-kadence-column.
 */
/** A selector whose last compound is a bare "svg" (pseudo-classes allowed): before it, the combinator, the pseudos. */
const SVG_END = /^(.*?)(^|[\s>+~]\s*)svg((?::[\w-]+(?:\([^)]*\))?)*)$/i;

/** A selector whose subject is a heading element (h2, .x h2, h2:hover; not h2 span). */
const HEADING_END = /(^|[\s>+~])h[1-6](?![\w-])[^\s>+~]*$/i;

/** A selector of element names only, its specificity under a class (h2, main h2, :where(…) h2). */
function plainTypes(sel: string): boolean {
  return !/[.#[]|:(?!where\()/.test(sel.replace(/:where\([^)]*\)/g, ""));
}

/**
 * "#top …": the editor does not print a Row's HTML anchor (its id is the block's), so editor.js gives the block the
 * class kit-id-<anchor>. An id in a selector of an editor copy also matches that class, with the id's weight.
 */
export function editorAnchors(css: string): string {
  let root: Root;
  try {
    root = postcss.parse(css);
  } catch {
    return css;
  }
  root.walkRules((rule) => {
    if (isKeyframes(rule) || !rule.selector.includes("#") || rule.selector.includes(".kit-id-")) return;
    rule.selector = rule.selector.replace(/#([A-Za-z][\w-]*)/g, ":is(#$1, .kit-id-$1)");
  });
  return root.toString();
}

export function editorMainCss(source: string): string {
  const css = editorAnchors(source);
  let root: Root;
  try {
    root = postcss.parse(css);
  } catch {
    return css;
  }
  const fix = selectorParser((sels) => {
    sels.walkTags((t) => {
      if (t.value.toLowerCase() === "main") t.replaceWith(selectorParser.string({ value: ":where(main, .is-root-container)" }));
    });
  });
  root.walkRules((rule) => {
    if (isKeyframes(rule)) return;
    // Kadence's editor markup: a Section's inner box is .kadence-inner-column-inner (.kt-inside-inner-col on the
    // site), and the Section itself has .kadence-column instead of .wp-block-kadence-column.
    if (rule.selector.includes("kt-inside-inner-col")) {
      rule.selector = rule.selector.replace(/\.kt-inside-inner-col\b/g, ":is(.kt-inside-inner-col, .kadence-inner-column-inner)");
      // Kadence's editor makes that box a flex column with a stronger selector; the site's own display (grid, block,
      // flex) is what the site shows, so it wins here.
      rule.walkDecls("display", (d) => {
        d.important = true;
      });
    }
    // A Row Layout's inner wrapper: .innerblocks-wrap in the editor, .kt-row-column-wrap on the site.
    if (rule.selector.includes("kt-row-column-wrap")) rule.selector = rule.selector.replace(/\.kt-row-column-wrap\b/g, ":is(.kt-row-column-wrap, .innerblocks-wrap)");
    if (rule.selector.includes(":not(.wp-block-kadence-column)")) rule.selector = rule.selector.split(":not(.wp-block-kadence-column)").join(":not(.wp-block-kadence-column, .kadence-column)");
    // Rules for the site's photos ("… img"): not for the editor images of SVG drawings (img.kit-svg, img.kit-i), which
    // are SVGs on the site.
    if (/\bimg\b/i.test(rule.selector) && !isKeyframes(rule)) rule.selectors = rule.selectors.map((sel) => sel.replace(/(^|[\s>+~])img((?::[\w-]+(?:\([^)]*\))?)*)\s*$/i, "$1img:where(:not(.kit-svg, .kit-i))$2"));
    // An inline SVG drawing in text is an image in the editor (<img class="kit-svg|kit-i">, svg-store.ts): the rules
    // that size and place "… svg" place that image too.
    if (/\bsvg\b/i.test(rule.selector)) {
      const extra = rule.selectors.map((sel) => SVG_END.exec(sel.trim())).filter((m): m is RegExpExecArray => !!m).map((m) => `${m[1]}${m[2]}img:is(.kit-svg, .kit-i)${m[3]}`);
      if (extra.length) rule.selectors = [...rule.selectors, ...extra];
    }
    // Headings: Astra's editor styles size them with ".editor-styles-wrapper h2" (0,1,1), after this file. A site rule
    // for headings gets just enough more to win (0,1,2 for "h2", +0,0,1 for ".x h2"), still under Kadence's own
    // heading settings (0,2,0).
    // The page's body: the editor canvas's body is .editor-styles-wrapper, which WordPress and Astra colour (0,1,0)
    // after this file. The site's own "body" rule wins there, as it does on the site.
    if (rule.selectors.some((sel) => /^body$/i.test(sel.trim()))) rule.selectors = rule.selectors.map((sel) => (/^body$/i.test(sel.trim()) ? "html body.editor-styles-wrapper" : sel));
    if (/\bh[1-6]\b/i.test(rule.selector) && !isKeyframes(rule)) {
      rule.selectors = rule.selectors.map((sel) => (HEADING_END.test(sel.trim()) && !/^html\b/i.test(sel.trim()) ? (plainTypes(sel) ? (/^body\b/i.test(sel.trim()) ? `html ${sel.trim().replace(/^body\b/i, "body.editor-styles-wrapper")}` : `html .editor-styles-wrapper ${sel.trim()}`) : `html ${sel.trim()}`) : sel));
    }
    if (!/\bmain\b/i.test(rule.selector)) return;
    try {
      rule.selector = fix.processSync(rule.selector);
    } catch {
      /* a selector postcss-selector-parser cannot read: left as it is */
    }
  });
  return root.toString();
}

/**
 * Classes the site CSS makes inline-level (display: inline, inline-flex, inline-block, inline-grid) on their own,
 * e.g. ".eyebrow{display:inline-flex}". The editor needs them: Kadence's editor lays Sections out as flex columns,
 * which turns every child into a block (assets/kit/sprite.js puts these back in place).
 */
export function inlineClasses(css: string): string[] {
  const out = new Set<string>();
  let root: Root;
  try {
    root = postcss.parse(css);
  } catch {
    return [];
  }
  root.walkRules((rule) => {
    if (isKeyframes(rule) || rule.parent?.type === "atrule") return;
    let inline = false;
    rule.walkDecls("display", (d) => {
      inline = /^inline/.test(d.value.trim());
    });
    if (!inline) return;
    for (const sel of rule.selectors) {
      const m = /(?:^|[\s>+~])\.([\w-]+)$/.exec(sel.trim());
      if (m) out.add(m[1]);
    }
  });
  return [...out];
}

/**
 * A graphic's own CSS, out of a page's CSS: the rules whose selectors name one of its own classes (classes only its
 * HTML has, no block's), with the @media/@layer around them and the @keyframes they animate with. The theme loads it
 * where the graphic is used on another page than its own (inc/class-brand.php), so it shows the same there.
 */
export function graphicCss(css: string, own: Set<string>): string {
  let root: Root;
  try {
    root = postcss.parse(css);
  } catch {
    return "";
  }
  const names = new Set<string>();
  root.walkRules((rule) => {
    if (isKeyframes(rule)) return;
    const sels = rule.selectors.filter((sel) => [...sel.matchAll(/\.([\w-]+)/g)].some((m) => own.has(m[1])));
    if (!sels.length) {
      rule.remove();
      return;
    }
    // The page's wrappers before the graphic (".v3 .abt-card"): another page may not have them, so the rule starts at
    // the graphic's own class (".abt-card"). Only plain class ancestors; states (":hover", ".on") stay.
    rule.selectors = [
      ...new Set(
        sels.map((sel) => {
          const parts = sel.trim().split(/\s+/);
          const i = parts.findIndex((p) => [...p.matchAll(/\.([\w-]+)/g)].some((m) => own.has(m[1])));
          return i > 0 && parts.slice(0, i).every((p) => /^\.[\w-]+$/.test(p)) ? parts.slice(i).join(" ") : sel;
        }),
      ),
    ];
    rule.walkDecls(/^animation(-name)?$/i, (d) => d.value.split(/[\s,]+/).forEach((w) => names.add(w)));
  });
  root.walkAtRules((a) => {
    if (/keyframes$/i.test(a.name) ? !names.has(a.params.trim()) : /^(font-face|import|charset|property|namespace)$/i.test(a.name)) a.remove();
  });
  root.walkComments((c) => {
    c.remove();
  });
  // Blocks left empty (@media, @layer, @supports without rules).
  for (let again = true; again; ) {
    again = false;
    root.walkAtRules((a) => {
      if (a.nodes && !a.nodes.some((n) => n.type !== "comment")) {
        a.remove();
        again = true;
      }
    });
  }
  return root.toString().trim();
}

/** Kadence's wrapper around a button's own icon: kb-svg-icon-wrap on the site, the same or kt-btn-svg-icon in the editor. */
const BUTTON_ICON = ":is(.kb-svg-icon-wrap, .kt-btn-svg-icon)";

/**
 * Site CSS for the converter's Kadence blocks, after the CSS rewrite:
 *   - icon boxes that became Kadence's own button icon (SvgStore.iconWraps, ".dd-ic" in "a.dd-i"): every rule for the
 *     box also styles Kadence's icon wrapper in those buttons (".dd-ic" → ":is(.dd-ic, .dd-i <icon wrapper>)");
 *   - mega menu panels (header ids around them: "#menu .dd-i"): Astra's menu has no such element, the theme's panel
 *     (.kit-mega-panel, also on the editor's canvas) stands in for it ("#menu" → ":is(#menu, .kit-mega-panel)"),
 *     before a descendant only.
 */
export function headerBlockCss(css: string, iconWraps: Map<string, Set<string>>, panelIds: string[]): string {
  if (!iconWraps.size && !panelIds.length) return css;
  let root: Root;
  try {
    root = postcss.parse(css);
  } catch {
    return css;
  }
  const esc = (s: string) => s.replace(/[-/\\^$*+?.()|[\]{}]/g, "\\$&");
  const boxes = [...iconWraps].map(([box, btns]) => ({ re: new RegExp(`\\.${esc(box)}(?![\\w-])`, "g"), to: `:is(.${box}, ${[...btns].map((b) => `.${b} ${BUTTON_ICON}`).join(", ")})` }));
  const ids = panelIds.map((id) => new RegExp(`#${esc(id)}(?![\\w-])(?=\\s+(?![>+~]))`, "g"));
  root.walkRules((rule) => {
    if (isKeyframes(rule)) return;
    let sel = rule.selector;
    for (const b of boxes) sel = sel.replace(b.re, b.to);
    // Per selector: what comes before the id ("".v3 #menu …") may be the panel itself (it carries the scope classes,
    // "v3 dd-panel"), or around it.
    sel = sel
      .split(/,(?![^(]*\))/)
      .map((one) => {
        panelIds.forEach((id, i) => {
          const m = ids[i].exec(one);
          ids[i].lastIndex = 0;
          if (!m) return;
          const before = one.slice(0, m.index).trim();
          const after = one.slice(m.index + m[0].length);
          if (/[>+~]$/.test(before)) return;
          one = before
            ? `:is(${before} #${id}, ${before}.kit-mega-panel, ${before} .kit-mega-panel)${after}`
            : `:is(#${id}, .kit-mega-panel)${after}`;
        });
        return one;
      })
      .join(",");
    if (sel !== rule.selector) rule.selector = sel;
  });
  return root.toString();
}
