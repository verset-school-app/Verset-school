// Verset School : s'ouvre vite, même avec un réseau faible, fonctionne hors connexion, et se met à jour dès qu'internet revient.
const CACHE = "verset-school-v205";
const AUDIO = "vs-audio-1"; // voix des versets : gardée d'une version à l'autre
const BIBLE = "vs-bible-1"; // livres de la Bible lus dans l'ordre : gardés d'une version à l'autre
// Voix refaites (texte corrigé) : l'ancienne copie gardée sur le téléphone est effacée, la nouvelle se télécharge à la prochaine écoute.
const REVOICED = ["romains-12-18", "1-jean-4-7", "jean-20-29", "matthieu-6-34", "ephesiens-3-20", "hebreux-6-19", "2-corinthiens-4-17", "marc-9-23", "1-corinthiens-15-55"].map(n => "/audio/" + n + ".mp3");
const FILES = ["./", "./index.html", "./manifest.json", "./icon-192.png", "./icon-512.png", "./icon-maskable-512.png", "./apple-touch-icon.png", "./confidentialite.html", "./conditions.html", "./mentions.html", "./credits.html", "./fonts/nunito-latin.woff2", "./fonts/nunito-latin-ext.woff2", "./fonts/literata-latin.woff2", "./fonts/literata-latin-ext.woff2"];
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
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith("verset-school") && k !== CACHE).map(k => caches.delete(k))))
    .then(() => caches.open(AUDIO)).then(async c => {
      // Une seule fois par téléphone : une marque dans le cache évite de les effacer à chaque mise à jour.
      if (await c.match("./audio/.revoiced-1")) return;
      for (const r of await c.keys()) if (REVOICED.some(p => new URL(r.url).pathname.endsWith(p))) await c.delete(r);
      await c.put("./audio/.revoiced-1", new Response("1"));
    })
    .catch(() => {}).then(() => self.clients.claim()));
});
const part = async (req, res) => {
  const range = req.headers.get("range");
  if (!range || !res || res.status !== 200) return res;
  const buf = await res.arrayBuffer(), size = buf.byteLength, m = /bytes=(\d*)-(\d*)/.exec(range);
  if (!m) return new Response(buf, { status: 200, headers: res.headers });
  let start = m[1] === "" ? Math.max(0, size - Number(m[2])) : Number(m[1]);
  let end = m[1] !== "" && m[2] !== "" ? Math.min(Number(m[2]), size - 1) : size - 1;
  if (start >= size) return new Response(null, { status: 416, headers: { "Content-Range": "bytes */" + size } });
  return new Response(buf.slice(start, end + 1), { status: 206, headers: { "Content-Type": res.headers.get("Content-Type") || "audio/mpeg", "Content-Range": "bytes " + start + "-" + end + "/" + size, "Content-Length": String(end - start + 1), "Accept-Ranges": "bytes" } });
};
const keep = (req, res) => res.ok && new URL(req.url).origin === location.origin; // seulement les fichiers du site (polices comprises)
const refresh = req => fetch(req).then(res => {
  if (keep(req, res)) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
  return res;
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return; // compteur de visites, PeerJS : pas de cache
  // Autres pages du même site, indépendantes de l'appli (jeu de la soirée du 31…) : jamais de cache ni de page de secours de l'appli.
  if (/\/soiree31\//.test(url.pathname)) return;
  if (url.origin === location.origin && url.pathname.includes("/audio/")) {
    // Voix : depuis le téléphone si déjà écoutée, sinon téléchargée en entier une fois puis gardée.
    // Safari (iPhone) lit les sons par morceaux : on renvoie le morceau demandé (réponse 206).
    e.respondWith(caches.open(AUDIO).then(c => c.match(url.pathname).then(m => m || fetch(url.href).then(res => {
      if (res.status === 200) c.put(url.pathname, res.clone());
      return res;
    }))).then(res => part(req, res)));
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
