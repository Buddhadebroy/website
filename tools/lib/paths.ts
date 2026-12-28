import { existsSync, readdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import type { SiteConfig } from "./types.ts";

/** Repository root (the folder that holds tools/). */
export const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..", "..");
/** The converter (this folder). */
export const KIT = join(ROOT, "tools");
/** The theme source (theme/astra-child/): one Astra child theme for every brand. */
export const THEME = join(ROOT, "theme", "astra-child");
/** The theme's folder and zip name in WordPress (wp-content/themes/astra-child/). */
export const THEME_SLUG = "astra-child";
/** The installable theme zip: theme/astra-child.zip. */
export const THEME_ZIP = join(ROOT, "theme", `${THEME_SLUG}.zip`);
/**
 * The Kadence code, one folder per brand: theme/kadence-code/<site>/<page>.html, mega-menus/<name>.html, GUIDE.md.
 * Internal build files (manifest, capture cache, dev checks) are in theme/kadence-code/<site>/.build/.
 */
export const DIST = join(ROOT, "theme", "kadence-code");
/**
 * A site's pattern code (footer, mega/<key>, shared/<key>, insert/<name> .html): theme/kadence-code/<site>/patterns/.
 * Not in the theme: it travels in the site's import file ("patterns" part), which the local WordPress imports too.
 */
export const patternsDir = (site: string) => join(DIST, site, "patterns");
/** Internal build files of a site. */
export const buildDir = (site: string) => join(DIST, site, ".build");
/** The websites (GitHub Pages publishes this folder). */
export const SITES = join(ROOT, "website");
/**
 * The pages and assets the converter reads: website/<site>/, or for a site whose finished pages are its source
 * (site.config.ts `finished`) their split copy, which `buildSite` writes (site/split-inline.ts).
 */
export const splitDir = (site: string) => join(buildDir(site), "site");
export const siteDir = (site: string) => (existsSync(join(splitDir(site), "index.html")) ? splitDir(site) : join(SITES, site));
/** Brand source files (logos, website images, design-token notes) — see tools/lib/brands.ts. */
export const COMPANY_ASSETS = join(ROOT, "CompanyAssets");

/** Folders in website/ that have a site.config.ts. */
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
