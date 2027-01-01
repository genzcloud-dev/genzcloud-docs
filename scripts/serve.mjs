import http from "node:http";
import {readFile,stat,watch} from "node:fs/promises";
import {spawnSync} from "node:child_process";
import path from "node:path";
import {fileURLToPath} from "node:url";
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),".."), dist=path.join(root,"dist");
const port=Number(process.env.PORT||4178); 
function build(){const x=spawnSync(process.execPath,[path.join(root,"scripts/build.mjs")],{stdio:"inherit"});return x.status===0;}
if(!build())process.exit(1);
if(process.argv.includes("--watch")){
 for(const folder of ["content","assets","scripts"])(async()=>{let timer;for await(const event of watch(path.join(root,folder),{recursive:true})){clearTimeout(timer);timer=setTimeout(build,200);}})().catch(e=>console.warn("Watch unavailable:",e.message));
}
const mime={".html":"text/html; charset=utf-8",".css":"text/css; charset=utf-8",".js":"application/javascript; charset=utf-8",".md":"text/markdown; charset=utf-8",".svg":"image/svg+xml",".png":"image/png"};
http.createServer(async(req,res)=>{try{
 let target=path.resolve(dist,"."+decodeURIComponent(new URL(req.url,"http://localhost").pathname));
 if(target!==dist&&!target.startsWith(dist+path.sep)){res.writeHead(403).end();return;}
 if((await stat(target)).isDirectory())target=path.join(target,"index.html");
 const body=await readFile(target);res.writeHead(200,{"Content-Type":mime[path.extname(target)]||"application/octet-stream"}).end(body);
}catch{res.writeHead(404,{"Content-Type":"text/html; charset=utf-8"}).end("<h1>Not found</h1>");}}).listen(port,"127.0.0.1",()=>console.log("Docs preview: http://127.0.0.1:"+port));
