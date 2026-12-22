// offline support: everything is kept on the phone; the page itself is refreshed whenever there is signal
const V='gym-54669249c4',FILES=["./", "manifest.webmanifest", "icon-192.png", "icon-512.png", "three.9274bbce.js", "body.8f3cfea1.json", "outfit.6c18d579.woff2", "inter.7607354f.woff2"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,f==='./'?{cache:'no-cache'}:{})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('gym-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
  if(q.mode==='navigate'){e.respondWith((async()=>{const c=await caches.open(V),old=await c.match('./');
    const net=fetch(q.url,{cache:'no-cache'}).then(r=>{if(!r.ok)throw 0;c.put('./',r.clone());return r});
    if(!old)return net;net.catch(()=>{});
    return Promise.race([net.catch(()=>old),new Promise(k=>setTimeout(()=>k(old),2500))])})());return}
  e.respondWith(caches.match(q).then(r=>r||fetch(q)))});
