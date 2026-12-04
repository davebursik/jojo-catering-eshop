(function () {
  'use strict';
  if (location.pathname.replace(/\/+$/, '') !== '') return;
  if (window.__jojoSetyHomepageV4) return;
  window.__jojoSetyHomepageV4 = true;
  const ID = 'jojo-sety-promo-v4';
  const css = document.createElement('style');
  css.textContent = `
#jojo-sety-promo-v4{box-sizing:border-box;display:block!important;grid-column:1/-1;flex:0 0 100%;width:100%;max-width:none!important;margin:16px auto!important;clear:both;min-width:0}
#jojo-sety-promo-v4 a{box-sizing:border-box;display:flex!important;align-items:center;justify-content:space-between;gap:32px;padding:24px 32px;background:#4c1536;color:#fff!important;border-radius:12px;text-decoration:none!important;overflow:hidden;min-width:0}
#jojo-sety-promo-v4 .jsp-copy{display:flex;flex-direction:column;gap:5px;min-width:0}
#jojo-sety-promo-v4 .jsp-label{font-size:11px;letter-spacing:1.5px;font-weight:700;color:#f2d9e7}
#jojo-sety-promo-v4 .jsp-title{font-size:clamp(22px,2.4vw,32px);line-height:1.15;font-weight:700;color:#fff}
#jojo-sety-promo-v4 .jsp-desc{font-size:15px;line-height:1.45;color:#fff3f9}
#jojo-sety-promo-v4 .jsp-button{display:block;flex-shrink:0;background:#fff9f2;color:#4c1536;padding:14px 22px;border-radius:7px;font-size:15px;font-weight:700;text-align:center;transition:background .15s}
#jojo-sety-promo-v4 a:hover .jsp-button{background:#eedde6}#jojo-sety-promo-v4 a:focus-visible{outline:3px solid #a76b8b;outline-offset:3px}
#jojo-sety-promo-v4 .jsp-side{display:flex;flex-direction:column;gap:12px;flex:0 1 420px;min-width:0}
#jojo-sety-promo-v4 .jsp-counts{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px}
#jojo-sety-promo-v4 .jsp-count{border:1px solid #98677f;border-radius:7px;text-align:center;padding:7px 3px;color:white;font-size:17px;font-weight:700;line-height:1.2}
#jojo-sety-promo-v4 .jsp-count small{display:block;font-size:10px;font-weight:400;color:#eed4e2}
#jojo-sety-promo-v4 .jsp-benefits{display:flex;flex-wrap:wrap;gap:4px 16px;font-size:12px;color:#fff3f9;margin-top:5px}
#jojo-sety-promo-v4 .jsp-occasions{font-size:12px;color:#e9cbdc;margin-top:3px}
#jojo-sety-promo-v4 .jsp-count{padding:10px 3px;font-size:20px}
#jojo-sety-promo-v4 .jsp-side{flex-shrink:0;max-width:100%}
@media(max-width:850px){#jojo-sety-promo-v4 a{flex-direction:column;align-items:stretch;gap:16px}#jojo-sety-promo-v4 .jsp-side{flex:auto}}
@media(max-width:650px){#jojo-sety-promo-v4{margin:12px auto!important}#jojo-sety-promo-v4 a{flex-direction:column;align-items:stretch;gap:14px;padding:20px}#jojo-sety-promo-v4 .jsp-desc{font-size:14px}#jojo-sety-promo-v4 .jsp-button{padding:12px}}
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
      banner.innerHTML = '<a href="/cateringove-sety/"><span class="jsp-copy"><span class="jsp-label">NOVINKA · 15 HOTOVÝCH MENU</span><strong class="jsp-title">Cateringové sety pro každou příležitost.</strong><span class="jsp-desc">Kompletní občerstvení pro vaše hosty. Vyberte si set, počet osob a máte hotovo.</span><span class="jsp-benefits"><span>✓ Promyšlené kombinace</span><span>✓ Množství podle počtu hostů</span><span>✓ Vše v jedné objednávce</span></span><span class="jsp-occasions">Narozeniny · Firemní akce · Party</span></span><span class="jsp-side"><span class="jsp-counts"><span class="jsp-count">5<small>osob</small></span><span class="jsp-count">10<small>osob</small></span><span class="jsp-count">15<small>osob</small></span><span class="jsp-count">20<small>osob</small></span><span class="jsp-count">30<small>osob</small></span></span><span class="jsp-button">Vybrat cateringový set →</span></span></a>';
    }
    if (visible(hero)) {
      const w = hero.getBoundingClientRect().width;
      if (w > 0) {
        const width = w + 'px';
        if (banner.style.width !== width) banner.style.setProperty('width', width, 'important');
      }
    } else if (banner.style.width) banner.style.removeProperty('width');
    if (target.contains(banner) && mode !== 'afterbegin') return;
    if (mode === 'afterend' && target.nextElementSibling === banner || mode === 'beforebegin' && target.previousElementSibling === banner || mode === 'afterbegin' && target.firstElementChild === banner) return;
    target.insertAdjacentElement(mode,banner);
  }
  let pending = false;
  function schedule(){if(pending)return;pending=true;requestAnimationFrame(function(){pending=false;mount();});}
  function start(){document.getElementById("jojo-sety-promo-v2")?.remove();document.getElementById("jojo-sety-promo-v3")?.remove();mount();const observer=new MutationObserver(schedule);observer.observe(document.body,{childList:true,subtree:true});window.addEventListener('load',schedule,{once:true});window.addEventListener('resize',schedule);if(window.ResizeObserver){const ro=new ResizeObserver(schedule);const h=document.getElementById('jojo-hero');if(h)ro.observe(h);}}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
