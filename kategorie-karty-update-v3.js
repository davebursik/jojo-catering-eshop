/* JOJO category update V3 — homepage Refined V3 card styles, no cart changes. */
(function(){'use strict';function init(){
var b=document.body;if(!b||b.classList.contains('in-index')||/\bin-krok-/.test(b.className)||document.getElementById('jojo-category-refined-v3'))return;
var s=document.createElement('style');s.id='jojo-category-refined-v3';s.textContent=`
body:not(.in-index).jojo-category-refined .jdk-grid .jdk-price {font-variant-numeric:tabular-nums;line-height:1.2!important;}
body:not(.in-index).jojo-category-refined .jdk-grid .jdk-unit {font-weight:500;color:#71616a;}
body:not(.in-index).jojo-category-refined .jdk-grid .jdk-old {color:#71616a;}
body:not(.in-index).jojo-category-refined .jdk-grid .jdk-meta span {background:#faf7f8;border-color:#eee5e9;}
body:not(.in-index).jojo-category-refined .jdk-grid :is(a,button):focus-visible {outline:2px solid #a47736!important;outline-offset:-3px!important;}
@media(max-width:767px){
body:not(.in-index).jojo-category-refined .jdk-grid {grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:10px!important;}
body:not(.in-index).jojo-category-refined .jdk-grid .jdk-card {flex:1 1 auto!important;min-width:0;max-width:none!important;border-radius:14px!important;box-shadow:none!important;}
body:not(.in-index).jojo-category-refined .jdk-grid .jdk-body {padding:10px 10px 0!important;}
body:not(.in-index).jojo-category-refined .jdk-grid .jdk-name {font-size:14px!important;display:block!important;overflow-wrap:anywhere;min-height:2.5em;}
body:not(.in-index).jojo-category-refined .jdk-grid .jdk-meta {gap:4px!important;margin-bottom:5px!important;}
body:not(.in-index).jojo-category-refined .jdk-grid .jdk-meta span {font-size:10px!important;padding:3px 5px!important;white-space:normal;}
body:not(.in-index).jojo-category-refined .jdk-grid .jdk-foot {flex-direction:column;align-items:stretch!important;gap:8px!important;margin:8px 10px 10px!important;padding-top:8px!important;}
body:not(.in-index).jojo-category-refined .jdk-grid .jdk-price {font-size:17px!important;white-space:normal!important;}
body:not(.in-index).jojo-category-refined .jdk-grid :is(.jdk-add,.jdk-go) {min-height:44px;display:flex;align-items:center;justify-content:center;text-align:center;white-space:normal!important;padding:8px!important;box-sizing:border-box;}
body:not(.in-index).jojo-category-refined .jdk-grid .jdk-name {overflow:visible!important;line-height:1.3!important;min-height:2.6em;}
body:not(.in-index).jojo-category-refined .jdk-grid .jdk-tag {font-size:12px;line-height:1.4;min-height:2.8em;}
body:not(.in-index).jojo-category-refined .jdk-grid .jdk-badges {top:7px;left:7px;gap:3px;max-width:calc(100% - 14px);}
body:not(.in-index).jojo-category-refined .jdk-grid .jdk-badge {font-size:10px;padding:4px 7px;overflow-wrap:anywhere;}
body:not(.in-index).jojo-category-refined .jdk-grid .jdk-foot {margin-top:auto!important;}
body:not(.in-index).jojo-category-refined .jdk-grid .jdk-price {font-size:18px!important;}
body:not(.in-index).jojo-category-refined .jdk-grid .jdk-tag {display:-webkit-box!important;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;}
body:not(.in-index).jojo-category-refined .jdk-grid .jdk-img {aspect-ratio:4/3;}
body:not(.in-index).jojo-category-refined .jdk-grid .jdk-price {overflow-wrap:anywhere;}
body:not(.in-index).jojo-category-refined .jdk-grid :is(.jdk-add,.jdk-go) {width:100%;touch-action:manipulation;-webkit-tap-highlight-color:rgba(76,21,54,.12);}
}
@media(prefers-reduced-motion:no-preference){body:not(.in-index).jojo-category-refined .jdk-grid :is(.jdk-add:not(:disabled),.jdk-go):active {transform:scale(.97);}}
@media(prefers-reduced-motion:reduce){body:not(.in-index).jojo-category-refined .jdk-grid :is(a,button,img){transition:none!important;}}

/* Match the actual homepage button palette, overriding theme CSS. */
body:not(.in-index).jojo-category-refined .jdk-grid .jdk-card :is(.jdk-add,.jdk-go) {background:#4C1536!important;background-image:none!important;color:#fff!important;border:0!important;border-radius:9px!important;font-size:13px!important;font-weight:700!important;line-height:1.2!important;text-decoration:none!important;}
@media(hover:hover){body:not(.in-index).jojo-category-refined .jdk-grid .jdk-card :is(.jdk-add:not(:disabled),.jdk-go):hover {background:#6a1e4b!important;color:#fff!important;}}
body:not(.in-index).jojo-category-refined .jdk-grid .jdk-card .jdk-add.jdk-ok {background:#1a7a40!important;color:#fff!important;}
body:not(.in-index).jojo-category-refined .jdk-grid .jdk-card .jdk-add:disabled {cursor:default;}
`;document.head.appendChild(s);b.classList.add('jojo-category-refined');}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();})();
