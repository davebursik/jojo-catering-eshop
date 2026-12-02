/* JOJO Design Preview V2 — visual layer only, homepage + category cards */
(function () {
  'use strict';
  function init() {
    if (!document.body || document.getElementById('jojo-design-preview-v2')) return;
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
/* V2: larger photography, full-width mobile cards; preserve existing layout and actions. */
body.in-index #jojo-hero .jojo-hero{padding:clamp(20px,3vw,38px)!important}
body.in-index #jojo-hero .jojo-mos{flex:1.25!important;min-width:0;gap:6px!important}
body.in-index #jojo-hero .jojo-tile{min-height:0;border-radius:10px!important;background-position:center!important;transform:none!important}
body.in-index #jojo-hero .jojo-eb svg,body.in-index #jojo-hero .jojo-phone svg{width:15px;height:15px;flex:none;vertical-align:-2px;margin-right:5px}
body.in-index #jojo-hero .jojo-why li{border:0!important;padding-left:0!important}
body.in-index .jdk-track .jdk-card{flex-basis:calc((100% - 32px)/3)!important;max-width:none!important;min-width:0!important}
body.in-index .jdk-track .jdk-img,.jdk-grid .jdk-img{aspect-ratio:5/4!important;background:#f7f3f0!important}
body.in-index .jdk-track .jdk-img img,.jdk-grid .jdk-img img{object-fit:cover!important;object-position:center!important;transform:none!important}
body.in-index .jdk-track .jdk-card:hover,.jdk-grid .jdk-card:hover{transform:none!important}
body.in-index .jdk-track .jdk-foot,.jdk-grid .jdk-foot{flex-wrap:wrap!important}
body.in-index .jdk-track .jdk-add,body.in-index .jdk-track .jdk-go,.jdk-grid .jdk-add,.jdk-grid .jdk-go{flex:1 1 100%;text-align:center;white-space:normal!important;padding:12px!important}
@media(min-width:768px) and (max-width:1050px){body.in-index .jdk-track .jdk-card{flex-basis:calc((100% - 16px)/2)!important}}
@media(max-width:767px){body.in-index .jdk-track .jdk-card{flex-basis:100%!important;max-width:none!important}body.in-index .jdk-edge{top:calc((100% - 0px)*.25)!important}body.in-index #jojo-hero .jojo-mos{grid-template-rows:repeat(2, minmax(0,1fr))!important;aspect-ratio:4/3;width:100%;flex:auto!important}body.in-index #jojo-hero .jojo-hero{padding:18px!important}body.in-index .jdk-track .jdk-body,.jdk-grid .jdk-body{padding:16px 16px 0!important}}

`;
    var style=document.createElement('style');style.id='jojo-design-preview-v2';style.textContent=css;document.head.appendChild(style);
    if (!home) return;
    function mount(){
      var hero=document.querySelector('#jojo-hero .jojo-hero');
      if(!hero) return false;
      if(document.getElementById('jojo-preview-guide')) return true;
      var headline=hero.querySelector('.jojo-hl');
      if(headline) headline.innerHTML='Pohoštění na oslavy,<br><em>večírky i firemní akce.</em>';
      var eb=hero.querySelector('.jojo-eb');
      if(eb) eb.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg>Rodinný catering · Ostrava a okolí';
      var phone=hero.querySelector('.jojo-phone');
      if(phone) phone.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M5 3h4l2 5-3 2c2 4 3 5 7 7l2-3 5 2v4c0 2-2 2-3 2C10 21 3 14 3 5c0-1 0-2 2-2Z"/></svg>Poradíme: <b>Jana 776 003 155</b>';
      var guide=document.createElement('section');guide.id='jojo-preview-guide';
      guide.innerHTML='<div><strong>Catering na 1 klik</strong><p>Vyberte počet hostů a upravte si nabídku podle sebe.</p></div><a href="/catering-na-1-klik/">Sestavit catering →</a>';
      hero.insertAdjacentElement('afterend',guide);return true;
    }
    if(!mount()){var observer=new MutationObserver(function(){if(mount())observer.disconnect();});observer.observe(document.body,{childList:true,subtree:true});setTimeout(function(){observer.disconnect();},15000);}
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
