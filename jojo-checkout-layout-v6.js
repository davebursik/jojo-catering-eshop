/* JOJO Checkout Layout V6 — opt-in, checkout visual design. Step 1 grouping retained.
 * Requires JOJO Calendar V10. Does not move, clone or replace any form fields. */
(function () {
  'use strict';
  const step1 = /^\/objednavka\/krok-1\/?$/i.test(location.pathname);
  if (!/^\/(?:kosik|objednavka\/krok-[12])\/?$/i.test(location.pathname)) return;
  try { if (sessionStorage.getItem('jojoCheckoutLayoutV6') !== '1') return; } catch (_) { return; }
  if (!window.CSS || !CSS.supports('selector(:has(+ *))')) return;
  const id = 'jojo-checkout-layout-v6';
  if (document.getElementById(id) || document.getElementById(id + '-design')) return;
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
    /* Only reorder a verified sibling group. No DOM moves: Mapy V30 owns it. */
    #order-shipping-methods:has(> #shipping-29):has(> #shipping-4):has(> #jojo-krok1-widget) {
      display:flex!important; flex-direction:column!important;
    }
    #order-shipping-methods:has(> #shipping-29):has(> #shipping-4) > #jojo-krok1-widget {
      order:10!important; margin:4px 0 0!important;
      border:1px solid #e5d7e0!important; border-radius:10px!important;
    }
    #order-shipping-methods:has(> #jojo-krok1-widget):has(> #shipping-4) > #shipping-29.jojo-courier-expanded {
      border-radius:10px!important; margin-bottom:10px!important;
    }
    /* Before address verification Mapy uses a notice outside the native list. */
    .co-delivery-method:has(> #jojo-kuryr-notice):has(> #jojo-krok1-widget):has(> #order-shipping-methods) {
      display:flex!important; flex-direction:column!important;
    }
    .co-delivery-method:has(> #jojo-kuryr-notice):has(> #order-shipping-methods) > #jojo-krok1-widget {
      order:10!important; margin:4px 0 0!important;
      border:1px solid #e5d7e0!important; border-radius:10px!important;
    }
    .co-delivery-method:has(> #jojo-krok1-widget):has(> #order-shipping-methods) > #jojo-kuryr-notice.jojo-courier-expanded {
      border-radius:10px!important; margin-bottom:10px!important;
    }
  `;
  if (step1) document.head.appendChild(style);
  // Change only the existing heading text, preserving its element and handlers.
  function updateHeading() {
    const box = document.querySelector('.co-delivery-method:has(#order-shipping-methods)');
    if (!box) return;
    const heading = box.querySelector(':scope > .order-delivery, :scope > h2, :scope > h3, :scope > h4');
    if (!heading) return;
    const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      if (/^\s*Zvolte způsob dopravy\s*$/.test(node.nodeValue)) {
        node.nodeValue = node.nodeValue.replace('Zvolte způsob dopravy', 'Jak si přejete objednávku převzít?');
        break;
      }
    }
  }
  if (step1) {
    updateHeading();
    new MutationObserver(updateHeading).observe(document.body, {childList:true, subtree:true});
  }
  const design = document.createElement('style');
  design.id = 'jojo-checkout-layout-v6-design';
  design.textContent = `
    body.jojo-checkout-v6 { --j6-wine:#4c1536; --j6-line:#eadce4; --j6-soft:#f7eff4; --j6-ink:#282127; }
    body.jojo-checkout-v6 :is(#content,.content-inner,.content-wrapper-in) { font-family:Arial,Helvetica,sans-serif; }
    body.jojo-checkout-v6 :is(#content,.content-inner,.content-wrapper-in) :is(h1,h2,h3,h4,label,input,select,textarea,button,.btn) { font-family:Arial,Helvetica,sans-serif; }
    body.jojo-checkout-v6 :is(.co-box,.cart-content,.cart-summary,.order-summary,.summary-wrapper,.cart-summary-inner,.recapitulation-wrapper,.co-summary) :is(h2,h3,h4) { color:var(--j6-wine); letter-spacing:-.02em; line-height:1.25; }
    body.jojo-checkout-v6 :is(#orderFormButton,.cart-content .next-step .btn-conversion,.cart-content .btn-conversion,.next-step .btn-conversion) { border-radius:10px!important; font-weight:700; letter-spacing:0; }
    body.jojo-checkout-v6 :is(#orderFormButton,.cart-content .btn-conversion,.next-step .btn-conversion):not(:disabled):not([aria-disabled=true]):not(.disabled) { background:var(--j6-wine)!important; border-color:var(--j6-wine)!important; color:white!important; }
    body.jojo-checkout-v6 :is(#orderFormButton,.cart-content .btn-conversion,.next-step .btn-conversion):focus-visible { outline:3px solid #bc849f; outline-offset:3px; }
    /* Do not override display, visibility or radio state of shipping/payment rows. */
    body.jojo-checkout-v6 :is(#order-shipping-methods,#order-billing-methods,#order-payment-methods,.co-payment-method,.co-billing-method) :is(.radio-wrapper,[id^="shipping-"],[id^="payment-"],[id^="billing-"]):has(input[type=radio]:checked) { background:var(--j6-soft)!important; box-shadow:inset 0 0 0 1px #d9becd; }
    body.jojo-checkout-v6 :is(#order-shipping-methods,#order-billing-methods,#order-payment-methods) :is(.radio-wrapper,[id^="shipping-"],[id^="payment-"],[id^="billing-"]):has(input[type=radio]:checked) > label,
    body.jojo-checkout-v6 :is(#order-shipping-methods,#order-billing-methods,#order-payment-methods) label:has(input[type=radio]:checked) { background-color:var(--j6-soft)!important; }
    body.jojo-checkout-v6 :is(#order-shipping-methods,#order-billing-methods,#order-payment-methods) input[type=radio] { accent-color:var(--j6-wine); }
    body.jojo-checkout-v6 :is(.co-box,.cart-content) :is(input[type=text],input[type=email],input[type=tel],input[type=password],select,textarea) { border-radius:8px; }
    body.jojo-checkout-v6 :is(.cart-summary,.order-summary,.summary-wrapper,.cart-summary-inner,.recapitulation-wrapper,.co-summary) { border-radius:12px; }
    body.jojo-checkout-v6 :is(.cart-summary,.order-summary,.recapitulation-wrapper,.co-summary) { background-color:#faf7f9; }
    body.jojo-checkout-v6-step1 .co-delivery-method:has(#order-shipping-methods):has(+ #jojo-calendar-preview-v7) { margin-top:12px!important; }
    body.jojo-checkout-v6-step1 :is(.co-payment-method,.co-billing-method,.co-delivery-method):has(:is(#order-billing-methods,#order-payment-methods)):not(:has(#order-shipping-methods)) { box-sizing:border-box; border:1px solid var(--j6-line); border-radius:16px; padding:24px; background:white; margin-top:16px; }
    body.jojo-checkout-v6-step1 :is(.co-payment-method,.co-billing-method,.co-delivery-method):has(:is(#order-billing-methods,#order-payment-methods)):not(:has(#order-shipping-methods)) > :is(h2,h3,h4,.order-payment,.order-billing) { color:var(--j6-wine); font-size:clamp(20px,2.4vw,25px); line-height:1.25; margin-top:0; }
    body.jojo-checkout-v6-step1 :is(.co-payment-method,.co-billing-method,.co-delivery-method):has(:is(#order-billing-methods,#order-payment-methods)):not(:has(#order-shipping-methods)) > :is(h2,h3,h4,.order-payment,.order-billing)::before { content:"3"; display:inline-flex; align-items:center; justify-content:center; vertical-align:middle; width:26px; height:26px; margin-right:9px; border-radius:50%; background:#f3e8ee; color:var(--j6-wine); font:700 14px/1 Arial,sans-serif; }
    @media(max-width:767px) {
      body.jojo-checkout-v6-step1 :is(.co-payment-method,.co-billing-method,.co-delivery-method):has(:is(#order-billing-methods,#order-payment-methods)):not(:has(#order-shipping-methods)) { padding:12px; border-radius:12px; }
      body.jojo-checkout-v6 :is(.co-box,.cart-content) :is(input[type=text],input[type=email],input[type=tel],input[type=password],select,textarea) { font-size:16px; }
      body.jojo-checkout-v6 :is(#orderFormButton,.cart-content .btn-conversion,.next-step .btn-conversion) { min-height:48px; }
    }

    /* V6: visual polish only. Native radio state is the sole selection signal. */
    body.jojo-checkout-v6-step1 :is(#order-shipping-methods,#order-billing-methods,#order-payment-methods) .radio-wrapper {
      border-radius:10px!important;
    }
    body.jojo-checkout-v6-step1 :is(#order-shipping-methods,#order-billing-methods,#order-payment-methods) .radio-wrapper:has(input[type=radio]:checked),
    body.jojo-checkout-v6-step1 :is(#order-shipping-methods,#order-billing-methods,#order-payment-methods) .radio-wrapper:has(input[type=radio]:checked) :is(label,.shipping-billing-name,.shipping-billing-price,.shipping-billing-info,.radio-content),
    body.jojo-checkout-v6-step1 :is(#order-shipping-methods,#order-billing-methods,#order-payment-methods) input[type=radio]:checked ~ label,
    body.jojo-checkout-v6-step1 :is(#order-shipping-methods,#order-billing-methods,#order-payment-methods) label:has(input[type=radio]:checked) {
      background-color:#f5eaf0!important;
      background-image:none!important;
    }
    body.jojo-checkout-v6-step1 :is(#order-shipping-methods,#order-billing-methods,#order-payment-methods) .radio-wrapper:has(input[type=radio]:checked) {
      box-shadow:inset 0 0 0 1px #d5b6c8!important;
    }
    body.jojo-checkout-v6-step1 :is(#order-shipping-methods,#order-billing-methods,#order-payment-methods) .radio-wrapper > label {border-radius:10px!important;}
    body.jojo-checkout-v6-step1 :is(#order-shipping-methods,#order-billing-methods,#order-payment-methods) .radio-wrapper:not(:has(input[type=radio]:checked)) {
      background-color:#f5f4f4!important;
      box-shadow:inset 0 0 0 1px #e8e3e6;
    }
    body.jojo-checkout-v6-step1 :is(#order-shipping-methods,#order-billing-methods,#order-payment-methods) .radio-wrapper:not(:has(input[type=radio]:checked)) > label {background-color:#f5f4f4!important;}
    body.jojo-checkout-v6-step1 :is(#order-shipping-methods,#order-billing-methods,#order-payment-methods) .radio-wrapper:focus-within {outline:2px solid #b98ba4;outline-offset:2px;}
    body.jojo-checkout-v6-step1 .co-delivery-method:has(#order-shipping-methods):has(+ #jojo-calendar-preview-v7) {margin-top:24px!important;}
    body.jojo-checkout-v6 :is(.cart-summary,.order-summary,.summary-wrapper,.cart-summary-inner,.recapitulation-wrapper,.co-summary) {background-color:#faf7f9;}
    body.jojo-checkout-v6 :is(.cart-summary,.order-summary,.summary-wrapper,.cart-summary-inner,.recapitulation-wrapper,.co-summary) :is(.price-final,.price-total,.price-with-vat) {color:#4c1536;}
    @media(max-width:767px) {
      body.jojo-checkout-v6-step1 .co-delivery-method:has(#order-shipping-methods):has(+ #jojo-calendar-preview-v7) {margin-top:12px!important;}
    }
  `;
  if (!document.getElementById(design.id)) document.head.appendChild(design);
  document.body.classList.add('jojo-checkout-v6');
  if (step1) document.body.classList.add('jojo-checkout-v6-step1');
  console.info('[JOJO Checkout Layout V6] Testovací CSS aktivní.');
})();
