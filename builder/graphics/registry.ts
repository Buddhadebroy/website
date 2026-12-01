/**
 * Graphics → the theme's one Graphic block (same model as the VuloPilot child theme).
 *
 * A graphic is a UI mockup, drawing, form control, video … that is not edited as text. Its HTML is saved as
 * graphic/parts/<name>.php in the theme, and the page gets <!-- wp:<prefix>/graphic {"name":"<name>"} /-->.
 * In the editor you pick the graphic by name and change its colours and width in the sidebar.
 *
 * Names: data-graphic="name" on the element, else <page>-<n> (home-1, home-2 …). Graphics with the same HTML
 * share one part, so the header and pages reuse them.
 */
import { createHash } from "node:crypto";
import type { Element } from "domhandler";
import render from "dom-serializer";
import { commentAttrs } from "../kadence/blocks.ts";

export interface GraphicDef {
  name: string;
  title: string;
  html: string;
  pages: string[];
  uses: number;
}

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "graphic";

export class GraphicRegistry {
  readonly defs = new Map<string, GraphicDef>();
  private byHash = new Map<string, string>();
  private counters = new Map<string, number>();
  readonly isGraphic: (el: Element) => boolean;

  constructor(
    /** Block namespace: the site slug, e.g. "vuloform" → block "vuloform/graphic". */
    readonly namespace: string,
    isGraphic: (el: Element) => boolean,
    /** Theme URL used by the link rewriter; written as {{theme}} so the theme fills in its real URL. */
    readonly themeUrl = "",
  ) {
    this.isGraphic = isGraphic;
  }

  get blockName() {
    return `${this.namespace}/graphic`;
  }

  /** Block markup for one graphic. `where` is the page or fragment it was found in. */
  block(el: Element, where: string, extra: Record<string, unknown> = {}): string {
    let html = render(el, { decodeEntities: false } as never);
    if (this.themeUrl) html = html.split(this.themeUrl + "/").join("{{theme}}/");
    const hash = createHash("md5").update(html).digest("hex");
    let name = this.byHash.get(hash);
    if (!name) {
      const given = el.attribs["data-graphic"];
      if (given) {
        name = slug(given);
        if (this.defs.has(name)) name = `${name}-${hash.slice(0, 4)}`;
      } else {
        const n = (this.counters.get(where) ?? 0) + 1;
        this.counters.set(where, n);
        name = `${slug(where)}-${n}`;
      }
      const kind = (el.attribs.class ?? "").split(/\s+/).find((c) => c && !["rv", "r", "on"].includes(c)) ?? el.name;
      this.byHash.set(hash, name);
      this.defs.set(name, { name, title: `${name} (${kind})`, html, pages: [], uses: 0 });
    }
    const def = this.defs.get(name)!;
    def.uses++;
    if (!def.pages.includes(where)) def.pages.push(where);
    return `<!-- wp:${this.blockName}${commentAttrs({ name, ...extra })} /-->`;
  }
}
