import { existsSync, readdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import type { SiteConfig } from "./types.ts";

/** Repository root (the folder that holds tools/). */
export const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..", "..");
/** The converter (this folder). */
export const KIT = join(ROOT, "tools");
/**
 * What the user gets, one folder per site: delivery/<site>/<slug>-<version>.zip, kadence/<page>.html, GUIDE.md.
 * Internal build files (manifest, capture cache, theme staging, dev checks) are in delivery/<site>/.build/.
 */
export const DIST = join(ROOT, "delivery");
/** Internal build files of a site. */
export const buildDir = (site: string) => join(DIST, site, ".build");
/** The websites (GitHub Pages publishes this folder). */
export const SITES = join(ROOT, "websites");
/** Brand source files (logos, website images, design-token notes) — see tools/lib/brands.ts. */
export const COMPANY_ASSETS = join(ROOT, "CompanyAssets");

/** Folders in websites/ that have a site.config.ts. */
export function listSites(): string[] {
  return readdirSync(SITES, { withFileTypes: true })
    .filter((d) => d.isDirectory() && existsSync(join(SITES, d.name, "site.config.ts")))
    .map((d) => d.name)
    .sort();
}

export async function loadSite(site: string): Promise<SiteConfig> {
  const file = join(SITES, site, "site.config.ts");
  if (!existsSync(file)) {
    throw new Error(`No site "${site}". Sites: ${listSites().join(", ") || "none"}`);
  }
  const mod = await import(pathToFileURL(file).href);
  return mod.default as SiteConfig;
}
