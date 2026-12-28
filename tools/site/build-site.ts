/**
 * Builds a static site from its src/ folder (replaces the old src/build.py).
 * Pages are written into the site folder, so GitHub Pages URLs stay the same.
 */
import { createHash } from "node:crypto";
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { SITES, loadSite, splitDir } from "../lib/paths.ts";
import { log } from "../lib/log.ts";
import { syncBrandAssets } from "./sync-assets.ts";
import { inlineSplitter } from "./split-inline.ts";
import type { SiteConfig, SiteContext } from "../lib/types.ts";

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
  const config = await loadSite(site);
  const ctx = siteContext(site, config.navKeys);
  if (config.finished) return splitSite(site, config, ctx);
  syncBrandAssets(site);
  log.step(`HTML · ${config.name}`);
  const built: string[] = [];
  for (const page of config.pages(ctx)) {
    const names = [page.src, page.src.replace(/^mod:/, ""), page.file.replace(/\.html$/, "")];
    if (only.length && !names.some((n) => only.includes(n))) continue;
    writeFileSync(join(ctx.dir, page.file), icon(config.render(page, ctx)));
    built.push(page.file);
  }
  log.ok(`${built.length} pages → website/${site}/`);
  return built;
}

/** A site whose finished pages are the source: their split copy for the converter. website/<site>/ is only read. */
function splitSite(site: string, config: SiteConfig, ctx: SiteContext): string[] {
  log.step(`HTML · ${config.name} (finished pages)`);
  const dir = splitDir(site);
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
  cpSync(join(ctx.dir, "assets"), join(dir, "assets"), { recursive: true });
  const split = inlineSplitter(dir);
  const built = config.pages(ctx).map((page) => {
    writeFileSync(join(dir, page.file), split(config.render(page, ctx), page.src));
    return page.file;
  });
  const styles = join(dir, "assets", "css");
  if (config.css) for (const f of readdirSync(styles).filter((x) => x.endsWith(".css"))) writeFileSync(join(styles, f), config.css(readFileSync(join(styles, f), "utf8")));
  log.ok(`${built.length} pages read from website/${site}/ (not changed)`);
  return built;
}
