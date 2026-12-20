// Verset School : s'ouvre vite, même avec un réseau faible, fonctionne hors connexion, et se met à jour dès qu'internet revient.
const CACHE = "verset-school-v20";
const AUDIO = "vs-audio-1"; // voix des versets : gardée d'une version à l'autre
const BIBLE = "vs-bible-1"; // livres de la Bible lus dans l'ordre : gardés d'une version à l'autre
const FILES = ["./", "./index.html", "./manifest.json", "./icon-192.png", "./icon-512.png", "./icon-maskable-512.png", "./apple-touch-icon.png", "./confidentialite.html"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(async c => {
    await c.addAll(FILES);
    // Langue déjà utilisée (anglais, espagnol) : téléchargée à nouveau avec la version, pour rester disponible hors connexion.
    const used = new Set();
    for (const k of await caches.keys()) {
      if (!k.startsWith("verset-school") || k === CACHE) continue;
      const old = await caches.open(k);
      for (const l of ["en", "es"]) if (await old.match("./lang/" + l + ".js")) used.add("./lang/" + l + ".js");
    }
    if (used.size) await c.addAll([...used]).catch(() => {});
  }));
  self.skipWaiting();
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith("verset-school") && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
const keep = (req, res) => (res.ok && new URL(req.url).origin === location.origin) || (req.url.includes("fonts.g") && (res.ok || res.type === "opaque"));
const refresh = req => fetch(req).then(res => {
  if (keep(req, res)) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
  return res;
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin && !req.url.includes("fonts.g")) return; // compteur de visites, PeerJS : pas de cache
  if (url.origin === location.origin && url.pathname.includes("/audio/")) {
    // Voix : depuis le téléphone si déjà écoutée, sinon téléchargée en entier une fois puis gardée.
    e.respondWith(caches.open(AUDIO).then(c => c.match(url.pathname).then(m => m || fetch(url.href).then(res => {
      if (res.status === 200) c.put(url.pathname, res.clone());
      return res;
    }))));
    return;
  }
  if (url.origin === location.origin && url.pathname.includes("/bible/")) {
    // Livres de la Bible : téléchargés à la première lecture, puis lus sans connexion.
    e.respondWith(caches.open(BIBLE).then(c => c.match(url.pathname).then(m => m || fetch(url.href).then(res => {
      if (res.status === 200) c.put(url.pathname, res.clone());
      return res;
    }))));
    return;
  }
  if (req.mode === "navigate") {
    // La page : la version en ligne si elle répond en moins de 3 s, sinon celle du téléphone (pas d'écran bloqué).
    const net = refresh(req);
    e.respondWith(new Promise(resolve => {
      let done = false;
      const fallback = () => caches.match(req, { ignoreSearch: true }).then(m => m || caches.match("./index.html")).then(m => { if (m && !done) { done = true; resolve(m); } return m; });
      const t = setTimeout(fallback, 3000);
      net.then(res => { clearTimeout(t); if (!done) { done = true; resolve(res); } })
        .catch(() => { clearTimeout(t); fallback().then(m => { if (!done) { done = true; resolve(m || Response.error()); } }); });
    }));
    e.waitUntil(net.catch(() => {}));
    return;
  }
  // Icônes, polices… : tout de suite depuis le téléphone, mises à jour en arrière-plan.
  e.respondWith(caches.match(req).then(m => {
    const net = refresh(req);
    if (m) { e.waitUntil(net.catch(() => {})); return m; }
    return net;
  }));
});
