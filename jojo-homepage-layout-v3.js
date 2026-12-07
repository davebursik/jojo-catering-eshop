/* JOJO Homepage 2.0 — layout only; existing product cards and cart retained. */
(function () {
  'use strict';
  function start() {
    if (!document.body.classList.contains('in-index') || window.__jojoLayoutV3) return;
    window.__jojoLayoutV3 = true;
    var style = document.createElement('style');
    style.id = 'jojo-layout-v3-style';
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
      if(!party)return;
      var heading=Array.from(party.querySelectorAll('h1,h2,h3')).find(function(x){return norm(x.textContent).includes('otevrete');});
      if(!heading)return;
      var copy=heading.parentElement, grid=null, media=null;
      while(copy && copy!==party){
        var parent=copy.parentElement;
        if(!parent)break;
        var siblings=Array.from(parent.children).filter(function(x){return x!==copy && x.querySelector('img');});
        if(siblings.length===1 && parent.children.length===2){grid=parent;media=siblings[0];break;}
        copy=parent;
      }
      if(!grid)return;
      grid.classList.add('jojo-compact-grid');copy.classList.add('jojo-compact-copy');media.classList.add('jojo-compact-media');
      Array.from(copy.querySelectorAll('a,div')).forEach(function(x){
        if(x.contains(heading)||!x.querySelector('img'))return;
        if(norm(x.textContent).includes('premium'))x.classList.add('jojo-compact-premium');
      });
    }
    function tightenHero(hero){
      if(!hero)return;
      var nav=byId('jojo-nav7') || document.querySelector('#header');
      if(!nav || getComputedStyle(nav).position==='fixed')return;
      var target=window.innerWidth<768?12:24;
      var gap=hero.getBoundingClientRect().top-nav.getBoundingClientRect().bottom;
      // Remove only excess top spacing from the hero's containing column.
      var parent=hero.parentElement;
      if(parent && parent.firstElementChild===hero && gap>target+3){
        var cs=getComputedStyle(parent), pad=parseFloat(cs.paddingTop)||0, margin=parseFloat(cs.marginTop)||0;
        var excess=gap-target, cut=Math.min(pad,excess);
        if(cut>0)parent.style.setProperty('padding-top',(pad-cut)+'px','important');
        excess-=cut;
        if(excess>0 && margin>0)parent.style.setProperty('margin-top',Math.max(0,margin-excess)+'px','important');
      }
    }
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
    run();window.addEventListener('load',schedule,{once:true});
    setTimeout(function(){observer.disconnect();if(!layout())console.warn('[JOJO layout] Některé sekce nebyly nalezeny; původní obsah zůstal zachován.');},8000);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
