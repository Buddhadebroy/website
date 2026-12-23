import type { NextId } from "../ids.ts";
import type { GraphicRegistry } from "../../graphics/registry.ts";
import type { SvgStore } from "../svg-store.ts";
import type { Computed } from "../capture.ts";
import type { DynamicRule, Entry, RowWidths } from "../css.ts";

/** Shared state while converting one page or fragment. */
export interface ConvertContext {
  prefix: string;
  nextId: NextId;
  /** Page key, written on the first block only. */
  page?: string;
  stats: { blocks: number; graphics: number };
  /** VuloForm blocks made from the page's <form>s (mappers/form.ts). */
  forms?: number;
  /** The VuloForm form of this page (site.config.ts theme.forms). */
  formId?: number;
  /** Graphics become Graphic blocks (tools/graphics). */
  graphics: GraphicRegistry;
  /** Icons and inline drawings inside text. */
  svgs: SvgStore;
  /** Inline <script> elements found in the content: the theme prints them on that page. */
  scripts: string[];
  /** A list of blog cards (site.config.ts "posts"). */
  isPosts?: (el: import("domhandler").Element) => boolean;
  /** The theme block an element becomes (site.config.ts "blocks"), or undefined. */
  themeBlock?: (el: import("domhandler").Element) => import("../../lib/types.ts").ThemeBlock | undefined;
  /** Page or fragment name, used for graphic names. */
  where: string;
  /** Computed styles by data-kid (capture.ts). */
  computed: Map<string, Computed>;
  /** Rules that change things on hover/JS (css.ts). */
  dynamic: DynamicRule[];
  /** Every converted element, for the CSS rewrite. */
  entries: Entry[];
  /** Inside a Row Layout (rows are not nested). */
  inRow?: boolean;
  /** Inside a copied Kadence Section (mappers/kadence-src.ts). */
  inSection?: boolean;
  /** Readable class (mvx-hero-title …) → the inline style it replaces (mappers/attrs.ts styleClass). */
  inlineCss: Map<string, string>;
  /** Custom column widths of a copied Kadence site's rows, by row id (kb-row-layout-id319_e11423-11 → 319_e11423-11). */
  rowWidths?: Map<string, RowWidths>;
}

/** kitPage goes on the first block of a page, then is cleared. */
export function takePage(ctx: ConvertContext) {
  const page = ctx.page;
  ctx.page = undefined;
  return page ? { kitPage: page } : {};
}

/**
 * A Section straight on the page (not in a row or another Section) that the old site capped at one width (a copied
 * WordPress site: Astra's .entry-content > * rule, 1200px): that cap as the Section's own max width (Kadence centres
 * it). A converted page is full width and that rule is gone. Only a cap that is the same px value on every device,
 * so the one Kadence value is exact.
 */
export function pageWidth(el: import("domhandler").Element, ctx: ConvertContext) {
  if (ctx.inRow || ctx.inSection) return {};
  const c = ctx.computed.get(el.attribs["data-kid"] ?? "");
  const max = c?.desktop.maxWidth;
  if (!c || !max || !/^\d+(\.\d+)?px$/.test(max) || c.tablet.maxWidth !== max || c.mobile.maxWidth !== max) return {};
  return { maxWidth: [parseFloat(max), "", ""], maxWidthUnit: "px" };
}

/** Runs f with ctx.inSection set (the blocks inside a Section). */
export function inSection<T>(ctx: ConvertContext, f: () => T): T {
  const was = ctx.inSection;
  ctx.inSection = true;
  try {
    return f();
  } finally {
    ctx.inSection = was;
  }
}
