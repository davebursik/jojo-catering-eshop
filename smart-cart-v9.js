(function () {
  'use strict';
  if (window.__jojoSmartCartV9) return;
  window.__jojoSmartCartV9 = true;
  var LIMIT = 2500, root, catalog = [], timer, busy = false, observedTable = null;
  var money = function(n) { return n.toLocaleString('cs-CZ', {maximumFractionDigits:2}) + ' Kč'; };
  function price(s) { var t=String(s||'').replace(/\s/g,'').replace(/Kč/g,'').replace(',','.'); return /^\d+(\.\d{1,2})?$/.test(t)?Number(t):NaN; }
  function node(tag, text, cls) { var e=document.createElement(tag); if(text)e.textContent=text; if(cls)e.className=cls; return e; }
  function path(h) { try { var u=new URL(h,location.origin); return u.origin===location.origin?u.pathname.replace(/\/$/,''):''; } catch(e){return '';} }
  function zoneOK(){try{var s=JSON.parse(sessionStorage.getItem('jojo_delivery'));return !!(s&&s.address&&s.zone&&Number.isFinite(s.km)&&s.km<=15);}catch(e){return false;}}
  function cart(){
    var table=document.querySelector('.cart-table, #cart-table, [data-testid="cartTable"]');
    if(table && table.tagName !== 'TABLE' && table.querySelector('table')) table=table.querySelector('table');
    if(!table) table=Array.from(document.querySelectorAll('table')).find(t=>t.querySelector('.p-name, .p-total, [data-testid="cartProductName"]'));
    if(!table) table=document.querySelector('.cart-content .cart-items, .cart-content .cart-products');
    if(!table)return null;
    var urls=new Set(), names=new Set(), total=0, valid=true, count=0;
    var rows=table.querySelectorAll('tr');
    for(var r of rows){var a=r.querySelector('.p-name a, a.p-name, a[data-testid="cartProductName"], .p-name a[href], a.main-link');if(!a)continue;count++;urls.add(path(a.href));names.add(norm(a.textContent));var el=r.querySelector('.p-total .price-final, .p-total strong, [data-testid="cartProductTotalPrice"], .p-total');var n=price(el&&el.textContent);if(!Number.isFinite(n))valid=false;else total+=n;}
    if(!count)return null; return {table:table,total:count&&valid?total:NaN,urls:urls,names:names};
  }
  function norm(s){return String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/\s+/g,' ').trim();}
  function allowed(p){var n=norm(p.name+' '+p.url);return !/pecivo|rohlik|baget|chleb(?!icek|icky|ick)|housk|veka|bulka|toast|napoj|limonad|dzus|mineralk|voda|kava|caj|cola|tonic|sekt|vino|prosecco|pivo|alkohol|sampan|bohemia|sirup|smoothie|nealko|rum|vodka|whisky|gin\b|pronajem|pujcov|poukaz/.test(n)&&/chlebic|kanap|mini|dezert|kolac|babov|rolad|kulick|salat|zelenin|ovoc|rize|raras|tatar|syro|mis[ayk]|plat|finger|party|bedyn|pomaz|losos|slad|slane|masov|muffin|brownie|cheesecake|panna|tiramisu|wrap/.test(n);}
  var ranks=new Map();
  function rank(p){if(!ranks.has(p.url))ranks.set(p.url,Math.random());return ranks.get(p.url);}
  // Use Shoptet's documented cart API instead of a full-page native POST.
  function signal(name,detail){document.dispatchEvent(new CustomEvent(name,{detail:detail||{}}));}
  function add(p,button){
    if(busy)return;busy=true;button.disabled=true;button.textContent='Přidávám…';
    var finished=false, timeout=0, sent=false, confirmed=false;
    function cleanup(){clearTimeout(timeout);document.removeEventListener('ShoptetDOMCartContentLoaded',loaded);document.removeEventListener('ShoptetCartAddCartItemFailed',failed);}
    function finish(ok){if(finished)return;finished=true;cleanup();busy=false;button.disabled=false;button.textContent=ok?'+ Přidat':'Zkontrolovat košík';render();signal(ok?'jojo:smart-cart-end':'jojo:smart-cart-error');}
    function loaded(){if(!sent)return;var c=cart();if(c&&(c.urls.has(p.url)||c.names.has(norm(p.name)))){confirmed=true;finish(true);}}
    function failed(){if(sent)finish(false);}
    signal('jojo:smart-cart-start',{button:button});
    fetch(p.url,{credentials:'same-origin'}).then(function(r){if(!r.ok)throw Error('detail');return r.text();}).then(function(h){
      var doc=new DOMParser().parseFromString(h,'text/html');
      var forms=Array.from(doc.querySelectorAll('form[action*="addCartItem"]')).filter(function(f){return f.querySelector('[name="priceId"]')&&f.querySelector('button[type="submit"]:not([disabled]),input[type="submit"]:not([disabled])');});
      var f=forms.find(function(f){return f.closest('.p-detail, .p-detail-inner, .p-info-wrapper, #product-detail');})||(forms.length===1?forms[0]:null);
      // Complex products and unsupported native API: use detail, never guess variants.
      if(!f||f.querySelector('select[name], input[type="radio"][name], input[type="checkbox"][name]')||typeof window.shoptet?.cartShared?.addToCart!=='function'){finish(false);location.assign(p.url);return;}
      var id=f.querySelector('[name="priceId"]'),amount=f.querySelector('[name="amount"]');
      if(!id.value||id.disabled||!amount||amount.disabled||!Number.isFinite(Number(amount.value))||Number(amount.value)<=0||!/^\d+$/.test(id.value)){finish(false);location.assign(p.url);return;}
      // Preserve complex surcharge handling by routing to the native product detail.
      var fields=Array.from(new FormData(f).keys());
      if(fields.some(function(k){return /surcharge|parameterValue|productCode/i.test(k);})){finish(false);location.assign(p.url);return;}
      document.addEventListener('ShoptetDOMCartContentLoaded',loaded);document.addEventListener('ShoptetCartAddCartItemFailed',failed);
      sent=true;timeout=setTimeout(function(){loaded();if(!confirmed)finish(false);},8000);
      window.shoptet.cartShared.addToCart({priceId:Number(id.value),amount:Number(amount.value)},true);
    }).catch(function(){finish(false);});
  }
  function products(doc){var out=[],seen=new Set();doc.querySelectorAll('.product, .products-block .p, [data-micro=product]').forEach(function(p){var a=p.querySelector('a.name, a[data-testid="productCardName"], a[data-micro="url"], .name a');var v=p.querySelector('.price-final strong, .price-final');var f=p.querySelector('form[action*="addCartItem"]');var n=price(v&&v.textContent);if(!a||!Number.isFinite(n)||n<=0)return;var url=path(a.getAttribute('href'));if(!url||seen.has(url))return;seen.add(url);var img=p.querySelector('a.image img, img');var src=img&&(img.getAttribute('data-src')||img.getAttribute('src'));var data=null,action=null;if(f&&f.querySelector('[name="priceId"]')&&f.querySelector('button[type="submit"]:not([disabled])')){action=path(f.getAttribute('action'));if(action){data=Array.from(new FormData(f).entries());if(!data.some(function(x){return x[0]==='amount';}))data.push(['amount','1']);}}out.push({url:url,name:a.textContent.trim(),price:n,img:src,data:data,action:action,group:/slad|dezert|rolád|bábov|medovo|buchta|panna|štrůdl/i.test(a.textContent)?'sweet':/salát|zelenin|ovoce|ovoc/i.test(a.textContent)?'fresh':'savory'});});return out;}
  function render(){var c=cart();if(busy){if(c&&root&&!root.isConnected){var dish=c.table.parentElement.querySelector(':scope > .fvDoplnek-upsell');(dish||c.table).insertAdjacentElement('afterend',root);}return;}if(!c||!catalog.length){if(root)root.remove();return;}var eligible=false,missing=Math.max(0,LIMIT-c.total);var discount=!!document.querySelector('.discount-coupon .remove, .discount-coupon .remove-coupon, .cart-table .discount');var target=eligible&&!discount&&missing>0&&missing<=1500?missing:0;var pool=catalog.filter(function(p){return !c.urls.has(p.url)&&!c.names.has(norm(p.name))&&p.price>=120&&allowed(p);}).sort(function(a,b){return rank(a)-rank(b);});var picks=[];['savory','sweet','fresh'].forEach(function(g){var p=pool.find(function(p){return p.group===g;});if(p)picks.push(p);});pool.forEach(function(p){if(picks.length<3&&!picks.includes(p))picks.push(p);});if(!picks.length){if(root)root.remove();return;}
  var signature=JSON.stringify([target, target?c.total:null, picks.slice(0,3).map(p=>[p.url,p.price])]);var layoutOwnsOrder=!!document.getElementById('jojo-checkout-layout-v25-cart');
   var attached=!!(root&&root.isConnected&&root.parentElement===c.table.parentElement);
   // When the checkout layout is active, accept its section order; do not rebuild just because it moved us.
   if(attached&&(layoutOwnsOrder||root.previousElementSibling===c.table)&&root.dataset.signature===signature)return;
   if(!root){root=node('section',null,'jojo-smart');}
   if(layoutOwnsOrder){
     if(!attached){var dish=c.table.parentElement.querySelector(':scope > .fvDoplnek-upsell');var anchor=dish&&(c.table.compareDocumentPosition(dish)&Node.DOCUMENT_POSITION_FOLLOWING)?dish:c.table;anchor.insertAdjacentElement('afterend',root);}
   }else if(root.previousElementSibling!==c.table){c.table.insertAdjacentElement('afterend',root);}
   // A move alone does not require replacing product cards or their event handlers.
   if(layoutOwnsOrder&&root.dataset.signature===signature&&root.firstChild)return;
   root.dataset.signature=signature;root.replaceChildren();root.append(node('h3','Doplňte své pohoštění'));
  if(target){root.append(node('p','Do hranice dopravy zdarma vám podle hodnoty zboží chybí '+money(missing)+'. Platí pro ověřenou zónu do 15 km; konečnou cenu potvrdí košík.','js-note'));var bar=node('div',null,'js-bar'),fill=node('span');fill.style.width=Math.min(100,c.total/LIMIT*100)+'%';bar.append(fill);root.append(bar);}else root.append(node('p','Tipy na další dobroty k vaší objednávce.','js-note'));
  var grid=node('div',null,'js-grid');picks.slice(0,3).forEach(function(p){var card=node('article',null,'js-product'),a=node('a');a.href=p.url;if(p.img){try{var u=new URL(p.img,location.origin);if(u.protocol==='https:'){var im=node('img');im.src=u.href;im.alt='';im.loading='lazy';a.append(im);}}catch(e){}}var info=node('div',null,'js-info');info.append(node('strong',p.name),node('div',money(p.price),'js-price'));a.append(info);card.append(a);var link=node('button','+ Přidat','js-detail');link.type='button';link.setAttribute('aria-label','Přidat do košíku: '+p.name);link.addEventListener('click',function(){add(p,link);});card.append(link);grid.append(card);});root.append(grid);}
  function schedule(){clearTimeout(timer);timer=setTimeout(render,180);}
  function init(){if(!/^\/(kosik|cart|objednavka\/kosik)\/?$/.test(location.pathname)&&!document.body.classList.contains('in-kosik')&&!document.querySelector('.cart-table, #cart-table'))return;if(/krok-[12]/.test(location.pathname))return;var css=node('style');css.textContent='.jojo-smart{box-sizing:border-box;width:100%;max-width:100%;margin:24px 0;padding:20px 0;border-top:1px solid #e8dce4;color:#292329}.jojo-smart h3{margin:0 0 4px;color:#4c1536;font-size:19px}.jojo-smart .js-note{margin:0 0 14px;font-size:13px;color:#666}.jojo-smart .js-grid{display:grid;grid-template-columns:1fr;gap:8px}.jojo-smart .js-product{display:flex;align-items:center;gap:12px;padding:8px 12px;border:1px solid #eee6eb;border-radius:9px;background:#fff;min-width:0}.jojo-smart .js-product>a:first-child{display:flex;align-items:center;gap:12px;flex:1;min-width:0;color:#292329;text-decoration:none}.jojo-smart .js-info{min-width:0;display:grid;gap:4px}.jojo-smart .js-info strong{font-size:13px;line-height:1.35;overflow-wrap:anywhere}.jojo-smart img{width:72px!important;height:60px!important;flex:0 0 72px;object-fit:cover;border-radius:6px}.jojo-smart .js-price{font-size:14px;font-weight:700;color:#4c1536}.jojo-smart button.js-detail,.jojo-smart button.js-detail:hover,.jojo-smart button.js-detail:visited{border:0;cursor:pointer;flex:none;display:inline-flex;align-items:center;justify-content:center;min-height:36px;padding:8px 15px;border-radius:6px;background:#4c1536;color:#fff!important;font-size:13px;font-weight:600;text-decoration:none}.jojo-smart button.js-detail:focus-visible{outline:2px solid #4c1536;outline-offset:3px}@media(max-width:480px){.jojo-smart .js-product{gap:8px;padding:8px}.jojo-smart img{width:54px!important;height:54px!important;flex-basis:54px}.jojo-smart button.js-detail{padding:8px 10px}}';document.head.append(css);fetch('/',{credentials:'same-origin'}).then(function(r){if(!r.ok)throw Error();return r.text();}).then(function(h){catalog=products(new DOMParser().parseFromString(h,'text/html'));console.info('[Jojo Smart Cart V9] produkty:',catalog.length);render();observedTable=document.querySelector('.cart-table');new MutationObserver(function(){var current=document.querySelector('.cart-table');if(current!==observedTable){observedTable=current;render();}else schedule();}).observe(document.body,{childList:true,subtree:true,characterData:true});document.addEventListener('change',schedule);window.addEventListener('pageshow',function(){busy=false;if(root){root.dataset.signature='';}schedule();});}).catch(function(e){console.warn('[Jojo Smart Cart] katalog nedostupný',e);});}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
