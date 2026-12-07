/* JOJO Checkout Layout V3 — opt-in, step 1 only, CSS-only grouping.
 * Requires JOJO Calendar V10. Does not move, clone or replace any form fields. */
(function () {
  'use strict';
  if (!/^\/objednavka\/krok-1\/?$/i.test(location.pathname)) return;
  try { if (sessionStorage.getItem('jojoCheckoutLayoutV3') !== '1') return; } catch (_) { return; }
  if (!window.CSS || !CSS.supports('selector(:has(+ *))')) return;
  const id = 'jojo-checkout-layout-v3';
  if (document.getElementById(id)) return;
  const style = document.createElement('style');
  style.id = id;
  style.textContent = `
    /* Apply only if shipping and calendar are actual adjacent siblings.
       If Shoptet changes its markup, retain the original layout. */
    .co-delivery-method:has(#order-shipping-methods):has(+ #jojo-calendar-preview-v7),
    .co-delivery-method:has(#order-shipping-methods) + #jojo-calendar-preview-v7 {
      box-sizing:border-box!important;
      width:100%!important; max-width:100%!important; min-width:0!important;
      background:#fff!important; box-shadow:none!important;
      border:1px solid #eadce4!important;
      padding:24px!important;
      font-family:Arial,Helvetica,sans-serif;
    }
    .co-delivery-method:has(#order-shipping-methods):has(+ #jojo-calendar-preview-v7) {
      margin:0!important; border-bottom:0!important; border-radius:16px 16px 0 0!important;
      padding-bottom:0!important;
    }
    .co-delivery-method:has(#order-shipping-methods) + #jojo-calendar-preview-v7 {
      margin:0 0 24px!important; border-top:0!important; border-radius:0 0 16px 16px!important;
      padding-top:20px!important;
    }
    .co-delivery-method:has(#order-shipping-methods):has(+ #jojo-calendar-preview-v7) > :is(h2,h3,h4) {
      color:#4c1536; font-family:Arial,Helvetica,sans-serif;
      font-size:clamp(20px,2.4vw,25px); font-weight:700; line-height:1.25;
      margin-top:0;
    }
    .co-delivery-method:has(#order-shipping-methods) + #jojo-calendar-preview-v7 .jc-heading {
      border-top:1px solid #eadce4; padding-top:20px;
      font-size:clamp(20px,2.4vw,25px); line-height:1.25; font-weight:700;
    }
    .co-delivery-method:has(#order-shipping-methods):has(+ #jojo-calendar-preview-v7) #order-shipping-methods {
      min-width:0; max-width:100%; margin-bottom:0;
    }
    @media(max-width:767px) {
      .co-delivery-method:has(#order-shipping-methods):has(+ #jojo-calendar-preview-v7),
      .co-delivery-method:has(#order-shipping-methods) + #jojo-calendar-preview-v7 {
        padding:12px!important;
      }
      .co-delivery-method:has(#order-shipping-methods):has(+ #jojo-calendar-preview-v7) {
        padding-bottom:0!important; border-radius:12px 12px 0 0!important;
      }
      .co-delivery-method:has(#order-shipping-methods) + #jojo-calendar-preview-v7 {
        padding-top:12px!important; border-radius:0 0 12px 12px!important;
        margin-bottom:16px!important;
      }
      .co-delivery-method:has(#order-shipping-methods) + #jojo-calendar-preview-v7 .jc-heading {
        padding-top:12px; font-size:20px;
      }
    }

    /* Keep the native DOM and selection order. Show the sequence visually. */
    .co-delivery-method:has(#order-shipping-methods):has(+ #jojo-calendar-preview-v7) > :is(h2,h3,h4,.order-delivery)::before,
    .co-delivery-method:has(#order-shipping-methods) + #jojo-calendar-preview-v7 .jc-heading::before {
      display:inline-flex; align-items:center; justify-content:center; vertical-align:middle;
      width:26px; height:26px; margin-right:9px; border-radius:50%;
      background:#f3e8ee; color:#4c1536; font:700 14px/1 Arial,sans-serif;
    }
    .co-delivery-method:has(#order-shipping-methods):has(+ #jojo-calendar-preview-v7) > :is(h2,h3,h4,.order-delivery)::before {content:"1";}
    .co-delivery-method:has(#order-shipping-methods) + #jojo-calendar-preview-v7 .jc-heading::before {content:"2";}
    .co-delivery-method:has(#order-shipping-methods) + #jojo-calendar-preview-v7 {margin-top:-8px!important; padding-top:28px!important;}
    /* Address field and its real button: a single aligned row, no absolute positioning. */
    #jojo-krok1-widget div:has(> input[id^="jojo-w"][id$="-input"]):has(> button[id^="jojo-w"][id$="-btn"]) {
      display:flex!important; align-items:stretch!important; gap:6px; min-width:0;
    }
    #jojo-krok1-widget input[id^="jojo-w"][id$="-input"] {
      flex:1 1 0%!important; width:0!important; min-width:0!important; height:46px!important;
      padding:10px 10px 10px 38px!important; margin:0!important; box-sizing:border-box!important;
    }
    #jojo-krok1-widget button[id^="jojo-w"][id$="-btn"] {
      position:static!important; inset:auto!important; flex:0 0 auto!important; float:none!important;
      display:flex!important; align-items:center!important; justify-content:center!important;
      height:46px!important; min-height:46px!important; padding:0 14px!important; margin:0!important;
      line-height:1.2!important; transform:none!important; box-sizing:border-box!important;
    }
    #jojo-krok1-widget div:has(> input[id^="jojo-w"][id$="-input"]) > span {
      top:23px!important;
    }
    @media(max-width:767px) {
      .co-delivery-method:has(#order-shipping-methods) + #jojo-calendar-preview-v7 {padding-top:20px!important;}
      #jojo-krok1-widget {padding:12px!important;}
      #jojo-krok1-widget div:has(> input[id^="jojo-w"][id$="-input"]):has(> button[id^="jojo-w"][id$="-btn"]) {flex-direction:column!important;}
      #jojo-krok1-widget input[id^="jojo-w"][id$="-input"] {flex:none!important; width:100%!important; font-size:16px!important;}
      #jojo-krok1-widget button[id^="jojo-w"][id$="-btn"] {width:100%!important;}
    }
  `;
  document.head.appendChild(style);
  console.info('[JOJO Checkout Layout V3] Testovací CSS aktivní.');
})();
