/**
 * Builds a static site from its src/ folder (replaces the old src/build.py).
 * Pages are written into the site folder, so GitHub Pages URLs stay the same.
 */
import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { SITES, loadSite } from "../lib/paths.ts";
import { log } from "../lib/log.ts";
import { syncBrandAssets } from "./sync-assets.ts";
import type { SiteContext } from "../lib/types.ts";

/** {i:name} → inline SVG that uses the icon sprite. */
export const icon = (html: string) =>
  html.replace(/\{i:([\w-]+)\}/g, '<svg class="i" aria-hidden="true"><use href="#$1"/></svg>');

export function siteContext(site: string, navKeys: string[]): SiteContext {
  const dir = join(SITES, site);
  const src = join(dir, "src");
  const read = (p: string) => readFileSync(join(src, p), "utf8");
  return {
    dir,
    read,
    exists: (p) => existsSync(join(src, p)),
    list: (folder) => readdirSync(join(src, folder)).sort(),
    ver: (p) => createHash("md5").update(readFileSync(join(dir, p))).digest("hex").slice(0, 8),
    header(nav) {
      let h = read("header.html");
      for (const k of navKeys) h = h.split(`{ON_${k}}`).join(k === nav ? "on" : "");
      return h;
    },
  };
}

/** Build all pages of a site, or only the ones named in `only` (by src name). */
export async function buildSite(site: string, only: string[] = []): Promise<string[]> {
  syncBrandAssets(site);
  const config = await loadSite(site);
  const ctx = siteContext(site, config.navKeys);
  log.step(`HTML · ${config.name}`);
  const built: string[] = [];
  for (const page of config.pages(ctx)) {
    const names = [page.src, page.src.replace(/^mod:/, ""), page.file.replace(/\.html$/, "")];
    if (only.length && !names.some((n) => only.includes(n))) continue;
    writeFileSync(join(ctx.dir, page.file), icon(config.render(page, ctx)));
    built.push(page.file);
  }
  log.ok(`${built.length} pages → websites/${site}/`);
  return built;
}
