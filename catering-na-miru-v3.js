/* JOJO Catering | Catering na míru v2 | pouze homepage */
(function () {
  'use strict';
  var ID = 'jojo-catering-na-miru';
  var STYLE = ID + '-style';
  var PHOTO = 'https://www.jojocatering.cz/user/documents/upload/858671691_18136473277629181_4371511578423641680_n.jpg';
  var TEL = 'tel:+420776003155';
  function mount() {
    if (!document.body || !document.body.classList.contains('in-index')) return false;
    if (document.getElementById(ID)) return true;
    var anchor = document.getElementById('jojo-banner-party-bedynka');
    if (!anchor || !anchor.parentNode) return false;
    if (!document.getElementById(STYLE)) {
      var style = document.createElement('style');
      style.id = STYLE;
      style.textContent = `
body.in-index #jojo-catering-na-miru{display:block!important;box-sizing:border-box!important;width:100%!important;max-width:100%!important;min-width:0!important;flex:0 0 auto!important;grid-column:1/-1!important;clear:both;float:none;margin:18px auto!important;padding:0!important;position:relative;z-index:0;isolation:isolate;font-family:inherit}
body.in-index .overall-wrapper > #jojo-catering-na-miru{width:var(--jojo-real-width,100%)!important;max-width:calc(100% - 24px)!important}
#jojo-catering-na-miru .jcm-card{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr);background:#fff9f2;color:#4c1536;border:1px solid #e8dcd5;border-radius:16px;overflow:hidden;box-sizing:border-box;align-items:stretch}
#jojo-catering-na-miru .jcm-copy{padding:clamp(22px,3vw,42px);min-width:0;align-self:center;box-sizing:border-box}
#jojo-catering-na-miru .jcm-label{font-size:12px;line-height:1.4;font-weight:700;letter-spacing:.08em;text-transform:uppercase;margin:0 0 10px;color:#4c1536}
#jojo-catering-na-miru .jcm-title{font-family:inherit;font-weight:750;font-size:clamp(26px,3vw,42px);line-height:1.12;letter-spacing:-.025em;color:#4c1536;margin:0 0 14px;padding:0;text-transform:none}
#jojo-catering-na-miru .jcm-desc{font-size:15px;line-height:1.6;color:#51434a;margin:0 0 16px;max-width:54ch}
#jojo-catering-na-miru .jcm-occasions{font-size:13px;line-height:1.6;color:#4c1536;margin:0 0 22px;font-weight:600}
#jojo-catering-na-miru .jcm-actions{display:flex;align-items:center;gap:12px 18px;flex-wrap:wrap}
#jojo-catering-na-miru .jcm-btn{display:inline-flex;align-items:center;justify-content:center;min-height:46px;padding:12px 20px;box-sizing:border-box;border-radius:6px;background:#4c1536;color:#fff!important;font-size:15px;font-weight:700;line-height:1.3;text-decoration:none!important;text-align:center}
#jojo-catering-na-miru .jcm-btn:hover{background:#391027}
#jojo-catering-na-miru .jcm-btn:focus-visible{outline:2px solid #4c1536;outline-offset:3px}
#jojo-catering-na-miru .jcm-contact{font-size:13px;color:#4c1536;line-height:1.5;margin:0}
#jojo-catering-na-miru .jcm-photo{position:relative;min-height:280px;background:#e8dcd5;overflow:hidden;min-width:0}
#jojo-catering-na-miru .jcm-photo img{position:absolute;inset:0;display:block;width:100%!important;height:100%!important;max-width:none!important;max-height:none!important;object-fit:cover;object-position:center 72%;margin:0!important}
#jojo-catering-na-miru .jcm-card.jcm-no-photo{grid-template-columns:1fr}
#jojo-catering-na-miru .jcm-no-photo .jcm-photo{display:none}
@media(max-width:767px){body.in-index .overall-wrapper > #jojo-catering-na-miru{width:calc(100% - 16px)!important;max-width:calc(100% - 16px)!important}#jojo-catering-na-miru .jcm-card{grid-template-columns:minmax(0,1fr);border-radius:12px}#jojo-catering-na-miru .jcm-photo{grid-row:1;min-height:0;aspect-ratio:16/8}#jojo-catering-na-miru .jcm-copy{padding:20px}#jojo-catering-na-miru .jcm-title{font-size:clamp(25px,6.8vw,32px)}#jojo-catering-na-miru .jcm-desc{font-size:14px}#jojo-catering-na-miru .jcm-actions{display:grid;gap:8px}#jojo-catering-na-miru .jcm-btn{width:100%}#jojo-catering-na-miru .jcm-contact{text-align:center}}
`;
      document.head.appendChild(style);
    }
    var section = document.createElement('section');
    section.id = ID;
    section.setAttribute('aria-labelledby', ID + '-title');
    section.innerHTML = '<div class="jcm-card"><div class="jcm-copy">' +
      '<p class="jcm-label">Catering na míru</p>' +
      '<h2 class="jcm-title" id="' + ID + '-title">Vy plánujete.<br>My se postaráme.</h2>' +
      '<p class="jcm-desc">Nevíte, co vybrat nebo kolik pohoštění objednat? Rádi vám poradíme a připravíme nabídku na míru podle typu vaší akce, počtu hostů, vašich představ a rozpočtu.</p>' +
      '<p class="jcm-occasions">Svatby &nbsp;·&nbsp; Firemní akce &nbsp;·&nbsp; Soukromé oslavy &nbsp;·&nbsp; VIP catering</p>' +
      '<div class="jcm-actions"><a class="jcm-btn" href="' + TEL + '">Chci nabídku na míru</a><p class="jcm-contact">Raději si zavoláme? Jana · 776 003 155</p></div></div>' +
      '<div class="jcm-photo"><img src="' + PHOTO + '" alt="Slavnostně prostřená tabule v rustikálním interiéru" loading="lazy" decoding="async"></div></div>';
    var img = section.querySelector('img');
    function imageFallback() { section.firstElementChild.classList.add('jcm-no-photo'); }
    img.addEventListener('error', imageFallback, {once:true});
    anchor.parentNode.insertBefore(section, anchor.nextSibling);
    if (img.complete && !img.naturalWidth) imageFallback();
    return true;
  }
  function init() {
    if (!document.body || !document.body.classList.contains('in-index') || mount()) return;
    var observer = new MutationObserver(function () { if (mount()) observer.disconnect(); });
    observer.observe(document.body, {childList:true,subtree:true});
    setTimeout(function () { observer.disconnect(); mount(); }, 12000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, {once:true});
  else init();
})();
