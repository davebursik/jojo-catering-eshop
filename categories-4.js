(function () {
    'use strict';

    if (!document.body.classList.contains('in-index')) return;

    function init() {
        if (document.getElementById('jojo-cat-nav')) return;

        var CDN = 'https://cdn.myshoptet.com/usr/eshop.jojocatering.cz/user/categories/thumb/';
        var cats = [
            { label: 'Párty bedýnky', sub: 'mísy, saláty…',  href: '/party-bedynky-misy-salaty/', img: CDN + 'partybedynka-rgb.jpg' },
            { label: 'Chlebíčky',     sub: 'a pomazánky',     href: '/chlebicky-a-pomazanky/',    img: CDN + 'kanapky_s_nivou_a_o__echy.jpg' },
            { label: 'Sladké dobroty',sub: '',                 href: '/sladke-dobroty/',           img: CDN + 'strouhan___kol_____-_d__lek_rgb1.jpg' },
            { label: 'Teplé pokrmy',  sub: '',                 href: '/teple-pokrmy/',             img: CDN + 'miniburger-4.jpg' },
            { label: 'Nápoje',        sub: '',                 href: '/napoje/',                   img: CDN + '252.jpg' },
        ];

        var style = document.createElement('style');
        style.id = 'jojo-cat-style';
        style.textContent = `
#jojo-cat-nav{margin:12px 0 24px;color:#4C1536}
#jojo-cat-nav .jojo-cat-head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:0 0 18px}
#jojo-cat-nav .jojo-cat-title{font-size:clamp(20px,2.4vw,27px);font-weight:750;line-height:1.2;color:#4C1536}
#jojo-cat-nav .jojo-cat-all{color:#4C1536;font-size:13px;font-weight:600;text-decoration:underline;text-underline-offset:4px}
#jojo-cat-nav .jojo-cats{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:12px;align-items:start}
#jojo-cat-nav .jojo-ccard{display:flex;flex-direction:column;align-items:center;text-align:center;min-width:0;padding:4px 2px 10px;color:#4C1536;text-decoration:none!important;background:transparent;border:0;box-shadow:none}
#jojo-cat-nav .jojo-cimg{display:block;width:min(100%,150px);aspect-ratio:1;border-radius:50%;overflow:hidden;background:#F7F1F4;border:3px solid #fff;outline:1px solid #e8dce2;box-sizing:border-box;transition:outline-color .18s ease}
#jojo-cat-nav .jojo-cimg img{display:block;width:100%;height:100%;object-fit:cover;object-position:center;margin:0;border:0;border-radius:0}
#jojo-cat-nav .jojo-cname{font-size:15px;font-weight:700;line-height:1.25;margin-top:12px;color:#4C1536;overflow-wrap:anywhere}
#jojo-cat-nav .jojo-csub{font-size:12px;line-height:1.3;color:#66535d;margin-top:3px}
#jojo-cat-nav .jojo-ccard:hover .jojo-cimg,#jojo-cat-nav .jojo-ccard:focus-visible .jojo-cimg{outline:2px solid #4C1536}
#jojo-cat-nav .jojo-ccard:focus-visible{outline:2px solid #4C1536;outline-offset:3px;border-radius:8px}
#jojo-cat-nav .jojo-ccard:hover .jojo-cname{text-decoration:underline;text-underline-offset:3px}
@media(max-width:767px){#jojo-cat-nav .jojo-cats{grid-template-columns:repeat(3,minmax(0,1fr));gap:14px 8px}#jojo-cat-nav .jojo-cimg{width:min(100%,112px)}#jojo-cat-nav .jojo-cname{font-size:13px;margin-top:8px}#jojo-cat-nav .jojo-csub{font-size:11px}#jojo-cat-nav .jojo-cat-head{margin-bottom:14px}}
@media(prefers-reduced-motion:reduce){#jojo-cat-nav .jojo-cimg{transition:none}}
`;
        document.head.appendChild(style);

        var cards = cats.map(function(c){
            return '<a class="jojo-ccard" href="'+c.href+'"><span class="jojo-cimg"><img src="'+c.img+'" alt="" width="150" height="150" decoding="async"></span><span class="jojo-cname">'+c.label+'</span>'+(c.sub?'<span class="jojo-csub">'+c.sub+'</span>':'')+'</a>';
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
            '</div>';

        wrap.querySelectorAll('img').forEach(function(img){ img.addEventListener('error',function(){img.style.visibility='hidden';}); });

        // Za .before-carousel (carousel + benefits); fallback: před první skupinu produktů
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
