/**
 * Sections with the same design on two or more pages → one synced pattern, used on every one of those pages
 * (a pricing table on the home and pricing pages, the band before the footer …). Sections are also found inside
 * layout blocks (Row, Column, Section, Group), so a pricing table inside a page's own wrapper still counts.
 * Edit the pattern once (Appearance → Patterns) and every page changes.
 *
 * In the page code such a section is `<!-- wp:block {"kitShared":"<key>"} /-->`. The theme creates the synced pattern
 * from data/shared/<key>.html when it is activated and fills in the pattern's ID (theme/astra-child/inc/kit.php), on the site and in
 * the editor, so the page code can be pasted as it is.
 *
 * "The same design" = the same blocks with the same classes, and the same block code once the block IDs (<prefix><6 hex>_<4 hex>,
 * different on every page) are left out, or text that differs by less than 3 %. The pattern keeps the text of the
 * first page that has the section. Same-design sections with different content (each page's own FAQ) stay in the pages.
 *
 * With theme.shareSections = { parts } "the same" is strict: whole sections (and the parts listed by class) whose block code
 * is the same, so also the FAQ questions, links and pictures in the blocks' settings.
 */

export interface SharedSection {
  title: string;
  /** Page keys that use it, in page order. */
  pages: string[];
  code: string;
  /** Strict mode: the page whose CSS the editor loads when the pattern is opened on its own (inc/class-brand.php). */
  page?: string;
}

const COMMENT = /<!-- (\/?)wp:([\w/-]+)(.*?)(\/?)-->/g;

/** Top-level blocks of some block code. */
function tops(code: string): string[] {
  const out: string[] = [];
  let depth = 0;
  let start = 0;
  for (const m of code.matchAll(COMMENT)) {
    const [whole, close, , , self] = m;
    if (close) {
      depth--;
      if (depth === 0) out.push(code.slice(start, m.index! + whole.length));
      continue;
    }
    if (depth === 0) {
      start = m.index!;
      if (self) {
        out.push(whole);
        continue;
      }
    }
    if (!self) depth++;
  }
  return out;
}

/** A page's sections: its top-level blocks, or the children of the one block that wraps the whole page. */
function sections(code: string): string[] {
  let list = tops(code);
  for (let i = 0; i < 3 && list.length === 1; i++) {
    const w = list[0];
    const next = tops(w.slice(w.indexOf("-->") + 3, w.lastIndexOf("<!-- /")));
    if (next.length <= 1) break;
    list = next;
  }
  return list;
}

const text = (html: string) => html.replace(/<!--[^]*?-->/g, "").replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/&#?\w+;/g, " ").replace(/\s+/g, " ").trim();
const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) || "section";

/** The block's name and inner block code. */
function parts(block: string): { name: string; inner: string } {
  const name = /^<!-- wp:([\w/-]+)/.exec(block)?.[1] ?? "";
  const end = block.lastIndexOf("<!-- /");
  return { name, inner: end > 0 ? block.slice(block.indexOf("-->") + 3, end) : "" };
}

/** Blocks whose children may be any block, so a child can become a pattern reference where it stands. */
const LAYOUT = new Set(["kadence/rowlayout", "kadence/column", "kadence/section", "core/group", "core/columns", "core/column"]);

/**
 * A section, and the sections inside it: a block that sits directly in a layout block, has a heading, is not small,
 * and is not one of several same-design cards next to each other (a card of a grid stays in the page).
 */
function units(section: string, out: string[] = [], top = true): string[] {
  if (top || (section.length >= 1500 && /<h[1-4][\s>]/.test(section) && text(section).length >= 80)) out.push(section);
  const { name, inner } = parts(section);
  if (!LAYOUT.has(name)) return out;
  const kids = tops(inner);
  const designs = kids.map(design);
  kids.forEach((c, i) => {
    if (designs.filter((d) => d === designs[i]).length > 1) return;
    units(c, out, false);
  });
  return out;
}

const classes = (block: string) => (/"className":"([^"]*)"/.exec(block.slice(0, block.indexOf("-->")))?.[1] ?? "").split(/\s+/);

/** Strict mode: the section itself, and the blocks inside it with one of the classes in `parts` (never a Row's column). */
function namedParts(block: string, parts_: Record<string, string>, out: string[] = [block]): string[] {
  const { name, inner } = parts(block);
  if (!LAYOUT.has(name)) return out;
  for (const c of tops(inner)) {
    if (name !== "kadence/rowlayout" && classes(c).some((x) => x in parts_)) out.push(c);
    namedParts(c, parts_, out);
  }
  return out;
}

