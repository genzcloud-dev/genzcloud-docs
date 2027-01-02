import {mkdir, readFile, writeFile, cp} from "node:fs/promises";
import {fileURLToPath} from "node:url";
import {createHash} from "node:crypto";
import path from "node:path";
const cwd=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const dist=path.join(cwd,"dist"), content=path.join(cwd,"content");
// Content fingerprint prevents browsers from combining new HTML with old cached styles.
const cssBytes=await readFile(path.join(cwd,"assets","docs.css"));
const cssName="docs."+createHash("sha256").update(cssBytes).digest("hex").slice(0,16)+".css";
const pages=JSON.parse(await readFile(path.join(content,"pages.json"),"utf8"));
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const routeFile=route=>route?route+"/index.html":"index.html";
const routeMap=new Set(pages.map(p=>p.route));
const depth=p=>p.route?p.route.split("/").length:0;
const base=p=>"../".repeat(depth(p));
function href(url,p){
  if(url.startsWith("/")){
    const route=url.replace(/^\/|\/$/g,"");
    if(!routeMap.has(route))throw Error("Unknown route "+url);
    return base(p)+routeFile(route);
  }
  if(!/^https:\/\/[a-z0-9.-]+(?:[/?#]|$)/i.test(url)&&!/^#[a-z0-9-]+$/.test(url))throw Error("Unsafe or unsupported link "+url);
  return url;
}
function inline(s,p){
  return esc(s).replace(/\[([^\]]+)\]\((https:\/\/[^)\s]+|\/[^)\s]*|#[^)\s]+)\)/g,(_,label,url)=>'<a href="'+esc(href(url.replace(/&amp;/g,"&"),p))+'">'+label+"</a>").replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>");
}
function markdown(md,p){
 const lines=md.replace(/\r\n/g,"\n").split("\n");let html=[],toc=[],used=new Set(),i=0;
 const flush=(st,body)=>html.push("<"+st+">"+body+"</"+st+">");
 while(i<lines.length){
  const l=lines[i].trim(); if(!l){i++;continue;}
  if(l.startsWith("~~~")){
   const lang=l.slice(3).trim()||"text",code=[];i++;
   while(i<lines.length&&!lines[i].trim().startsWith("~~~"))code.push(lines[i++]);
   if(i>=lines.length)throw Error("Unclosed code fence "+p.route);
   i++;html.push('<div class="code-block"><div class="code-top"><span>'+esc(lang)+'</span><button class="copy-code" type="button" aria-label="Copy code">Copy</button></div><pre><code>'+esc(code.join("\n"))+'</code></pre></div>');continue;
  }
  const heading=l.match(/^(#{2,3})\s+(.+)$/);
  if(heading){
   const tag="h"+heading[1].length,id=heading[2].toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
   if(used.has(id))throw Error("Duplicate heading "+id);used.add(id);toc.push({id,title:heading[2],level:heading[1].length});
   html.push("<"+tag+' id="'+id+'">'+inline(heading[2],p)+' <a class="anchor" href="#'+id+'" aria-label="Link to section">#</a></'+tag+">");i++;continue;
  }
  if(l.startsWith("> ")){flush("aside",'<div class="callout-mark" aria-hidden="true">i</div><div>'+inline(l.slice(2),p)+"</div>");i++;continue;}
  if(l.startsWith("|")&&lines[i+1]?.trim().match(/^\|\s*[-:]/)){
   const cells=s=>s.trim().slice(1,-1).split("|").map(c=>c.trim());const headers=cells(l);i+=2;
   const rows=[];while(i<lines.length&&lines[i].trim().startsWith("|"))rows.push(cells(lines[i++]));
   html.push('<div class="table-scroll"><table><thead><tr>'+headers.map(c=>"<th>"+inline(c,p)+"</th>").join("")+"</tr></thead><tbody>"+rows.map(r=>"<tr>"+r.map(c=>"<td>"+inline(c,p)+"</td>").join("")+"</tr>").join("")+"</tbody></table></div>");continue;
  }
  const bullet=l.match(/^(-|\d+\.)\s+(.+)$/);
  if(bullet){const tag=bullet[1]==="-"?"ul":"ol",items=[],rx=tag==="ul"?/^-\s+(.+)$/:/^\d+\.\s+(.+)$/;while(i<lines.length&&rx.test(lines[i].trim()))items.push("<li>"+inline(lines[i++].trim().match(rx)[1],p)+"</li>");flush(tag,items.join(""));continue;}
  const para=[l];i++;while(i<lines.length&&lines[i].trim()&&!/^(#{2,3}\s|~~~|> |- |\d+\. |\|)/.test(lines[i].trim()))para.push(lines[i++].trim());flush("p",inline(para.join(" "),p));
 }
 return {html:html.join("\n"),toc};
}
function nav(p){return [...new Set(pages.map(x=>x.group))].map(group=>'<section class="nav-group"><h2>'+esc(group)+'</h2>'+pages.filter(x=>x.group===group).map(x=>'<a'+(x.route===p.route?' aria-current="page" class="selected"':'')+' href="'+base(p)+routeFile(x.route)+'">'+esc(x.title)+'</a>').join("")+"</section>").join("");}
const github="https://github.com/genzcloud-dev";
const card=(p,target,label,desc,icon)=>'<a class="feature-card" href="'+href(target,p)+'"><span class="feature-icon" aria-hidden="true">'+icon+'</span><strong>'+label+' <span aria-hidden="true">↗</span></strong><span>'+desc+"</span></a>";
function template(p,parsed,idx){
 const back=base(p), home=back+"index.html";
 const toc=parsed.toc.map(t=>'<a class="level-'+t.level+'" href="#'+t.id+'">'+esc(t.title)+'</a>').join("");
 const prev=pages[idx-1],next=pages[idx+1];
 const linkPage=(x,label)=>x?'<a class="pager-link" href="'+back+routeFile(x.route)+'"><small>'+label+'</small><strong>'+esc(x.title)+'</strong></a>':'<span></span>';
 const cards=p.route?"":'<div class="hero"><div class="hero-content"><div class="eyebrow"><span class="signal"></span> BUILT FOR DEVELOPERS</div><h2>From code to cloud.</h2><p>Build, deploy and ship on GENZCLOUD.</p><a href="'+href("/get-started/quickstart/",p)+'">Deploy your first site <span>→</span></a></div><div class="hero-terminal" aria-label="Example GENZCLOUD CLI commands"><div class="hero-terminal-bar" aria-hidden="true"><i></i><i></i><i></i><span>GENZCLOUD CLI</span></div><pre><code><b>$</b> genzcloud --version\n<b>$</b> genzcloud login\n<b>$</b> genzcloud projects list</code></pre><small>Get started from your terminal</small></div><div class="hero-grid" aria-hidden="true"></div></div><div class="feature-grid">'+card(p,"/deploy/zip/","ZIP deploy","Upload your site","↑")+card(p,"/deploy/github/","GitHub","Deploy a repository","⌘")+card(p,"/cli/install/","CLI","Ship from the terminal",">_")+card(p,"/reference/api/","API","Integrate your workflow","{}")+"</div>";
 return '<!doctype html><html lang="en" data-base="'+back+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="description" content="'+esc(p.description)+'"><meta name="color-scheme" content="light dark"><title>'+esc(p.title)+' | GENZCLOUD Docs</title><link rel="icon" type="image/png" sizes="544x544" href="'+back+'assets/genzcloud-icon.png"><link rel="stylesheet" href="'+back+'assets/'+cssName+'"><script src="'+back+'assets/theme-init.js"></script></head><body><a class="skip" href="#main">Skip to content</a><header class="topbar"><div class="header-inner"><button class="icon-button mobile-menu" id="menu-toggle" aria-label="Toggle navigation" aria-expanded="false" type="button">☰</button><a class="brand" href="'+home+'" aria-label="GENZCLOUD Docs home"><span class="brand-logo"><img class="brand-wordmark" width="2111" height="350" src="'+back+'assets/genzcloudlogo.png" alt="GENZCLOUD"></span><span class="docs-label">DOCS</span></a><button type="button" class="search-button" id="search-open"><span class="magnifier" aria-hidden="true">⌕</span> <span>Search documentation</span><kbd>Ctrl K</kbd></button><nav class="header-links" aria-label="External links"><a href="https://genzcloud.site/">Website <span>↗</span></a><a href="'+github+'">GitHub <span>↗</span></a></nav><button class="icon-button" type="button" id="theme-toggle" aria-label="Switch color theme">◐</button></div></header><div class="layout"><nav class="sidebar" id="sidebar" aria-label="Documentation"><div class="beta"><span class="signal"></span> Developer Beta</div>'+nav(p)+'<div class="sidebar-footer"><a href="https://genzcloud.site/status">System status ↗</a><span>GENZCLOUD Docs</span></div></nav><main class="main" id="main" tabindex="-1"><div class="breadcrumbs"><a href="'+home+'">Docs</a><span>›</span><span>'+esc(p.group)+'</span>'+(p.route?'<span>›</span><span>'+esc(p.title)+'</span>':'')+'</div><div class="page-heading"><div><h1>'+esc(p.title)+'</h1><p class="description">'+esc(p.description)+'</p></div><button type="button" class="copy-page" aria-label="Copy this page as Markdown">Copy page</button></div>'+cards+'<article id="article">'+parsed.html+'</article><div class="pager">'+linkPage(prev,"← Previous")+linkPage(next,"Next →")+'</div><footer><span class="footer-brand"><img width="26" height="26" src="'+back+'assets/genzcloud-icon.png" alt="">© GENZCLOUD · Built in Cambodia</span><a href="'+back+(p.route?"markdown/"+p.route+".md":"markdown/introduction.md")+'">Markdown version ↗</a></footer></main><aside class="toc"><strong>On this page</strong><div class="toc-links">'+toc+'</div><div class="toc-bottom"><a href="https://genzcloud.site/status">System status ↗</a><a href="'+github+'">Official GitHub ↗</a><a href="#main">Back to top ↑</a></div></aside></div><dialog id="search-dialog" aria-label="Search documentation"><div class="search-dialog-top"><span aria-hidden="true">⌕</span><input id="search-input" placeholder="Search documentation..." autocomplete="off" type="search" aria-label="Search documentation"><button id="search-close" type="button">Esc</button></div><div id="search-results" aria-live="polite"></div><div class="search-footer">Choose a result to jump directly to its documentation.</div></dialog><script src="'+back+'assets/'+searchName+'"></script><script src="'+back+'assets/docs.js" defer></script></body></html>';
}
await mkdir(dist,{recursive:true});await cp(path.join(cwd,"assets"),path.join(dist,"assets"),{recursive:true});
await writeFile(path.join(dist,"assets",cssName),cssBytes);
const records=await Promise.all(pages.map(async p=>{
 const source=p.route||"introduction";
 const md=await readFile(path.join(content,source+".md"),"utf8");
 const parsed=markdown(md,p);
 return {p,source,md,parsed};
}));
const index=records.map(({p,source,md,parsed})=>({title:p.title,description:p.description,group:p.group,path:routeFile(p.route),markdown:"markdown/"+source+".md",headings:parsed.toc,text:md}));
const searchBytes="window.GENZ_DOCS="+JSON.stringify(index).replace(/</g,"\\u003c")+";\n";
const searchName="search-index."+createHash("sha256").update(searchBytes).digest("hex").slice(0,16)+".js";
await writeFile(path.join(dist,"assets",searchName),searchBytes);
// Preserve the unversioned URL for older cached HTML.
await writeFile(path.join(dist,"assets/search-index.js"),searchBytes);
for(let i=0;i<records.length;i++){
 const {p,source,md,parsed}=records[i];const file=path.join(dist,routeFile(p.route));
 await mkdir(path.dirname(file),{recursive:true});await writeFile(file,template(p,parsed,i));
 const mdFile=path.join(dist,"markdown",source+".md");await mkdir(path.dirname(mdFile),{recursive:true});await writeFile(mdFile,"# "+p.title+"\n\n"+md);
}
await writeFile(path.join(dist,"404.html"),'<!doctype html><html lang="en"><meta charset="utf-8"><title>Page not found | GENZCLOUD Docs</title><link rel="icon" type="image/png" href="/assets/genzcloud-icon.png"><h1>Page not found</h1><p><a href="/index.html">Return to documentation</a></p></html>');
console.log("Built "+pages.length+" documentation pages in dist/");
