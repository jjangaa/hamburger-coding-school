/* 햄버거 코딩 학교 v.87 — 서비스 워커: 앱·그림·글꼴을 미리 저장해 오프라인에서도 열림 */
const CACHE = 'hamburger-school-v87-20261214';
const PRECACHE = [
  './', './index.html', './manifest.webmanifest',
  './assets/app-icon-192.png',
  './assets/app-icon-512.png',
  './assets/app-icon.svg',
  './assets/qr-hamburger-school.svg',
  './assets/qr-hamburger-school.png',
  './assets/img/og-hamburger-coding.png',
  './assets/fonts/HakgyoansimAllimjangTTF-B.woff2',
  './assets/fonts/Paperlogy-7Bold.woff2',
  './assets/img/burger-01.png',
  './assets/img/burger-02.png',
  './assets/img/burger-03.png',
  './assets/img/burger-04.png',
  './assets/img/burger-05.png',
  './assets/img/burger-06.png',
  './assets/img/burger-07.png',
  './assets/img/burger-08.png',
  './assets/img/burger-09.png',
  './assets/img/burger-10.png',
  './assets/img/burger-11.png',
  './assets/img/burger-12.png',
  './assets/img/burger-13.png',
  './assets/img/burger-14.png',
  './assets/img/burger-15.png',
  './assets/img/certificate.jpg',
  './assets/img/cover.jpg',
  './assets/img/cover-v82.jpg',
  './assets/img/ing-bun-bottom.png',
  './assets/img/ing-bun-top.png',
  './assets/img/ing-cheese.png',
  './assets/img/ing-lettuce.png',
  './assets/img/ing-patty.png',
  './assets/img/ing-tomato.png',
  './assets/img/kion-onbi.png',
  './assets/img/kion.png',
  './assets/img/onbi.png',
  './assets/img/story-1.jpg',
  './assets/img/story-2.jpg',
  './assets/img/story-3.jpg',
  './assets/img/zaa-logo.png',
  './assets/vendor/confetti.browser.min.js',
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(PRECACHE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === location.origin) {
    // 앱 파일: 저장본 먼저, 없으면 네트워크(받은 것은 저장). 페이지 이동은 오프라인이면 index.html
    e.respondWith(caches.match(req, { ignoreSearch: req.mode === 'navigate' }).then(hit => hit || fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => req.mode === 'navigate' ? caches.match('./index.html') : Response.error())));
  } else if (/jsdelivr\.net$/.test(url.hostname)) {
    // 보조 글꼴(Pretendard) CDN: 받아 둔 것 쓰고 뒤에서 새로 고침
    e.respondWith(caches.open(CACHE).then(c => c.match(req).then(hit => {
      const net = fetch(req).then(res => { if (res.ok || res.type === 'opaque') c.put(req, res.clone()); return res; }).catch(() => hit);
      return hit || net;
    })));
  }
});
