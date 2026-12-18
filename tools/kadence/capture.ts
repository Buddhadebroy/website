/**
 * Computed styles of the built HTML pages, read in headless Chrome, so every block can get real Kadence settings.
 *
 * Every element of a page gets data-kid="<n>" (mark()). capture() loads the page at a few widths per Kadence
 * breakpoint (desktop ≥ 1025, tablet 768–1024, mobile ≤ 767) and returns the computed values per element.
 * A value is kept only when it is the same at every width of its breakpoint: anything that changes inside a
 * breakpoint (a site media query at 900px …) stays in the CSS instead of becoming a Kadence setting. Text sizes are
 * the exception: they take the value at the breakpoint's narrowest width (NARROW_TYPE).
 *
 * Chrome: $CHROME_PATH, else the usual install paths. Without Chrome the blocks get no Kadence style settings
 * and the class CSS does all the styling.
 */
import { existsSync, rmSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import type { Browser } from "puppeteer-core";
import { log } from "../lib/log.ts";

export type Device = "desktop" | "tablet" | "mobile";
export const DEVICES: Device[] = ["desktop", "tablet", "mobile"];
const WIDTHS: Record<Device, number[]> = { desktop: [1440, 1200], tablet: [1024, 900, 800], mobile: [767, 540, 390] };
/** Text properties that, when they change inside a breakpoint, take the value at its narrowest width (see capture). */
const NARROW_TYPE = new Set(["fontSize", "lineHeight", "letterSpacing", "paddingTop", "paddingRight", "paddingBottom", "paddingLeft", "rowGap", "columnGap", "flexDirection", "justifyContent", "alignItems"]);

/** CSS properties read for every element (camelCase, as getComputedStyle has them). */
export const PROPS = [
  "display", "flexDirection", "flexWrap", "justifyContent", "alignItems", "columnGap", "rowGap",
  "paddingTop", "paddingRight", "paddingBottom", "paddingLeft",
  "marginTop", "marginRight", "marginBottom", "marginLeft",
  "backgroundColor", "backgroundImage", "color",
  "borderTopWidth", "borderRightWidth", "borderBottomWidth", "borderLeftWidth",
  "borderTopStyle", "borderRightStyle", "borderBottomStyle", "borderLeftStyle",
  "borderTopColor", "borderRightColor", "borderBottomColor", "borderLeftColor",
  "borderTopLeftRadius", "borderTopRightRadius", "borderBottomRightRadius", "borderBottomLeftRadius",
  "fontSize", "lineHeight", "fontWeight", "fontStyle", "letterSpacing", "textTransform", "textAlign", "maxWidth",
  "boxShadow", "textShadow",
] as const;
export type Prop = (typeof PROPS)[number];
/** Extra values: the first <mark> inside the element; the size of elements before <main> (header, top bar) and of icons. */
/** "looping": the element (or its ::before/::after) runs an endless CSS animation. */
/** "gridCols": the number of columns of a grid (the same at every width of a breakpoint, unlike their sizes). */
/** "shape…": how the first shape of an <svg> is painted (its fill and stroke often come from the site CSS, which an
 *  image of the drawing does not get, see svg-store.ts). */
export type Extra = "markColor" | "markBackground" | "boxHeight" | "boxWidth" | "looping" | "gridCols" | "gridEq" | "gridPlaced" | "strokeWidth" | "strokeColor" | "shapeFill" | "shapeStroke" | "shapeStrokeWidth" | "shapeLinecap";

/** Values per breakpoint; "" = differs inside the breakpoint. */
export type Computed = Record<Device, Partial<Record<Prop | Extra, string>>>;

/**
 * Usual values, not stored (the capture of a big site is otherwise hundreds of MB). Reading a value that is not
 * stored gives its usual value (the objects get DEFAULTS as prototype, see revive()).
 */
export const DEFAULTS: Partial<Record<Prop, string>> = {
  display: "block", flexDirection: "row", flexWrap: "nowrap", justifyContent: "normal", alignItems: "normal",
  columnGap: "normal", rowGap: "normal",
  paddingTop: "0px", paddingRight: "0px", paddingBottom: "0px", paddingLeft: "0px",
  marginTop: "0px", marginRight: "0px", marginBottom: "0px", marginLeft: "0px",
  backgroundColor: "rgba(0, 0, 0, 0)", backgroundImage: "none",
  borderTopWidth: "0px", borderRightWidth: "0px", borderBottomWidth: "0px", borderLeftWidth: "0px",
  borderTopStyle: "none", borderRightStyle: "none", borderBottomStyle: "none", borderLeftStyle: "none",
  borderTopLeftRadius: "0px", borderTopRightRadius: "0px", borderBottomRightRadius: "0px", borderBottomLeftRadius: "0px",
  fontStyle: "normal", letterSpacing: "normal", textTransform: "none", textAlign: "start", maxWidth: "none",
  boxShadow: "none", textShadow: "none",
};

/** Stored values → full values (missing ones read as DEFAULTS). */
export function revive(c: Computed): Computed {
  for (const d of DEVICES) c[d] = Object.assign(Object.create(DEFAULTS), c[d]);
  return c;
}

export function chromePath(): string | undefined {
  const list = [
    process.env.CHROME_PATH,
    "/usr/bin/google-chrome",
    "/usr/bin/google-chrome-stable",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
    join(homedir(), ".cache/ms-playwright/chromium-1234/chrome-linux64/chrome"),
  ];
  return list.find((p) => p && existsSync(p));
}

let browser: Promise<Browser> | null = null;

async function getBrowser(): Promise<Browser | null> {
  const path = chromePath();
  if (!path) return null;
  if (!browser) {
    const { default: puppeteer } = await import("puppeteer-core");
    // In Docker Chrome runs as a normal user without a sandbox user namespace: set CHROME_NO_SANDBOX=1 there.
    const args = process.env.CHROME_NO_SANDBOX === "1" ? ["--no-sandbox"] : [];
    browser = puppeteer.launch({ executablePath: path, headless: true, args });
  }
  return browser;
}

export async function closeBrowser() {
  if (browser) await (await browser).close();
  browser = null;
}

/** Runs in the page: the values of every [data-kid] element. */
function readAll(props: readonly string[], defaults: Record<string, string>) {
  const out: Record<string, Record<string, string>> = {};
  const main = document.querySelector("main");
  for (const el of Array.from(document.querySelectorAll<HTMLElement>("[data-kid]"))) {
    const cs = getComputedStyle(el);
    const v: Record<string, string> = {};
    for (const p of props) {
      const x = (cs as unknown as Record<string, string>)[p];
      if (x !== defaults[p]) v[p] = x;
    }
    if (cs.display.indexOf("grid") !== -1 && cs.gridTemplateColumns !== "none") v.gridCols = String(cs.gridTemplateColumns.trim().split(/\s+/).length);
    if (v.gridCols) {
      const t = cs.gridTemplateColumns.trim().split(/\s+/).map(parseFloat);
      v.gridEq = t.every((x) => Math.abs(x - t[0]) < 1.5) ? "1" : "0";
    }
    if ([cs.gridColumnStart, cs.gridColumnEnd, cs.gridRowStart, cs.gridRowEnd, cs.order].some((x) => x !== "auto" && x !== "0")) v.gridPlaced = "1";
    const mark = el.querySelector("mark");
    if (mark) {
      const ms = getComputedStyle(mark);
      v.markColor = ms.color;
      v.markBackground = ms.backgroundColor;
    }
    // Header elements: their size (Astra's header height and logo width settings). Icons and boxes that hold only
    // an icon: their size too (the Icon block's icon and background width/height).
    const kids = Array.from(el.children);
    const iconOnly =
      el.tagName.toLowerCase() === "svg" ||
      (kids.length === 1 && kids[0].tagName.toLowerCase() === "svg" && !(el.textContent ?? "").trim());
    if (iconOnly || (main && main.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_PRECEDING)) {
      const r = el.getBoundingClientRect();
      if (r.height) v.boxHeight = `${Math.round(r.height)}px`;
      if (el.tagName.toLowerCase() === "svg") (v.strokeWidth = cs.strokeWidth), (v.strokeColor = cs.stroke);
      if (r.width) v.boxWidth = `${Math.round(r.width)}px`;
    }
    if (el.tagName.toLowerCase() === "svg") {
      const shape = el.querySelector("path, circle, rect, line, polyline, polygon, ellipse");
      if (shape) {
        const ss = getComputedStyle(shape);
        Object.assign(v, { shapeFill: ss.fill, shapeStroke: ss.stroke, shapeStrokeWidth: ss.strokeWidth, shapeLinecap: ss.strokeLinecap });
      }
    }
    out[el.dataset.kid!] = v;
  }
  return out;
}

/**
 * Computed values of the elements of one page.
 * @param html the built page with data-kid attributes (see mark()), written next to the page so links work.
 * @param dir  the site folder.
 */
export async function capture(html: string, dir: string, name: string): Promise<Map<string, Computed>> {
  const result = new Map<string, Computed>();
  const b = await getBrowser();
  if (!b) return result;
  const file = join(dir, `.kit-capture-${name}.html`);
  // No transitions or animations: read the final values, not a frame in the middle.
  const still = "<style>*,*::before,*::after{transition:none!important;animation-duration:0s!important;animation-delay:0s!important}</style>";
  writeFileSync(file, html.replace(/<\/head>/i, `${still}</head>`));
  const page = await b.newPage();
  try {
    await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "no-preference" }]);
    await page.setViewport({ width: 1440, height: 900 });
    await page.goto(pathToFileURL(file).href, { waitUntil: "load", timeout: 60000 });
    // Endless animations, read before reduced motion is on (the site CSS may stop them then).
    const looping = new Set(
      await page.evaluate(() =>
        Array.from(document.querySelectorAll<HTMLElement>("[data-kid]"))
          .filter((el) => [null, "::before", "::after"].some((p) => {
            const cs = getComputedStyle(el, p);
            return cs.animationName !== "none" && /infinite/.test(cs.animationIterationCount);
          }))
          .map((el) => el.dataset.kid!),
      ),
    );
    await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
    await page.evaluate(async () => {
      await document.fonts.ready;
      // Scroll through the page once, so elements that appear on scroll get their final state.
      for (let y = 0; y < document.body.scrollHeight; y += 600) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 20));
      }
      window.scrollTo(0, 0);
      await new Promise((r) => setTimeout(r, 300));
    });
    const seen: Record<Device, Record<string, Record<string, string>>[]> = { desktop: [], tablet: [], mobile: [] };
    for (const d of DEVICES) {
      for (const w of WIDTHS[d]) {
        await page.setViewport({ width: w, height: 900 });
        await new Promise((r) => setTimeout(r, 150));
        seen[d].push(await page.evaluate(readAll, PROPS as unknown as string[], DEFAULTS as Record<string, string>));
      }
    }
    for (const kid of Object.keys(seen.desktop[0])) {
      const c = { desktop: {}, tablet: {}, mobile: {} } as Computed;
      for (const d of DEVICES) {
        const runs = seen[d].map((r) => r[kid]).filter(Boolean);
        if (!runs.length) continue;
        for (const p of new Set(runs.flatMap((r) => Object.keys(r)))) {
          const v = runs[0][p];
          // Text, padding, gaps and the flex direction that change inside the tablet or phone range (a site breakpoint at 640px …) take the value at
          // the range's narrowest width: left empty, the desktop size (which Kadence applies at every width, over the
          // site CSS) would show on phones.
          const narrowest = d !== "desktop" && NARROW_TYPE.has(p) ? (runs[runs.length - 1][p] ?? "") : "";
          (c[d] as Record<string, string>)[p] = runs.every((r) => r[p] === v) ? v : narrowest;
        }
      }
      if (looping.has(kid)) (c.desktop as Record<string, string>).looping = "1";
      result.set(kid, revive(c));
    }
  } catch (e) {
    log.warn(`styles of ${name}: ${(e as Error).message}`);
  } finally {
    await page.close();
    rmSync(file, { force: true });
  }
  return result;
}
