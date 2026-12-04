/* JOJO | Produktový detail V1 — pouze vzhled, nativní Shoptet formuláře */
(function(){'use strict';
const ID='jojo-product-detail-v1';
function init(){
 if(document.getElementById(ID)||!document.body||!document.body.classList.contains('type-detail'))return;
 const root=document.querySelector('.p-detail');
 if(!root||!root.querySelector('h1')&&!document.querySelector('.p-detail-inner h1, #content h1'))return;
 const style=document.createElement('style');style.id=ID;style.textContent=`
 body.jpd-active .p-detail{--jpd-wine:#4c1536;--jpd-cream:#fff9f2;--jpd-border:#efe4eb;--jpd-muted:#6b5a61;min-width:0;color:var(--jpd-wine)}
 body.jpd-active .p-detail .p-detail-inner{min-width:0}
 body.jpd-active .p-detail h1,body.jpd-active #content > h1{color:#4c1536;font-weight:800;letter-spacing:-.025em;line-height:1.16;font-size:clamp(25px,3vw,40px);overflow-wrap:anywhere;margin-bottom:16px}
 body.jpd-active .p-detail .p-image-wrapper{min-width:0}
 body.jpd-active .p-detail .p-image{background:#fff9f2;border:1px solid #efe4eb;border-radius:18px;overflow:hidden;text-align:center;padding:0;box-shadow:0 6px 18px rgba(76,21,54,.06)}
 body.jpd-active .p-detail .p-image img{max-width:100%;height:auto;object-fit:contain;vertical-align:middle}
 body.jpd-active .p-detail .p-thumbnails{margin-top:12px}
 body.jpd-active .p-detail .p-thumbnails a{border-radius:10px;overflow:hidden;border:1px solid #efe4eb}
 body.jpd-active .p-detail .p-thumbnails a:hover,body.jpd-active .p-detail .p-thumbnails a:focus-visible{border-color:#4c1536}
 body.jpd-active .p-detail .p-info-wrapper{min-width:0}
 body.jpd-active .p-detail .p-info-wrapper .p-short-description{font-size:15px;line-height:1.7;color:#51434a;margin:16px 0;overflow-wrap:anywhere}
 body.jpd-active .p-detail .p-info-wrapper .p-final-price-wrapper{padding:16px 18px;background:#fff9f2;border:1px solid #efe4eb;border-radius:14px;margin:12px 0;min-width:0}
 body.jpd-active .p-detail .price-final{color:#4c1536;font-size:clamp(24px,3vw,36px);font-weight:800;line-height:1.2}
 body.jpd-active .p-detail .price-standard,body.jpd-active .p-detail .price-measure{color:#6b5a61}
 body.jpd-active .p-detail .add-to-cart{background:#fff;border:1px solid #efe4eb;border-radius:16px;padding:12px;gap:10px;min-width:0;flex-wrap:wrap;box-shadow:0 6px 18px rgba(76,21,54,.06)}
 body.jpd-active .p-detail .add-to-cart .quantity{border:1px solid #e3d3dc;border-radius:12px;background:#fff;min-height:48px;box-shadow:none}
 body.jpd-active .p-detail .add-to-cart .quantity input{color:#4c1536;font-weight:700;font-size:16px;background:transparent}
 body.jpd-active .p-detail .add-to-cart .quantity button{color:#4c1536}
 body.jpd-active .p-detail .add-to-cart-button{background:#4c1536!important;color:white!important;border:1px solid #4c1536!important;border-radius:12px!important;min-height:50px;font-weight:700!important;font-size:15px!important;white-space:normal;transition:background .18s ease,box-shadow .18s ease;max-width:100%;padding:12px 20px!important}
 body.jpd-active .p-detail .add-to-cart-button:hover:not(:disabled){background:#652449!important;box-shadow:0 4px 12px rgba(76,21,54,.15)}
 body.jpd-active .p-detail .add-to-cart-button:disabled{opacity:.55;cursor:not-allowed}
 body.jpd-active .p-detail .p-info-wrapper select{border:1px solid #e3d3dc;border-radius:9px;max-width:100%;min-height:42px}
 body.jpd-active .p-detail .p-code{color:#6b5a61;font-size:12px}
 body.jpd-active .p-detail .availability-value{font-weight:600}
 body.jpd-active .p-detail .shp-tabs-holder,body.jpd-active .p-detail .p-detail-tabs-wrapper{margin-top:24px}
 body.jpd-active .p-detail .shp-tabs{border-bottom:1px solid #e3d3dc}
 body.jpd-active .p-detail .shp-tabs .shp-tab-link{color:#4c1536;font-weight:700;border-radius:10px 10px 0 0;padding:12px 16px}
 body.jpd-active .p-detail .shp-tabs .active .shp-tab-link{background:#4c1536;color:white}
 body.jpd-active .p-detail .tab-content{border:1px solid #efe4eb;border-radius:0 0 16px 16px;padding:clamp(14px,2.5vw,28px);background:#fff;line-height:1.7;overflow-wrap:anywhere}
 body.jpd-active .p-detail .tab-content h2,body.jpd-active .p-detail .tab-content h3{color:#4c1536;font-weight:800}
 body.jpd-active .p-detail .tab-content img{max-width:100%;height:auto}
 body.jpd-active .p-detail .jpd-help{display:flex;align-items:center;gap:12px;flex-wrap:wrap;background:#fff9f2;border:1px solid #efe4eb;border-radius:12px;padding:12px 15px;margin:16px 0;color:#4c1536;font-size:13px;line-height:1.45}
 body.jpd-active .p-detail .jpd-help div{flex:1;min-width:120px}
 body.jpd-active .p-detail .jpd-help a{color:#4c1536;font-weight:700;text-decoration:underline;text-underline-offset:3px;white-space:nowrap}
 body.jpd-active .p-detail :focus-visible{outline:2px solid #4c1536;outline-offset:3px}
 @media(max-width:767px){body.jpd-active .p-detail .p-image{border-radius:14px}body.jpd-active .p-detail .p-info-wrapper{padding-top:14px}body.jpd-active .p-detail .add-to-cart{padding:10px}body.jpd-active .p-detail .add-to-cart-button{flex:1 1 150px;padding:12px!important}body.jpd-active .p-detail .shp-tabs .shp-tab-link{padding:10px 9px;font-size:13px}}
 @media(prefers-reduced-motion:reduce){body.jpd-active .p-detail .add-to-cart-button{transition:none}}
 `;
 document.head.appendChild(style);document.body.classList.add('jpd-active');
 const info=root.querySelector('.p-info-wrapper');
 if(info&&!info.querySelector('.jpd-help')){const help=document.createElement('aside');help.className='jpd-help';help.innerHTML='<div><strong>Plánujete pohoštění?</strong><br>Rádi poradíme s výběrem i množstvím.</div><a href="tel:+420776003155">776 003 155</a>';info.appendChild(help);}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
window.addEventListener('load',init,{once:true});
})();
