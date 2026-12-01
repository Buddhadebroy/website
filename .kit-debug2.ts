import { readFileSync } from "node:fs";
import postcss from "postcss";
import { rewriteCss } from "./builder/kadence/css.ts";
const entries = JSON.parse(readFileSync(process.argv[2] + "/entries.json", "utf8"));
const css = readFileSync("websites/multivendorx/assets/css/mvx.css", "utf8");
const root = postcss.parse(css);
let i = 0;
for (const node of root.nodes) {
  i++;
  const t = Date.now();
  const out = rewriteCss(node.toString(), entries);
  const ms = Date.now() - t;
  if (ms > 200 || out.length > 20000) { console.log(i, ms, "ms", out.length, node.toString().slice(0, 200)); }
  if (i > 400) break;
}
console.log("done", i);
