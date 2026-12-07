(function () {
    'use strict';

    if (!document.body || !document.body.classList.contains('in-index')) return;
    console.info('[JOJO PARTY V9] Skript nacten');

    // ═══════════════════════════════════════════════════════════════════════════
    //  PÁRTY BEDÝNKA – hlavní baner úvodní stránky (pod úvodními bloky, nad výpisem produktů)
    //
    //  slot:  0         → před první skupinu produktů (nahoře, hned pod úvodními bloky)
    //         'middle'  → doprostřed mezi skupiny produktů
    //         číslo     → před N-tou skupinu (1 = před druhou, 2 = před třetí…)
    //  flip:  true      → fotka vlevo, text vpravo
    //  maxWidth: 'hero' = stejná šířka jako hero nahoře (výchozí); číslo = šířka v px; 0 = celá šířka
    //  alt:   malý box s druhou variantou (null = bez něj)
    //  cta.cart: true = tlačítko přidá produkt rovnou do košíku (stiskne původní tlačítko ze šablony)
    //
    //  Baner na jiný produkt: zkopíruj tento soubor pod novým názvem a změň jen
    //  blok níže (id, texty, fotku, odkazy). Zbytek (styly, vložení) zůstává.
    //  Ceny, hmotnosti a hodnocení jsou psané ručně – při změně je uprav tady.
    // ═══════════════════════════════════════════════════════════════════════════
    var BANNERS = [
        {
            id: 'party-bedynka',
            slot: 0,
            flip: false,
            maxWidth: 'hero', // 'hero' = stejně široký jako úvodní hero; číslo = px; 0 = celá šířka
            eyebrow: 'Párty bedýnka',
            title: 'Otevřete. Podávejte.<br><em>Bavte se.</em>',
            text: 'Šunky, pršut, sýry, čerstvá zelenina, ovoce a domácí dresink. Stačí otevřít a podávat.',
            chips: [],
            img: 'https://cdn.myshoptet.com/usr/eshop.jojocatering.cz/user/shop/big/50_partybedynka.png?ff=1&x=1024&y=768&q=85&ts=6931a172&sg=161563f2',
            imgAlt: 'Párty bedýnka plná šunek, sýrů, zeleniny a ovoce',
            price: '1 690 Kč',
            weight: '3,1 kg pohoštění',
            rating: '',
            cta: { text: 'Objednat párty bedýnku', href: '/party-bedynka/', cart: true }, // cart: true = přidá rovnou do košíku
            alt: {
                label: 'Párty bedýnka PREMIUM',
                text: 'Výběrové šunky a gurmánské delikatesy · 3,2 kg',
                price: '2 550 Kč',
                href: '/party-bedynka-premium/',
                img: 'https://cdn.myshoptet.com/usr/eshop.jojocatering.cz/user/shop/big/274-2_partybedynka-premium-1364x1024-pikto.jpg?ff=1&x=1024&y=768&q=85&ts=66a75ec2&sg=161563f2'
            }
        }
    ];

    // ─── Pomocné ──────────────────────────────────────────────────────────────

    function esc(s) {
        return String(s == null ? '' : s)
            .replace(/&/g, '&amp;').replace(/</g, '&lt;')
            .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    // ─── Styly (jednou pro všechny bannery) ───────────────────────────────────

    function injectStyles() {
        if (document.getElementById('jojo-party-v9-style')) return;
        var style = document.createElement('style');
        style.id = 'jojo-party-v9-style';
        style.textContent = `
#jojo-banner-party-bedynka{margin:18px 0}
body.in-index #jojo-banner-party-bedynka .jpb{display:grid;grid-template-columns: 1.1fr .9fr;background:#4c1536!important;color:#fff;border-radius:20px!important;overflow:hidden;box-shadow:none!important;margin:0 auto;width:100%;font-family:inherit;align-items:stretch}
#jojo-banner-party-bedynka .jpb-text{padding:clamp(16px,1.8vw,24px);display:flex;flex-direction:column;justify-content:center;min-width:0}
#jojo-banner-party-bedynka .jpb-eb{font-size:12px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#f4d28a;background:none;padding:0;align-self:flex-start}
body.in-index #jojo-banner-party-bedynka .jpb-hl{font-size:clamp(26px,2.8vw,39px)!important;line-height:1.04;font-weight:800;letter-spacing:-.045em!important;margin:8px 0;color:#fff}
#jojo-banner-party-bedynka .jpb-hl em{font-style:normal;color:#f4d28a!important;box-shadow:none!important}
#jojo-banner-party-bedynka .jpb-sub{font-size:15px;line-height:1.6;color:#f5e8ef;margin:0 0 12px;max-width:52ch}
#jojo-banner-party-bedynka .jpb-cta{display:flex;flex-wrap:wrap;gap:12px}
body.in-index #jojo-banner-party-bedynka .jpb-btn{display:inline-flex;justify-content:center;align-items:center;padding:10px 18px;background:#f4d28a!important;color:#4c1536!important;border-radius:8px!important;font-weight:800;text-decoration:none!important;min-height:42px;box-sizing:border-box}
#jojo-banner-party-bedynka .jpb-btn:hover{filter:brightness(.95)}
body.in-index #jojo-banner-party-bedynka .jpb-btn.jpb-ok{background:#e5efdf!important;color:#23482b!important;pointer-events:none}
#jojo-banner-party-bedynka .jpb-btn::after{display:none!important}
#jojo-banner-party-bedynka .jpb-photo{display:flex;flex-direction:column;justify-content:flex-end;position:relative;background:#fff9f2;min-width:0;min-height:200px;text-decoration:none!important;overflow:hidden;padding:0}
#jojo-banner-party-bedynka .jpb-photo img{display:block;position:absolute;inset:0;width:100%!important;height:100%!important;max-width:none!important;max-height:none!important;object-fit:cover!important;object-position:center;transform:none!important;margin:0!important}
#jojo-banner-party-bedynka .jpb-photo::before{display:none!important}
#jojo-banner-party-bedynka .jpb-badge{position:relative;z-index:1;display:flex;align-items:baseline;justify-content:space-between;gap:8px;flex-wrap:wrap;background:#fff9f2;color:#4c1536;padding:8px 16px;border-top:1px solid #e8ded6;line-height:1.2}
#jojo-banner-party-bedynka .jpb-badge b{font-size:22px;font-weight:800}
#jojo-banner-party-bedynka .jpb-badge span{font-size:13px;color:#68565f}
#jojo-banner-party-bedynka .jpb-alt{display:flex;align-items:center;gap:12px;margin-top:12px;padding-top:10px;border-top:1px solid #ffffff35;color:#fff!important;text-decoration:none!important;min-width:0}
#jojo-banner-party-bedynka .jpb-alt img{width:48px;height:44px;object-fit:contain;background:#fff9f2;border-radius:6px;flex-shrink:0}
#jojo-banner-party-bedynka .jpb-alt-t{flex:1;min-width:0;line-height:1.35}
#jojo-banner-party-bedynka .jpb-alt-t b{display:block;font-size:14px;color:#fff}
#jojo-banner-party-bedynka .jpb-alt-d{display:block;font-size:12px;color:#f5e8ef;margin-top:3px}
#jojo-banner-party-bedynka .jpb-alt-p{color:#f4d28a;font-size:15px;font-weight:700;white-space:nowrap}
/* V9: skutecny odkaz v textu; CTA a PREMIUM zustavaji nezavisle. */
body.in-index #jojo-banner-party-bedynka .jpb{position:relative;cursor:pointer}
body.in-index #jojo-banner-party-bedynka .jpb-text{position:relative;cursor:pointer}
body.in-index #jojo-banner-party-bedynka .jpb-copy-link{display:block!important;position:static!important;color:inherit!important;text-decoration:none!important;cursor:pointer;background:transparent!important;box-shadow:none!important}
body.in-index #jojo-banner-party-bedynka .jpb-copy-link::before{display:none!important}
body.in-index #jojo-banner-party-bedynka .jpb-copy-link::after{content:''!important;display:block!important;position:absolute!important;inset:0!important;width:auto!important;height:auto!important;z-index:1!important;transform:none!important;background:transparent!important;cursor:pointer}
body.in-index #jojo-banner-party-bedynka .jpb-btn,body.in-index #jojo-banner-party-bedynka .jpb-alt{position:relative;z-index:2;cursor:pointer}
body.in-index #jojo-banner-party-bedynka .jpb-btn.jpb-ok{pointer-events:auto!important;cursor:wait}
#jojo-banner-party-bedynka a:focus-visible{outline:3px solid #f4d28a;outline-offset:-3px}
@media(max-width:767px){body.in-index #jojo-banner-party-bedynka .jpb{grid-template-columns:1fr;max-width:none!important;border-radius:14px!important}#jojo-banner-party-bedynka .jpb-photo{order:-1;min-height:200px;aspect-ratio:16/9}#jojo-banner-party-bedynka .jpb-text{padding:16px}#jojo-banner-party-bedynka .jpb-hl{margin:8px 0}#jojo-banner-party-bedynka .jpb-btn{width:100%}#jojo-banner-party-bedynka .jpb-alt{flex-wrap:wrap}#jojo-banner-party-bedynka .jpb-badge{padding:12px 20px}#jojo-banner-party-bedynka{margin:22px 0}}
`;
        document.head.appendChild(style);
    }

    // ─── HTML jednoho banneru ─────────────────────────────────────────────────

    function renderBanner(b) {
        var chips = (b.chips || []).map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('');
        var mw = parseInt(b.maxWidth, 10);
        var style = mw > 0 ? ' style="max-width:' + mw + 'px"' : ' style="max-width:none"';
        // maxWidth: 'hero' se dopočítá po vložení (syncWidth)

        var alt = '';
        if (b.alt) {
            alt = [
                '<a class="jpb-alt" href="' + esc(b.alt.href) + '">',
                '  <img src="' + esc(b.alt.img) + '" alt="" loading="lazy" decoding="async" width="44" height="44">',
                '  <span class="jpb-alt-t"><b>' + esc(b.alt.label) + '</b><span class="jpb-alt-d">' + esc(b.alt.text) + '</span></span>',
                '  <span class="jpb-alt-p">' + esc(b.alt.price) + '</span>',
                '</a>',
            ].join('');
        }

        return [
            '<div class="jpb jpb-pre' + (b.flip ? ' jpb-flip' : '') + '"' + style + '>',
            '  <div class="jpb-text">',
            '    <a class="jpb-copy-link" href="' + esc(b.cta.href) + '" aria-label="' + esc(b.eyebrow + ' – detail produktu') + '">',
            '    <span class="jpb-eb">' + esc(b.eyebrow) + '</span>',
            '    <div class="jpb-hl">' + b.title + '</div>',
            '    <div class="jpb-sub">' + esc(b.text) + '</div>',
            chips ? '    <ul class="jpb-chips">' + chips + '</ul>' : '',
            '    </a>',
            '    <div class="jpb-cta">',
            '      <a class="jpb-btn" href="' + esc(b.cta.href) + '"' + (b.cta.cart ? ' data-cart="1"' : '') + '>' + esc(b.cta.text) + ' →</a>',
            b.rating ? '      <div class="jpb-rate"><span class="jpb-stars">★★★★★</span>' + esc(b.rating) + '</div>' : '',
            '    </div>',
            alt,
            '  </div>',
            '  <a class="jpb-photo" href="' + esc(b.cta.href) + '" aria-label="' + esc(b.cta.text) + '">',
            '    <img src="' + esc(b.img) + '" alt="' + esc(b.imgAlt || '') + '" loading="lazy" decoding="async" width="1024" height="768">',
            b.price ? '    <span class="jpb-badge"><b>' + esc(b.price) + '</b><span>' + esc(b.weight || '') + '</span></span>' : '',
            '  </a>',
            '</div>',
        ].join('');
    }

    // ─── Kam vložit ───────────────────────────────────────────────────────────
    // Mezi skupiny produktů na homepage (nadpisy .homepage-group-title).
    // Záloha: pod mřížku kategorií (.hp-categories).

    // Celá skupina produktů (nadpis + produkty): nejvyšší předek, který obsahuje
    // právě tento jeden nadpis. Vkládáme PŘED něj, ne dovnitř skupiny.
    function groupUnit(title) {
        var u = title;
        while (u.parentElement && u.parentElement !== document.body &&
               u.parentElement.querySelectorAll('.homepage-group-title').length === 1) {
            u = u.parentElement;
        }
        return u;
    }

    function findAnchor(slot) {
        if (slot === 0) {
            var featured = document.getElementById('jojo-karty');
            if (featured) return {el: featured, pos: 'afterend'};
            var nav = document.getElementById('jojo-cat-nav');
            if (nav) return {el: nav, pos: 'afterend'};
        }
        var titles = document.querySelectorAll('.homepage-group-title');
        if (titles.length >= 2) {
            var idx = (slot === 'middle')
                ? Math.floor(titles.length / 2)
                : Math.max(0, Math.min(slot, titles.length - 1));
            return { el: groupUnit(titles[idx]), pos: 'beforebegin' };
        }
        var cats = document.querySelector('.hp-categories');
        if (cats) return { el: cats, pos: 'afterend' };
        return null;
    }

    // maxWidth: 'hero' → banner je stejně široký jako karta hero nahoře (na telefonu CSS
    // šířku ruší). Přepočítá se při změně velikosti okna.
    function syncWidth(wrap, b) {
        if (b.maxWidth !== 'hero') return;
        var card = wrap.querySelector('.jpb');
        function apply() {
            var ref = document.querySelector('#jojo-hero .jojo-hero');
            var w = ref ? Math.round(ref.getBoundingClientRect().width) : 0;
            card.style.maxWidth = w > 0 ? w + 'px' : 'none';
        }
        apply();
        window.addEventListener('load', apply);
        var t;
        window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(apply, 150); });
    }

    // Najde ORIGINÁLNÍ tlačítko „Do košíku" ze šablony (karta produktu zůstává na stránce,
    // i když je skrytá). Klik na naše tlačítko stiskne to původní – košík řeší Shoptet.
    function pathOf(h) {
        try { return new URL(h, location.href).pathname.replace(/\/+$/, ''); } catch (e) { return String(h || ''); }
    }

    function originalAddButton(href) {
        var want = pathOf(href);
        var cards = document.querySelectorAll('.product, [data-micro="product"], [data-testid="productCard"]');
        for (var i = 0; i < cards.length; i++) {
            var c = cards[i];
            if (c.closest('.jpb-wrap, .jdk-wrap')) continue;
            var links = c.querySelectorAll('a[href]'), match = false;
            for (var j = 0; j < links.length; j++) {
                if (pathOf(links[j].getAttribute('href')) === want) { match = true; break; }
            }
            if (!match) continue;
            var btn = c.querySelector('.add-to-cart-button, form.pr-action button[type="submit"], button.btn-cart');
            if (btn) return btn;
        }
        return null;
    }

    function wireCart(wrap) {
        wrap.addEventListener('click', function (e) {
            var btn = e.target.closest ? e.target.closest('.jpb-btn[data-cart]') : null;
            if (!btn) return;
            if (btn.classList.contains('jpb-ok')) { e.preventDefault(); return; }
            var orig = originalAddButton(btn.getAttribute('href'));
            if (!orig) return;                  // původní tlačítko nenalezeno → projde odkaz na detail
            e.preventDefault();
            var label = btn.textContent;
            btn.classList.add('jpb-ok');
            btn.textContent = 'Přidávám do košíku…';
            orig.click();
            setTimeout(function () {
                btn.classList.remove('jpb-ok');
                btn.textContent = label;
            }, 1800);
        });
    }

    // Fallback pro volnou plochu, pokud sablona prekryje natazeny odkaz.
    // Nevytvarime synteticke kliky ani vlastni GA4 udalosti.
    function wireBannerSurface(wrap, b) {
        var card = wrap.querySelector('.jpb');
        if (!card || card.dataset.jojoSurfaceV9 === '1') return;
        card.dataset.jojoSurfaceV9 = '1';
        card.addEventListener('click', function (e) {
            var target = e.target;
            if (!target || !target.closest || e.defaultPrevented || e.button !== 0) return;
            if (target.closest('a,button,input,select,textarea,label,[role="button"],[contenteditable="true"]')) return;
            var selection = window.getSelection && window.getSelection();
            if (selection && !selection.isCollapsed && card.contains(selection.anchorNode)) return;
            if (e.ctrlKey || e.metaKey || e.shiftKey) {
                window.open(b.cta.href, '_blank', 'noopener');
            } else {
                window.location.assign(b.cta.href);
            }
        });
        console.info('[JOJO PARTY V9] Klikaci plocha aktivni:', b.id);
    }

    function reveal(el) {
        var card = el.querySelector('.jpb');
        if (!card) return;
        function show() { card.classList.remove('jpb-pre'); card.classList.add('jpb-in'); }
        if (typeof window.IntersectionObserver === 'function') {
            var io = new IntersectionObserver(function (entries) {
                if (entries[0].isIntersecting) { show(); io.disconnect(); }
            }, { threshold: 0.12 });
            io.observe(card);
        } else {
            show();
        }
    }

    // Vloží všechny bannery, které ještě nejsou na stránce. Vrací true, když je vše hotovo.
    function placeAll() {
        var done = true;
        BANNERS.forEach(function (b) {
            var domId = 'jojo-banner-' + b.id;
            if (document.getElementById(domId)) {
                if (!document.getElementById(domId).querySelector('.jpb-copy-link')) console.warn('[JOJO PARTY V9] Banner uz existuje ve starsi verzi. Odstrante stary script.');
                return;
            }

            var a = findAnchor(b.slot);
            if (!a) { done = false; return; }

            var wrap = document.createElement('div');
            wrap.id = domId;
            wrap.className = 'jpb-wrap';

            // Pokud místo vložení není uvnitř .container, přidej vlastní
            var inner = renderBanner(b);
            wrap.innerHTML = a.el.closest('.container') ? inner : '<div class="container">' + inner + '</div>';

            a.el.insertAdjacentElement(a.pos, wrap);
            syncWidth(wrap, b);
            wireCart(wrap);
            wireBannerSurface(wrap, b);
            reveal(wrap);
        });
        return done;
    }

    function init() {
        injectStyles();
        if (placeAll()) return;

        // Obsah homepage se může dorenderovat později — chvíli počkat
        var obs = new MutationObserver(function () {
            if (placeAll()) obs.disconnect();
        });
        obs.observe(document.body, { childList: true, subtree: true });
        setTimeout(function () { obs.disconnect(); }, 6000);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
