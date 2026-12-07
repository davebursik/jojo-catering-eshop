/* JOJO Homepage 2.0 — layout only; existing product cards and cart retained. */
(function () {
  'use strict';
  function start() {
    if (!document.body.classList.contains('in-index') || window.__jojoLayoutV1) return;
    window.__jojoLayoutV1 = true;
    var style = document.createElement('style');
    style.id = 'jojo-layout-v1-style';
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
body.in-index .overall-wrapper > #jojo-karty,body.in-index .overall-wrapper > #jojo-banner-party-bedynka{box-sizing:border-box}
@media(max-width:767px){#jojo-hero .jojo-sets-cta{width:100%}#jojo-sety-promo-v5 a{flex-direction:column;align-items:stretch;gap:14px}#jojo-sety-promo-v5{margin:20px auto}}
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
      if(sandwiches && sweet && custom)before(sweet,custom);
      if(hot && drinks)before(drinks,setsBanner());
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
