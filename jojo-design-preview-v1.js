/* JOJO Design Preview V1 — visual layer only, homepage + category cards */
(function () {
  'use strict';
  function init() {
    if (!document.body || document.getElementById('jojo-design-preview-v1')) return;
    var home = document.body.classList.contains('in-index');
    var css = `
body.in-index #jojo-hero .jojo-hero{background:#fff5e8!important;border:0!important;border-radius:26px!important;box-shadow:none!important;padding:clamp(24px,4vw,52px)!important;gap:clamp(20px,3vw,40px)!important}
body.in-index #jojo-hero .jojo-hl{font-size:clamp(34px,4.2vw,64px)!important;line-height:1.04!important;letter-spacing:-.045em!important;color:#4c1536!important;font-weight:800!important}
body.in-index #jojo-hero .jojo-hl em{color:#4c1536!important;box-shadow:inset 0 -.28em 0 #e7b6cb!important}
body.in-index #jojo-hero .jojo-eb{background:transparent!important;color:#4c1536!important;padding:0!important;letter-spacing:.09em!important}
body.in-index #jojo-hero .jojo-sub{font-size:16px!important;max-width:48ch;color:#59434c!important}
body.in-index #jojo-hero .jojo-why li{background:transparent!important;border-color:#e4cfc5!important;border-radius:5px!important}
body.in-index #jojo-hero .jojo-mos{gap:8px!important;min-height:330px}
body.in-index #jojo-hero .jojo-tile{border-radius:16px!important;box-shadow:none!important}
body.in-index #jojo-hero .jojo-btn{border-radius:8px!important;background:#4c1536!important;padding:16px 24px!important}
body.in-index #jojo-hero .jojo-btn::after,body.in-index .jpb-btn::after{animation:none!important;display:none!important}
body.in-index .jpb-wrap .jpb{background:#4c1536!important;border-radius:24px!important;box-shadow:none!important}
body.in-index .jpb-wrap .jpb-hl{font-size:clamp(28px,3vw,44px)!important;letter-spacing:-.035em!important}
body.in-index .jpb-wrap .jpb-hl em{color:#f4d28a!important;box-shadow:none!important}
body.in-index .jpb-wrap .jpb-btn:not(.jpb-ok){background:#f4d28a!important;border-radius:8px!important}
body.in-index .jdk-title{font-size:clamp(24px,3vw,38px)!important;letter-spacing:-.035em!important;color:#4c1536!important}
body.in-index .jdk-card,body:not([class*="in-krok-"]) .jdk-grid .jdk-card{border:1px solid #e8dce2!important;border-radius:14px!important;box-shadow:none!important;background:#fff!important}
body.in-index .jdk-card:hover,body:not([class*="in-krok-"]) .jdk-grid .jdk-card:hover{box-shadow:0 6px 20px #4c153610!important}
body.in-index .jdk-card .jdk-name,.jdk-grid .jdk-card .jdk-name{font-weight:750!important;letter-spacing:-.015em!important}
body.in-index .jdk-card .jdk-meta span,.jdk-grid .jdk-card .jdk-meta span{background:#f8f2f5!important;border:0!important;border-radius:4px!important}
body.in-index .jdk-card .jdk-add,.jdk-grid .jdk-card .jdk-add,body.in-index .jdk-card .jdk-go,.jdk-grid .jdk-card .jdk-go{border-radius:7px!important}
body.in-index .jdk-card .jdk-badge:not(.jdk-sale),.jdk-grid .jdk-card .jdk-badge:not(.jdk-sale){background:#f4d28a!important;border-radius:5px!important}
body.in-index #navigation{box-shadow:none!important}
body.in-index #navigation .navigation-in>ul>li>a{font-weight:650!important}
body.in-index #jojo-preview-guide{display:flex;align-items:center;justify-content:space-between;gap:20px;margin:18px 0 26px;padding:24px 30px;background:#f1e4eb;border-radius:16px;color:#4c1536}
#jojo-preview-guide strong{display:block;font-size:clamp(21px,2.4vw,30px);line-height:1.15;letter-spacing:-.03em}
#jojo-preview-guide p{margin:6px 0 0;font-size:14px;color:#59434c}
#jojo-preview-guide a{display:inline-block;background:#4c1536;color:#fff!important;text-decoration:none!important;padding:13px 20px;border-radius:8px;font-weight:700;text-align:center;flex-shrink:0}
#jojo-preview-guide a:focus-visible{outline:3px solid #4c1536;outline-offset:4px}
@media(max-width:767px){body.in-index #jojo-hero .jojo-hero{padding:22px!important;border-radius:18px!important;gap:20px!important}body.in-index #jojo-hero .jojo-hl{font-size:36px!important}body.in-index #jojo-hero .jojo-mos{min-height:0!important;grid-template-rows:110px 110px!important}body.in-index #jojo-hero .jojo-sub{font-size:14px!important}body.in-index #jojo-preview-guide{flex-direction:column;align-items:stretch;padding:20px;gap:14px}}
@media(prefers-reduced-motion:reduce){body.in-index #jojo-hero .jojo-tile,body.in-index .jdk-card,.jdk-grid .jdk-card{transition:none!important}}
`;
    var style=document.createElement('style');style.id='jojo-design-preview-v1';style.textContent=css;document.head.appendChild(style);
    if (!home) return;
    function mount(){
      var hero=document.querySelector('#jojo-hero .jojo-hero');
      if(!hero) return false;
      if(document.getElementById('jojo-preview-guide')) return true;
      var headline=hero.querySelector('.jojo-hl');
      if(headline) headline.innerHTML='Dobré jídlo.<br><em>Skvělé chvíle.</em>';
      var guide=document.createElement('section');guide.id='jojo-preview-guide';
      guide.innerHTML='<div><strong>Kolik hostů, tolik radosti.</strong><p>Sestavte si vlastní pohoštění podle příležitosti a počtu hostů.</p></div><a href="/catering-na-1-klik/">Sestavit catering →</a>';
      hero.insertAdjacentElement('afterend',guide);return true;
    }
    if(!mount()){var observer=new MutationObserver(function(){if(mount())observer.disconnect();});observer.observe(document.body,{childList:true,subtree:true});setTimeout(function(){observer.disconnect();},15000);}
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
