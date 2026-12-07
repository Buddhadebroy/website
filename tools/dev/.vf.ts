import puppeteer from "puppeteer-core";
const D = process.argv[2];
const pages: [string, string][] = [["", "index"], ["compare/", "compare"], ["contact-us/", "contact-us"], ["compare-wpforms/", "compare-wpforms"]];
const b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: true });
for (const [wp, file] of pages) {
	for (const [kind, url] of [["wp", "http://localhost:8092/" + wp], ["src", `file://${process.cwd()}/website/vuloform/${file}.html`]]) {
		const p = await b.newPage(); await p.setViewport({ width: 1440, height: 900 });
		const r = await p.goto(url, { waitUntil: "networkidle2", timeout: 120000 }).catch((e) => null);
		await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 700) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); } scrollTo(0, 0); });
		await new Promise((r) => setTimeout(r, 1500));
		const h = await p.evaluate(() => document.documentElement.scrollHeight);
		console.log(kind, file, r?.status() ?? "file", "height", h);
		await p.screenshot({ path: `${D}/${kind}-${file}.png`, clip: { x: 0, y: 0, width: 1440, height: Math.min(h, 2600) }, captureBeyondViewport: true });
		await p.close();
	}
}
await b.close();
