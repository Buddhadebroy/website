import type { NextId } from "../ids.ts";
import type { GraphicRegistry } from "../../graphics/registry.ts";
import type { SvgStore } from "../svg-store.ts";
import type { Computed } from "../capture.ts";
import type { DynamicRule, Entry } from "../css.ts";

/** Shared state while converting one page or fragment. */
export interface ConvertContext {
  prefix: string;
  nextId: NextId;
  /** Page key, written on the first block only. */
  page?: string;
  stats: { blocks: number; graphics: number };
  /** VuloForm blocks made from the page's <form>s (mappers/form.ts). */
  forms?: number;
  /** Graphics become Graphic blocks (tools/graphics). */
  graphics: GraphicRegistry;
  /** Icons and inline drawings inside text. */
  svgs: SvgStore;
  /** Inline <script> elements found in the content: the theme prints them on that page. */
  scripts: string[];
  /** A list of blog cards (site.config.ts "posts"). */
  isPosts?: (el: import("domhandler").Element) => boolean;
  /** The theme block an element becomes (site.config.ts "blocks"), or undefined. */
  themeBlock?: (el: import("domhandler").Element) => string | undefined;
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
  /** Readable class (mvx-hero-title …) → the inline style it replaces (mappers/attrs.ts styleClass). */
  inlineCss: Map<string, string>;
}

/** kitPage goes on the first block of a page, then is cleared. */
export function takePage(ctx: ConvertContext) {
  const page = ctx.page;
  ctx.page = undefined;
  return page ? { kitPage: page } : {};
}
