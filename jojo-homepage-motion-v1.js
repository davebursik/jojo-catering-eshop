(() => {
  'use strict';
  if (!document.body.classList.contains('in-index') && location.pathname !== '/') return;
  if (document.getElementById('jojo-motion-v1')) return;
  const style = document.createElement('style');
  style.id = 'jojo-motion-v1';
  style.textContent = `
    @media (prefers-reduced-motion: no-preference) {
      @keyframes jojoMotionIn { from { opacity:.78; transform:translateY(8px); } to { opacity:1; transform:translateY(0); } }
      .jojo-motion-enter { animation:jojoMotionIn .48s cubic-bezier(.22,.61,.36,1) both; }
      @media (hover:hover) and (pointer:fine) {
        body.in-index .products-block .p a.image img { transition:transform .32s ease; }
        body.in-index .products-block .p a.image:hover img { transform:scale(1.025); }
        body.in-index .products-block .p a.image { overflow:hidden; }
        #jojo-sety-promo-v4 .jsp-button, #jojo-hero a, #jojo-cat-nav a, #jojo-banner-party-bedynka a, .jojo-motion-section a.btn { transition:filter .18s ease; }
        #jojo-sety-promo-v4 .jsp-button:hover, #jojo-hero a:hover, #jojo-cat-nav a:hover, #jojo-banner-party-bedynka a:hover, .jojo-motion-section a.btn:hover { filter:brightness(1.06); }
      }
    }
  `;
  document.head.appendChild(style);
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  const seen = new WeakSet();
  const observer = new IntersectionObserver(entries => {
    entries.forEach(({target,isIntersecting}) => {
      if (!isIntersecting) return;
      observer.unobserve(target);
      target.classList.add('jojo-motion-enter');
      target.addEventListener('animationend', () => target.classList.remove('jojo-motion-enter'), {once:true});
    });
  }, {threshold:0, rootMargin:'0px 0px -24px 0px'});
  const selectors = '#jojo-hero, #jojo-cat-nav, #jojo-karty, #jojo-banner-party-bedynka, #jojo-sety-promo-v4';
  function scan() {
    document.querySelectorAll(selectors).forEach(el => {
      if (seen.has(el)) return;
      seen.add(el);
      el.classList.add('jojo-motion-section');
      observer.observe(el);
    });
  }
  scan();
  let queued = false;
  const mutations = new MutationObserver(() => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; scan(); });
  });
  mutations.observe(document.body, {childList:true, subtree:true});
  setTimeout(() => { scan(); mutations.disconnect(); }, 15000);
})();
