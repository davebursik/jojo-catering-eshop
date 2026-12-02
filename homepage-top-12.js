(function () {
    'use strict';

    

    function init() {
        if (!document.body || !document.body.classList.contains('in-index')) return;
        if (document.getElementById('jojo-hero')) return;
        var anchor = document.querySelector('.before-carousel')
                  || document.querySelector('.content-wrapper');
        if (!anchor) return;

        // ─── Fotky (reálné z eshopu) ──────────────────────────────────────────
        var IMG_BEDYNKA  = 'https://cdn.myshoptet.com/usr/eshop.jojocatering.cz/user/shop/big/50_partybedynka.png?ff=1&x=1024&y=768&q=85&ts=6931a172&sg=161563f2';
        var IMG_CHLEBICKY = 'https://cdn.myshoptet.com/usr/eshop.jojocatering.cz/user/shop/big/329_slane-kolacky-s-uz-lososem-1-1364x1024.jpg?ff=1&x=1024&y=768&q=85&ts=68ff39ba&sg=161563f2';
        var IMG_SLADKE   = 'https://cdn.myshoptet.com/usr/eshop.jojocatering.cz/user/shop/big/286_pana-cotta.png?ff=1&x=1024&y=768&q=85&ts=6931aef5&sg=161563f2';
        var IMG_BURGER   = 'https://cdn.myshoptet.com/usr/eshop.jojocatering.cz/user/shop/big/289-2_miniburger-4-e-shop.jpg?ff=1&x=1024&y=768&q=85&ts=6501a558&sg=161563f2';

        // ─── Styly ────────────────────────────────────────────────────────────
        var style = document.createElement('style');
        style.id = 'jojo-hero-style';
        style.textContent = `body.in-index #jojo-hero{margin:20px 0 16px!important;min-width:0;max-width:100%;display:flow-root}
#jojo-hero *,#jojo-hero *::before,#jojo-hero *::after{box-sizing:border-box}
#jojo-hero > .container{min-width:0;max-width:100%}
#jojo-hero .jojo-hero{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);align-items:stretch;gap:clamp(18px,2.4vw,36px);padding:clamp(20px,2.4vw,36px);background:#fff5e8;border:0;border-radius:24px;color:#4c1536;font-family:inherit}
#jojo-hero .jojo-hero-text{min-width:0;display:flex;flex-direction:column;justify-content:center;align-items:flex-start}
#jojo-hero .jojo-eb{display:flex;align-items:center;gap:7px;font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;line-height:1.4}
#jojo-hero .jojo-hl{font-size:clamp(29px,3.3vw,51px);line-height:1.08;letter-spacing:-.035em;font-weight:800;margin:12px 0;color:#4c1536;overflow-wrap:break-word}
#jojo-hero .jojo-hl em{font-style:normal;color:inherit;box-shadow:inset 0 -.22em #e7b6cb;box-decoration-break:clone;-webkit-box-decoration-break:clone}
#jojo-hero .jojo-sub{font-size:15px;line-height:1.5;color:#59434c;margin:0 0 14px;max-width:49ch}
#jojo-hero .jojo-why{display:flex;flex-wrap:wrap;gap:6px 13px;list-style:none;padding:0;margin:0 0 16px;width:100%}
#jojo-hero .jojo-why li{display:flex;align-items:baseline;gap:5px;font-size:12px;line-height:1.35;margin:0;padding:0;min-width:0}
#jojo-hero .jojo-why li::before{content:'✓';color:#19743c;font-weight:700;flex:none}
#jojo-hero .jojo-cta{display:flex;align-items:center;flex-wrap:wrap;gap:12px;width:100%}
#jojo-hero .jojo-btn,#jojo-hero #jojo-preview-guide a{display:inline-flex;align-items:center;justify-content:center;min-height:44px;background:#4c1536;color:#fff!important;border-radius:8px;padding:12px 20px;text-decoration:none!important;font-weight:700;font-size:14px;text-align:center;line-height:1.35;white-space:normal}
#jojo-hero .jojo-phone{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:5px;color:#4c1536!important;font-size:13px;text-decoration:none!important;min-height:36px}
#jojo-hero svg{width:15px;height:15px;flex:none}
#jojo-hero .jojo-mos{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:repeat(2,minmax(0,1fr));gap:6px;min-width:0;min-height:250px}
#jojo-hero .jojo-tile{min-width:0;min-height:0;border-radius:10px;background-size:cover;background-position:center;background-color:#eaded4}
#jojo-hero #jojo-preview-guide{display:flex;align-items:center;justify-content:space-between;gap:16px;margin:12px 0 0;padding:16px 24px;background:#f1e4eb;border-radius:14px;color:#4c1536}
#jojo-hero #jojo-preview-guide > div{min-width:0}
#jojo-hero #jojo-preview-guide strong{display:block;font-size:clamp(21px,2.2vw,29px);line-height:1.15;letter-spacing:-.025em}
#jojo-hero #jojo-preview-guide p{margin:5px 0 0;font-size:14px;line-height:1.4;color:#59434c}
#jojo-hero #jojo-preview-guide a{flex-shrink:0}
#jojo-hero a:focus-visible{outline:2px solid #4c1536;outline-offset:3px}
@media(max-width:900px){#jojo-hero .jojo-hero{grid-template-columns:minmax(0,1fr);gap:14px;padding:18px;border-radius:16px}#jojo-hero .jojo-mos{min-height:0;aspect-ratio:2.35/1;width:100%}#jojo-hero .jojo-hl{font-size:clamp(27px,5vw,39px)}#jojo-hero .jojo-hl br{display:none}}
@media(max-width:767px){body.in-index #jojo-hero{margin:12px 0!important}#jojo-hero .jojo-hero{padding:16px;gap:14px}#jojo-hero .jojo-hl{font-size:clamp(25px,7vw,34px);margin:9px 0}#jojo-hero .jojo-sub{font-size:14px;margin-bottom:12px}#jojo-hero .jojo-eb{font-size:10px;letter-spacing:.05em}#jojo-hero .jojo-why{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px 10px;margin-bottom:12px}#jojo-hero .jojo-why li{font-size:11px}#jojo-hero .jojo-cta{display:grid;grid-template-columns:minmax(0,1fr);gap:3px}#jojo-hero .jojo-btn{width:100%}#jojo-hero .jojo-phone{min-height:44px}#jojo-hero #jojo-preview-guide{display:grid;grid-template-columns:minmax(0,1fr);gap:10px;padding:14px 16px;margin-top:10px}#jojo-hero #jojo-preview-guide a{width:100%}#jojo-hero #jojo-preview-guide p{font-size:13px}}
`;
        document.head.appendChild(style);

        // ─── Hero ─────────────────────────────────────────────────────────────
        var hero = document.createElement('div');
        hero.id = 'jojo-hero';
        hero.className = 'jojo-hero-wrap';
        hero.innerHTML = [
            '<div class="container">',
            '  <div class="jojo-hero">',
            '    <div class="jojo-hero-text">',
            '      <span class="jojo-eb"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg> Rodinný catering · Ostrava a okolí</span>',
            '      <div class="jojo-hl">Pohoštění na oslavy, <br><em>večírky i firemní akce.</em></div>',
            '      <div class="jojo-sub">Párty mísy, chlebíčky, sladké i teplé pokrmy. Čerstvé domácí rauty na míru — na svatby, oslavy i firemní akce.</div>',
            '      <ul class="jojo-why">',
            '        <li>Žádné polotovary</li>',
            '        <li>Vše čerstvé na míru</li>',
            '        <li>Doručíme až k vám</li>',
            '        <li>Hotovo od druhého dne</li>',
            '      </ul>',
            
            '      <div class="jojo-cta">',
            '        <a class="jojo-btn" id="jojo-hero-cta" href="#jojo-cat-nav">Prohlédnout nabídku ↓</a>',
            '        <a class="jojo-phone" href="tel:+420776003155"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M5 3h4l2 5-3 2c2 4 3 5 7 7l2-3 5 2v4c0 2-2 2-3 2C10 21 3 14 3 5c0-1 0-2 2-2Z"/></svg> Poradíme: <b>Jana 776 003 155</b></a>',
            '      </div>',
            '    </div>',
            '    <div class="jojo-mos">',
            '      <div class="jojo-tile" style="background-image:url(\'' + IMG_BEDYNKA + '\')"></div>',
            '      <div class="jojo-tile" style="background-image:url(\'' + IMG_CHLEBICKY + '\')"></div>',
            '      <div class="jojo-tile" style="background-image:url(\'' + IMG_SLADKE + '\')"></div>',
            '      <div class="jojo-tile" style="background-image:url(\'' + IMG_BURGER + '\')"></div>',
            '    </div>',
            '  </div>',
            '  <section id="jojo-preview-guide"><div><strong>Catering na 1 klik</strong><p>Vyberte počet hostů a upravte si nabídku podle sebe.</p></div><a href="/catering-na-1-klik/">Sestavit catering →</a></section>',
            '</div>',
        ].join('');
        anchor.insertAdjacentElement('beforebegin', hero);

        // ─── „Prohlédnout nabídku" → plynule na produkty ──────────────────────
        var cta = document.getElementById('jojo-hero-cta');
        if (cta) cta.addEventListener('click', function (e) {
            e.preventDefault();
            // první viditelný blok nabídky: baner párty bedýnky → karty → první viditelná skupina
            var target = document.getElementById('jojo-cat-nav')
                      || document.getElementById('jojo-karty')
                      || document.getElementById('jojo-banner-party-bedynka')
                      || Array.prototype.filter.call(document.querySelectorAll('.homepage-group-title'),
                             function (el) { return el.offsetParent !== null; })[0]
                      || document.querySelector('.products')
                      || anchor.nextElementSibling;
            if (!target) return;
            var y = target.getBoundingClientRect().top + window.pageYOffset - 80;
            window.scrollTo({ top: y, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
