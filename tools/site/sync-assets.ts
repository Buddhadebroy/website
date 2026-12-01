/**
 * Copies a site's images in from CompanyAssets before each build, so CompanyAssets/<Brand>/ is the only place
 * logos and website images are hand-maintained — websites/<site>/assets/img/ is build output, not a second copy.
 *
 *   CompanyAssets/<Brand>/Logo/*            (except Logo/source/) → websites/<site>/assets/img/logo/
 *   CompanyAssets/<Brand>/Website/*         (except Website/font-and-color/) → websites/<site>/assets/img/
 */
import { cpSync, existsSync, mkdirSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { COMPANY_ASSETS, SITES } from "../lib/paths.ts";
import { BRANDS } from "../lib/brands.ts";
import { log } from "../lib/log.ts";

function copyExcept(from: string, to: string, skip: string[]) {
  if (!existsSync(from)) return;
  mkdirSync(to, { recursive: true });
  for (const entry of readdirSync(from)) {
    if (skip.includes(entry)) continue;
    cpSync(join(from, entry), join(to, entry), { recursive: true });
  }
}

/** Sync one site's images from its CompanyAssets brand folder. No-op if either side doesn't exist. */
export function syncBrandAssets(site: string): void {
  const brand = BRANDS[site];
  if (!brand) return;
  const brandDir = join(COMPANY_ASSETS, brand);
  const siteDir = join(SITES, site);
  if (!existsSync(brandDir) || !existsSync(siteDir)) return;

  copyExcept(join(brandDir, "Logo"), join(siteDir, "assets", "img", "logo"), ["source"]);
  copyExcept(join(brandDir, "Website"), join(siteDir, "assets", "img"), ["font-and-color"]);
  log.ok(`Assets · ${brand} → websites/${site}/assets/img/`);
}
