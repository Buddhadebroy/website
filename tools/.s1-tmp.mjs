import puppeteer from 'puppeteer-core';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:true,args:['--no-sandbox']});
const p=await b.newPage(); await p.setViewport({width:1280,height:900});
await p.goto('https://multivendorx.com/',{waitUntil:'networkidle2'});
console.log(await p.evaluate(()=>{const e=document.querySelector('.mg [class*="rf-live-box-5"]');const hits=[];const walk=(rs,ctx)=>{for(const r of rs){if(r.cssRules&&!r.selectorText)walk(r.cssRules,ctx+(r.name?'@layer '+r.name+' ':'')+(r.conditionText?'@media '+r.conditionText+' ':''));else if(r.selectorText){let m=false;try{m=e.matches(r.selectorText)}catch(x){}if(m&&/position|top:|left:/.test(r.cssText))hits.push(ctx+r.selectorText.slice(0,140)+' {'+(r.cssText.match(/(position|top|left)\s*:[^;]*/g)||[]).join(';')+'}')}}};for(const ss of document.styleSheets){try{walk(ss.cssRules,'')}catch(x){}}return 'style='+e.getAttribute('style')+'\nclass='+e.className+'\n'+hits.join('\n')}));
await b.close();
