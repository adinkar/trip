const V='20261225080535',C='trip-'+V;
const A=['./','index.html','d3.min.js','geo.json','data.json','guest.json','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png',
'fonts/barlow-latin-400-normal.woff2','fonts/barlow-latin-500-normal.woff2','fonts/barlow-latin-600-normal.woff2','fonts/barlow-condensed-latin-600-normal.woff2','fonts/barlow-condensed-latin-700-normal.woff2',...["img/20669c30f10e082fd129.bin", "img/f8ad4714669f7a788f1d.bin", "img/11be3b2415c82b0f0eae.bin", "img/558caa8bd8776dfb122f.bin", "img/8ab38c14798483b516ad.bin", "img/841b90e5606ef53e43e7.bin", "img/4c1f2239d43cb76361e1.bin", "img/b7e584edf57011831a10.bin", "img/9d3c09bc8d4a32149a4c.bin", "img/331fed0ca32036b67d5c.bin", "img/d3fd85fe08c1e931d4dc.bin", "img/4f8be4cb751f1a4c8d46.bin", "img/70c506b2814120a7d05e.bin", "img/4f63f6e5775e77d8ab60.bin", "img/54ef008114bf0831d4ce.bin", "img/bff0426155572879fccd.bin", "img/d9c63e691380f1e8d323.bin", "img/8c7791ef72a0e72680f1.bin", "img/7abbd0a9471c037fbb61.bin", "img/07997fe4b1d3ab7e193e.bin", "img/85469cea947c18df018a.bin", "img/40986ed9605f4779c6d7.bin", "img/aa8c45da2ea7f83e1794.bin", "img/351a2ab560ed285b91ec.bin", "img/dfd8e29417ee9e3f0fbd.bin", "img/c4081857974113c2a38c.bin", "img/c42e1276e2d65e060cf9.bin", "img/6e15538ac940b8ede2d8.bin"]];
self.addEventListener('install',e=>{e.waitUntil((async()=>{const c=await caches.open(C);
  /* images have content-hashed names: reuse saved copies, download only what is new */
  await Promise.all(A.map(async u=>{if(u.startsWith('img/')){const old=await caches.match(u);if(old){await c.put(u,old);return;}}
    const res=await fetch(new Request(u,{cache:'reload'}));if(!res.ok)throw new Error(u);await c.put(u,res);}));
  await self.skipWaiting();})());});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
  if(u.pathname.endsWith('version.json')){e.respondWith(fetch(r,{cache:'no-store'}).catch(()=>new Response('{}',{headers:{'content-type':'application/json'}})));return;}
  e.respondWith(caches.open(C).then(async c=>{
    /* saved copy first: opens instantly; updates arrive via version.json and the update bar */
    if(r.mode==='navigate'){const s=await c.match('index.html');if(s)return s;}
    const hit=await c.match(r,{ignoreSearch:true});if(hit)return hit;
    const res=await fetch(r).catch(()=>null);if(res&&res.ok)c.put(r,res.clone());return res||new Response('Offline',{status:503});
  }));
});
