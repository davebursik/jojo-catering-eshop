(function(){
'use strict';
const id='jojo-header-top-style';
const style=document.getElementById(id)||document.createElement('style');
style.id=id;
style.textContent=`
@media(min-width:1200px){
#header .header-top{display:grid!important;grid-template-columns: minmax(110px,150px) minmax(280px,1fr) minmax(155px,190px) auto!important;gap:clamp(16px,2vw,32px)!important;align-items:center!important;min-height:96px!important;padding-block:16px!important;background:#fff!important;}
#header .header-top>.site-name-wrapper{grid-column:1;grid-row:1;width:auto!important;margin:0!important;}
#header .header-top .site-name img{max-height:76px!important;width:auto!important;object-fit:contain;}
#header .header-top>.search{grid-column:2;grid-row:1;width:100%!important;min-width:0!important;margin:0!important;}
#header .header-top .search form{width:100%!important;}
#header .header-top .search fieldset{display:flex!important;align-items:center!important;background:#f8f5f2!important;border:1px solid #e8dfe2!important;border-radius:10px!important;padding:4px!important;margin:0!important;}
#header .header-top .search :is(.query-input,.search-input){flex:1 1 0!important;min-width:0!important;width:100%!important;height:46px!important;background:transparent!important;border:0!important;box-shadow:none!important;padding-inline:15px!important;font-size:15px!important;}
#header .header-top .search button[type=submit]{position:static!important;flex:0 0 auto!important;background:#4c1536!important;color:white!important;border:0!important;border-radius:7px!important;height:44px!important;padding-inline:24px!important;text-transform:none!important;}
#header .header-top>.top-navigation-contacts{grid-column:3;grid-row:1;width:auto!important;margin:0!important;line-height:1.45!important;}
#header .header-top .top-navigation-contacts strong{display:block;font-size:12px!important;font-weight:400!important;color:#786a73!important;}
#header .header-top .top-navigation-contacts a[href^='tel:']{font-size:17px!important;font-weight:700!important;color:#4c1536!important;white-space:nowrap;}
#header .header-top>.navigation-buttons{grid-column:4;grid-row:1;display:flex!important;align-items:center!important;gap:12px!important;width:auto!important;margin:0!important;}
#header .header-top .navigation-buttons :is(.cart-count,a[href='/kosik/']){display:flex!important;align-items:center!important;justify-content:center!important;gap:8px!important;width:auto!important;min-width:132px!important;max-width:none!important;height:auto!important;min-height:48px!important;padding:10px 16px!important;background:#4c1536!important;color:#fff!important;border:0!important;border-radius:9px!important;overflow:visible!important;white-space:nowrap!important;box-sizing:border-box!important;}
#header .header-top .navigation-buttons .cart-count::before{position:static!important;flex-shrink:0;margin:0!important;transform:none!important;}
#header .header-top .navigation-buttons .cart-count :is(.cart-price,.cart-text,.cart-label){color:#fff!important;max-width:none!important;overflow:visible!important;white-space:nowrap!important;text-overflow:clip!important;}
#header .header-top .navigation-buttons :is(.top-nav-button-login,.login){color:#4c1536!important;white-space:nowrap!important;}
#header .header-top .navigation-buttons .cart-count:hover{background:#68234e!important;}
}
`;
if(!style.isConnected)document.head.appendChild(style);
console.info('[JOJO Header Top V2] CSS loaded');
})();
