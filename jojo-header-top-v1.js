(function () {
  'use strict';
  if (document.getElementById('jojo-header-top-style')) return;
  const style = document.createElement('style');
  style.id = 'jojo-header-top-style';
  style.textContent = `
@media (min-width:1200px) {
#header .header-top {min-height:108px!important;padding-top:20px!important;padding-bottom:20px!important;background:#fff!important;align-items:center!important;}
#header .site-name img {max-height:78px!important;width:auto!important;object-fit:contain;}
#header .search fieldset {position:relative;display:flex!important;align-items:center!important;border:1px solid #e5dce1!important;border-radius:12px!important;background:#f8f6f7!important;padding:5px!important;margin:0!important;}
#header .search :is(.search-input,.query-input) {height:44px!important;background:transparent!important;border:0!important;box-shadow:none!important;font-family:Arial,sans-serif!important;font-size:14px!important;padding-left:16px!important;min-width:0;}
#header .search button[type="submit"] {background:#4c1536!important;color:#fff!important;border:0!important;border-radius:8px!important;min-height:42px!important;padding:0 20px!important;font-family:Arial,sans-serif!important;font-size:13px!important;text-transform:none!important;}
#header .header-top .top-navigation-contacts {font-family:Arial,sans-serif!important;line-height:1.6!important;}
#header .header-top .top-navigation-contacts strong {font-size:11px!important;font-weight:400!important;color:#81747c!important;}
#header .header-top :is(.project-phone,a[href^="tel:"]) {font-size:16px!important;font-weight:600!important;color:#4c1536!important;}
#header .header-top :is(.project-email,a[href^="mailto:"]) {font-size:12px!important;color:#81747c!important;}
#header .navigation-buttons :is(.cart-count,a[href="/kosik/"]) {background:#4c1536!important;color:#fff!important;border:0!important;border-radius:12px!important;min-height:50px!important;padding:12px 18px!important;transition:background .2s ease;}
#header .navigation-buttons :is(.cart-count,a[href="/kosik/"]):hover {background:#68234e!important;}
#header .cart-count .cart-price {color:#fff!important;font-family:Arial,sans-serif!important;font-size:13px!important;font-weight:500!important;}
#header .header-top .top-nav-button-login {color:#4c1536!important;background:transparent!important;border:0!important;border-radius:8px!important;font-family:Arial,sans-serif!important;font-size:13px!important;}
#header .header-top .top-nav-button-login:hover {background:#f8f2f5!important;}
}`;
  document.head.appendChild(style);
  console.info('[JOJO Header Top V1] CSS loaded');
})();
