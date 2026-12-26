/**
 * The site's <nav> → a WordPress menu (Appearance → Menus) and its mega menus.
 *
 * Every nav item becomes a menu item. An item with a panel (a class starting with "mega", or the element its button
 * opens: aria-controls, e.g. The Grey Parrots' .dd-panel) gets a mega menu: the
 * panel's content is converted to Kadence blocks and saved by the theme as a "Mega Menu" post (Appearance → Mega
 * Menus), which the menu item points to. The panel's links (those with a bold title) also become the item's sub
 * items, so the phone menu (Astra's) still lists them. A link shown only on phones (hidden on the desktop) that
 * repeats the header's button is left out: Astra shows that button in its phone menu instead (mobileButton).
 */
import type { ChildNode, Element } from "domhandler";
import { findAll, findOne, textContent } from "domutils";
import { decodeHTML } from "entities";
import { isElement } from "./mappers/classify.ts";
import type { Rewriter } from "./rewrite.ts";

export interface MenuLink {
  title: string;
  url: string;
  /** "_blank": opens in a new tab, like the site's link. */
  target?: string;
}

export interface MenuItem extends MenuLink {
  /** CSS classes of the site's nav item (Appearance → Menus → CSS Classes). */
  classes?: string;
  /** Key of its mega menu (data/header/mega/<key>.html). */
  mega?: string;
  children?: MenuLink[];
}

export interface MegaMenu {
  title: string;
  /** Classes of the site's panel element, printed around the mega menu's blocks. */
  className: string;
  /** Kadence block code. */
  code: string;
}

export interface Navigation {
  menu: MenuItem[];
  megas: Record<string, MegaMenu>;
  /** Classes of the site's menu links, added to the WordPress menu links so the site CSS styles them. */
  linkClass: string;
  /** The site's first menu link (its computed style becomes the Astra menu settings). */
  firstLink?: Element;
  /** firstLink is the active (current page) link: replaced by the first link that is not. */
  firstLinkActive?: boolean;
  /** A phone-only link to the header button's address was left out: the button goes into Astra's phone menu. */
  mobileButton?: boolean;
  /** The site's panels (the mega menus' source elements). */
  panels: Element[];
}

export interface NavigationOptions {
  /** Shown on the desktop (computed style): false for an item only the phone menu shows. */
  desktop?: (el: Element) => boolean;
  /** Address of the header's own button (outside the nav), as rewritten. */
  buttonUrl?: string;
  /** Class of the site's dropdown panels when it does not start with "mega" (theme.navPanel in site.config.ts). */
  panelClass?: string;
}

