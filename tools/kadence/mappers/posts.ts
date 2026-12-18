/** A list of blog cards (site.config.ts "posts") → Kadence Posts with a class: the newest posts, as on dualcube.com. */
import type { Element } from "domhandler";
import { commentAttrs } from "../blocks.ts";
import { blockInfo } from "./attrs.ts";
import { isElement } from "./classify.ts";
import { takePage, type ConvertContext } from "./context.ts";

export function postsBlock(el: Element, ctx: ConvertContext): string {
  ctx.stats.blocks++;
  const info = blockInfo(el, ctx, "graphic", "div");
  // Pages copied from a site that already used Kadence Posts keep that list's settings: columns, image, category style.
  const cls = el.attribs.class ?? "";
  const src = /\bkb-posts\b/.test(cls);
  const html = src ? classesIn(el) : "";
  const columns = src ? Number(/\bgrid-lg-col-(\d)/.exec(cls)?.[1] ?? 1) : 3;
  const attrs = {
    uniqueID: ctx.nextId(), postsToShow: countPosts(el) || 9, columns, tabletColumns: Math.min(columns, 2), mobileColumns: 1, imageSize: "full", imageRatio: "inherit",
    aboveCategories: true, categoriesStyle: src ? (/\bcategory-style-(\w+)/.exec(html)?.[1] ?? "normal") : "pill", author: false, date: true, excerptCustomLength: true, excerptLength: 18, readmore: false,
    titleFont: [{ level: 3, size: [18, "", ""], sizeType: "px", lineHeight: [25, "", ""], lineType: "px", letterSpacing: ["", "", ""], letterType: "px", textTransform: "" }],
    ...(src ? { image: !/\bkb-post-no-image\b/.test(html), excerptCustomLength: false, excerptLength: undefined, titleFont: undefined } : {}),
    className: ["kit-posts", src ? (info.className ?? "").replace(/(^|\s)(wp-block-kadence-posts|kb-posts|kadence-posts-list|grid-\S+|kb-posts-style-\S+|item-image-style-\S+)(?=\s|$)/g, " ").replace(/\s+/g, " ").trim() : info.className].filter(Boolean).join(" "), ...takePage(ctx),
  };
  return `<!-- wp:kadence/posts${commentAttrs(attrs)} /-->`;
}

/** Every class name in the list, as one text. */
const classesIn = (el: Element): string => el.children.filter(isElement).map((c) => `${c.attribs.class ?? ""} ${classesIn(c)}`).join(" ");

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
