// Template of sw.js: vite.config.js fills in the build id and the list of files.
const FILES = ["assets/Scene3D-BrZHKnr1.js","assets/__vite-browser-external-Cjmj31C8.js","assets/cabinet-DT3vgN4L.js","assets/cable-Co-l5Qxj.png","assets/drawing-pdf-C5MD06vx.js","assets/es-BX_BxHCM.js","assets/holders-Bfe7ZdM0.png","assets/import-outline-CbM7k-qW.js","assets/index-DT5bxDOi.js","assets/index-DwGPGNTl.css","assets/junctions-NNbdMhMl.js","assets/laser-hI6mojeZ.js","assets/manifold-BE4c7gO-.wasm","assets/model-UDVCj5_V.js","assets/notice-D2NrODze.js","assets/notice-pages-CmAdVfwt.js","assets/notice-pdf-BOJnq4D3.js","assets/puzzle-profiles-vjTVOCLX.js","assets/reference-plate-files-C4WBit8k.js","assets/stacked-C2MJ8V4G.png","assets/three.core-NkFX9KKO.js","assets/tool-inserts-C_L6ClEt.js","assets/worker-BQsbw0ek.js","assets/workshop-C3pggd-d.png","examples/P01.gridfinity.json","examples/P02.gridfinity.json","examples/P03.gridfinity.json","examples/P04.gridfinity.json","examples/P05.gridfinity.json","examples/P06.gridfinity.json","examples/P07.gridfinity.json","examples/P08.gridfinity.json","examples/P09.gridfinity.json","examples/P10.gridfinity.json","gridfinity.svg","icon-192.png","icon-512.png","index.html","manifest.webmanifest"]
const PREFIX = 'ultimate-gridfinity ' + self.registration.scope + ' '
const CACHE = PREFIX + 'efb9effd75eb'
const SCOPE = new URL(self.registration.scope)

// A new version waits until every open page is closed, so a page never mixes two versions.
self.addEventListener('install', (event) => event.waitUntil(caches.open(CACHE)
  .then((cache) => cache.addAll(FILES.map((file) => new Request(file, { cache: 'no-cache' }))))))

self.addEventListener('activate', (event) => event.waitUntil(caches.keys()
  .then((names) => Promise.all(names.filter((name) => name.startsWith(PREFIX) && name !== CACHE).map((name) => caches.delete(name))))
  .then(() => self.clients.claim())))

self.addEventListener('fetch', (event) => {
  const { request } = event
  const url = new URL(request.url)
  if (request.method !== 'GET' || url.origin !== SCOPE.origin || !url.pathname.startsWith(SCOPE.pathname)) return
  const file = url.pathname.slice(SCOPE.pathname.length) || 'index.html'
  if (!FILES.includes(file)) return
  const stored = () => caches.open(CACHE).then((cache) => cache.match(file))
  // Names under assets/ change with their content; anything else is asked online first.
  event.respondWith(file.startsWith('assets/') ? stored().then((found) => found ?? fetch(request))
    : fetch(request).catch(async (problem) => { const found = await stored(); if (found) return found; throw problem }))
})
