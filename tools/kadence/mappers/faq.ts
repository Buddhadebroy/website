/**
 * FAQ lists → the VuloPilot FAQ block (vulopilot/faq) with a class: questions are edited in the block and VuloPilot
 * adds the FAQPage schema. It is a dynamic block (<details> items: opening and closing need no script); the first
 * question starts open and one is open at a time, like the websites' FAQs (a <details> list: the items that are open
 * in the HTML). The look is the brand's style.css (on
 * .kit-faq), the shared basics assets/kit/faq.css.
 * An FAQ: an element with a class containing "faq" whose every child is one question (button, summary) and one answer.
 */
import type { Element } from "domhandler";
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
    const answer = kids(a).some((x) => x.name === "p") ? kids(a).map((p) => `<p>${richText(p, ctx.svgs)}</p>`).join("") : `<p>${richText(a, ctx.svgs)}</p>`;
    return { question: esc(question(q)), answer };
  });
  // The question text in a heading (<summary><h5 class="vulopilot-faq__question-text">): the block's heading level.
  const heading = kids(kids(el)[0])[0] && kids(kids(kids(el)[0])[0]).find((c) => /^h[2-6]$/.test(c.name));
  const headingLevel = heading ? Number(heading.name[1]) : undefined;
  const open = kids(el).findIndex((i) => i.attribs.open !== undefined);
  const initialOpenIndex = kids(el)[0].name !== "details" ? 0 : open < 0 ? undefined : open;
  return `<!-- wp:vulopilot/faq${commentAttrs({ questions, allowMultipleOpen: false, initialOpenIndex, headingLevel, className, ...takePage(ctx) })} /-->`;
}
