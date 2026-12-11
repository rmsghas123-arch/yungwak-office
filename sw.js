/* 윤곽수학 원장실 — 최소 Service Worker (PWA 단독 창 설치용)
   · 설치/활성화 즉시 적용(skipWaiting / clients.claim)
   · 모든 요청은 네트워크 우선이라 대시보드 수정이 바로 반영됩니다.
   · 오프라인일 때만 마지막으로 받아둔 사본을 보여줍니다. */
const CACHE = 'yungwak-office-runtime-v10';
const START_URL = '/yungwak-office/';

self.addEventListener('install', function () {
  self.skipWaiting();
});

self.addEventListener('activate', function (event) {
  event.waitUntil((async function () {
    try {
      const keys = await caches.keys();
      await Promise.all(keys.filter(function (k) { return k !== CACHE; })
        .map(function (k) { return caches.delete(k); }));
    } catch (e) {}
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', function (event) {
  const req = event.request;
  if (req.method !== 'GET') return;

  let url;
  try { url = new URL(req.url); } catch (e) { return; }
  if (url.origin !== self.location.origin) return;   // 외부 요청은 그대로 통과

  event.respondWith((async function () {
    try {
      const res = await fetch(req, { cache: 'no-cache' });
      if (res && res.ok && res.type === 'basic') {
        const copy = res.clone();
        event.waitUntil(
          caches.open(CACHE).then(function (c) { return c.put(req, copy); }).catch(function () {})
        );
      }
      return res;
    } catch (e) {
      const hit = await caches.match(req);
      if (hit) return hit;
      if (req.mode === 'navigate') {
        const shell = await caches.match(START_URL);
        if (shell) return shell;
      }
      return new Response(
        '<!doctype html><meta charset="utf-8"><title>오프라인</title>' +
        '<body style="margin:0;min-height:100vh;display:grid;place-items:center;' +
        'font-family:Pretendard,-apple-system,\'Malgun Gothic\',sans-serif;background:#FAF6EE;color:#3B2E24">' +
        '<div style="text-align:center"><p style="font-size:15px;font-weight:700">인터넷 연결을 확인한 뒤 다시 열어 주세요</p></div></body>',
        { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } }
      );
    }
  })());
});
