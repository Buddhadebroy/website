/**
 * Element → block rules, checked in this order (no Custom HTML blocks are made):
 *   0. <script>                                         → kept for the page, printed by the theme
 *   0'. <form>                                           → Section with ONE VuloForm block for its controls (form.ts)
 *   1. a graphic (site.config.ts "graphics"), an SVG drawing, video, iframe, form control …
 *                                                      → Graphic block   (graphic.ts, tools/graphics)
 *   2. <img>                                            → Image block     (image.ts)
 *   2'. an icon <svg> on its own, or a box holding only one (.ico) → Kadence Icon block (icon.ts: picked in the editor)
 *   2a. a page's top-level <section>                    → Row Layout      (row.ts)
 *   2b. <ul>/<ol> of text-only items                    → Icon List       (list.ts)
 *   2c. blog cards (config "posts")                     → Kadence Posts   (posts.ts)
 *   2d. FAQ lists → VuloPilot FAQ (faq.ts); <table> → Table (table.ts); equal card grids → Row with columns (gridrow.ts)
 *   3. empty or void element (<hr>, <i class="dot">)    → Column          (column.ts)
 *   4. links with only text                             → Buttons         (button.ts), grouped with their neighbours
 *   4'. a link with an icon in a box and text (a card)  → Section with its link setting: Icon block + text
 *   5. holds links and no loose text                    → Column
 *   6. only text and inline tags (icons included)       → Heading         (heading.ts)
 *   7. anything else                                    → Column; loose text inside it becomes text-only headings
 */
import type { ChildNode, Element } from "domhandler";
import { findOne } from "domutils";
import { hasText, holdsLinks, inlineOnly, INLINE_TAGS, isElement, isEmpty, isGraphicTag, outerHTML, VOID_TAGS } from "./classify.ts";
import type { ConvertContext } from "./context.ts";
import { buttonGroup } from "./button.ts";
import { columnBlock } from "./column.ts";
import { headingBlock, textRunBlock } from "./heading.ts";
import { graphicBlock } from "./graphic.ts";
import { imageBlock } from "./image.ts";
import { ROW_TAG, rowBlock } from "./row.ts";
import { isSimpleList, listBlock } from "./list.ts";
import { faqBlock, isFaq } from "./faq.ts";
import { detailsBlock, isDetails } from "./details.ts";
import { isSocialRow, socialBlock } from "./social.ts";
import { isKadenceColumn, isKadenceRow, kadenceColumnBlock, kadenceRowBlock } from "./kadence-src.ts";
import { isTable, tableBlock } from "./table.ts";
import { postsBlock, themeBlockCode } from "./posts.ts";
import { gridRowBlock, isGridRow } from "./gridrow.ts";
import { boxedIconBlock, holdsOnlyIcon, iconBlock, isIcon } from "./icon.ts";
import { isVuloformMark, prepareForm, vuloformBlock } from "./form.ts";

/**
 * A card link: a link with an icon in a box (<a class="mm"><span class="mm-ico"><svg>…</svg></span><span>text</span></a>)
 * → a Section with the link setting, so its icon is a real Icon block (picked in the editor) and its text is text.
 */
const isIconCard = (n: ChildNode): n is Element =>
  isElement(n) && n.name === "a" && n.attribs.href != null && n.children.filter(isElement).length >= 2 && n.children.some((c) => isElement(c) && holdsOnlyIcon(c) && !!c.attribs.class);
const isTextLink = (n: ChildNode): n is Element => isElement(n) && n.name === "a" && inlineOnly(n) && !isIconCard(n);
const isInlineNode = (n: ChildNode) =>
  n.type === "text" || (isElement(n) && (n.name === "svg" || (INLINE_TAGS.has(n.name) && inlineOnly(n))));

