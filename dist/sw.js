const cachePrefix='huellas-'+new URL(self.registration.scope).pathname+'-';
const version=cachePrefix+'v31';
const assets=['./','./style.css?v=31','./data.js?v=31','./atlas.js?v=31','./geography.js?v=31','./regions.js?v=31','./places.js?v=31','./discoveries.js?v=31','./relieve.webp?v=31','./ibm-plex-sans.woff2','./scenes.js?v=31','./mini-escenas.js?v=31','./movimientos.js?v=31','./actores.js?v=31','./tela.js?v=31','./camara.js?v=31','./app.js?v=31','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./apple-touch-icon.png'];
for(let number=1;number<=41;number++){
  const file=String(number).padStart(2,'0')+'.webp';
  assets.push('./narracion/'+String(number).padStart(2,'0')+'.mp3','./estampas/'+file,'./mini-escenas/'+file);
}
self.addEventListener('install',event=>event.waitUntil(caches.open(version).then(cache=>cache.addAll(assets)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith(cachePrefix)&&key!==version).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET'||!event.request.url.startsWith(registration.scope))return;
  if(event.request.headers.has('range')&&new URL(event.request.url).pathname.includes('/narracion/')){
    event.respondWith((async()=>{
      const cached=await (await caches.open(version)).match(event.request.url);
      if(!cached)return fetch(event.request);
      const data=await cached.arrayBuffer();
      const range=/^bytes=(\d+)-(\d*)$/.exec(event.request.headers.get('range'));
      if(!range)return cached;
      const start=Number(range[1]),end=range[2]?Math.min(data.byteLength-1,Number(range[2])):data.byteLength-1;
      if(start>end)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+data.byteLength}});
      return new Response(data.slice(start,end+1),{status:206,headers:{'Content-Type':'audio/mpeg','Accept-Ranges':'bytes','Content-Length':String(end-start+1),'Content-Range':'bytes '+start+'-'+end+'/'+data.byteLength}});
    })());
  }else if(event.request.mode==='navigate'){
    event.respondWith(fetch(event.request).catch(async()=>{
      const cache=await caches.open(version);
      return (await cache.match(new URL('./',registration.scope)))||Response.error();
    }));
  }else if(assets.some(path=>new URL(path,registration.scope).href===event.request.url)){
    event.respondWith(caches.open(version).then(cache=>cache.match(event.request)).then(result=>result||fetch(event.request)));
  }
});
