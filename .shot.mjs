import puppeteer from 'puppeteer-core';
const b=await puppeteer.launch({executablePath:'/opt/google/chrome/chrome',args:['--no-sandbox']});
for (const [w,h] of [[1440,1000],[390,844]]){
const p=await b.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(e.message));
await p.setViewport({width:w,height:h});
await p.goto('http://localhost:8100/index.html',{waitUntil:'networkidle0'});
const H=await p.evaluate(()=>document.body.scrollHeight);
for(let y=0;y<H;y+=500){await p.evaluate(y=>scrollTo({top:y,behavior:'instant'}),y);await new Promise(r=>setTimeout(r,30));}
const top=await p.evaluate(()=>document.querySelector('#why').getBoundingClientRect().top+scrollY);
await p.evaluate(y=>scrollTo({top:y,behavior:'instant'}),top+(w<500?200:30));await new Promise(r=>setTimeout(r,1200));
await p.screenshot({path:`/tmp/claude-1000/s/449111525968/rd-${w}.png`,captureBeyondViewport:false});
console.log(w,errs,await p.evaluate(()=>document.documentElement.scrollWidth));
}
await b.close();
