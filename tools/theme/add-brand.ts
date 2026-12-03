/**
 * Adds a brand's runtime to the Universal Astra Child theme, from a brand that is already integrated:
 *   inc/brands/<to>/*.php, blocks/<to>-graphic/, blocks/<to>-icon/, brands/<to>/assets/kit/ runtime files,
 *   brands/<to>/style.css + script.js (kept if they exist).
 * Names are renamed: slug (multivendorx → notifima), label (MultiVendorX → Notifima), prefix (mvx → nf, MVX → NF).
 * Run once per new brand, before `tools/cli.ts theme <to>`. Existing runtime files of <to> are not overwritten.
 *
 *   npx tsx tools/theme/add-brand.ts <to-site> [from-site=multivendorx]
 */
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { ROOT, loadSite } from "../lib/paths.ts";

const UAC = join(ROOT, "universal-astra-child");
const KIT_RUNTIME = ["bridge.css", "compat.js", "editor.css", "editor.js", "header.css", "header.js", "sprite.js"];

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((f) => (statSync(join(dir, f)).isDirectory() ? walk(join(dir, f)) : [join(dir, f)]));
}

export async function addBrand(to: string, from = "multivendorx") {
  const [a, b] = [await loadSite(from), await loadSite(to)];
  const pairs: [string, string][] = [
    [from, to],
    [a.name, b.name],
    [a.theme.prefix.toUpperCase() + "_", b.theme.prefix.toUpperCase() + "_"],
    [a.theme.prefix, b.theme.prefix],
  ];
  const rename = (s: string) => {
    // Placeholders first, so a replacement is never replaced again.
    pairs.forEach(([x], i) => (s = s.split(x).join(`\u0000${i}\u0000`)));
    pairs.forEach(([, y], i) => (s = s.split(`\u0000${i}\u0000`).join(y)));
    return s;
  };
  const copies: [string, string][] = [
    ...walk(join(UAC, "inc", "brands", from)).map((f) => [f, f.replace(`/inc/brands/${from}/`, `/inc/brands/${to}/`)] as [string, string]),
    ...["graphic", "icon"].flatMap((k) => walk(join(UAC, "blocks", `${from}-${k}`)).map((f) => [f, f.replace(`/blocks/${from}-${k}/`, `/blocks/${to}-${k}/`)] as [string, string])),
    ...KIT_RUNTIME.map((f) => [join(UAC, "brands", from, "assets", "kit", f), join(UAC, "brands", to, "assets", "kit", f)] as [string, string]),
  ];
  let n = 0;
  for (const [src, dest] of copies) {
    if (existsSync(dest) || !existsSync(src)) continue;
    mkdirSync(dirname(dest), { recursive: true });
    writeFileSync(dest, rename(readFileSync(src, "utf8")));
    n++;
  }
  const brand = join(UAC, "brands", to);
  if (!existsSync(join(brand, "style.css")))
    writeFileSync(join(brand, "style.css"), `/*\n * ${b.name}: hand-written brand overrides (loaded last, only when ${b.name} is the selected brand).\n * The converted site CSS lives in assets/css/. Prefer Kadence block controls.\n */\n`);
  if (!existsSync(join(brand, "script.js"))) writeFileSync(join(brand, "script.js"), "");
  console.log(`✓ ${to}: ${n} runtime files from ${from}`);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const [to, from] = process.argv.slice(2);
  if (!to) throw new Error("usage: add-brand.ts <to-site> [from-site]");
  await addBrand(to, from);
}
