const cacheName = 'star-desk-shell-17';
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
  './art/word-seagull.jpg':'image/jpeg',
  './art/word-banana.jpg':'image/jpeg',
  './art/word-pencil.jpg':'image/jpeg',
  './art/word-backpack.jpg':'image/jpeg',
  './art/word-hat.jpg':'image/jpeg',
  './art/word-leaf.jpg':'image/jpeg',
  './art/word-flower.jpg':'image/jpeg',
  './art/word-fish.jpg':'image/jpeg',
  './art/word-bird.jpg':'image/jpeg',
  './art/word-ball.jpg':'image/jpeg',
  './art/word-carrot.jpg':'image/jpeg',
  './art/word-tomato.jpg':'image/jpeg',
  './art/word-pear.jpg':'image/jpeg',
  './art/word-butterfly.jpg':'image/jpeg',
  './art/word-crab.jpg':'image/jpeg',
  './art/word-train.jpg':'image/jpeg',
  './art/word-boat.jpg':'image/jpeg',
  './art/word-walk.jpg':'image/jpeg',
  './art/word-dance.jpg':'image/jpeg',
  './art/word-sleep.jpg':'image/jpeg',
  './art/word-eat.jpg':'image/jpeg',
  './art/word-drink.jpg':'image/jpeg',
  './art/word-write.jpg':'image/jpeg',
  './art/word-draw.jpg':'image/jpeg',
  './art/word-sing.jpg':'image/jpeg',
  './art/word-kick.jpg':'image/jpeg',
  './art/word-catch.jpg':'image/jpeg',
  './art/word-cycle.jpg':'image/jpeg',
  './art/word-climb.jpg':'image/jpeg',
  './art/word-wave.jpg':'image/jpeg',
  './art/word-clap.jpg':'image/jpeg',
  './art/word-brush.jpg':'image/jpeg',
  './art/word-play.jpg':'image/jpeg',
  './art/word-rain.jpg':'image/jpeg',
  './art/word-cloud.jpg':'image/jpeg',
  './art/word-moon.jpg':'image/jpeg',
  './art/word-rainbow.jpg':'image/jpeg',
  './art/word-bridge.jpg':'image/jpeg',
  './art/word-mountain.jpg':'image/jpeg',
  './art/word-river.jpg':'image/jpeg',
  './art/word-beach.jpg':'image/jpeg',
  './art/word-headphones.jpg':'image/jpeg',
  './art/word-telescope.jpg':'image/jpeg',
  './art/word-lantern.jpg':'image/jpeg',
  './art/word-sailboat.jpg':'image/jpeg',
  './art/word-helmet.jpg':'image/jpeg',
  './art/word-wheelbarrow.jpg':'image/jpeg',
  './art/word-turtle.jpg':'image/jpeg',
  './art/word-dolphin.jpg':'image/jpeg',
  './art/pet-stage-01.jpg':'image/jpeg',
  './art/pet-stage-02.jpg':'image/jpeg',
  './art/pet-stage-03.jpg':'image/jpeg',
  './art/pet-stage-04.jpg':'image/jpeg',
  './art/pet-stage-05.jpg':'image/jpeg',
  './art/pet-stage-06.jpg':'image/jpeg',
  './art/pet-stage-07.jpg':'image/jpeg',
  './art/pet-stage-08.jpg':'image/jpeg',
  './art/pet-stage-09.jpg':'image/jpeg',
  './art/pet-stage-10.jpg':'image/jpeg',
  './art/pet-stage-11.jpg':'image/jpeg',
  './art/pet-stage-12.jpg':'image/jpeg',
  './art/pet-stage-13.jpg':'image/jpeg',
  './art/pet-stage-14.jpg':'image/jpeg',
  './art/pet-stage-15.jpg':'image/jpeg',
  './art/pet-stage-16.jpg':'image/jpeg',
  './art/ui-avatar-kid.jpg':'image/jpeg',
  './art/ui-avatar-dad.jpg':'image/jpeg',
  './art/ui-avatar-mom.jpg':'image/jpeg',
  './art/ui-nav-today.jpg':'image/jpeg',
  './art/ui-nav-punctuation.jpg':'image/jpeg',
  './art/ui-nav-english.jpg':'image/jpeg',
  './art/ui-nav-reading.jpg':'image/jpeg',
  './art/ui-nav-water.jpg':'image/jpeg',
  './art/ui-nav-piano.jpg':'image/jpeg',
  './art/ui-nav-meals.jpg':'image/jpeg',
  './art/ui-nav-pet.jpg':'image/jpeg',
  './art/ui-nav-shop.jpg':'image/jpeg',
  './art/ui-nav-parent.jpg':'image/jpeg',
  './art/ui-frog.jpg':'image/jpeg',
  './art/ui-dice.jpg':'image/jpeg',
  './art/ui-kite.jpg':'image/jpeg',
  './art/ui-notebook.jpg':'image/jpeg',
  './art/ui-snack.jpg':'image/jpeg',
  './art/ui-shoe.jpg':'image/jpeg',
  './art/ui-microscope.jpg':'image/jpeg',
  './art/ui-puzzle.jpg':'image/jpeg',
  './art/ui-bed.jpg':'image/jpeg',
  './art/ui-shuttle.jpg':'image/jpeg',
  './art/ui-car.jpg':'image/jpeg',
  './art/ui-chat.jpg':'image/jpeg',
  './art/ui-blocks.jpg':'image/jpeg',
  './art/ui-palette.jpg':'image/jpeg',
  './art/ui-gift.jpg':'image/jpeg',
  './art/ui-star.jpg':'image/jpeg',
  './art/ui-flag.jpg':'image/jpeg',
  './art/ui-shell.jpg':'image/jpeg',
  './art/ui-calendar.jpg':'image/jpeg'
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
    if(files.every(Boolean)) event.source?.postMessage({type:'study-desk-offline',version:17});
  })());
});
