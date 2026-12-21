import puppeteer from 'puppeteer-core';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await b.newPage();await p.setViewport({width:1440,height:900});
await p.goto('https://catalogx.com/',{waitUntil:'networkidle2',timeout:60000});
const css=process.argv[3]||'';if(css)await p.addStyleTag({content:css});
const e=await p.$('.soc');await e.evaluate(x=>x.scrollIntoView({block:'center'}));await new Promise(r=>setTimeout(r,500));
console.log(await p.evaluate(()=>{const l=document.querySelector('.soc li');const a=l.querySelector('a');const s=getComputedStyle(l),t=getComputedStyle(a);return `li bg=${s.backgroundColor} w=${l.offsetWidth} h=${l.offsetHeight} | a bg=${t.backgroundColor} w=${a.offsetWidth} h=${a.offsetHeight} border=${t.border} svg=${getComputedStyle(a.querySelector('svg')).width}`}));
await p.screenshot({path:process.argv[2]});await b.close();
