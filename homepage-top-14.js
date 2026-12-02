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
        style.textContent = [
            '.jojo-hero-wrap{margin:18px 0 8px}',
            '.jojo-hero{display:flex;gap:24px;background:linear-gradient(135deg,#ffffff,#fdf6fa);border:1px solid #efe4eb;border-radius:20px;padding:32px;box-shadow:0 10px 30px rgba(76,21,54,.06);font-family:inherit}',
            '.jojo-hero.jojo-pre{opacity:0;transform:translateY(16px)}',
            '.jojo-hero.jojo-in{opacity:1;transform:none;transition:opacity .6s ease,transform .6s ease}',
            '.jojo-hero-text{flex:1.05;min-width:0;display:flex;flex-direction:column;justify-content:center}',
            '.jojo-eb{display:inline-flex;align-items:center;gap:6px;font-size:11.5px;letter-spacing:.05em;text-transform:uppercase;color:#8a6a14;background:#F7EAC4;padding:5px 13px;border-radius:30px;font-weight:700;align-self:flex-start}',
            '.jojo-hl{font-weight:800;color:#4C1536;font-size:33px;line-height:1.1;letter-spacing:-.01em;margin:15px 0 11px}',
            '.jojo-hl em{font-style:normal;color:#c39a32;box-shadow:inset 0 -.5em 0 #f7eac4}',
            '.jojo-sub{color:#6b5a61;font-size:15px;line-height:1.6;margin:0 0 16px}',
            '.jojo-why{display:flex;gap:7px;flex-wrap:wrap;margin:0 0 18px;padding:0;list-style:none}',
            '.jojo-why li{display:inline-flex;align-items:center;gap:6px;font-size:12.5px;color:#4C1536;background:#faf4f7;border:1px solid #efe2ea;padding:6px 11px;border-radius:8px}',
            '.jojo-why li::before{content:"\\2713";color:#1a7a40;font-weight:700}',
            '.jojo-rate{display:inline-flex;align-items:center;gap:8px;margin:0 0 18px;font-size:13px;color:#5b4b52}',
            '.jojo-rate .jojo-stars{color:#DFC15E;letter-spacing:1px;font-size:15px}',
            '.jojo-cta{display:flex;align-items:center;gap:16px;flex-wrap:wrap}',
            '.jojo-btn{position:relative;overflow:hidden;background:#4C1536;color:#fff!important;font-weight:700;border-radius:11px;padding:13px 24px;font-size:15px;text-decoration:none!important;display:inline-flex;align-items:center;gap:8px;cursor:pointer;border:none;transition:background .2s ease,transform .15s ease}',
            '.jojo-btn:hover{background:#6a1e4b;transform:translateY(-1px)}',
            '.jojo-btn::after{content:"";position:absolute;top:0;left:-60%;width:40%;height:100%;background:linear-gradient(120deg,transparent,rgba(255,255,255,.28),transparent);transform:skewX(-20deg);animation:jojoShine 4.8s ease-in-out infinite}',
            '@keyframes jojoShine{0%{left:-60%}45%,100%{left:135%}}',
            '.jojo-phone{display:inline-flex;align-items:center;gap:7px;color:#4C1536!important;font-size:13px;text-decoration:none!important}',
            '.jojo-phone b{font-weight:700}',
            '.jojo-mos{flex:1;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:9px;min-height:300px}',
            '.jojo-tile{border-radius:13px;background-size:cover;background-position:center;box-shadow:inset 0 0 0 1px rgba(0,0,0,.05);transition:transform .45s ease}',
            '@media (pointer:fine){.jojo-tile:hover{transform:scale(1.04)}}',
            '@media (max-width:767px){',
            '  .jojo-hero-wrap{margin-top:134px;margin-bottom:-8px}',
            '  .jojo-hero{flex-direction:column;gap:18px;padding:20px;border-radius:16px}',
            '  .jojo-hl{font-size:24px;line-height:1.16}',
            '  .jojo-sub{font-size:13.5px;margin-bottom:14px}',
            '  .jojo-why{margin-bottom:16px}',
            '  .jojo-mos{grid-template-rows:92px 92px;min-height:0;gap:8px}',
            '  .jojo-cta{flex-direction:column;align-items:stretch;gap:12px}',
            '  .jojo-btn{width:100%;justify-content:center;padding:14px}',
            '  .jojo-phone{justify-content:center}',
            '  .jojo-rate{justify-content:center;margin-bottom:0;margin-top:2px}',
            '}',
        ].join('') + `body.in-index #jojo-hero .jojo-hero{background:#fff5e8!important;border:0!important;border-radius:26px!important;box-shadow:none!important;padding:clamp(24px,4vw,52px)!important;gap:clamp(20px,3vw,40px)!important}
body.in-index #jojo-hero .jojo-hl{font-size:clamp(34px,4.2vw,64px)!important;line-height:1.04!important;letter-spacing:-.045em!important;color:#4c1536!important;font-weight:800!important}
body.in-index #jojo-hero .jojo-hl em{color:#4c1536!important;box-shadow:inset 0 -.28em 0 #e7b6cb!important}
body.in-index #jojo-hero .jojo-eb{background:transparent!important;color:#4c1536!important;padding:0!important;letter-spacing:.09em!important}
body.in-index #jojo-hero .jojo-sub{font-size:16px!important;max-width:48ch;color:#59434c!important}
body.in-index #jojo-hero .jojo-why li{background:transparent!important;border-color:#e4cfc5!important;border-radius:5px!important}
body.in-index #jojo-hero .jojo-mos{gap:8px!important;min-height:330px}
body.in-index #jojo-hero .jojo-tile{border-radius:16px!important;box-shadow:none!important}
body.in-index #jojo-hero .jojo-btn{border-radius:8px!important;background:#4c1536!important;padding:16px 24px!important}
body.in-index #jojo-hero .jojo-btn::after,body.in-index #jojo-hero .jojo-btn::after{animation:none!important;display:none!important}
body.in-index #jojo-preview-guide{display:flex;align-items:center;justify-content:space-between;gap:20px;margin:18px 0 26px;padding:24px 30px;background:#f1e4eb;border-radius:16px;color:#4c1536}
#jojo-preview-guide strong{display:block;font-size:clamp(21px,2.4vw,30px);line-height:1.15;letter-spacing:-.03em}
#jojo-preview-guide p{margin:6px 0 0;font-size:14px;color:#59434c}
#jojo-preview-guide a{display:inline-block;background:#4c1536;color:#fff!important;text-decoration:none!important;padding:13px 20px;border-radius:8px;font-weight:700;text-align:center;flex-shrink:0}
#jojo-preview-guide a:focus-visible{outline:3px solid #4c1536;outline-offset:4px}
@media(max-width:767px){body.in-index #jojo-hero .jojo-hero{padding:22px!important;border-radius:18px!important;gap:20px!important}body.in-index #jojo-hero .jojo-hl{font-size:36px!important}body.in-index #jojo-hero .jojo-mos{min-height:0!important;grid-template-rows:110px 110px!important}body.in-index #jojo-hero .jojo-sub{font-size:14px!important}body.in-index #jojo-preview-guide{flex-direction:column;align-items:stretch;padding:20px;gap:14px}}
body.in-index #jojo-hero .jojo-hero{padding:clamp(20px,3vw,38px)!important}
body.in-index #jojo-hero .jojo-mos{flex:1.25!important;min-width:0;gap:6px!important}
body.in-index #jojo-hero .jojo-tile{min-height:0;border-radius:10px!important;background-position:center!important;transform:none!important}
body.in-index #jojo-hero .jojo-eb svg,body.in-index #jojo-hero .jojo-phone svg{width:15px;height:15px;flex:none;vertical-align:-2px;margin-right:5px}
body.in-index #jojo-hero .jojo-why li{border:0!important;padding-left:0!important}
#jojo-hero .jojo-btn::after{display:none!important} #jojo-hero .jojo-tile{transform:none!important} #jojo-hero .jojo-mos{min-width:0} #jojo-hero .jojo-phone svg,#jojo-hero .jojo-eb svg{width:15px;height:15px;flex:none} #jojo-hero #jojo-preview-guide{margin:12px 0 0} @media(max-width:767px){#jojo-hero .jojo-mos{width:100%;flex:auto!important;aspect-ratio:4/3;grid-template-rows:repeat(2,minmax(0,1fr))!important}#jojo-hero .jojo-hero{padding:18px!important}}
body.in-index #jojo-hero{margin:0!important;padding-top:18px!important;display:block;box-sizing:border-box;min-width:0;max-width:100%}
#jojo-hero *,#jojo-hero *::before,#jojo-hero *::after{box-sizing:border-box}
#jojo-hero > .container{max-width:100%;min-width:0}
body.in-index #jojo-hero .jojo-hero{align-items:stretch}
body.in-index #jojo-hero .jojo-mos{min-width:0;grid-template-columns:repeat(2,minmax(0,1fr))}
@media(max-width:900px){
body.in-index #jojo-hero{padding-top:calc(12px + var(--jojo-header-overlap, 0px))!important}
body.in-index #jojo-hero .jojo-hero{flex-direction:column!important;padding:18px!important;gap:14px!important}
body.in-index #jojo-hero .jojo-hl{font-size:clamp(25px,6.5vw,36px)!important;line-height:1.12!important;overflow-wrap:break-word}
body.in-index #jojo-hero .jojo-hl br{display:none}
body.in-index #jojo-hero .jojo-mos{flex:none!important;width:100%;height:auto;aspect-ratio:2/1;min-height:0!important;grid-template-rows:repeat(2,minmax(0,1fr))!important}
body.in-index #jojo-hero .jojo-why{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px;margin-bottom:12px}
body.in-index #jojo-hero .jojo-why li{font-size:11px;white-space:normal;padding:0!important;min-width:0}
body.in-index #jojo-hero .jojo-cta{flex-direction:column;align-items:stretch;gap:8px}
body.in-index #jojo-hero .jojo-btn{width:100%;justify-content:center;padding:12px!important;min-height:44px}
body.in-index #jojo-hero .jojo-phone{justify-content:center;flex-wrap:wrap;min-height:36px}
body.in-index #jojo-hero #jojo-preview-guide{flex-direction:column;align-items:stretch;padding:16px;gap:10px;margin:12px 0 0}
}
`;
        document.head.appendChild(style);

        // ─── Hero ─────────────────────────────────────────────────────────────
        var hero = document.createElement('div');
        hero.id = 'jojo-hero';
        hero.className = 'jojo-hero-wrap';
        hero.innerHTML = [
            '<div class="container">',
            '  <div class="jojo-hero jojo-pre">',
            '    <div class="jojo-hero-text">',
            '      <span class="jojo-eb"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg> Rodinný catering · Ostrava a okolí</span>',
            '      <div class="jojo-hl">Pohoštění na oslavy,<br><em>večírky i firemní akce.</em></div>',
            '      <div class="jojo-sub">Párty mísy, chlebíčky, sladké i teplé pokrmy. Čerstvé domácí rauty na míru — na svatby, oslavy i firemní akce.</div>',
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


        // ─── Vstupní animace ──────────────────────────────────────────────────
        var card = hero.querySelector('.jojo-hero');
        requestAnimationFrame(function () {
            requestAnimationFrame(function () {
                card.classList.remove('jojo-pre');
                card.classList.add('jojo-in');
            });
        });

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
