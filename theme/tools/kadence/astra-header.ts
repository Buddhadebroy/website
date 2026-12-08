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
import { findOne, textContent } from "domutils";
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
  const r = (k: string) => (c ? String(num((c.desktop as Record<string, string>)[k]) ?? "") : "");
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

  let bar = (nav.parent as Element) ?? hdr;
  const topbar = before.find((e) => e !== hdr && !hidden(e) && !isInside(hdr, e));
  const logoLink = findOne((e) => e.name === "a" && !!findOne((i) => i.name === "img", e.children, true) && !isInside(e, nav), hdr.children, true);
  const logoImg = logoLink ? findOne((e) => e.name === "img", logoLink.children, true) : null;

  // Actions: what follows the nav in its row (icon links, buttons); the last button becomes Button 1. When the nav
  // sits in a wrapper of its own (a Kadence Section, a menu block), the row is the first wrapper up that has
  // something shown after it.
  const following = (el: Element) => {
    const sibs = ((el.parent as Element | null)?.children ?? []).filter(isElement);
    return sibs.slice(sibs.indexOf(el) + 1).filter((e) => !hidden(e));
  };
  let after = following(nav);
  let menuBox: Element = nav;
  for (let box = nav.parent as Element | null; !after.length && box && box !== hdr; box = box.parent as Element | null) (after = following(box)), (menuBox = box);
  // A row that spreads logo, menu and buttons apart (justify-content: space-between) has the menu in the middle:
  // Astra's centre section. Otherwise the menu follows the logo.
  const menuCentered = !!after.length && c(menuBox.parent as Element)?.desktop.justifyContent === "space-between";
  // The bar is the row that holds the menu and the actions (for a nav in a wrapper of its own, that wrapper's row;
  // a Kadence Section's inner box stands for the Section), so its rules (height, background, pointer-events …) go
  // to Astra's header row.
  if (menuBox !== nav && menuBox.parent && menuBox.parent !== hdr) {
    const row = menuBox.parent as Element;
    bar = classList(row).includes("kt-inside-inner-col") && row.parent && row.parent !== hdr ? (row.parent as Element) : row;
  }
  const actionBox = after.length === 1 && !["a", "button"].includes(after[0].name) ? after[0] : null;
  const actions = (actionBox ? actionBox.children.filter(isElement) : after).filter((e) => !hidden(e));
  const buttons = actions.filter((e) => e.name === "a" && classList(e).some((x) => /^btn\b|^button\b/.test(x)));
  const button = buttons[buttons.length - 1];
  const rest = actions.filter((e) => e !== button);
  let actionsHtml = "";
  if (rest.length) {
    const inner = astraHtml(rest, rw, prefix);
    actionsHtml = actionBox ? `<div class="${classList(actionBox).join(" ")}">${inner}</div>` : inner;
  }

  const s: Record<string, unknown> = {};
  const desktopItems = {
    popup: { popup_content: ["mobile-menu"] },
    above: { above_left: [], above_left_center: [], above_center: topbar ? ["html-1"] : [], above_right_center: [], above_right: [] },
    primary: {
      primary_left: menuCentered ? ["logo"] : ["logo", "menu-1"],
      primary_left_center: [],
      primary_center: menuCentered ? ["menu-1"] : [],
      primary_right_center: [],
      primary_right: [...(actionsHtml ? ["html-2"] : []), ...(button ? ["button-1"] : [])],
    },
    below: { below_left: [], below_left_center: [], below_center: [], below_right_center: [], below_right: [] },
  };
  s["header-desktop-items"] = desktopItems;
  s["header-mobile-items"] = {
    popup: { popup_content: ["mobile-menu"] },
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

  // Button 1.
  const btn = c(button);
  const brand = color(btn?.desktop.backgroundColor);
  if (button) {
    const hover = hoverColors(sources, classList(button));
    s["header-button1-text"] = label(button);
    s["header-button1-link-option"] = { url: rw.url(decodeHTML(button.attribs.href ?? "#")), new_tab: button.attribs.target === "_blank", link_rel: button.attribs.rel ?? "" };
    s["header-button1-text-color"] = resp(color(btn?.desktop.color) ?? "");
    s["header-button1-back-color"] = resp(brand ?? "");
    s["header-button1-text-h-color"] = resp(hover.color ?? color(btn?.desktop.color) ?? "");
    s["header-button1-back-h-color"] = resp(hover.bg ?? brand ?? "");
    s["header-button1-font-size"] = fontSize(btn);
    s["header-button1-font-weight"] = btn?.desktop.fontWeight ?? "inherit";
    s["section-hb-button-1-padding"] = buttonSpacing(btn);
    s["header-button1-border-radius-fields"] = radius(btn);
    const bw = num(btn?.desktop.borderTopWidth) ?? 0;
    s["header-button1-border-size"] = { top: String(bw), right: String(bw), bottom: String(bw), left: String(bw) };
    if (bw) s["header-button1-border-color"] = resp(color(btn?.desktop.borderTopColor) ?? "");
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
  // The bar's gap goes between the logo, menu and buttons (Astra's header sections).
  if (bar !== hdr) add(bar, ".ast-primary-header-bar", new RegExp(`^(${layout}|height|min-height|background-color)$`), [/^(gap|column-gap)$/, ".site-header-section"]);
  add(topbar, ".ast-above-header-bar", /^(height|min-height|background-color|border-bottom(-.*)?)$/);
  add(nav, "#ast-desktop-header .main-header-menu");
  add(logoLink, ".custom-logo-link");
  const linkDrop = /^(color|font-size|font-weight|font-family|padding(-.*)?)$/;
  let css = headerCss(sources, targets, classList(navData.firstLink), linkDrop);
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

/** The rules that style the targets, with their selectors moved to Astra's markup, in the "site" layer. */
function headerCss(sources: string[], targets: Target[], linkClasses: string[], linkDrop: RegExp): string {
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
            const compounds: selectorParser.Node[][] = [[]];
            for (const n of selector.nodes) {
              if (n.type === "combinator") compounds.push([]);
              else compounds[compounds.length - 1].push(n);
            }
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
