import puppeteer from "puppeteer-core"; import { chromePath } from "./kadence/capture.ts"; import {existsSync} from "node:fs";
const b=await puppeteer.launch({executablePath:chromePath(),args:["--no-sandbox"]});
for(const [n,p] of [["n-features","notifima/features"],["n-home","notifima/index"],["m-features","multivendorx/features"]]){const f=`${process.cwd()}/website/${p}.html`; if(!existsSync(f)){console.log("no",p);continue}
const g=await b.newPage(); await g.emulateMediaFeatures([{name:"prefers-reduced-motion",value:"reduce"}]); await g.setViewport({width:1440,height:900}); await g.goto("file://"+f,{waitUntil:"load"});
await g.evaluate(async()=>{for(let y=0;y<5000;y+=500){scrollTo(0,y);await new Promise(r=>setTimeout(r,40))}scrollTo(0,0)}); await new Promise(r=>setTimeout(r,500));
console.log(n,await g.evaluate(()=>[...document.querySelectorAll("main>section,main>div>section")].slice(0,12).map(e=>{const c=getComputedStyle(e);return e.className+"|"+c.padding+"|"+c.backgroundColor+c.backgroundImage.slice(0,60)+"|"+Math.round(e.getBoundingClientRect().height)}).join("\n")));
await g.screenshot({path:`${process.argv[2]}/${n}.png`,clip:{x:0,y:0,width:1440,height:2600}});}
await b.close();
