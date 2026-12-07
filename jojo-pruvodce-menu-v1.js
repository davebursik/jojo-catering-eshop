(() => {
  'use strict';
  if (window.__jojoGuideMenuV1) return;
  window.__jojoGuideMenuV1 = true;
  const url = '/pruvodce-objednavkou/';
  const label = 'Jak objednat';
  const isGuide = a => {
    const text = a.textContent.trim().normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    const path = (a.getAttribute('href') || '').toLowerCase();
    return /jak objednat|pruvodce.*objednavk/.test(text) || /pr[ou]vodce[-\w]*objednavk/.test(path);
  };
  function update() {
    document.querySelectorAll('#header a[href], #navigation a[href], #jojo-nav7 a[href], #jojo-footer a[href]').forEach(a => {
      if (!isGuide(a)) return;
      if (a.getAttribute('href') !== url) a.setAttribute('href', url);
      if (!a.children.length && a.textContent !== label) a.textContent = label;
    });
    const footer = document.querySelector('#jojo-footer .jf-info');
    if (footer && ![...footer.querySelectorAll('a[href]')].some(isGuide)) {
      const a = document.createElement('a');
      a.href = url;
      a.textContent = label;
      footer.prepend(a);
    }
  }
  function init() {
    update();
    let pending = false;
    new MutationObserver(() => {
      if (pending) return;
      pending = true;
      requestAnimationFrame(() => { pending = false; update(); });
    }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['href'] });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
