/**
 * FAQ lists → the Rank Math FAQ block with a class, as on dualcube.com: questions are edited in the block and Rank Math
 * adds the FAQ schema. The look is the brand's style.css, opening and closing is assets/kit/faq.js.
 * An FAQ: an element with a class containing "faq" whose every child is one question (button, summary) and one answer.
 */
import type { Element } from "domhandler";
import { createHash } from "node:crypto";
import { textContent } from "domutils";
import { decodeHTML } from "entities";
import { commentAttrs } from "../blocks.ts";
import { blockInfo } from "./attrs.ts";
import { inlineOnly, isElement, richText } from "./classify.ts";
import { takePage, type ConvertContext } from "./context.ts";

const kids = (el: Element) => el.children.filter(isElement);

export function isFaq(el: Element) {
  if (!/(^|\s)[\w-]*faq(\s|$)/.test(el.attribs.class ?? "") || kids(el).length < 2) return false;
  return kids(el).every((i) => {
    const k = kids(i);
    return k.length === 2 && ["button", "summary"].includes(k[0].name) && (inlineOnly(k[1]) || kids(k[1]).every((x) => x.name === "p"));
  });
}

/** The question's text: a "01" counter or a plus icon is drawn by the CSS. */
const question = (q: Element) => {
  const parts = q.children.map((c) => decodeHTML(textContent(c)).trim()).filter((t) => t && !/^\d{1,2}$|^[+−–×\s-]+$/.test(t));
  return parts.join(" ").replace(/\s+/g, " ");
};
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function faqBlock(el: Element, ctx: ConvertContext): string {
  ctx.stats.blocks++;
  const info = blockInfo(el, ctx, "graphic", "div");
  const className = ["kit-faq", info.className].filter(Boolean).join(" ");
  const questions = kids(el).map((item) => {
    const [q, a] = kids(item);
    const title = question(q);
    const content = kids(a).some((x) => x.name === "p") ? kids(a).map((p) => richText(p, ctx.svgs)).join("<br><br>") : richText(a, ctx.svgs);
    return { id: `faq-question-${createHash("md5").update(ctx.where + title).digest("hex").slice(0, 12)}`, title: esc(title), content, visible: true };
  });
  const html = questions.map((q) => `<div class="rank-math-faq-item"><h3 class="rank-math-question">${q.title}</h3><div class="rank-math-answer">${q.content}</div></div>`).join("");
  return `<!-- wp:rank-math/faq-block${commentAttrs({ questions, className, ...takePage(ctx) })} -->\n<div class="wp-block-rank-math-faq-block ${className}">${html}</div>\n<!-- /wp:rank-math/faq-block -->`;
}
