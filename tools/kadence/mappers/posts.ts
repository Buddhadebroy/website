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
