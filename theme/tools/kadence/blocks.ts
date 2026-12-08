/**
 * Block markup writers. The saved HTML is exactly what Kadence Blocks (and core) save for these attributes, so
 * the editor opens the pages without "This block contains unexpected content" warnings.
 *
 * Kadence prints the blocks on the front end and in the editor, so both look the same. The theme only adds the
 * element's other attributes back (kitAttrs: data-*, aria-* …) and marks the page (kitPage on the first block).
 */

export type Attrs = Record<string, unknown>;

/** Same escaping WordPress uses for block comment attributes. */
export function commentAttrs(attrs: Attrs, keepEmpty: string[] = []): string {
  const clean = Object.fromEntries(
    Object.entries(attrs).filter(
      ([k, v]) => v !== undefined && (v !== "" || keepEmpty.includes(k)) && !(typeof v === "object" && v && !Object.keys(v).length),
    ),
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
  // kbVersion 2 and an empty borderWidth: otherwise Kadence migrates every Section when the editor opens (slow on
  // big pages), and its borderWidth default [0,0,0,0] wipes the widths in borderStyle.
  const attrs: Attrs = { uniqueID: uid, htmlTag: o.tag !== "div" ? o.tag : undefined, kbVersion: 2, borderWidth: ["", "", "", ""], ...o.attrs, className: o.className, anchor: o.anchor };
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

/**
 * Kadence Image block, as the Kadence editor saves it (url and alt live in the HTML). Its classes are on the
 * <figure> (display: contents, bridge.css); the site CSS goes to the <img>.
 */
export function kadenceImage(uid: string, o: { url: string; alt: string; width?: number; height?: number; className?: string; anchor?: string; attrs?: Attrs }) {
  const c = cls("kit-img", o.className);
  const sized = o.width !== undefined || o.height !== undefined;
  const attrs: Attrs = { width: o.width, height: o.height, uniqueID: uid, anchor: o.anchor, ...o.attrs, className: c };
  const wh = `${o.width !== undefined ? ` width="${o.width}"` : ""}${o.height !== undefined ? ` height="${o.height}"` : ""}`;
  return (
    `<!-- wp:kadence/image${commentAttrs(attrs)} -->\n` +
    `<figure class="${cls("wp-block-kadence-image", `kb-image${uid}`, sized && "is-resized", c)}"${idAttr(o.anchor)}><img src="${escAttr(o.url)}" alt="${escAttr(o.alt)}" class="kb-img"${wh}/></figure>\n` +
    `<!-- /wp:kadence/image -->`
  );
}

/** WordPress Social Icons: one social link per network (core/social-link prints the network's icon). */
export function socialLinks(o: { className?: string; color?: string; background?: string; links: { url: string; service: string; label?: string }[] }) {
  const attrs: Attrs = { iconColor: o.color ? "" : undefined, iconColorValue: o.color, iconBackgroundColorValue: o.background, size: "has-normal-icon-size", className: o.className };
  const classes = cls("wp-block-social-links", "has-normal-icon-size", o.color && "has-icon-color", o.background && "has-icon-background-color", o.className);
  const inner = o.links.map((l) => `<!-- wp:social-link${commentAttrs({ url: l.url, service: l.service, label: l.label })} /-->`);
  return `<!-- wp:social-links${commentAttrs(attrs, o.color ? ["iconColor"] : [])} -->\n<ul class="${classes}">${inner.join("\n\n")}</ul>\n<!-- /wp:social-links -->`;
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

export interface RowOptions {
  tag: string;
  className?: string;
  anchor?: string;
  attrs: Attrs;
}

/**
 * Kadence Row Layout, one column, full width (the site CSS sets the content width). Kadence renders its HTML on
 * the server, so only the comment is saved:
 *   <tag class="kb-row-layout-wrap … {className}"><div class="kt-row-column-wrap">columns</div></tag>
 */
export function row(uid: string, o: RowOptions, columns: string[]) {
  const attrs: Attrs = {
    uniqueID: uid,
    columns: 1,
    colLayout: "equal",
    align: "full",
    maxWidth: 100,
    maxWidthUnit: "%",
    htmlTag: o.tag !== "div" ? o.tag : undefined,
    kbVersion: 2,
    ...o.attrs,
    className: cls("kit-row", o.className),
    anchor: o.anchor,
  };
  return `<!-- wp:kadence/rowlayout${commentAttrs(attrs)} -->\n${columns.join("\n\n")}\n<!-- /wp:kadence/rowlayout -->`;
}

/** Kadence Icon List. icon "" = no icon (the site CSS draws its own bullets); else the items' default icon. */
export function iconList(uid: string, className: string | undefined, attrs: Attrs, items: string[]) {
  const c = cls("kit-list", className);
  const a = attrs as Record<string, unknown>;
  const cols = [
    `kt-svg-icon-list-columns-${a.columns ?? 1}`,
    "alignnone",
    a.iconAlign && a.iconAlign !== "middle" ? `kt-list-icon-align${a.iconAlign}` : "",
    a.tabletColumns ? `kt-tablet-svg-icon-list-columns-${a.tabletColumns}` : "",
    a.mobileColumns ? `kt-mobile-svg-icon-list-columns-${a.mobileColumns}` : "",
  ].filter(Boolean).join(" ");
  return (
    `<!-- wp:kadence/iconlist${commentAttrs({ uniqueID: uid, icon: "", ...attrs, className: c }, ["icon"])} -->\n` +
    `<div class="wp-block-kadence-iconlist kt-svg-icon-list-items kt-svg-icon-list-items${uid} ${cols} ${c}"><ul class="kt-svg-icon-list">${items.join("\n\n")}</ul></div>\n` +
    `<!-- /wp:kadence/iconlist -->`
  );
}

/** One Icon List item. attrs.icon: its own icon (else the list's); attrs.style "stacked": an icon in a box. */
export function listItem(uid: string, content: string, attrs: Attrs = {}) {
  const a = attrs as Record<string, unknown>;
  const icon = (a.icon as string) || "USE_PARENT_DEFAULT_ICON";
  const stroke = a.icon && a.width ? String(a.width) : "USE_PARENT_DEFAULT_WIDTH";
  const classes = ["wp-block-kadence-listitem", "kt-svg-icon-list-item-wrap", `kt-svg-icon-list-item-${uid}`, a.style ? `kt-svg-icon-list-style-${a.style}` : "", a.className as string].filter(Boolean).join(" ");
  return (
    `<!-- wp:kadence/listitem${commentAttrs({ uniqueID: uid, ...attrs })} -->\n` +
    `<li class="${classes}"><span data-name="${icon}" data-stroke="${stroke}" data-class="kt-svg-icon-list-single" class="kadence-dynamic-icon"></span><span class="kt-svg-icon-list-text">${content}</span></li>\n` +
    `<!-- /wp:kadence/listitem -->`
  );
}
