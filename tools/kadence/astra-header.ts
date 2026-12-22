/**
 * The site's header → Astra's own header (Appearance → Customize → Header Builder).
 *
 * The theme writes these values into Astra's Customizer settings ("astra-settings") once, so everything stays
 * editable there:
 *   top bar             Above Header row, HTML 1 (the top bar's own HTML)
 *   logo                Site Identity → logo (the image is added to the Media Library), width from the site
 *   menu                Primary Menu (menu-1): link colour, font size and weight, spacing from the site
 *   buttons and icons   HTML 2 (the site's action links) and Button 1 (the last button: its colours, radius, padding)
 *   heights, colours    of the Primary and Above Header rows, from the site
 *
 * What Astra has no setting for (the bar's radius, shadow, blur, sticky position, the mega menu panels …) stays in
 * the site CSS: headerCss() copies the site's rules for the header elements onto Astra's header markup
 * (assets/kit/header-site.css, no layer, under #page so it wins over Astra's header CSS). Properties Astra has a
 * Customizer setting for are left out of that copy, so the setting keeps working.
 */
import render from "dom-serializer";
import type { ChildNode, Element } from "domhandler";
import { findAll, findOne, textContent } from "domutils";
import { decodeHTML } from "entities";
import postcss, { type AtRule, type Rule } from "postcss";
import selectorParser from "postcss-selector-parser";
import type { Computed } from "./capture.ts";
import { isElement } from "./mappers/classify.ts";
import type { Navigation } from "./navigation.ts";
import type { Rewriter } from "./rewrite.ts";
import { color } from "./style-map.ts";

export interface AstraHeader {
  /** Keys of the "astra-settings" option. */
  settings: Record<string, unknown>;
  /** The logo image (theme path) for Site Identity → Logo. */
  logo?: { src: string; alt: string };
  /** The site's CSS for its header elements, moved onto Astra's markup. */
  css: string;
}

/** A site element and the Astra selector it becomes in the copied CSS. */
interface Target {
  /** The element's own classes (not used outside the header). */
  own: string[];
  /** Every class of the element (removed from a mapped compound). */
  all: string[];
  to: string;
  /** Properties left out when the rule styles this element (Astra has a setting for them). */
  drop?: RegExp;
  /** Properties that go to an element inside it instead: [properties, selector inside]. */
  move?: [RegExp, string];
}

const classList = (el?: Element | null) => (el?.attribs.class ?? "").split(/\s+/).filter(Boolean);
const label = (el: ChildNode) => textContent(el).replace(/\s+/g, " ").trim();
const num = (v?: string) => (v && /^-?[\d.]+px$/.test(v) ? Math.round(parseFloat(v)) : undefined);
const resp = (desktop: unknown, tablet: unknown = "", mobile: unknown = "") => ({ desktop, tablet, mobile });

/** The same value for each device, "" where the site has none. */
function perDevice(c: Computed | undefined, read: (v: Computed["desktop"]) => unknown) {
  const v = (d: keyof Computed) => (c ? (read(c[d]) ?? "") : "");
  const desktop = v("desktop");
  const tablet = v("tablet");
  const mobile = v("mobile");
  return resp(desktop, tablet === desktop ? "" : tablet, mobile === tablet || mobile === desktop ? "" : mobile);
}

function background(colorValue: string) {
  const one = (c: string) => ({
    "background-color": c,
    "background-image": "",
    "background-repeat": "repeat",
    "background-position": "center center",
    "background-size": "auto",
    "background-attachment": "scroll",
    "background-type": c ? "color" : "",
  });
  return { desktop: one(colorValue), tablet: one(""), mobile: one("") };
}

function spacing(v: Computed["desktop"] | undefined) {
  const s = (k: string) => (v ? String(num((v as Record<string, string>)[k]) ?? "") : "");
  return { top: s("paddingTop"), right: s("paddingRight"), bottom: s("paddingBottom"), left: s("paddingLeft") };
}

function responsiveSpacing(c: Computed | undefined) {
  const empty = { top: "", right: "", bottom: "", left: "" };
  return { desktop: c ? spacing(c.desktop) : empty, tablet: empty, mobile: empty, "desktop-unit": "px", "tablet-unit": "px", "mobile-unit": "px" };
}

/**
 * Astra's header button padding. Astra's button has no height setting and a 1em line height, so a site button
 * sized by height (height:42px; padding:0 20px) gets its top/bottom padding from that height instead:
 * (height − borders − font size) / 2. Otherwise Astra's button shrinks to the text.
 */
