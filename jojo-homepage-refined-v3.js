/* JOJO Refined V3 — homepage-only visual polish. No cart or DOM relocation. */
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

/* Mobile-only refinement; keep desktop V1 unchanged. */
@media(max-width:767px){
body.in-index.jojo-refined {--jr-gap:22px;--jr-radius:14px;}
body.in-index.jojo-refined #jojo-hero .jojo-hero {padding:16px!important;gap:14px!important;border-radius:14px!important;}
body.in-index.jojo-refined #jojo-hero .jojo-hero-text {flex:none!important;width:100%;min-width:0;}
body.in-index.jojo-refined #jojo-hero .jojo-hl {font-size:clamp(24px,6.6vw,32px)!important;line-height:1.13!important;letter-spacing:-.035em!important;}
body.in-index.jojo-refined #jojo-hero .jojo-sub {font-size:14px!important;line-height:1.5!important;margin-bottom:12px!important;}
body.in-index.jojo-refined #jojo-hero .jojo-why {display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px!important;margin-bottom:12px!important;}
body.in-index.jojo-refined #jojo-hero .jojo-why li {font-size:11.5px!important;white-space:normal!important;line-height:1.35;}
body.in-index.jojo-refined #jojo-hero .jojo-mos {flex:none!important;width:100%!important;height:auto!important;min-height:0!important;aspect-ratio:2.1/1!important;grid-template-rows:repeat(2,minmax(0,1fr))!important;gap:5px!important;}
body.in-index.jojo-refined #jojo-hero .jojo-btn {min-height:46px;box-sizing:border-box;}
body.in-index.jojo-refined #jojo-hero .jojo-phone {min-height:44px;white-space:normal;flex-wrap:wrap;}
body.in-index.jojo-refined #jojo-cat-nav .jojo-cats {gap:8px!important;padding-bottom:8px!important;}
body.in-index.jojo-refined #jojo-cat-nav .jojo-ccard {flex:0 0 42%!important;min-width:0;}
body.in-index.jojo-refined #jojo-cat-nav .jojo-cimg {aspect-ratio:1.65!important;}
body.in-index.jojo-refined #jojo-cat-nav .jojo-cname {line-height:1.25;white-space:normal;}
body.in-index.jojo-refined :is(#jojo-karty,[id^="jojo-kat-"]) .jdk-title,body.in-index.jojo-refined #jojo-cat-nav .jojo-cat-title {font-size:22px!important;}
body.in-index.jojo-refined :is(#jojo-karty,[id^="jojo-kat-"]) .jdk-track {gap:10px!important;padding-bottom:10px!important;}
body.in-index.jojo-refined :is(#jojo-karty,[id^="jojo-kat-"]) .jdk-card {flex:0 0 calc((100% - 10px)/2)!important;min-width:0;max-width:none!important;border-radius:14px!important;box-shadow:none!important;}
body.in-index.jojo-refined :is(#jojo-karty,[id^="jojo-kat-"]) .jdk-body {padding:10px 10px 0!important;}
body.in-index.jojo-refined :is(#jojo-karty,[id^="jojo-kat-"]) .jdk-name {font-size:14px!important;display:block!important;overflow-wrap:anywhere;min-height:2.5em;}
body.in-index.jojo-refined :is(#jojo-karty,[id^="jojo-kat-"]) .jdk-meta {gap:4px!important;margin-bottom:5px!important;}
body.in-index.jojo-refined :is(#jojo-karty,[id^="jojo-kat-"]) .jdk-meta span {font-size:10px!important;padding:3px 5px!important;white-space:normal;}
body.in-index.jojo-refined :is(#jojo-karty,[id^="jojo-kat-"]) .jdk-foot {flex-direction:column;align-items:stretch!important;gap:8px!important;margin:8px 10px 10px!important;padding-top:8px!important;}
body.in-index.jojo-refined :is(#jojo-karty,[id^="jojo-kat-"]) .jdk-price {font-size:17px!important;white-space:normal!important;}
body.in-index.jojo-refined :is(#jojo-karty,[id^="jojo-kat-"]) :is(.jdk-add,.jdk-go) {min-height:44px;display:flex;align-items:center;justify-content:center;text-align:center;white-space:normal!important;padding:8px!important;box-sizing:border-box;}
body.in-index.jojo-refined #jojo-banner-party-bedynka .jpb-photo {min-height:0!important;aspect-ratio:16/10!important;}
body.in-index.jojo-refined #jojo-banner-party-bedynka .jpb-text {padding:16px!important;min-width:0;}
body.in-index.jojo-refined #jojo-banner-party-bedynka .jpb-hl {font-size:clamp(24px,6.4vw,30px)!important;line-height:1.12!important;}
body.in-index.jojo-refined #jojo-banner-party-bedynka .jpb-btn {min-height:44px;box-sizing:border-box;}
body.in-index.jojo-refined #jojo-catering-na-miru .jcm-copy,body.in-index.jojo-refined #jojo-speciality .js-copy {padding:16px!important;}
body.in-index.jojo-refined #jojo-catering-na-miru .jcm-title,body.in-index.jojo-refined #jojo-speciality .js-title {font-size:clamp(24px,6.4vw,30px)!important;}
body.in-index.jojo-refined #jojo-catering-na-miru .jcm-btn {min-height:44px;box-sizing:border-box;}
body.in-index.jojo-refined #jojo-speciality .js-controls button {width:44px;height:44px;}
}
@media(max-width:359px){body.in-index.jojo-refined :is(#jojo-karty,[id^="jojo-kat-"]) .jdk-card {flex-basis:68%!important;}}


/* V3: small, scoped improvements. No header geometry or cart changes. */
body.in-index.jojo-refined :is(#jojo-karty,[id^="jojo-kat-"]) .jdk-price {font-variant-numeric:tabular-nums;line-height:1.2!important;}
body.in-index.jojo-refined :is(#jojo-karty,[id^="jojo-kat-"]) .jdk-unit {font-weight:500;color:#71616a;}
body.in-index.jojo-refined :is(#jojo-karty,[id^="jojo-kat-"]) .jdk-old {color:#71616a;}
body.in-index.jojo-refined :is(#jojo-karty,[id^="jojo-kat-"]) .jdk-meta span {background:#faf7f8;border-color:#eee5e9;}
body.in-index.jojo-refined :is(#jojo-karty,[id^="jojo-kat-"]) .jdk-more {border:1px solid #e6d9e1;border-radius:var(--jr-radius);}
body.in-index.jojo-refined :is(#jojo-karty,[id^="jojo-kat-"],#jojo-cat-nav,#jojo-hero,#jojo-banner-party-bedynka,#jojo-speciality,#jojo-catering-na-miru) :is(a,button):focus-visible {outline:2px solid #a47736!important;outline-offset:-3px!important;}
@media(max-width:767px){
body.in-index.jojo-refined #header .site-name a:focus-visible,body.in-index.jojo-refined #header .navigation-buttons a:focus-visible {outline:2px solid #a47736;outline-offset:-2px;}
body.in-index.jojo-refined #header .navigation-buttons a {-webkit-tap-highlight-color:rgba(76,21,54,.12);}
body.in-index.jojo-refined :is(#jojo-karty,[id^="jojo-kat-"]) .jdk-stage {--jr-card-width:calc((100% - 14px)/2);}
body.in-index.jojo-refined :is(#jojo-karty,[id^="jojo-kat-"]) .jdk-edge {top:calc((100% - 14px)*.1875 - 20px)!important;width:40px;height:40px;box-shadow:0 2px 8px #4c153626;}
body.in-index.jojo-refined :is(#jojo-karty,[id^="jojo-kat-"]) .jdk-name {overflow:visible!important;line-height:1.3!important;min-height:2.6em;}
body.in-index.jojo-refined :is(#jojo-karty,[id^="jojo-kat-"]) .jdk-tag {font-size:12px;line-height:1.4;min-height:2.8em;}
body.in-index.jojo-refined :is(#jojo-karty,[id^="jojo-kat-"]) .jdk-badges {top:7px;left:7px;gap:3px;max-width:calc(100% - 14px);}
body.in-index.jojo-refined :is(#jojo-karty,[id^="jojo-kat-"]) .jdk-badge {font-size:10px;padding:4px 7px;overflow-wrap:anywhere;}
body.in-index.jojo-refined :is(#jojo-karty,[id^="jojo-kat-"]) .jdk-all {white-space:normal;line-height:1.3;text-align:center;min-height:40px;display:inline-flex;align-items:center;justify-content:center;}
body.in-index.jojo-refined :is(#jojo-karty,[id^="jojo-kat-"]) .jdk-foot {margin-top:auto!important;}
body.in-index.jojo-refined :is(#jojo-karty,[id^="jojo-kat-"]) .jdk-price {font-size:18px!important;}
body.in-index.jojo-refined #jojo-cat-nav .jojo-ccard {padding-bottom:10px;}
body.in-index.jojo-refined #jojo-cat-nav .jojo-csub {line-height:1.35;margin-right:9px;}
body.in-index.jojo-refined :is(#jojo-karty,[id^="jojo-kat-"]) :is(.jdk-add,.jdk-go),body.in-index.jojo-refined #jojo-cat-nav .jojo-ccard {touch-action:manipulation;-webkit-tap-highlight-color:rgba(76,21,54,.12);}
}
@media(max-width:359px){body.in-index.jojo-refined :is(#jojo-karty,[id^="jojo-kat-"]) .jdk-edge {top:calc((100% - 4px)*.255 - 20px)!important;}}
@media(prefers-reduced-motion:no-preference){body.in-index.jojo-refined :is(#jojo-karty,[id^="jojo-kat-"]) :is(.jdk-add:not(:disabled),.jdk-go):active {transform:scale(.97);}}
@media(prefers-reduced-motion:reduce){body.in-index.jojo-refined :is(#jojo-karty,[id^="jojo-kat-"],#jojo-cat-nav,#jojo-speciality) :is(a,button,img){transition:none!important;}body.in-index.jojo-refined :is(.jdk-track,.jojo-cats){scroll-behavior:auto!important;}}

`;
    document.head.appendChild(style);
    document.body.classList.add('jojo-refined');
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, {once:true}); else init();
})();