/** The design of some block code: its block names and classes, in order (no text, no IDs). */
const design = (code: string) =>
  [...code.matchAll(/<!-- wp:([\w/-]+)(?: (\{[^]*?\}))? \/?-->/g)].map((m) => m[1] + (/"className":"([^"]*)"/.exec(m[2] ?? "")?.[1] ?? "")).join("|");

/** Share of the words of a that b also has, the smaller of the two directions. */
function similar(a: string, b: string): number {
  const wa = text(a).split(" ");
  const wb = text(b).split(" ");
  const has = (list: string[], set: Set<string>) => list.filter((w) => set.has(w)).length / Math.max(list.length, 1);
  return Math.min(has(wa, new Set(wb)), has(wb, new Set(wa)));
}

/** Sections with the same design whose text differs by less than this are one pattern too (with the first page's text). */
const SAME_TEXT = 0.97;

/**
 * @param pages page key → block code (in page order)
 * @param strict strict mode: the classes of parts inside a section that count too → the pattern's name
 * @returns the pages' code with the shared sections replaced, and the shared sections by key
 */
export function shareSections(pages: Map<string, string>, prefix: string, strict?: Record<string, string>): { pages: Map<string, string>; shared: Record<string, SharedSection> } {
  const ids = new RegExp(`${prefix}_?[0-9a-f]{6}_[0-9a-f]{4}`, "g");
  const norm = (c: string) => c.replace(ids, "ID");
  // Every section, and every block inside one that sits in a layout block, grouped by design.
  const byDesign = new Map<string, { page: string; code: string }[]>();
  for (const [page, code] of pages) {
    for (const s of sections(code)) {
      for (const u of strict ? namedParts(s, strict) : units(s)) {
        // The block that carries the page key must stay in the page (the theme finds the page by it).
        if (u.includes('"kitPage"') || u.length < 400) continue;
        const k = strict ? norm(u) : design(u);
        if (!byDesign.has(k)) byDesign.set(k, []);
        byDesign.get(k)!.push({ page, code: u });
      }
    }
  }
  // Within one design: the copies with the same code, or nearly the same text, as the first of them.
  const groups: { page: string; code: string }[][] = [];
  for (const list of byDesign.values()) {
    let rest = list;
    while (rest.length > 1) {
      const first = rest[0];
      const same = rest.filter((x) => x === first || norm(x.code) === norm(first.code) || similar(x.code, first.code) >= SAME_TEXT);
      if (new Set(same.map((x) => x.page)).size > 1) groups.push(same);
      rest = rest.filter((x) => !same.includes(x));
    }
  }
  // Largest first: a block inside one that is already a pattern is not shared again.
  groups.sort((a, b) => b[0].code.length - a[0].code.length);
  const shared: Record<string, SharedSection> = {};
  const out = new Map(pages);
  for (const list of groups) {
    const live = list.filter(({ page, code }) => out.get(page)!.includes(code));
    const onPages = [...new Set(live.map((x) => x.page))];
    if (onPages.length < 2) continue;
    const first = live[0].code;
    const heading = /<h[12][^>]*>([^]*?)<\/h[12]>/.exec(first);
    const cls = /"className":"([^"]*)"/.exec(first)?.[1].split(/\s+/).find((c) => !/^kit-/.test(c));
    // Its heading (h1/h2), else its class ("price-shell" → "Price shell section"), else its first words.
    const words = text(first).split(" ").slice(0, 6).join(" ");
    const named = cls ? `${cls.replace(/[-_]+/g, " ").replace(/^./, (c) => c.toUpperCase())} section` : "";
    const part = strict && classes(first).find((c) => c in strict);
    let title = (part && strict[part]) || (heading ? text(heading[1]) : "") || named || words || "Section";
    let key = slug(part ? strict[part] : heading ? text(heading[1]) : cls || words || title);
    const titles = Object.values(shared).map((x) => x.title);
    for (let n = 2; titles.includes(title.slice(0, 70)); n++) title = `${title.replace(/ \(\d+\)$/, "")} (${n})`;
    while (shared[key]) key += "-2";
    shared[key] = { title: title.slice(0, 70), pages: onPages, code: first, ...(strict && { page: onPages[0] }) };
    for (const { page, code } of live) out.set(page, out.get(page)!.replace(code, `<!-- wp:block {"kitShared":"${key}"} /-->`));
  }
  return { pages: out, shared };
}
