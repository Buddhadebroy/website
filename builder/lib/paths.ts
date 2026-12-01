import { existsSync, readdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import type { SiteConfig } from "./types.ts";

/** Repository root (the folder that holds builder/). */
export const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..", "..");
export const KIT = join(ROOT, "builder");
/** Built child theme zips and Kadence code. */
export const DIST = join(ROOT, "child-themes");
/** The websites (GitHub Pages publishes this folder). */
export const SITES = join(ROOT, "websites");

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
