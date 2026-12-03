/**
 * Sections that are exactly the same on two or more pages → one synced pattern, used on every one of those pages.
 * Edit the pattern once (Appearance → Patterns) and every page changes.
 *
 * In the page code such a section is `<!-- wp:block {"kitShared":"<key>"} /-->`. The theme creates the synced pattern
 * from data/shared/<key>.html when it is activated and fills in the pattern's ID (theme/astra-child/inc/kit.php), on the site and in
 * the editor, so the page code can be pasted as it is.
 *
 * "The same" = the same block code once the block IDs (<prefix><6 hex>_<4 hex>, different on every page) are left
 * out. The pattern keeps the code of the first page that has the section.
 */

export interface SharedSection {
  title: string;
  /** Page keys that use it, in page order. */
  pages: string[];
  code: string;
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

/**
 * @param pages page key → block code (in page order)
 * @returns the pages' code with the shared sections replaced, and the shared sections by key
 */
export function shareSections(pages: Map<string, string>, prefix: string): { pages: Map<string, string>; shared: Record<string, SharedSection> } {
  const ids = new RegExp(`${prefix}_?[0-9a-f]{6}_[0-9a-f]{4}`, "g");
  const norm = (c: string) => c.replace(ids, "ID");
  // Normalized section → where it is.
  const where = new Map<string, { page: string; code: string }[]>();
  for (const [page, code] of pages) {
    for (const s of sections(code)) {
      // The block that carries the page key must stay in the page (the theme finds the page by it).
      if (s.includes('"kitPage"') || s.length < 400) continue;
      const k = norm(s);
      if (!where.has(k)) where.set(k, []);
      where.get(k)!.push({ page, code: s });
    }
  }
  const shared: Record<string, SharedSection> = {};
  const out = new Map(pages);
  for (const list of where.values()) {
    const onPages = [...new Set(list.map((x) => x.page))];
    if (onPages.length < 2) continue;
    const first = list[0].code;
    const heading = /<h[1-6][^>]*>([^]*?)<\/h[1-6]>/.exec(first);
    const cls = /"className":"([^"]*)"/.exec(first)?.[1].split(/\s+/).find((c) => !/^kit-/.test(c));
    // Its heading, else its first words, else its class ("np-snav" → "Np snav section").
    const words = text(first).split(" ").slice(0, 6).join(" ");
    const title = (heading ? text(heading[1]) : "") || words || (cls ? `${cls.replace(/[-_]+/g, " ").replace(/^./, (c) => c.toUpperCase())} section` : "Section");
    let key = slug(heading ? text(heading[1]) : words || cls || title);
    while (shared[key]) key += "-2";
    shared[key] = { title: title.slice(0, 70), pages: onPages, code: first };
    for (const { page, code } of list) out.set(page, out.get(page)!.replace(code, `<!-- wp:block {"kitShared":"${key}"} /-->`));
  }
  return { pages: out, shared };
}
