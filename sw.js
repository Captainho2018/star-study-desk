const cacheName = 'star-desk-shell-15';
const assets = {
  './':'text/html',
  './index.html':'text/html',
  './style.css':'text/css',
  './password.js':'javascript',
  './app.js':'javascript',
  './manifest.webmanifest':'json',
  './icon-192.png':'image/png',
  './icon-512.png':'image/png',
  './art/art-hero.jpg':'image/jpeg',
  './art/art-pet0.jpg':'image/jpeg',
  './art/art-pet1.jpg':'image/jpeg',
  './art/art-pet2.jpg':'image/jpeg',
  './art/art-pet3.jpg':'image/jpeg',
  './art/art-water.jpg':'image/jpeg',
  './art/art-world.jpg':'image/jpeg',
  './art/art-cat.jpg':'image/jpeg',
  './art/word-apple.jpg':'image/jpeg',
  './art/word-cat.jpg':'image/jpeg',
  './art/word-book.jpg':'image/jpeg',
  './art/word-water.jpg':'image/jpeg',
  './art/word-sun.jpg':'image/jpeg',
  './art/word-dog.jpg':'image/jpeg',
  './art/word-milk.jpg':'image/jpeg',
  './art/word-school.jpg':'image/jpeg',
  './art/word-run.jpg':'image/jpeg',
  './art/word-jump.jpg':'image/jpeg',
  './art/word-read.jpg':'image/jpeg',
  './art/word-swim.jpg':'image/jpeg',
  './art/word-umbrella.jpg':'image/jpeg',
  './art/word-lighthouse.jpg':'image/jpeg',
  './art/word-shell.jpg':'image/jpeg',
  './art/word-seagull.jpg':'image/jpeg'
};
const entries = new Map(Object.entries(assets).map(([path,type])=>[new URL(path,self.registration.scope).href,type]));
self.addEventListener('install',event=>{
  event.waitUntil((async()=>{
    const cache=await caches.open(cacheName);
    const downloads=await Promise.all([...entries].map(async ([url,type])=>{
      const response=await fetch(url,{cache:'reload',redirect:'error'});
      if(!response.ok||!response.headers.get('content-type')?.includes(type)) throw new Error('Invalid app resource');
      if(type==='text/html'&&!(await response.clone().text()).includes('id="star-study-shell"')) throw new Error('Invalid app page');
      return [url,response];
    }));
    await Promise.all(downloads.map(([url,response])=>cache.put(url,response)));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    const keys=await caches.keys();
    await Promise.all(keys.filter(key=>key.startsWith('star-desk-shell-')&&key!==cacheName).map(key=>caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch',event=>{
  const {request}=event;
  const url=new URL(request.url);
  if(request.method!=='GET'||request.headers.has('range')) return;
  if(request.mode==='navigate') url.search='';
  if(!entries.has(url.href)) return;
  event.respondWith(caches.open(cacheName).then(async cache=>(await cache.match(url.href))||fetch(request)));
});
self.addEventListener('message',event=>{
  if(event.data?.type!=='study-desk-check') return;
  event.waitUntil((async()=>{
    const cache=await caches.open(cacheName);
    const files=await Promise.all([...entries.keys()].map(url=>cache.match(url)));
    if(files.every(Boolean)) event.source?.postMessage({type:'study-desk-offline',version:15});
  })());
});
