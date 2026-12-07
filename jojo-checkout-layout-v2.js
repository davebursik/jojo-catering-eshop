/* JOJO Checkout Layout V2 — opt-in, step 1 only, CSS-only grouping.
 * Requires JOJO Calendar V10. Does not move, clone or replace any form fields. */
(function () {
  'use strict';
  if (!/^\/objednavka\/krok-1\/?$/i.test(location.pathname)) return;
  try { if (sessionStorage.getItem('jojoCheckoutLayoutV2') !== '1') return; } catch (_) { return; }
  if (!window.CSS || !CSS.supports('selector(:has(+ *))')) return;
  const id = 'jojo-checkout-layout-v2';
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
  `;
  document.head.appendChild(style);
  console.info('[JOJO Checkout Layout V2] Testovací CSS aktivní.');
})();
