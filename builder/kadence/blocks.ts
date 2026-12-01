/**
 * Block markup writers. The saved HTML is exactly what Kadence Blocks (and core) save for these attributes, so
 * the editor opens the pages without "This block contains unexpected content" warnings.
 *
 * Kadence prints the blocks on the front end and in the editor, so both look the same. The theme only adds the
 * element's other attributes back (kitAttrs: data-*, aria-* …) and marks the page (kitPage on the first block).
 */

export type Attrs = Record<string, unknown>;

/** Same escaping WordPress uses for block comment attributes. */
export function commentAttrs(attrs: Attrs): string {
  const clean = Object.fromEntries(
    Object.entries(attrs).filter(([, v]) => v !== undefined && v !== "" && !(typeof v === "object" && v && !Object.keys(v).length)),
  );
  if (!Object.keys(clean).length) return "";
  return (
    " " +
    JSON.stringify(clean)
      .replace(/--/g, "\\u002d\\u002d")
      .replace(/</g, "\\u003c")
      .replace(/>/g, "\\u003e")
      .replace(/&/g, "\\u0026")
      .replace(/\\"/g, "\\u0022")
  );
}

const cls = (...parts: (string | false | undefined)[]) => parts.filter(Boolean).join(" ");
export const escAttr = (v: string) => v.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const idAttr = (anchor?: unknown) => (anchor ? ` id="${escAttr(String(anchor))}"` : "");

/** Tags a Section can be saved as (it holds a <div> inside, so not p, a, table parts …). */
export const SECTION_TAGS = new Set(["div", "section", "header", "footer", "article", "aside", "main", "nav", "ul", "ol", "li", "figure", "blockquote", "address", "dl", "dd", "dt", "form", "fieldset"]);

export interface ColumnOptions {
  tag: string;
  className?: string;
  anchor?: string;
  link?: string;
  linkTarget?: boolean;
  attrs: Attrs;
}

/** Kadence Section (kadence/column): <tag class="… kadence-column{uid} …"><div class="kt-inside-inner-col">…</div></tag> */
export function column(uid: string, o: ColumnOptions, inner: string[]) {
  const dir = (o.attrs.direction as string[] | undefined) ?? [];
  const attrs: Attrs = { uniqueID: uid, htmlTag: o.tag !== "div" ? o.tag : undefined, ...o.attrs, className: o.className, anchor: o.anchor };
  if (o.link) Object.assign(attrs, { link: o.link, linkTarget: o.linkTarget || undefined });
  const classes = cls(
    "wp-block-kadence-column",
    "inner-column-1",
    `kadence-column${uid}`,
    o.link && "kb-section-has-link",
    dir[0] && `kb-section-dir-${dir[0]}`,
    dir[1] && `kb-section-md-dir-${dir[1]}`,
    dir[2] && `kb-section-sm-dir-${dir[2]}`,
    o.className,
  );
  const overlay = o.link
    ? `<a href="${escAttr(o.link)}" class="kb-section-link-overlay"${o.linkTarget ? ' target="_blank" rel="noopener noreferrer"' : ""}></a>`
    : "";
  return (
    `<!-- wp:kadence/column${commentAttrs(attrs)} -->\n` +
    `<${o.tag}${idAttr(o.anchor)} class="${classes}"><div class="kt-inside-inner-col">${inner.join("\n\n")}</div>${overlay}</${o.tag}>\n` +
    `<!-- /wp:kadence/column -->`
  );
}

/** Kadence Advanced Heading. tag: h1–h6, p, span or div. */
export function heading(uid: string, tag: string, className: string | undefined, attrs: Attrs, content: string) {
  const level = /^h([1-6])$/.exec(tag);
  const head: Attrs = level ? { ...(level[1] !== "2" ? { level: Number(level[1]) } : {}), uniqueID: uid } : { uniqueID: uid, htmlTag: tag };
  return (
    `<!-- wp:kadence/advancedheading${commentAttrs({ ...head, ...attrs, className })} -->\n` +
    `<${tag}${idAttr(attrs.anchor)} class="${cls(`kt-adv-heading${uid}`, className, "wp-block-kadence-advancedheading")}" data-kb-block="kb-adv-heading${uid}">${content}</${tag}>\n` +
    `<!-- /wp:kadence/advancedheading -->`
  );
}

/** Kadence Buttons: a layout-neutral wrapper (kit-btns, display: contents) around single buttons. */
export function buttons(uid: string, inner: string[], attrs: Attrs = {}) {
  return (
    `<!-- wp:kadence/advancedbtn${commentAttrs({ uniqueID: uid, ...attrs, className: "kit-btns" })} -->\n` +
    `<div class="wp-block-kadence-advancedbtn kb-buttons-wrap kb-btns${uid} kit-btns">${inner.join("\n")}</div>\n` +
    `<!-- /wp:kadence/advancedbtn -->`
  );
}

export function button(uid: string, attrs: Attrs) {
  return `<!-- wp:kadence/singlebtn${commentAttrs({ uniqueID: uid, ...attrs })} /-->`;
}

/** Core Image block. Its classes are on the <figure> (display: contents), the site CSS goes to the <img>. */
export function image(attrs: Attrs & { url: string; alt: string; className?: string; anchor?: string }) {
  const { url, alt, className, anchor, ...rest } = attrs;
  const c = cls("kit-img", className);
  return (
    `<!-- wp:image${commentAttrs({ ...rest, className: c, anchor })} -->\n` +
    `<figure${idAttr(anchor)} class="${cls("wp-block-image", c)}"><img src="${escAttr(url)}" alt="${escAttr(alt)}"/></figure>\n` +
    `<!-- /wp:image -->`
  );
}
