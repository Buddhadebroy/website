import puppeteer from 'puppeteer-core';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:true,args:['--no-sandbox']});
const p=await b.newPage(); await p.setViewport({width:1280,height:900});
await p.goto('http://localhost:8098/',{waitUntil:'networkidle2',timeout:90000});
console.log(await p.evaluate(()=>{const g=document.querySelector('.mg .rf-dgi');const out=['dgi fs='+getComputedStyle(g).fontSize+' w='+g.offsetWidth+' cls='+g.className];for(const c of [...g.querySelectorAll('.rf-card')].slice(0,2)){const cs=getComputedStyle(c);out.push('card cls='+String(c.className).slice(0,60)+' fs='+cs.fontSize+' w='+c.offsetWidth);const b=c.querySelector('b');out.push(' b fs='+getComputedStyle(b).fontSize+' cls='+b.className)}
 const hits=[];const e=g.querySelector('.rf-card');const walk=(rs,ctx)=>{for(const r of rs){if(r.cssRules&&!r.selectorText)walk(r.cssRules,ctx+(r.name?'@layer '+r.name+' ':''));else if(r.selectorText){let m=false;try{m=e.matches(r.selectorText)}catch(x){}if(m&&/font-size/.test(r.cssText))hits.push(ctx+r.selectorText.slice(0,100)+' '+(r.cssText.match(/font-size:[^;]*/g)||[]))}}};for(const ss of document.styleSheets){try{walk(ss.cssRules,'')}catch(x){}}return out.concat(hits).join('\n')}));
await b.close();
