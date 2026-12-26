self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
// always take the newest page from the server; the saved copy is only for offline use
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url),page=u.origin===location.origin&&(e.request.mode==='navigate'||u.pathname.endsWith('/index.html'));
let key=e.request,net;
if(page){key=u.origin+u.pathname.replace(/index\.html$/,'');const f=new URL(u);f.searchParams.set('_',Date.now());net=fetch(f.href,{cache:'no-store'})}else net=fetch(e.request,{cache:'no-cache'});
e.respondWith(net.then(r=>{if(r.ok||r.type==='opaque'){const c=r.clone();caches.open('app2').then(x=>x.put(key,c))}return r}).catch(()=>caches.match(key,{ignoreSearch:true})))});
self.addEventListener('push',e=>{let d={};try{d=e.data.json().data||{}}catch(x){}e.waitUntil(self.registration.showNotification(d.title||'Shah G Traders',{body:d.body||'',icon:'icon192.png',badge:'icon192.png',vibrate:[200,100,200]}))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>l.length?l[0].focus():clients.openWindow('./')))});
