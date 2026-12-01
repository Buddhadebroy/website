/**
 * Element → block rules, checked in this order (no Custom HTML blocks are made):
 *   0. <script>                                         → kept for the page, printed by the theme
 *   1. a graphic (site.config.ts "graphics"), an SVG drawing, video, iframe, form control …
 *                                                      → Graphic block   (graphic.ts, builder/graphics)
 *   2. <img>                                            → Image block     (image.ts)
 *   3. empty or void element (<hr>, <i class="dot">)    → Column          (column.ts)
 *   4. links with only text                             → Buttons         (button.ts), grouped with their neighbours
 *   5. holds links and no loose text                    → Column
 *   6. only text and inline tags (icons included)       → Heading         (heading.ts)
 *   7. anything else                                    → Column; loose text inside it becomes text-only headings
 * Top-level sections use rowBlock (row.ts) instead of a column.
 */
import type { ChildNode, Element } from "domhandler";
import { hasText, holdsLinks, inlineOnly, INLINE_TAGS, isElement, isEmpty, isGraphicTag, outerHTML, VOID_TAGS } from "./classify.ts";
import type { ConvertContext } from "./context.ts";
import { buttonGroup } from "./button.ts";
import { columnBlock } from "./column.ts";
import { headingBlock, textRunBlock } from "./heading.ts";
import { graphicBlock } from "./graphic.ts";
import { imageBlock } from "./image.ts";
import { rowBlock } from "./row.ts";

const isTextLink = (n: ChildNode): n is Element => isElement(n) && n.name === "a" && inlineOnly(n);
const isInlineNode = (n: ChildNode) =>
  n.type === "text" || (isElement(n) && (n.name === "svg" || (INLINE_TAGS.has(n.name) && inlineOnly(n))));

/** One element at block level. */
export function elementBlock(el: Element, ctx: ConvertContext): string {
  if (el.name === "script") {
    ctx.scripts.push(outerHTML(el));
    return "";
  }
  if (ctx.graphics.isGraphic(el) || isGraphicTag(el)) return graphicBlock(el, ctx);
  if (el.name === "img") return imageBlock(el, ctx);
  if (VOID_TAGS.has(el.name) || isEmpty(el)) return columnBlock(el, ctx);
  if (holdsLinks(el)) return columnBlock(el, ctx);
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

/** Top level of a page or fragment: containers become rows. */
export function topBlocks(nodes: ChildNode[], ctx: ConvertContext): string[] {
  return nodesToBlocks(nodes, ctx, (el) =>
    el.name === "script" || el.name === "img" || ctx.graphics.isGraphic(el) || isGraphicTag(el) || isEmpty(el) || inlineOnly(el) || hasText(el)
      ? elementBlock(el, ctx)
      : rowBlock(el, ctx),
  );
}

function nodesToBlocks(nodes: ChildNode[], ctx: ConvertContext, one: (el: Element) => string): string[] {
  const out: string[] = [];
  let links: Element[] = [];
  let gap = false; // whitespace between two of the links
  let space = false; // whitespace since the last link
  const flush = () => {
    if (links.length) out.push(buttonGroup(links, ctx, links.length > 1 && !gap));
    links = [];
    gap = space = false;
  };
  for (const n of nodes) {
    if (n.type === "comment") continue;
    if (n.type === "text" && !n.data.trim()) {
      if (links.length) space = true;
      continue;
    }
    if (isTextLink(n)) {
      if (space) gap = true;
      space = false;
      links.push(n);
      continue;
    }
    flush();
    if (isElement(n)) out.push(one(n));
  }
  flush();
  return out.filter(Boolean);
}
