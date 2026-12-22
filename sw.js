const C='runway-3',A=['./','manifest.webmanifest','gabarito.woff2','shrikhand.woff2','daily.json','gabarito-ext.woff2','icon-180.png','icon-512.png'];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(A)))});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x.startsWith('runway-')).map(x=>caches.delete(x)))).then(()=>clients.claim())));
// Network first so updates arrive; the saved copy is used offline.
addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==='navigate'?caches.match('./'):Response.error()))))});
