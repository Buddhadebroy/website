const { default: puppeteer } = await import("puppeteer-core");
const b = await puppeteer.launch({ executablePath: "/opt/google/chrome/chrome", headless: true, args: ["--no-sandbox"] });
const [a, w] = [process.argv[2], process.argv[3]];
const out = {};
for (const url of [a, w]) {
  const p = await b.newPage(); await p.setViewport({ width: 1440, height: 900 });
  await p.goto(url, { waitUntil: "networkidle2", timeout: 60000 });
  out[url] = await p.evaluate(() => [...document.querySelectorAll("main h1, main h2, main h3, #content h1, #content h2, #content h3")].map((e) => {
    const r = e.getBoundingClientRect(); const par = e.parentElement.getBoundingClientRect(); const cs = getComputedStyle(e);
    return [e.textContent.trim().slice(0, 30), Math.round(r.top + scrollY), Math.round(r.width), Math.round(par.width), cs.fontSize, cs.maxWidth, e.parentElement.className.slice(0,60)];
  }));
}
const [A, W] = [out[a], out[w]];
for (let i = 0; i < Math.max(A.length, W.length); i++) {
  const x = A[i] ?? [], y = W[i] ?? [];
  if (JSON.stringify(x.slice(2,6)) !== JSON.stringify(y.slice(2,6))) console.log("S", JSON.stringify(x), "\nW", JSON.stringify(y));
}
await b.close();
