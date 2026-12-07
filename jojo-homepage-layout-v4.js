/* JOJO Homepage 2.0 — layout only; existing product cards and cart retained. */
(function () {
  'use strict';
  function start() {
    if (!document.body.classList.contains('in-index') || window.__jojoLayoutV4) return;
    window.__jojoLayoutV4 = true;
    var style = document.createElement('style');
    style.id = 'jojo-layout-v4-style';
    style.textContent = `
#jojo-hero .jojo-sets-cta{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:11px 16px;border:1px solid #d5bdca;border-radius:9px;color:#4c1536!important;background:#fff3df;font-weight:700;text-decoration:none!important;box-sizing:border-box}
#jojo-hero .jojo-sets-cta:hover{background:#f3dfc5}
#jojo-hero .jojo-sets-cta:focus-visible,#jojo-sety-promo-v5 a:focus-visible{outline:2px solid #4c1536;outline-offset:3px}
#jojo-sety-promo-v5{box-sizing:border-box;width:100%;max-width:100%;min-width:0;grid-column:1/-1;clear:both;margin:28px auto}
#jojo-sety-promo-v5 a{display:flex;align-items:center;justify-content:space-between;gap:20px;padding:clamp(20px,3vw,34px);background:#4c1536;color:white!important;border-radius:16px;text-decoration:none!important}
#jojo-sety-promo-v5 .jls-copy{display:grid;gap:7px;min-width:0}
#jojo-sety-promo-v5 strong{font-size:clamp(22px,2.4vw,32px);line-height:1.2;color:white}
#jojo-sety-promo-v5 .jls-label{font-size:12px;letter-spacing:.08em;color:#f2d9e7}
#jojo-sety-promo-v5 .jls-button{background:#fff3df;color:#4c1536;border-radius:8px;padding:13px 18px;font-weight:700;text-align:center;flex:none}
body.in-index .jojo-layout-column{display:block!important;box-sizing:border-box!important;width:100%!important;max-width:var(--jojo-layout-column-width,100%)!important;min-width:0!important;grid-column:1/-1!important;flex:0 0 auto!important;float:none!important;clear:both!important;margin-left:auto!important;margin-right:auto!important;left:auto!important;right:auto!important}
body.in-index .jojo-layout-column > .container{box-sizing:border-box!important;width:100%!important;max-width:100%!important;padding-left:0!important;padding-right:0!important;margin-left:auto!important;margin-right:auto!important}
body.in-index #jojo-hero.jojo-layout-column{width:100%!important;max-width:var(--jojo-layout-column-width,100%)!important;margin-left:auto!important;margin-right:auto!important}

@media(max-width:767px){#jojo-hero .jojo-sets-cta{width:100%}#jojo-sety-promo-v5 a{flex-direction:column;align-items:stretch;gap:14px}#jojo-sety-promo-v5{margin:20px auto}}

/* Compact promotional sections; keep existing links and photos. */
body.in-index #jojo-hero.jojo-layout-column{margin-top:0!important;padding-top:0!important}
body.in-index .jojo-layout-column{scroll-margin-top:80px}
body.in-index #jojo-banner-party-bedynka.jojo-layout-column,
body.in-index #jojo-catering-na-miru.jojo-layout-column{margin-top:24px!important;margin-bottom:24px!important;padding-top:0!important;padding-bottom:0!important}
#jojo-banner-party-bedynka .jojo-compact-copy{padding:18px 26px!important;gap:8px!important;min-height:0!important}
#jojo-banner-party-bedynka .jojo-compact-copy h2{font-size:clamp(23px,2.2vw,34px)!important;line-height:1.12!important;margin:4px 0!important}
#jojo-banner-party-bedynka .jojo-compact-copy p{margin:4px 0!important;line-height:1.35!important}
#jojo-banner-party-bedynka .jojo-compact-media{min-height:0!important;height:auto!important;position:relative!important}
#jojo-banner-party-bedynka .jojo-compact-media img{width:100%!important;height:100%!important;max-height:230px!important;object-fit:cover!important;display:block!important}
#jojo-banner-party-bedynka .jojo-compact-premium{display:none!important}
#jojo-banner-party-bedynka .jojo-compact-grid{min-height:0!important;grid-template-columns:55% 45%!important;align-items:stretch!important;gap:0!important}
#jojo-sety-promo-v5 a{padding:22px 26px!important;min-height:150px;box-sizing:border-box}
@media(max-width:767px){
#jojo-banner-party-bedynka .jojo-compact-grid{display:grid!important;grid-template-columns:58% 42%!important}
#jojo-banner-party-bedynka .jojo-compact-copy{padding:12px!important;gap:6px!important}
#jojo-banner-party-bedynka .jojo-compact-copy h2{font-size:21px!important}
#jojo-banner-party-bedynka .jojo-compact-copy p{display:none!important}
#jojo-banner-party-bedynka .jojo-compact-copy a{max-width:100%!important;white-space:normal!important;font-size:12px!important;padding:9px!important}
#jojo-banner-party-bedynka .jojo-compact-media img{max-height:180px!important;min-height:140px!important}
#jojo-sety-promo-v5 a{padding:16px!important;min-height:0;gap:8px!important}
#jojo-sety-promo-v5 .jls-copy>span:last-child{display:none}
#jojo-sety-promo-v5 strong{font-size:22px!important}
}

/* V4: scoped layout, independent of the original banner's inner grid. */
body.in-index #jojo-banner-party-bedynka.jojo-party-ready > :not(.jojo-party-v4){display:none!important}
body.in-index #jojo-banner-party-bedynka.jojo-party-ready{height:auto!important;min-height:0!important;padding:0!important;overflow:visible!important}
#jojo-banner-party-bedynka .jojo-party-v4{display:grid!important;grid-template-columns:55% 45%;width:100%;min-width:0;min-height:0;box-sizing:border-box;background:#4c1536;border-radius:16px;overflow:hidden;color:#fff;isolation:isolate}
#jojo-banner-party-bedynka .jpv4-copy{padding:24px 28px;display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:8px;min-width:0;box-sizing:border-box}
#jojo-banner-party-bedynka .jpv4-label{font-size:11px;letter-spacing:.1em;font-weight:800;color:#f1d18b}
#jojo-banner-party-bedynka .jpv4-title{font-size:clamp(23px,2.4vw,36px);line-height:1.13;color:white;font-weight:800;margin:0!important}
#jojo-banner-party-bedynka .jpv4-title span{color:#f1d18b}
#jojo-banner-party-bedynka .jpv4-desc{font-size:14px;line-height:1.4;margin:0!important;color:#fff}
#jojo-banner-party-bedynka .jpv4-action{display:inline-flex!important;align-items:center;min-height:44px;background:#f1d18b!important;color:#4c1536!important;border:0!important;border-radius:8px!important;padding:10px 15px!important;font-weight:800;text-decoration:none!important;line-height:1.2;box-sizing:border-box;margin:4px 0 0!important;white-space:normal!important}
#jojo-banner-party-bedynka .jpv4-media{position:relative;min-width:0;min-height:220px;overflow:hidden}
#jojo-banner-party-bedynka .jpv4-media img{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;max-width:none!important;max-height:none!important;object-fit:cover!important;object-position:center!important;display:block!important;transform:none!important}
#jojo-banner-party-bedynka .jpv4-price{position:absolute;bottom:10px;right:10px;background:#fff3df;color:#4c1536;border-radius:7px;padding:7px 10px;font-weight:800;font-size:15px;line-height:1.2}
@media(max-width:767px){
#jojo-banner-party-bedynka .jojo-party-v4{grid-template-columns:57% 43%;border-radius:12px}
#jojo-banner-party-bedynka .jpv4-copy{padding:13px 10px 13px 13px;gap:7px}
#jojo-banner-party-bedynka .jpv4-title{font-size:clamp(17px,5vw,23px)}
#jojo-banner-party-bedynka .jpv4-desc{display:none}
#jojo-banner-party-bedynka .jpv4-action{font-size:12px;min-height:44px;padding:8px 10px!important;max-width:100%}
#jojo-banner-party-bedynka .jpv4-media{min-height:160px}
#jojo-banner-party-bedynka .jpv4-price{font-size:12px;bottom:6px;right:6px;padding:5px 7px}
}

`;
    document.head.appendChild(style);
    var byId = function(id){return document.getElementById(id);};
    var norm = function(s){return String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/\s+/g,' ').trim();};
    function group(prefix){
      var strips = Array.from(document.querySelectorAll('.jdk-wrap[id^="jojo-kat-"]'));
      return strips.find(function(el){var title=el.querySelector('.jdk-title');return title && norm(title.textContent).indexOf(prefix)===0;}) || null;
    }
    function after(anchor,node){if(anchor && node && anchor!==node && !node.contains(anchor) && anchor.nextElementSibling!==node)anchor.insertAdjacentElement('afterend',node);}
    function before(anchor,node){if(anchor && node && anchor!==node && !node.contains(anchor) && anchor.previousElementSibling!==node)anchor.insertAdjacentElement('beforebegin',node);}
    function setsBanner(){
      var el=byId('jojo-sety-promo-v5');
      if(el)return el;
      el=document.createElement('section');el.id='jojo-sety-promo-v5';el.setAttribute('aria-label','Cateringové sety');
      el.innerHTML='<a href="/cateringove-sety/"><span class="jls-copy"><span class="jls-label">HOTOVÁ MENU PRO VAŠE HOSTY</span><strong>Cateringové sety pro každou příležitost.</strong><span>Vyberte si menu a počet osob. O občerstvení je postaráno.</span></span><span class="jls-button">Vybrat cateringový set →</span></a>';
      return el;
    }
    var aligned = [];
    var resizeObserver = null, observedParent = null;
    function alignSections(nodes){
      aligned = nodes.filter(Boolean);
      var reference = group('chlebicky a pomazanky') || group('sladke dobroty');
      var content = reference && reference.parentElement;
      if (!content) return;
      // Put the early sections in the same column as the category strips.
      var first = group('party bedynky') || reference;
      if (first && first.parentElement === content) {
        [nodes[0],nodes[1],nodes[2],nodes[3]].filter(Boolean).forEach(function(el){
          if(el.parentElement !== content && !el.contains(content)) content.insertBefore(el,first);
        });
        after(nodes[0],nodes[1]);
        after(nodes[1],nodes[2]);
        after(nodes[2],nodes[3]);
        after(nodes[3],first);
      }
      aligned.forEach(function(el){
        if(el.parentElement === content) el.classList.add('jojo-layout-column');
      });
      if(window.ResizeObserver && observedParent !== content){
        if(resizeObserver)resizeObserver.disconnect();
        observedParent=content;
        resizeObserver=new ResizeObserver(function(){measureColumn();});
        resizeObserver.observe(content);
      }
      measureColumn();
    }
    function measureColumn(){
      var ref=group('chlebicky a pomazanky') || group('sladke dobroty');
      if(!ref || !ref.parentElement)return;
      var parent=ref.parentElement, cs=getComputedStyle(parent);
      var width=parent.clientWidth-parseFloat(cs.paddingLeft||0)-parseFloat(cs.paddingRight||0);
      if(width>0)parent.style.setProperty('--jojo-layout-column-width',Math.floor(width)+'px');
    }
    window.addEventListener('resize',measureColumn,{passive:true});
    function compactParty(party){
      if(!party || party.querySelector('.jojo-party-v4'))return;
      var links=Array.from(party.querySelectorAll('a[href]'));
      var cta=links.find(function(a){var t=norm(a.textContent);return t.includes('objednat') && t.includes('bedynku');});
      var imgs=Array.from(party.querySelectorAll('img')).filter(function(img){return img.currentSrc || img.getAttribute('src') || img.getAttribute('data-src');});
      imgs.sort(function(a,b){function area(i){var r=i.getBoundingClientRect();return Math.max(r.width*r.height,(i.naturalWidth||0)*(i.naturalHeight||0)*0.01);}return area(b)-area(a);});
      var photo=imgs[0];
      if(!cta || !photo)return; // No replacement until the original link and photo are found.
      var price=null;
      var photoBranch=photo.parentElement;
      while(photoBranch && photoBranch!==party){
        var matches=Array.from(photoBranch.querySelectorAll('span,strong,b,div')).filter(function(el){return !el.children.length && /^\s*\d[\d\s\u00a0\u202f]*Kč\s*$/.test(el.textContent);});
        if(matches.length===1){price=matches[0].textContent.trim();break;}
        if(matches.length>1)break;
        photoBranch=photoBranch.parentElement;
      }
      var panel=document.createElement('div');panel.className='jojo-party-v4';
      panel.innerHTML='<div class="jpv4-copy"><span class="jpv4-label">PÁRTY BEDÝNKA</span><h2 class="jpv4-title">Otevřete. Podávejte. <span>Bavte se.</span></h2><p class="jpv4-desc">Pohoštění bez starostí. Stačí otevřít a podávat.</p></div><div class="jpv4-media"></div>';
      var action=cta.cloneNode(true);action.removeAttribute('id');action.classList.add('jpv4-action');action.textContent='Objednat párty bedýnku →';
      panel.querySelector('.jpv4-copy').appendChild(action);
      var image=document.createElement('img');image.alt=photo.alt||'Párty bedýnka';image.src=photo.getAttribute('data-src')||photo.currentSrc||photo.getAttribute('src');image.decoding='async';image.loading='lazy';
      var media=panel.querySelector('.jpv4-media');media.appendChild(image);
      if(price){var badge=document.createElement('span');badge.className='jpv4-price';badge.textContent=price;media.appendChild(badge);}
      party.appendChild(panel);party.classList.add('jojo-party-ready');
    }
    var gapFrame=0;
    function tightenHero(hero){
      if(!hero || window.scrollY>3)return; // Never measure against a sticky nav while scrolling.
      var nav=byId('jojo-nav7') || document.querySelector('#header');
      if(!nav)return;
      var surface=hero.querySelector('.jojo-hero')||hero;
      var nr=nav.getBoundingClientRect(), hr=surface.getBoundingClientRect();
      if(nr.height<10 || hr.height<10)return;
      var target=window.innerWidth<768?12:24;
      var gap=hr.top-nr.bottom;
      if(Math.abs(gap-target)<2)return;
      // Compensate actual spacing, even when it originates in an ancestor or spacer.
      // Inline important is needed to override the existing HEAD margin shorthand.
      var current=parseFloat(getComputedStyle(hero).marginTop)||0;
      var next=Math.max(-240,Math.min(40,current+target-gap));
      if(Math.abs(next-current)>1)hero.style.setProperty('margin-top',next+'px','important');
    }
    function queueGap(){cancelAnimationFrame(gapFrame);gapFrame=requestAnimationFrame(function(){tightenHero(byId('jojo-hero'));});}
    window.addEventListener('resize',queueGap,{passive:true});
    window.addEventListener('scroll',function(){if(window.scrollY<=3)queueGap();},{passive:true});
    window.addEventListener('load',queueGap,{once:true});
    if(document.fonts && document.fonts.ready)document.fonts.ready.then(queueGap);
    [300,800,1500,3000,6000].forEach(function(ms){setTimeout(queueGap,ms);});
    function layout(){
      var hero=byId('jojo-hero'),nav=byId('jojo-cat-nav'),featured=byId('jojo-karty'),party=byId('jojo-banner-party-bedynka'),custom=byId('jojo-catering-na-miru');
      var sweet=group('sladke dobroty'), drinks=group('napoje'), boxes=group('party bedynky'), sandwiches=group('chlebicky a pomazanky'), hot=group('teple pokrmy');
      var cta=hero && hero.querySelector('.jojo-cta');
      if(cta && !byId('jojo-hero-sets-cta')){
        var a=document.createElement('a');a.id='jojo-hero-sets-cta';a.className='jojo-sets-cta';a.href='/cateringove-sety/';a.textContent='Cateringové sety →';
        var phone=cta.querySelector('.jojo-phone');cta.insertBefore(a,phone||null);
      }
      if(hero && nav)after(hero,nav);
      if(nav && featured)after(nav,featured);
      // Preserve the original hidden Shoptet products and all their handlers.
      if(featured && party)after(featured,party);
      // Category strips already follow the order configured in Shoptet.
      // Only move the middle banners after the relevant groups have appeared.
      if(sandwiches && sweet)before(sweet,setsBanner());
      if(hot && drinks && custom)before(drinks,custom);
      alignSections([hero,nav,featured,party,boxes,sandwiches,byId('jojo-sety-promo-v5'),sweet,hot,custom,drinks]);
      compactParty(party);
      tightenHero(hero);
      return !!(cta && nav && featured && party && custom && boxes && sandwiches && sweet && hot && drinks);
    }
    var pending=false, observer;
    function run(){pending=false;if(layout() && observer)observer.disconnect();}
    function schedule(){if(!pending){pending=true;requestAnimationFrame(run);}}
    observer=new MutationObserver(schedule);observer.observe(document.body,{childList:true,subtree:true});
    run();[500,1500,3500].forEach(function(ms){setTimeout(function(){compactParty(byId('jojo-banner-party-bedynka'));queueGap();},ms);});window.addEventListener('load',schedule,{once:true});
    setTimeout(function(){observer.disconnect();if(!layout())console.warn('[JOJO layout] Některé sekce nebyly nalezeny; původní obsah zůstal zachován.');},8000);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
