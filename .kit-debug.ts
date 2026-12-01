import { readFileSync } from "node:fs";
import { rewriteCss } from "./builder/kadence/css.ts";
const entries = JSON.parse(readFileSync(process.argv[2] + "/entries.json", "utf8"));
for (const css of [".hero{display:grid;gap:20px;margin:0 auto;padding:40px}", ".hdr-bar > .logo{color:red}", ".card:hover{background:#fff;transform:scale(1.02)}", ".nav li{padding:4px}", ".btn + .btn{margin-left:8px}", ".avatar img{border-radius:50%}"])
  console.log(rewriteCss(css, entries).replace(/\n/g, " "), "\n");
const t = Date.now(); const all = readFileSync("websites/multivendorx/assets/css/pages-nx.css", "utf8");
const o = rewriteCss(all, entries, { layer: "site" }); console.log("pages-nx", all.length, "→", o.length, Date.now() - t, "ms");
