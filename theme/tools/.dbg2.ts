import puppeteer from "puppeteer-core";
import { chromePath } from "./kadence/capture.ts";
const b = await puppeteer.launch({ executablePath: chromePath(), args: ["--no-sandbox"] });
const p = await b.newPage(); await p.setViewport({ width: 1440, height: 900 });
await p.goto(`http://localhost:8088/?page_id=${process.argv[2]}`, { waitUntil: "networkidle0" });
const c = await p.target().createCDPSession(); await c.send("DOM.enable"); await c.send("CSS.enable");
const { root } = await c.send("DOM.getDocument", { depth: -1 });
for (const sel of ["#content > .ast-container", ".entry-content > p"]) {
  const { nodeId } = await c.send("DOM.querySelector", { nodeId: root.nodeId, selector: sel });
  const m: any = await c.send("CSS.getMatchedStylesForNode", { nodeId });
  console.log("==", sel);
  for (const r of m.matchedCSSRules) { const props = r.rule.style.cssProperties.filter((x: any) => /^(margin|padding|max-width)/.test(x.name) && x.value).map((x: any) => `${x.name}:${x.value}`); if (props.length) console.log(`  [${(r.rule.layers || []).map((l: any) => l.text).join(".")}] ${r.rule.selectorList.text.slice(0, 80)} {${props.join(";")}}  ${(r.rule.styleSheetId && "") || ""}${r.rule.origin}`); }
}
await b.close();
