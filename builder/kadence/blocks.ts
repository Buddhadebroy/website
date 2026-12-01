/**
 * Block markup writers. The saved HTML matches what Kadence Blocks saves, so the editor
 * opens the pages without "This block contains unexpected content" warnings.
 *
 * Every block also carries:
 *   kitTag   the original HTML tag ("none" = no wrapper)
 *   kitAttrs the original attributes (except class)
 *   kitPage  on the first row of a page: the page key (theme loads that page's CSS/JS)
 * The theme (inc/kadence.php) uses them to print the original HTML on the front end.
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

const cls = (...parts: (string | undefined)[]) => parts.filter(Boolean).join(" ");



export function row(attrs: Attrs, inner: string[]) {
  return `<!-- wp:kadence/rowlayout${commentAttrs({ ...attrs, columns: 1, colLayout: "equal", align: "full", kbVersion: 2 })} -->\n${inner.join("\n\n")}\n<!-- /wp:kadence/rowlayout -->`;
}

export function column(uid: string, className: string | undefined, attrs: Attrs, inner: string[]) {
  return (
    `<!-- wp:kadence/column${commentAttrs({ uniqueID: uid, className, ...attrs })} -->\n` +
    `<div class="${cls("wp-block-kadence-column", `kadence-column${uid}`, className)}"><div class="kt-inside-inner-col">${inner.join("\n\n")}</div></div>\n` +
    `<!-- /wp:kadence/column -->`
  );
}

/** Kadence Advanced Heading. tag: h1–h6, p, span or div. */
export function heading(uid: string, tag: string, className: string | undefined, attrs: Attrs, content: string) {
  const level = /^h([1-6])$/.exec(tag);
  const head: Attrs = level
    ? { ...(level[1] !== "2" ? { level: Number(level[1]) } : {}), uniqueID: uid }
    : { uniqueID: uid, htmlTag: tag };
  return (
    `<!-- wp:kadence/advancedheading${commentAttrs({ ...head, className, ...attrs })} -->\n` +
    `<${tag} class="${cls(`kt-adv-heading${uid}`, className, "wp-block-kadence-advancedheading")}" data-kb-block="kb-adv-heading${uid}">${content}</${tag}>\n` +
    `<!-- /wp:kadence/advancedheading -->`
  );
}

export function buttons(uid: string, inner: string[], tight = false) {
  return (
    `<!-- wp:kadence/advancedbtn${commentAttrs({ uniqueID: uid, kitTag: "none", kitTight: tight || undefined })} -->\n` +
    `<div class="wp-block-kadence-advancedbtn kb-buttons-wrap kb-btns${uid}">${inner.join("\n")}</div>\n` +
    `<!-- /wp:kadence/advancedbtn -->`
  );
}

export function button(uid: string, attrs: Attrs) {
  return `<!-- wp:kadence/singlebtn${commentAttrs({ uniqueID: uid, ...attrs })} /-->`;
}

const escAttr = (v: string) => v.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Core Image block (src and alt are read from the <img>; the theme prints the original tag). */
export function image(attrs: Attrs & { url: string; alt: string; className?: string }) {
  const { url, alt, className, ...rest } = attrs;
  return (
    `<!-- wp:image${commentAttrs({ ...rest, className })} -->\n` +
    `<figure class="${cls("wp-block-image", className)}"><img src="${escAttr(url)}" alt="${escAttr(alt)}"/></figure>\n` +
    `<!-- /wp:image -->`
  );
}
