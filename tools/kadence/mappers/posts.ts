/** A list of blog cards (site.config.ts "posts") → Kadence Posts with a class: the newest posts, as on dualcube.com. */
import type { Element } from "domhandler";
import { commentAttrs } from "../blocks.ts";
import { blockInfo } from "./attrs.ts";
import { isElement } from "./classify.ts";
import { takePage, type ConvertContext } from "./context.ts";

export function postsBlock(el: Element, ctx: ConvertContext): string {
  ctx.stats.blocks++;
  const info = blockInfo(el, ctx, "graphic", "div");
  const attrs = {
    uniqueID: ctx.nextId(), postsToShow: countPosts(el) || 9, columns: 3, tabletColumns: 2, mobileColumns: 1, imageSize: "full", imageRatio: "inherit",
    aboveCategories: true, categoriesStyle: "pill", author: false, date: true, excerptCustomLength: true, excerptLength: 18, readmore: false,
    titleFont: [{ level: 3, size: [18, "", ""], sizeType: "px", lineHeight: [25, "", ""], lineType: "px", letterSpacing: ["", "", ""], letterType: "px", textTransform: "" }],
    className: ["kit-posts", info.className].filter(Boolean).join(" "), ...takePage(ctx),
  };
  return `<!-- wp:kadence/posts${commentAttrs(attrs)} /-->`;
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
export function themeBlockCode(el: Element, name: string, ctx: ConvertContext): string {
  ctx.stats.blocks++;
  const walk = (e: Element): void => {
    ctx.entries.push({ type: "graphic", tag: e.name, classes: (e.attribs.class ?? "").split(/\s+/).filter(Boolean), id: e.attribs.id, attrs: Object.keys(e.attribs).filter((k) => k !== "data-kid") });
    for (const c of e.children) if (isElement(c)) walk(c);
  };
  walk(el);
  const attrs: Record<string, unknown> = {};
  if (el.attribs.id) attrs.anchor = el.attribs.id;
  return `<!-- wp:${ctx.graphics.namespace}/${name}${commentAttrs(attrs)} /-->`;
}
