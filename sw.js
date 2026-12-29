// Guarda la app en el teléfono para abrirla sin internet. El avance viaja aparte.
const V='ingles-202612291312',S=['./','index.html','manifest.json','icono-192.png','icono-512.png','icono-180.png','fonts/manrope-latin-wght.woff2','fonts/bricolage-latin-wght.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>Promise.all(S.map(u=>c.add(new Request(u,{cache:'reload'}))))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('ingles-')&&x!=V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||new URL(r.url).origin!=location.origin)return;
 if(r.mode=='navigate')return e.respondWith((async()=>{const c=await caches.open(V);try{const x=await Promise.race([fetch(r.url,{cache:'no-cache'}),new Promise((_,n)=>setTimeout(n,3500))]);if(x.ok&&/html/.test(x.headers.get('content-type')))c.put('index.html',x.clone());return x}catch{return(await c.match('index.html'))||Response.error()}})());
 e.respondWith(caches.open(V).then(async c=>(await c.match(r))||fetch(r)))});
