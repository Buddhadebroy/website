/**
 * What every block keeps from its HTML element:
 *   className   the element's classes, plus kit-<tag> when Kadence prints another tag (li → div …) and
 *               kit-s-<hash> for an inline style="…" (its CSS goes to the theme's kit CSS file)
 *   anchor      the id
 *   kitAttrs    other attributes (data-*, aria-*, role …): the theme adds them to the printed HTML
 * and the element's computed styles and dynamic properties, for its Kadence settings.
 */
import type { Element } from "domhandler";
import { decodeHTML } from "entities";
import type { BlockType, Entry } from "../css.ts";
import { dynamicProps } from "../css.ts";
import type { Computed } from "../capture.ts";
import type { ConvertContext } from "./context.ts";

export interface BlockInfo {
  className?: string;
  anchor?: string;
  kitAttrs?: Record<string, string>;
  computed?: Computed;
  dynamic: Set<string>;
}

/** Attributes that never go to kitAttrs. */
const OWN = new Set(["class", "style", "id", "data-kid"]);

export function blockInfo(el: Element, ctx: ConvertContext, type: BlockType, printedTag: string, drop: string[] = []): BlockInfo {
  const classes = (el.attribs.class ? decodeHTML(el.attribs.class) : "").split(/\s+/).filter(Boolean);
  if (printedTag !== el.name) classes.push(`kit-${el.name}`);
  const style = el.attribs.style ? decodeHTML(el.attribs.style).trim() : "";
  if (style) {
    classes.push(styleClass(el, style, ctx));
  }
  const kitAttrs: Record<string, string> = {};
  for (const [k, v] of Object.entries(el.attribs)) if (!OWN.has(k) && !drop.includes(k)) kitAttrs[k] = decodeHTML(v);
  const anchor = el.attribs.id ? decodeHTML(el.attribs.id) : undefined;
  const entry: Entry = { type, tag: el.name, classes, id: anchor, attrs: Object.keys(el.attribs).filter((k) => k !== "data-kid") };
  ctx.entries.push(entry);
  return {
    className: classes.join(" ") || undefined,
    anchor,
    kitAttrs: Object.keys(kitAttrs).length ? kitAttrs : undefined,
    computed: el.attribs["data-kid"] ? ctx.computed.get(el.attribs["data-kid"]) : undefined,
    dynamic: dynamicProps(ctx.dynamic, entry),
  };
}

/** Element roles for class names. */
const ROLE: Record<string, string> = {
  h1: "title", h2: "heading", h3: "heading", h4: "heading", h5: "heading", h6: "heading", p: "text", a: "link",
  img: "image", figure: "image", span: "label", strong: "label", b: "label", em: "label", small: "note", ul: "list",
  ol: "list", li: "item", button: "button", section: "section", header: "header", footer: "footer", nav: "nav",
  form: "form", input: "field", label: "label", table: "table", blockquote: "quote", svg: "icon", i: "icon",
};
const SECTION = new Set(["section", "header", "footer", "main", "nav", "aside", "article"]);
const clean = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
/** The element's own first class that says what it is (not a utility like rv, kit-*, wp-*). */
const ownClass = (e: Element) =>
  (e.attribs.class ?? "").split(/\s+/).map(clean).find((c) => c && c.length > 2 && !/^(kit|wp|has|is|kb|kt|rv|on|active)(-|$)/.test(c)) ?? "";

/**
 * Class for an inline style="…": brand prefix + the section it sits in + what the element is, e.g.
 * mvx-hero-title, mvx-pricing-cards-card, nf-faq-text. The same name and style in several places share one class;
 * a different style under the same name gets -2, -3 ….
 */
function styleClass(el: Element, style: string, ctx: ConvertContext): string {
  let section = "";
  for (let p = el.parent as Element | null; p && p.type === "tag"; p = p.parent as Element | null) {
    if (SECTION.has(p.name) || p.attribs["data-section"]) {
      section = ownClass(p);
      if (section) break;
    }
  }
  const own = ownClass(el);
  const what = own || ROLE[el.name] || "box";
  const base = [ctx.prefix, section || clean(ctx.where) || "page", what].filter(Boolean).join("-").replace(/-+/g, "-");
  for (let n = 1; ; n++) {
    const cls = n === 1 ? base : `${base}-${n}`;
    const had = ctx.inlineCss.get(cls);
    if (had === undefined) {
      ctx.inlineCss.set(cls, style);
      return cls;
    }
    if (had === style) return cls;
  }
}
