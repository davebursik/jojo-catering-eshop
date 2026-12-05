(function(){
 'use strict';
 if(window.__jojoClarityEvents)return;
 var path=location.pathname;
 if(/^\/(objednavka|klient|prihlaseni|registrace)(\/|$)/i.test(path)&&!/^\/objednavka\/krok-1\/?$/i.test(path))return;
 window.__jojoClarityEvents=true;
 function consent(){try{var c=document.cookie.split(';').map(function(s){return s.trim();}).find(function(s){return s.indexOf('CookiesConsent=')===0;});return !!c&&String(JSON.parse(decodeURIComponent(c.slice('CookiesConsent='.length))).consent||'').split(',').some(function(s){return s.trim()==='analytics';});}catch(e){return false;}}
 function send(name){try{if(!consent()||typeof window.clarity!=='function')return;window.clarity('event',name);if(window.__jojoClarityDebug===true)console.log('[JOJO CLARITY]',name);}catch(e){}}
 var events={ShoptetCartAddCartItem:'add_to_cart',ShoptetCartDeleteCartItem:'remove_from_cart',ShoptetCartSetCartItemAmount:'cart_quantity_change',JojoCateringSetOpened:'catering_set_open',JojoCateringSetAdded:'catering_set_add'};
 Object.keys(events).forEach(function(key){document.addEventListener(key,function(){send(events[key]);});});
 document.addEventListener('click',function(e){if(e.target instanceof Element&&e.target.closest('a[href^="tel:"]'))send('phone_click');},true);
})();
