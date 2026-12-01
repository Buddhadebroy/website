/** Decides which Kadence block an HTML element becomes. */
import { cloneNode, type ChildNode, type Element } from "domhandler";
import render from "dom-serializer";
import { decodeHTML } from "entities";
import type { SvgStore } from "../svg-store.ts";

/**
 * Elements that cannot be edited as text or layout. They become a Graphic (graphic/parts/<name>.php),
 * never a Custom HTML block.
 */
export const GRAPHIC_TAGS = new Set([
  "svg", "picture", "video", "audio", "iframe", "canvas", "object", "embed", "input", "select", "textarea",
  "progress", "meter", "math", "noscript", "template", "dialog", "style",
]);

/** Elements that can live inside a heading's rich text. */
export const INLINE_TAGS = new Set([
  "a", "abbr", "b", "bdi", "bdo", "br", "cite", "code", "data", "dfn", "em", "i", "kbd", "mark", "q", "s", "samp",
  "small", "span", "strong", "sub", "sup", "time", "u", "var", "del", "ins", "wbr", "label", "button",
]);

/** Kadence Advanced Heading can save these tags; anything else is saved as span/div and restored by the theme. */
export const HEADING_TAGS = new Set(["h1", "h2", "h3", "h4", "h5", "h6", "p", "span", "div"]);

/** Row Layout "HTML tag" options in the editor. */
export const ROW_TAGS = new Set(["section", "header", "footer", "article", "aside", "main", "nav"]);

/** Void elements: no content, printed as <tag …>. */
export const VOID_TAGS = new Set(["hr", "br", "wbr", "col", "area", "source", "track"]);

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

/** Only text and inline elements inside (icons and small inline SVG drawings count as inline). */
export function inlineOnly(el: Element): boolean {
  return el.children.every((c) => {
    if (c.type === "text" || c.type === "comment") return true;
    if (!isElement(c)) return false;
    if (c.name === "svg") return true;
    return INLINE_TAGS.has(c.name) && inlineOnly(c);
  });
}

/** Holds text, or an icon/drawing next to other inline content: something to edit as text. */
export function hasInlineContent(el: Element): boolean {
  return el.children.some((c) => (c.type === "text" && c.data.trim() !== "") || (isElement(c) && (c.name === "svg" || INLINE_TAGS.has(c.name))));
}

/** Has links as children and no loose text: the links become Kadence buttons. */
export const holdsLinks = (el: Element) => !hasText(el) && el.children.some((c) => isElement(c) && c.name === "a");

export const isGraphicTag = (el: Element) => GRAPHIC_TAGS.has(el.name) && !iconName(el);

/** Elements with no children at all (decorative dots, bars …). */
export const isEmpty = (el: Element) => el.children.every((c) => c.type === "comment" || (c.type === "text" && c.data === ""));

/**
 * Rich text of a list of nodes. Icons become <img class="kit-i" data-i="name">, other inline SVG drawings
 * <img class="kit-svg" data-svg="hash">. The editor shows them as images; the theme prints the original SVG.
 */
export function richNodes(nodes: ChildNode[], svgs: SvgStore): string {
  const copies = nodes.map((n) => cloneNode(n, true));
  const swap = (list: ChildNode[]) => {
    list.forEach((n, i) => {
      if (!isElement(n)) return;
      delete n.attribs["data-kid"];
      if (n.name === "svg") {
        const name = iconName(n);
        const img = svgs.image(name ? { icon: name } : { svg: render(n, { decodeEntities: false } as never) });
        img.parent = n.parent;
        list[i] = img;
        return;
      }
      swap(n.children);
    });
  };
  swap(copies);
  return render(copies, { decodeEntities: false } as never)
    .replace(/\s*\n\s*/g, " ")
    .trim();
}

export const richText = (el: Element, svgs: SvgStore) => richNodes(el.children, svgs);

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
