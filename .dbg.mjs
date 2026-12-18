import puppeteer from 'puppeteer-core';
const [,,url,out,w='1440']=process.argv;
const b = await puppeteer.launch({executablePath:'/opt/google/chrome/chrome',args:['--no-sandbox']});
const p = await b.newPage();await p.setViewport({width:+w,height:800});
const bad=[],g=[];p.on('response',r=>{if(r.status()>=400)bad.push(r.status()+' '+r.url())});p.on('request',r=>{if(/fonts\.(googleapis|gstatic)/.test(r.url()))g.push(r.url())});
await p.goto(url,{waitUntil:'networkidle2',timeout:60000});await new Promise(r=>setTimeout(r,800));
const r=await p.evaluate(()=>{const c={};for(const e of document.querySelectorAll('body, body *')){if(/^(STYLE|SCRIPT|NOSCRIPT)$/.test(e.tagName)||![...e.childNodes].some(n=>n.nodeType==3&&n.textContent.trim()))continue;const f=getComputedStyle(e).fontFamily;(c[f]??=[0,'']);c[f][0]++;c[f][1]||=e.tagName+'.'+String(e.className.baseVal??e.className).slice(0,40)}
 const m=document.querySelector('#masthead a.menu-link'),s=m&&getComputedStyle(m);const q=x=>{const s=getComputedStyle(x);return s.fontFamily+' '+s.fontSize+'/'+s.lineHeight+' '+s.fontWeight};
 return {families:c,menu:m&&q(m),body:q(document.body),faces:[...new Set([...document.fonts].map(x=>x.family+' '+x.weight+(x.status=='loaded'?' L':'')))]}});
console.log(url,JSON.stringify(r,null,1));console.log('errors',bad,'google requests',g.length);
if(out)await p.screenshot({path:out});await b.close();
