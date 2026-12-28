/**
 * Every page in the block editor next to the same page on the site (local WordPress, `dev <site>` first):
 *   - the site CSS must stay inside the editor canvas (none on WordPress's own editor screen)
 *   - no block hidden in the editor that shows on the site (reveal-on-scroll classes …)
 *   - no invalid blocks ("unexpected content")
 *   - a side-by-side picture: site | editor, in theme/kadence-code/<site>/.build/editor-check/<page>.png
 *
 *   npx tsx tools/dev/editor-check.ts <site> [page …]
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import puppeteer from "puppeteer-core";
import { buildDir } from "../lib/paths.ts";
import { chromePath } from "../kadence/capture.ts";
import { DEV_URL, devPageId } from "./dev.ts";

const site = process.argv[2];
const only = process.argv.slice(3);
if (!site) {
  console.error("Usage: npx tsx tools/dev/editor-check.ts <site> [page …]");
  process.exit(1);
}
const manifest = JSON.parse(readFileSync(join(buildDir(site), "manifest.json"), "utf8")) as { prefix: string; theme: string; pages: { key: string; slug: string; title: string }[]; products?: { key: string; slug: string; title: string }[] };
const out = join(buildDir(site), "editor-check");
mkdirSync(out, { recursive: true });
const manifestTheme = manifest.theme;
const STILL = "*,*::before,*::after{transition:none!important;animation:none!important}";
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Visible block classes on a page: what the site shows (opacity/visibility/display), by the block's first own class. */
// Plain text (not a function): tsx adds helpers to compiled functions that do not exist in the browser.
const visibility = `(() => {
  const own = (e) => [...e.classList].filter((c) => !/^(wp-|block-editor|is-|has-|kadence-column|kb-|kt-|inner-column|kadence-|rich-text|editor-|kit-)/.test(c) && !/\\d{3,}/.test(c));
  const res = {};
  for (const e of Array.from(document.querySelectorAll("[class]"))) {
    const cls = own(e).sort().join(".");
    if (!cls || cls in res) continue;
    const cs = getComputedStyle(e);
    const r = e.getBoundingClientRect();
    res[cls] = cs.opacity !== "0" && cs.visibility !== "hidden" && cs.display !== "none" && r.width > 0 && r.height > 0;
  }
  return res;
})()`;

const b = await puppeteer.launch({ executablePath: chromePath(), headless: true });
const p = await b.newPage();
await p.setViewport({ width: 1440, height: 1000 });
// "Leave page?" when the editor has changes: leave.
p.on("dialog", (d) => void d.accept().catch(() => {}));
await p.goto(`${DEV_URL}/wp-login.php`, { waitUntil: "networkidle2" });
await p.type("#user_login", "admin");
await p.type("#user_pass", "admin");
await Promise.all([p.waitForNavigation({ waitUntil: "networkidle2" }), p.click("#wp-submit")]);
// No welcome guide, no fullscreen surprises.
await p.evaluate(() => localStorage.clear());

const report: Record<string, unknown>[] = [];
for (const page of [...manifest.pages, ...(manifest.products ?? [])].filter((x) => !only.length || only.includes(x.key))) {
  const id = await devPageId(page.slug);
  if (!id) {
    console.log(`  ✗ ${page.key}: not in WordPress`);
    continue;
  }
  // Site (logged out, separate page).
  const site = await b.newPage();
  await site.setViewport({ width: 1440, height: 900 });
  await (await b.defaultBrowserContext()).overridePermissions(DEV_URL, []);
  await site.goto(`${DEV_URL}/${page.slug === "home" ? "" : page.slug + "/"}`, { waitUntil: "networkidle2", timeout: 90000 });
  await site.addStyleTag({ content: STILL + "#wpadminbar{display:none!important}html{margin-top:0!important}" });
  await site.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 500) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 20)); }
    window.scrollTo(0, 0);
  });
  await wait(600);
  const siteVis = (await site.evaluate(visibility)) as Record<string, boolean>;
  const contentBox = await site.evaluate(() => {
    const c = document.querySelector("#content") ?? document.body;
    const r = c.getBoundingClientRect();
    return { y: Math.round(r.top + scrollY), h: Math.round(r.height) };
  });
  const siteShot = await site.screenshot({ captureBeyondViewport: true, clip: { x: 0, y: contentBox.y, width: 1440, height: Math.min(contentBox.h, 12000) } });
  await site.close();

  // Editor.
  await p.setViewport({ width: 1440, height: 1000 });
  await p.goto("about:blank").catch(() => {});
  await p.goto(`${DEV_URL}/wp-admin/post.php?post=${id}&action=edit`, { waitUntil: "domcontentloaded", timeout: 120000 });
  await p.waitForSelector("iframe[name=editor-canvas]", { timeout: 120000 });
  let frame = p.frames().find((f) => f.name() === "editor-canvas")!;
  // Wait until the blocks stop changing.
  let last = -1;
  for (let i = 0; i < 40; i++) {
    await wait(1000);
    frame = p.frames().find((f) => f.name() === "editor-canvas")!;
    const n = await frame.evaluate(() => document.querySelectorAll(".block-editor-block-list__block").length).catch(() => 0);
    if (n > 0 && n === last) break;
    last = n;
  }
  // The child theme's own CSS on WordPress's editor screen (outside the canvas iframe).
  const leak = await p.evaluate((slug) => [...document.querySelectorAll("link[rel=stylesheet]")].filter((l) => (l as HTMLLinkElement).href.includes(`/themes/${slug}/`) && !/\/assets\/kit\/editor\./.test((l as HTMLLinkElement).href)).length, manifestTheme);
  await frame.addStyleTag({ content: STILL });
  const invalid = await frame.evaluate(() => document.querySelectorAll(".block-editor-warning").length);
  const blocks = await frame.evaluate(() => document.querySelectorAll(".block-editor-block-list__block").length);
  const edVis = (await frame.evaluate(visibility)) as Record<string, boolean>;
  const hidden = Object.keys(siteVis).filter((k) => siteVis[k] && edVis[k] === false);
  // Whole canvas: make the window as tall as the canvas content.
  const h = await frame.evaluate(() => document.querySelector(".is-root-container")?.getBoundingClientRect().height ?? document.body.scrollHeight);
  const tall = Math.min(Math.round(h) + 200, 12000);
  await p.setViewport({ width: 1440, height: tall });
  await wait(1500);
  const iframeEl = await p.$("iframe[name=editor-canvas]");
  const edShot = iframeEl ? await iframeEl.screenshot() : await p.screenshot();
  writeFileSync(join(out, `${page.key}-site.png`), siteShot);
  writeFileSync(join(out, `${page.key}-editor.png`), edShot);
  const ok = !leak && !invalid && !hidden.length;
  report.push({ page: page.key, blocks, invalid, leak, hidden });
  console.log(`  ${ok ? "✓" : "!"} ${page.key.padEnd(28)} ${blocks} blocks · invalid ${invalid} · site CSS on WP screen: ${leak ? "YES" : "no"} · hidden in editor: ${hidden.length ? hidden.slice(0, 6).join(", ") : "none"}`);
}
writeFileSync(join(out, "report.json"), JSON.stringify(report, null, 1));
await b.close();
