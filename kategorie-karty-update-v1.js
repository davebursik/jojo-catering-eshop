/* JOJO – mobilní aktualizace původních kategorií. Pouze CSS. */
(function () {
  'use strict';
  function init() {
    if (!document.body || document.body.classList.contains('in-index') || /\bin-krok-/.test(document.body.className) || document.getElementById('jojo-category-mobile-update')) return;
    var style = document.createElement('style');
    style.id = 'jojo-category-mobile-update';
    style.textContent = `
@media (max-width:767px) {
 body:not(.in-index) .jdk-grid {grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:10px!important;}
 body:not(.in-index) .jdk-grid .jdk-card {min-width:0;box-sizing:border-box;}
 body:not(.in-index) .jdk-grid .jdk-body {padding:10px 9px 0;min-width:0;}
 body:not(.in-index) .jdk-grid .jdk-name {font-size:14px;overflow-wrap:anywhere;}
 body:not(.in-index) .jdk-grid .jdk-meta {gap:4px;min-height:0;margin-bottom:8px;}
 body:not(.in-index) .jdk-grid .jdk-meta span {font-size:10px;padding:3px 5px;max-width:100%;overflow-wrap:anywhere;}
 body:not(.in-index) .jdk-grid .jdk-foot {flex-direction:column;align-items:stretch;gap:8px;margin:10px 9px 12px;padding-top:10px;}
 body:not(.in-index) .jdk-grid .jdk-price {font-size:17px;white-space:normal;overflow-wrap:anywhere;}
 body:not(.in-index) .jdk-grid .jdk-go,body:not(.in-index) .jdk-grid .jdk-add {display:block;width:100%;box-sizing:border-box;text-align:center;min-height:40px;padding:10px 5px;white-space:normal;}
 body:not(.in-index) .jdk-grid .jdk-badges {top:6px;left:6px;right:6px;}
 body:not(.in-index) .jdk-grid .jdk-badge {font-size:9px;padding:3px 6px;max-width:100%;overflow-wrap:anywhere;}
}
`;
    document.head.appendChild(style);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',init); else init();
})();
