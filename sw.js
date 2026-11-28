var V="souf-v3",A=["./","manifest.json","hero.webp","icon-192.png","icon-512.png","apple-touch-icon.png"],X=["cdn.jsdelivr.net","fonts.googleapis.com","fonts.gstatic.com"];
/* كل ملف يتحمّل لوحدو: إذا ناقص ملف، التثبيت ما يفشلش */
self.addEventListener("install",function(e){e.waitUntil(caches.open(V).then(function(c){return Promise.all(A.map(function(u){return c.add(u).catch(function(){})}))}).then(function(){return self.skipWaiting()}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!=V}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){var r=e.request,u=new URL(r.url);
 if(r.method!="GET")return;
 var same=u.origin==location.origin;if(!same&&X.indexOf(u.hostname)<0)return; /* supabase يمرّ مباشرة */
 if(r.mode=="navigate"){
  var home=/\/$|\/index\.html$/.test(u.pathname),key=home?"./":r;
  /* redirected: المتصفح يرفضها في فتح الصفحة، ما نخزنوهاش */
  var net=fetch(r).then(function(n){if(n&&n.ok&&!n.redirected){var c=n.clone();return caches.open(V).then(function(h){return h.put(key,c)}).then(function(){return n},function(){return n})}return n});
  e.waitUntil(net.catch(function(){}));
  /* الرئيسية: من الكاش فوراً، والتحديث في الخلفية */
  e.respondWith(caches.match(key,{ignoreSearch:true}).then(function(m){
   if(home&&m)return m;
   return net.catch(function(){return m||caches.match("./")})}));return}
 e.respondWith(caches.match(r).then(function(c){var f=fetch(r).then(function(n){if(n&&(n.ok||n.type=="opaque")){var k=n.clone();caches.open(V).then(function(h){h.put(r,k)})}return n}).catch(function(){return c});return c||f}))});
