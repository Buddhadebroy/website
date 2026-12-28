/**
 * Finished single-file pages (inline <style>, <script>, base64 images and fonts) → the same page with linked files, as
 * the converter reads them. Used by sites with `finished: true` (site.config.ts): the pages in website/<site>/ are the
 * source and are never written; the split copy goes to theme/kadence-code/<site>/.build/site/.
 *
 *   <style>     the site's own stylesheet when it holds the same rules (also inside a bundle), else assets/css/inline-<name>.css
 *   <script>    the site's own script when it is the same, else assets/js/inline-<name>.js
 *   data: URL   the site's own image when it is the same file, else assets/img/inline/<hash>.<ext>; fonts → assets/fonts/
 */
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";

const md5 = (x: string | Buffer) => createHash("md5").update(x).digest("hex").slice(0, 8);
/** The rules only: no comments, spaces, embedded data or @font-face (the font is Astra's, see build-theme.ts). */
const rules = (s: string) =>
  s.replace(/\/\*[\s\S]*?\*\//g, "").replace(/@font-face\s*\{[^}]*\}/g, "").replace(/:root\{color-scheme:light\}/g, "").replace(/\s+/g, "").replace(/;\}/g, "}");

function walk(dir: string): string[] {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).flatMap((f) => (statSync(join(dir, f)).isDirectory() ? walk(join(dir, f)) : [join(dir, f)]));
}

/** @param dir the split copy's folder, with the site's assets/ already in it. */
export function inlineSplitter(dir: string) {
  const rel = (f: string) => relative(dir, f).split("\\").join("/");
  const files = walk(join(dir, "assets"));
  const text = (ext: string) => files.filter((f) => f.endsWith(ext)).map((f) => ({ path: rel(f), raw: readFileSync(f, "utf8").trim() }));
  const css = text(".css");
  const known = new Map([...css, ...text(".js")].map((f) => [rules(f.raw), f.path]));
  const images = new Map(files.filter((f) => /\.(png|jpe?g|webp|gif|svg)$/i.test(f)).map((f) => [md5(readFileSync(f)), rel(f)]));
  const fonts = files.filter((f) => f.endsWith(".woff2")).map(rel);

  /** A data: URL → the path of its file. Small SVG drawings in CSS stay as they are. */
  const file = (url: string): string => {
    const m = /^data:([\w/+.-]+);base64,(.+)$/s.exec(url);
    if (!m) return url;
    const bytes = Buffer.from(m[2], "base64");
    const hash = md5(bytes);
    const found = images.get(hash);
    if (found) return found;
    const path = `assets/img/inline/${hash}.${m[1].split("/")[1].replace("svg+xml", "svg").replace("jpeg", "jpg")}`;
    mkdirSync(join(dir, "assets/img/inline"), { recursive: true });
    writeFileSync(join(dir, path), bytes);
    images.set(hash, path);
    return path;
  };
  const cssUrls = (s: string) =>
    s
      .replace(/@font-face\s*\{[^}]*\}/g, (r) => {
        const font = fonts.find((f) => f.includes("italic") === /font-style:\s*italic/.test(r));
        return font ? r.replace(/url\((["']?)data:font[^)]*\)/, `url("../../${font}")`) : r;
      })
      .replace(/url\((["']?)(data:image\/[\w+.-]+;base64,[^)"']+)\1\)/g, (_, _q, u) => `url("../../${file(u)}")`);

  const save = (kind: "css" | "js", source: string, page: string): string => {
    const key = rules(source);
    const same = known.get(key);
    if (same) return same;
    // Named after its first comment ("Homepage only …"), so the brand's CSS files can be told apart.
    const title = /^\s*(?::root\{color-scheme:light\})?\s*\/\*[\s=-]*([^*\n]{3,40})/.exec(source)?.[1] ?? page;
    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").split("-").slice(0, 4).join("-");
    const path = `assets/${kind}/inline-${slug}-${md5(key).slice(0, 4)}.${kind}`;
    writeFileSync(join(dir, path), source.trim() + "\n");
    known.set(key, path);
    return path;
  };
  /** One <style>: the site's stylesheets it contains, in order, and what is left between them. */
  const styles = (source: string, page: string): string[] => {
    if (!rules(source)) return [];
    if (known.has(rules(source))) return [known.get(rules(source))!];
    const part = css.filter((f) => f.raw.length > 1500 && source.includes(f.raw)).sort((a, b) => b.raw.length - a.raw.length)[0];
    if (!part) return [save("css", cssUrls(source), page)];
    const i = source.indexOf(part.raw);
    return [...styles(source.slice(0, i), page), part.path, ...styles(source.slice(i + part.raw.length), page)];
  };

  return (html: string, page: string): string => {
    const late: string[] = [];
    const link = (p: string) => `<link rel="stylesheet" href="${p}">`;
    const head = html.search(/<\/head>/i);
    let out = html.replace(/<style\b[^>]*>([\s\S]*?)<\/style>/gi, (_, source: string, at: number) => {
      const links = styles(source, page).map(link);
      if (at < head) return links.join("\n");
      late.push(...links);
      return "";
    });
    out = out.replace(/<\/head>/i, () => `${late.join("\n")}\n</head>`);
    const scripts: string[] = [];
    out = out.replace(/<script>([\s\S]*?)<\/script>/gi, (all, source: string, at: number, whole: string) => {
      if (at < whole.search(/<\/head>/i)) return all;
      scripts.push(`<script src="${save("js", source, page)}"></script>`);
      return "";
    });
    out = out.replace(/<\/body>/i, () => `${scripts.join("\n")}\n</body>`);
    return out.replace(/(\s(?:src|href)=")(data:image\/[\w+.-]+;base64,[^"]+)"/g, (_, a, u) => `${a}${file(u)}"`);
  };
}