function buttonSpacing(c: Computed | undefined) {
  const out = responsiveSpacing(c);
  const d = c?.desktop as Record<string, string> | undefined;
  const h = num(d?.boxHeight);
  const fs = num(d?.fontSize);
  if (d && h && fs && !num(d.paddingTop) && !num(d.paddingBottom)) {
    const pad = String(Math.max(0, Math.round((h - 2 * (num(d.borderTopWidth) ?? 0) - fs) / 2)));
    out.desktop = { ...out.desktop, top: pad, bottom: pad };
  }
  return out;
}

function radius(c: Computed | undefined) {
  // A pill's radius is computed as a huge number (9999px → "3.35544e+07px"): 9999.
  const r = (k: string) => {
    const v = c ? (c.desktop as Record<string, string>)[k] : undefined;
    const n = v && /^[\d.]+(e\+?\d+)?px$/.test(v) ? Math.round(parseFloat(v)) : undefined;
    return n === undefined ? "" : String(Math.min(n, 9999));
  };
  const empty = { top: "", right: "", bottom: "", left: "" };
  return {
    desktop: { top: r("borderTopLeftRadius"), right: r("borderTopRightRadius"), bottom: r("borderBottomRightRadius"), left: r("borderBottomLeftRadius") },
    tablet: empty,
    mobile: empty,
    "desktop-unit": "px",
    "tablet-unit": "px",
    "mobile-unit": "px",
  };
}

/** An element's height without its top and bottom border (Astra adds the border to its height settings). */
function inner(v: Computed["desktop"]) {
  const h = num((v as Record<string, string>).boxHeight);
  return h === undefined ? undefined : h - (num(v.borderTopWidth) ?? 0) - (num(v.borderBottomWidth) ?? 0);
}

const fontSize = (c: Computed | undefined) => ({ ...perDevice(c, (v) => num(v.fontSize)), "desktop-unit": "px", "tablet-unit": "px", "mobile-unit": "px" });

/**
 * HTML for an Astra HTML element: one line (Astra runs wpautop on it), WordPress links, icons as the theme's
 * [<prefix>_icon name] shortcode (Astra's HTML filter removes inline SVG).
 */
function astraHtml(nodes: ChildNode[], rw: Rewriter, prefix: string) {
  return nodes
    .map((n) => render(n, { decodeEntities: false } as never))
    .join("")
    .replace(/\sdata-kid="[^"]*"/g, "")
    .replace(/<svg\b[^>]*\bclass="i\b[^"]*"[^>]*>\s*<use\s+(?:xlink:)?href="#([\w-]+)"\s*\/?>(?:\s*<\/use>)?\s*<\/svg>/g, `[${prefix}_icon $1]`)
    .replace(/\s(href|src)="([^"]*)"/g, (_, a, v) => ` ${a}="${rw.url(decodeHTML(v))}"`)
    .replace(/\s*\n\s*/g, "")
    .replace(/\s{2,}/g, " ")
    .trim();
}

