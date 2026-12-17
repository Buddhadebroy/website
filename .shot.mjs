import puppeteer from 'puppeteer-core';
const b=await puppeteer.launch({executablePath:'/opt/google/chrome/chrome',args:['--no-sandbox']});
const p=await b.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(e.message));
await p.setViewport({width:1440,height:1000});
await p.goto('http://localhost:8100/index.html',{waitUntil:'networkidle0'});
const top=await p.evaluate(()=>document.querySelector('#how').getBoundingClientRect().top+scrollY);
await p.evaluate(y=>scrollTo({top:y,behavior:'instant'}),top);
const t0=Date.now();const log=[];let last=null;
while(Date.now()-t0<33000){const s=await p.evaluate(()=>document.querySelector('.hx').dataset.s);if(s!==last){log.push([s,((Date.now()-t0)/1000).toFixed(1)]);last=s}await new Promise(r=>setTimeout(r,200));}
const rates=await p.evaluate(()=>{const a=document.querySelector('.hx').getAnimations({subtree:true});return [a.length,[...new Set(a.map(x=>x.playbackRate))]]});
await p.screenshot({path:'/tmp/claude-1000/s/449111525968/hx.png',captureBeyondViewport:false});
console.log(errs,JSON.stringify(log),rates);
await b.close();
