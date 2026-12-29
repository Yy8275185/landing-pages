// קבצי האתר נשמרים בטלפון, כך שהאפליקציה נפתחת מהר וגם בלי קליטה. נתונים אישיים לא נשמרים.
const C='tikun-19';
// בהתקנה שומרים את הדף ואת הקבצים שהוא צריך כדי להיפתח, מאותה גרסה
const fill=async()=>{const c=await caches.open(C),x=await fetch('./',{cache:'no-store'});if(!x.ok)throw new Error('page');const t=await x.clone().text(),o=await c.match('./');if(o&&await o.text()===t)return;await c.addAll([...new Set(t.match(/\.\/assets\/[\w.-]+\.(?:js|css|woff2)/g)||[]),'./logo.svg']);await c.put('./',x)};
self.addEventListener('install',e=>{e.waitUntil(fill().then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;
 // הדף נפתח מיד מהטלפון. ברקע בודקים אם יש גרסה חדשה, והיא מופיעה בפתיחה הבאה
 if(r.mode==='navigate'){e.waitUntil(fill().catch(()=>{}));e.respondWith(caches.open(C).then(c=>c.match('./')).then(m=>m||fetch(r)))}
 else if(u.pathname.includes('/assets/')||u.pathname.endsWith('/logo.svg'))e.respondWith(caches.match(r).then(m=>m||fetch(r).then(x=>{if(x.ok&&!/html/.test(x.headers.get('content-type')||'')){const y=x.clone();e.waitUntil(caches.open(C).then(c=>c.put(r,y)))}return x})))});
// התראות
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch{}e.waitUntil(self.registration.showNotification(String(d.title||'תיקון קטן'),{body:String(d.body||''),icon:'./icon-192.png',badge:'./icon-192.png',dir:'rtl',lang:'he',data:/^[a-z0-9-]*$/.test(d.link||'')?d.link:''}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const u=new URL('./#'+(e.notification.data||''),self.registration.scope).href;e.waitUntil(self.clients.matchAll({type:'window'}).then(l=>{const w=l[0];return w?w.navigate(u).then(x=>(x||w).focus()):self.clients.openWindow(u)}))});
