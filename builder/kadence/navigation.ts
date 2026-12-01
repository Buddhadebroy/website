/**
 * The site's <nav> → Kadence Navigation links (kadence/navigation-link). A nav item with a panel whose class
 * starts with "mega" becomes a mega menu: the panel's content is converted to Kadence blocks inside the link.
 *
 * The theme puts these links in a Kadence Navigation (post type kadence_navigation) when it creates the header.
 */
import type { ChildNode, Element } from "domhandler";
import { findOne, textContent } from "domutils";
import { decodeHTML } from "entities";
import { commentAttrs } from "./blocks.ts";
import { isElement } from "./mappers/classify.ts";
import type { Rewriter } from "./rewrite.ts";
import type { ConvertContext } from "./mappers/context.ts";
import type { Computed } from "./capture.ts";

export interface MenuItem {
  title: string;
  url: string;
  mega?: boolean;
}

const hasClass = (el: Element, re: RegExp) => (el.attribs.class ?? "").split(/\s+/).some((c) => re.test(c));
const label = (el: Element) => textContent(el).replace(/\s+/g, " ").trim();

interface Helpers {
  convert: (scope: string, nodes: ChildNode[]) => string;
  computed: Map<string, Computed>;
  ctx: (scope: string) => ConvertContext;
}

/** The items of a <nav>: its element children, or the <li>s of its list. */
function items(nav: Element): Element[] {
  const list = findOne((e) => e.name === "ul" || e.name === "ol", nav.children, false);
  return (list ?? nav).children.filter(isElement);
}

export function navigation(nav: Element, rw: Rewriter, h: Helpers): { menu: MenuItem[]; code: string } {
  const menu: MenuItem[] = [];
  const ids = h.ctx("nav").nextId;
  const code: string[] = [];
  for (const item of items(nav)) {
    const mega = findOne((e) => hasClass(e, /^mega/), item.children, true);
    const link = item.name === "a" ? item : findOne((e) => (e.name === "a" || e.name === "button") && !(mega && isInside(e, mega)), item.children, true);
    if (!link) continue;
    const title = label(link);
    const href = link.attribs.href && link.attribs.href !== "#" ? rw.url(decodeHTML(link.attribs.href)) : "#";
    const classes = [...new Set([...(item.attribs.class ?? "").split(/\s+/), ...(link.attribs.class ?? "").split(/\s+/)])]
      .filter((c) => c && !/^\{ON_/.test(c))
      .join(" ");
    const attrs = { uniqueID: ids(), label: title, url: href, kind: "custom", isTopLevelLink: true, className: classes || undefined };
    menu.push({ title, url: href, mega: !!mega || undefined });
    if (mega) {
      const inner = h.convert(`mega:${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`, [mega]);
      code.push(`<!-- wp:kadence/navigation-link${commentAttrs({ ...attrs, isMegaMenu: true, megaMenuWidth: "container" })} -->\n${inner}<!-- /wp:kadence/navigation-link -->`);
    } else {
      code.push(`<!-- wp:kadence/navigation-link${commentAttrs(attrs)} /-->`);
    }
  }
  return { menu, code: code.join("\n\n") + "\n" };
}

function isInside(el: Element, root: Element) {
  for (let p: Element | null = el; p; p = p.parent as Element | null) if (p === root) return true;
  return false;
}