/** Rules of the site CSS that style `classes` on :hover: their background and text colour. */
function hoverColors(sources: string[], classes: string[]) {
  const out: { bg?: string; color?: string } = {};
  for (const css of sources) {
    let root;
    try {
      root = postcss.parse(css);
    } catch {
      continue;
    }
    root.walkRules((rule) => {
      if (rule.parent?.type === "atrule" && /keyframes/i.test((rule.parent as AtRule).name)) return;
      const hit = rule.selectors.some((sel) => {
        const m = /^((?:\.[\w-]+)+):hover$/.exec(sel.trim());
        return !!m && m[1].split(".").filter(Boolean).every((c) => classes.includes(c));
      });
      if (!hit) return;
      rule.walkDecls((d) => {
        if (d.prop === "color") out.color = d.value;
        if (d.prop === "background-color" || (d.prop === "background" && !/gradient|url\(/.test(d.value))) out.bg = d.value;
      });
    });
  }
  return out;
}

/**
 * @param before    the elements before <main> (top bar, header …)
 * @param hdr       the <header> (or the element holding the nav)
 * @param nav       the site's <nav>
 * @param navData   the converted menu
 * @param own       classes used only in the header (not in the page or footer)
 * @param sources   the site's CSS files
 */
export function astraHeader(
  before: Element[],
  hdr: Element,
  nav: Element,
  navData: Navigation,
  own: Set<string>,
  sources: string[],
  rw: Rewriter,
  prefix: string,
  computed: Map<string, Computed>,
): AstraHeader {
  const c = (el?: Element | null) => (el?.attribs["data-kid"] ? computed.get(el.attribs["data-kid"]) : undefined);
  // Not shown on the site: hidden (a phone menu the JS opens), aria-hidden, toggles.
  const hidden = (e: Element) => e.attribs.hidden != null || e.attribs["aria-hidden"] === "true" || e.name === "button" || classList(e).some((x) => /drawer|burger|toggle/.test(x));
  // A decoration with nothing to show or use (VuloPilot's scroll-progress line: empty boxes) is not an action.
  const decoration = (e: Element) => !textContent(e).trim() && !findOne((x) => ["a", "button", "img", "input", "svg", "picture"].includes(x.name), e.children, true) && !["a", "button", "img", "input", "svg"].includes(e.name);

  // The element that holds the menu links: the nav, or, when the nav is the whole bar (VuloPilot: the logo, the links
  // in <div class="vp-nav-links"> and the buttons, all inside <nav>), the wrapper in it that holds the links.
  const linkish = (e: Element) => e.name === "a" || e.name === "button";
  const kids = (e: Element) => e.children.filter(isElement).filter((x) => x.attribs["aria-hidden"] !== "true");
  const menuEl =
    !findOne((e) => e.name === "ul" || e.name === "ol", nav.children, false) &&
    kids(nav).filter(linkish).length < 2 &&
    // Same rule as items() in navigation.ts: with "mega…" panels in the nav, the wrapper found would be a panel's own list.
    !findOne((e) => classList(e).some((x) => /^mega/.test(x)), nav.children, true)
      ? (findOne((e) => e.name !== "svg" && !linkish(e) && kids(e).filter(linkish).length >= 3, nav.children, true) ?? nav)
      : nav;
  let bar = (menuEl.parent as Element) ?? hdr;
  // A "Skip to content" link (shown only on keyboard focus) is not a top bar: Astra prints its own.
  const skipLink = (e: Element) => e.name === "a" && /^#/.test(e.attribs.href ?? "") && (classList(e).some((x) => /skip|screen-reader|sr-only/.test(x)) || /^skip\b/i.test(label(e)));
  const topbar = before.find((e) => e !== hdr && !hidden(e) && !skipLink(e) && !isInside(hdr, e));
  const logoLink = findOne((e) => e.name === "a" && !!findOne((i) => i.name === "img", e.children, true) && !isInside(e, menuEl), hdr.children, true);
  const logoImg = logoLink ? findOne((e) => e.name === "img", logoLink.children, true) : null;

  // Actions: what follows the nav in its row (icon links, buttons); the last button becomes Button 1. When the nav
  // sits in a wrapper of its own (a Kadence Section, a menu block), the row is the first wrapper up that has
  // something shown after it.
  const following = (el: Element) => {
    const sibs = ((el.parent as Element | null)?.children ?? []).filter(isElement);
    return sibs.slice(sibs.indexOf(el) + 1).filter((e) => !hidden(e) && !decoration(e));
  };
  let after = following(menuEl);
  let menuBox: Element = menuEl;
  for (let box = menuEl.parent as Element | null; !after.length && box && box !== hdr; box = box.parent as Element | null) (after = following(box)), (menuBox = box);
  // A row that spreads logo, menu and buttons apart (justify-content: space-between) has the menu in the middle:
  // Astra's centre section. Otherwise the menu follows the logo.
  // Or the menu takes the free space on both sides (margin: 0 auto in a flex row: equal used margins).
  const mc = c(menuBox)?.desktop;
  const autoMargins = !!mc && num(mc.marginLeft) !== undefined && (num(mc.marginLeft) ?? 0) > 8 && Math.abs((num(mc.marginLeft) ?? 0) - (num(mc.marginRight) ?? -99)) <= 1;
  const menuCentered = !!after.length && (c(menuBox.parent as Element)?.desktop.justifyContent === "space-between" || autoMargins);
  // The bar is the row that holds the menu and the actions (for a nav in a wrapper of its own, that wrapper's row;
  // a Kadence Section's inner box stands for the Section), so its rules (height, background, pointer-events …) go
  // to Astra's header row.
  if (menuBox !== menuEl && menuBox.parent && menuBox.parent !== hdr) {
    const row = menuBox.parent as Element;
    bar = classList(row).includes("kt-inside-inner-col") && row.parent && row.parent !== hdr ? (row.parent as Element) : row;
  }
  const actionBox = after.length === 1 && !["a", "button"].includes(after[0].name) ? after[0] : null;
  const actions = (actionBox ? actionBox.children.filter(isElement) : after).filter((e) => !hidden(e));
  // A link with a solid background counts as the button when no link has a button class (VuloPilot's
  // "SuperPower your Website": Tailwind classes only).
  const solid = (e: Element) => {
    const b = c(e)?.desktop.backgroundColor;
    return !!b && !/^(transparent|rgba\(0, 0, 0, 0\))$/.test(b);
  };
  const classed = actions.filter((e) => e.name === "a" && classList(e).some((x) => /^btn\b|^button\b/.test(x)));
  const buttons = classed.length ? classed : actions.filter((e) => e.name === "a" && solid(e));
  const button = buttons[buttons.length - 1];
  // The other actions become Astra's own elements where it has one: a cart link → Cart (WooCommerce mini cart), an
  // account link → Account. What is left (other links, more buttons: free Astra has one header button) stays HTML
  // (HTML 2, where the first of them was). The order is the site's.
  const linkText = (e: Element) => `${e.attribs["aria-label"] ?? ""} ${e.attribs.href ?? ""} ${classList(e).join(" ")} ${e.attribs.title ?? ""}`;
  const isButton = (e: Element) => buttons.includes(e);
  const cartLink = actions.find((e) => e.name === "a" && !isButton(e) && /\b(cart|basket|bag)\b/i.test(linkText(e)));
  const accountLink = actions.find((e) => e.name === "a" && !isButton(e) && e !== cartLink && /\b(account|my-account|log-?in|sign-?in|user|profile)\b/i.test(linkText(e)));
  const rest = actions.filter((e) => e !== button && e !== cartLink && e !== accountLink);
  let actionsHtml = "";
  if (rest.length) {
    const inner = astraHtml(rest, rw, prefix);
    actionsHtml = actionBox ? `<div class="${classList(actionBox).join(" ")}">${inner}</div>` : inner;
  }
  const rightItems: string[] = [];
  for (const e of actions) {
    const id = e === cartLink ? "woo-cart" : e === accountLink ? "account" : e === button ? "button-1" : "html-2";
    if (!rightItems.includes(id)) rightItems.push(id);
  }

  const s: Record<string, unknown> = {};
  const popup = { popup_content: navData.mobileButton && button ? ["mobile-menu", "button-1"] : ["mobile-menu"] };
  const desktopItems = {
    popup,
    above: { above_left: [], above_left_center: [], above_center: topbar ? ["html-1"] : [], above_right_center: [], above_right: [] },
    primary: {
      primary_left: menuCentered ? ["logo"] : ["logo", "menu-1"],
      primary_left_center: [],
      primary_center: menuCentered ? ["menu-1"] : [],
      primary_right_center: [],
      primary_right: rightItems,
    },
    below: { below_left: [], below_left_center: [], below_center: [], below_right_center: [], below_right: [] },
  };
  s["header-desktop-items"] = desktopItems;
  s["header-mobile-items"] = {
    popup,
    above: { above_left: [], above_center: topbar ? ["html-1"] : [], above_right: [] },
    primary: { primary_left: ["logo"], primary_center: [], primary_right: ["mobile-trigger"] },
    below: { below_left: [], below_center: [], below_right: [] },
  };
  s["mobile-header-type"] = "off-canvas";
  if (actionsHtml) s["header-html-2"] = actionsHtml;

  // Top bar → Above Header + HTML 1.
  if (topbar) {
    s["header-html-1"] = astraHtml(topbar.children, rw, prefix);
    const tc = c(topbar);
    // Astra adds the row's border to this height, so it is the height without the border.
    const h = perDevice(tc, (v) => inner(v));
    if (h.desktop !== "") s["hba-header-height"] = h;
    s["hba-header-bg-obj-responsive"] = background(color(tc?.desktop.backgroundColor) ?? "");
    const border = num(tc?.desktop.borderBottomWidth) ?? 0;
    s["hba-header-separator"] = border;
    if (border) s["hba-header-bottom-border-color"] = color(tc?.desktop.borderBottomColor) ?? "";
  }

  // Header row: height and background of the bar.
  const bc = c(bar);
  const height = perDevice(bc, (v) => inner(v));
  if (height.desktop !== "") s["hb-header-height"] = height;
  s["hb-header-bg-obj-responsive"] = background(color(bc?.desktop.backgroundColor) ?? "");
  s["hb-header-main-sep"] = 0;

  // Logo.
  if (logoImg) {
    s["display-site-title-responsive"] = { desktop: 0, tablet: 0, mobile: 0 };
    s["display-site-tagline-responsive"] = { desktop: 0, tablet: 0, mobile: 0 };
    const w = perDevice(c(logoImg), (v) => num((v as Record<string, string>).boxWidth));
    if (w.desktop !== "") s["ast-header-responsive-logo-width"] = w;
  }

  // Button 1: the last button.
  const btn = c(button);
  const brand = color(btn?.desktop.backgroundColor);
  const buttonSettings = (n: number, el: Element | undefined) => {
    if (!el) return;
    const bc = c(el);
    const bg = color(bc?.desktop.backgroundColor);
    const hover = hoverColors(sources, classList(el));
    const k = `header-button${n}`;
    s[`${k}-text`] = label(el);
    s[`${k}-link-option`] = { url: rw.url(decodeHTML(el.attribs.href ?? "#")), new_tab: el.attribs.target === "_blank", link_rel: el.attribs.rel ?? "" };
    s[`${k}-text-color`] = resp(color(bc?.desktop.color) ?? "");
    s[`${k}-back-color`] = resp(bg ?? "");
    s[`${k}-text-h-color`] = resp(hover.color ?? color(bc?.desktop.color) ?? "");
    s[`${k}-back-h-color`] = resp(hover.bg ?? bg ?? "");
    s[`${k}-font-size`] = fontSize(bc);
    s[`${k}-font-weight`] = bc?.desktop.fontWeight ?? "inherit";
    s[`section-hb-button-${n}-padding`] = buttonSpacing(bc);
    s[`${k}-border-radius-fields`] = radius(bc);
    const bw = num(bc?.desktop.borderTopWidth) ?? 0;
    s[`${k}-border-size`] = { top: String(bw), right: String(bw), bottom: String(bw), left: String(bw) };
    if (bw) s[`${k}-border-color`] = resp(color(bc?.desktop.borderTopColor) ?? "");
  };
  buttonSettings(1, button);

  // Cart and Account: Astra's icons in the colour of the site's icon links. The cart opens WooCommerce's mini cart
  // (assets/kit/header.css); Account goes to My Account.
  if (cartLink) {
    const ic = color(c(cartLink)?.desktop.color) ?? "";
    s["woo-header-cart-icon"] = "cart";
    s["woo-header-cart-click-action"] = "default";
    s["woo-header-cart-badge-display"] = true;
    s["woo-header-cart-label-display"] = "";
    if (ic) s["header-woo-cart-icon-color"] = ic;
  }
  if (accountLink) {
    const ic = color(c(accountLink)?.desktop.color) ?? "";
    s["header-account-type"] = "default";
    s["header-account-login-style"] = "icon";
    s["header-account-logout-style"] = "icon";
    s["header-account-icon-type"] = "account-1";
    s["header-account-link-type"] = "default";
    s["header-account-logout-action"] = "link";
    if (ic) s["header-account-icon-color"] = ic;
  }

  // Menu 1: link colour, font, spacing.
  const lc = c(navData.firstLink);
  if (lc) {
    s["header-menu1-color-responsive"] = resp(color(lc.desktop.color) ?? "");
    s["header-menu1-h-color-responsive"] = resp(brand ?? color(lc.desktop.color) ?? "");
    s["header-menu1-a-color-responsive"] = resp(brand ?? color(lc.desktop.color) ?? "");
    s["header-menu1-font-size"] = fontSize(lc);
    s["header-menu1-font-weight"] = lc.desktop.fontWeight ?? "inherit";
    s["header-menu1-menu-spacing"] = responsiveSpacing(lc);
  }

  // CSS: the site's rules for these elements, on Astra's markup.
  const mine = (el?: Element | null) => classList(el).filter((x) => own.has(x));
  const layout = "display|flex(-.*)?|align-items|justify-content|gap|column-gap|row-gap|grid-template-columns";
  const targets: Target[] = [];
  const add = (el: Element | null | undefined, to: string, drop?: RegExp, move?: [RegExp, string]) => {
    if (el && mine(el).length) targets.push({ own: mine(el), all: classList(el), to, drop, move });
  };
  // The header's padding goes around its main row, so the top bar (Above Header, inside #masthead) stays full width.
  add(hdr, "#masthead", undefined, [/^padding/, ".ast-main-header-wrap"]);
  // The bar's own layout (gap included) is not copied: Astra spaces its header sections and elements itself.
  if (bar !== hdr) add(bar, ".ast-primary-header-bar", new RegExp(`^(${layout}|height|min-height|background-color)$`));
  add(topbar, ".ast-above-header-bar", /^(height|min-height|background-color|border-bottom(-.*)?)$/);
  add(menuEl, "#ast-desktop-header .main-header-menu");
  add(logoLink, ".custom-logo-link");
  // The wrappers between the bar and the header element. One that is fixed (The Grey Parrots' .top-wrap: the bar
  // floats over the page) is Astra's #masthead. The others' classes, when the page uses them too (a scope such as
  // .v3), do not exist around Astra's header: they are taken out of the copied selectors.
  const wrappers: Element[] = [];
  for (let p = bar.parent as Element | null; p && p.type === "tag"; p = p.parent as Element | null) {
    wrappers.push(p);
    if (p === hdr) break;
  }
  const fixedWrap = wrappers.find((w) => w !== hdr && mine(w).length && fixedPosition(sources, mine(w)));
  if (fixedWrap) add(fixedWrap, "#masthead");
  // Not scopes: Kadence's own structure classes (the copied header was a Kadence row: kt-row-column-wrap …) and a
  // pass-through wrapper (VuloMail's .vm-layout{display:contents}); on a panel they would lay it out or remove its box.
  const passThrough = (c: string) => {
    const re = new RegExp(`\\.${c.replace(/[^\w-]/g, "\\$&")}(?![\\w-])\\s*\\{[^}]*display:\\s*contents`);
    return sources.some((css) => re.test(css));
  };
  // The elements around the header element up to #page count too (VuloPilot: <div class="vp-scope"> around its
  // <header>, and every rule of the site is ".vp-scope .x"). A class is a scope only when the site's CSS uses it for
  // what is inside it (".v3 .dd-panel"): the header's own layout classes (fixed, flex, px-4 …) would lay the panel out.
  const outer: Element[] = [];
  for (let p = hdr.parent as Element | null; p && p.type === "tag" && p.name !== "body" && p.attribs.id !== "page"; p = p.parent as Element | null) outer.push(p);
  const usedAsScope = (c: string) => {
    const re = new RegExp(`\\.${c.replace(/[^\w-]/g, "\\$&")}(?![\\w-])[^{},]*?\\s+[^\\s{},>+~]`);
    return sources.some((css) => re.test(css));
  };
  const scopes = new Set(
    [...wrappers.filter((w) => w !== fixedWrap), ...outer]
      .flatMap((w) => classList(w).filter((x) => !own.has(x) && !/^(kt-|kb-|wp-block-)/.test(x) && !passThrough(x) && usedAsScope(x))),
  );
  // A mega menu panel keeps the scope classes (class "v3 dd-panel"): the site CSS for its content (rewritten for the
  // Kadence blocks) and the scope's variables then apply as on the site. Its content's rules are not copied here.
  if (scopes.size) for (const m of Object.values(navData.megas)) m.className = [...scopes, ...m.className.split(/\s+/).filter((x) => !scopes.has(x))].join(" ");
  const inPanels = new Set(navData.panels.flatMap((p) => findAll(() => true, p.children).flatMap((e) => classList(e))));
  const linkDrop = /^(color|font-size|font-weight|font-family|padding(-.*)?)$/;
  let css = headerCss(sources, targets, classList(navData.firstLink), linkDrop, scopes, own, inPanels);
  // The scope's own rules reach the panel too (.v3{overflow-x:clip}): an overflow the panel's own rules do not set is
  // reset, as clip on a panel inside a bar with backdrop-filter makes Chrome paint it faded and empty.
  if (scopes.size && css) {
    for (const m of Object.values(navData.megas)) {
      const mine = m.className.split(/\s+/).filter((x) => x && !scopes.has(x));
      const setsOverflow = mine.some((x) => new RegExp(`\\.${x.replace(/-/g, "\\-")}(?![\\w-])[^{}]*\\{[^}]*overflow`).test(css));
      if (mine.length && !setsOverflow) css += `#page .kit-mega-panel.${mine[0]}{overflow:visible}\n`;
    }
  }
  // A fixed header: it floats over the page, below the admin bar when one is shown.
  const fixed = fixedWrap ? fixedPosition(sources, mine(fixedWrap)) : undefined;
  if (fixed && css) {
    const top = fixed.top || "0px";
    css += `body.admin-bar #page #masthead{top:calc(${top} + 32px)}@media (max-width:782px){body.admin-bar #page #masthead{top:calc(${top} + 46px)}}\n`;
  }
  // A sticky header with a top bar above it: only the header row sticks, the top bar scrolls away.
  if (topbar && css && /#page #masthead\{[^}]*position:sticky/.test(css)) {
    const h = perDevice(c(topbar), (v) => num((v as Record<string, string>).boxHeight));
    const rule = (v: unknown) => `#page #masthead{top:-${v}px}`;
    const extra = [h.desktop !== "" ? rule(h.desktop) : "", h.tablet !== "" ? `@media (max-width:1024px){${rule(h.tablet)}}` : "", h.mobile !== "" ? `@media (max-width:767px){${rule(h.mobile)}}` : ""];
    css += extra.filter(Boolean).join("\n") + "\n";
  }

  // A floating header (its bar sits in the site's container, e.g. .wrap, and is narrower than the page) with no top
  // bar: Astra's desktop header is fixed and centred, as wide as the site's grid (the container's max-width and
  // side padding), and #masthead keeps its height so the page does not move under it.
  const box = bar !== hdr && bar.parent && bar.parent !== hdr ? c(bar.parent as Element) : undefined;
  const maxW = box?.desktop.maxWidth;
  if (!topbar && css && box && maxW && /px$/.test(maxW)) {
    const pad = box.desktop.paddingLeft ?? "0px";
    const tall = num((c(hdr)?.desktop as Record<string, string> | undefined)?.boxHeight);
    css +=
      "@media (min-width:922px){" +
      `#page #ast-desktop-header{position:fixed;top:0;left:50%;transform:translateX(-50%);width:100%;max-width:${maxW};padding-left:${pad};padding-right:${pad};box-sizing:border-box;z-index:99}` +
      (tall ? `#page #masthead{min-height:${tall}px}` : "") +
      "body.admin-bar #page #ast-desktop-header{top:32px}" +
      "}\n";
  }

  return { settings: s, logo: logoImg ? { src: (logoImg.attribs.src ?? "").replace(/^\.\//, ""), alt: logoImg.attribs.alt ?? "" } : undefined, css };
}

/** position: fixed (or sticky) in a rule for one of these classes, outside media queries, and its top. */
function fixedPosition(sources: string[], classes: string[]): { top?: string } | undefined {
  let found: { top?: string } | undefined;
  for (const css of sources) {
    let root;
    try {
      root = postcss.parse(css);
    } catch {
      continue;
    }
    root.walkRules((rule: Rule) => {
      if (rule.parent?.type === "atrule") return;
      const subject = rule.selectors.some((sel) => {
        const last = sel.trim().split(/[\s>+~]+/).pop() ?? "";
        return classes.some((cl) => new RegExp(`\\.${cl.replace(/[-]/g, "\\-")}(?![\\w-])`).test(last)) && !/:/.test(last);
      });
      if (!subject) return;
      let pos: string | undefined;
      let top: string | undefined;
      rule.walkDecls((d) => {
        if (d.prop === "position") pos = d.value.trim();
        if (d.prop === "top") top = d.value.trim();
      });
      if (pos === "fixed" || pos === "sticky") found = { top };
    });
  }
  return found;
}

/**
 * The rules that style the targets, with their selectors moved to Astra's markup, in the "site" layer.
 * @param scopes classes of the header's wrappers that are not around Astra's header (taken out of selectors)
 * @param own    classes used only in the header: a rule for them under a scope (.v3 .dd-panel) is kept, unscoped
 */
function headerCss(sources: string[], targets: Target[], linkClasses: string[], linkDrop: RegExp, scopes = new Set<string>(), own = new Set<string>(), inPanels = new Set<string>()): string {
  if (!targets.length) return "";
  const out: string[] = [];
  let floating = false;
  for (const css of sources) {
    let root;
    try {
      root = postcss.parse(css);
    } catch {
      continue;
    }
    root.walkRules((rule: Rule) => {
      const wrappers: string[] = [];
      for (let p = rule.parent; p && p.type === "atrule"; p = p.parent) {
        const at = p as AtRule;
        if (/keyframes/i.test(at.name)) return;
        wrappers.unshift(`@${at.name} ${at.params}`);
      }
      let subject: Target | "link" | undefined;
      const selectors: string[] = [];
      for (const sel of rule.selectors) {
        let mapped = false;
        let last: Target | "link" | undefined;
        const result = selectorParser((root) => {
          root.each((selector) => {
            // Split into compounds.
            let compounds: selectorParser.Node[][] = [[]];
            const combinators: selectorParser.Node[] = [];
            for (const n of selector.nodes) {
              if (n.type === "combinator") compounds.push([]), combinators.push(n);
              else compounds[compounds.length - 1].push(n);
            }
            // Leading scope compounds (.v3 …): Astra's header has no such wrapper.
            let k = 0;
            while (k < compounds.length - 1 && compounds[k].length && compounds[k].every((n) => n.type === "class" && scopes.has(n.value))) k++;
            for (let i = 0; i < k; i++) {
              compounds[i].forEach((n) => n.remove());
              combinators[i].remove();
            }
            compounds = compounds.slice(k);
            // A header-only class under a scope (mega menu panels …): the rule stays, without the scope.
            // Not for what is inside a mega menu panel: the panel keeps the scope, so the site CSS styles its content.
            const subjectClasses = (compounds[compounds.length - 1] ?? []).filter((n) => n.type === "class").map((n) => n.value);
            if (k && !subjectClasses.some((x) => inPanels.has(x)) && compounds.some((nodes) => nodes.some((n) => n.type === "class" && own.has(n.value)))) mapped = true;
            compounds.forEach((nodes, i) => {
              const classes = nodes.filter((n) => n.type === "class").map((n) => n.value);
              const t = targets.find((x) => classes.some((cl) => x.own.includes(cl)));
              const isLast = i === compounds.length - 1;
              if (isLast) last = t ?? (classes.some((cl) => linkClasses.includes(cl)) ? "link" : undefined);
              if (!t) return;
              mapped = true;
              const first = nodes[0];
              first.parent!.insertBefore(first, selectorParser.string({ value: t.to }));
              for (const n of nodes) if ((n.type === "class" && t.all.includes(n.value)) || n.type === "tag") n.remove();
            });
          });
        }).processSync(sel);
        if (mapped) {
          selectors.push(result);
          subject = last;
        }
      }
      if (!selectors.length) return;
      const drop = subject === "link" ? linkDrop : subject?.drop;
      const move = subject && subject !== "link" ? subject.move : undefined;
      const decls: string[] = [];
      const moved: string[] = [];
      rule.each((n) => {
        if (n.type !== "decl") return;
        if (move && move[0].test(n.prop)) {
          moved.push(`${n.prop}:${n.value}${n.important ? "!important" : ""}`);
          return;
        }
        if (drop && drop.test(n.prop)) return;
        // A plain colour background is the Customizer's background setting; gradients and images stay.
        if (drop && n.prop === "background" && /background-color/.test(drop.source) && !/gradient|url\(/.test(n.value)) return;
        if (subject && subject !== "link" && subject.to === ".ast-primary-header-bar" && n.prop === "max-width") floating = true;
        decls.push(`${n.prop}:${n.value}${n.important ? "!important" : ""}`);
      });
      const scoped = selectors.map((x) => `#page ${x}`);
      const bodies: string[] = [];
      if (decls.length) bodies.push(`${scoped.join(",")}{${decls.join(";")}}`);
      if (moved.length && move) bodies.push(`${scoped.map((x) => `${x} ${move[1]}`).join(",")}{${moved.join(";")}}`);
      for (const body of bodies) out.push(wrappers.reduceRight((inner, w) => `${w}{${inner}}`, body));
    });
  }
  if (!out.length) return "";
  // A bar with its own width (a floating bar): Astra's container inside it takes the whole bar.
  if (floating) out.push("#page .ast-primary-header-bar>.site-primary-header-wrap{max-width:none;padding-left:0;padding-right:0}");
  return `/* The site's header CSS on Astra's header markup (built by tools/kadence/astra-header.ts). */\n${out.join("\n")}\n`;
}

function isInside(el: Element, root: Element) {
  for (let p: Element | null = el; p; p = p.parent as Element | null) if (p === root) return true;
  return false;
}
