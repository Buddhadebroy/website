import { readFileSync, writeFileSync } from "node:fs";
import { buildKadence } from "./builder/kadence/convert.ts";
import { rewriteCss } from "./builder/kadence/css.ts";
const r = await buildKadence("multivendorx");
writeFileSync(process.argv[2] + "/entries.json", JSON.stringify(r.entries));
console.log("entries", r.entries.length);
for (const f of ["mvx.css", "v2.css", "home-ref.css", "home-nx.css", "pages-gen.css", "pages-nx.css", "mkt.css"]) {
  const css = readFileSync("websites/multivendorx/assets/css/" + f, "utf8");
  const t = Date.now();
  const out = rewriteCss(css, r.entries, { layer: "site" });
  console.log(f, css.length, "→", out.length, Date.now() - t, "ms", Math.round(process.memoryUsage().heapUsed / 1e6), "MB");
}
