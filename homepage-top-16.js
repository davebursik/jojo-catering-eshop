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
        style.textContent = `#jojo-hero{box-sizing:border-box;display:block;margin:0!important;padding-top:18px!important;max-width:100%;min-width:0}
#jojo-hero *,#jojo-hero *::before,#jojo-hero *::after{box-sizing:border-box}
#jojo-hero>.container{max-width:100%;min-width:0}
#jojo-hero .jojo-hero{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);align-items:stretch;gap:clamp(20px,3vw,40px);padding:clamp(22px,3vw,40px);background:#fff5e8;border-radius:8px;color:#4c1536;font-family:inherit}
#jojo-hero .jojo-hero-text{min-width:0;align-self:center}
#jojo-hero .jojo-eb{display:block;font-size:12px;font-weight:600;letter-spacing:.07em;text-transform:uppercase;margin-bottom:14px}
#jojo-hero .jojo-hl{font-size:clamp(34px,4vw,58px);line-height:1.06;letter-spacing:-.035em;font-weight:800;color:#4c1536;margin:0 0 16px}
#jojo-hero .jojo-sub{font-size:16px;line-height:1.55;color:#59434c;max-width:43ch;margin:0 0 20px}
#jojo-hero .jojo-why{list-style:none;padding:0;margin:0 0 22px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px 12px}
#jojo-hero .jojo-why li{font-size:12px;line-height:1.4;margin:0;padding:0;display:flex;gap:6px;align-items:baseline}
#jojo-hero .jojo-why li::before{content:"✓";font-weight:700;color:#4c1536}
#jojo-hero .jojo-cta{display:flex;flex-wrap:wrap;align-items:center;gap:12px 18px}
#jojo-hero .jojo-btn,#jojo-hero #jojo-preview-guide a{display:inline-flex;align-items:center;justify-content:center;min-height:44px;background:#4c1536;color:#fff!important;padding:12px 20px;border-radius:5px;font-weight:700;text-decoration:none!important;text-align:center}
#jojo-hero .jojo-btn:hover,#jojo-hero #jojo-preview-guide a:hover{background:#652249}
#jojo-hero a:focus-visible{outline:2px solid #4c1536;outline-offset:3px}
#jojo-hero .jojo-phone{display:inline-flex;align-items:center;gap:5px;font-size:13px;color:#4c1536!important;text-decoration:none}
#jojo-hero svg{width:15px;height:15px;flex:none;vertical-align:-2px}
#jojo-hero .jojo-mos{display:grid;grid-template-columns:minmax(0,1.65fr) minmax(0,1fr);grid-template-rows:repeat(2,minmax(0,1fr));gap:6px;min-width:0;min-height:310px}
#jojo-hero .jojo-tile{min-width:0;min-height:0;overflow:hidden;border-radius:4px}
#jojo-hero .jojo-tile:first-child{grid-row:span 2}
#jojo-hero .jojo-tile img{display:block;width:100%;height:100%;object-fit:cover}
#jojo-hero #jojo-preview-guide{display:flex;align-items:center;justify-content:space-between;gap:16px;margin:12px 0 0;padding:18px 24px;background:#f1e4eb;border-radius:6px;color:#4c1536}
#jojo-hero #jojo-preview-guide strong{display:block;font-size:23px;line-height:1.2}
#jojo-hero #jojo-preview-guide p{margin:5px 0 0;font-size:14px;color:#59434c}
@media(max-width:900px){
#jojo-hero{padding-top:calc(12px + var(--jojo-header-overlap,0px))!important}
#jojo-hero .jojo-hero{grid-template-columns:minmax(0,1fr);padding:0;gap:0;overflow:hidden}
#jojo-hero .jojo-mos{grid-row:1;min-height:0;aspect-ratio:2/1;gap:4px}
#jojo-hero .jojo-tile{border-radius:0}
#jojo-hero .jojo-hero-text{padding:20px}
#jojo-hero .jojo-hl{font-size:clamp(28px,6.8vw,42px);margin-bottom:10px}
#jojo-hero .jojo-eb{font-size:10px;margin-bottom:10px}
#jojo-hero .jojo-sub{font-size:14px;margin-bottom:14px}
#jojo-hero .jojo-why{margin-bottom:16px;gap:5px 8px}
#jojo-hero .jojo-cta{flex-direction:column;align-items:stretch;gap:8px}
#jojo-hero .jojo-phone{justify-content:center;flex-wrap:wrap;min-height:36px}
#jojo-hero #jojo-preview-guide{flex-direction:column;align-items:stretch;padding:16px;gap:10px}
}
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
            '      <div class="jojo-hl">Dobré jídlo. Skvělé chvíle.</div>',
            '      <div class="jojo-sub">Pohoštění na oslavy, večírky i firemní akce. Párty mísy, chlebíčky, sladké i teplé pokrmy připravujeme čerstvě na objednávku.</div>',
            '      <ul class="jojo-why">',
            '        <li>Žádné polotovary</li>',
            '        <li>Vše čerstvé na míru</li>',
            '        <li>Doručíme až k vám</li>',
            '        <li>Hotovo od druhého dne</li>',
            '      </ul>',
            
            '      <div class="jojo-cta">',
            '        <a class="jojo-btn" id="jojo-hero-cta" href="#">Prohlédnout nabídku ↓</a>',
            '        <a class="jojo-phone" href="tel:+420776003155"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M5 3h4l2 5-3 2c2 4 3 5 7 7l2-3 5 2v4c0 2-2 2-3 2C10 21 3 14 3 5c0-1 0-2 2-2Z"/></svg> Poradíme: <b>Jana 776 003 155</b></a>',
            '      </div>',
            '    </div>',
            '    <div class="jojo-mos">',
            '      <div class="jojo-tile"><img src="' + IMG_BEDYNKA + '" alt="Párty bedýnka JOJO" decoding="async"></div>',
            '      <div class="jojo-tile"><img src="' + IMG_CHLEBICKY + '" alt="Slané koláčky s lososem" decoding="async"></div>',
            '      <div class="jojo-tile"><img src="' + IMG_SLADKE + '" alt="Panna cotta" decoding="async"></div>',
            '    </div>',
            '  </div>',
            '  <section id="jojo-preview-guide"><div><strong>Catering na 1 klik</strong><p>Vyberte počet hostů a upravte si nabídku podle sebe.</p></div><a href="/catering-na-1-klik/">Sestavit catering →</a></section>',
            '</div>',
        ].join('');
        anchor.insertAdjacentElement('beforebegin', hero);

        // Mobilní pevná hlavička: kompenzujeme jen skutečné překrytí.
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
        [100, 400, 1000, 2000].forEach(function(ms){setTimeout(syncHeader, ms);});


        // ─── „Prohlédnout nabídku" → plynule na produkty ──────────────────────
        var cta = document.getElementById('jojo-hero-cta');
        if (cta) cta.addEventListener('click', function (e) {
            e.preventDefault();
            // první viditelný blok nabídky: baner párty bedýnky → karty → první viditelná skupina
            var target = document.getElementById('jojo-cat-nav') || document.getElementById('jojo-banner-party-bedynka')
                      || document.getElementById('jojo-karty')
                      || Array.prototype.filter.call(document.querySelectorAll('.homepage-group-title'),
                             function (el) { return el.offsetParent !== null; })[0]
                      || document.querySelector('.products')
                      || anchor.nextElementSibling;
            if (!target) return;
            var y = target.getBoundingClientRect().top + window.pageYOffset - Math.max(80, headerBottom() + 12);
            window.scrollTo({ top: y, behavior: 'smooth' });
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
