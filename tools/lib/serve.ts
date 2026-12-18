/** Tiny static server for previewing the HTML sites (no extra packages). */
import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize, sep } from "node:path";
import { SITES } from "./paths.ts";
import { log } from "./log.ts";
import { PREVIEW_PORT, SITE_PORTS, wpPort } from "./ports.ts";

const TYPES: Record<string, string> = {
  ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".json": "application/json",
  ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp",
  ".gif": "image/gif", ".ico": "image/x-icon", ".woff2": "font/woff2", ".txt": "text/plain", ".xml": "application/xml",
};

export function serve(port = PREVIEW_PORT) {
  createServer((req, res) => {
    let path = normalize(decodeURIComponent((req.url ?? "/").split("?")[0])).replace(/^(\.\.[/\\])+/, "");
    let file = join(SITES, path);
    if (existsSync(file) && statSync(file).isDirectory()) file = join(file, "index.html");
    if (!file.startsWith(SITES) || !existsSync(file)) {
      res.writeHead(404).end("Not found");
      return;
    }
    res.writeHead(200, { "content-type": TYPES[extname(file)] ?? "application/octet-stream" });
    createReadStream(file).pipe(res);
  }).listen(port, () => log.ok(`Preview on http://localhost:${port}/  (Ctrl+C to stop)`));
}

/**
 * One website at the root of its own port (tools/lib/ports.ts). Exported sites link to /website/<site>/…, their folder
 * on GitHub Pages, so that prefix is accepted too.
 */
export function serveSite(site: string) {
  const port = SITE_PORTS[site];
  const root = join(SITES, site);
  if (!port || !existsSync(root)) throw new Error(`No port for "${site}". Sites: ${Object.keys(SITE_PORTS).join(", ")}`);
  const prefix = `/website/${site}`;
  createServer((req, res) => {
    const [rawPath, query] = (req.url ?? "/").split("?");
    let path: string;
    try {
      path = decodeURIComponent(rawPath);
    } catch {
      res.writeHead(400).end("Bad request");
      return;
    }
    if (path === prefix || path.startsWith(`${prefix}/`)) path = path.slice(prefix.length) || "/";
    if (/^\/wp-(admin|login\.php)/.test(path)) {
      // The HTML website has no WordPress: that runs on its own port (npm run wp:<site>).
      res.writeHead(302, { location: `http://localhost:${wpPort(site)}/wp-admin/` }).end();
      return;
    }
    let file = normalize(join(root, path));
    if (file !== root && !file.startsWith(root + sep)) {
      res.writeHead(404).end("Not found");
      return;
    }
    if (existsSync(file) && statSync(file).isDirectory()) {
      // Relative links in a folder's index.html only work when its address ends with a slash.
      if (!rawPath.endsWith("/")) {
        res.writeHead(302, { location: `${rawPath.replace(/^\/+/, "/")}/${query ? `?${query}` : ""}` }).end();
        return;
      }
      file = join(file, "index.html");
    }
    // A link to another website in website/ (../multivendorx/index.html): go to that site's own port.
    const [, other, rest] = /^\/([\w-]+)(\/.*)$/.exec(path) ?? [];
    if (!existsSync(file) && other !== site && SITE_PORTS[other]) {
      res.writeHead(302, { location: `http://localhost:${SITE_PORTS[other]}${encodeURI(rest)}` }).end();
      return;
    }
    if (!existsSync(file)) {
      res.writeHead(404).end("Not found");
      return;
    }
    res.writeHead(200, { "content-type": TYPES[extname(file)] ?? "application/octet-stream", "cache-control": "no-store" });
    createReadStream(file).pipe(res);
  })
    .on("error", (e: NodeJS.ErrnoException) => {
      log.error(e.code === "EADDRINUSE" ? `${site}: port ${port} is already in use (is it already running?)` : `${site}: ${e.message}`);
      process.exitCode = 1;
    })
    .listen(port, "127.0.0.1", () => log.ok(`${site.padEnd(15)} http://localhost:${port}/`));
}
