(function () {
  'use strict';
  if (location.pathname.replace(/\/$/, '') !== '/cateringove-sety' || window.__jojoClaritySety) return;
  window.__jojoClaritySety = true;
  function consent() {
    try {
      var c = document.cookie.split(';').map(function(s){return s.trim();}).find(function(s){return s.indexOf('CookiesConsent=')===0;});
      return !!c && String(JSON.parse(decodeURIComponent(c.slice('CookiesConsent='.length))).consent || '').split(',').some(function(s){return s.trim()==='analytics';});
    } catch(e) { return false; }
  }
  function send(name, params, gaOnly) {
    if (!consent()) return;
    try { if (!gaOnly && typeof window.clarity === 'function') window.clarity('event', name); } catch(e) {}
    try {
      if (typeof window.gtag === 'function') window.gtag('event', name, Object.assign({send_to:'G-88EZCE3WXJ'}, params || {}));
      else if (Array.isArray(window.dataLayer)) {
        (function(){window.dataLayer.push(arguments);})('event', name, Object.assign({send_to:'G-88EZCE3WXJ'}, params || {}));
      }
    } catch(e) {}
    if (window.__jojoClarityDebug === true) console.log('[JOJO SETY]', name, params || {});
  }
  var viewed = false, selected = null;
  function view() {
    if (viewed || !consent() || typeof window.clarity !== 'function' || !document.getElementById('jojo-catering-sety')) return;
    viewed = true; send('catering_set_view');
  }
  view();
  var timer = setInterval(function(){view();if(viewed)clearInterval(timer);},1000);
  document.addEventListener('JojoCateringSetOpened', function(){
    // Existing events-v1 already sends catering_set_open to Clarity.
    send('catering_set_open', selected === null ? {} : {set_index:selected}, true);
  });
  document.addEventListener('JojoCateringSetAdded', function(){
    // Existing events-v1 already sends catering_set_add to Clarity.
    send('catering_set_add', selected === null ? {} : {set_index:selected}, true);
  });
  document.addEventListener('click', function(e){
    if (!(e.target instanceof Element)) return;
    var b=e.target.closest('button');
    if (!b || b.disabled) return;
    var d=b.dataset, host=b.closest('#jojo-catering-sety'), dialog=b.closest('#jcs-dialog[open]');
    if (!host && !dialog) return;
    if (host && 'open' in d) {selected=Number(d.open)+1;return;}
    if (host && 'cat' in d && b.getAttribute('aria-pressed')!=='true') send('catering_set_category',{category_index:Number(d.cat)+1});
    if ((host && 'guests' in d || dialog && 'n' in d) && b.getAttribute('aria-pressed')!=='true') send('catering_set_guests',{guest_count:Number(host?d.guests:d.n)});
    if (!dialog) return;
    var p=selected===null?{}:{set_index:selected};
    if ('tier' in d && b.getAttribute('aria-pressed')!=='true') send('catering_set_tier',Object.assign({},p,{tier:Number(d.tier)}));
    if ('plus' in d || 'minus' in d || 'remove' in d || 'extra' in d) {
      send('catering_set_customize',p);
      if ('remove' in d) send('catering_set_remove_item',p);
      if ('extra' in d) send('catering_set_add_extra',Object.assign({},p,{product_id:String(d.extra)}));
    }
    if ('buy' in d) send('catering_set_add_attempt',p);
  },true);
})();
