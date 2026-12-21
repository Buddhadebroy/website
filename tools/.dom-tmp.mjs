import puppeteer from 'puppeteer-core';
const [,, url, sel] = process.argv;
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox'],headless:true});
const p=await b.newPage(); await p.setViewport({width:1440,height:900});
await p.goto(url,{waitUntil:'networkidle2',timeout:60000});
const r=await p.evaluate((sel)=>{const root=document.querySelector(sel);const f=(e,d)=>{if(d>5)return '';const k=[...e.children].filter(c=>!['SCRIPT','STYLE','svg','path'].includes(c.tagName));return '  '.repeat(d)+e.tagName.toLowerCase()+(e.className&&typeof e.className==='string'?'.'+e.className.trim().split(/\s+/).join('.'):'')+'\n'+k.map(c=>f(c,d+1)).join('')};return f(root,0)},sel);
console.log(r.slice(0,6000));
await b.close();
