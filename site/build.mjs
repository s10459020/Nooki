import {readFileSync,writeFileSync,mkdirSync,existsSync,renameSync,rmSync} from "node:fs";
import {resolve,dirname,join,relative,isAbsolute} from "node:path";
import {fileURLToPath} from "node:url";
import {createHash} from "node:crypto";
function renderSite(read){
 const need=(v,m)=>{if(!v)throw Error(m)},esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
 const map=JSON.parse(read("page-map.json")),pub=JSON.parse(read("publication.json")),sb=read("contracts/mvp-contract.schema.json"),cb=read("contracts/mvp-operations.json"),defs=JSON.parse(sb).$defs,cat=JSON.parse(cb),ops=cat.operations;
 need(map.version==="R7"&&cat.version==="MVP-C01-draft.1","revision");need(JSON.stringify(Object.keys(ops))===JSON.stringify(map.operationOrder)&&JSON.stringify(Object.keys(defs))===JSON.stringify(map.definitionOrder),"contract set/order changed");need(JSON.stringify(ops)===JSON.stringify(map.operationDescriptor),"operation descriptor changed, review display and policy");
 const used=new Set(),ud=new Set(),ur=new Set(),out={};
 const block=(k,p,section)=>{const b=pub.blocks[k];need(b&&b.page===p&&b.section===section&&b.authority==="candidate"&&p!=="index.html"&&b.refs.length&&!used.has(k),"invalid block "+k);used.add(k);let s=`<div class="design-detail"><h3>${esc(b.title)}</h3><p class="candidate-label">設計候選 · 尚未共同採用</p><p>${esc(b.lead)}</p>`;if(b.headers){need(b.rows.every(x=>x.length===b.headers.length),"row shape");s+=`<div class="${p==="backend.html"?"table-scroll":"table-wrap"}"><table${p==="backend.html"?"":" class=\"matrix\""}><thead><tr>${b.headers.map(x=>`<th scope="col">${esc(x)}</th>`).join("")}</tr></thead><tbody>${b.rows.map(r=>"<tr>"+r.map(x=>`<td>${esc(x)}</td>`).join("")+"</tr>").join("")}</tbody></table></div>`}if(b.tail)s+=`<p>${esc(b.tail)}</p>`;return s+"</div>"};
 for(const [p,info] of Object.entries(map.pages)){const frags=JSON.parse(read(info.components)),seen=new Set(),order=[];
  const expand=(s,section=null)=>s.replace(/@@SLOT:([a-zA-Z0-9_-]+)@@/g,(_,k)=>{need(Object.hasOwn(frags,k)&&!seen.has(k),"missing/duplicate slot "+k);seen.add(k);let sec=section;if(k.startsWith("section-")){sec=k.slice(8);order.push(sec)}return expand(frags[k],sec)}).replace(/@@PUB:([a-z0-9-]+)@@/g,(_,k)=>block(k,p,section));
  let s=expand(read(info.template));need(seen.size===Object.keys(frags).length&&JSON.stringify(order)===JSON.stringify(info.readingOrder),"incomplete composition "+p);
  if(p==="backend.html"){s=s.replace(/@@DEF:(\w+)@@/g,(_,k)=>{need(Object.hasOwn(defs,k)&&!ud.has(k),"bad definition "+k);ud.add(k);return esc(JSON.stringify(defs[k],null,2))}).replace(/@@ROW:(\w+)@@/g,(_,k)=>{const o=ops[k],l=map.operationLabels[k];need(o&&l&&!ur.has(k)&&["read","write"].includes(o.kind)&&["account","group"].includes(o.scope),"bad operation");ur.add(k);const status=o.policy==="core"?"核心草案":o.policy.startsWith("personal-")?"個人方向":o.policy.startsWith("candidate-")?"候選政策":null;need(status,"bad policy");return `<tr><td><code>${esc(k)}</code><br>${esc(l[0])}</td><td>${o.kind==="read"?"讀取":"寫入"}</td><td>${o.scope==="account"?"帳號":"群組"}</td><td>${status}<br><code>${esc(o.policy)}</code></td><td><a href="#op-${esc(k)}">${esc(l[1])}</a></td></tr>`});need(ud.size===Object.keys(defs).length&&ur.size===Object.keys(ops).length,"incomplete projection")}
  need(!/@@(?:SLOT|PUB|DEF|ROW):/.test(s),"unresolved token");out[p]=s;
 }need(used.size===Object.keys(pub.blocks).length,"unused block");out["design.css"]=read("assets/design.css");out["navigation.css"]=read("assets/navigation.css");out["mvp-contract.schema.json"]=sb;out["mvp-operations.json"]=cb;return out
}
const root=dirname(fileURLToPath(import.meta.url));const read=n=>{const p=resolve(root,n),r=relative(root,p);if(r.startsWith("..")||isAbsolute(r))throw Error("source path escape");return readFileSync(p,"utf8")};const map=JSON.parse(read("page-map.json"));for(const [n,h] of Object.entries(map.contractHashes))if(createHash("sha256").update(read("contracts/"+n)).digest("hex")!==h)throw Error("contract digest mismatch "+n);const output=renderSite(read);
// Review snapshot: preserve original bytes, verify all pinned artifacts and copy only the explicit public set.
const reviewRoot=join(root,"..","hgr-01"), reviewCatalog=readFileSync(join(reviewRoot,"catalog.json"),"utf8"), review=JSON.parse(reviewCatalog);
if(review.snapshot!=="NCK-DOCSET-R8-20261213"||review.documents.length!==14||new Set(review.documents.map(d=>d.name)).size!==14||review.documents.some(d=>["hgr-01-preparation-R5.md","document-set-manifest-R8.md","nsd-model.json"].includes(d.name)))throw Error("review catalog");
output["hgr-01/catalog.json"]=reviewCatalog;
output["hgr-01/index.html"]=readFileSync(join(reviewRoot,"index.html"),"utf8");
for(const d of review.documents){
 if(!/^[a-zA-Z0-9&_.-]+$/.test(d.name)||d.name==="."||d.name===".."||!["documents/","review-documents/"].some(prefix=>d.path===prefix+encodeURIComponent(d.name)))throw Error("review path");
 const buf=readFileSync(join(reviewRoot,d.path));
 if(buf.length!==d.bytes||createHash("sha256").update(buf).digest("hex")!==d.sha256)throw Error("review digest "+d.name);
 output["hgr-01/"+d.path]=buf.toString("utf8");
}
if(!Array.isArray(review.assets)||review.assets.length!==14||new Set(review.assets.map(a=>a.name)).size!==14)throw Error("review diagram assets");
for(const a of review.assets){
 if(!/^[a-zA-Z0-9_.-]+\.svg$/.test(a.name)||a.path!=="documents/diagrams/"+a.name)throw Error("review asset path");
 const buf=readFileSync(join(reviewRoot,"documents","diagrams",a.name));
 if(buf.length!==a.bytes||createHash("sha256").update(buf).digest("hex")!==a.sha256)throw Error("review asset digest "+a.name);
 output["hgr-01/"+a.path]=buf.toString("utf8");
}
output["hgr-01/vendor/purify.min.js"]=readFileSync(join(reviewRoot,"vendor","purify.min.js"),"utf8");
output["hgr-01/vendor/THIRD-PARTY-NOTICES.md"]=readFileSync(join(reviewRoot,"vendor","THIRD-PARTY-NOTICES.md"),"utf8");
output["hgr-01/reader.css"]=readFileSync(join(reviewRoot,"reader.css"),"utf8");
output["hgr-01/reader.js"]=readFileSync(join(reviewRoot,"reader.js"),"utf8");


if(process.argv[2]==="--check"){for(const [n,v] of Object.entries(output))if(readFileSync(join(root,"..",n),"utf8")!==v)throw Error("generated root differs: "+n);console.log(Object.keys(output).length+" generated outputs match; HGR-01 pins verified");}else{if(process.argv[2]!=="--output"||!process.argv[3])throw Error("usage: node site/build.mjs --check | --output NEW_DIR");const dest=resolve(process.argv[3]),stage=dest+".staging";if(existsSync(dest)||existsSync(stage))throw Error("existing snapshot preserved");mkdirSync(stage,{recursive:true});try{for(const [n,v] of Object.entries(output)){mkdirSync(dirname(join(stage,n)),{recursive:true});writeFileSync(join(stage,n),v,"utf8");}renameSync(stage,dest)}catch(e){rmSync(stage,{recursive:true,force:true});throw e}console.log("generated "+Object.keys(output).length+" files")}
