import { readFileSync, writeFileSync } from "node:fs";
import { blogMarkdown } from "./node.ts";
const D=process.argv[2];
const F:Record<string,string>={mfr:"multivendorx/5-ways-franchise-based-selling-can-increase-sales",mrev:"multivendorx/how-to-choose-the-right-way-to-make-money",nsp:"notifima/how-notifimas-recaptcha-helps-fight-spam",nns:"notifima/boost-sales-with-smart-woocommerce-waitlists",cwh:"catalogx/why-stores-are-ditching-wholesalex-for-catalogx"};
await Promise.all(Object.entries(F).map(async([k,f])=>{const r=await blogMarkdown(readFileSync(`tools/blog/drafts/${f}.md`,"utf8"));writeFileSync(`${D}/post/${k}.html`,r.code);const c:Record<string,number>={};for(const x of r.code.matchAll(/"className":"([^"]+)"/g))c[x[1]]=(c[x[1]]||0)+1;console.log(k,r.code.length,r.notes,r.code.replace(/<!--.*?-->|<[^>]+>/gs," ").split(/\s+/).length,"words\n",JSON.stringify(c))}));
