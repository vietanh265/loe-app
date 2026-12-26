// LÓE! Nhân viên: có mạng thì luôn lấy bản mới, mất mạng thì mở bản đã nhớ. Kèm phần hiện thông báo.
const NHO="loe-nv",RIENG="loe-nv-rieng",GOC="https://script.google.com/macros/s/AKfycbzfzxRR7XwhvTv2FtcMBt5SdjqW3OU0HnYUWA79eGSEGFiTlxcl93HWQNYLt5-d3MFS/exec";
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(NHO).then(c=>c.addAll(["./","icon-192.png"])))});
self.addEventListener("activate",e=>e.waitUntil(clients.claim()));
self.addEventListener("fetch",e=>{const q=e.request;if(q.method!=="GET"||new URL(q.url).origin!==location.origin)return;
 e.respondWith(fetch(q).then(r=>{if(r.ok){const b=r.clone();e.waitUntil(caches.open(NHO).then(c=>c.put(q,b)))}return r}).catch(async()=>(await (await caches.open(NHO)).match(q,{ignoreSearch:true}))||Response.error()))});
// Tin đẩy tới là tin rỗng, máy tự hỏi lại nội dung bằng mã đăng nhập của mình.
self.addEventListener("push",e=>e.waitUntil(hienTin()));
async function hienTin(){
 const c=await caches.open(RIENG),doc=async k=>{const r=await c.match("/__"+k);return r?r.text():""};let ds=[];
 try{const t=await doc("tok");if(t)ds=(await(await fetch(GOC,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify({fn:"thongBaoMoi",a:[t]}),credentials:"omit"})).json()).kq||[]}catch(x){}
 const cuoi=await doc("cuoi");let moi=ds.filter(t=>t.id>cuoi).slice(0,3);if(!moi.length)moi=ds.slice(0,1);
 if(ds[0])await c.put("/__cuoi",new Response(ds[0].id));
 if(!moi.length)return self.registration.showNotification("LÓE! BOOTH",{body:"Có thông báo mới, bấm để xem.",icon:"icon-192.png",tag:"chung"});
 for(const t of moi.reverse())await self.registration.showNotification(t.td,{body:t.nd,icon:"icon-192.png",tag:t.id});
}
self.addEventListener("notificationclick",e=>{e.notification.close();e.waitUntil((async()=>{
 const goc=self.registration.scope,w=(await clients.matchAll({type:"window",includeUncontrolled:true})).find(x=>x.url.startsWith(goc)&&!x.url.slice(goc.length).startsWith("nv/"));
 if(w){w.postMessage("tb");await w.focus()}else await clients.openWindow(goc+"#tb")})())});
