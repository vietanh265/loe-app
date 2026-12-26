// Có mạng: luôn lấy bản mới. Mất mạng: mở bản đã nhớ, để vẫn xem được cẩm nang và lịch.
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open("loe").then(c=>c.addAll(["./","icon-192.png"])))});
self.addEventListener("activate",e=>e.waitUntil(clients.claim()));
self.addEventListener("fetch",e=>{const q=e.request;if(q.method!=="GET"||new URL(q.url).origin!==location.origin)return;
 e.respondWith(fetch(q).then(r=>{if(r.ok){const b=r.clone();e.waitUntil(caches.open("loe").then(c=>c.put(q,b)))}return r}).catch(async()=>(await caches.match(q,{ignoreSearch:true}))||Response.error()))});
