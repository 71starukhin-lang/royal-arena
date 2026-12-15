const CACHE='royal-arena-assets-6.0.2';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('royal-arena-')&&k!==CACHE)await caches.delete(k);await self.clients.claim();})()));
// Never cache game API, session requests or HTML: online battle needs current server code.
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||!['/icon-192.png','/icon-512.png','/arena-banner.svg','/empire.css'].includes(u.pathname))return;e.respondWith((async()=>{let c=await caches.open(CACHE);try{let r=await fetch(e.request);if(r.ok)await c.put(e.request,r.clone());return r;}catch(e2){return await c.match(e.request)||Response.error();}})());});
