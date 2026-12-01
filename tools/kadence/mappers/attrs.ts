/**
 * What every block keeps from its HTML element:
 *   className   the element's classes, plus kit-<tag> when Kadence prints another tag (li → div …) and
 *               kit-s-<hash> for an inline style="…" (its CSS goes to the theme's kit CSS file)
 *   anchor      the id
 *   kitAttrs    other attributes (data-*, aria-*, role …): the theme adds them to the printed HTML
 * and the element's computed styles and dynamic properties, for its Kadence settings.
 */
import { createHash } from "node:crypto";
import type { Element } from "domhandler";
import { decodeHTML } from "entities";
import type { BlockType, Entry } from "../css.ts";
import { dynamicProps } from "../css.ts";
import type { Computed } from "../capture.ts";
import type { ConvertContext } from "./context.ts";

export interface BlockInfo {
  className?: string;
  anchor?: string;
  kitAttrs?: Record<string, string>;
  computed?: Computed;
  dynamic: Set<string>;
}

/** Attributes that never go to kitAttrs. */
const OWN = new Set(["class", "style", "id", "data-kid"]);

export function blockInfo(el: Element, ctx: ConvertContext, type: BlockType, printedTag: string, drop: string[] = []): BlockInfo {
  const classes = (el.attribs.class ? decodeHTML(el.attribs.class) : "").split(/\s+/).filter(Boolean);
  if (printedTag !== el.name) classes.push(`kit-${el.name}`);
  const style = el.attribs.style ? decodeHTML(el.attribs.style).trim() : "";
  if (style) {
    const cls = `kit-s-${createHash("md5").update(style).digest("hex").slice(0, 8)}`;
    classes.push(cls);
    ctx.inlineCss.set(cls, style);
  }
  const kitAttrs: Record<string, string> = {};
  for (const [k, v] of Object.entries(el.attribs)) if (!OWN.has(k) && !drop.includes(k)) kitAttrs[k] = decodeHTML(v);
  const anchor = el.attribs.id ? decodeHTML(el.attribs.id) : undefined;
  const entry: Entry = { type, tag: el.name, classes, id: anchor, attrs: Object.keys(el.attribs).filter((k) => k !== "data-kid") };
  ctx.entries.push(entry);
  return {
    className: classes.join(" ") || undefined,
    anchor,
    kitAttrs: Object.keys(kitAttrs).length ? kitAttrs : undefined,
    computed: el.attribs["data-kid"] ? ctx.computed.get(el.attribs["data-kid"]) : undefined,
    dynamic: dynamicProps(ctx.dynamic, entry),
  };
}
