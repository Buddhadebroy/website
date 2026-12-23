import { readFileSync, writeFileSync } from "node:fs";
import { blogMarkdown } from "./node.ts";
const [,,D,...F]=process.argv;
await Promise.all(F.map(async f=>{const r=await blogMarkdown(readFileSync(`tools/blog/drafts/${f}.md`,"utf8"));writeFileSync(`${D}/${f.split("/").pop()}.html`,r.code);console.log(f.split("/").pop(),r.code.length,"notes:",r.notes.join("\n   ")||"none")}));
