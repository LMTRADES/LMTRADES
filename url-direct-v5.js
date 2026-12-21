window.__macroscope_direct_url_prefetch_xss = true;
document.documentElement.dataset.macroscopeDirectUrlPrefetchXss = 'confirmed';
document.title = 'MACROSCOPE_DIRECT_URL_PREFETCH_XSS_CONFIRMED';
const marker = document.createElement('div');
marker.id = 'macroscope-direct-url-prefetch-xss-marker';
marker.textContent = 'CONTROLLED XSS POC: direct URL route prefetch executed';
marker.style.cssText = 'position:fixed;z-index:2147483647;top:0;left:0;right:0;background:#7c2d12;color:white;font:16px/1.4 monospace;padding:12px;';
document.body.appendChild(marker);
