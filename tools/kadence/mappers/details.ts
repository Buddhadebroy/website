/**
 * <details> with a <summary> (a question and its answer, an "open more" box) → WordPress's Details block: it opens and
 * closes by itself (no JavaScript), the summary is edited in the block and the answer is ordinary blocks inside it.
 * Its classes stay (the site CSS styles details / summary / [open] as before); "open" → Show content by default.
 */
import type { Element } from "domhandler";
import { commentAttrs } from "../blocks.ts";
import { isElement, richText } from "./classify.ts";
import type { ConvertContext } from "./context.ts";
import { childBlocks } from "./index.ts";

export const isDetails = (el: Element) => el.name === "details" && el.children.filter(isElement)[0]?.name === "summary";

export function detailsBlock(el: Element, ctx: ConvertContext): string {
  ctx.stats.blocks++;
  const summary = el.children.filter(isElement)[0];
  // WordPress's own classes come back from the block; the site's classes stay.
  const className = (el.attribs.class ?? "")
    .split(/\s+/)
    .filter((c) => c && c !== "wp-block-details" && !/^is-layout-|^wp-block-details-is-layout-/.test(c))
    .join(" ");
  const open = "open" in el.attribs;
  // The answer: everything after the summary, as blocks.
  const answer = { ...el, children: el.children.filter((n) => n !== summary) } as Element;
  const inner = childBlocks(answer, ctx).join("\n\n");
  const cls = ["wp-block-details", className].filter(Boolean).join(" ");
  return `<!-- wp:details${commentAttrs({ showContent: open || undefined, className: className || undefined })} -->\n<details class="${cls}"${open ? " open" : ""}><summary>${richText(summary, ctx.svgs)}</summary>${inner ? `\n${inner}\n` : ""}</details>\n<!-- /wp:details -->`;
}
