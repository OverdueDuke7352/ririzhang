const C="rrz-1.43.2-mxgshizs";
const CORE=["./","index.html","anthropic-sdk.js","liquidGL.js","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>{ e.waitUntil(caches.open(C).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:"reload"})))).then(()=>self.skipWaiting())); });
self.addEventListener("activate",e=>{ e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith("rrz-")&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())); });
self.addEventListener("fetch",e=>{
  const r=e.request, u=new URL(r.url);
  if(r.method!=="GET"||u.hostname==="api.anthropic.com") return;
  const nav=r.mode==="navigate";
  e.respondWith(caches.open(C).then(async c=>{
    const hit=await c.match(nav?"index.html":r,{ignoreSearch:nav});
    const net=fetch(r).then(res=>{ if(res&&(res.ok||res.type==="opaque")) c.put(nav?"index.html":r,res.clone()); return res; }).catch(()=>null);
    if(hit){ e.waitUntil(net); return hit; }
    return (await net)||new Response("",{status:504});
  }));
});
