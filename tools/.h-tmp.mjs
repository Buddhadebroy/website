import puppeteer from 'puppeteer-core';
import fs from 'fs';
const [,, url, out, sel, w='1440'] = process.argv;
const css = fs.readFileSync('/home/techmonastic/Desktop/website-1/theme/astra-child/assets/betterdocs/betterdocs.css','utf8');
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox'],headless:true});
const p=await b.newPage(); await p.setViewport({width:+w,height:900});
await p.setRequestInterception(true);
const js = fs.readFileSync('/home/techmonastic/Desktop/website-1/theme/astra-child/assets/betterdocs/betterdocs.js','utf8');
p.on('request',async r=>{ if(/betterdocs\/betterdocs\.js/.test(r.url())) r.respond({status:200,contentType:'application/javascript',body:js}); else if(/betterdocs\/betterdocs\.css/.test(r.url())) r.respond({status:200,contentType:'text/css',body:css});
 else if(r.resourceType()==='document'&&r.url().split('#')[0]===url){ const t=await (await fetch(url)).text(); r.respond({status:200,contentType:'text/html',body:t.replace(/(@layer [a-z,]*kit,(?:reset,)?)site;/,(m,a)=>m.replace('site;','docs,site;'))}); }
 else r.continue(); });
await p.goto(url,{waitUntil:'networkidle2',timeout:60000});
if(sel==='shot'){ await p.screenshot({path:out,fullPage:false,clip:{x:0,y:0,width:+w,height:+(process.argv[7]||1300)}}); }
else { const r=await p.evaluate((sel)=>[...document.querySelectorAll(sel)].slice(0,3).map(e=>{const c=getComputedStyle(e);const b=e.getBoundingClientRect();return {tag:e.tagName,cls:e.className.baseVal??e.className,rect:[b.x,b.y,b.width,b.height].map(Math.round),pos:c.position,disp:c.display,pad:c.padding,mar:c.margin,w:c.width,left:c.left,fs:c.fontSize,wrap:c.whiteSpace}}),sel); console.log(JSON.stringify(r,null,1)); }
await b.close();
