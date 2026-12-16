import p from "puppeteer-core";
const [,,url,w,out,...ids]=process.argv;
const b=await p.launch({executablePath:"/opt/google/chrome/chrome",headless:true,args:["--no-sandbox"]});
const pg=await b.newPage();const errs=[];pg.on("pageerror",e=>errs.push(e.message));
await pg.setViewport({width:+w,height:900});
await pg.goto(url,{waitUntil:"networkidle0"});
const H=await pg.evaluate(()=>document.body.scrollHeight);
for(let y=0;y<H;y+=400){await pg.evaluate(y=>scrollTo(0,y),y);await new Promise(r=>setTimeout(r,60))}
for(const id of ids){
  const top=await pg.evaluate(s=>{const e=document.querySelector(s);return e.getBoundingClientRect().top+scrollY},id);
  const h=await pg.evaluate(s=>document.querySelector(s).offsetHeight,id);
  let i=0;for(let y=top;y<top+h;y+=900){await pg.evaluate(y=>scrollTo(0,y),y);await new Promise(r=>setTimeout(r,1600));await pg.screenshot({path:`${out}-${id.replace(/\W/g,'')}-${i++}.png`})}
}
console.log(JSON.stringify({errs,sw:await pg.evaluate(()=>document.documentElement.scrollWidth)}));
await b.close();
