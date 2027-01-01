"use strict";
// Only public static files under /app/ are cached. Never intercept checkout, customer portal or API.
const CACHE="bros-customer-shell-v1";
const BASE=new URL("./",self.location.href);
const SHELL=["./","index.html","style.css","app.js","manifest.webmanifest","assets/icon-192.png","assets/icon-512.png","assets/apple-touch-icon.png","assets/maskable-512.png","assets/doener.webp"].map(p=>new URL(p,BASE).href);
const ALLOWED=new Set(SHELL);
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith("bros-customer-shell-")&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
  const r=e.request;
  if(r.method!=="GET"||!ALLOWED.has(r.url))return;
  e.respondWith(fetch(r,{cache:"no-cache"}).then(response=>{
    if(response.ok&&response.type==="basic")return caches.open(CACHE).then(c=>c.put(r,response.clone())).catch(()=>{}).then(()=>response);
    return response;
  }).catch(async()=>await caches.match(r,{cacheName:CACHE})||new Response("Der App-Inhalt ist offline nicht verfügbar.",{status:503,headers:{"Content-Type":"text/plain; charset=utf-8"}})));
});
