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
  /** Short prefix for the brand's shortcodes, Kadence block IDs and stored WordPress data, e.g. "mvx". */
  prefix: string;
  /** Page files that should not get Kadence code (default: none). */
  skipPages?: string[];
  /**
   * Body classes of the website's pages that must not reach WordPress, e.g. a class the site's own CSS uses to hide
   * Astra's header because the copied site printed its own (the theme's header is Astra's).
   */
  dropBodyClasses?: string[];
  /** Class of the header's dropdown panels when it does not start with "mega" (each becomes a mega menu). */
  navPanel?: string;
  /**
   * The site's own CSS resets every Section's inner box under a wrapper (e.g. `.vm-row .kt-inside-inner-col
   * {display:block}`, written for its own Kadence rows): the inner-box rules of classes on converted Sections
   * (vm:grid …) are then made strong enough to win over it.
   */
  strongInner?: boolean;
  /**
   * The site's CSS sets the grid of Kadence Rows it was written for (`.x.x.x > .kt-row-column-wrap
   * {grid-template-columns: …}`), over Kadence's own CSS for each Row: those declarations stay out of the "site"
   * layer, so they still win over Kadence's CSS for the Row's columns, as on the old site.
   */
  siteRowGrid?: boolean;
  /** Class of the site's main button, styled by Customize → Global → Buttons (default: btn-primary, btn-p …). */
  primaryButton?: string;
  /** Phone header: the header button also in the bar, beside the menu icon; the menu opens under the bar, not off-canvas. */
  phoneHeader?: { button?: boolean; menu?: "dropdown" };
  /**
   * The page that shows the design of a single blog post (not a page): only its article (the `content` element) is
   * converted, into theme/kadence-code/<site>/posts/<key>.html, for the post's body; its CSS and JS become the brand's
   * single.css / single.js, which the theme loads on every blog post, with the post layout (templates/single-post.php).
   */
  singlePost?: {
    page: string;
    content: string;
    /** More pages that are blog posts in the same design: only their article is converted (posts/<key>.html). */
    more?: string[];
    /** Element whose text is the post's category (a breadcrumb: the text after the last "/"), and its excerpt. */
    category?: string;
    excerpt?: string;
    /** The related-posts section (the theme prints its own): not part of the "Blog post end" pattern. */
    related?: string;
  };
  /**
   * Sections that are the same on several pages become one synced pattern each (edited once, for every page). false:
   * they stay normal blocks in every page, so all their text is edited right in the page (default true).
   * { parts }: only sections that are the same down to their questions, links and pictures, and the parts inside a
   * section with these classes (class → name of the pattern).
   */
  shareSections?: boolean | { parts: Record<string, string> };
  /**
   * Top-level titles only the header menu from before the conversion has. While the live header shows a menu with one of
   * them, the import puts the website's menu in its place; the old menu is kept (Appearance → Menus).
   */
  oldMenuItems?: string[];
  /**
   * Pictures of images/ that the live Media Library already has under another name: file name → its place in uploads
   * ("2026/07/logo-2-1.png"). They need no second upload; a file uploaded with its own name is still found first.
   */
  uploads?: Record<string, string>;
  /**
   * Sections use their own gap on tablets and phones too (default false: the values are written, but Kadence prints only
   * the desktop gap). Set it before a site is first converted; it changes the gaps of a site that is already live.
   */
  deviceGaps?: boolean;
  /**
   * WordPress addresses that differ from the file name: { changelog: "release-notes" } makes changelog.html the
   * page /release-notes/ (keeps a live site's URLs). Links to the file follow it.
   */
  slugs?: Record<string, string>;
  /**
   * Site images already in the WordPress Media Library under another name: path in the site → the file's address,
   * e.g. { "assets/img/parrot.png": "https://thegreyparrots.com/wp-content/uploads/2026/08/parrot1.png" }. The
   * pages and graphics use that address; the image is not one of the files to upload.
   */
  media?: Record<string, string>;
  /**
   * Brand assets as CatalogX has them: css/site.css + css/pages/<page>.css (and js/ the same), no css/<group>.css.
   * Stylesheets and scripts that several pages (not all) load are merged into site.css / site.js, in their order and
   * cascade layer. A script over 200 KB stays its own file, loaded only by its pages (default false: groups).
   */
  oneSiteFile?: boolean;
  /**
   * Stylesheets and scripts of a copied WordPress site that do not go into the theme, by a part of their path: what
   * WordPress, a plugin or the theme's global assets already load, e.g. "css/inline/astra-theme-css-" (the live
   * site's Astra Customizer CSS: Astra prints its own from Customize) or "plugins/vuloform/" (assets/vuloform/).
   */
  dropAssets?: string[];
  /** Links that are PHP printed as text in a copied site (href="?php echo esc_url( vf_docs_url() ); ?"): function → address. */
  phpLinks?: Record<string, string>;
  /**
   * Pages that are WooCommerce products in WordPress: page key → product slug. The build writes each one's block code,
   * changed by `code`, to theme/kadence-code/<site>/products/<slug>.html (the product's description) and not as a page;
   * links to it go to /product/<slug>/.
   */
  products?: { pages: Record<string, string>; code(code: string, slug: string): string };
  /** The site's own VuloForm form per page key, e.g. { "contact-us": 1 } = [vuloform id="1"]. Other pages: 0, chosen in the editor. */
  forms?: Record<string, number>;
}

export interface SiteConfig {
  /** Site name, e.g. "MultiVendorX". */
  name: string;
  /** Names used in src/header.html as {ON_name}. */
  navKeys: string[];
  /** Pages built from src/. Pages in the site folder that are not listed here are kept as they are. */
  pages(ctx: SiteContext): Page[];
  /**
   * The pages in the site folder are finished and are the source themselves (no src/): they are never written. `render`
   * gets a page's HTML from them, and the converter reads a copy with the inline CSS, JS and images as files
   * (tools/site/split-inline.ts).
   */
  finished?: boolean;
  /** `finished` sites: changes a stylesheet of the split copy (not the website's own file). */
  css?(source: string): string;
  /** Full HTML of one page. {i:name} icons are turned into SVG afterwards. */
  render(page: Page, ctx: SiteContext): string;
  /** Theme settings for this brand (theme/astra-child/brands/<site>/). */
  theme: ThemeOptions;
  /**
   * Which elements are graphics (UI mockups, dashboards, drawings). Each becomes its own Gutenberg block
   * with editable texts and colours. Simple selectors: ".class", "tag", "[attr]", "[attr=value]", combined
   * like "div.ui[aria-hidden]". Elements with data-graphic="name" are always graphics (and get that name).
   */
  graphics?: string[];
  /** Lists of blog cards: each becomes the theme's Blog Archive block, in the brand's own design (selectors as in graphics), per page key. */
  posts?: Record<string, string[]>;
  /**
   * Sections the theme draws itself from its own data, per page key: selector → theme block (blocks/<name>/), e.g.
   * { features: { ".flx": "features" } } makes the feature list the brand's Feature List block
   * (brands/<site>/features.json). The section's id and classes are kept on the block.
   * A shared block with settings: { block: "astra-child/release-notes", attrs: { url: "…" } }; attrs replace the id and classes.
   */
  blocks?: Record<string, Record<string, ThemeBlock>>;
}

export type ThemeBlock = string | { block: string; attrs?: Record<string, unknown> };

export const defineSite = (config: SiteConfig): SiteConfig => config;
