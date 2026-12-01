/**
 * Graphics → Gutenberg blocks.
 *
 * Each graphic (an element matched by site.config.ts "graphics", or with data-graphic="name") becomes a dynamic
 * block "<prefix>/g-<name>". Its HTML is kept as a template in the theme (blocks/<name>/template.html) with every
 * text replaced by {{t1}}, {{t2}} … and every hex colour by {{c1}}, {{c2}} …. Those are the block's attributes,
 * edited in the block sidebar. Graphics with the same HTML structure share one block type, even when their
 * texts differ (for example the five blog card arts).
 */
import { createHash } from "node:crypto";
import { cloneNode, type ChildNode, type Element } from "domhandler";
import render from "dom-serializer";
import { decodeHTML } from "entities";
import { commentAttrs } from "../kadence/blocks.ts";

export interface GraphicField {
  key: string;
  type: "text" | "color";
  label: string;
  default: string;
}

export interface GraphicDef {
  /** Block name without namespace: "hw-vis-3f2a". */
  name: string;
  title: string;
  template: string;
  fields: GraphicField[];
  pages: string[];
  uses: number;
}

const COLOR_ATTRS = ["style", "fill", "stroke", "stop-color", "color", "flood-color", "lighting-color"];
const HEX = /#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})\b/g;
const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "graphic";
const short = (s: string) => (s.length > 48 ? s.slice(0, 47) + "…" : s);

/** Template + values of one graphic. */
function templateOf(el: Element) {
  const copy = cloneNode(el, true) as Element;
  const values: { key: string; type: "text" | "color"; value: string }[] = [];
  let t = 0;
  let c = 0;
  const walk = (node: ChildNode) => {
    if (node.type === "text") {
      const m = /^(\s*)([\s\S]*?)(\s*)$/.exec(node.data)!;
      if (m[2]) {
        const key = `t${++t}`;
        values.push({ key, type: "text", value: decodeHTML(m[2]) });
        node.data = `${m[1]}{{${key}}}${m[3]}`;
      }
      return;
    }
    if (node.type !== "tag") return; // keep <script> and <style> as they are
    for (const a of COLOR_ATTRS) {
      const v = node.attribs[a];
      if (v) {
        node.attribs[a] = v.replace(HEX, (hex) => {
          const key = `c${++c}`;
          values.push({ key, type: "color", value: hex });
          return `{{${key}}}`;
        });
      }
    }
    node.children.forEach(walk);
  };
  walk(copy);
  return { template: render(copy, { decodeEntities: false } as never), values };
}

export class GraphicRegistry {
  readonly defs = new Map<string, GraphicDef>();
  private byHash = new Map<string, string>();
  readonly isGraphic: (el: Element) => boolean;

  constructor(
    readonly prefix: string,
    isGraphic: (el: Element) => boolean,
    /** Theme URL used by the link rewriter; written as {{theme}} so the theme fills in its real URL. */
    readonly themeUrl = "",
  ) {
    this.isGraphic = isGraphic;
  }

  blockName(def: GraphicDef) {
    return `${this.prefix}/g-${def.name}`;
  }

  /** Block markup for one graphic. `page` is where it was found (for the block title). */
  block(el: Element, page: string, extra: Record<string, unknown> = {}): string {
    const made = templateOf(el);
    const template = this.themeUrl ? made.template.split(this.themeUrl + "/").join("{{theme}}/") : made.template;
    const values = made.values;
    const hash = createHash("md5").update(template).digest("hex").slice(0, 4);
    let name = this.byHash.get(hash + template.length);
    if (!name) {
      const given = el.attribs["data-graphic"];
      const first = (el.attribs.class ?? "").split(/\s+/).find((c) => c && c !== "rv") ?? el.name;
      name = given ? slug(given) : `${slug(first)}-${hash}`;
      if (this.defs.has(name)) name = `${name}-${hash}`;
      this.byHash.set(hash + template.length, name);
      this.defs.set(name, {
        name,
        title: given
          ? given.replace(/[-_]+/g, " ").replace(/\b\w/g, (m) => m.toUpperCase())
          : `${first} · ${short(values.find((v) => v.type === "text")?.value ?? hash).slice(0, 32)} (${hash})`,
        template,
        fields: values.map((v, i) => ({
          key: v.key,
          type: v.type,
          label: v.type === "text" ? short(v.value) : `Colour ${values.slice(0, i + 1).filter((x) => x.type === "color").length}`,
          default: v.value,
        })),
        pages: [],
        uses: 0,
      });
    }
    const def = this.defs.get(name)!;
    def.uses++;
    if (!def.pages.includes(page)) def.pages.push(page);
    // Only values that differ from the block's defaults go in the block comment.
    const attrs: Record<string, unknown> = {};
    values.forEach((v, i) => {
      if (v.value !== def.fields[i].default) attrs[v.key] = v.value;
    });
    return `<!-- wp:${this.blockName(def)}${commentAttrs({ ...attrs, ...extra })} /-->`;
  }
}
