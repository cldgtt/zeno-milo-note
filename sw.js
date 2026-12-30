/* Rende il gioco installabile e giocabile senza connessione.
   Quando modifichi il gioco, aumenta il numero di VERSIONE. */
const PREFISSO = 'partita-note-';
const VERSIONE = PREFISSO + 'v11';
const FILE = [
  './', './index.html', './manifest.webmanifest',
  './fonts/nunito-latin-600-normal.woff2', './fonts/nunito-latin-800-normal.woff2',
  './fonts/press-start-2p-latin-400-normal.woff2',
  './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-512.png', './icons/apple-touch-icon.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSIONE)
    .then(c => c.addAll(FILE.map(f => new Request(f, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});

// Elimina solo le vecchie versioni di questo gioco: altri giochi sullo stesso sito github.io restano intatti
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith(PREFISSO) && k !== VERSIONE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  e.respondWith(caches.open(VERSIONE).then(async c => {
    if (e.request.mode === 'navigate') {            // pagina: prima la rete, così gli aggiornamenti arrivano subito
      try {
        const r = await fetch(e.request);
        if (r.ok) c.put('./index.html', r.clone());
        return r;
      } catch (err) { return (await c.match('./index.html')) || Response.error(); }
    }
    return (await c.match(e.request)) || fetch(e.request); // il resto: prima la copia locale
  }));
});
