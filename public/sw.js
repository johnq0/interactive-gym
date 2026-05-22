const CACHE = 'pork-v1'

// Install: cache the app shell
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches
      .open(CACHE)
      .then((c) => c.addAll(['/', '/index.html']))
      .then(() => self.skipWaiting()),
  )
})

// Activate: clear old caches
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))),
      )
      .then(() => self.clients.claim()),
  )
})

// Fetch: network-first for Supabase, stale-while-revalidate for everything else
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url)

  // Always network for Supabase API calls
  if (url.hostname.includes('supabase')) return

  // For navigation requests, serve from cache falling back to network
  if (e.request.mode === 'navigate') {
    e.respondWith(
      fetch(e.request).catch(() => caches.match('/index.html')),
    )
    return
  }

  // Stale-while-revalidate for static assets
  e.respondWith(
    caches.open(CACHE).then((cache) =>
      cache.match(e.request).then((cached) => {
        const fresh = fetch(e.request).then((res) => {
          if (res.ok) cache.put(e.request, res.clone())
          return res
        })
        return cached || fresh
      }),
    ),
  )
})
