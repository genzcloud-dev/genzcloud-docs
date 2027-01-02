import test from "node:test";
import assert from "node:assert/strict";
import path from "node:path";
import {fileURLToPath} from "node:url";
import {readFile,stat} from "node:fs/promises";
import {spawn} from "node:child_process";
import net from "node:net";
import vm from "node:vm";
import {createHash} from "node:crypto";
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),".."),dist=path.join(root,"dist");
const pages=JSON.parse(await readFile(path.join(root,"content/pages.json"),"utf8"));
const pagePath=p=>p.route?p.route+"/index.html":"index.html";
const docs=await Promise.all(pages.map(async p=>({p,html:await readFile(path.join(dist,pagePath(p)),"utf8")})));
test("all pages render correct heading, accessible navigation and search",()=>{assert.equal(pages.length,21);for(const {p,html} of docs){assert.match(html,/<!doctype html>/);assert.match(html,/aria-label="Documentation"/);assert.match(html,/aria-current="page"/);assert.match(html,/id="search-dialog"/);assert.match(html,/id="theme-toggle"/);assert.match(html,/id="article"/);assert.match(html,/aria-label="Copy this page as Markdown"/);assert.ok(html.includes(p.title.replace("&","&amp;")),p.route);}});
test("every page uses the exact original GENZCLOUD wordmark and cloud/G icon",async()=>{
 const logos={"genzcloudlogo.png":"eb7d0cdff43b64484e23bdb8afb633fd8605f2f9a7bff0e6b3c18568776106ac","genzcloud-icon.png":"ec7a9b6bf07adf35e9414b065920fb2eebc2cff254fa135d679042e4f7f4f81d"};
 for(const [name,sha] of Object.entries(logos)){
  const source=await readFile(path.join(root,"assets",name)),built=await readFile(path.join(dist,"assets",name));
  assert.equal(createHash("sha256").update(source).digest("hex"),sha);
  assert.deepEqual(built,source);
 }
 for(const {p,html} of docs){
  const relative="../".repeat(p.route?p.route.split("/").length:0);
  assert.ok(html.includes('class="brand-wordmark" width="2111" height="350" src="'+relative+'assets/genzcloudlogo.png" alt="GENZCLOUD"'),p.route);
  assert.ok(html.includes('rel="icon" type="image/png" sizes="544x544" href="'+relative+'assets/genzcloud-icon.png"'),p.route);
  assert.ok(html.includes('class="footer-brand"><img width="26" height="26" src="'+relative+'assets/genzcloud-icon.png" alt=""'),p.route);
  assert.ok(!html.includes('assets/favicon.svg'),p.route);
 }
 const fallback=await readFile(path.join(dist,"404.html"),"utf8");assert.match(fallback,/assets\/genzcloud-icon\.png/);
 const css=await readFile(path.join(dist,"assets/docs.css"),"utf8");
 assert.match(css,/\.brand \.brand-wordmark\{display:block;width:174px;height:auto/);
 assert.match(css,/\.brand \.brand-wordmark\{width:136px;height:auto/);
 assert.doesNotMatch(css,/html\[data-theme=dark\] \.brand-wordmark\{background:#fff/);
 assert.match(css,/\.brand-logo::after[^}]*clip-path:inset\(0 39\.5% 0 27%\)/);
 assert.match(css,/html\[data-theme=dark\] \.brand-logo::after \{display:block\}/);
 for(const {p,html} of docs)assert.ok(html.includes('class="brand-logo"'),p.route);
});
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
 for(const logo of ["genzcloud-icon.png","genzcloudlogo.png"]){
  const response=await fetch("http://127.0.0.1:"+port+"/assets/"+logo);assert.equal(response.status,200);
  assert.equal(response.headers.get("content-type"),"image/png");
  assert.deepEqual(Buffer.from(await response.arrayBuffer()),await readFile(path.join(root,"assets",logo)));
 }
 const md=await fetch("http://127.0.0.1:"+port+"/markdown/cli/commands.md");assert.equal(md.status,200);assert.match(await md.text(),/genzcloud projects list/);
 assert.equal((await fetch("http://127.0.0.1:"+port+"/not-found.html")).status,404);
}finally{child.kill();}
});

test("intro hero presents real CLI commands and retains documentation links",()=>{
 const intro=docs[0].html;
 assert.match(intro,/class="hero-terminal"/);
 for(const cmd of ["genzcloud --version","genzcloud login","genzcloud projects list"])assert.ok(intro.includes(cmd));
 assert.ok(intro.includes("get-started/quickstart/index.html"));
 for(const {p,html} of docs.slice(1))assert.ok(!html.includes('class="hero-terminal"'),p.route);
});

test("every generated page references the content-fingerprinted stylesheet",async()=>{
 const expected=await readFile(path.join(root,"assets/docs.css"));
 const fingerprint=createHash("sha256").update(expected).digest("hex").slice(0,16);
 const name="docs."+fingerprint+".css";
 assert.deepEqual(await readFile(path.join(dist,"assets",name)),expected);
 for(const {p,html} of docs){
  const relative="../".repeat(p.route?p.route.split("/").length:0);
  assert.ok(html.includes('rel="stylesheet" href="'+relative+'assets/'+name+'"'),p.route);
  assert.ok(!html.includes('rel="stylesheet" href="'+relative+'assets/docs.css"'),p.route);
 }
});

test("developer resources cover five real, searchable documentation sections",async()=>{
 const required={sdk:["GenzcloudClient","read-only","genzcloud-sdk-js","genzcloud-sdk-python"],examples:["styles.css","npm run build","genzcloud-templates"],errors:["nonempty index.html","Deployment superseded","429"],registry:["openssl version","trivy --version","limited preview"],changelog:["January 2, 2027","0.2.1","0.1.0"]};
 const sandbox={window:{}};vm.runInNewContext(await readFile(path.join(dist,"assets/search-index.js"),"utf8"),sandbox);
 for(const [route,keywords] of Object.entries(required)){
  const page=docs.find(x=>x.p.route===route);assert.ok(page,route);
  assert.equal(page.p.group,"Developer resources");
  assert.ok(docs[0].html.includes(route+"/index.html"));
  const record=sandbox.window.GENZ_DOCS.find(r=>r.path===route+"/index.html");assert.ok(record);
  for(const k of keywords){assert.ok(record.text.includes(k),route+": "+k);}
 }
});

test("search index URL is fingerprinted so new content replaces browser-cached data",async()=>{
 const bytes=await readFile(path.join(dist,"assets/search-index.js"));
 const name="search-index."+createHash("sha256").update(bytes).digest("hex").slice(0,16)+".js";
 assert.deepEqual(await readFile(path.join(dist,"assets",name)),bytes);
 for(const {p,html} of docs){
  const relative="../".repeat(p.route?p.route.split("/").length:0);
  assert.ok(html.includes('src="'+relative+'assets/'+name+'"'),p.route);
  assert.ok(!html.includes('src="'+relative+'assets/search-index.js"'),p.route);
 }
});
