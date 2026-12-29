// Guarda la app en el teléfono para abrirla sin internet. El avance viaja aparte.
const V='ingles-202612291531',S=['./','index.html','manifest.json','icono-192.png','icono-512.png','icono-180.png','fonts/manrope-latin-wght.woff2','fonts/bricolage-latin-wght.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>Promise.all(S.map(u=>c.add(new Request(u,{cache:'reload'}))))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('ingles-')&&x!=V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()).then(despierta)));
// Las ventanas que siguen abiertas con una versión anterior no contestan: se recargan (sin esperar la recarga, para no trabar el arranque).
const despierta=async()=>{for(const c of await self.clients.matchAll({type:'window'})){const vive=await new Promise(r=>{const m=new MessageChannel();m.port1.onmessage=()=>r(true);setTimeout(()=>r(false),1500);c.postMessage('version?',[m.port2])});if(!vive)c.navigate(c.url).catch(()=>{})}};
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||new URL(r.url).origin!=location.origin||/\/(nueva\.html|version\.json|recordatorio\.ics)$/.test(new URL(r.url).pathname))return;
 if(r.mode=='navigate')return e.respondWith((async()=>{const c=await caches.open(V);try{const x=await Promise.race([fetch(r.url,{cache:'no-cache'}),new Promise((_,n)=>setTimeout(n,1200))]);if(x.ok&&/html/.test(x.headers.get('content-type')))c.put('index.html',x.clone());return x}catch{return(await c.match('index.html'))||Response.error()}})());
 e.respondWith(caches.open(V).then(async c=>(await c.match(r))||fetch(r)))});
