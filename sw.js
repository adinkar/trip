const V='20261217142539',C='trip-'+V;
const A=['./','index.html','d3.min.js','geo.json','data.json','guest.json','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png',
'fonts/barlow-latin-400-normal.woff2','fonts/barlow-latin-500-normal.woff2','fonts/barlow-latin-600-normal.woff2','fonts/barlow-condensed-latin-600-normal.woff2','fonts/barlow-condensed-latin-700-normal.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim()));});
const FRESH=p=>p.endsWith('/')||p.endsWith('index.html')||p.endsWith('data.json')||p.endsWith('guest.json');
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
  if(u.pathname.endsWith('version.json')){e.respondWith(fetch(r,{cache:'no-store'}).catch(()=>new Response('{}',{headers:{'content-type':'application/json'}})));return;}
  e.respondWith(caches.open(C).then(async c=>{
    const key=r.mode==='navigate'?'index.html':r;
    if(r.mode==='navigate'||FRESH(u.pathname)){
      /* network first, so a new version shows at once; fall back to the saved copy after 3 s or offline */
      const net=fetch(r.mode==='navigate'?'index.html':r,{cache:'no-cache'}).then(res=>{if(res&&res.ok)c.put(key,res.clone());return res;});
      const slow=new Promise(res=>setTimeout(()=>res(null),3000));
      const hit=await Promise.race([net.catch(()=>null),slow]);
      if(hit&&hit.ok)return hit;
      const saved=await c.match(key,{ignoreSearch:true});if(saved){e.waitUntil(net.catch(()=>{}));return saved;}
      return (await net.catch(()=>null))||new Response('Offline',{status:503});
    }
    const hit=await c.match(r,{ignoreSearch:true});if(hit)return hit;
    const res=await fetch(r).catch(()=>null);if(res&&res.ok)c.put(r,res.clone());return res||new Response('Offline',{status:503});
  }));
});
