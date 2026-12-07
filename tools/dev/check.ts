/**
 * Compares every page of a site in the local WordPress (npm run env:dev <site>) with the HTML site:
 *   - screenshots of both at 1440px (no animations), the share of pixels that differ, and the page heights
 *   - the page in the block editor: blocks WordPress marks as invalid ("unexpected content")
 * Screenshots: theme/kadence-code/<site>/.build/dev-check/<page>-html.png, -wp.png, -editor.png. Report: report.json.
 *
 *   npm run env:check <site> [page …] [--width 1440] [--no-editor]
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import type { Browser, Page } from "puppeteer-core";
import { SITES, THEME, THEME_SLUG, buildDir } from "../lib/paths.ts";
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
  const t0 = Date.now(); const tick = (s: string) => process.env.CHECK_DEBUG && console.log(`  ${s} ${Date.now() - t0}ms`);
  const page = await b.newPage();
  await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
  await page.setViewport({ width, height: 900 });
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(String((e as Error).message ?? e).slice(0, 200)));
  await page.goto(url, { waitUntil: "networkidle2", timeout: 90000 });
  tick("loaded");
  await settle(page);
  tick("settled");
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  await page.screenshot({ path: file as `${string}.png`, fullPage: true });
  tick("shot");
  // A quarter-size copy for the pixel comparison (same layout, device pixel ratio 0.25).
  await page.setViewport({ width, height: 900, deviceScaleFactor: 0.25 });
  const small = Buffer.from(await page.screenshot({ fullPage: true, encoding: "binary" }));
  await page.close();
  return { height, errors, small };
}

/** Share of differing pixels between two PNGs (compared in a canvas, the shorter one padded). */
async function diff(b: Browser, a: Buffer, c: Buffer): Promise<number> {
  const page = await b.newPage();
  await page.evaluate("window.__name = (f) => f");
  const url = (x: Buffer) => "data:image/png;base64," + x.toString("base64");
  const r = await page.evaluate(
    async (x: string, y: string) => {
      const load = (src: string) => new Promise<HTMLImageElement>((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
      const [i1, i2] = await Promise.all([load(x), load(y)]);
      const w = Math.max(i1.width, i2.width), h = Math.max(i1.height, i2.height);
      const px = (img: HTMLImageElement) => { const cv = document.createElement("canvas"); cv.width = w; cv.height = h; const g = cv.getContext("2d")!; g.fillStyle = "#fff"; g.fillRect(0, 0, w, h); g.drawImage(img, 0, 0); return g.getImageData(0, 0, w, h).data; };
      const d1 = px(i1), d2 = px(i2);
      let bad = 0;
      for (let n = 0; n < d1.length; n += 4) if (Math.abs(d1[n] - d2[n]) + Math.abs(d1[n + 1] - d2[n + 1]) + Math.abs(d1[n + 2] - d2[n + 2]) > 60) bad++;
      return bad / (w * h);
    },
    url(a),
    url(c),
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
  // The editor never goes network-idle (heartbeat): wait for its blocks instead.
  await page.goto(`${DEV_URL}/wp-admin/post.php?post=${id}&action=edit`, { waitUntil: "load", timeout: 120000 });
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
    await page.setViewport({ width: 1440, height: Math.min(h + 160, 10000) });
    await new Promise((r) => setTimeout(r, 2500));
  }
  await page.screenshot({ path: file as `${string}.png` }).catch(() => log.info(`  (no editor screenshot for ${slug})`));
  await page.close();
  return res;
}

/**
 * The test site must run the current theme: the installed style.css version must be the one in theme/astra-child/.
 * An older install (or single files copied into the container) would make the comparison meaningless.
 */
async function assertCurrentTheme() {
  const want = /^Version:\s*(\S+)/m.exec(readFileSync(join(THEME, "style.css"), "utf8"))?.[1];
  const res = await fetch(`${DEV_URL}/wp-content/themes/${THEME_SLUG}/style.css`).catch(() => null);
  const have = res && res.ok ? /^Version:\s*(\S+)/m.exec(await res.text())?.[1] : undefined;
  if (want && have !== want) {
    throw new Error(`${DEV_URL} runs Astra Child ${have ?? "(none)"}, the theme is ${want}: install the current theme first (tools/cli.ts dev <site>).`);
  }
}

export async function devCheck(site: string, only: string[], width = 1440, withEditor = true) {
  await assertCurrentTheme();
  const manifest = JSON.parse(readFileSync(join(buildDir(site), "manifest.json"), "utf8"));
  const out = join(buildDir(site), "dev-check");
  mkdirSync(out, { recursive: true });
  const { default: puppeteer } = await import("puppeteer-core");
  const b = await puppeteer.launch({ executablePath: chromePath(), headless: true });
  // tsx adds __name() to named functions; they also run inside the pages (page.evaluate).
  b.on("targetcreated", async (t) => {
    const p = await t.page().catch(() => null);
    await p?.evaluateOnNewDocument("window.__name = (f) => f").catch(() => {});
  });
  try {
  log.step(`Check · ${site} (${DEV_URL})`);
  if (withEditor) {
    const login = await b.newPage();
    await login.goto(`${DEV_URL}/wp-login.php`, { waitUntil: "networkidle2" });
    await login.type("#user_login", "admin");
    await login.type("#user_pass", "admin");
    await Promise.all([login.waitForNavigation({ waitUntil: "load" }), login.click("#wp-submit")]);
    await login.close();
  }
  const report: Record<string, unknown>[] = [];
  for (const p of manifest.pages as { key: string; slug: string; frontPage?: boolean }[]) {
    if (only.length && !only.includes(p.key)) continue;
    const file = p.key === "home" ? "index.html" : `${p.key}.html`;
    const html = await shot(b, pathToFileURL(join(SITES, site, file)).href, join(out, `${p.key}-html.png`), width);
    const wp = await shot(b, p.frontPage ? `${DEV_URL}/` : `${DEV_URL}/${p.slug}/`, join(out, `${p.key}-wp.png`), width);
    const d = await diff(b, html.small, wp.small);
    let ed: Awaited<ReturnType<typeof editor>> | undefined;
    if (withEditor) {
      try {
        ed = await editor(b, p.slug, join(out, `${p.key}-editor.png`));
      } catch (e) {
        ed = { invalid: -1, blocks: 0, bad: [`editor did not load: ${(e as Error).message}`] };
      }
    }
    const row = { page: p.key, diff: Math.round(d * 1000) / 10, htmlHeight: html.height, wpHeight: wp.height, jsErrors: wp.errors, editor: ed };
    report.push(row);
    const ok = d < 0.05 && Math.abs(html.height - wp.height) < 40 && (!ed || ed.invalid === 0);
    (ok ? log.ok : log.warn)(`${p.key.padEnd(28)} ${String(row.diff).padStart(5)}% differ · height ${html.height} → ${wp.height}${ed ? ` · editor ${ed.blocks} blocks, ${ed.invalid} invalid` : ""}${wp.errors.length ? ` · JS: ${wp.errors[0]}` : ""}`);
  }
  writeFileSync(join(out, "report.json"), JSON.stringify(report, null, 2) + "\n");
  log.info(`screenshots and report.json → theme/kadence-code/${site}/.build/dev-check/`);
  } finally {
    await b.close();
  }
}
