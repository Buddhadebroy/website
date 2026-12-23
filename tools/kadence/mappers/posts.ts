/** A list of blog cards (site.config.ts "posts") → the theme's Blog Archive block, in the brand's own design. */
import type { Element } from "domhandler";
import type { ThemeBlock } from "../../lib/types.ts";
import { commentAttrs } from "../blocks.ts";
import { blockInfo } from "./attrs.ts";
import { isElement } from "./classify.ts";
import { takePage, type ConvertContext } from "./context.ts";

export function postsBlock(el: Element, ctx: ConvertContext): string {
  ctx.stats.blocks++;
  blockInfo(el, ctx, "graphic", "div");
  // The blog page lists every post (filter, page numbers); on any other page it is a short list.
  const blog = ctx.where === "blog";
  const attrs = { ...(blog ? {} : { postsPerPage: Math.min(countPosts(el) || 3, 6), showFilter: false, pagination: false }), ...takePage(ctx) };
  return `<!-- wp:astra-child/blog-archive${commentAttrs(attrs)} /-->`;
}

/** The cards in the list: elements with class "post" (or <article>) at any depth, e.g. a featured card plus a
 *  wrapper with the others; otherwise the list's own children. */
function countPosts(el: Element): number {
  let n = 0;
  const walk = (e: Element): void => {
    for (const c of e.children) {
      if (!isElement(c)) continue;
      if (c.name === "article" || (c.attribs.class || "").split(/\s+/).includes("post")) n++;
      else walk(c);
    }
  };
  walk(el);
  return n || el.children.filter(isElement).length;
}

/**
 * A section the theme draws from its own data (site.config.ts "blocks") → that theme block (blocks/<name>/), e.g.
 * the feature list → <ns>/features. Its markup is printed by the block as it was on the website, so every element
 * inside is recorded as printed unchanged (type "graphic") for the CSS rewrite.
 */
export function themeBlockCode(el: Element, spec: ThemeBlock, ctx: ConvertContext): string {
  ctx.stats.blocks++;
  const walk = (e: Element): void => {
    ctx.entries.push({ type: "graphic", tag: e.name, classes: (e.attribs.class ?? "").split(/\s+/).filter(Boolean), id: e.attribs.id, attrs: Object.keys(e.attribs).filter((k) => k !== "data-kid") });
    for (const c of e.children) if (isElement(c)) walk(c);
  };
  walk(el);
  if (typeof spec !== "string") return `<!-- wp:${spec.block}${commentAttrs({ ...spec.attrs })} /-->`;
  const attrs: Record<string, unknown> = {};
  if (el.attribs.id) attrs.anchor = el.attribs.id;
  return `<!-- wp:${ctx.graphics.namespace}/${spec}${commentAttrs(attrs)} /-->`;
}
