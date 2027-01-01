(()=>{
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],base=document.documentElement.dataset.base||"";
const theme=$("#theme-toggle"), menu=$("#menu-toggle"), sidebar=$("#sidebar"), dialog=$("#search-dialog"), input=$("#search-input"), results=$("#search-results"), opener=$("#search-open");
const setTheme=dark=>{document.documentElement.dataset.theme=dark?"dark":"light";theme.textContent=dark?"☀":"◐";theme.setAttribute("aria-label",dark?"Switch to light mode":"Switch to dark mode");try{localStorage.setItem("genz-docs-theme",dark?"dark":"light");}catch{}};
theme.addEventListener("click",()=>setTheme(document.documentElement.dataset.theme!=="dark"));
theme.textContent=document.documentElement.dataset.theme==="dark"?"☀":"◐";
menu.addEventListener("click",()=>{let open=sidebar.classList.toggle("open");menu.setAttribute("aria-expanded",open?"true":"false");});
sidebar.addEventListener("click",e=>{if(e.target.closest("a")){sidebar.classList.remove("open");menu.setAttribute("aria-expanded","false");}});
async function copy(text,b){try{if(navigator.clipboard?.writeText)await navigator.clipboard.writeText(text);else{const t=document.createElement("textarea");t.value=text;t.style.position="fixed";t.style.opacity=0;document.body.append(t);t.select();if(!document.execCommand("copy"))throw Error("copy");t.remove();}const old=b.textContent;b.textContent="Copied!";setTimeout(()=>b.textContent=old,1500);}catch{b.textContent="Could not copy";setTimeout(()=>b.textContent="Copy",1500);}}
all(".copy-code").forEach(b=>b.addEventListener("click",()=>copy(b.closest(".code-block").querySelector("code").textContent,b)));
$(".copy-page").addEventListener("click",e=>{const data=(window.GENZ_DOCS||[]).find(x=>x.title===$(".page-heading h1").textContent);if(data)copy("# "+data.title+"\n\n"+data.text,e.currentTarget);});
function render(){
 const raw=input.value.trim().toLowerCase();const words=raw.split(/\s+/).filter(Boolean);const data=window.GENZ_DOCS||[];
 const ranked=data.map(x=>{const title=x.title.toLowerCase(),head=x.headings.map(t=>t.title).join(" ").toLowerCase(),desc=x.description.toLowerCase(),full=x.text.toLowerCase();let score=0;for(const w of words){if(title.includes(w))score+=12;else if(head.includes(w))score+=7;else if(desc.includes(w))score+=5;else if(full.includes(w))score+=1;else return null;}return {x,score};}).filter(Boolean).sort((a,b)=>b.score-a.score).slice(0,raw?12:6);
 results.replaceChildren();
 if(!ranked.length){const p=document.createElement("p");p.textContent="No results. Try ZIP, CLI, GitHub or domains.";results.append(p);return;}
 if(!raw){const p=document.createElement("p");p.textContent="Popular documentation";results.append(p);}
 for(const {x} of ranked){const a=document.createElement("a");a.className="search-result";let heading=raw&&x.headings.find(h=>words.every(w=>h.title.toLowerCase().includes(w)));a.href=base+x.path+(heading?"#"+heading.id:"");const s=document.createElement("small");s.textContent=x.group;const t=document.createElement("strong");t.textContent=x.title+(heading?" · "+heading.title:"");const d=document.createElement("span");d.textContent=x.description;a.append(s,t,d);results.append(a);}
}
function open(){if(!dialog.open){dialog.showModal();input.value="";render();input.focus();}}
opener.addEventListener("click",open);$("#search-close").addEventListener("click",()=>dialog.close());dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close();});dialog.addEventListener("close",()=>opener.focus());input.addEventListener("input",render);
document.addEventListener("keydown",e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();open();}if(dialog.open&&e.key==="ArrowDown"){e.preventDefault();const links=all("#search-results a");const i=links.indexOf(document.activeElement);links[Math.min(i+1,links.length-1)]?.focus();}if(dialog.open&&e.key==="ArrowUp"){e.preventDefault();const links=all("#search-results a");const i=links.indexOf(document.activeElement);(links[i-1]||input).focus();}});
input.addEventListener("keydown",e=>{if(e.key==="Enter")$("#search-results a")?.click();});
if("IntersectionObserver"in window){let obs=new IntersectionObserver(entries=>{for(const x of entries)if(x.isIntersecting){all(".toc-links a").forEach(a=>a.classList.toggle("active",a.getAttribute("href")==="#"+x.target.id));}},{rootMargin:"-80px 0px -60% 0px"});all("article h2, article h3").forEach(h=>obs.observe(h));}
})();
