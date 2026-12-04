/* JOJO Catering – mobile cart v3.0 | read-only Shoptet integration */
(() => {
  'use strict';
  if (document.getElementById('jojo-mobile-cart-v1')) return;
  const start = () => {
    if (document.getElementById('jojo-mobile-cart-v1') || document.body.classList.contains('type-product')) return;
    const mobile = matchMedia('(max-width: 767px)');
    const host = document.createElement('div');
    host.id = 'jojo-mobile-cart-v1';
    host.style.cssText = 'position:fixed;left:12px;right:12px;bottom:calc(10px + env(safe-area-inset-bottom, 0px));z-index:898;display:none;';
    const root = host.attachShadow({mode:'open'});
    root.innerHTML = `<style>
      :host-context(body.type-product){display:none!important}
      a{box-sizing:border-box;display:flex;align-items:center;gap:10px;min-height:60px;padding:8px 9px 8px 13px;background:#4C1536;color:#FFF9F2;border-radius:12px;text-decoration:none;font:inherit;box-shadow:0 4px 16px rgba(76,21,54,.18);animation:enter .2s ease-out;}
      a:focus-visible{outline:3px solid #ad7596;outline-offset:3px} svg{flex-shrink:0;stroke-linecap:round;stroke-linejoin:round} .summary{flex:1;min-width:0;line-height:1.15} small{display:block;font-size:11px;font-weight:400;color:#ead8e2;white-space:nowrap} strong{display:block;margin-top:3px;font-size:20px;font-weight:700;letter-spacing:-.4px;font-variant-numeric:tabular-nums;white-space:nowrap} .cta{display:flex;align-items:center;justify-content:center;gap:6px;min-height:42px;padding:0 12px;border-radius:8px;background:#FFF9F2;color:#4C1536;font-size:13px;font-weight:700;white-space:nowrap;transition:background .15s ease} a:active .cta{background:#eadce3} @media(max-width:350px){a{gap:7px;padding-left:9px} strong{font-size:18px} .cta{padding-inline:8px;font-size:12px;gap:4px} a>svg{width:20px} small{font-size:10px}} .pulse{animation:pulse .2s ease-out} @keyframes enter{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}} @keyframes pulse{from{opacity:.55}to{opacity:1}} @media(prefers-reduced-motion:reduce){a,.pulse{animation:none}} @media(max-width:767px){:host{max-width:600px;margin-inline:auto}} @media(min-width:768px){:host{display:none!important}}
    </style><a href="/kosik/"><svg width="23" height="26" viewBox="0 0 25 28" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M4 8h17l2 18H2zM8 10V6a4.5 4.5 0 0 1 9 0v4"/></svg><span class="summary" aria-live="polite"><small></small><strong></strong></span><span class="cta">Do košíku <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M2 8h11M8 3l5 5-5 5"/></svg></span></a>`;
    document.body.append(host);
    const link=root.querySelector('a'), summary=root.querySelector('.summary');
    let last='', state=null, frame=0;
    const hide=()=>{host.style.display='none';state=null;};
    function read(){
      if(typeof window.getShoptetDataLayer!=='function') return null;
      const items=window.getShoptetDataLayer('cart');
      const info=window.getShoptetDataLayer('cartInfo');
      if(!Array.isArray(items)||!items.length) return null;
      const count=items.reduce((s,p)=>s+Number(p.quantity),0);
      const raw=info?.getNoBillingShippingPrice?.withVat;
      const total=Number(raw), currency=window.getShoptetDataLayer('currency');
      if(!Number.isFinite(count)||count<=0||raw==null||raw===''||!Number.isFinite(total)||total<0||currency!=='CZK') return null;
      return {count,total,currency};
    }
    // Generic collision detection: no guessed Smart Cart or cookie selectors.
    function obstructed(){
      const w=innerWidth,h=innerHeight;
      if(window.visualViewport && window.visualViewport.height<h-150) return true;
      const x=[16,w/2,w-16], y=[h-20,h-45,h-65];
      for(const px of x) for(const py of y){
        for(const hit of document.elementsFromPoint(px,py)){
          if(hit===host||hit===document.body||hit===document.documentElement) continue;
          for(let el=hit;el&&el!==document.body;el=el.parentElement){
            if(el===host) break;
            const s=getComputedStyle(el);
            if(s.position==='fixed'||s.position==='sticky'||el.matches('dialog[open],[aria-modal="true"]')){
              const r=el.getBoundingClientRect();
              if(r.width>0&&r.height>0&&s.visibility!=='hidden'&&Number(s.opacity)>0&&r.bottom>h-75&&r.top<h-10) return true;
            }
          }
        }
      }
      return false;
    }
    function update(){
      frame=0;
      try{
        if(!mobile.matches||document.body.classList.contains('type-product')||document.getElementById('joj-sticky')||document.body.classList.contains('ordering-process')||/^\/(kosik|objednavka)(\/|$)/i.test(location.pathname)) return hide();
        const next=read(); if(!next||obstructed()) return hide();
        const key=next.count+'|'+next.total;
        if(key!==last){
          root.querySelector('small').textContent=new Intl.NumberFormat('cs-CZ').format(next.count)+' ks v košíku';
          root.querySelector('strong').textContent=new Intl.NumberFormat('cs-CZ',{style:'currency',currency:'CZK',minimumFractionDigits:0,maximumFractionDigits:2}).format(next.total);
          summary.classList.remove('pulse'); void summary.offsetWidth; summary.classList.add('pulse'); last=key;
        }
        state=next; host.style.display='block';
      }catch(e){hide();}
    }
    function schedule(){if(!frame) frame=requestAnimationFrame(update);}
    link.addEventListener('click',()=>{
      if(!state)return;
      if(Array.isArray(window.dataLayer)) window.dataLayer.push({event:'jojo_mobile_cart_click',jojo_cart_quantity:state.count,jojo_cart_value:state.total,jojo_cart_currency:state.currency});
    });
    ['ShoptetDataLayerUpdated','ShoptetCartUpdated','ShoptetDOMCartContentLoaded','ShoptetDOMCartCountUpdated'].forEach(name=>document.addEventListener(name,schedule));
    window.addEventListener('resize',schedule,{passive:true});
    window.addEventListener('scroll',schedule,{passive:true});
    window.addEventListener('pageshow',schedule);
    window.visualViewport?.addEventListener('resize',schedule);
    // Read-only fallback also catches custom AJAX integrations and overlay changes.
    setInterval(()=>{if(mobile.matches&&!document.hidden)schedule();},500);
    schedule();
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
