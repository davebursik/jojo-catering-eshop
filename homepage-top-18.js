/* JOJO Catering | Homepage hero v18 | DAVE STUDIO
 * Replace v17, do not load both versions. Homepage only.
 */
(function () {
  'use strict';
  function init() {
    if (!document.body || !document.body.classList.contains('in-index') || document.getElementById('jojo-hero')) return;
    var anchor = document.querySelector('.before-carousel') || document.querySelector('.content-wrapper');
    if (!anchor) return;
    var style = document.createElement('style');
    style.id = 'jojo-hero-style';
    style.textContent = `
#jojo-hero{--jh-wine:#4c1536;--jh-cream:#fff5e8;--jh-ink:#59434c;display:block;box-sizing:border-box;width:100%;max-width:100%;min-width:0;margin:0!important;padding-top:12px!important;grid-column:1/-1}
#jojo-hero *,#jojo-hero *::before,#jojo-hero *::after{box-sizing:border-box}
#jojo-hero > .container{width:100%;max-width:var(--jojo-content-width,1440px);min-width:0;margin-inline:auto}
#jojo-hero .jojo-hero{display:grid;grid-template-columns:minmax(0, .92fr) minmax(0,1.08fr);align-items:stretch;background:var(--jh-cream);border-radius:16px;overflow:hidden;min-width:0;color:var(--jh-wine);font-family:inherit}
#jojo-hero .jojo-hero-text{display:flex;flex-direction:column;justify-content:center;align-items:flex-start;min-width:0;padding:clamp(24px,3.3vw,48px);gap:0}
#jojo-hero .jojo-eb{display:flex;align-items:center;gap:8px;font-size:12px;font-weight:700;letter-spacing:.045em;line-height:1.4;margin:0 0 15px;color:var(--jh-wine)}
#jojo-hero .jojo-eb::before{content:'';width:22px;height:2px;background:currentColor;flex:none}
#jojo-hero .jojo-hl{font-family:inherit;font-weight:800;font-size:clamp(29px,3.5vw,51px);line-height:1.07;letter-spacing:-.035em;color:var(--jh-wine);margin:0 0 13px;text-wrap:balance;overflow-wrap:break-word}
#jojo-hero .jojo-sub{font-size:clamp(14px,1.25vw,16px);line-height:1.55;color:var(--jh-ink);margin:0 0 18px;max-width:44ch}
#jojo-hero .jojo-why{display:flex;flex-wrap:wrap;gap:7px 16px;list-style:none;padding:0;margin:0 0 22px;color:var(--jh-wine);font-size:12px;line-height:1.45}
#jojo-hero .jojo-why li{display:flex;align-items:center;gap:6px;margin:0;padding:0}
#jojo-hero .jojo-why li::before{content:'✓';font-weight:700;color:var(--jh-wine)}
#jojo-hero .jojo-cta{display:flex;align-items:center;flex-wrap:wrap;gap:8px 18px;width:100%}
#jojo-hero .jojo-btn{display:inline-flex;align-items:center;justify-content:center;gap:12px;min-height:48px;padding:12px 20px;background:var(--jh-wine);color:#fff!important;font-size:14px;font-weight:700;border-radius:7px;text-decoration:none!important;line-height:1.3;transition:background .18s ease;max-width:100%}
#jojo-hero .jojo-btn:hover{background:#69244b}
#jojo-hero .jojo-secondary{display:inline-flex;align-items:center;gap:5px;min-height:44px;color:var(--jh-wine)!important;font-size:13px;font-weight:700;text-decoration:underline!important;text-underline-offset:4px}
#jojo-hero .jojo-phone{display:inline-flex;align-items:center;gap:7px;min-height:44px;margin-top:3px;color:var(--jh-ink)!important;font-size:12px;text-decoration:none!important;flex-wrap:wrap}
#jojo-hero .jojo-phone b{color:var(--jh-wine)}
#jojo-hero a:focus-visible{outline:2px solid var(--jh-wine);outline-offset:3px}
#jojo-hero .jojo-mos{display:grid;grid-template-columns:minmax(0,1.65fr) minmax(0,1fr);grid-template-rows:repeat(2,minmax(0,1fr));gap:5px;min-width:0;min-height:340px;padding:5px 5px 5px 0}
#jojo-hero .jojo-tile{position:relative;overflow:hidden;min-width:0;min-height:0;margin:0;background:#e8d6ca;border-radius:3px}
#jojo-hero .jojo-tile:first-child{grid-row:1/3}
#jojo-hero .jojo-tile:nth-child(2){border-top-right-radius:12px}
#jojo-hero .jojo-tile:nth-child(3){border-bottom-right-radius:12px}
#jojo-hero .jojo-tile img{position:absolute;inset:0;width:100%;height:100%;max-width:none;object-fit:cover;display:block;transition:transform .5s ease}
@media(hover:hover) and (pointer:fine){#jojo-hero .jojo-tile:hover img{transform:scale(1.035)}}
@media(max-width:900px){
#jojo-hero{padding-top:calc(12px + var(--jojo-header-overlap,0px))!important}
#jojo-hero .jojo-hero{grid-template-columns:1fr;border-radius:12px}
#jojo-hero .jojo-hero-text{padding:20px 20px 12px}
#jojo-hero .jojo-eb{font-size:11px;margin-bottom:9px}
#jojo-hero .jojo-hl{font-size:clamp(27px,6.6vw,38px);margin-bottom:9px}
#jojo-hero .jojo-sub{margin-bottom:12px}
#jojo-hero .jojo-why{gap:4px 12px;margin-bottom:13px;font-size:11px}
#jojo-hero .jojo-mos{padding:0 5px 5px;min-height:0;height:clamp(140px,40vw,260px)}
#jojo-hero .jojo-tile:first-child{border-bottom-left-radius:8px}
#jojo-hero .jojo-tile:nth-child(2){border-top-right-radius:3px}
#jojo-hero .jojo-tile:nth-child(3){border-bottom-right-radius:8px}
#jojo-hero .jojo-btn{flex:1 1 100%}
#jojo-hero .jojo-secondary{min-height:44px}
#jojo-hero .jojo-phone{margin-top:0}
}
@media(prefers-reduced-motion:reduce){#jojo-hero .jojo-tile img,#jojo-hero .jojo-btn{transition:none!important;transform:none!important}}
`;
    var hero = document.createElement('div');
    hero.id = 'jojo-hero';
    hero.className = 'jojo-hero-wrap';
    hero.innerHTML = `
<div class="container"><section class="jojo-hero" aria-labelledby="jojo-hero-title">
<div class="jojo-hero-text">
<p class="jojo-eb">Rodinný catering · Ostrava a okolí</p>
<h2 class="jojo-hl" id="jojo-hero-title">Pohoštění na oslavy, večírky i firemní akce.</h2>
<p class="jojo-sub">Párty mísy, chlebíčky, sladké i teplé pokrmy. Připravujeme čerstvě na objednávku.</p>
<ul class="jojo-why"><li>Žádné polotovary</li><li>Čerstvě na míru</li><li>Doručíme až k vám</li><li>Hotovo od druhého dne</li></ul>
<div class="jojo-cta"><a class="jojo-btn" id="jojo-hero-cta" href="/cateringove-sety/">Vybrat cateringový set <span aria-hidden="true">→</span></a><a class="jojo-secondary" href="#jojo-cat-nav">Celá nabídka <span aria-hidden="true">↓</span></a></div>
<a class="jojo-phone" href="tel:+420776003155">Poradíme vám: <b>Jana 776 003 155</b></a>
</div>
<div class="jojo-mos" aria-label="Ukázky našeho cateringu">
<figure class="jojo-tile"><img src="https://cdn.myshoptet.com/usr/eshop.jojocatering.cz/user/shop/big/50_partybedynka.png?ff=1&amp;x=1024&amp;y=768&amp;q=85&amp;ts=6931a172&amp;sg=161563f2" alt="Párty bedýnka JOJO Catering" width="1024" height="768" fetchpriority="high" decoding="async"></figure>
<figure class="jojo-tile"><img src="https://cdn.myshoptet.com/usr/eshop.jojocatering.cz/user/shop/big/289-2_miniburger-4-e-shop.jpg?ff=1&amp;x=1024&amp;y=768&amp;q=85&amp;ts=6501a558&amp;sg=161563f2" alt="Mini burgery" width="1024" height="768" decoding="async"></figure>
<figure class="jojo-tile"><img src="https://cdn.myshoptet.com/usr/eshop.jojocatering.cz/user/shop/big/286_pana-cotta.png?ff=1&amp;x=1024&amp;y=768&amp;q=85&amp;ts=6931aef5&amp;sg=161563f2" alt="Panna cotta" width="1024" height="768" decoding="async"></figure>
</div></section></div>`;
    if (!document.getElementById(style.id)) document.head.appendChild(style);
    anchor.insertAdjacentElement('beforebegin', hero);
    function headerBottom() {
      var bottom = 0;
      document.querySelectorAll('#header, #header .header-top, #header .header-bottom, .header-wrapper, .top-navigation-bar, #navigation').forEach(function(el) {
        var css = getComputedStyle(el), r = el.getBoundingClientRect();
        if ((css.position === 'fixed' || css.position === 'sticky') && css.display !== 'none' && css.visibility !== 'hidden' && r.width > 0 && r.height > 0 && r.top < 180 && r.bottom > 0 && r.bottom < 260) bottom = Math.max(bottom, r.bottom);
      });
      return bottom;
    }
    function syncHeader() {
      if (window.innerWidth > 900) { hero.style.removeProperty('--jojo-header-overlap'); return; }
      if (window.scrollY > 8) return;
      var base = hero.getBoundingClientRect().top + 12;
      hero.style.setProperty('--jojo-header-overlap', Math.max(0, Math.ceil(headerBottom() + 12 - base)) + 'px');
    }
    syncHeader();
    window.addEventListener('load', syncHeader);
    window.addEventListener('resize', syncHeader);
    [100,400,1000,2000].forEach(function(ms){setTimeout(syncHeader,ms);});
    hero.querySelector('.jojo-secondary').addEventListener('click', function(e) {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button !== 0) return;
      var selectors = ['#jojo-cat-nav','#jojo-banner-party-bedynka','#jojo-karty','.homepage-group-title','.products'];
      var target;
      selectors.some(function(s){ target = Array.prototype.find.call(document.querySelectorAll(s), function(el){return el.getClientRects().length && getComputedStyle(el).visibility !== 'hidden';}); return !!target; });
      if (!target) return;
      e.preventDefault();
      var y = Math.max(0,target.getBoundingClientRect().top + window.pageYOffset - Math.max(80,headerBottom()+12));
      window.scrollTo({top:y,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',init,{once:true}); else init();
})();
