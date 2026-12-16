const { default: puppeteer } = await import("puppeteer-core");
const b = await puppeteer.launch({ executablePath: "/opt/google/chrome/chrome", headless: true, args: ["--no-sandbox"] });
const html = "http://localhost:8080/vulopilot/"; 
for (const url of [process.argv[2], "http://localhost:8098/"]) {
  const p = await b.newPage(); await p.setViewport({ width: 1440, height: 900 });
  await p.goto(url, { waitUntil: "networkidle2", timeout: 60000 }).catch(e=>console.log(url, e.message));
  console.log(url, JSON.stringify(await p.evaluate(() => {
    const cs = (e) => e && getComputedStyle(e);
    const h1 = document.querySelector("h1"); const prob = document.querySelector("#problem h2, #problem");
    const btn = [...document.querySelectorAll("a")].find((a) => /See how it works/.test(a.textContent));
    return { root: cs(document.documentElement).fontSize, body: cs(document.body).fontSize, bodyFont: cs(document.body).fontFamily.slice(0,40),
      h1: h1 && cs(h1).fontSize, probW: prob && Math.round(prob.getBoundingClientRect().width),
      btn: btn && [cs(btn).backgroundColor, cs(btn).color, btn.className.slice(0,80)] };
  })));
}
await b.close();
