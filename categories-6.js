(function () {
    'use strict';

    if (!document.body.classList.contains('in-index')) return;

    function init() {
        if (document.getElementById('jojo-cat-nav')) return;

        var CDN = 'https://cdn.myshoptet.com/usr/eshop.jojocatering.cz/user/categories/thumb/';
        var cats = [
            { label: 'Párty bedýnky', sub: 'mísy, saláty…',  href: '/party-bedynky-misy-salaty/', img: 'https://cdn.myshoptet.com/usr/eshop.jojocatering.cz/user/shop/orig/50_partybedynka.png?6931a172' },
            { label: 'Chlebíčky',     sub: 'a pomazánky',     href: '/chlebicky-a-pomazanky/',    img: 'https://cdn.myshoptet.com/usr/eshop.jojocatering.cz/user/shop/orig/86_kanapky-s-trenou-nivou.jpg?64da297d' },
            { label: 'Sladké dobroty',sub: '',                 href: '/sladke-dobroty/',           img: 'https://cdn.myshoptet.com/usr/eshop.jojocatering.cz/user/shop/orig/326_panna-cotta-1364x1024.jpg?68ff3761' },
            { label: 'Teplé pokrmy',  sub: '',                 href: '/teple-pokrmy/',             img: 'https://cdn.myshoptet.com/usr/eshop.jojocatering.cz/user/shop/orig/289-2_miniburger-4-e-shop.jpg?6501a558' },
            { label: 'Nápoje',        sub: '',                 href: '/napoje/',                   img: 'https://cdn.myshoptet.com/usr/eshop.jojocatering.cz/user/shop/orig/252_bohemia-sekt-e-shop.jpg?64da297d' },
        ];

        var style = document.createElement('style');
        style.id = 'jojo-cat-style';
        style.textContent = `
#jojo-cat-nav{margin:14px 0 16px;color:#4C1536;min-width:0}
#jojo-cat-nav .jojo-cat-head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:0 0 14px}
#jojo-cat-nav .jojo-cat-title{font-size:clamp(20px,2.4vw,27px);font-weight:750;line-height:1.2;color:#4C1536}
#jojo-cat-nav .jojo-cat-all{color:#4C1536;font-size:13px;font-weight:600;text-decoration:none}
#jojo-cat-nav .jojo-cats{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:14px;align-items:stretch}
#jojo-cat-nav .jojo-ccard{display:flex;flex-direction:column;align-items:stretch;text-align:left;min-width:0;padding:0 0 12px;color:#4C1536;text-decoration:none!important;background:#F7F1F4;border:0;border-radius:10px;overflow:hidden;box-shadow:none}
#jojo-cat-nav .jojo-cimg{display:block;width:100%;aspect-ratio: 2.2;overflow:hidden;background:#F7F1F4;border:0;border-radius:0}
#jojo-cat-nav .jojo-cimg img{display:block;width:100%;height:100%;object-fit:cover;object-position:center;margin:0;border:0;border-radius:0;max-width:none}
#jojo-cat-nav .jojo-cname{font-size:15px;font-weight:700;line-height:1.25;margin:10px 12px 0;color:#4C1536;overflow-wrap:anywhere}
#jojo-cat-nav .jojo-csub{font-size:12px;line-height:1.3;color:#66535d;margin:3px 12px 0}
#jojo-cat-nav .jojo-ccard:hover{background:#efe2e9}
#jojo-cat-nav .jojo-ccard:focus-visible{outline:2px solid #4C1536;outline-offset:-3px}
#jojo-cat-nav .jojo-cat-hint{display:none}
@media(max-width:767px){#jojo-cat-nav .jojo-cats{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;overscroll-behavior-x:contain;padding-bottom:8px;scrollbar-width:thin;scrollbar-color:#bba2b0 transparent}#jojo-cat-nav .jojo-ccard{flex:0 0 42%;scroll-snap-align:start}#jojo-cat-nav .jojo-cimg{aspect-ratio:1.7}#jojo-cat-nav .jojo-cname{font-size:13px;margin:8px 9px 0}#jojo-cat-nav .jojo-csub{font-size:11px;margin-left:9px}#jojo-cat-nav .jojo-cat-head{margin-bottom:10px}#jojo-cat-nav .jojo-cat-hint{display:block;color:#66535d;font-size:11px;margin-top:3px;text-align:right}}

`;
        document.head.appendChild(style);

        var cards = cats.map(function(c){
            return '<a class="jojo-ccard" href="'+c.href+'"><span class="jojo-cimg"><img src="'+c.img+'" alt="" width="480" height="300" decoding="async"></span><span class="jojo-cname">'+c.label+'</span>'+(c.sub?'<span class="jojo-csub">'+c.sub+'</span>':'')+'</a>';
        }).join('');

        var wrap = document.createElement('div');
        wrap.id = 'jojo-cat-nav';
        wrap.className = 'jojo-cat-wrap';
        wrap.innerHTML =
            '<div class="container">' +
            '  <div class="jojo-cat-head">' +
            '    <span class="jojo-cat-title">Objednejte snadno</span>' +
            '    <a class="jojo-cat-all" href="/nabidka/">Celá nabídka →</a>' +
            '  </div>' +
            '  <div class="jojo-cats">' + cards + '</div>' +
            '  <div class="jojo-cat-hint">Posuňte pro další kategorie →</div>' +
            '</div>';

        wrap.querySelectorAll('img').forEach(function(img){ img.addEventListener('error',function(){img.style.visibility='hidden';}); });

        // Za .before-carousel (carousel + benefits); fallback: před první skupinu produktů
        var hero = document.getElementById('jojo-hero');
        if (hero) {
            hero.insertAdjacentElement('afterend', wrap);
            return;
        }
        var beforeCarousel = document.querySelector('.before-carousel');
        if (beforeCarousel) {
            beforeCarousel.insertAdjacentElement('afterend', wrap);
        } else {
            var firstGroup = document.querySelector('.homepage-group-title');
            if (!firstGroup) return;
            var container = firstGroup.closest('.content-wrapper') || firstGroup.parentElement;
            if (!container) return;
            container.insertAdjacentElement('beforebegin', wrap);
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
