/**
 * <table> of text cells → the core Table block. Its classes sit on the <figure> in the editor; on the site the theme
 * moves them (and the row classes, kitRows) to the <table>, so the site CSS matches (inc/kit.php).
 */
import type { Element } from "domhandler";
import { commentAttrs } from "../blocks.ts";
import { blockInfo } from "./attrs.ts";
import { inlineOnly, isElement, richText } from "./classify.ts";
import { takePage, type ConvertContext } from "./context.ts";

const PARTS = ["thead", "tbody", "tfoot"];
const kids = (el: Element) => el.children.filter(isElement);

export function isTable(el: Element) {
  if (el.name !== "table" || !kids(el).length) return false;
  return kids(el).every((p) => PARTS.includes(p.name) && kids(p).every((r) => r.name === "tr" && kids(r).every((c) => ["td", "th"].includes(c.name) && inlineOnly(c) && Object.keys(c.attribs).every((a) => ["data-kid", "colspan", "rowspan", "scope"].includes(a)))));
}

export function tableBlock(el: Element, ctx: ConvertContext): string {
  ctx.stats.blocks++;
  const info = blockInfo(el, ctx, "graphic", "table");
  const rows: Record<string, string> = {};
  let n = 0;
  const body = kids(el).map((p) => {
    const trs = kids(p).map((r) => {
      ctx.entries.push({ type: "graphic", tag: "tr", classes: (r.attribs.class ?? "").split(/\s+/).filter(Boolean) });
      if (r.attribs.class) rows[String(n)] = r.attribs.class;
      n++;
      return `<tr>${kids(r).map((c) => {
        ctx.entries.push({ type: "graphic", tag: c.name, classes: [] });
        const a = ["scope", "colspan", "rowspan"].filter((k) => c.attribs[k] && !(k === "scope" && c.name === "td")).map((k) => ` ${k}="${c.attribs[k]}"`).join("");
        return `<${c.name}${a}>${richText(c, ctx.svgs)}</${c.name}>`;
      }).join("")}</tr>`;
    });
    ctx.entries.push({ type: "graphic", tag: p.name, classes: [] });
    return `<${p.name}>${trs.join("")}</${p.name}>`;
  });
  const cls = ["kit-tbl", info.className].filter(Boolean).join(" ");
  const attrs = { hasFixedLayout: false, className: cls, kitRows: rows, ...takePage(ctx) };
  return `<!-- wp:table${commentAttrs(attrs)} -->\n<figure class="wp-block-table ${cls}"><table>${body.join("")}</table></figure>\n<!-- /wp:table -->`;
}
