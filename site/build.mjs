import {readFileSync,writeFileSync,mkdirSync,existsSync,renameSync,rmSync} from "node:fs";
import {resolve,dirname,join,relative,isAbsolute} from "node:path";
import {fileURLToPath} from "node:url";
import {createHash} from "node:crypto";
function renderSite(read){
 const need=(v,m)=>{if(!v)throw Error(m)};
 const map=JSON.parse(read("page-map.json")),reader=JSON.parse(read("reader-model.json")),graph=JSON.parse(read("content-graph.json")),pub=JSON.parse(read("publication.json"));
 const schema=read("contracts/mvp-contract.schema.json"),operations=read("contracts/mvp-operations.json");
 const defs=JSON.parse(schema).$defs,cat=JSON.parse(operations);
 need(map.version==="R11"&&reader.version===map.readerModelVersion&&graph.version===map.contentGraphVersion&&cat.version==="MVP-C01-draft.1","source revision");
 need(reader.layers&&reader.layers.general&&reader.layers.engineering&&Object.keys(reader.pages).length===Object.keys(map.pages).length,"reader layer coverage");
 need(Array.isArray(graph.concepts)&&graph.concepts.length>=20&&Array.isArray(graph.relationships)&&Array.isArray(graph.crossPageFlows),"content graph coverage");
 const conceptIds=new Set(graph.concepts.map(x=>x.id));
 need(conceptIds.size===graph.concepts.length,"duplicate content concept");
 need(graph.concepts.every(x=>x.owner&&x.owner.page&&x.owner.section&&x.label&&x.question&&Array.isArray(x.sources)&&x.sources.length>0),"content concept metadata");
 need(graph.relationships.every(x=>conceptIds.has(x.from)&&conceptIds.has(x.to)&&x.type),"content graph relationship");
 need(graph.crossPageFlows.every(x=>x.id&&Array.isArray(x.steps)&&x.steps.every(([p,s])=>map.pages[p]&&map.pages[p].readingOrder.includes(s))),"cross-page flow reference");
 need(graph.concepts.every(x=>map.pages[x.owner.page]?.readingOrder.includes(x.owner.section)&&(x.views||[]).every(v=>map.pages[v.page]?.readingOrder.includes(v.section))),"concept owner/view reference");
 need(Object.entries(graph.pageRoles).every(([p,x])=>(p==="hgr-01/"||map.pages[p])&&[...(x.owns||[]),...(x.mustNotOwn||[]),...(x.authoritativeFor||[])].every(id=>conceptIds.has(id))),"page role concept reference");
 need(JSON.stringify(Object.keys(cat.operations))===JSON.stringify(map.operationOrder),"operation set changed");
 need(JSON.stringify(Object.keys(defs))===JSON.stringify(map.definitionOrder),"definition set changed");
 need(JSON.stringify(cat.operations)===JSON.stringify(map.operationDescriptor),"operation contract changed");
 const used=new Set(),out={};
 for(const [page,info] of Object.entries(map.pages)){
  const frags=JSON.parse(read(info.components)),seen=new Set(),order=[];
  need(reader.pages[page]&&JSON.stringify(reader.pages[page].sectionOrder)===JSON.stringify(info.readingOrder),"reader model order "+page);
  need(reader.pages[page].sections&&info.readingOrder.every(k=>{const s=reader.pages[page].sections[k];return s&&["general","engineering","both"].includes(s.layer)&&s.purpose&&s.readerQuestion&&Array.isArray(s.authorityRefs)&&s.authorityRefs.length>0&&Array.isArray(s.conceptIds)&&s.conceptIds.length>0&&s.conceptIds.every(id=>conceptIds.has(id));}),"reader section metadata "+page);
  const html=read(info.template).replace(/@@SLOT:([a-zA-Z0-9_-]+)@@/g,(_,key)=>{
   need(Object.hasOwn(frags,key)&&!seen.has(key),"missing or duplicate section "+key);
   seen.add(key);if(key.startsWith("section-"))order.push(key.slice(8));return frags[key];
  });
  need(seen.size===Object.keys(frags).length&&JSON.stringify(order)===JSON.stringify(info.readingOrder),"reading order mismatch "+page);
  need(!/@@(?:SLOT|PUB|DEF|ROW):/.test(html),"unresolved template token");
  const forbidden=["TWINMOD","SE-RC01","Codex","ChatGPT","菇菇雞","果子","MVP-C01-draft.1","HGR-R0","NCK-DOCSET"];
  need(!forbidden.some(x=>html.includes(x)),"internal term in public page "+page);
  out[page]=html;
 }
 need(Object.keys(pub.blocks||{}).length===0&&used.size===0,"unexpected publication blocks");
 out["design.css"]=read("assets/design.css");out["navigation.css"]=read("assets/navigation.css");
 out["site/REVIEW-READINESS-L3-R2.md"]=read("REVIEW-READINESS-L3-R2.md");

 return out;
}
const root=dirname(fileURLToPath(import.meta.url));
const read=n=>{const p=resolve(root,n),r=relative(root,p);if(r.startsWith("..")||isAbsolute(r))throw Error("source path escape");return readFileSync(p,"utf8");};
const map=JSON.parse(read("page-map.json"));
const reader=JSON.parse(read("reader-model.json")),graph=JSON.parse(read("content-graph.json"));
const sourcePaths=new Set([...Object.values(reader.pages).flatMap(p=>Object.values(p.sections).flatMap(s=>s.authorityRefs)),...graph.concepts.flatMap(c=>c.sources)]);
for(const source of sourcePaths){const target=resolve(root,"..",source),rel=relative(resolve(root,".."),target);if(rel.startsWith("..")||isAbsolute(rel)||!existsSync(target))throw Error("missing or unsafe authority source "+source);}
for(const [n,h] of Object.entries(map.contractHashes))if(createHash("sha256").update(read("contracts/"+n)).digest("hex")!==h)throw Error("contract digest mismatch "+n);
const output=renderSite(read);
if(existsSync(join(root,"..","mvp-contract.schema.json"))||existsSync(join(root,"..","mvp-operations.json")))throw Error("internal draft contracts must not be published");
const reviewRoot=join(root,"..","hgr-01"),catalogText=readFileSync(join(reviewRoot,"catalog.json"),"utf8"),review=JSON.parse(catalogText);
if(review.snapshot!=="nooki-engineering-review-20261213"||review.documents.length!==14||new Set(review.documents.map(d=>d.name)).size!==14)throw Error("review catalog");
output["hgr-01/catalog.json"]=catalogText;
output["hgr-01/index.html"]=readFileSync(join(reviewRoot,"index.html"),"utf8");
for(const d of review.documents){
 if(!/^[a-zA-Z0-9&_.-]+$/.test(d.name)||d.name==="."||d.name===".."||!["documents/","review-documents/"].some(prefix=>d.path===prefix+d.name))throw Error("review path "+d.name);
 const buf=readFileSync(join(reviewRoot,d.path));
 if(buf.length!==d.bytes||createHash("sha256").update(buf).digest("hex")!==d.sha256)throw Error("review digest "+d.name);
 output["hgr-01/"+d.path]=buf.toString("utf8");
}
if(!Array.isArray(review.assets)||review.assets.length!==14||new Set(review.assets.map(a=>a.name)).size!==14)throw Error("review diagrams");
for(const a of review.assets){
 if(!/^[a-zA-Z0-9_.-]+\.svg$/.test(a.name)||a.path!=="documents/diagrams/"+a.name)throw Error("diagram path "+a.name);
 const buf=readFileSync(join(reviewRoot,"documents","diagrams",a.name));
 if(buf.length!==a.bytes||createHash("sha256").update(buf).digest("hex")!==a.sha256)throw Error("diagram digest "+a.name);
 output["hgr-01/"+a.path]=buf.toString("utf8");
}
for(const name of ["vendor/purify.min.js","vendor/THIRD-PARTY-NOTICES.md","reader.css","reader.js"])output["hgr-01/"+name]=readFileSync(join(reviewRoot,name),"utf8");
if(process.argv[2]==="--check"){
 for(const [n,v] of Object.entries(output))if(readFileSync(join(root,"..",n),"utf8")!==v)throw Error("generated output differs: "+n);
 console.log(Object.keys(output).length+" generated outputs match; review documents and diagrams verified");
}else{
 if(process.argv[2]!=="--output"||!process.argv[3])throw Error("usage: node site/build.mjs --check | --output NEW_DIR");
 const dest=resolve(process.argv[3]),stage=dest+".staging";
 if(existsSync(dest)||existsSync(stage))throw Error("existing snapshot preserved");
 mkdirSync(stage,{recursive:true});
 try{for(const [n,v] of Object.entries(output)){mkdirSync(dirname(join(stage,n)),{recursive:true});writeFileSync(join(stage,n),v,"utf8");}renameSync(stage,dest);}
 catch(e){rmSync(stage,{recursive:true,force:true});throw e;}
 console.log("generated "+Object.keys(output).length+" files");
}
