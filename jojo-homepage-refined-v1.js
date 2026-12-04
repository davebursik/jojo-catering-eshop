/* JOJO Refined V1 — homepage-only visual polish. No cart or DOM relocation. */
(function () {
  'use strict';
  function init() {
    if (!document.body || !document.body.classList.contains('in-index') || document.getElementById('jojo-refined-style')) return;
    if (document.getElementById('jojo-minimal-style')) { console.warn('JOJO Refined: remove Minimal V1 first.'); return; }
    var style = document.createElement('style');
    style.id = 'jojo-refined-style';
    style.textContent = `
body.in-index.jojo-refined {--jr-gap:32px;--jr-radius:16px;--jr-wine:#4c1536;--jr-cream:#fff9f2;--jr-line:#eee5e9;}
/* Preserve existing measured widths, hero/header offset and native layout. */
body.in-index.jojo-refined :is(#jojo-cat-nav,#jojo-karty,#jojo-banner-party-bedynka,#jojo-catering-sety,#jojo-catering-na-miru,#jojo-speciality,[id^="jojo-kat-"]) {margin-block:var(--jr-gap) !important;min-width:0;}
body.in-index.jojo-refined #jojo-cat-nav {margin-top:24px!important;}
body.in-index.jojo-refined :is(#jojo-karty,[id^="jojo-kat-"]) .jdk-head,
body.in-index.jojo-refined #jojo-cat-nav .jojo-cat-head,
body.in-index.jojo-refined #jojo-catering-sety .jcs-heading {margin-bottom:16px!important;align-items:center;}
body.in-index.jojo-refined :is(#jojo-karty,[id^="jojo-kat-"]) .jdk-title,
body.in-index.jojo-refined #jojo-cat-nav .jojo-cat-title,
body.in-index.jojo-refined #jojo-catering-sety h2 {font-size:clamp(23px,2.1vw,30px)!important;line-height:1.2!important;letter-spacing:-.025em!important;color:var(--jr-wine);font-weight:750!important;}
body.in-index.jojo-refined :is(#jojo-karty,[id^="jojo-kat-"]) .jdk-eb {background:transparent!important;padding:0!important;border-radius:0!important;color:#846879!important;font-size:11px!important;letter-spacing:.08em!important;margin-bottom:5px!important;}
body.in-index.jojo-refined :is(#jojo-karty,[id^="jojo-kat-"]) .jdk-sub {color:#76636e!important;}
body.in-index.jojo-refined #jojo-cat-nav .jojo-ccard {background:#faf5f7!important;border-radius:12px!important;box-shadow:none!important;}
body.in-index.jojo-refined #jojo-catering-sety {background:transparent!important;border:0!important;box-shadow:none!important;padding:0!important;}
body.in-index.jojo-refined #jojo-catering-sety .jcs-card {border-radius:var(--jr-radius)!important;border:1px solid var(--jr-line)!important;box-shadow:0 3px 12px rgba(76,21,54,.045)!important;}
body.in-index.jojo-refined #jojo-catering-sety .jcs-copy {padding:14px!important;}
body.in-index.jojo-refined #jojo-catering-sety .jcs-preview {font-size:12px!important;line-height:1.45!important;}
body.in-index.jojo-refined #jojo-banner-party-bedynka .jpb {border-radius:var(--jr-radius)!important;}
body.in-index.jojo-refined #jojo-catering-na-miru .jcm-card {border-radius:var(--jr-radius)!important;box-shadow:none!important;}
body.in-index.jojo-refined #jojo-speciality .js-panel {border-radius:var(--jr-radius)!important;}
body.in-index.jojo-refined #jojo-speciality .js-title,
body.in-index.jojo-refined #jojo-catering-na-miru .jcm-title {font-size:clamp(25px,2.7vw,37px)!important;line-height:1.12!important;}
body.in-index.jojo-refined #jojo-catering-na-miru .jcm-copy {padding:clamp(20px,2.6vw,36px)!important;}
body.in-index.jojo-refined #jojo-speciality .js-tag {letter-spacing:.08em!important;}
@media(max-width:767px){
body.in-index.jojo-refined {--jr-gap:24px;--jr-radius:12px;}
body.in-index.jojo-refined #jojo-cat-nav {margin-top:18px!important;}
body.in-index.jojo-refined :is(#jojo-karty,[id^="jojo-kat-"]) .jdk-head,body.in-index.jojo-refined #jojo-cat-nav .jojo-cat-head,body.in-index.jojo-refined #jojo-catering-sety .jcs-heading {margin-bottom:10px!important;}
body.in-index.jojo-refined #jojo-catering-sety .jcs-copy {padding:11px!important;}
body.in-index.jojo-refined #jojo-catering-sety .jcs-preview {font-size:11px!important;}
}
`;
    document.head.appendChild(style);
    document.body.classList.add('jojo-refined');
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, {once:true}); else init();
})();
