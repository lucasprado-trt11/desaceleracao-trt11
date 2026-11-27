/* Service worker do Desacelera(AÇÃO): deixa o app abrir sem rede.
   - Arquivos estáticos (_next/static, fontes): cache primeiro.
   - Páginas: rede primeiro, com a última versão visitada como reserva.
   - Áudios e mapas não são guardados (áudio usa requisições parciais; o mapa é do Google). */
const VERSION = 'dz-v1';
// Base do site (vazia na raiz; "/repositorio" no GitHub Pages), tirada do escopo do service worker.
const BASE = new URL(self.registration.scope).pathname.replace(/\/$/, '');
const SHELL = ['/app', '/app/mais', '/pausar-agora', '/descarregar-a-mente', '/mapa', '/offline'].map((p) => BASE + p);

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;
  if (url.pathname.startsWith(BASE + '/audio/') || req.headers.has('range')) return;

  if (url.pathname.startsWith(BASE + '/_next/static/') || url.pathname.startsWith(BASE + '/fonts/')) {
    event.respondWith(
      caches.match(req).then((hit) => hit || fetch(req).then((res) => { const copy = res.clone(); caches.open(VERSION).then((c) => c.put(req, copy)); return res; })),
    );
    return;
  }

  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => { const copy = res.clone(); caches.open(VERSION).then((c) => c.put(req, copy)); return res; })
        .catch(() => caches.match(req).then((hit) => hit || caches.match(BASE + '/offline'))),
    );
  }
});