/** One element at block level. */
export function elementBlock(el: Element, ctx: ConvertContext): string {
  if (el.name === "script") {
    delete el.attribs["data-kid"];
    ctx.scripts.push(outerHTML(el));
    return "";
  }
  // A <form>: its box stays a Section, its controls become ONE VuloForm block (mappers/form.ts).
  if (isVuloformMark(el)) return vuloformBlock(ctx);
  if (el.name === "form" && !ctx.graphics.isGraphic(el)) {
    prepareForm(el, ctx);
    return columnBlock(el, ctx);
  }
  if (ctx.graphics.isGraphic(el) || isGraphicTag(el)) return graphicBlock(el, ctx);
  // A <label> around a form control (a toggle: <input> + the switch <span> + text) works only as one piece: the site
  // CSS styles its parts by their order (input:checked + span), so it stays one Graphic, never split into blocks.
  if (el.name === "label" && findOne((e) => ["input", "select", "textarea"].includes(e.name), el.children, true)) return graphicBlock(el, ctx);
  // A copied Kadence row stays a Row Layout, also inside a Section (Kadence nests them; the old CSS expects that).
  if (isKadenceRow(el)) return kadenceRowBlock(el, ctx);
  if (isKadenceColumn(el)) return kadenceColumnBlock(el, ctx);
  if (ctx.isPosts?.(el)) return postsBlock(el, ctx);
  const themeBlock = ctx.themeBlock?.(el);
  if (themeBlock) return themeBlockCode(el, themeBlock, ctx);
  if (isTable(el)) return tableBlock(el, ctx);
  // A table with its own classes on the cells, and the copied site's own graphic blocks: one Graphic, as they were.
  if (el.name === "table" || /(^|\s)wp-block-[\w-]+-graphic(\s|$)/.test(el.attribs.class ?? "")) return graphicBlock(el, ctx);
  if (isFaq(el)) return faqBlock(el, ctx);
  // <details> + <summary>: WordPress's Details block (opens and closes by itself), mappers/details.ts.
  if (isDetails(el)) return detailsBlock(el, ctx);
  if (el.name === "img") return imageBlock(el, ctx);
  // An icon on its own: the theme's Icon block (SVG code, size, colour in the sidebar), mappers/icon.ts.
  if (isIcon(el)) return iconBlock(el, ctx);
  // Another small drawing on its own: a text block holding it (the theme prints the real SVG).
  if (el.name === "svg") return textRunBlock([el], ctx);
  if (el.name === ROW_TAG && !ctx.inRow) return rowBlock(el, ctx);
  if (isSimpleList(el)) return listBlock(el, ctx);
  if (isGridRow(el, ctx)) return gridRowBlock(el, ctx);
  if (VOID_TAGS.has(el.name) || isEmpty(el)) return columnBlock(el, ctx);
  // Text blocks of a copied WordPress site (a Kadence Advanced Heading, a paragraph or heading block) stay text, links
  // in their text (not buttons).
  if (inlineOnly(el) && /(^|\s)wp-block-(kadence-advancedheading|paragraph|heading)(\s|$)/.test(el.attribs.class ?? "")) return headingBlock(el, ctx);
  if (isSocialRow(el)) return socialBlock(el, ctx);
  if (isIconCard(el)) return columnBlock(el, ctx);
  if (holdsLinks(el)) return columnBlock(el, ctx);
  // A box that holds only an icon (<span class="ico"><svg class="i">): ONE Icon block with its background settings.
  if (holdsOnlyIcon(el)) return boxedIconBlock(el, ctx);
  if (inlineOnly(el)) return headingBlock(el, ctx);
  return columnBlock(el, ctx);
}

/** Blocks for the children of an element. */
export function childBlocks(parent: Element, ctx: ConvertContext): string[] {
  // Loose text next to block elements: group the text and inline elements into text-only headings.
  if (hasText(parent)) {
    const out: string[] = [];
    let run: ChildNode[] = [];
    const flush = () => {
      if (run.some((n) => n.type !== "text" || n.data.trim())) out.push(textRunBlock(run, ctx));
      run = [];
    };
    for (const n of parent.children) {
      if (n.type === "comment") continue;
      if (isInlineNode(n)) {
        run.push(n);
        continue;
      }
      flush();
      if (isElement(n)) out.push(elementBlock(n, ctx));
    }
    flush();
    return out.filter(Boolean);
  }
  return nodesToBlocks(parent.children, ctx, (el) => elementBlock(el, ctx));
}

/** Top level of a page or fragment: the same rules (containers become Sections). */
export function topBlocks(nodes: ChildNode[], ctx: ConvertContext): string[] {
  return nodesToBlocks(nodes, ctx, (el) => elementBlock(el, ctx));
}

function nodesToBlocks(nodes: ChildNode[], ctx: ConvertContext, one: (el: Element) => string): string[] {
  const out: string[] = [];
  let links: Element[] = [];
  const flush = () => {
    if (links.length) out.push(buttonGroup(links, ctx));
    links = [];
  };
  for (const n of nodes) {
    if (n.type === "comment") continue;
    if (n.type === "text" && !n.data.trim()) continue;
    if (isTextLink(n)) {
      links.push(n);
      continue;
    }
    flush();
    if (isElement(n)) out.push(one(n));
  }
  flush();
  return out.filter(Boolean);
}
