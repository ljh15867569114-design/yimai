// Only control Yimai. No caching of user data or interception of other origins.
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 const req=e.request;
 if(!req.url.startsWith(self.registration.scope) || !['document','worker','sharedworker'].includes(req.destination))return;
 e.respondWith(fetch(req).then(response=>{
   if(!response.ok || response.redirected)return response;
   const headers=new Headers(response.headers);
   headers.set('Cross-Origin-Opener-Policy','same-origin');
   headers.set('Cross-Origin-Embedder-Policy','require-corp');
   return new Response(response.body,{headers,status:response.status,statusText:response.statusText});
 }));
});
