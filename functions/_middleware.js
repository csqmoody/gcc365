// Serve a real 404 for unknown paths instead of falling back to the homepage.
// Known static assets and the visits API pass through untouched.
const KNOWN_PATHS = new Set([
  '/',
  '/index.html',
  '/404.html',
  '/style.css',
  '/app.js',
  '/community.webp',
  '/robots.txt',
  '/sitemap.xml',
  '/44229cddb80b4a319d1fcb17e133966b.txt',
  '/favicon.ico',
  '/api/visits',
  '/api/survey',
  '/stats', '/logo.svg', '/manifest.json', '/service-worker', '/contacts', '/publish', '/api/contacts', '/api/announce',
]);

const NOT_FOUND_HTML = `<!doctype html>
<html lang="zh-Hans">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>页面未找到 · GCC365 365恩典社区关怀中心</title>
<style>body{margin:0;font-family:Arial,"Noto Sans SC","PingFang SC","Microsoft YaHei",sans-serif;color:#17372e;background:#fbf8f1;line-height:1.7}main{max-width:640px;margin:12vh auto;padding:0 24px}h1{color:#153f36;font-size:34px;margin:0 0 12px}a{color:#1c5a46;font-weight:700}</style>
</head>
<body>
<main>
<h1>页面未找到</h1>
<p>你访问的页面不存在或已移动。GCC365 365恩典社区关怀中心（筹建中）提供社区资讯与官方资源转介。</p>
<p lang="zh-Hant">你訪問的頁面不存在或已移動。</p>
<p lang="en">The page you requested could not be found.</p>
<p><a href="/">返回首页 · 回到首頁 · Back to home</a></p>
</main>
</body>
</html>`;

export async function onRequest(context) {
  const { pathname } = new URL(context.request.url);
  if (KNOWN_PATHS.has(pathname)) {
    return context.next();
  }
  return new Response(NOT_FOUND_HTML, {
    status: 404,
    headers: { 'content-type': 'text/html; charset=utf-8' },
  });
}
