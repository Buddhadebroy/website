/** One page of a static site. */
export interface Page {
  /** Output file in the site folder, e.g. "pricing.html". */
  file: string;
  /** Source name: src/pages/<src>.html (or a generated page). */
  src: string;
  title: string;
  desc: string;
  /** Header nav item to mark as active ("" for none). */
  nav: string;
}

/** Helpers every site config gets while building. */
export interface SiteContext {
  /** Absolute path of the site folder (e.g. /work/multivendorx). */
  dir: string;
  /** Read a file inside the site's src/ folder. */
  read(path: string): string;
  /** Does a file exist inside src/? */
  exists(path: string): boolean;
  /** Files (sorted) inside a src/ sub-folder. */
  list(folder: string): string[];
  /** First 8 hex chars of the md5 of a file in the site folder (cache busting). */
  ver(path: string): string;
  /** src/header.html with {ON_key} set for the active nav item. */
  header(nav: string): string;
}

export interface ThemeOptions {
  /** Theme folder and zip name, e.g. "multivendorx-astra-child". */
  slug: string;
  /** Short prefix for PHP functions, CSS classes and block attributes, e.g. "mvx". */
  prefix: string;
  /** Theme name shown in WordPress. */
  name: string;
  version: string;
  textDomain: string;
  description?: string;
  author?: string;
  /** Page files that should not get Kadence code (default: none). */
  skipPages?: string[];
}

export interface SiteConfig {
  /** Site name, e.g. "MultiVendorX". */
  name: string;
  /** Names used in src/header.html as {ON_name}. */
  navKeys: string[];
  /** Pages built from src/. Pages in the site folder that are not listed here are kept as they are. */
  pages(ctx: SiteContext): Page[];
  /** Full HTML of one page. {i:name} icons are turned into SVG afterwards. */
  render(page: Page, ctx: SiteContext): string;
  /** Child theme settings. */
  theme: ThemeOptions;
  /**
   * Which elements are graphics (UI mockups, dashboards, drawings). Each becomes its own Gutenberg block
   * with editable texts and colours. Simple selectors: ".class", "tag", "[attr]", "[attr=value]", combined
   * like "div.ui[aria-hidden]". Elements with data-graphic="name" are always graphics (and get that name).
   */
  graphics?: string[];
}

export const defineSite = (config: SiteConfig): SiteConfig => config;
