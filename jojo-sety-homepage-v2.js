(function () {
  'use strict';
  if (location.pathname.replace(/\/+$/, '') !== '') return;
  if (window.__jojoSetyHomepageV2) return;
  window.__jojoSetyHomepageV2 = true;
  const ID = 'jojo-sety-promo-v2';
  const css = document.createElement('style');
  css.textContent = `
#jojo-sety-promo-v2{box-sizing:border-box;display:block!important;grid-column:1/-1;flex:0 0 100%;width:100%;max-width:var(--jojo-content-width,1440px);margin:18px auto!important;clear:both;min-width:0}
#jojo-sety-promo-v2 a{box-sizing:border-box;display:flex!important;align-items:center;justify-content:space-between;gap:24px;padding:24px 30px;background:#4c1536;color:#fff!important;border-radius:12px;text-decoration:none!important;overflow:hidden;min-width:0}
#jojo-sety-promo-v2 .jsp-copy{display:flex;flex-direction:column;gap:5px;min-width:0}
#jojo-sety-promo-v2 .jsp-label{font-size:11px;letter-spacing:1.5px;font-weight:700;color:#f2d9e7}
#jojo-sety-promo-v2 .jsp-title{font-size:clamp(22px,2.4vw,32px);line-height:1.15;font-weight:700;color:#fff}
#jojo-sety-promo-v2 .jsp-desc{font-size:15px;line-height:1.45;color:#fff3f9}
#jojo-sety-promo-v2 .jsp-button{display:block;flex-shrink:0;background:#fff9f2;color:#4c1536;padding:14px 22px;border-radius:7px;font-size:15px;font-weight:700;text-align:center;transition:background .15s}
#jojo-sety-promo-v2 a:hover .jsp-button{background:#eedde6}#jojo-sety-promo-v2 a:focus-visible{outline:3px solid #a76b8b;outline-offset:3px}
@media(max-width:650px){#jojo-sety-promo-v2{margin:12px auto!important}#jojo-sety-promo-v2 a{flex-direction:column;align-items:stretch;gap:14px;padding:20px}#jojo-sety-promo-v2 .jsp-desc{font-size:14px}#jojo-sety-promo-v2 .jsp-button{padding:12px}}
`;
  document.head.appendChild(css);
  function visible(el){return el && el.isConnected && el.getClientRects().length && getComputedStyle(el).visibility !== 'hidden';}
  function mount(){
    const content = document.querySelector('#content');
    const hero = document.querySelector('#jojo-hero');
    const products = content && Array.from(content.querySelectorAll('.products-block, .products, .homepage-products')).find(visible);
    const fallback = content || document.querySelector('main') || document.querySelector('#content-wrapper');
    let target = visible(hero) && !hero.closest('a') ? hero : null;
    let mode = target ? 'afterend' : 'beforebegin';
    if (!target && products) { target = products; }
    if (!target && fallback) { target = fallback.querySelector('.content-inner') || fallback; mode = 'afterbegin'; }
    if (!target || !target.parentElement) return;
    let banner = document.getElementById(ID);
    if (!banner) {
      banner = document.createElement('section'); banner.id = ID;
      banner.setAttribute('aria-label','Cateringové sety JOJO');
      banner.innerHTML = '<a href="/cateringove-sety/"><span class="jsp-copy"><span class="jsp-label">NOVINKA · CATERINGOVÉ SETY</span><strong class="jsp-title">Občerstvení na celou akci? Máme vyřešeno.</strong><span class="jsp-desc">15 hotových menu pro oslavy, firemní akce a party. Pro 5 až 30 osob.</span></span><span class="jsp-button">Vybrat cateringový set →</span></a>';
    }
    if (target.contains(banner) && mode !== 'afterbegin') return;
    if (mode === 'afterend' && target.nextElementSibling === banner || mode === 'beforebegin' && target.previousElementSibling === banner || mode === 'afterbegin' && target.firstElementChild === banner) return;
    target.insertAdjacentElement(mode,banner);
  }
  let pending = false;
  function schedule(){if(pending)return;pending=true;requestAnimationFrame(function(){pending=false;mount();});}
  function start(){mount();const observer=new MutationObserver(schedule);observer.observe(document.body,{childList:true,subtree:true});window.addEventListener('load',schedule,{once:true});window.addEventListener('resize',schedule);}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
