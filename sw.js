var V='echo-v119';
self.addEventListener('install',function(e){e.waitUntil(caches.open(V).then(function(c){return fetch(self.registration.scope,{cache:'reload'}).then(function(r){if(r.ok)return c.put(self.registration.scope,r)}).catch(function(){})}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==V}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
  var q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==self.location.origin)return;
  /* pages: try the network first so updates arrive, fall back to the saved copy when offline */
  e.respondWith(fetch(q).then(function(r){if(r&&r.ok){var c=r.clone();caches.open(V).then(function(h){h.put(q,c)})}return r}).catch(function(){return caches.match(q,{ignoreSearch:true}).then(function(r){return r||caches.match(self.registration.scope)})}));
});
