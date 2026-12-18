/**
 * A row of icon-only links to social networks (aria-label="LinkedIn" …) → WordPress Social Icons: one social link
 * per network, the network's own icon, colours from the site (icon and background), the row's classes kept.
 */
import type { Element } from "domhandler";
import { decodeHTML } from "entities";
import { socialLinks } from "../blocks.ts";
import { color } from "../style-map.ts";
import { blockInfo } from "./attrs.ts";
import { isElement } from "./classify.ts";
import { takePage, type ConvertContext } from "./context.ts";

/** Network of a link, from its address or its label (WordPress's social-link "service" names). */
const SERVICES: [RegExp, string][] = [
  [/facebook|fb\.com/i, "facebook"], [/instagram/i, "instagram"], [/twitter|(^|\W)x\.com|^x$/i, "x"], [/linkedin/i, "linkedin"],
  [/github/i, "github"], [/wordpress/i, "wordpress"], [/youtube|youtu\.be/i, "youtube"],
  [/tiktok/i, "tiktok"], [/pinterest/i, "pinterest"], [/discord/i, "discord"], [/reddit/i, "reddit"], [/whatsapp/i, "whatsapp"],
  [/telegram|t\.me/i, "telegram"], [/mailto:|e-?mail/i, "mail"], [/medium\.com/i, "medium"], [/dribbble/i, "dribbble"], [/behance/i, "behance"],
];
const service = (a: Element) => {
  const href = decodeHTML(a.attribs.href ?? "");
  const label = a.attribs["aria-label"] ?? "";
  // A link to a page of the site itself ("/guides/wordpress-seo/") is never a network, whatever its address says.
  if (!/^(https?:|mailto:|\/\/)/.test(href)) return SERVICES.find(([re]) => re.test(label))?.[1] ?? (/^(\/|#)/.test(href) ? "chain" : undefined);
  // Any other page (a website, dev.to …): WordPress's link icon.
  return SERVICES.find(([re]) => re.test(href) || re.test(label))?.[1] ?? (/^(https?:|\/|#)/.test(href) ? "chain" : undefined);
};
const kids = (el: Element) => el.children.filter(isElement);
/** A link that shows only an icon: no text, one <svg>. */
const iconLink = (a: Element) =>
  a.name === "a" && !a.children.some((c) => c.type === "text" && c.data.trim()) && kids(a).length === 1 && kids(a)[0].name === "svg";

export function isSocialRow(el: Element) {
  const links = kids(el);
  // At least one link to a known network, so a row of other icon links (arrows, carousel dots) stays as it is.
  return links.length >= 1 && links.every((a) => iconLink(a) && !!service(a)) && links.some((a) => service(a) !== "chain") && el.name !== "a";
}

export function socialBlock(el: Element, ctx: ConvertContext): string {
  ctx.stats.blocks++;
  const info = blockInfo(el, ctx, "graphic", "ul");
  const first = kids(el)[0];
  const c = first.attribs["data-kid"] ? ctx.computed.get(first.attribs["data-kid"]) : undefined;
  const fg = color(c?.desktop.color);
  const bg = color(c?.desktop.backgroundColor);
  const page = takePage(ctx);
  return socialLinks({
    className: ["kit-social", info.className].filter(Boolean).join(" ") + (page.kitPage ? "" : ""),
    color: fg && fg !== "transparent" ? fg : undefined,
    background: bg && bg !== "transparent" ? bg : undefined,
    links: kids(el).map((a) => ({ url: decodeHTML(a.attribs.href ?? "#"), service: service(a)!, label: a.attribs["aria-label"] })),
  });
}
