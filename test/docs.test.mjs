import test from "node:test";
import assert from "node:assert/strict";
import path from "node:path";
import {fileURLToPath} from "node:url";
import {readFile,stat} from "node:fs/promises";
import {spawn} from "node:child_process";
import net from "node:net";
import vm from "node:vm";
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),".."),dist=path.join(root,"dist");
const pages=JSON.parse(await readFile(path.join(root,"content/pages.json"),"utf8"));
const pagePath=p=>p.route?p.route+"/index.html":"index.html";
const docs=await Promise.all(pages.map(async p=>({p,html:await readFile(path.join(dist,pagePath(p)),"utf8")})));
test("all pages render correct heading, accessible navigation and search",()=>{assert.equal(pages.length,16);for(const {p,html} of docs){assert.match(html,/<!doctype html>/);assert.match(html,/aria-label="Documentation"/);assert.match(html,/aria-current="page"/);assert.match(html,/id="search-dialog"/);assert.match(html,/id="theme-toggle"/);assert.match(html,/id="article"/);assert.match(html,/aria-label="Copy this page as Markdown"/);assert.ok(html.includes(p.title.replace("&","&amp;")),p.route);}});
test("every relative link and asset resolves, and fragment targets exist",async()=>{for(const {p,html} of docs){const current=path.join(dist,pagePath(p));for(const m of html.matchAll(/(?:href|src)="([^"]+)"/g)){const href=m[1];if(/^https:/.test(href))continue;const [url,fragment]=href.split("#");const target=url?path.resolve(path.dirname(current),url):current;assert.ok(target.startsWith(dist+path.sep),href);assert.ok((await stat(target)).isFile(),href+" from "+p.route);if(fragment){const text=await readFile(target,"utf8");assert.ok(text.includes('id="'+fragment+'"'),href+" from "+p.route);}}}});
test("search index contains one record per route and accurate beta guidance",async()=>{const sandbox={window:{}};vm.runInNewContext(await readFile(path.join(dist,"assets/search-index.js"),"utf8"),sandbox);const records=sandbox.window.GENZ_DOCS;assert.equal(records.length,pages.length);assert.equal(new Set(records.map(r=>r.path)).size,pages.length);assert.ok(records.some(r=>r.text.includes("50 MB")));const auth=records.find(r=>r.path.includes("authenticate"));assert.match(auth.text,/only when enabled/);assert.match(auth.text,/12 hours/);const intro=records[0];assert.match(intro.text,/General backend runtimes and payments remain disabled/);const cmd=records.find(r=>r.path.includes("commands"));assert.match(cmd.text,/genzcloud deploy --project PROJECT_UUID --zip my-site.zip --wait/);});
test("examples are escaped, and untrusted code is never interpreted as HTML",()=>{const q=docs.find(x=>x.p.route.endsWith("quickstart"));assert.ok(q.html.includes("&lt;!doctype html&gt;"));assert.ok(q.html.includes('class="copy-code"'));assert.ok(!q.html.includes("<body><h1>My first deployment"));});
test("all themes and interaction scripts have syntax valid in Node",async()=>{for(const f of ["docs.js","theme-init.js"]){const code=await readFile(path.join(dist,"assets",f),"utf8");new vm.Script(code);}});
test("actual local HTTP preview serves intro, docs routes, JavaScript, Markdown and 404",async()=>{
const sock=net.createServer();await new Promise(r=>sock.listen(0,"127.0.0.1",r));const port=sock.address().port;await new Promise(r=>sock.close(r));
const child=spawn(process.execPath,[path.join(root,"scripts/serve.mjs")],{cwd:root,env:{...process.env,PORT:String(port)},stdio:["ignore","pipe","pipe"]});
try{
 await new Promise((resolve,reject)=>{const t=setTimeout(()=>reject(Error("Preview startup timeout")),15000);child.stdout.on("data",d=>{if(String(d).includes("Docs preview:")){clearTimeout(t);resolve();}});child.on("error",reject);child.on("exit",code=>{clearTimeout(t);reject(Error("Server exited "+code));});});
 for(const {p} of docs){let r=await fetch("http://127.0.0.1:"+port+"/"+(p.route?p.route+"/":""));assert.equal(r.status,200,p.route);assert.match(await r.text(),/GENZCLOUD Docs/);}
 const script=await fetch("http://127.0.0.1:"+port+"/assets/docs.js");assert.equal(script.status,200);assert.match(script.headers.get("content-type"),/javascript/);
 const md=await fetch("http://127.0.0.1:"+port+"/markdown/cli/commands.md");assert.equal(md.status,200);assert.match(await md.text(),/genzcloud projects list/);
 assert.equal((await fetch("http://127.0.0.1:"+port+"/not-found.html")).status,404);
}finally{child.kill();}
});
