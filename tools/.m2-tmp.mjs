import puppeteer from 'puppeteer-core';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:true,args:['--no-sandbox']});
const p=await b.newPage(); await p.setViewport({width:390,height:900});
await p.goto('https://multivendorx.com/',{waitUntil:'networkidle2'});
const t=await p.$('#ast-mobile-header .menu-toggle'); await p.evaluate(e=>e.click(),t); await new Promise(r=>setTimeout(r,900));
console.log(await p.evaluate(()=>{const ul=document.querySelector('#ast-hf-mobile-menu');const out=[];let e=ul;for(let i=0;i<6&&e;i++){const c=getComputedStyle(e),r=e.getBoundingClientRect();out.push(e.tagName+'#'+e.id+'.'+String(e.getAttribute('class')).slice(0,60)+' x='+r.x+' w='+r.width+' pad='+c.padding+' pos='+c.position+' tr='+c.transform);e=e.parentElement}
const li=[...ul.querySelectorAll(':scope > li')].map(l=>{const a=l.querySelector('a');const c=getComputedStyle(a),lc=getComputedStyle(l);return a.textContent.trim().slice(0,14)+' cls='+l.className.replace(/menu-item-?\w*-?\w*/g,'').slice(0,40)+' a.pad='+c.padding+' a.x='+a.getBoundingClientRect().x+' bg='+c.backgroundColor+'/'+lc.backgroundColor+' col='+c.color});return out.join('\n')+'\n'+li.join('\n')}));
await b.close();
