/**
 * Compares every page of a site in the local WordPress (npm run env:dev <site>) with the HTML site:
 *   - screenshots of both at 1440px (no animations), the share of pixels that differ, and the page heights
 *   - the page in the block editor: blocks WordPress marks as invalid ("unexpected content")
 * Screenshots: child-themes/<site>/dev-check/<page>-html.png, -wp.png, -editor.png. Report: report.json.
 *
 *   npm run env:check <site> [page …] [--width 1440] [--no-editor]
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import type { Browser, Page } from "puppeteer-core";
import { DIST, SITES } from "../lib/paths.ts";
import { log } from "../lib/log.ts";
import { chromePath } from "../kadence/capture.ts";
import { DEV_URL } from "./dev.ts";

const STILL = "*,*::before,*::after{transition:none!important;animation-duration:0s!important;animation-delay:0s!important;scroll-behavior:auto!important}#wpadminbar{display:none!important}html{margin-top:0!important}";

async function settle(page: Page) {
  await page.addStyleTag({ content: STILL });
  await page.evaluate(async () => {
    await document.fonts.ready;
    for (let y = 0; y < document.body.scrollHeight; y += 500) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 25));
    }
    window.scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 400));
  });
}

async function shot(b: Browser, url: string, file: string, width: number) {
  const page = await b.newPage();
  await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
  await page.setViewport({ width, height: 900 });
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(String((e as Error).message ?? e).slice(0, 200)));
  await page.goto(url, { waitUntil: "networkidle2", timeout: 90000 });
  await settle(page);
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  await page.screenshot({ path: file as `${string}.png`, fullPage: true });
  await page.close();
  return { height, errors };
}

/** Share of differing pixels between two PNGs (compared in a canvas, the shorter one padded). */
async function diff(b: Browser, a: string, c: string): Promise<number> {
  const page = await b.newPage();
  const data = (f: string) => "data:image/png;base64," + readFileSync(f).toString("base64");
  const r = await page.evaluate(
    async (x: string, y: string) => {
      const load = (src: string) => new Promise<HTMLImageElement>((ok) => { const i = new Image(); i.onload = () => ok(i); i.src = src; });
      const [i1, i2] = await Promise.all([load(x), load(y)]);
      const w = Math.max(i1.width, i2.width), h = Math.max(i1.height, i2.height);
      const px = (img: HTMLImageElement) => { const cv = document.createElement("canvas"); cv.width = w; cv.height = h; const g = cv.getContext("2d")!; g.fillStyle = "#fff"; g.fillRect(0, 0, w, h); g.drawImage(img, 0, 0); return g.getImageData(0, 0, w, h).data; };
      const d1 = px(i1), d2 = px(i2);
      let bad = 0;
      for (let k = 0; k < d1.length; k += 4) if (Math.abs(d1[k] - d2[k]) + Math.abs(d1[k + 1] - d2[k + 1]) + Math.abs(d1[k + 2] - d2[k + 2]) > 60) bad++;
      return bad / (w * h);
    },
    data(a),
    data(c),
  );
  await page.close();
  return r;
}

async function editor(b: Browser, slug: string, file: string) {
  const page = await b.newPage();
  await page.setViewport({ width: 1440, height: 900 });
  const res0 = await fetch(`${DEV_URL}/wp-json/wp/v2/pages?slug=${encodeURIComponent(slug)}&_fields=id`);
  const id = ((await res0.json()) as { id: number }[])[0]?.id;
  if (!id) return { invalid: -1, blocks: 0, bad: [] as string[] };
  await page.goto(`${DEV_URL}/wp-admin/post.php?post=${id}&action=edit`, { waitUntil: "networkidle2", timeout: 120000 });
  await page.waitForFunction(() => (window as any).wp?.data?.select("core/block-editor")?.getBlocks().length > 0, { timeout: 120000 });
  await page.evaluate(() => {
    const d = (window as any).wp.data;
    d.dispatch("core/preferences")?.set("core/edit-post", "welcomeGuide", false);
    d.dispatch("core/preferences")?.set("core", "welcomeGuide", false);
  });
  await new Promise((r) => setTimeout(r, 4000));
  const res = await page.evaluate(() => {
    const all: any[] = [];
    const walk = (bs: any[]) => bs.forEach((x) => { all.push(x); walk(x.innerBlocks); });
    walk((window as any).wp.data.select("core/block-editor").getBlocks());
    const bad = all.filter((x) => !x.isValid).map((x) => `${x.name} ${x.attributes.uniqueID ?? ""}`);
    return { invalid: bad.length, blocks: all.length, bad: bad.slice(0, 5) };
  });
  const frame = page.frames().find((f) => f.name() === "editor-canvas");
  if (frame) {
    const h = await frame.evaluate(() => document.documentElement.scrollHeight);
    await page.setViewport({ width: 1440, height: Math.min(h + 160, 16000) });
    await new Promise((r) => setTimeout(r, 2500));
  }
  await page.screenshot({ path: file as `${string}.png` });
  await page.close();
  return res;
}

export async function devCheck(site: string, only: string[], width = 1440, withEditor = true) {
  const manifest = JSON.parse(readFileSync(join(DIST, site, "kadence", "manifest.json"), "utf8"));
  const out = join(DIST, site, "dev-check");
  mkdirSync(out, { recursive: true });
  const { default: puppeteer } = await import("puppeteer-core");
  const b = await puppeteer.launch({ executablePath: chromePath(), headless: true });
  log.step(`Check · ${site} (${DEV_URL})`);
  if (withEditor) {
    const login = await b.newPage();
    await login.goto(`${DEV_URL}/wp-login.php`, { waitUntil: "networkidle2" });
    await login.type("#user_login", "admin");
    await login.type("#user_pass", "admin");
    await Promise.all([login.waitForNavigation({ waitUntil: "networkidle2" }), login.click("#wp-submit")]);
    await login.close();
  }
  const report: Record<string, unknown>[] = [];
  for (const p of manifest.pages as { key: string; slug: string; frontPage?: boolean }[]) {
    if (only.length && !only.includes(p.key)) continue;
    const file = p.key === "home" ? "index.html" : `${p.key}.html`;
    const html = await shot(b, pathToFileURL(join(SITES, site, file)).href, join(out, `${p.key}-html.png`), width);
    const wp = await shot(b, p.frontPage ? `${DEV_URL}/` : `${DEV_URL}/${p.slug}/`, join(out, `${p.key}-wp.png`), width);
    const d = await diff(b, join(out, `${p.key}-html.png`), join(out, `${p.key}-wp.png`));
    const ed = withEditor ? await editor(b, p.slug, join(out, `${p.key}-editor.png`)) : undefined;
    const row = { page: p.key, diff: Math.round(d * 1000) / 10, htmlHeight: html.height, wpHeight: wp.height, jsErrors: wp.errors, editor: ed };
    report.push(row);
    const ok = d < 0.05 && Math.abs(html.height - wp.height) < 40 && (!ed || ed.invalid === 0);
    (ok ? log.ok : log.warn)(`${p.key.padEnd(28)} ${String(row.diff).padStart(5)}% differ · height ${html.height} → ${wp.height}${ed ? ` · editor ${ed.blocks} blocks, ${ed.invalid} invalid` : ""}${wp.errors.length ? ` · JS: ${wp.errors[0]}` : ""}`);
  }
  await b.close();
  writeFileSync(join(out, "report.json"), JSON.stringify(report, null, 2) + "\n");
  log.info(`screenshots and report.json → child-themes/${site}/dev-check/`);
}
