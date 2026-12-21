import puppeteer from 'puppeteer-core';
const out='/tmp/claude-1000/s/690230192269/scratchpad/cmp/'; import fs from 'fs'; fs.mkdirSync(out,{recursive:true});
const pages=['compare','compare-easy-wp-smtp','compare-fluentsmtp','compare-gosmtp','compare-post-smtp','compare-site-mailer','compare-smtp-mailer','compare-solid-mail','compare-suremail','compare-wp-mail-smtp','compare-wsms'];
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:true,args:['--no-sandbox']});
for (const w of [1280,390]) for (const pg of pages){
  const p=await b.newPage(); await p.setViewport({width:w,height:900});
  await p.goto(`https://vulomail.com/${pg}/`,{waitUntil:'networkidle2',timeout:60000}).catch(()=>{});
  await p.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=600){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,120));}window.scrollTo(0,0);});
  const info=await p.evaluate(()=>({sw:document.documentElement.scrollWidth,cw:document.documentElement.clientWidth,h:document.documentElement.scrollHeight,graphics:[...document.querySelectorAll('[class*="vm-g-"]')].map(e=>[...e.classList].find(c=>c.startsWith('vm-g-'))).filter((v,i,a)=>a.indexOf(v)===i)}));
  console.log(w,pg,JSON.stringify(info));
  await p.screenshot({path:`${out}${pg}-${w}.png`,fullPage:true}); await p.close();
}
await b.close();
