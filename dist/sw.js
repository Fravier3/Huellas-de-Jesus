const cachePrefix='huellas-'+new URL(self.registration.scope).pathname+'-';
const version=cachePrefix+'v28';
const assets=['./','./style.css?v=28','./data.js?v=28','./atlas.js?v=28','./geography.js?v=28','./regions.js?v=28','./places.js?v=28','./discoveries.js?v=28','./relieve.webp?v=28','./ibm-plex-sans.woff2','./scenes.js?v=28','./mini-escenas.js?v=28','./movimientos.js?v=28','./actores.js?v=28','./tela.js?v=28','./camara.js?v=28','./app.js?v=28','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./apple-touch-icon.png'];
for(let number=1;number<=35;number++){
  const file=String(number).padStart(2,'0')+'.webp';
  assets.push('./estampas/'+file,'./mini-escenas/'+file);
}
self.addEventListener('install',event=>event.waitUntil(caches.open(version).then(cache=>cache.addAll(assets)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith(cachePrefix)&&key!==version).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET'||!event.request.url.startsWith(registration.scope))return;
  if(event.request.mode==='navigate'){
    event.respondWith(fetch(event.request).catch(async()=>{
      const cache=await caches.open(version);
      return (await cache.match(new URL('./',registration.scope)))||Response.error();
    }));
  }else if(assets.some(path=>new URL(path,registration.scope).href===event.request.url)){
    event.respondWith(caches.open(version).then(cache=>cache.match(event.request)).then(result=>result||fetch(event.request)));
  }
});
