/* Vienne 2026 — cache hors ligne
   - la page elle-même : servie depuis le cache, rafraîchie en arrière-plan
   - les tuiles de carte : gardées une fois consultées, plafonnées à 1200 */

const SHELL = "vienne-shell-v2";
const TILES = "vienne-tiles-v2";
const MAX_TILES = 1200;

const TILE_HOSTS = /(tile\.openstreetmap\.org|basemaps\.cartocdn\.com)/;

self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(SHELL).then(c => c.addAll(["./", "./index.html"])).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== SHELL && k !== TILES).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

async function trimTiles() {
  const c = await caches.open(TILES);
  const keys = await c.keys();
  if (keys.length > MAX_TILES) {
    for (let i = 0; i < keys.length - MAX_TILES; i++) await c.delete(keys[i]);
  }
}

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);

  // Tuiles : cache d'abord, réseau ensuite
  if (TILE_HOSTS.test(url.hostname)) {
    e.respondWith(
      caches.open(TILES).then(async c => {
        const hit = await c.match(req);
        if (hit) return hit;
        try {
          const res = await fetch(req);
          c.put(req, res.clone());
          trimTiles();
          return res;
        } catch (err) {
          return new Response("", { status: 504 });
        }
      })
    );
    return;
  }

  // Page et ressources du site : cache d'abord, mise à jour silencieuse
  if (url.origin === location.origin) {
    e.respondWith(
      caches.open(SHELL).then(async c => {
        const hit = await c.match(req, { ignoreSearch: true });
        const net = fetch(req).then(res => {
          if (res && res.ok) c.put(req, res.clone());
          return res;
        }).catch(() => hit);
        return hit || net;
      })
    );
  }
});
