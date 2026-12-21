import puppeteer from 'puppeteer-core';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox'],headless:true});
for(const u of process.argv.slice(2)){
const p=await b.newPage(); await p.setViewport({width:1440,height:900});
await p.goto(u,{waitUntil:'networkidle2',timeout:60000});
console.log(u,JSON.stringify(await p.evaluate(()=>[...document.querySelectorAll('body *')].filter(e=>{const c=getComputedStyle(e);return (c.position==='fixed'||c.position==='sticky')&&e.getBoundingClientRect().top<120&&e.getBoundingClientRect().width>200}).slice(0,6).map(e=>({t:e.tagName,id:e.id,c:String(e.className).slice(0,60),pos:getComputedStyle(e).position,r:[...Object.values(e.getBoundingClientRect().toJSON())].slice(0,4).map(Math.round)})).concat([{bdtop:getComputedStyle(document.documentElement).getPropertyValue('--bd-top'),hasMasthead:!!document.getElementById('masthead')}]))));
await p.close();}
await b.close();
