/** Decides which Kadence block an HTML element becomes. */
import type { ChildNode, Element } from "domhandler";
import render from "dom-serializer";
import { decodeHTML } from "entities";

/** Elements kept as a Custom HTML block (scripts, forms, media, tables, drawings). */
export const RAW_TAGS = new Set([
  "svg", "img", "picture", "video", "audio", "iframe", "canvas", "object", "embed", "form", "input", "select",
  "textarea", "button", "table", "script", "style", "noscript", "template", "hr", "math", "dialog",
]);

/** Elements that can live inside a heading's rich text. */
export const INLINE_TAGS = new Set([
  "a", "abbr", "b", "bdi", "bdo", "br", "cite", "code", "data", "dfn", "em", "i", "kbd", "mark", "q", "s", "samp",
  "small", "span", "strong", "sub", "sup", "time", "u", "var", "del", "ins", "wbr", "label",
]);

/** Kadence Advanced Heading can save these tags; anything else is saved as div and restored by the theme. */
export const HEADING_TAGS = new Set(["h1", "h2", "h3", "h4", "h5", "h6", "p", "span", "div"]);

/** Row Layout "HTML tag" options in the editor. */
export const ROW_TAGS = new Set(["section", "header", "footer", "article", "aside", "main", "nav"]);

export const isElement = (n: ChildNode): n is Element => n.type === "tag" || n.type === "script" || n.type === "style";
export const isBlankText = (n: ChildNode) => n.type === "text" && !n.data.trim();
export const hasText = (el: Element) => el.children.some((c) => c.type === "text" && c.data.trim() !== "");

/** <svg class="i"><use href="#name"/></svg>: an icon from the sprite. */
export function iconName(el: Element): string | null {
  if (el.name !== "svg" || !/(^|\s)i(\s|$)/.test(el.attribs.class ?? "")) return null;
  const kids = el.children.filter(isElement);
  if (kids.length !== 1 || kids[0].name !== "use") return null;
  const href = kids[0].attribs.href ?? kids[0].attribs["xlink:href"] ?? "";
  return href.startsWith("#") ? href.slice(1) : null;
}

/** Only text and inline elements inside (icons count as inline). */
export function inlineOnly(el: Element): boolean {
  return el.children.every((c) => {
    if (c.type === "text" || c.type === "comment") return true;
    if (!isElement(c)) return false;
    if (iconName(c)) return true;
    return INLINE_TAGS.has(c.name) && inlineOnly(c);
  });
}

/** Has links as children and no loose text: the links become Kadence buttons. */
export const holdsLinks = (el: Element) => !hasText(el) && el.children.some((c) => isElement(c) && c.name === "a");

export const isRaw = (el: Element) => RAW_TAGS.has(el.name) && !iconName(el);

/** Rich text of an element: icons become [prefix_icon name], line breaks become spaces. */
export function richText(el: Element, prefix: string): string {
  return render(el.children, { decodeEntities: false } as never)
    .replace(/<svg class="i" aria-hidden="true"><use (?:xlink:)?href="#([\w-]+)"\s*\/?>(?:<\/use>)?<\/svg>/g, `[${prefix}_icon $1]`)
    .replace(/\s*\n\s*/g, " ")
    .trim();
}

export const outerHTML = (el: Element) => render(el, { decodeEntities: false } as never);

/** class (decoded) and every other attribute (decoded), minus the ones listed in `drop`. */
export function splitAttrs(el: Element, drop: string[] = []) {
  const className = el.attribs.class ? decodeHTML(el.attribs.class).trim() : undefined;
  const rest: Record<string, string> = {};
  for (const [k, v] of Object.entries(el.attribs)) {
    if (k !== "class" && !drop.includes(k)) rest[k] = decodeHTML(v);
  }
  return { className: className || undefined, attrs: rest };
}

/** No whitespace between the element children: the theme then joins them without a line break. */
export const tight = (nodes: ChildNode[]) => {
  const kids = nodes.filter((n) => n.type !== "comment");
  return kids.filter(isElement).length > 1 && !kids.some((n) => n.type === "text");
};
