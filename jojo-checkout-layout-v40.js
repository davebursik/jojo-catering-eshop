/* JOJO Checkout Layout V40 — production candidate; pre-paint scroll preservation and quiet confirmations; V25 cart style ID retained for Smart Cart V7.
 * Base V29 — checkout visual design. Step 1 grouping retained.
 * Requires JOJO Calendar V10. Does not move, clone or replace any form fields. */
(function () {
  'use strict';
  const step1 = /^\/objednavka\/krok-1\/?$/i.test(location.pathname);
  if (!/^\/(?:kosik|objednavka\/krok-[12])\/?$/i.test(location.pathname)) return;
  if (!window.CSS || !CSS.supports('selector(:has(+ *))')) return;
  const id = 'jojo-checkout-layout-v25';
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
  design.id = 'jojo-checkout-layout-v10-design';
  design.textContent = `
    body.jojo-checkout-v10 { --j7-wine:#4c1536; --j7-line:#eadce4; --j7-soft:#f7eff4; --j7-ink:#282127; }
    body.jojo-checkout-v10 :is(#content,.content-inner,.content-wrapper-in) { font-family:Arial,Helvetica,sans-serif; }
    body.jojo-checkout-v10 :is(#content,.content-inner,.content-wrapper-in) :is(h1,h2,h3,h4,label,input,select,textarea,button,.btn) { font-family:Arial,Helvetica,sans-serif; }
    body.jojo-checkout-v10 :is(.co-box,.cart-content,.cart-summary,.order-summary,.summary-wrapper,.cart-summary-inner,.recapitulation-wrapper,.co-summary) :is(h2,h3,h4) { color:var(--j7-wine); letter-spacing:-.02em; line-height:1.25; }
    body.jojo-checkout-v10 :is(#orderFormButton,.cart-content .next-step .btn-conversion,.cart-content .btn-conversion,.next-step .btn-conversion) { border-radius:10px!important; font-weight:700; letter-spacing:0; }
    body.jojo-checkout-v10 :is(#orderFormButton,.cart-content .btn-conversion,.next-step .btn-conversion):not(:disabled):not([aria-disabled=true]):not(.disabled) { background:var(--j7-wine)!important; border-color:var(--j7-wine)!important; color:white!important; }
    body.jojo-checkout-v10 :is(#orderFormButton,.cart-content .btn-conversion,.next-step .btn-conversion):focus-visible { outline:3px solid #bc849f; outline-offset:3px; }
    /* Radio appearance only; actual checked state remains native. */
    body.jojo-checkout-v10 :is(#order-shipping-methods,#order-billing-methods,#order-payment-methods) input[type=radio] { accent-color:var(--j7-wine); }
    body.jojo-checkout-v10 :is(.co-box,.cart-content) :is(input[type=text],input[type=email],input[type=tel],input[type=password],select,textarea) { border-radius:8px; }
    body.jojo-checkout-v10 :is(.cart-summary,.order-summary,.summary-wrapper,.cart-summary-inner,.recapitulation-wrapper,.co-summary) { border-radius:12px; }
    body.jojo-checkout-v10 :is(.cart-summary,.order-summary,.recapitulation-wrapper,.co-summary) { background-color:#faf7f9; }
    body.jojo-checkout-v10-step1 .co-delivery-method:has(#order-shipping-methods):has(+ #jojo-calendar-preview-v7) { margin-top:12px!important; }
    body.jojo-checkout-v10-step1 :is(.co-payment-method,.co-billing-method,.co-delivery-method):has(:is(#order-billing-methods,#order-payment-methods)):not(:has(#order-shipping-methods)) { box-sizing:border-box; border:1px solid var(--j7-line); border-radius:16px; padding:24px; background:white; margin-top:16px; }
    body.jojo-checkout-v10-step1 :is(.co-payment-method,.co-billing-method,.co-delivery-method):has(:is(#order-billing-methods,#order-payment-methods)):not(:has(#order-shipping-methods)) > :is(h2,h3,h4,.order-payment,.order-billing) { color:var(--j7-wine); font-size:clamp(20px,2.4vw,25px); line-height:1.25; margin-top:0; }
    body.jojo-checkout-v10-step1 :is(.co-payment-method,.co-billing-method,.co-delivery-method):has(:is(#order-billing-methods,#order-payment-methods)):not(:has(#order-shipping-methods)) > :is(h2,h3,h4,.order-payment,.order-billing)::before { content:"3"; display:inline-flex; align-items:center; justify-content:center; vertical-align:middle; width:26px; height:26px; margin-right:9px; border-radius:50%; background:#f3e8ee; color:var(--j7-wine); font:700 14px/1 Arial,sans-serif; }
    @media(max-width:767px) {
      body.jojo-checkout-v10-step1 :is(.co-payment-method,.co-billing-method,.co-delivery-method):has(:is(#order-billing-methods,#order-payment-methods)):not(:has(#order-shipping-methods)) { padding:12px; border-radius:12px; }
      body.jojo-checkout-v10 :is(.co-box,.cart-content) :is(input[type=text],input[type=email],input[type=tel],input[type=password],select,textarea) { font-size:16px; }
      body.jojo-checkout-v10 :is(#orderFormButton,.cart-content .btn-conversion,.next-step .btn-conversion) { min-height:48px; }
    }

    /* Paint the complete method row, not its text. Exclude address widget. */
    body.jojo-checkout-v10-step1 :is(#order-shipping-methods,#order-billing-methods,#order-payment-methods) > :not(#jojo-krok1-widget):has(input[type=radio]) {
      --jojo-row-bg:#f5f4f4; --jojo-row-line:#e8e3e6;
      background:var(--jojo-row-bg)!important;
      border-radius:10px!important;
      box-shadow:inset 0 0 0 1px var(--jojo-row-line)!important;
    }
    body.jojo-checkout-v10-step1 :is(#order-shipping-methods,#order-billing-methods,#order-payment-methods) > :not(#jojo-krok1-widget):has(input[type=radio]:checked) {
      --jojo-row-bg:#f5eaf0; --jojo-row-line:#d5b6c8;
    }
    body.jojo-checkout-v10-step1 :is(#order-shipping-methods,#order-billing-methods,#order-payment-methods) > :not(#jojo-krok1-widget):has(input[type=radio]) :is(.radio-wrapper,label,.shipping-billing-name,.shipping-billing-price,.shipping-billing-info,.radio-content) {
      background-color:transparent!important; background-image:none!important;
    }
    body.jojo-checkout-v10-step1 :is(#order-shipping-methods,#order-billing-methods,#order-payment-methods) > :not(#jojo-krok1-widget):has(input[type=radio]) :is(.radio-wrapper,label) {
      border-radius:10px!important;
    }
    body.jojo-checkout-v10-step1 :is(#order-shipping-methods,#order-billing-methods,#order-payment-methods) > :not(#jojo-krok1-widget):has(input[type=radio]:focus-visible) {
      outline:2px solid #b98ba4; outline-offset:2px;
    }
    body.jojo-checkout-v10-step1 .co-delivery-method:has(#order-shipping-methods):has(+ #jojo-calendar-preview-v7) {margin-top:24px!important;}
    body.jojo-checkout-v10 :is(.cart-summary,.order-summary,.summary-wrapper,.cart-summary-inner,.recapitulation-wrapper,.co-summary) {background-color:#faf7f9;}
    body.jojo-checkout-v10 :is(.cart-summary,.order-summary,.summary-wrapper,.cart-summary-inner,.recapitulation-wrapper,.co-summary) :is(.price-final,.price-total,.price-with-vat) {color:#4c1536;}
    @media(max-width:767px) {
      body.jojo-checkout-v10-step1 .co-delivery-method:has(#order-shipping-methods):has(+ #jojo-calendar-preview-v7) {margin-top:12px!important;}
    }
    /* Shoptet uses span::before as a selection overlay. Keep native radio label::after. */
    body.jojo-checkout-v10-step1 :is(#order-shipping-methods,#order-billing-methods) > .radio-wrapper.active span::before {
      background-color:transparent!important;
    }
  `;
  if (!document.getElementById(design.id)) document.head.appendChild(design);
  document.body.classList.add('jojo-checkout-v10');
  if (step1) document.body.classList.add('jojo-checkout-v10-step1');

  // Step 2: visual enhancement only. No field moves, value changes or submit hooks.
  if (/^\/objednavka\/krok-2\/?$/i.test(location.pathname)) {
    document.body.classList.add('jojo-checkout-v10-step2');
    const css = document.createElement('style');
    css.id = 'jojo-checkout-v10-step2-css';
    css.textContent = `
      .jojo-checkout-v10-step2 #checkoutContent :is(.co-contact-information,.co-billing-address,.co-box-additional,.co-shipping-address,.stay-in-touch) {box-sizing:border-box; border:1px solid #eadce4; border-radius:16px; padding:24px; margin:0 0 20px; background:#fff; min-width:0;}
      .jojo-checkout-v10-step2 #checkoutContent .co-billing-address > .box {padding:0; margin:0; background:transparent; border:0; box-shadow:none;}
      .jojo-checkout-v10-step2 #checkoutContent :is(.co-contact-information,.co-billing-address,.co-shipping-address) h2 {font-size:clamp(20px,2.4vw,25px); margin:0 0 20px; color:#4c1536; font-weight:700;}
      .jojo-checkout-v10-step2 #checkoutContent .form-group--inline {min-width:0; margin-bottom:14px;}
      .jojo-checkout-v10-step2 #checkoutContent .form-group--inline > .form-control-wrapper {width:100%; max-width:none; min-width:0; float:none;}
      .jojo-checkout-v10-step2 #checkoutContent .form-group--inline > label {width:auto; max-width:100%; float:none; text-align:left;}
      .jojo-checkout-v10-step2 #checkoutContent .form-control-wrapper :is(input.form-control:not([type=hidden]),select.form-control,textarea.form-control) {box-sizing:border-box; width:100%; max-width:100%; min-width:0; border:1px solid #ded5db; border-radius:8px; background:#fff; color:#282127;}
      .jojo-checkout-v10-step2 #checkoutContent .form-control-wrapper :is(input.form-control:not([type=hidden]),select.form-control) {min-height:44px;}
      .jojo-checkout-v10-step2 #checkoutContent .form-control-wrapper :is(input,select,textarea):focus-visible {outline:2px solid #b98ba4; outline-offset:1px;}
      .jojo-checkout-v10-step2 #checkoutContent .phone-combined-input {display:flex; align-items:center; gap:8px; width:100%; min-width:0;}
      .jojo-checkout-v10-step2 #checkoutContent .phone-combined-input .js-phone-code {flex:0 0 auto; max-width:105px;}
      .jojo-checkout-v10-step2 #checkoutContent .phone-combined-input #phone {flex:1 1 0; width:0; min-width:0;}
      .jojo-checkout-v10-step2 #checkoutContent .mehub-bonus-checkout-container {border:1px solid #eadce4; border-radius:12px; padding:14px 18px; margin:0 0 20px; background:#faf6f8;}
      .jojo-checkout-v10-step2 #checkoutContent .mehub-bonus-checkout-inner-container h4 {margin:0 0 10px; font-size:17px; line-height:1.3;}
      .jojo-checkout-v10-step2 #checkoutContent .mehub-bonus-checkout-inner-container {margin:0; padding:0;}
      .jojo-checkout-v10-step2 #checkoutContent .jojo-v10-field-grid {display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:0 16px; align-items:start;}
      .jojo-checkout-v10-step2 #checkoutContent .jojo-v10-field-grid > * {grid-column:1/-1; min-width:0;}
      .jojo-checkout-v10-step2 #checkoutContent .jojo-v10-field-grid > .jojo-v10-half {grid-column:auto; width:auto; max-width:100%;}
      /* Do not hide country/region containers: they also contain submitted hidden values. */
      .jojo-checkout-v10-step2 #checkoutContent .form-group:has(> #billCountryIdInput) > .js-location--hidden,
      .jojo-checkout-v10-step2 #checkoutContent .form-group:has(> #billRegionIdInput) > .js-location--hidden {display:none!important;}
      .jojo-checkout-v10-step2 .jojo-v10-term-summary {padding:12px; margin:12px 0; border:1px solid #eadce4; border-radius:8px; background:#f8f2f5; color:#4c1536; font:600 14px/1.5 Arial,sans-serif;}
      @media(max-width:767px) {
        .jojo-checkout-v10-step2 #checkoutContent :is(.co-contact-information,.co-billing-address,.co-box-additional,.co-shipping-address,.stay-in-touch) {padding:14px; border-radius:12px; margin-bottom:14px;}
        .jojo-checkout-v10-step2 #checkoutContent .jojo-v10-field-grid {grid-template-columns:minmax(0,1fr); gap:0;}
        .jojo-checkout-v10-step2 #checkoutContent .jojo-v10-field-grid > .jojo-v10-half {grid-column:1/-1;}
      }
      /* V10: compact step 2; retain native DOM, field values and validation. */
      .jojo-checkout-v10-step2 #checkoutContent .phone-combined-input {display:flex!important; width:100%!important; max-width:none!important; gap:8px; align-items:center;}
      .jojo-checkout-v10-step2 #checkoutContent .phone-combined-input #phone {flex:1 1 0%!important; width:0!important; max-width:none!important; min-width:0!important; margin:0!important;}
      .jojo-checkout-v10-step2 #checkoutContent .phone-combined-input .js-phone-code {flex:0 0 auto; max-width:110px;}
      .jojo-checkout-v10-step2 #checkoutContent .form-control-wrapper :is(input.form-control:not([type=hidden]),select.form-control,textarea.form-control) {font-size:15px;}
      .jojo-checkout-v10-step2 #checkoutContent .form-group--inline {margin-bottom:10px;}
      .jojo-checkout-v10-step2 #checkoutContent .mehub-bonus-checkout-container {padding:16px 20px!important; background:#faf6f8!important;}
      .jojo-checkout-v10-step2 #checkoutContent .mehub-bonus-checkout-inner-container h4 {background:transparent!important; color:#4c1536!important; border:0!important; box-shadow:none!important; padding:0!important; margin:0 0 8px!important; text-align:left!important; min-height:0!important; height:auto!important;}
      .jojo-checkout-v10-step2 #checkoutContent .mehub-bonus-checkout-inner-container :is(.alert,.alert-info,.message,.message-info) {background:transparent!important; border:0!important; box-shadow:none!important; color:#4c1536!important; margin:0!important; padding:4px 0!important; min-height:0!important;}
      .jojo-checkout-v10-step2 #checkoutContent .co-box-additional .stay-in-touch {padding:0!important; border:0!important; box-shadow:none!important; border-radius:0!important; margin:8px 0 0!important; background:transparent!important;}
      .jojo-checkout-v10-step2 #checkoutContent .co-billing-address .form-group:has(> #billCountryIdInput),
      .jojo-checkout-v10-step2 #checkoutContent .co-billing-address .form-group:has(> #billRegionIdInput) {margin:4px 0!important; font-size:13px;}
      .jojo-checkout-v10-step2 #checkoutContent .co-billing-address .form-group:has(> #billCountryIdInput) > label,
      .jojo-checkout-v10-step2 #checkoutContent .co-billing-address .form-group:has(> #billRegionIdInput) > label {margin-bottom:4px!important;}
      @media(min-width:768px) {
        .jojo-checkout-v10-step2 #checkoutContent .jojo-v10-address-grid {grid-template-columns:repeat(12,minmax(0,1fr));}
        .jojo-checkout-v10-step2 #checkoutContent .jojo-v10-address-grid > .jojo-v10-street {grid-column:span 9;}
        .jojo-checkout-v10-step2 #checkoutContent .jojo-v10-address-grid > .jojo-v10-house {grid-column:span 3;}
        .jojo-checkout-v10-step2 #checkoutContent .jojo-v10-address-grid > .jojo-v10-city {grid-column:span 6;}
        .jojo-checkout-v10-step2 #checkoutContent .jojo-v10-address-grid > .jojo-v10-district {grid-column:span 3;}
        .jojo-checkout-v10-step2 #checkoutContent .jojo-v10-address-grid > .jojo-v10-zip {grid-column:span 3;}
      }
      @media(max-width:767px) {
        .jojo-checkout-v10-step2 #checkoutContent .form-control-wrapper :is(input.form-control:not([type=hidden]),select.form-control,textarea.form-control) {font-size:16px;}
        .jojo-checkout-v10-step2 #checkoutContent .mehub-bonus-checkout-container {padding:12px!important;}
      }
      /* V12: hide technical region only when submitted value is present. */
      .jojo-checkout-v10-step2 #checkoutContent .jojo-v12-region {display:none!important;}
      .jojo-checkout-v10-step2 #checkoutContent .jojo-v12-delivery-row {display:none!important;}
      .jojo-checkout-v10-step2 #checkoutContent .jojo-v12-company-grid {display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 16px;}
      .jojo-checkout-v10-step2 #checkoutContent .jojo-v12-company-grid > * {grid-column:1/-1;min-width:0;}
      .jojo-checkout-v10-step2 #checkoutContent .jojo-v12-company-grid > .jojo-v12-company-half {grid-column:auto;min-width:0;width:auto;}
      .jojo-checkout-v10-step2 #checkoutContent .jojo-v12-optional {font-weight:400;color:#735e68;}
      .jojo-checkout-v10-step2 #checkoutContent .mehub-bonus-checkout-container:has(.jojo-v11-guest-info) {padding:12px 18px!important;}
      @media(max-width:767px) {.jojo-checkout-v10-step2 #checkoutContent .jojo-v12-company-grid {grid-template-columns:minmax(0,1fr);gap:0;}.jojo-checkout-v10-step2 #checkoutContent .jojo-v12-company-grid > .jojo-v12-company-half {grid-column:1/-1;}}
      .jojo-checkout-v10-step2 #checkoutContent .co-shipping-address.jojo-v13-confirmed {display:none!important;}
      .jojo-checkout-v10-step2 #checkoutContent .jojo-v13-region {display:none!important;}
      /* V14: known informational credit panel only; retain dynamic controls. */
      .jojo-checkout-v10-step2 #checkoutContent .mehub-bonus-checkout-container .jojo-v11-guest-info {border-radius:8px; overflow-wrap:anywhere;}
      /* V11: step 2 cosmetic polish only. */
      .jojo-checkout-v10-step2 #checkoutContent .co-contact-information > .form-group:has(> p.label):has(a.login-button) {
        display:flex!important; flex-direction:row!important; flex-wrap:wrap; align-items:center; gap:4px 8px; margin:0 0 16px!important;
      }
      .jojo-checkout-v10-step2 #checkoutContent .co-contact-information > .form-group:has(> p.label):has(a.login-button) > p.label {
        width:auto!important; flex:0 0 auto!important; padding:0!important; margin:0!important; font-size:14px; color:#735e68;
      }
      .jojo-checkout-v10-step2 #checkoutContent .co-contact-information a.login-button {margin:0!important; font-size:14px;}
      .jojo-checkout-v10-step2 #checkoutContent .co-billing-address :is(.form-group:has(> #billCountryIdInput),.form-group:has(> #billRegionIdInput)) {gap:4px; padding:0!important; margin:4px 0!important;}
      .jojo-checkout-v10-step2 #checkoutContent .co-billing-address :is(.form-group:has(> #billCountryIdInput),.form-group:has(> #billRegionIdInput)) > :is(p,label) {margin:0 0 4px!important; padding:0!important;}
      .jojo-checkout-v10-step2 #checkoutContent .co-billing-address :is(.form-group:has(> #billCountryIdInput),.form-group:has(> #billRegionIdInput)) > :is(div,p):not(.js-location--hidden) {margin-top:0!important; margin-bottom:0!important;}
      .jojo-checkout-v10-step2 #checkoutContent .mehub-bonus-checkout-container .jojo-v11-guest-info {background:transparent!important; color:#4c1536!important; border:0!important; box-shadow:none!important; padding:4px 0!important; margin:0!important; min-height:0!important; height:auto!important; line-height:1.55!important;}
      .jojo-checkout-v10-step2 #checkoutContent .mehub-bonus-checkout-container .jojo-v11-guest-info :is(p,span,strong,b) {color:inherit!important; background-color:transparent!important;}
      .jojo-checkout-v10-step2 #checkoutContent .mehub-bonus-checkout-container .jojo-v11-guest-info p {margin:0 0 4px!important;}
      .jojo-checkout-v10-step2 #checkoutContent .mehub-bonus-checkout-container:has(.jojo-v11-guest-info) {padding:14px 18px!important;}
      @media(max-width:767px) { .jojo-checkout-v10-step2 #checkoutContent .mehub-bonus-checkout-container:has(.jojo-v11-guest-info) {padding:12px!important;} }
      /* V16: native validation messages follow the field in normal flow. */
      .jojo-checkout-v10-step2 #checkoutContent .form-control-wrapper.js-validated-element-wrapper > .js-validator-msg.msg-error {
        position:static!important; inset:auto!important; transform:none!important;
        translate:none!important; float:none!important; box-sizing:border-box!important;
        width:auto!important; max-width:100%!important; min-width:0!important;
        margin:4px 0 8px!important; padding:6px 9px!important;
        border:1px solid #e8b5b5!important; border-radius:6px!important;
        background:#fff5f5!important; color:#a51d24!important;
        font:400 13px/1.45 Arial,Helvetica,sans-serif!important;
        white-space:normal!important; overflow-wrap:anywhere!important;
        text-align:left!important; box-shadow:none!important;
      }
      .jojo-checkout-v10-step2 #checkoutContent .form-control-wrapper.js-validated-element-wrapper > .js-validator-msg.msg-error::before,
      .jojo-checkout-v10-step2 #checkoutContent .form-control-wrapper.js-validated-element-wrapper > .js-validator-msg.msg-error::after {content:none!important;}
    `;
    document.head.appendChild(css);
    let deliveryValidationRequested = false;
    function decorateStep2() {
      const root=document.getElementById('checkoutContent'); if(!root) return;
      // Only style the known guest credit message, not balances, errors or controls.
      root.querySelectorAll('.mehub-bonus-checkout-container').forEach(bonus => {
        const candidates = [...bonus.querySelectorAll('div,p')].filter(el => {
          const text = el.textContent.replace(/\s+/g,' ').trim();
          return /^(?:Pro použití anebo získání kreditů se prosím přihlaste nebo zadejte email\.|Stav Vašeho bodového konta\s*Pro použití kreditů na objednávce se musíte přihlásit|Bohužel Vás nemůžeme zařadit do bonusového programu bez registrace\.)/i.test(text) &&
            !el.querySelector('input,select,textarea,button,iframe,[role="alert"],form') &&
            !el.querySelector('h2,h3,h4');
        });
        bonus.querySelectorAll('.jojo-v11-guest-info').forEach(el => {if(!candidates.includes(el)) el.classList.remove('jojo-v11-guest-info');});
        candidates.forEach(el => el.classList.add('jojo-v11-guest-info'));
      });
      function pair(a,b) {
        const x=root.querySelector('#'+a)?.closest('.form-group');
        const y=root.querySelector('#'+b)?.closest('.form-group');
        // Only pair existing adjacent siblings; never rearrange tab or DOM order.
        if(!x||!y||x.parentElement!==y.parentElement||x.nextElementSibling!==y) return;
        x.parentElement.classList.add('jojo-v10-field-grid');
        x.classList.add('jojo-v10-half'); y.classList.add('jojo-v10-half');
      }
             // Keep region values in the form. Never hide an unresolved or invalid region.
       root.querySelectorAll('.form-group:has(#billRegionId),.form-group:has(#deliveryRegionId)').forEach(g=>{
         const select=g.querySelector('select');
         const hidden=g.querySelector('input[type=hidden]');
         const valid=!!((hidden && !hidden.disabled && hidden.name && hidden.value && (!select || !select.value || select.value===hidden.value)) || (select && !select.disabled && select.name && select.value));
         g.classList.toggle('jojo-v12-region',valid && !g.querySelector('.js-validation-error,[aria-invalid="true"]'));
       });
       // Do not conceal recipient name or optional recipient company: Mapy does not own those fields.
       let checkout; try {checkout=JSON.parse(sessionStorage.getItem('jojo_checkout_delivery_v26')||'null');} catch(_) {}
       const comp=checkout?.delivery?.components;
       const fields={deliveryStreet:'street',deliveryHouseNumber:'houseNumber',deliveryCity:'city',deliveryZip:'zip'};
       const entries=Object.entries(fields).map(([id,key])=>({el:root.querySelector('#'+id),expected:comp?.[key]}));
       const confirmed=checkout?.courier===true && !!checkout?.delivery?.zone && !!root.querySelector('#another-shipping:checked') && entries.every(({el,expected})=>el && el.name && !el.disabled && el.readOnly && expected && el.value===expected);
       // Keep individual fields available if the complete section cannot be concealed.
       // Only conceal the shipping section when all mandatory fields are populated.
       // Mapy V30 remains responsible for the address and shipping price.
       const shipping=root.querySelector('.co-shipping-address');
       const recipient=root.querySelector('#deliveryFullName');
       const customer=root.querySelector('#billFullName');
       if(shipping){
         const error=shipping.querySelector('.js-validation-error,[aria-invalid="true"],.has-error');
         // V17: the verified courier flow uses the contact name as the recipient.
         // Mapy V30 normally synchronizes it, but a restored name can be stale
         // when its jojoAutoName marker was lost. Repair only that one field.
         const customerName=customer?.value.trim()||'';
         const extra=['deliveryDistrict','deliveryCompany'].some(id=>root.querySelector('#'+id)?.value.trim());
         if(confirmed && !extra && recipient && customer && recipient.name &&
            !recipient.disabled && !recipient.readOnly && !customer.disabled &&
            recipient.form && recipient.form===customer.form && shipping.contains(recipient) &&
            !shipping.contains(customer) && customer.getClientRects().length &&
            document.activeElement!==recipient && customerName &&
            (!customer.validity || customer.validity.valid) && recipient.value.trim()!==customerName) {
           recipient.value=customerName;
           recipient.dispatchEvent(new Event('input',{bubbles:true}));
           recipient.dispatchEvent(new Event('change',{bubbles:true}));
           // Mapy clears this marker on external input; restore it only after events
           // and only if the synchronized field still holds the intended value.
           if(recipient.value===customerName) recipient.dataset.jojoAutoName=customerName;
         }
         const recipientName=recipient?.value.trim()||'';
         const sameName=!!(recipient && customer && recipient.name && !recipient.disabled && customerName && recipientName===customerName);
         const waitingForName=!!(recipient && customer && recipient.name && !recipient.disabled && !customer.disabled && customer.getClientRects().length && !customerName && !deliveryValidationRequested);
         const missing=[...shipping.querySelectorAll('input,select,textarea')].some(el=>!el.disabled && (el.required||el.classList.contains('js-validate-required')) && !(el===recipient && waitingForName) && (!String(el.value||'').trim() || (el.validity && !el.validity.valid)));
         shipping.classList.toggle('jojo-v13-confirmed',!!(confirmed && (sameName || waitingForName) && !missing && !error && !extra && !shipping.contains(document.activeElement)));
         // Hide only the static region display, not an interactive region control.
         shipping.querySelectorAll('.form-group').forEach(g=>{
           const label=[...g.children].find(el=>/^(LABEL|P)$/.test(el.tagName)&&el.textContent.trim()==='Region');
           const staticRegion=!!label && /Jojo rozvoz/i.test(g.textContent) && !g.querySelector('select:not(:disabled),input:not([type=hidden]):not(:disabled),textarea:not(:disabled),.js-validation-error,[aria-invalid="true"]');
           g.classList.toggle('jojo-v13-region',!!(confirmed && staticRegion));
         });
       }
       const ic=root.querySelector('#companyId')?.closest('.form-group'), dic=root.querySelector('#vatId')?.closest('.form-group');
       if(ic && dic && ic.parentElement===dic.parentElement && ic.nextElementSibling===dic && !ic.parentElement.classList.contains('jojo-v10-field-grid')) {
         ic.parentElement.classList.add('jojo-v12-company-grid');ic.classList.add('jojo-v12-company-half');dic.classList.add('jojo-v12-company-half');
       }
       const district=root.querySelector('#billDistrict');
       const districtLabel=district?.closest('.form-group')?.querySelector('label');
       if(districtLabel && !district.required && !district.classList.contains('js-validate-required') && !districtLabel.querySelector('.jojo-v12-optional')) {
         const span=document.createElement('span');span.className='jojo-v12-optional';span.textContent=' (nepovinné)';districtLabel.appendChild(span);
       }
pair('email','phone'); pair('billStreet','billHouseNumber'); pair('billCity','billDistrict');
      // Compact address rows only when all five groups are consecutive siblings.
      // Keep visual and keyboard order identical: street, house, city, district, ZIP.
      const addressIds=['billStreet','billHouseNumber','billCity','billDistrict','billZip'];
      const groups=addressIds.map(id=>root.querySelector('#'+id)?.closest('.form-group'));
      if(groups.every(Boolean) && groups.every((g,i)=>g.parentElement===groups[0].parentElement && (!i||groups[i-1].nextElementSibling===g))) {
        groups[0].parentElement.classList.add('jojo-v10-address-grid');
        ['street','house','city','district','zip'].forEach((name,i)=>groups[i].classList.add('jojo-v10-'+name));
      }

      // Read the calendar's existing session state without modifying it.
      let t; try {t=JSON.parse(sessionStorage.getItem('jojoCalendarTermV7')||'null');} catch(_) {return;}
      if(!t||!/^\d{4}-\d{2}-\d{2}$/.test(t.date)||! /^(?:0[89]|1[0-9]):00 - (?:09|1[0-9]|20):00$/.test(t.time)) return;
      const d=new Date(t.date+'T00:00:00Z'); if(!Number.isFinite(d.getTime())||d.toISOString().slice(0,10)!==t.date) return;
      const heading=[...document.querySelectorAll('h2,h3,h4')].find(h=>h.textContent.trim()==='Rekapitulace objednávky');
      if(!heading||heading.closest('#checkoutContent')) return;
      let info=heading.parentElement.querySelector(':scope > .jojo-v10-term-summary');
      const label='Vybraný termín: '+new Intl.DateTimeFormat('cs-CZ',{weekday:'long',day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(d)+' · '+t.time;
      if(!info){info=document.createElement('div');info.className='jojo-v10-term-summary';heading.insertAdjacentElement('afterend',info);}
      if(info.textContent!==label)info.textContent=label;
    }
    decorateStep2();
    let pending=false;
    function scheduleStep2(){if(pending)return;pending=true;requestAnimationFrame(()=>{pending=false;decorateStep2();});}
    // Reveal the original controls when native validation requests them.
    document.addEventListener('invalid',e=>{
      const section=e.target.closest?.('.co-shipping-address');
      if(section || e.target.id==='billFullName') {
        deliveryValidationRequested=true;
        document.querySelectorAll('.co-shipping-address.jojo-v13-confirmed').forEach(el=>el.classList.remove('jojo-v13-confirmed'));
        scheduleStep2();
      }
    },true);
    document.addEventListener('click',e=>{
      if(e.target.closest?.('#orderFormButton')) {deliveryValidationRequested=true;decorateStep2();}
    },true);
    document.addEventListener('submit',e=>{
      if(e.target.querySelector?.('#billFullName')) {deliveryValidationRequested=true;decorateStep2();}
    },true);
    window.addEventListener('pageshow',scheduleStep2);
    document.addEventListener('focusout',scheduleStep2);
    document.addEventListener('change',scheduleStep2);
    document.addEventListener('input',scheduleStep2);
    [300,1000,2500,3000].forEach(ms=>setTimeout(scheduleStep2,ms));
    new MutationObserver(()=>{if(pending)return;pending=true;requestAnimationFrame(()=>{pending=false;decorateStep2();});}).observe(document.body,{childList:true,subtree:true});
  }
  // V25: merge the two verified native tooltip CSS fixes; no event changes.
  const tooltipStyle = document.createElement('style');
  tooltipStyle.id = id + '-tooltips';
  tooltipStyle.textContent = `
    body.in-krok-1 .question-tooltip {
      position: relative !important;
      width: 20px !important;
      height: 20px !important;
      max-width: 20px !important;
      max-height: 20px !important;
      flex: 0 0 20px !important;
      padding: 0 !important;
      box-sizing: border-box !important;
    }
    body.in-krok-1 .question-tooltip::before,
    body.in-krok-1 .question-tooltip::after {
      pointer-events: none !important;
    }
    body.in-krok-2 .question-tooltip {
      display: inline-flex !important;
      align-items: center !important;
      justify-content: center !important;
      width: 20px !important;
      height: 20px !important;
      flex: 0 0 20px !important;
      vertical-align: middle !important;
      margin: 0 0 0 6px !important;
    }
    body.in-krok-2 .form-control-wrapper:has(> .form-group-tooltip) {
      position: relative;
    }
    body.in-krok-2 .form-control-wrapper > .form-group-tooltip {
      position: absolute !important;
      right: 12px !important;
      top: 10px !important;
      margin: 0 !important;
    }
    body.in-krok-2 .form-control-wrapper:has(> .form-group-tooltip) input {
      padding-right: 42px !important;
    }
    body.in-krok-2 .tooltip {
      max-width: calc(100vw - 24px) !important;
    }
  `;
  document.head.appendChild(tooltipStyle);
  // V25: cart styling and conditional dish visibility using native controls.
  if (/^\/kosik\/?$/i.test(location.pathname)) {
    const cartStyle = document.createElement('style');
    cartStyle.id = id + '-cart';
    cartStyle.textContent = `
      body.in-kosik .cart-content > :is(.cart-table,.jojo-smart,.mehub-bonus-cart-container,.fvDoplnek-upsell) {
        border:1px solid #eadce4!important; border-radius:14px!important;
        box-sizing:border-box; margin:0 0 20px!important; background:#fff;
        max-width:100%; min-width:0;
      }
      body.in-kosik .cart-content > :is(.jojo-smart,.mehub-bonus-cart-container,.fvDoplnek-upsell) {padding:20px!important;}
      body.in-kosik .cart-table {border-collapse:separate!important; border-spacing:0!important;}
      body.in-kosik .cart-table td {border-color:#eadce4!important;}
      body.in-kosik .cart-table tbody tr:last-child td {border-bottom:0!important;}
      body.in-kosik .cart-table td img {border-radius:8px;}
      body.in-kosik .cart-table .quantity :is(.increase,.decrease) {min-width:24px; min-height:24px; border-radius:5px;}
      body.in-kosik .cart-table .amount {border-color:#eadce4!important; border-radius:7px!important;}
      body.in-kosik .cart-content > .jojo-smart h3,
      body.in-kosik .mehub-bonus-cart-container h4,
      body.in-kosik .fvDoplnek-upsell > h4 {color:#4c1536!important; font-size:19px!important; font-weight:700!important; line-height:1.35; margin:0 0 12px!important;}
      body.in-kosik .jojo-smart .js-grid {gap:8px;}
      body.in-kosik .jojo-smart .js-product {border-color:#eadce4!important; border-radius:9px!important;}
      body.in-kosik .cart-content > .mehub-bonus-cart-container {background:#faf6f8!important;}
      body.in-kosik .fvDoplnek-upsell .fvDoplnek-variants {margin:8px 0 14px;}
      body.in-kosik .fvDoplnek-upsell .fvDoplnek-variant {
        box-sizing:border-box; border:1px solid #eadce4!important; border-radius:9px!important;
        padding:12px!important; margin:6px 0!important; background:#fff; line-height:1.5;
      }
      body.in-kosik .fvDoplnek-upsell .fvDoplnek-variant:has(.fvDoplnek-variant-checkbox:checked) {background:#f5eaf0!important; border-color:#c99eb8!important;}
      body.in-kosik .fvDoplnek-upsell .fvDoplnek-variant-checkbox {accent-color:#4c1536; vertical-align:middle;}
      body.in-kosik .sidebar-in-cart > :is(.summary-wrapper,.checkout-box-wrapper) {border-radius:12px!important;}
      @media(max-width:767px) {
        body.in-kosik .cart-content > :is(.jojo-smart,.mehub-bonus-cart-container,.fvDoplnek-upsell) {padding:12px!important; margin-bottom:14px!important;}
        body.in-kosik .cart-content > .cart-table {border-radius:10px!important;}
        body.in-kosik .cart-content > .jojo-smart h3,
        body.in-kosik .mehub-bonus-cart-container h4,
        body.in-kosik .fvDoplnek-upsell > h4 {font-size:17px!important;}
        body.in-kosik .fvDoplnek-upsell .fvDoplnek-variant {padding:10px!important; overflow-wrap:anywhere;}
      }

      /* V25: cart spacing and full-width native service options. */
      body.in-kosik .cart-content > .cart-table {margin-top:24px!important; overflow:visible;}
      body.in-kosik .cart-table td:first-child {padding-left:16px!important;}
      body.in-kosik .cart-table td:last-child {padding-right:16px!important;}
      body.in-kosik .cart-table td img {border-radius:8px!important;}
      body.in-kosik .cart-table .quantity :is(.increase,.decrease) {min-width:28px!important; min-height:28px!important;}
      body.in-kosik .fvDoplnek-upsell .jojo-dish-group {display:block!important; width:100%!important; max-width:100%!important; margin:0 0 16px!important; box-sizing:border-box;}
      body.in-kosik .fvDoplnek-upsell .jojo-dish-group img {display:none!important;}
      body.in-kosik .fvDoplnek-upsell .jojo-dish-group :has(> .fvDoplnek-variants),
      body.in-kosik .fvDoplnek-upsell .jojo-dish-group .fvDoplnek-variants {width:100%!important; max-width:none!important; min-width:0!important; box-sizing:border-box;}
      body.in-kosik .fvDoplnek-upsell .jojo-dish-group .fvDoplnek-variants {display:grid!important; grid-template-columns:minmax(0,1fr); gap:8px; margin:10px 0 0!important;}
      body.in-kosik .fvDoplnek-upsell .jojo-dish-group .fvDoplnek-variant {display:flex!important; align-items:center; gap:9px; width:100%!important; max-width:none!important; min-height:54px; margin:0!important; padding:14px!important; cursor:pointer;}
      body.in-kosik .fvDoplnek-upsell .jojo-dish-group .fvDoplnek-variant-checkbox {width:18px!important; height:18px!important; flex:0 0 18px; margin:0!important;}
      body.in-kosik .fvDoplnek-upsell .jojo-dish-return {border-top:1px solid #eadce4; padding-top:16px;}
      body.in-kosik .fvDoplnek-upsell .jojo-dish-group.jojo-dish-hidden,
      body.in-kosik .fvDoplnek-upsell .jojo-dish-warning.jojo-dish-hidden {display:none!important;}
      body.in-kosik .jojo-dish-warning {font-size:13px; color:#4c1536; margin:8px 0;}
      @media(max-width:767px) {
        body.in-kosik .cart-content > .cart-table {margin-top:16px!important;}
        body.in-kosik .cart-table td:first-child {padding-left:6px!important;}
        body.in-kosik .cart-table td:last-child {padding-right:6px!important;}
        body.in-kosik .fvDoplnek-upsell .jojo-dish-group .fvDoplnek-variant {padding:12px!important;}
      }

      /* V25: refined cart; preserve native table and forms. */
      body.in-kosik .cart-content > .cart-table {margin-top:30px!important; overflow:visible;}
      body.in-kosik .cart-table td {vertical-align:middle!important; padding-top:18px!important; padding-bottom:18px!important;}
      body.in-kosik .cart-table td:first-child img {width:72px!important;max-width:100%!important;height:58px!important;object-fit:cover;border-radius:9px!important;}
      body.in-kosik .cart-table .jojo-cart-service td:first-child img {width:54px!important;height:42px!important;object-fit:contain;}
      body.in-kosik .cart-table .jojo-cart-service td {background:#faf6f8!important;font-size:13px;}
      body.in-kosik .cart-table .quantity :is(.increase,.decrease) {min-width:32px!important;min-height:32px!important;border-radius:7px!important;color:#4c1536!important;background:#f5eaf0!important;}
      body.in-kosik .cart-table .amount {min-height:40px!important;text-align:center;}
      body.in-kosik .cart-table .remove-item {min-width:28px;min-height:28px;}
      body.in-kosik .sidebar-in-cart > .summary-wrapper {border:1px solid #eadce4!important;background:#faf6f8!important;}
      body.in-kosik .sidebar-in-cart > .checkout-box-wrapper {border:1px solid #eee6eb!important;}
      body.in-kosik .fvDoplnek-upsell .jojo-dish-option {min-height:62px!important;gap:12px!important;border-radius:10px!important;}
      body.in-kosik .fvDoplnek-upsell .jojo-dish-option:has(input:checked) {box-shadow:inset 0 0 0 1px #c99eb8;}
      body.in-kosik .fvDoplnek-upsell .jojo-dish-option:focus-within {outline:2px solid #4c1536;outline-offset:2px;}
      body.in-kosik .fvDoplnek-upsell .jojo-dish-option input {appearance:none!important;-webkit-appearance:none!important;border:1.5px solid #806473!important;border-radius:50%!important;background:#fff!important;box-shadow:none!important;cursor:pointer;}
      body.in-kosik .fvDoplnek-upsell .jojo-dish-option input:checked {background:#4c1536!important;box-shadow:inset 0 0 0 3px #fff!important;border-color:#4c1536!important;}
      body.in-kosik .jojo-dish-warning {padding:12px 14px;border:1px solid #d5b1c6;border-radius:8px;background:#faf3f6;line-height:1.45;}
      body.in-kosik .jojo-dish-busy .jojo-dish-option {opacity:.65;cursor:progress;}
      @media(max-width:767px){
        body.in-kosik .cart-content > .cart-table {margin-top:18px!important;}
        body.in-kosik .cart-table td {padding-top:12px!important;padding-bottom:12px!important;}
        body.in-kosik .cart-table td:first-child img {width:48px!important;height:44px!important;}
        body.in-kosik .cart-table .quantity :is(.increase,.decrease) {min-width:28px!important;min-height:30px!important;}
        body.in-kosik .fvDoplnek-upsell .jojo-dish-option {min-height:54px!important;gap:8px!important;}
      }

      /* V25: clean product rows, without replacing native table layout. */
      body.in-kosik .cart-table {overflow:visible!important;}
      body.in-kosik .cart-table tr:not(.jojo-cart-service) td {background:#fff!important;padding-top:16px!important;padding-bottom:16px!important;}
      body.in-kosik .cart-table tr:not(.jojo-cart-service) td:has(img) img {width:76px!important;height:64px!important;max-width:100%!important;object-fit:cover!important;display:block;margin:auto;border-radius:10px!important;}
      body.in-kosik .cart-table .quantity {display:inline-flex!important;align-items:center!important;justify-content:center!important;gap:3px!important;position:relative!important;white-space:nowrap;}
      body.in-kosik .cart-table .quantity :is(.increase,.decrease) {position:static!important;transform:none!important;float:none!important;margin:0!important;width:30px!important;height:36px!important;min-height:36px!important;flex:0 0 30px!important;}
      body.in-kosik .cart-table .quantity .decrease {order:-1;}
      body.in-kosik .cart-table .quantity .increase {order:1;}
      body.in-kosik .cart-table .quantity .amount {width:44px!important;height:36px!important;min-height:36px!important;margin:0!important;padding:0!important;}
      body.in-kosik .cart-table .jojo-cart-service td {background:#faf6f8!important; padding-top:12px!important;padding-bottom:12px!important;}
      body.in-kosik .cart-table .jojo-cart-service td *:not(button):not(img) {background-color:transparent!important;}
      body.in-kosik .cart-table .jojo-cart-service td img {width:40px!important;height:36px!important;object-fit:contain!important;}
      body.in-kosik .fvDoplnek-upsell .jojo-dish-option {cursor:pointer!important;}
      body.in-kosik .fvDoplnek-upsell .jojo-dish-option > * {cursor:pointer;}
      body.in-kosik .jojo-smart .js-product {padding:10px 12px!important;}
      @media(max-width:767px){
        body.in-kosik .cart-table tr:not(.jojo-cart-service) td:has(img) img {width:52px!important;height:48px!important;}
        body.in-kosik .cart-table .quantity {gap:2px!important;}
        body.in-kosik .cart-table .quantity :is(.increase,.decrease) {width:28px!important;flex-basis:28px!important;}
        body.in-kosik .cart-table .quantity .amount {width:38px!important;}
      }

      /* V25: final visual polish, cart only. */
      body.in-kosik .cart-content > .cart-table {margin-top:30px!important; overflow:hidden!important;}
      body.in-kosik .cart-table tr:not(.jojo-cart-service) td {padding-top:12px!important;padding-bottom:12px!important;}
      body.in-kosik .cart-table tr:not(.jojo-cart-service) td:first-child {width:100px!important;min-width:100px!important;}
      body.in-kosik .cart-table tr:not(.jojo-cart-service) td:first-child a {display:block!important;width:78px!important;max-width:100%!important;}
      body.in-kosik .cart-table tr:not(.jojo-cart-service) td:first-child img {width:78px!important;height:64px!important;max-width:100%!important;object-fit:cover!important;}
      body.in-kosik .cart-table .quantity :is(.increase,.decrease) {position:relative!important;inset:auto!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;overflow:hidden!important;font-size:0!important;line-height:1!important;box-sizing:border-box!important;padding:0!important;border:1px solid #eadce4!important;background:#f7eff3!important;}
      body.in-kosik .cart-table .quantity :is(.increase,.decrease)::before {position:static!important;inset:auto!important;transform:none!important;display:block!important;width:auto!important;height:auto!important;margin:0!important;padding:0!important;background:none!important;font:600 19px/1 Arial,sans-serif!important;color:#4c1536!important;}
      body.in-kosik .cart-table .quantity .increase::before {content:'+'!important;}
      body.in-kosik .cart-table .quantity .decrease::before {content:'−'!important;}
      body.in-kosik .cart-table .quantity :is(.increase,.decrease)::after {content:none!important;}
      body.in-kosik .cart-table .quantity :is(.increase,.decrease):disabled {opacity:.45!important;cursor:not-allowed!important;}
      body.in-kosik .cart-table .quantity .amount {box-sizing:border-box!important;}
      body.in-kosik .cart-table .jojo-cart-service td {background:#fff!important;padding-top:10px!important;padding-bottom:10px!important;}
      body.in-kosik .cart-table .jojo-cart-service td *:not(button):not(img) {background-color:transparent!important;box-shadow:none!important;}
      body.in-kosik .cart-table .jojo-cart-service td:first-child img {width:38px!important;height:34px!important;object-fit:contain!important;}
      body.in-kosik .fvDoplnek-upsell .jojo-dish-option {min-height:60px!important;}
      body.in-kosik .fvDoplnek-upsell .jojo-dish-option .jojo-dish-price {margin-left:auto!important;white-space:nowrap!important;color:#242024!important;font-weight:700!important;}
      body.in-kosik .fvDoplnek-upsell .jojo-dish-option .jojo-dish-price.jojo-dish-free {color:#32934a!important;}
      body.in-kosik .sidebar-in-cart > .summary-wrapper :is(a,button).jojo-cart-next {min-height:52px!important;padding:14px 22px!important;font-weight:700!important;border-radius:10px!important;}
      @media(max-width:767px){
        body.in-kosik .cart-content > .cart-table {margin-top:18px!important;overflow:visible!important;}
        body.in-kosik .cart-table tr:not(.jojo-cart-service) td:first-child {width:auto!important;min-width:0!important;}
        body.in-kosik .cart-table tr:not(.jojo-cart-service) td:first-child a {width:52px!important;}
        body.in-kosik .cart-table tr:not(.jojo-cart-service) td:first-child img {width:52px!important;height:48px!important;}
        body.in-kosik .fvDoplnek-upsell .jojo-dish-option {min-height:54px!important;}
      }
    `;
    document.head.appendChild(cartStyle);

    // V40: no saved scroll replay from previous versions.
    function stopView(){try{sessionStorage.removeItem('jojoCartViewV25');}catch(_){}}
    stopView();
    // Recognize only the two known native service groups. Fail open on unknown markup.
    const normDish = text => String(text || '').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
    const boxSelector = '.fvDoplnek-variant-checkbox';
    let dishPending = false, busy = false, nativeAction = false, message = "", busyReturnVisible = false;
    let visualBatch=false;
    function findDishGroups() {
      const root = document.querySelector('.fvDoplnek-upsell');
      if (!root) return null;
      const groups = [...root.querySelectorAll('.fvDoplnek-variants')];
      const options = g => [...g.querySelectorAll(boxSelector)].map(input=>({input,text:normDish(input.closest('.fvDoplnek-variant')?.textContent)}));
      const main = groups.find(g=>{const a=options(g);return a.length===2 && a.some(x=>x.text.includes('jednorazove nadobi')) && a.some(x=>x.text.includes('zapujceni') && x.text.includes('nadobi'));});
      const ret = groups.find(g=>{const a=options(g);return a.length===2 && a.some(x=>x.text.includes('provozovnu')) && a.some(x=>x.text.includes('kuryr') && x.text.includes('vyzvedne'));});
      if (!main || !ret || main===ret) return null;
      function wrapper(g, re) {
        let found = null;
        for (let e=g.parentElement;e && e!==root;e=e.parentElement) {
          if(e.querySelectorAll('.fvDoplnek-variants').length!==1) break;
          if(re.test(normDish(e.textContent))) found=e;
        }
        return found;
      }
      const a=wrapper(main,/vyberte si nadobi/), b=wrapper(ret,/vraceni styloveho nadobi/);
      if(!a || !b || a===b || a.contains(b) || b.contains(a)) return null;
      return {root,a,b,main,ret,single:options(main).find(x=>x.text.includes('jednorazove')).input,rental:options(main).find(x=>x.text.includes('zapujceni')).input,park:options(ret).find(x=>x.text.includes('provozovnu')).input,courier:options(ret).find(x=>x.text.includes('kuryr')).input,returns:options(ret).map(x=>x.input)};
    }
    const keys = ['single','rental','park','courier'];
    const sleep = ms => new Promise(resolve=>setTimeout(resolve,ms));
    function paidRow(key) {
      const re = key==='rental' ? /zapujceni.*nadobi/ : /kuryr.*nadobi.*vyzvedne/;
      return [...document.querySelectorAll('.cart-table tr')].some(row=>re.test(normDish(row.textContent)));
    }
    function valid(g) {
      if(!g) return true;
      const n = Number(g.single.checked)+Number(g.rental.checked);
      if(n!==1 || paidRow('rental')!==g.rental.checked || paidRow('courier')!==g.courier.checked) return false;
      return g.rental.checked ? g.returns.filter(x=>x.checked).length===1 : !g.returns.some(x=>x.checked);
    }
    function setClass(el,name,on){if(el.classList.contains(name)!==!!on)el.classList.toggle(name,!!on);}
    // Animate actual block dimensions, not scroll position. Never clone or move native fields.
    const disclosureStates = new WeakMap();
    const motionReduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function setDisclosure(el, visible, animateFirst = false) {
      visible=!!visible;
      let prev=disclosureStates.get(el);
      if(prev && prev.visible===visible)return;
      if(prev?.finish)prev.finish();
      const state={visible,finish:null};disclosureStates.set(el,state);
      const wasHidden=el.classList.contains('jojo-dish-hidden');
      if(visualBatch||(!prev&&!animateFirst)||motionReduced()||wasHidden===!visible){
        setClass(el,'jojo-dish-hidden',!visible);return;
      }
      const props=['height','min-height','max-height','padding-top','padding-bottom','margin-top','margin-bottom','border-top-width','border-bottom-width','opacity','overflow','transition','box-sizing'];
      const saved=props.map(p=>[p,el.style.getPropertyValue(p),el.style.getPropertyPriority(p)]);
      const hadInert=el.hasAttribute('inert');
      // Measure the real expanded size without painting an intermediate frame.
      setClass(el,'jojo-dish-hidden',false);
      const computed=getComputedStyle(el);
      const dims=['height','padding-top','padding-bottom','margin-top','margin-bottom','border-top-width','border-bottom-width','opacity'];
      const expanded=dims.map(p=>p==='height'?el.getBoundingClientRect().height+'px':computed.getPropertyValue(p));
      const zero=dims.map(p=>p==='opacity'?'0':'0px');
      const put=(p,v)=>el.style.setProperty(p,v,'important');
      put('transition','none');put('box-sizing','border-box');put('overflow','hidden');put('min-height','0');put('max-height','none');
      dims.forEach((p,i)=>put(p,(visible?zero:expanded)[i]));
      if(!visible){if(el.contains(document.activeElement))document.activeElement.blur();el.setAttribute('inert','');}
      void el.offsetHeight;
      let timer=0,finished=false;
      const finish=()=>{
        if(finished)return;finished=true;clearTimeout(timer);
        setClass(el,'jojo-dish-hidden',!visible);
        for(const [p,v,priority] of saved){if(v)el.style.setProperty(p,v,priority);else el.style.removeProperty(p);}
        if(!hadInert)el.removeAttribute('inert');
        state.finish=null;
      };
      state.finish=finish;
      put('transition',dims.map(p=>p+' 320ms cubic-bezier(.22,.61,.36,1)').join(', '));
      dims.forEach((p,i)=>put(p,(visible?expanded:zero)[i]));
      timer=setTimeout(finish,360);
    }
    function updateDishGroups() {
      const g=findDishGroups(); if(!g)return;
      setClass(g.a,'jojo-dish-group',true);setClass(g.b,'jojo-dish-group',true);setClass(g.b,'jojo-dish-return',true);
      const h=g.root.querySelector(':scope > h4');
      if(h && h.textContent!=='Nádobí k objednávce')h.textContent='Nádobí k objednávce';
      setClass(g.root,'jojo-dish-busy',busy);
      if(g.root.getAttribute('aria-busy')!==String(busy))g.root.setAttribute('aria-busy',String(busy));
      const rental=g.rental.checked, selected=g.returns.filter(x=>x.checked);
      setDisclosure(g.b, busy ? busyReturnVisible : (rental || selected.length > 0 || paidRow('courier')));
      const labels={single:'Jednorázové nádobí',rental:'Zapůjčení stylového nádobí',park:'Vrátím osobně do JOJO parku',courier:'Nádobí vyzvedne náš kurýr'};
      for(const key of keys){
        const input=g[key], row=input.closest('.fvDoplnek-variant');
        if(!row)continue;
        if(input.getAttribute('aria-label')!==labels[key])input.setAttribute('aria-label',labels[key]);
        setClass(row,'jojo-dish-option',true);
        // Only annotate standalone price elements; never replace native controls or labels.
        const price = [...row.querySelectorAll('span,small,strong,b,em')].find(el=>!el.children.length && /^(?:zdarma|(?:0|120|270)\s*kč)$/i.test(el.textContent.trim()));
        if(price){setClass(price,'jojo-dish-price',true);setClass(price,'jojo-dish-free',/^(?:zdarma|0\s*kč)$/i.test(price.textContent.trim()));}

      }
      let warning=g.root.querySelector('.jojo-dish-warning');
      const text=busy?'':message || (!rental && (selected.length || paidRow('courier'))?'Zrušte také zvolený způsob vrácení.':'');
      if(text){
        if(!warning){warning=document.createElement('p');warning.className='jojo-dish-warning jojo-dish-hidden';warning.setAttribute('role','status');g.root.appendChild(warning);}
        if(warning.textContent!==text)warning.textContent=text;
        setDisclosure(warning,true,true);
      } else if(warning) setDisclosure(warning,false);
      for(const row of document.querySelectorAll('.cart-table tr')){
        const t=normDish(row.textContent);
        setClass(row,'jojo-cart-service',/nadobi:.*vyber|vraceni styloveho nadobi:/.test(t));
      }
    }
    function polishCartOrder(){
      const table=document.querySelector('.cart-content > .cart-table');
      const parent=table?.parentElement;if(!parent)return;
      const dish=parent.querySelector(':scope > .fvDoplnek-upsell');
      const smart=parent.querySelector(':scope > .jojo-smart');
      const bonus=parent.querySelector(':scope > .mehub-bonus-cart-container');
      // Never move the tableware form while a native service transaction is running.
      // Smart Cart may reinsert itself above the form during AJAX; move only optional
      // siblings back, and only if their actual relative order is wrong.
      function follows(a,b){return !!(a.compareDocumentPosition(b)&Node.DOCUMENT_POSITION_FOLLOWING);}
      if(dish && !follows(table,dish) && !busy && !dish.contains(document.activeElement))table.insertAdjacentElement('afterend',dish);
      let anchor=dish && follows(table,dish)?dish:table;
      for(const section of [smart,bonus]){
        if(!section)continue;
        if(!follows(anchor,section))anchor.insertAdjacentElement('afterend',section);
        anchor=section;
      }
      for(const el of document.querySelectorAll('.summary-wrapper a,.summary-wrapper button')){
        if(/^pokracovat(?: k doprave)?$/.test(normDish(el.textContent).trim()))setClass(el,'jojo-cart-next',true);
      }
    }
    function scheduleDish() {if(dishPending)return;dishPending=true;requestAnimationFrame(()=>{dishPending=false;updateDishGroups();polishCartOrder();cartVisual.refresh();});}
    // Use the add-on's own click path. No checkbox assignment or fake price updates.
    async function setOption(key,on){
      let g=findDishGroups();if(!g)throw Error('Doplněk není dostupný.');
      if(g[key].checked===on && (!['rental','courier'].includes(key)||paidRow(key)===on))return;
      const originalTable=document.querySelector('.cart-table');
      if(g[key].checked!==on){
        if(g[key].disabled)throw Error('Volba právě není dostupná.');
        nativeAction=true;try{g[key].click();}finally{nativeAction=false;}
      }
      let stable=0;
      for(let i=0;i<60;i++){
        await sleep(100);g=findDishGroups();
        const matches=g && g[key].checked===on && (!['rental','courier'].includes(key)||paidRow(key)===on);
        stable=matches?stable+1:0;
        if(stable>=6 || (stable>=2 && originalTable!==document.querySelector('.cart-table')))return;
      }
      throw Error('Změna nádobí se nepotvrdila. Zkontrolujte položky a zkuste znovu.');
    }
    // One visual transaction, driven by native Shoptet cart events. No network
    // interception, fixed overlays, cloned forms or animations on every DOM swap.
    const cartVisual=(()=>{
      const selector='.cart-table,.fvDoplnek-upsell,.jojo-smart,.mehub-bonus-cart-container';
      const names=['.cart-table','.fvDoplnek-upsell','.jojo-smart','.mehub-bonus-cart-container'];
      const attr='data-jojo-v40-reserve';
      let tx=null, quiet=0, deadline=0, serial=0;
      let growth=null;
      function clearGrowth(){
        if(!growth)return;
        const g=growth;growth=null;clearTimeout(g.timer);
        g.el.classList.remove('jojo-cart-grow','jojo-cart-grow-run');
        for(const key of ['--jojo-grow-offset','--jojo-grow-margin'])g.el.style.removeProperty(key);
      }
      function prepareGrowth(table){
        if(!tx||tx.kind!=='smart'||!tx.changed||motionReduced())return;
        if(growth&&growth.el!==table)clearGrowth();
        const delta=Math.max(0,Math.round(height(table)-tx.old[0]));
        if(delta<2){clearGrowth();return;}
        if(!growth){
          const margin=parseFloat(getComputedStyle(table).marginBottom)||0;
          growth={el:table,margin,timer:0};
          table.style.setProperty('--jojo-grow-margin',margin+'px');
          table.classList.add('jojo-cart-grow');
        }
        const offset=delta+'px';
        if(table.style.getPropertyValue('--jojo-grow-offset')!==offset)table.style.setProperty('--jojo-grow-offset',offset);
      }
      function releaseGrowth(){
        if(!growth)return;
        const g=growth;
        if(!g.el.isConnected||motionReduced()){clearGrowth();return;}
        // Commit the starting geometry before enabling the transition.
        g.el.getBoundingClientRect();
        g.el.classList.add('jojo-cart-grow-run');
        g.el.style.setProperty('--jojo-grow-offset','0px');
        g.timer=setTimeout(()=>{if(growth===g)clearGrowth();},380);
      }
      const root=document.documentElement;
      function unlock(){root.classList.remove('jojo-cart-scroll-guard');root.style.removeProperty('--jojo-cart-floor');}
      function keepPosition(){
        if(!tx||tx.manual||!tx.changed||!document.querySelector('.cart-wrapper'))return;
        // Preserve the actual position of the tableware section when paid rows
        // above it are added or removed. Use document coordinates so a native
        // reset to scrollY=0 does not change the desired anchor.
        let desired=tx.y;
        if(tx.kind==='dish' && Number.isFinite(tx.anchor)){
          const anchor=current(tx.anchorName);
          if(anchor && anchor.getClientRects().length){
            desired=window.scrollY+anchor.getBoundingClientRect().top-tx.anchor;
          }
        }
        const y=Math.max(0,Math.min(desired,Math.max(0,document.documentElement.scrollHeight-window.innerHeight)));
        if(Math.abs(window.scrollY-y)>2)window.scrollTo({top:y,left:window.scrollX,behavior:'instant'});
      }
      const style=document.createElement('style');style.id='jojo-cart-v40-motion';
      style.textContent=`html.jojo-cart-scroll-guard{overflow-anchor:none!important;scroll-behavior:auto!important;} html.jojo-cart-scroll-guard body.in-kosik{min-height:var(--jojo-cart-floor,0px)!important;} body.in-kosik [${attr}]{display:block!important;box-sizing:border-box!important;flex:none!important;width:100%!important;min-height:0!important;margin:0!important;padding:0!important;border:0!important;overflow:hidden!important;pointer-events:none!important;grid-column:1/-1!important;} body.in-kosik .jojo-cart-v40-pending{cursor:progress!important;} @media(prefers-reduced-motion:reduce){body.in-kosik [${attr}]{transition:none!important;}}`;
      style.textContent+=`body.in-kosik .cart-content > .cart-table.jojo-cart-grow{margin-bottom:calc(var(--jojo-grow-margin,0px) - var(--jojo-grow-offset,0px))!important;clip-path:inset(0 0 var(--jojo-grow-offset,0px) 0);}
      body.in-kosik .cart-content > .cart-table.jojo-cart-grow.jojo-cart-grow-run{transition:margin-bottom 320ms cubic-bezier(.22,.61,.36,1),clip-path 320ms cubic-bezier(.22,.61,.36,1)!important;}
      @media(prefers-reduced-motion:reduce){body.in-kosik .cart-content > .cart-table.jojo-cart-grow{margin-bottom:var(--jojo-grow-margin,0px)!important;clip-path:none;transition:none!important;}}`;
      document.head.appendChild(style);
      function clearSlots(){document.querySelectorAll('['+attr+']').forEach(x=>x.remove());}
      function removePending(){document.querySelectorAll('.jojo-cart-v40-pending').forEach(x=>x.classList.remove('jojo-cart-v40-pending'));}
      function current(name){return document.querySelector('.cart-content > '+name);}
      function height(el){return el&&el.getClientRects().length?el.getBoundingClientRect().height:0;}
      function cancel(){clearTimeout(quiet);clearTimeout(deadline);tx=null;unlock();clearSlots();removePending();clearGrowth();}
      function begin(kind, target){
        if(tx){
          if(kind==='native'&&tx.kind==='native'&&!tx.changed)return;
          cancel();
        }
        clearGrowth();
        const table=current(names[0]);if(!table)return;
        const anchor=kind==='dish'?current(names[1]):kind==='smart'?current(names[2]):table;
        tx={id:++serial,kind,old:names.map(n=>height(current(n))),anchor:anchor?.getBoundingClientRect().top,anchorName:kind==='dish'?names[1]:kind==='smart'?names[2]:names[0],table,changed:false,done:false,manual:false,y:window.scrollY,wrapper:document.querySelector('.cart-wrapper')};
        root.style.setProperty('--jojo-cart-floor',Math.ceil(document.body.getBoundingClientRect().height)+'px');root.classList.add('jojo-cart-scroll-guard');
        if(target?.classList)target.classList.add('jojo-cart-v40-pending');
        const id=tx.id;deadline=setTimeout(()=>{if(tx?.id===id)finish();},kind==='dish'?18000:8000);
      }
      function refresh(){
        if(!tx)return;
        const table=current(names[0]);const parent=table?.parentElement;if(!parent)return;
        if(table!==tx.table){tx.changed=true;tx.table=table;}
        const wrapper=document.querySelector('.cart-wrapper');
        if(wrapper!==tx.wrapper){tx.changed=true;tx.wrapper=wrapper;}
        // Reserve space for temporarily absent or shortened sections, not their old
        // HTML. A late optional widget cannot collapse the page while it reloads.
        prepareGrowth(table);
        let last=table;
        names.forEach((name,i)=>{
          const el=current(name);if(el)last=el;
          let slot=parent.querySelector(':scope > ['+attr+'="'+i+'"]');
          const disclosureMoving=name==='.fvDoplnek-upsell' && el && [...el.querySelectorAll('.jojo-dish-return,.jojo-dish-warning')].some(node=>!!disclosureStates.get(node)?.finish);
          const missing=(disclosureMoving || (tx.kind==='dish' && i===0))?0:Math.max(0,tx.old[i]-height(el));
          if(missing<2){slot?.remove();return;}
          if(!slot){slot=document.createElement('div');slot.setAttribute(attr,String(i));slot.setAttribute('aria-hidden','true');}
          if(last.nextElementSibling!==slot)last.insertAdjacentElement('afterend',slot);
          const value=Math.round(missing)+'px';if(slot.style.height!==value)slot.style.height=value;
          last=slot;
        });
        keepPosition();
        if(tx.done)scheduleFinish();
      }
      function scheduleFinish(){
        if(!tx||!tx.done)return;clearTimeout(quiet);const id=tx.id;
        quiet=setTimeout(()=>{if(tx?.id===id)finish();},140);
      }
      function end(){if(!tx)return;tx.done=true;refresh();scheduleFinish();}
      function finish(){
        if(!tx)return;if(window.scrollY<3&&tx.y>3)keepPosition();tx=null;clearTimeout(quiet);clearTimeout(deadline);removePending();
        // Position has already been restored synchronously on each DOM replacement.
        // Never replay scroll after the transaction completes.
        unlock();
        releaseGrowth();
        const slots=[...document.querySelectorAll('['+attr+']')];
        if(motionReduced()){slots.forEach(x=>x.remove());return;}
        for(const slot of slots){
          slot.style.transition='height 320ms cubic-bezier(.22,.61,.36,1)';
          requestAnimationFrame(()=>{if(slot.isConnected)slot.style.height='0px';});
          setTimeout(()=>slot.remove(),360);
        }
      }
      function manual(){if(tx){tx.manual=true;}}
      // A replacement may occur before Shoptet's completion event. Observe it
      // independently of the layout observer, before the next browser paint.
      new MutationObserver(()=>{
        if(!tx)return;
        const wrapper=document.querySelector('.cart-wrapper');
        const table=current(names[0]);
        if(wrapper!==tx.wrapper||table!==tx.table){refresh();keepPosition();}
      }).observe(document.body,{childList:true,subtree:true});
      // Catch a late scroll reset in the same rendering cycle, not 140ms later.
      window.addEventListener('scroll',()=>{
        if(tx&&!tx.manual&&tx.changed&&window.scrollY<3&&tx.y>3)keepPosition();
      },{passive:true});
      document.addEventListener('pointerdown',e=>{
        if(tx&&e.clientX>=document.documentElement.clientWidth)manual();
      },true);
      for(const ev of ['wheel','touchmove'])window.addEventListener(ev,manual,{capture:true,passive:true});
      document.addEventListener('keydown',e=>{if(['PageUp','PageDown','Home','End','ArrowUp','ArrowDown','Tab'].includes(e.key))manual();},true);
      document.addEventListener('ShoptetDOMCartContentLoaded',()=>{if(!tx)return;refresh();if(tx.kind==='native')end();});
      document.addEventListener('ShoptetCartAddCartItemFailed',()=>{if(tx?.kind==='smart')cancel();});
      document.addEventListener('jojo:smart-cart-start',e=>begin('smart',e.detail?.button));
      document.addEventListener('jojo:smart-cart-end',()=>{if(tx?.kind==='smart')end();});
      document.addEventListener('jojo:smart-cart-error',()=>{if(tx?.kind==='smart')cancel();});
      document.addEventListener('click',e=>{if(e.isTrusted&&!busy&&e.target.closest?.('.cart-table :is(.increase,.decrease,.remove-item)'))begin('native',e.target.closest('button')||e.target);},true);
      document.addEventListener('change',e=>{if(e.isTrusted&&!busy&&e.target.matches?.('.cart-table .amount'))begin('native',e.target);},true);
      return {begin,end,refresh,cancel};
    })();
    // Suppress only recognizable, transient successful cart notifications. Errors,
    // stock warnings, validation and the legal checkout text remain visible.
    const quietStyle=document.createElement('style');quietStyle.id='jojo-cart-v40-quiet';
    quietStyle.textContent='body.in-kosik .jojo-cart-quiet-confirmation{display:none!important;}';document.head.appendChild(quietStyle);
    function quietConfirmations(){
      for(const el of document.querySelectorAll('.messages > *, .messages .msg, .messages .message, .messages .alert')){
        const t=normDish(el.textContent).replace(/\s+/g,' ').trim();
        const positive=/^(?:[×✕]\s*)?(?:produkt|polozka|zbozi) (?:byl|byla|bylo) (?:pridan|pridana|pridano) do nakupniho kosiku[.!]?(?:\s*[×✕])?$/.test(t)
          || /^(?:[×✕]\s*)?(?:produkt|polozka|zbozi) (?:byl|byla|bylo) (?:odebran|odebrana|odebrano|odstranen|odstranena|odstraneno) z nakupniho kosiku[.!]?(?:\s*[×✕])?$/.test(t);
        const error=el.matches('.error,.warning,.alert-danger,.alert-warning,.msg-error,.msg-warning')||el.querySelector('.error,.warning,.alert-danger,.alert-warning,.msg-error,.msg-warning');
        setClass(el,'jojo-cart-quiet-confirmation',positive&&!error);
      }
    }
    quietConfirmations();
    new MutationObserver(records=>{
      if(records.some(r=>{const el=r.target.nodeType===1?r.target:r.target.parentElement;return el?.closest('.messages')||[...r.addedNodes].some(n=>n.nodeType===1&&(n.matches('.messages')||n.querySelector('.messages')));}))quietConfirmations();
    }).observe(document.body,{childList:true,subtree:true,characterData:true});

    async function withCartBatch(job){
      cartVisual.begin('dish');visualBatch=true;
      try{await job();}finally{visualBatch=false;updateDishGroups();polishCartOrder();cartVisual.end();scheduleDish();}
    }
    document.addEventListener('click',e=>{
      if(busy && e.isTrusted && e.target.closest?.('.cart-table :is(.increase,.decrease,.remove-item),.jojo-smart .js-detail')){e.preventDefault();e.stopImmediatePropagation();}
    },true);
    async function choose(key){
      if(busy)return;
      const initial=findDishGroups();if(!initial)return;
      busyReturnVisible=initial.rental.checked || initial.returns.some(x=>x.checked) || paidRow('courier');
      busy=true;message='';
      await withCartBatch(async()=>{
        scheduleDish();
        try{
          const g=findDishGroups();if(!g)return;
          if(key==='single'){
            await setOption('courier',false);await setOption('park',false);
            await setOption('rental',false);await setOption('single',true);
          }else if(key==='rental'){
            await setOption('single',false);await setOption('rental',true);
          }else if(g.rental.checked){
            await setOption(key==='park'?'courier':'park',false);await setOption(key,true);
          }
        }catch(err){message=err.message || 'Změna se nepodařila. Zkontrolujte košík.';}
        finally{
          busy=false;busyReturnVisible=false;
        }
      },'Aktualizujeme nádobí a cenu…');
    }
    document.addEventListener('click',e=>{
      if(nativeAction)return;
      const row=e.target.closest?.('.fvDoplnek-upsell .jojo-dish-option');if(!row)return;
      const input=row.querySelector(boxSelector);if(!input)return;
      if(e.target.closest?.('a,button,.show-tooltip,.question-tooltip,[role="link"]'))return;
      const g=findDishGroups();if(!g)return;
      const key=keys.find(k=>g[k]===input);if(!key)return;
      e.preventDefault();e.stopImmediatePropagation();
      if(!busy){
        stopView();
        setTimeout(()=>choose(key),0);
      }
    },true);
    function checkContinue(e){
      const g=findDishGroups();if(!g || (!busy && valid(g)))return;
      e.preventDefault();e.stopImmediatePropagation();
      message=busy?'Počkejte na aktualizaci ceny.':g.single.checked===g.rental.checked?'Vyberte právě jednu možnost nádobí.':g.rental.checked && g.returns.filter(x=>x.checked).length!==1?'Vyberte právě jeden způsob vrácení nádobí.':'Zkontrolujte nádobí a účtované služby v košíku.';
      stopView();updateDishGroups();polishCartOrder();
      if(busy)return;
      // Resolve the current nodes after layout changes, then focus without scrolling.
      requestAnimationFrame(()=>{
        const current=findDishGroups();if(!current)return;
        polishCartOrder();
        if(!busy)(current.rental.checked?current.park:current.single).focus({preventScroll:true});
        const target=current.rental.checked && current.returns.filter(x=>x.checked).length!==1 ? current.b : current.root;
        target.scrollIntoView({block:'center',behavior:motionReduced()?'instant':'smooth'});
      });
    }
    document.addEventListener('click',e=>{
      const t=e.target.closest?.('a,button,input[type=submit]');if(!t)return;
      const href=t.getAttribute('href')||'';
      const text=normDish(t.textContent||t.value).trim();
      if(/\/objednavka\/krok-1\/?(?:[?#]|$)/i.test(href) || (t.closest('.summary-wrapper,.sidebar-in-cart') && /^pokracovat(?: k doprave)?$/.test(text)))checkContinue(e);
    },true);
    document.addEventListener('submit',e=>{
      const action=e.target.getAttribute?.('action')||'';
      const button=e.submitter;
      if(/\/objednavka\/krok-1\/?(?:[?#]|$)/i.test(action) || (button?.closest('.summary-wrapper,.sidebar-in-cart') && /^pokracovat/.test(normDish(button.textContent||button.value).trim())))checkContinue(e);
    },true);
    document.addEventListener('change',e=>{if(e.target.matches?.(boxSelector))scheduleDish();});
    const cartWatchSelector='.cart-table,.fvDoplnek-upsell,.jojo-smart,.mehub-bonus-cart-container,.summary-wrapper';
    new MutationObserver(records=>{
      if(records.some(r=>r.target.closest?.(cartWatchSelector) || [...r.addedNodes,...r.removedNodes].some(n=>n.nodeType===1 && (n.matches(cartWatchSelector)||n.querySelector(cartWatchSelector))))){
        updateDishGroups();polishCartOrder();cartVisual.refresh();scheduleDish();
      }
    }).observe(document.body,{childList:true,subtree:true});
    scheduleDish();
  }
  const mobilePolish = document.createElement('style');
  mobilePolish.id = 'jojo-checkout-layout-v29-mobile';
  mobilePolish.textContent = `
    /* V26: mobile-only polish. Keep native fields, actions and V25 integration contract. */
    @media (max-width:767px) {
      body.jojo-checkout-v10 .cart-content .cart-header:has(> li),
      body.jojo-checkout-v10 .cart-content .cart-header:has(> ul) > ul,
      body.jojo-checkout-v10 #checkoutContent .cart-header:has(> li) {
        display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px!important;
        width:100%!important;margin:0 0 18px!important;padding:0!important;list-style:none;
      }
      body.jojo-checkout-v10 .cart-header > li,
      body.jojo-checkout-v10 .cart-header > ul > li {
        float:none!important;width:auto!important;min-width:0!important;text-align:center;
        font-size:12px!important;line-height:1.35!important;padding:8px 2px!important;
      }
      body.jojo-checkout-v10 .cart-header li :is(a,span,strong) {font-size:inherit!important;white-space:normal!important;}
      body.in-kosik.jojo-checkout-v10 .cart-content > .cart-table {display:block!important;width:100%!important;max-width:100%!important;padding:0!important;margin:16px 0!important;}
      body.in-kosik.jojo-checkout-v10 .cart-table > tbody {display:block!important;width:100%!important;margin:0!important;padding:0!important;}
      body.in-kosik.jojo-checkout-v10 .cart-table tbody > tr:has(.p-name):has(.quantity) {
        display:grid!important;grid-template-columns:74px minmax(0,1fr) auto;align-items:center!important;
        gap:8px 10px!important;width:100%!important;max-width:none!important;min-width:0!important;
        min-height:0!important;height:auto!important;margin:0!important;padding:14px 12px!important;
        box-sizing:border-box!important;border:0!important;border-bottom:1px solid #eadce4!important;border-radius:0!important;
      }
      body.in-kosik.jojo-checkout-v10 .cart-table tbody > tr:has(.p-name):has(.quantity) > td {
        grid-column:2/-1;display:block!important;float:none!important;position:relative!important;
        width:auto!important;min-width:0!important;max-width:none!important;height:auto!important;min-height:0!important;
        padding:0!important;margin:0!important;text-align:left!important;border:0!important;box-shadow:none!important;
      }
      body.in-kosik.jojo-checkout-v10 .cart-table tbody > tr:has(.p-name):has(.quantity) > td:first-child:has(img) {grid-column:1;grid-row:1/4;align-self:start;}
      body.in-kosik.jojo-checkout-v10 .cart-table tbody > tr:has(.p-name):has(.quantity) > td:first-child:has(img) :is(a,img) {width:74px!important;max-width:74px!important;margin:0!important;}
      body.in-kosik.jojo-checkout-v10 .cart-table tbody > tr:has(.p-name):has(.quantity) > td:first-child:has(img) img {height:70px!important;object-fit:cover!important;border-radius:9px!important;}
      body.in-kosik.jojo-checkout-v10 .cart-table tbody > tr:has(.p-name):has(.quantity) > td.p-name {grid-column:2/-1;grid-row:1;font-size:14px!important;line-height:1.35!important;overflow-wrap:anywhere;}
      body.in-kosik.jojo-checkout-v10 .cart-table tbody > tr:has(.p-name):has(.quantity) > td:has(.quantity) {grid-column:2/-1;grid-row:2;}
      body.in-kosik.jojo-checkout-v10 .cart-table tbody > tr:has(.p-name):has(.quantity) > td.p-availability:not(:has(.quantity)) {grid-column:2/-1;font-size:12px!important;color:#666!important;}
      body.in-kosik.jojo-checkout-v10 .cart-table tbody > tr:has(.p-name):has(.quantity) > td.p-total {grid-column:2;justify-self:start;font-size:16px!important;}
      body.in-kosik.jojo-checkout-v10 .cart-table tbody > tr:has(.p-name):has(.quantity) > td:has(.remove-item):not(.p-total) {grid-column:3;justify-self:end;}
      body.in-kosik.jojo-checkout-v10 .cart-table tbody > tr:has(.p-name):has(.quantity) .quantity :is(.increase,.decrease) {width:36px!important;flex-basis:36px!important;height:40px!important;min-height:40px!important;}
      body.in-kosik.jojo-checkout-v10 .cart-table .quantity .amount {font-size:16px!important;height:40px!important;min-height:40px!important;width:42px!important;}
      body.in-kosik.jojo-checkout-v10 .cart-table .remove-item {min-width:36px!important;min-height:36px!important;}
      body.in-kosik.jojo-checkout-v10 .cart-table tbody > tr.jojo-cart-service {display:flex!important;align-items:center!important;flex-wrap:wrap!important;width:100%!important;max-width:none!important;height:auto!important;min-height:0!important;box-sizing:border-box!important;padding:10px 12px!important;gap:6px;border:0!important;border-top:1px solid #eadce4!important;margin:0!important;}
      body.in-kosik.jojo-checkout-v10 .cart-table tr.jojo-cart-service > td {width:auto!important;min-width:0!important;max-width:none!important;min-height:0!important;height:auto!important;margin:0!important;padding:0!important;float:none!important;text-align:left!important;border:0!important;}
      body.in-kosik.jojo-checkout-v10 .cart-table tr.jojo-cart-service > td.p-name {flex:1 1 120px;font-size:13px!important;line-height:1.35!important;}
      body.in-kosik.jojo-checkout-v10 .cart-table tr.jojo-cart-service > td:first-child:has(img) {flex:0 0 34px;}
      body.in-kosik.jojo-checkout-v10 .cart-table tr.jojo-cart-service > td.p-total {margin-left:auto!important;}
      body.in-kosik.jojo-checkout-v10 .cart-content > :is(.jojo-smart,.mehub-bonus-cart-container,.fvDoplnek-upsell) {padding:14px!important;margin-bottom:14px!important;}
      body.in-kosik.jojo-checkout-v10 .fvDoplnek-upsell .jojo-dish-group {padding-left:0!important;padding-right:0!important;}
      body.in-kosik.jojo-checkout-v10 .fvDoplnek-upsell .jojo-dish-option {min-height:58px!important;padding:12px!important;line-height:1.45!important;}
      body.in-kosik.jojo-checkout-v10 .jojo-smart .js-product {gap:8px!important;padding:10px!important;}
      body.in-kosik.jojo-checkout-v10 .jojo-smart .js-product>a:first-child {gap:8px!important;}
      body.in-kosik.jojo-checkout-v10 .jojo-smart button.js-detail {min-height:44px!important;padding:8px 10px!important;}
      body.jojo-checkout-v10-step1 .co-delivery-method:has(#order-shipping-methods):has(+ #jojo-calendar-preview-v7) > :is(h2,h3,h4,.order-delivery),
      body.jojo-checkout-v10-step1 #jojo-calendar-preview-v7 .jc-heading {font-size:18px!important;line-height:1.35!important;}
      body.jojo-checkout-v10-step1 #jojo-calendar-preview-v7 :is(.jc-chip,.jc-time) {min-height:46px!important;font-size:14px!important;padding:8px 5px!important;}
      body.jojo-checkout-v10-step1 #jojo-calendar-preview-v7 :is(.jc-chip,.jc-time)[aria-pressed=true] {box-shadow:none!important;}
      body.jojo-checkout-v10-step1 :is(.co-payment-method,.co-billing-method,.co-delivery-method):has(:is(#order-billing-methods,#order-payment-methods)):not(:has(#order-shipping-methods)) {padding:14px!important;}
      body.jojo-checkout-v10-step2 #checkoutContent :is(.co-contact-information,.co-billing-address,.co-box-additional,.co-shipping-address,.stay-in-touch) {padding:16px!important;box-sizing:border-box!important;}
      body.jojo-checkout-v10-step2 #checkoutContent :is(.co-contact-information,.co-billing-address,.co-box-additional,.co-shipping-address,.stay-in-touch) :is(input.form-control:not([type=hidden]),select.form-control,textarea.form-control) {font-size:16px!important;min-height:46px!important;}
      body.jojo-checkout-v10-step2 #checkoutContent .form-group--inline {margin-bottom:14px!important;}
      body.jojo-checkout-v10 :is(.summary-wrapper,.cart-summary,.order-summary,.recapitulation-wrapper,.co-summary) {box-sizing:border-box!important;max-width:100%!important;border-radius:12px!important;}
      body.jojo-checkout-v10 :is(#orderFormButton,.cart-content .btn-conversion,.next-step .btn-conversion) {min-height:52px!important;white-space:normal!important;}
      body.jojo-checkout-v10 .sidebar-in-cart > .summary-wrapper .jojo-cart-next {width:100%!important;}
      body.jojo-checkout-v10 :is(.summary-wrapper,.cart-summary,.order-summary,.recapitulation-wrapper,.co-summary) td {line-height:1.4!important;}
    }

    /* V27: calmer mobile hierarchy, native controls remain intact. */
    @media (max-width:767px) {
      body.jojo-checkout-v10 .cart-header {margin-bottom:14px!important;}
      body.jojo-checkout-v10 .cart-header li {font-size:13px!important;line-height:1.35!important;}
      body.jojo-checkout-v10 :is(.cart-content,.co-box) {box-shadow:none!important;}
      body.in-kosik.jojo-checkout-v10 .cart-content > .cart-table {border:0!important;border-radius:0!important;margin:8px 0 20px!important;background:transparent!important;}
      body.in-kosik.jojo-checkout-v10 .cart-table tbody > tr:has(.p-name):has(.quantity) {grid-template-columns:80px minmax(0,1fr) auto;gap:4px 10px!important;padding:12px 0!important;align-items:center!important;border-bottom:1px solid #e8e1e5!important;}
      body.in-kosik.jojo-checkout-v10 .cart-table tbody > tr:has(.p-name):has(.quantity) > td {padding:0!important;min-height:0!important;background:transparent!important;}
      body.in-kosik.jojo-checkout-v10 .cart-table tbody > tr:has(.p-name):has(.quantity) > td:first-child:has(img) {grid-row:1/5;}
      body.in-kosik.jojo-checkout-v10 .cart-table tbody > tr:has(.p-name):has(.quantity) > td:first-child:has(img) :is(a,img) {width:80px!important;max-width:80px!important;}
      body.in-kosik.jojo-checkout-v10 .cart-table tbody > tr:has(.p-name):has(.quantity) > td:first-child:has(img) img {height:80px!important;object-fit:cover!important;}
      body.in-kosik.jojo-checkout-v10 .cart-table tbody > tr:has(.p-name):has(.quantity) > td.p-name {font-size:15px!important;line-height:1.35!important;}
      body.in-kosik.jojo-checkout-v10 .cart-table tbody > tr:has(.p-name):has(.quantity) > td.p-availability:not(:has(.quantity)) {font-size:12px!important;font-weight:400!important;}
      body.in-kosik.jojo-checkout-v10 .cart-table tbody > tr:has(.p-name):has(.quantity) > td.p-total {grid-column:2/-1;justify-self:stretch;text-align:right!important;}
      body.in-kosik.jojo-checkout-v10 .cart-table tbody > tr:has(.p-name):has(.quantity):has(>td:has(.remove-item):not(.p-total)) > td.p-total {grid-column:2;}
      body.in-kosik.jojo-checkout-v10 .cart-table tbody > tr:has(.p-name):has(.quantity) > td:has(.remove-item):not(.p-total) {grid-column:3;align-self:center;}
      body.in-kosik.jojo-checkout-v10 .cart-table tbody > tr.jojo-cart-service {padding:8px 0!important;gap:8px!important;background:transparent!important;border-top:0!important;border-bottom:1px solid #e8e1e5!important;}
      body.in-kosik.jojo-checkout-v10 .cart-table tbody > tr.jojo-cart-service > td {padding:0!important;background:transparent!important;}
      body.in-kosik.jojo-checkout-v10 .cart-content > :is(.jojo-smart,.mehub-bonus-cart-container,.fvDoplnek-upsell) {border:0!important;border-top:1px solid #e8e1e5!important;border-radius:0!important;padding:16px 0!important;margin:0 0 12px!important;background:transparent!important;}
      body.in-kosik.jojo-checkout-v10 .fvDoplnek-upsell .jojo-dish-option {font-size:14px!important;text-transform:none!important;min-height:54px!important;box-shadow:none!important;}
      body.in-kosik.jojo-checkout-v10 .fvDoplnek-upsell .jojo-dish-option :is(label,span,strong,b) {text-transform:none!important;}
      body.in-kosik.jojo-checkout-v10 .jojo-smart .js-product {border:0!important;border-bottom:1px solid #eee6eb!important;border-radius:0!important;padding:10px 0!important;}
      body.in-kosik.jojo-checkout-v10 .jojo-smart .js-grid {gap:0!important;}
      body.jojo-checkout-v10-step1 .co-delivery-method:has(#order-shipping-methods),
      body.jojo-checkout-v10-step1 #jojo-calendar-preview-v7 {box-shadow:none!important;}
      body.jojo-checkout-v10-step1 :is(#order-shipping-methods,#order-billing-methods,#order-payment-methods) > .radio-wrapper {box-shadow:none!important;}
      body.jojo-checkout-v10-step1 #jojo-calendar-preview-v7 :is(.jc-chip,.jc-time) {box-shadow:none!important;}
      body.jojo-checkout-v10-step2 #checkoutContent :is(.co-contact-information,.co-billing-address,.co-box-additional,.co-shipping-address) {border:0!important;border-bottom:1px solid #e8e1e5!important;border-radius:0!important;padding:16px 0!important;margin:0 0 12px!important;box-shadow:none!important;}
      body.jojo-checkout-v10-step2 #checkoutContent .form-group--inline {margin-bottom:14px!important;}
      body.jojo-checkout-v10-step2 #checkoutContent .mehub-bonus-checkout-container {padding:14px!important;margin-bottom:16px!important;}
      body.jojo-checkout-v10 :is(.summary-wrapper,.cart-summary,.order-summary,.recapitulation-wrapper,.co-summary) {box-shadow:none!important;}
      body.jojo-checkout-v10 :is(.summary-wrapper,.cart-summary,.order-summary,.recapitulation-wrapper,.co-summary) td {font-size:13px!important;line-height:1.45!important;padding-top:6px!important;padding-bottom:6px!important;vertical-align:top!important;}
      body.jojo-checkout-v10 :is(.summary-wrapper,.cart-summary,.order-summary,.recapitulation-wrapper,.co-summary) td:last-child {white-space:nowrap;}
      body.jojo-checkout-v10 :is(#orderFormButton,.cart-content .btn-conversion,.next-step .btn-conversion) {min-height:54px!important;font-size:16px!important;}
    }

    /* V28: compact mobile layout, no changes to native controls or scripts. */
    @media (max-width:767px) {
      body.jojo-checkout-v10 .cart-header li {font-size:13px!important;line-height:1.4!important;min-width:0!important;}
      body.in-kosik.jojo-checkout-v10 .cart-table tbody > tr:has(.p-name):has(.quantity) {
        grid-template-columns:76px minmax(0,1fr) max-content;gap:4px 10px!important;padding:12px 0!important;
      }
      body.in-kosik.jojo-checkout-v10 .cart-table tbody > tr:has(.p-name):has(.quantity) > td:first-child:has(img) {grid-column:1;grid-row:1/5;align-self:start;}
      body.in-kosik.jojo-checkout-v10 .cart-table tbody > tr:has(.p-name):has(.quantity) > td:first-child:has(img) :is(a,img) {width:76px!important;max-width:76px!important;}
      body.in-kosik.jojo-checkout-v10 .cart-table tbody > tr:has(.p-name):has(.quantity) > td:first-child:has(img) img {height:76px!important;}
      body.in-kosik.jojo-checkout-v10 .cart-table tbody > tr:has(.p-name):has(.quantity) > td:has(.quantity):not(.p-total) {grid-column:2;grid-row:2;justify-self:start;}
      body.in-kosik.jojo-checkout-v10 .cart-table tbody > tr:has(.p-name):has(.quantity) > td.p-total {grid-column:3;grid-row:2;justify-self:end;white-space:nowrap;align-self:center;}
      body.in-kosik.jojo-checkout-v10 .cart-table tbody > tr:has(.p-name):has(.quantity):has(>td:has(.remove-item):not(.p-total)) > td.p-total {grid-column:3;grid-row:2;}
      body.in-kosik.jojo-checkout-v10 .cart-table tbody > tr:has(.p-name):has(.quantity) > td:has(.remove-item):not(.p-total) {grid-column:3;grid-row:3;justify-self:end;}
      body.in-kosik.jojo-checkout-v10 .cart-table tbody > tr:has(.p-name):has(.quantity) .quantity :is(.increase,.decrease) {width:32px!important;flex-basis:32px!important;height:40px!important;}
      body.in-kosik.jojo-checkout-v10 .cart-table .quantity .amount {width:36px!important;}
      body.in-kosik.jojo-checkout-v10 .cart-table tbody > tr:has(.p-name):has(.quantity) > td.p-availability:not(:has(.quantity)) {grid-column:2/-1;line-height:1.3!important;}
      body.in-kosik.jojo-checkout-v10 .cart-table tbody > tr.jojo-cart-service {display:flex!important;gap:8px!important;align-items:center!important;padding:10px 0!important;}
      body.in-kosik.jojo-checkout-v10 .cart-table tbody > tr.jojo-cart-service > td:first-child:has(img) {flex:0 0 34px!important;}
      body.in-kosik.jojo-checkout-v10 .cart-table tbody > tr.jojo-cart-service > td:first-child img {width:34px!important;height:30px!important;}
      body.in-kosik.jojo-checkout-v10 .cart-table tbody > tr.jojo-cart-service > td.p-name {flex:1 1 100px!important;min-width:0!important;}
      body.in-kosik.jojo-checkout-v10 .cart-table tbody > tr.jojo-cart-service > td.p-total {flex:0 0 auto!important;white-space:nowrap;}
      body.in-kosik.jojo-checkout-v10 .fvDoplnek-upsell .jojo-dish-option {gap:8px!important;padding:10px!important;}
      body.in-kosik.jojo-checkout-v10 .fvDoplnek-upsell .jojo-dish-option .jojo-dish-price {display:inline-block!important;float:right!important;margin:0 0 0 8px!important;white-space:nowrap;}
      body.in-kosik.jojo-checkout-v10 .cart-content > :is(.jojo-smart,.mehub-bonus-cart-container,.fvDoplnek-upsell) {margin:0 0 8px!important;padding:14px 0!important;}
      body.jojo-checkout-v10-step2 #checkoutContent .mehub-bonus-checkout-container {padding:12px!important;margin-bottom:12px!important;}
      body.jojo-checkout-v10-step2 #checkoutContent .mehub-bonus-checkout-inner-container h4 {margin-bottom:6px!important;}
      body.jojo-checkout-v10-step2 #checkoutContent .mehub-bonus-checkout-inner-container p {margin-block:6px!important;line-height:1.45!important;}
      body.jojo-checkout-v10-step2 #checkoutContent .form-group--inline {margin-bottom:10px!important;}
      body.jojo-checkout-v10 .sidebar-in-cart > .summary-wrapper {width:100%!important;max-width:100%!important;margin-inline:0!important;box-sizing:border-box!important;}
    }
    /* V29: hide the redundant per-item price cell on mobile cart only.
       Keep quantity controls, line totals and product availability untouched. */
    @media (max-width:767px) {
      body.in-kosik.jojo-checkout-v10 .cart-table tbody > tr:has(.p-name):has(.quantity) > td:is(.p-price,.p-unit-price,.p-price-unit):not(.p-total,.p-name,.p-availability):not(:has(.quantity,.remove-item,input,button)) {display:none!important;}
    }
    /* Narrow phones: avoid squeezing quantity and total into overlapping columns. */
    @media (max-width:390px) {
      body.in-kosik.jojo-checkout-v10 .cart-table tbody > tr:has(.p-name):has(.quantity) {grid-template-columns:64px minmax(0,1fr) auto;}
      body.in-kosik.jojo-checkout-v10 .cart-table tbody > tr:has(.p-name):has(.quantity) > td:first-child:has(img) :is(a,img) {width:64px!important;max-width:64px!important;}
      body.in-kosik.jojo-checkout-v10 .cart-table tbody > tr:has(.p-name):has(.quantity) > td:first-child:has(img) img {height:64px!important;}
      body.in-kosik.jojo-checkout-v10 .cart-table tbody > tr:has(.p-name):has(.quantity) > td:has(.quantity) {grid-column:2/-1;}
      body.in-kosik.jojo-checkout-v10 .cart-table tbody > tr:has(.p-name):has(.quantity) > td.p-total,
      body.in-kosik.jojo-checkout-v10 .cart-table tbody > tr:has(.p-name):has(.quantity):has(>td:has(.remove-item):not(.p-total)) > td.p-total {grid-column:2/-1;grid-row:auto;}
      body.in-kosik.jojo-checkout-v10 .cart-table tbody > tr:has(.p-name):has(.quantity) > td:has(.remove-item):not(.p-total) {grid-row:auto;}
    }
  `;
  document.head.appendChild(mobilePolish);
  // Native shipping/calendar disclosures: progressive enhancement on browsers
  // supporting intrinsic height and discrete display transitions. No field overrides.
  const motionStyle=document.createElement('style');
  motionStyle.id='jojo-checkout-layout-v33-motion';
  motionStyle.textContent=`
    @media (prefers-reduced-motion: no-preference) {
      @supports (interpolate-size: allow-keywords) and (transition-behavior: allow-discrete) {
        body.in-krok-1 :is(#jojo-krok1-widget,#jc-month-panel) {
          interpolate-size:allow-keywords; box-sizing:border-box;
          height:auto; opacity:1;
          transition:height 320ms cubic-bezier(.22,.61,.36,1), opacity 200ms ease,
            padding-top 260ms ease,padding-bottom 260ms ease,margin-top 260ms ease,margin-bottom 260ms ease,
            border-top-width 260ms ease,border-bottom-width 260ms ease,display 260ms allow-discrete;
        }
        body.in-krok-1 #jc-month-panel[hidden],
        body.in-krok-1 #jojo-krok1-widget:is([style*="display: none"],[style*="display:none"]) {
          height:0;opacity:0;padding-top:0!important;padding-bottom:0!important;
          margin-top:0!important;margin-bottom:0!important;border-top-width:0!important;border-bottom-width:0!important;
          overflow:clip;
        }
        @starting-style {
          body.in-krok-1 :is(#jojo-krok1-widget,#jc-month-panel) {
            height:0;opacity:0;padding-top:0!important;padding-bottom:0!important;
            margin-top:0!important;margin-bottom:0!important;border-top-width:0!important;border-bottom-width:0!important;
          }
        }
      }
    }
  `;
  document.head.appendChild(motionStyle);

  console.info('[JOJO Checkout Layout V40] Produkční layout – unified cart transactions.');
})();
