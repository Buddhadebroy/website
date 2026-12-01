/**
 * Element → block rules, checked in this order:
 *   0. a graphic (site.config.ts "graphics")         → its own block (graphic.ts, builder/graphics)
 *   1. script, form, table, img, svg drawing …      → Custom HTML   (html-fallback.ts)
 *   2. links with only text                          → Buttons       (button.ts), grouped with their neighbours
 *   3. holds links and no loose text                 → Column        (column.ts)
 *   4. only text and inline tags                     → Heading       (heading.ts)
 *   5. loose text mixed with block elements          → Custom HTML
 *   6. holds other elements                          → Column
 * Top-level sections use rowBlock (row.ts) instead of a column.
 */
import type { ChildNode, Element } from "domhandler";
import { holdsLinks, hasText, inlineOnly, isElement, isRaw } from "./classify.ts";
import type { ConvertContext } from "./context.ts";
import { buttonGroup } from "./button.ts";
import { columnBlock } from "./column.ts";
import { headingBlock } from "./heading.ts";
import { htmlBlock } from "./html-fallback.ts";
import { graphicBlock } from "./graphic.ts";
import { rowBlock } from "./row.ts";

const isTextLink = (n: ChildNode): n is Element => isElement(n) && n.name === "a" && inlineOnly(n);

/** One element at block level. */
export function elementBlock(el: Element, ctx: ConvertContext): string {
  if (ctx.graphics?.isGraphic(el)) return graphicBlock(el, ctx);
  if (isRaw(el)) return htmlBlock(el, ctx);
  if (holdsLinks(el)) return columnBlock(el, ctx);
  if (inlineOnly(el)) return headingBlock(el, ctx);
  if (hasText(el)) return htmlBlock(el, ctx);
  return columnBlock(el, ctx);
}

/** Blocks for the children of an element. Neighbouring text links share one Advanced Button block. */
export function childBlocks(parent: Element, ctx: ConvertContext): string[] {
  return nodesToBlocks(parent.children, ctx, (el) => elementBlock(el, ctx));
}

/** Top level of a page or pattern: containers become rows. */
export function topBlocks(nodes: ChildNode[], ctx: ConvertContext): string[] {
  return nodesToBlocks(nodes, ctx, (el) =>
    ctx.graphics?.isGraphic(el) || isRaw(el) || inlineOnly(el) || (hasText(el) && !holdsLinks(el)) ? elementBlock(el, ctx) : rowBlock(el, ctx),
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
  return out;
}
