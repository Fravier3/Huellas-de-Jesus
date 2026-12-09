const cachePrefix='huellas-'+new URL(self.registration.scope).pathname+'-';
const version=cachePrefix+'v27';
const assets=['./','./style.css?v=27','./data.js?v=27','./atlas.js?v=27','./geography.js?v=27','./regions.js?v=27','./places.js?v=27','./discoveries.js?v=27','./relieve.webp?v=27','./ibm-plex-sans.woff2','./scenes.js?v=27','./mini-escenas.js?v=27','./movimientos.js?v=27','./actores.js?v=27','./tela.js?v=27','./camara.js?v=27','./app.js?v=27','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./apple-touch-icon.png'];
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