const classList = (el: Element) => (el.attribs.class ?? "").split(/\s+/).filter((c) => c && !/^\{ON_/.test(c));
const hasClass = (el: Element, re: RegExp) => classList(el).some((c) => re.test(c));
const label = (el: ChildNode) => textContent(el).replace(/\s+/g, " ").trim();
const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "menu";

/** The items of a <nav>: its element children, or the <li>s of its list. Decorations (aria-hidden) are skipped. */
function items(nav: Element): Element[] {
  const list = findOne((e) => e.name === "ul" || e.name === "ol", nav.children, false);
  const visible = (el: Element) => el.children.filter(isElement).filter((e) => e.attribs["aria-hidden"] !== "true");
  const isLink = (e: Element) => e.name === "a" || e.name === "button";
  // No list and hardly any links in the nav itself (VuloPilot: the logo, then <div class="vp-nav-links"> with the links
  // and buttons): the nav's items are the links of the first wrapper that holds several.
  // Not when the nav holds a "mega…" panel (MultiVendorX: <div class="item"> around each link): its wrappers with
  // several links are the panels' own lists, so the panel's links would become the menu.
  if (!list && visible(nav).filter(isLink).length < 2 && !findOne((e) => hasClass(e, /^mega/), nav.children, true)) {
    const wrap = findOne((e) => e.name !== "svg" && e.name !== "button" && e.name !== "a" && visible(e).filter(isLink).length >= 3, nav.children, true);
    if (wrap) return visible(wrap);
  }
  return visible(list ?? nav);
}

function href(el: Element, rw: Rewriter) {
  const h = el.attribs.href;
  return h && h !== "#" ? rw.url(decodeHTML(h)) : "#";
}

/**
 * The panel's links: the item's sub items (one per URL), for phones. A link with a bold title gives that title; a
 * short text-only link (an icon + "Documentation") gives its text.
 */
function panelLinks(panel: Element, rw: Rewriter): MenuLink[] {
  const out: MenuLink[] = [];
  const seen = new Set<string>();
  for (const a of findAll((e) => e.name === "a", panel.children)) {
    // A title and a description in two elements side by side (VuloMail: <span>All features</span><span>Everything …</span>).
    const pair = findOne((e) => e.name !== "svg" && e.children.filter((c) => isElement(c) && c.name !== "svg" && label(c)).length >= 2, a.children, true);
    const titled = pair ? pair.children.find((c) => isElement(c) && c.name !== "svg" && label(c)) : undefined;
    const b = findOne((e) => e.name === "b" || e.name === "strong", a.children, true) ?? titled;
    const text = label(a);
    if (!b && (!text || text.length > 40 || findOne((e) => ["div", "p", "img"].includes(e.name), a.children, true))) continue;
    const title = b ? label(b) : text;
    const url = href(a, rw);
    const key = url === "#" ? `#${title}` : url;
    if (!title || seen.has(key)) continue;
    seen.add(key);
    out.push({ title, url, ...(a.attribs.target === "_blank" ? { target: "_blank" } : {}) });
  }
  return out;
}

/** The item's panel: a "mega…" element, or the element its button or link opens (aria-controls). */
function panelOf(item: Element, panelClass?: string): Element | null {
  const mega = findOne((e) => hasClass(e, /^mega/) || (!!panelClass && classList(e).includes(panelClass)), item.children, true);
  if (mega) return mega;
  const opener = item.name === "a" ? null : findOne((e) => (e.name === "button" || e.name === "a") && !!e.attribs["aria-controls"], item.children, true);
  const id = opener?.attribs["aria-controls"];
  if (id) return findOne((e) => e.attribs.id === id, item.children, true);
  // A button that opens a panel kept elsewhere in the header: data-vp-open="x" ↔ data-vp-pop="x" (VuloPilot).
  const key = item.attribs["data-vp-open"];
  if (key) {
    let top: Element = item;
    while (top.parent && (top.parent as Element).type === "tag") top = top.parent as Element;
    return findOne((e) => e.attribs["data-vp-pop"] === key, top.children, true);
  }
  return null;
}

export function navigation(nav: Element, rw: Rewriter, convert: (scope: string, nodes: ChildNode[]) => string, opts: NavigationOptions = {}): Navigation {
  const out: Navigation = { menu: [], megas: {}, linkClass: "", panels: [] };
  for (const item of items(nav)) {
    // A phone-only copy of the header button (The Grey Parrots' "a.btn.mob").
    if (item.name === "a" && opts.desktop && !opts.desktop(item) && opts.buttonUrl && href(item, rw) === opts.buttonUrl) {
      out.mobileButton = true;
      continue;
    }
    const panel = panelOf(item, opts.panelClass);
    const inPanel = (e: Element) => !!panel && isInside(e, panel);
    const link = item.name === "a" || item.name === "button" ? item : findOne((e) => (e.name === "a" || e.name === "button") && !inPanel(e), item.children, true);
    if (!link) continue;
    // The link whose look becomes the menu's normal look: the first one that is not the current page's (Notifima's
    // home page marks "Home" active with class "on"); the active one only when every link is active.
    const active = classList(link).some((c) => /^(on|active|current|is-active)$/.test(c)) || link.attribs["aria-current"] != null;
    if (!out.firstLink || (!active && out.firstLinkActive)) {
      out.firstLink = link;
      out.firstLinkActive = active;
      out.linkClass = classList(link).join(" ");
    }
    const title = label(link);
    const entry: MenuItem = { title, url: href(link, rw) };
    if (item !== link && classList(item).length) entry.classes = classList(item).join(" ");
    if (panel) {
      // data-mega on the menu item: the mega menu's key stays when its menu text changes (the theme finds a live site's
      // mega menu by this key).
      let key = item.attribs["data-mega"] || slug(title);
      while (out.megas[key]) key += "-2";
      out.megas[key] = { title, className: classList(panel).join(" ") || "mega", code: convert(`mega:${key}`, panel.children) };
      out.panels.push(panel);
      entry.mega = key;
      const children = panelLinks(panel, rw);
      if (children.length) entry.children = children;
    }
    out.menu.push(entry);
  }
  return out;
}

function isInside(el: Element, root: Element) {
  for (let p: Element | null = el; p; p = p.parent as Element | null) if (p === root) return true;
  return false;
}
