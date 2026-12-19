const CACHE='myapp-hub-v1';
const SHELL=['./', './index.html', './apps.js', './manifest.json', './assets/icon-192.png', './assets/icon-512.png', './assets/apple-touch-icon.png', './assets/favicon-32.png', './assets/icons/400tu.Ban1.png', './assets/icons/400tu.Siro.png', './assets/icons/Be-tap-danh-van.png', './assets/icons/Chientuong.png', './assets/icons/Danh-van.png', './assets/icons/ECG.2026.png', './assets/icons/FriendsAndFamily.png', './assets/icons/Giaotiep2.png', './assets/icons/Ke-chuyen-co-tich.png', './assets/icons/Kidup.png', './assets/icons/Medscore-VN.26.png', './assets/icons/kham-pha-Bul.png', './assets/icons/vietllot.png', './assets/fonts/cinzel-700.ttf', './assets/fonts/jakarta-400.ttf', './assets/fonts/jakarta-600.ttf', './assets/fonts/jakarta-700.ttf', './assets/fonts/jakarta-800.ttf'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return; /* GitHub API và app khác luôn đi thẳng ra mạng */
  if(e.request.mode==='navigate'||u.pathname.endsWith('/apps.js')){
    e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('./index.html'))));
    return;
  }
  e.respondWith(caches.match(e.request).then(hit=>{
    const net=fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c))}return r}).catch(()=>hit);
    return hit||net;
  }));
});
