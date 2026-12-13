/**
 * JOJO Cart Recovery Restore V10
 * Dynamic product metadata
 * Stage 6C.7 – internal test mode
 */

(() => {
  'use strict';

  if (
    !['www.jojocatering.cz', 'jojocatering.cz']
      .includes(location.hostname) ||
    !/^\/kosik\/?$/.test(location.pathname)
  ) return;

  const match =
    /^#jojo-cart-v3-pilot=(bridge_v3_[a-f0-9]{32})\.([a-f0-9]{64})$/
      .exec(location.hash);

  if (!match || new URLSearchParams(location.search).get("jojo-cart-ui-test") !== "3" || window.__jcrRestoreV10) return;

  window.__jcrRestoreV10 = true;

  const id = match[1];
  const token = match[2];

  const endpoint =
    'https://api.jojocatering.cz/jojo-cart-v3-load-pilot.php';

  const logo =
    'https://www.jojocatering.cz/user/documents/upload/cropped-Bez-n%C3%A1zvu-1-2.png';

  // Backward compatibility only.
  const legacyProducts = {
    56: {
      unit: 'ks',
      url: '/party-bedynka/'
    },
    273: {
      unit: 'kg',
      url: '/hovezi-masove-kulicky-s-tzatziky/'
    },
    23: {
      unit: 'kg',
      url: '/kureci-rarasci/'
    }
  };

  const sleep = ms =>
    new Promise(resolve => setTimeout(resolve, ms));

  const money = n =>
    new Intl.NumberFormat('cs-CZ', {
      style: 'currency',
      currency: 'CZK',
      minimumFractionDigits: 0,
      maximumFractionDigits: 2
    }).format(Number(n));

  const cartTotal = items =>
    items.reduce(
      (sum, x) => sum + x.quantity * x.unitPrice,
      0
    );

  function safeUrl(value, type) {
    if (!value) return '';

    try {
      const url = new URL(value, location.origin);

      if (
        url.protocol !== 'https:' ||
        url.username ||
        url.password ||
        url.port
      ) return '';

      if (type === 'image') {
        if (
          url.hostname !== 'cdn.myshoptet.com' ||
          !url.pathname.startsWith(
            '/usr/www.jojocatering.cz/user/shop/'
          ) ||
          !/\.(png|jpe?g|webp)$/i.test(url.pathname)
        ) return '';

      } else {
        if (
          !['www.jojocatering.cz', 'jojocatering.cz']
            .includes(url.hostname)
        ) return '';

        url.search = '';
        url.hash = '';
      }

      return url.href;

    } catch {
      return '';
    }
  }

  function rule(value) {
    if (value == null || value === '') return null;

    const n = Number(value);

    return Number.isSafeInteger(n) &&
      n >= 1 && n <= 10000
      ? n
      : null;
  }

  function normalizeItem(x) {
    return {
      priceId: Number(x.priceId),
      code: String(x.code || ''),
      guid: String(x.guid || ''),
      itemId: String(x.itemId || ''),
      name: String(x.name || 'Produkt'),
      quantity: Number(x.quantity),

      unitPrice: x.unitPrice == null
        ? NaN
        : Number(x.unitPrice),

      imageUrl: safeUrl(x.imageUrl, 'image'),
      productUrl: safeUrl(x.productUrl, 'product'),

      unit: [
        'ks', 'kg', 'g', 'l', 'ml',
        'bal', 'balení', 'porce'
      ].includes(x.unit) ? x.unit : '',

      minQuantity: rule(x.minQuantity),
      maxQuantity: rule(x.maxQuantity),
      quantityStep: rule(x.quantityStep)
    };
  }

  function read() {
    const cart = window.getShoptetDataLayer('cart');

    if (!Array.isArray(cart)) {
      throw new Error('Obsah košíku nelze ověřit.');
    }

    return cart.map(x => normalizeItem({
      ...x,
      unitPrice: x.priceWithVat
    }));
  }

  const serviceIds = new Set([322,319,310,313]);
  const serviceMap = {322:['280/JED','d2d2b312-3a9c-11ee-8b4e-f24631d4a679'],319:['280/NAS','d2d2b312-3a9c-11ee-8b4e-f24631d4a679'],310:['283/VRA','2a988750-3aa4-11ee-a6fb-12c7713c50b3'],313:['283/NAS','2a988750-3aa4-11ee-a6fb-12c7713c50b3']};
  function isService(x) { return serviceIds.has(x.priceId); }
  function serviceValid(x) { const m=serviceMap[x.priceId]; return !!m && x.code===m[0] && x.guid===m[1] && x.quantity===1; }
  function serviceSet(items) {return items.filter(isService).map(x=>x.priceId).sort((a,b)=>a-b).join(',');}
  function validServices(items) { const ids=serviceSet(items); return ['', '322','310,319','313,319'].includes(ids) && items.filter(isService).every(serviceValid); }
  function compatible(current,saved) {return !serviceSet(current) || serviceSet(current)===serviceSet(saved);}
  function readDetailed() {
    const items = read();

    const rows = Array.from(
      document.querySelectorAll(
        '.cart-table tr[data-micro="cartItem"]'
      )
    );

    return items.map(item => {
      if (isService(item)) {
        if (!serviceValid(item)) throw new Error('Neplatná služba nádobí.');
        return {...item,minQuantity:1,maxQuantity:1,quantityStep:1};
      }
      const matches = rows.filter(row =>
        row.getAttribute('data-micro-sku') ===
          item.code &&
        row.getAttribute('data-micro-identifier') ===
          item.guid
      );

      if (matches.length !== 1) {
        throw new Error(
          'Nejednoznačná položka košíku: ' +
          item.name
        );
      }

      const row = matches[0];

      const input = row.querySelector(
        'input[type="number"], input.amount'
      );

      if (
        !row.classList.contains('removeable') ||
        !input ||
        input.disabled ||
        input.readOnly ||
        item.unitPrice <= 0 ||
        Number(input.value) !== item.quantity
      ) {
        throw new Error(
          'Košík obsahuje speciální nebo neověřenou položku.'
        );
      }

      const detailed = {
        ...item,

        minQuantity: rule(
          input.getAttribute('min')
        ),

        maxQuantity: rule(
          input.getAttribute('max')
        ),

        quantityStep: rule(
          input.getAttribute('step')
        )
      };

      if (!validRules(detailed)) {
        throw new Error(
          'Nelze ověřit pravidla množství: ' +
          item.name
        );
      }

      if (!quantityAllowed(
        item.quantity,
        detailed
      )) {
        throw new Error(
          'Neplatné současné množství: ' +
          item.name
        );
      }

      return detailed;
    });
  }

  function validate(items, requireItemId = false) {
    return Array.isArray(items) &&
      items.every(x =>
        Number.isSafeInteger(x.priceId) &&
        x.priceId > 0 &&
        Number.isSafeInteger(x.quantity) &&
        x.quantity > 0 &&
        x.quantity <= 10000 &&
        Number.isFinite(x.unitPrice) &&
        x.unitPrice >= 0 &&
        Boolean(x.guid) &&
        Boolean(x.code) &&
        (!requireItemId || Boolean(x.itemId))
      ) &&
      new Set(items.map(x => x.priceId)).size ===
        items.length;
  }

  function validRules(item) {
    return item.minQuantity != null &&
      item.maxQuantity != null &&
      item.quantityStep != null &&
      item.minQuantity <= item.maxQuantity;
  }

  function quantityAllowed(quantity, item) {
    if (!Number.isSafeInteger(quantity)) return false;
    if (quantity < 1 || quantity > 10000) return false;

    if (
      item.minQuantity != null &&
      quantity < item.minQuantity
    ) return false;

    if (
      item.maxQuantity != null &&
      quantity > item.maxQuantity
    ) return false;

    if (
      item.minQuantity != null &&
      item.quantityStep != null &&
      (quantity - item.minQuantity) %
        item.quantityStep !== 0
    ) return false;

    return true;
  }

  function normalize(items) {
    return items.map(x => ({
      priceId: x.priceId,
      code: x.code,
      guid: x.guid,
      quantity: x.quantity
    })).sort((a, b) => a.priceId - b.priceId);
  }

  function same(a, b) {
    return JSON.stringify(normalize(a)) ===
      JSON.stringify(normalize(b));
  }

  function sameSnapshot(a, b) {
    return same(a, b) &&
      a.every(x => b.some(y =>
        x.priceId === y.priceId &&
        x.itemId === y.itemId &&
        x.unitPrice === y.unitPrice
      ));
  }

  function setQuantity(items, product, quantity) {
    const result = items
      .filter(x => x.priceId !== product.priceId)
      .map(x => ({ ...x }));

    if (quantity > 0) {
      result.push({
        ...product,
        quantity
      });
    }

    return result;
  }

  function mergeCarts(current, saved) {
    let result = current.map(x => ({ ...x }));

    for (const product of saved) {
      if (isService(product) && result.some(x=>x.priceId===product.priceId)) continue;
      const existing = result.find(
        x => x.priceId === product.priceId
      );

      if (
        existing &&
        (
          existing.guid !== product.guid ||
          existing.code !== product.code
        )
      ) {
        throw new Error(
          'Identifikátory produktů nesouhlasí.'
        );
      }

      result = setQuantity(
        result,
        existing || product,
        (existing?.quantity || 0) +
          product.quantity
      );
    }

    return result;
  }

  async function waitFor(expected) {
    const deadline = Date.now() + 15000;

    while (Date.now() < deadline) {
      const actual = read();

      if (
        validate(actual, true) &&
        same(actual, expected)
      ) {
        await sleep(350);

        const confirmed = read();

        if (
          validate(confirmed, true) &&
          same(confirmed, expected)
        ) {
          return confirmed;
        }
      }

      await sleep(300);
    }

    throw new Error(
      'Shoptet nepotvrdil požadovanou změnu košíku.'
    );
  }

  async function getProductPhoto(item) {
    // Primary source: stored product metadata.
    if (item.imageUrl) return item.imageUrl;

    // Fallback for older saved carts.
    const url = item.productUrl ||
      legacyProducts[item.priceId]?.url;

    if (!url) return '';

    try {
      const safe = safeUrl(url, 'product');

      if (!safe) return '';

      const local = new URL(safe);

      const response = await fetch(
        local.pathname,
        {
          credentials: 'omit',
          signal: AbortSignal.timeout(8000)
        }
      );

      if (!response.ok) return '';

      const doc = new DOMParser().parseFromString(
        await response.text(),
        'text/html'
      );

      return safeUrl(
        doc.querySelector('meta[property="og:image"]')
          ?.getAttribute('content'),
        'image'
      );

    } catch {
      return '';
    }
  }

  async function start() {
    const host = document.createElement('div');
    document.body.append(host);

    const root = host.attachShadow({
      mode: 'closed'
    });

    root.innerHTML = `
      <style>
        :host, * {
          box-sizing: border-box;
        }

        [hidden] {
          display: none !important;
        }

        dialog {
          width: min(540px, calc(100% - 28px));
          max-height: 90vh;
          max-height: 90dvh;
          padding: 0;
          border: 0;
          border-radius: 18px;
          overflow: auto;
          background: white;
          color: #242024;
          font: 15px/1.5 Helvetica, Arial, sans-serif;
          box-shadow: 0 24px 80px #24102240;
        }

        dialog::backdrop {
          background: #25131f80;
          backdrop-filter: blur(4px);
        }

        .header {
          background: #4b1735;
          padding: 17px 24px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .logo {
          width: 110px;
          max-height: 60px;
          object-fit: contain;
          object-position: left center;
          display: block;
        }

        .close-x {
          appearance: none;
          background: #ffffff15;
          color: white;
          width: 36px;
          height: 36px;
          border: 0;
          border-radius: 50%;
          cursor: pointer;
          font: 24px/1 Arial, sans-serif;
        }

        .intro {
          background: #fcf8f2;
          padding: 24px;
          border-bottom: 1px solid #eee6df;
        }

        .eyebrow {
          color: #86586a;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 1.6px;
          text-transform: uppercase;
          margin-bottom: 10px;
        }

        h2 {
          color: #4b1735;
          font-size: 27px;
          line-height: 1.15;
          letter-spacing: -.7px;
          margin: 0 0 12px;
          font-weight: 750;
        }

        .intro p {
          color: #62545d;
          font-size: 14px;
          margin: 0;
          line-height: 1.6;
        }

        .body {
          padding: 24px;
        }

        .section-label {
          font-size: 10px;
          font-weight: 700;
          color: #86586a;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          margin-bottom: 8px;
        }

        .item {
          display: grid;
          grid-template-columns:
            76px minmax(0, 1fr) auto;
          gap: 14px;
          align-items: center;
          padding: 14px 0;
          border-bottom: 1px solid #eee5eb;
        }

        .photo {
          width: 76px;
          height: 66px;
          background: #f5eff3;
          border-radius: 9px;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #86586a;
          font-size: 11px;
        }

        .photo img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .item-name {
          font-weight: 700;
          font-size: 14px;
          line-height: 1.4;
          overflow-wrap: anywhere;
          color: #242024;
          text-decoration: none;
        }

        a.item-name:hover {
          color: #4b1735;
          text-decoration: underline;
        }

        .item-meta {
          color: #85747e;
          font-size: 12px;
          margin-top: 5px;
        }

        .item-price {
          font-size: 14px;
          font-weight: 700;
          color: #4b1735;
          white-space: nowrap;
        }

        .existing {
          background: #faf6f8;
          border: 1px solid #eee1e9;
          padding: 16px;
          border-radius: 12px;
          margin-top: 20px;
        }

        .existing-heading {
          color: #4b1735;
          font-weight: 750;
          font-size: 15px;
        }

        .existing-info {
          color: #776773;
          font-size: 13px;
          margin: 6px 0 0;
        }

        .choices {
          display: grid;
          gap: 10px;
          margin-top: 16px;
        }

        .choice {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          padding: 14px;
          background: white;
          border: 1px solid #e8dce4;
          border-radius: 10px;
          cursor: pointer;
          transition:
            border-color .2s, background .2s;
        }

        .choice.active {
          background: #fbf5f8;
          border-color: #4b1735;
          box-shadow: 0 0 0 1px #4b1735;
        }

        .choice input {
          margin: 4px 0 0;
          width: 17px;
          height: 17px;
          flex: 0 0 17px;
          accent-color: #4b1735;
          cursor: pointer;
        }

        .choice-title {
          font-size: 14px;
          font-weight: 700;
          color: #4b1735;
          display: block;
        }

        .choice-desc {
          font-size: 12px;
          line-height: 1.5;
          color: #776773;
          display: block;
          margin-top: 4px;
        }

        .recommended {
          display: inline-block;
          margin-top: 6px;
          font-size: 10px;
          font-weight: 700;
          color: #276538;
        }

        .warning {
          color: #9c322e;
          background: #fff3f1;
          border-radius: 8px;
          font-size: 12px;
          padding: 12px;
          margin-top: 12px;
        }

        .confirm-replace {
          display: flex;
          align-items: flex-start;
          gap: 9px;
          margin-top: 12px;
          font-size: 12px;
          color: #654b5c;
          cursor: pointer;
        }

        .confirm-replace input {
          accent-color: #4b1735;
          flex-shrink: 0;
          margin-top: 3px;
        }

        .total {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 20px 0;
        }

        .total-label {
          color: #776773;
          font-size: 13px;
        }

        .total-price {
          color: #4b1735;
          font-size: 27px;
          font-weight: 800;
          letter-spacing: -.7px;
          white-space: nowrap;
        }

        .restore {
          appearance: none;
          width: 100%;
          background: #4b1735;
          color: white;
          border: 0;
          border-radius: 9px;
          padding: 16px;
          font: 700 15px Helvetica, Arial, sans-serif;
          cursor: pointer;
          transition: background .2s;
        }

        .restore:hover {
          background: #642248;
        }

        button:focus-visible,
        input:focus-visible,
        a:focus-visible {
          outline: 3px solid #b98ba6;
          outline-offset: 3px;
        }

        button:disabled {
          opacity: .6;
          cursor: default;
        }

        .status {
          margin: 12px 0;
          font-size: 13px;
          color: #776773;
          line-height: 1.5;
          text-align: center;
        }

        .status.error {
          background: #fff3f1;
          color: #9c322e;
          border-radius: 8px;
          padding: 12px;
        }

        .status.success {
          background: #edf7ee;
          color: #276538;
          border-radius: 8px;
          padding: 14px;
          font-weight: 700;
        }

        .status.success svg {
          display: block;
          width: 30px;
          height: 30px;
          margin: 0 auto 8px;
          animation: jcrSuccess .3s ease both;
        }

        .success-detail {
          display: block;
          font-size: 12px;
          font-weight: 400;
          margin-top: 5px;
        }

        .progress {
          height: 4px;
          background: #eee5eb;
          border-radius: 4px;
          overflow: hidden;
          margin: 14px 0;
        }

        .progress-bar {
          width: 0%;
          height: 100%;
          background: #4b1735;
          border-radius: 4px;
          transition: width .3s ease;
        }

        .close-link {
          appearance: none;
          background: none;
          color: #786471;
          border: 0;
          text-decoration: underline;
          cursor: pointer;
          font: 13px Helvetica, Arial, sans-serif;
          padding: 12px;
          display: block;
          margin: 0 auto;
        }

        .note {
          font-size: 11px;
          color: #95838d;
          text-align: center;
          margin: 12px 0 0;
        }

        @keyframes jcrSuccess {
          from {
            opacity: 0;
            transform: scale(.7);
          }

          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation: none !important;
            transition: none !important;
          }
        }

        @media (max-width: 480px) {
          dialog {
            width: calc(100% - 18px);
            border-radius: 14px;
          }

          .header {
            padding: 13px 18px;
          }

          .intro, .body {
            padding: 18px;
          }

          h2 {
            font-size: 24px;
          }

          .item {
            grid-template-columns:
              58px minmax(0, 1fr);
            gap: 5px 12px;
          }

          .photo {
            width: 58px;
            height: 58px;
            grid-row: span 2;
          }

          .item-price {
            grid-column: 2;
          }

          .total-price {
            font-size: 24px;
          }
        }
      
      /* JOJO Restore V7 – Design layer */

      dialog[open] {
        display: flex;
        flex-direction: column;
        width: min(590px, calc(100% - 32px));
        max-height: 92vh;
        max-height: 92dvh;
        overflow: hidden;
        overscroll-behavior: contain;
        border-radius: 20px;
      }

      .header {
        flex: 0 0 auto;
        padding: 12px 24px;
      }

      .logo {
        width: 90px;
        max-height: 45px;
      }

      .close-x {
        width: 34px;
        height: 34px;
        font-size: 21px;
      }

      .intro {
        flex: 0 0 auto;
        padding: 19px 24px;
      }

      .eyebrow {
        margin-bottom: 7px;
      }

      h2 {
        font-size: 26px;
        line-height: 1.18;
        margin-bottom: 8px;
      }

      .intro p {
        font-size: 13px;
      }

      .body {
        flex: 1 1 auto;
        min-height: 0;
        padding: 0;
        overflow: hidden;
        display: flex;
        flex-direction: column;
      }

      .jcr-scroll {
        flex: 1 1 auto;
        min-height: 0;
        overflow-y: auto;
        overscroll-behavior: contain;
        scrollbar-width: thin;
        scrollbar-color: #cbb7c3 transparent;
        padding: 18px 24px;
      }

      .section-label {
        margin-bottom: 5px;
      }

      .item {
        grid-template-columns:
          62px minmax(0, 1fr) auto;
        gap: 12px;
        padding: 11px 0;
      }

      .item:last-child {
        border-bottom: 0;
      }

      .photo {
        width: 62px;
        height: 58px;
        border-radius: 8px;
      }

      .item-name {
        font-size: 13px;
      }

      .item-meta {
        font-size: 12px;
        margin-top: 3px;
      }

      .item-price {
        font-size: 13px;
      }

      .existing {
        margin-top: 16px;
        padding: 14px;
      }

      .choices {
        margin-top: 12px;
        gap: 8px;
      }

      .choice {
        padding: 12px;
      }

      .jcr-footer {
        flex: 0 0 auto;
        position: relative;
        background: #fff;
        border-top: 1px solid #e8dce4;
        box-shadow: 0 -7px 22px
          rgba(75, 23, 53, .05);
        padding: 14px 24px 12px;
        padding-bottom: max(
          12px,
          env(safe-area-inset-bottom)
        );
      }

      .total {
        padding: 0 0 12px;
      }

      .total-price {
        font-size: 26px;
      }

      .restore {
        min-height: 48px;
        padding: 14px;
        border-radius: 9px;
        font-size: 14px;
      }

      .restore:not(:disabled):active {
        transform: scale(.99);
      }

      .status {
        margin: 8px 0 2px;
        font-size: 12px;
      }

      .progress {
        margin: 10px 0 5px;
        height: 5px;
        background: #eee5eb;
      }

      .progress-bar {
        transition: width .4s
          cubic-bezier(.2,.7,.2,1);
      }

      .close-link {
        padding: 9px 5px;
        font-size: 12px;
      }

      .note {
        margin-top: 0;
        font-size: 10px;
      }

      @media (max-width: 480px) {
        dialog[open] {
          width: calc(100% - 20px);
          max-height: 94vh;
          max-height: 94dvh;
          border-radius: 16px;
        }

        .header {
          padding: 10px 16px;
        }

        .logo {
          width: 78px;
          max-height: 39px;
        }

        .intro {
          padding: 14px 16px;
        }

        h2 {
          font-size: 23px;
          letter-spacing: -.5px;
        }

        .intro p {
          font-size: 12px;
        }

        .jcr-scroll {
          padding: 12px 16px;
        }

        .item {
          grid-template-columns:
            49px minmax(0, 1fr) auto;
          gap: 9px;
          padding: 10px 0;
        }

        .photo {
          width: 49px;
          height: 49px;
          grid-row: auto;
        }

        .item-name {
          font-size: 12px;
        }

        .item-meta {
          font-size: 11px;
        }

        .item-price {
          grid-column: auto;
          font-size: 12px;
        }

        .jcr-footer {
          padding: 12px 16px;
          padding-bottom: max(
            12px,
            env(safe-area-inset-bottom)
          );
        }

        .total-price {
          font-size: 24px;
        }

        .total-label {
          font-size: 12px;
        }

        .existing {
          padding: 12px;
        }
      }

      @media (max-height: 650px) {
        .intro {
          padding-top: 10px;
          padding-bottom: 10px;
        }

        h2 {
          font-size: 20px;
        }

        .header {
          padding-top: 7px;
          padding-bottom: 7px;
        }
      }

      @media (max-height: 450px) {
        dialog[open] {
          display: block;
          overflow-y: auto;
        }

        .body {
          display: block;
          overflow: visible;
        }

        .jcr-scroll {
          overflow: visible;
        }

        .jcr-footer {
          position: sticky;
          bottom: 0;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        *, *::before, *::after {
          animation: none !important;
          transition: none !important;
        }
      }
    

      /* JOJO Restore V8 – Final UX */

      dialog[open] {
        width: min(620px, calc(100% - 32px));
        max-height: 92vh;
        max-height: 92dvh;
        border-radius: 20px;
        overflow: hidden;
      }

      .header {
        padding: 10px 24px;
      }

      .logo {
        width: 86px;
        max-height: 43px;
      }

      .close-x {
        width: 34px;
        height: 34px;
      }

      .intro {
        padding: 16px 24px;
      }

      .eyebrow {
        margin-bottom: 5px;
      }

      h2 {
        font-size: 25px;
        line-height: 1.15;
        margin-bottom: 7px;
      }

      .intro p {
        font-size: 13px;
      }

      .jcr-scroll {
        flex: 1 1 auto;
        min-height: 70px;
        overflow-y: auto;
        overscroll-behavior: contain;
        padding: 14px 24px;
        scrollbar-width: thin;
        scrollbar-color: #bda5b3 transparent;
        scrollbar-gutter: stable;
      }

      .section-label {
        margin-bottom: 4px;
      }

      .item {
        padding: 10px 0;
        grid-template-columns:
          62px minmax(0, 1fr) auto;
        gap: 12px;
      }

      .photo {
        width: 62px;
        height: 52px;
        border-radius: 7px;
      }

      .item-name {
        font-size: 13px;
      }

      .item-meta {
        font-size: 12px;
        margin-top: 3px;
      }

      .item-price {
        font-size: 13px;
      }

      .jcr-footer {
        flex: 0 0 auto;
        padding: 12px 24px 10px;
        padding-bottom: max(
          10px,
          env(safe-area-inset-bottom)
        );
        background: #fff;
        border-top: 1px solid #e8dce4;
        box-shadow:
          0 -8px 26px rgba(75, 23, 53, .05);
      }

      .existing {
        margin: 0 0 12px;
        padding: 0;
        border: 0;
        border-radius: 0;
        background: transparent;
      }

      .existing-heading {
        color: #4b1735;
        font-size: 13px;
        font-weight: 700;
        margin-bottom: 2px;
      }

      .existing-info {
        margin: 0;
        font-size: 12px;
        color: #776773;
      }

      .choices {
        display: grid;
        grid-template-columns:
          minmax(0, 1fr) minmax(0, 1fr);
        gap: 9px;
        margin-top: 10px;
      }

      .choice {
        min-width: 0;
        min-height: 66px;
        padding: 10px;
        gap: 8px;
        border-radius: 9px;
        align-items: flex-start;
        transition:
          background .2s,
          border-color .2s;
      }

      .choice.active {
        background: #faf3f7;
        border-color: #4b1735;
        box-shadow: 0 0 0 1px #4b1735;
      }

      .choice input {
        width: 15px;
        height: 15px;
        flex: 0 0 15px;
        margin-top: 2px;
      }

      .choice-title {
        font-size: 12px;
        line-height: 1.35;
        font-weight: 700;
      }

      .choice-desc {
        font-size: 11px;
        line-height: 1.4;
        margin-top: 3px;
      }

      .recommended {
        font-size: 9px;
        margin-top: 4px;
      }

      .warning {
        margin-top: 8px;
        padding: 8px 10px;
        font-size: 11px;
        line-height: 1.4;
      }

      .confirm-replace {
        margin-top: 8px;
        font-size: 12px;
        line-height: 1.4;
        align-items: center;
        min-height: 28px;
      }

      .confirm-replace input {
        width: 16px;
        height: 16px;
        margin: 0;
      }

      .total {
        padding: 10px 0 12px;
        border-top: 1px solid #eee5eb;
      }

      .existing[hidden] + .total {
        border-top: 0;
        padding-top: 0;
      }

      .total-label {
        font-size: 12px;
      }

      .total-price {
        font-size: 27px;
        font-weight: 800;
      }

      .restore {
        min-height: 48px;
        padding: 14px;
        border-radius: 9px;
        font-size: 14px;
      }

      .restore:not(:disabled):active {
        transform: scale(.99);
      }

      .status {
        font-size: 11px;
        line-height: 1.4;
        margin: 8px 0 2px;
      }

      .close-link {
        font-size: 12px;
        padding: 8px 4px;
      }

      .note {
        margin-top: 0;
        font-size: 10px;
      }

      .progress {
        margin: 10px 0 4px;
        height: 5px;
      }

      .progress-bar {
        transition: width .4s
          cubic-bezier(.2,.7,.2,1);
      }

      @media (max-width: 480px) {
        dialog[open] {
          width: calc(100% - 18px);
          max-height: 95vh;
          max-height: 95dvh;
          border-radius: 16px;
        }

        .header {
          padding: 9px 16px;
        }

        .logo {
          width: 74px;
          max-height: 37px;
        }

        .intro {
          padding: 12px 16px;
        }

        h2 {
          font-size: 22px;
          margin-bottom: 6px;
        }

        .intro p {
          font-size: 12px;
        }

        .jcr-scroll {
          padding: 10px 16px;
        }

        .item {
          grid-template-columns:
            46px minmax(0, 1fr) auto;
          gap: 8px;
          padding: 9px 0;
        }

        .photo {
          width: 46px;
          height: 46px;
          grid-row: auto;
        }

        .item-name {
          font-size: 12px;
        }

        .item-meta {
          font-size: 11px;
        }

        .item-price {
          font-size: 12px;
          grid-column: auto;
        }

        .jcr-footer {
          padding: 10px 16px 8px;
          padding-bottom: max(
            8px,
            env(safe-area-inset-bottom)
          );
        }

        .existing {
          margin-bottom: 8px;
        }

        .choices {
          gap: 7px;
          margin-top: 8px;
        }

        .choice {
          padding: 9px;
          gap: 6px;
        }

        .choice-title {
          font-size: 11px;
        }

        .choice-desc {
          font-size: 10px;
        }

        .total {
          padding: 9px 0 10px;
        }

        .total-price {
          font-size: 24px;
        }

        .restore {
          min-height: 46px;
          font-size: 13px;
        }
      }

      @media (max-width: 350px) {
        .item {
          grid-template-columns:
            42px minmax(0, 1fr);
        }

        .photo {
          width: 42px;
          height: 42px;
          grid-row: span 2;
        }

        .item-price {
          grid-column: 2;
        }
      }

      @media (max-height: 720px) {
        .intro {
          padding-top: 9px;
          padding-bottom: 9px;
        }

        h2 {
          font-size: 21px;
        }

        .header {
          padding-top: 7px;
          padding-bottom: 7px;
        }

        .choice-desc {
          line-height: 1.3;
        }
      }

      /*
       * Accessibility fallback for short screens.
       * Keep every control reachable.
       */

      @media (max-height: 620px),
             (max-width: 380px) and
             (max-height: 740px) {

        dialog[open] {
          display: block;
          overflow-y: auto;
          overscroll-behavior: contain;
        }

        .body {
          display: block;
          overflow: visible;
        }

        .jcr-scroll {
          min-height: 0;
          max-height: 220px;
          overflow-y: auto;
        }

        .jcr-footer {
          position: relative;
          bottom: auto;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        *, *::before, *::after {
          animation: none !important;
          transition: none !important;
        }
      }
    

      /* JOJO Restore V10 – Product-first layout */

      dialog[open] {
        width: min(720px, calc(100% - 32px));
        max-height: 94vh;
        max-height: 94dvh;
        border-radius: 20px;
        overflow: hidden;
        display: flex;
        flex-direction: column;
      }

      .header {
        padding: 8px 24px;
        flex: 0 0 auto;
      }

      .logo {
        width: 82px;
        max-height: 42px;
      }

      .close-x {
        width: 34px;
        height: 34px;
      }

      .intro {
        padding: 12px 24px;
        flex: 0 0 auto;
      }

      .eyebrow {
        font-size: 9px;
        letter-spacing: 1.4px;
        margin-bottom: 5px;
      }

      h2 {
        font-size: 24px;
        line-height: 1.15;
        margin: 0 0 5px;
      }

      h2 br {
        display: none;
      }

      .intro p {
        font-size: 12px;
        line-height: 1.4;
      }

      .body {
        flex: 1 1 auto;
        display: flex;
        flex-direction: column;
        min-height: 0;
        overflow: hidden;
        padding: 0;
      }

      .jcr-scroll {
        flex: 1 1 auto;
        min-height: 0;
        max-height: none;
        overflow-y: auto;
        overscroll-behavior: contain;
        scrollbar-width: thin;
        scrollbar-color: #bda5b3 transparent;
        scrollbar-gutter: stable;
        padding: 10px 24px;
      }

      .section-label {
        font-size: 10px;
        margin-bottom: 4px;
        padding: 3px 0;
      }

      .item {
        grid-template-columns:
          62px minmax(0, 1fr) auto;
        gap: 12px;
        padding: 7px 0;
        min-height: 62px;
      }

      .photo {
        width: 62px;
        height: 49px;
        border-radius: 7px;
      }

      .item-name {
        font-size: 13px;
        line-height: 1.35;
      }

      .item-meta {
        font-size: 12px;
        margin-top: 2px;
      }

      .item-price {
        font-size: 13px;
      }

      .jcr-footer {
        flex: 0 0 auto;
        position: relative;
        bottom: auto;
        background: #fff;
        border-top: 1px solid #e8dce4;
        box-shadow:
          0 -6px 20px rgba(75, 23, 53, .05);
        padding: 10px 24px 8px;
        padding-bottom: max(
          8px,
          env(safe-area-inset-bottom)
        );
      }

      .existing {
        margin: 0 0 8px;
        padding: 0;
        border: 0;
        background: transparent;
      }

      .existing-heading {
        font-size: 12px;
        font-weight: 700;
        margin: 0;
      }

      .existing-info {
        font-size: 11px;
        line-height: 1.4;
        margin-top: 2px;
      }

      .choices {
        display: grid;
        grid-template-columns:
          minmax(0, 1fr) minmax(0, 1fr);
        gap: 8px;
        margin-top: 7px;
      }

      .choice {
        min-height: 0;
        padding: 8px 10px;
        align-items: flex-start;
        gap: 7px;
        border-radius: 8px;
      }

      .choice input {
        width: 15px;
        height: 15px;
        flex: 0 0 15px;
        margin-top: 1px;
      }

      .choice-title {
        font-size: 12px;
        line-height: 1.3;
      }

      .choice-desc {
        font-size: 11px;
        line-height: 1.3;
        margin-top: 2px;
      }

      .recommended {
        display: none;
      }

      .warning {
        margin-top: 6px;
        padding: 7px 9px;
        font-size: 11px;
        line-height: 1.3;
      }

      .confirm-replace {
        margin-top: 6px;
        min-height: 24px;
        font-size: 11px;
      }

      .total {
        padding: 7px 0 9px;
      }

      .total-price {
        font-size: 25px;
      }

      .restore {
        min-height: 46px;
        padding: 12px;
        font-size: 14px;
      }

      .status {
        margin: 6px 0 0;
        font-size: 11px;
        line-height: 1.4;
      }

      .progress {
        margin: 8px 0 3px;
      }

      .close-link {
        padding: 6px 4px;
        font-size: 12px;
      }

      .note {
        margin: 0;
        font-size: 9px;
      }

      @media (max-width: 480px) {
        dialog[open] {
          width: calc(100% - 18px);
          max-height: 95vh;
          max-height: 95dvh;
          border-radius: 15px;
        }

        .header {
          padding: 7px 14px;
        }

        .logo {
          width: 72px;
          max-height: 36px;
        }

        .intro {
          padding: 10px 14px;
        }

        h2 {
          font-size: 21px;
          line-height: 1.15;
        }

        .intro p {
          font-size: 11px;
        }

        .jcr-scroll {
          padding: 7px 14px;
        }

        .item {
          grid-template-columns:
            48px minmax(0, 1fr) auto;
          gap: 8px;
          min-height: 56px;
          padding: 6px 0;
        }

        .photo {
          width: 48px;
          height: 44px;
          grid-row: auto;
        }

        .item-name {
          font-size: 12px;
        }

        .item-meta {
          font-size: 11px;
        }

        .item-price {
          font-size: 12px;
          grid-column: auto;
        }

        .jcr-footer {
          padding: 8px 14px;
          padding-bottom: max(
            8px,
            env(safe-area-inset-bottom)
          );
        }

        .choices {
          gap: 6px;
        }

        .choice {
          padding: 7px;
          gap: 5px;
        }

        .choice-title {
          font-size: 11px;
        }

        .choice-desc {
          font-size: 10px;
        }

        .total-price {
          font-size: 23px;
        }

        .restore {
          min-height: 44px;
          font-size: 13px;
        }
      }

      @media (max-width: 350px) {
        .item {
          grid-template-columns:
            42px minmax(0, 1fr);
        }

        .photo {
          width: 42px;
          height: 42px;
          grid-row: span 2;
        }

        .item-price {
          grid-column: 2;
        }
      }

      /* Short-screen accessibility fallback */

      @media (max-height: 620px),
             (max-width: 380px) and
             (max-height: 740px) {

        dialog[open] {
          display: block;
          overflow-y: auto;
        }

        .body {
          display: block;
          overflow: visible;
        }

        .jcr-scroll {
          min-height: 0;
          max-height: 240px;
          overflow-y: auto;
        }

        .jcr-footer {
          position: relative;
          bottom: auto;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        *, *::before, *::after {
          animation: none !important;
          transition: none !important;
        }
      }
    
</style>

      <dialog aria-labelledby="jcr-title">
        <div class="header">
          <img class="logo" alt="JOJO Catering">

          <button type="button" class="close-x"
            aria-label="Zavřít">×</button>
        </div>

        <div class="intro">
          <div class="eyebrow">Vítejte zpět</div>

          <h2 id="jcr-title">
            Vaše pohoštění<br>na Vás počká.
          </h2>

          <p>
            Obnovte svůj uložený košík a pokračujte
            tam, kde jste skončili.
          </p>
        </div>

        <div class="body">
<div class="jcr-scroll">
          <div class="section-label">
            Váš uložený výběr
          </div>

          <div class="items"></div>

          </div>
<div class="jcr-footer">
<div class="existing" hidden>
            <div class="existing-heading">
              V košíku již máte produkty
            </div>

            <div class="existing-info"></div>

            <div class="choices"
              role="radiogroup"
              aria-label="Způsob obnovení košíku">

              <label class="choice active">
                <input type="radio"
                  name="jcr-mode"
                  value="merge" checked>

                <span>
                  <span class="choice-title">
                    Spojit oba košíky
                  </span>

                  <span class="choice-desc">
                    Přidat uložené produkty k současným. Množství se sečte.
                  </span>

                  <span class="recommended">
                    Doporučujeme
                  </span>
                </span>
              </label>

              <label class="choice">
                <input type="radio"
                  name="jcr-mode"
                  value="replace">

                <span>
                  <span class="choice-title">
                    Nahradit současný košík
                  </span>

                  <span class="choice-desc">
                    Ponechat pouze uložené produkty.
                  </span>
                </span>
              </label>
            </div>

            <div class="warning" hidden>
              Současný obsah košíku bude upraven
              podle uloženého výběru.
              Při chybě může zůstat košík
              obnovený pouze částečně.
            </div>

            <label class="confirm-replace" hidden>
              <input type="checkbox">
              Souhlasím s nahrazením současného košíku.
            </label>
          </div>

          
<div class="total" hidden>
            <span class="total-label">
              Aktuální odhad hodnoty
            </span>

            <strong class="total-price">—</strong>
          </div>

          <button type="button" class="restore" hidden>
            Obnovit nákupní košík →
          </button>

          <div class="progress" hidden aria-hidden="true">
            <div class="progress-bar"></div>
          </div>

          <p class="status"
            role="status"
            aria-live="polite">
            Načítáme uložený výběr…
          </p>

          <button type="button" class="close-link">
            Zavřít
          </button>

          <p class="note">
            Interní test · JOJO Cart Recovery V10
          </p>
        </div>
      </div>
</dialog>
    `;

    const $ = selector => root.querySelector(selector);

    const dialog = $('dialog');
    const status = $('.status');
    const itemsWrap = $('.items');
    const restore = $('.restore');
    const close = $('.close-link');
    const closeX = $('.close-x');

    const total = $('.total');
    const totalPrice = $('.total-price');
    const totalLabel = $('.total-label');

    const progress = $('.progress');
    const progressBar = $('.progress-bar');

    const existing = $('.existing');
    const existingInfo = $('.existing-info');
    const warning = $('.warning');
    const confirmation = $('.confirm-replace');
    const confirmInput = $('.confirm-replace input');

    const radios = Array.from(
      root.querySelectorAll('input[name="jcr-mode"]')
    );

    $('.logo').src = logo;

    let busy = false;
    let closeTimer = null;
    let mode = 'restore';
    let original = [];
    let saved = [];
    let savedTotal = 0;

    function clearHash() {
      if (location.hash === match[0]) {
        history.replaceState(
          history.state,
          '',
          location.pathname + location.search
        );
      }
    }

    function safeClose() {
      if (!busy && dialog.open) {
        dialog.close();
      }
    }

    close.onclick = safeClose;
    closeX.onclick = safeClose;

    dialog.addEventListener('cancel', e => {
      if (busy) e.preventDefault();
    });

    dialog.addEventListener('close', () => {
      clearTimeout(closeTimer);
      clearHash();
      host.remove();
    });

    function autoClose() {
      closeTimer = setTimeout(() => {
        if (!dialog.open || busy) return;

        if (
          window.matchMedia(
            '(prefers-reduced-motion: reduce)'
          ).matches ||
          typeof dialog.animate !== 'function'
        ) {
          dialog.close();
          return;
        }

        try {
          const animation = dialog.animate(
            [
              { opacity: 1, transform: 'scale(1)' },
              { opacity: 0, transform: 'scale(.97)' }
            ],
            {
              duration: 250,
              easing: 'ease-in-out',
              fill: 'forwards'
            }
          );

          animation.onfinish = () => {
            if (dialog.open) dialog.close();
          };

          animation.oncancel = () => {
            if (dialog.open) dialog.close();
          };

        } catch {
          if (dialog.open) dialog.close();
        }

      }, 1500);
    }

    function showSuccess(changed) {
      status.className = 'status success';

      status.innerHTML = `
        <svg viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true">
          <circle cx="12" cy="12" r="10"></circle>
          <path d="m8 12 3 3 5-6"></path>
        </svg>
      `;

      const message = document.createElement('span');

      message.textContent =
        mode === 'merge'
          ? 'Vaše košíky byly úspěšně spojeny.'
          : 'Váš košík byl úspěšně obnoven.';

      status.append(message);

      const detail = document.createElement('span');

      detail.className = 'success-detail';

      detail.textContent = changed
        ? 'Aktuální ceny se liší od uloženého výběru. Zkontrolujte výslednou hodnotu.'
        : 'Přecházíme do Vašeho košíku…';

      status.append(detail);
    }

    function updateChoice() {
      const replacing = mode === 'replace';

      warning.hidden = !replacing;
      confirmation.hidden = !replacing;

      radios.forEach(input => {
        input.closest('.choice').classList.toggle(
          'active',
          input.checked
        );
      });

      restore.disabled =
        busy || (replacing && !confirmInput.checked);

      if (mode === 'merge') {
        restore.textContent = 'Spojit oba košíky →';
        totalLabel.textContent = 'Předpokládaná hodnota';

        totalPrice.textContent = money(
          cartTotal(mergeCarts(original,saved))
        );

      } else if (replacing) {
        restore.textContent = 'Nahradit košík →';
        totalLabel.textContent = 'Aktuální odhad hodnoty';
        totalPrice.textContent = money(savedTotal);

      } else {
        restore.textContent = 'Obnovit nákupní košík →';
        totalLabel.textContent = 'Aktuální odhad hodnoty';
        totalPrice.textContent = money(savedTotal);
      }
    }

    radios.forEach(input => {
      input.addEventListener('change', () => {
        if (busy) return;

        mode = input.value;
        confirmInput.checked = false;

        updateChoice();
      });
    });

    confirmInput.addEventListener(
      'change',
      updateChoice
    );

    function renderProduct(item) {
      const row = document.createElement('div');
      row.className = 'item';

      const photo = document.createElement('div');
      photo.className = 'photo';
      photo.textContent = 'JOJO';

      const info = document.createElement('div');

      const url = item.productUrl ||
        safeUrl(
          legacyProducts[item.priceId]?.url,
          'product'
        );

      const name = document.createElement(
        url ? 'a' : 'div'
      );

      name.className = 'item-name';
      name.textContent = item.name;

      if (url) {
        name.href = url;
        name.target = '_blank';
        name.rel = 'noopener noreferrer';
      }

      const meta = document.createElement('div');
      meta.className = 'item-meta';

      const unit = item.unit ||
        legacyProducts[item.priceId]?.unit || '';

      meta.textContent = unit
        ? item.quantity + ' ' + unit
        : 'Množství: ' + item.quantity;

      const price = document.createElement('div');

      price.className = 'item-price';

      price.textContent = money(
        item.unitPrice * item.quantity
      );

      info.append(name, meta);
      row.append(photo, info, price);
      itemsWrap.append(row);

      getProductPhoto(item).then(url => {
        if (!url || !host.isConnected) return;

        const img = document.createElement('img');

        img.alt = item.name;
        img.decoding = 'async';
        img.referrerPolicy = 'no-referrer';

        img.onload = () => {
          if (host.isConnected) {
            photo.replaceChildren(img);
          }
        };

        img.src = url;
      });
    }

    dialog.showModal();

    try {
      for (
        let i = 0;
        i < 50 && (
          typeof window.getShoptetDataLayer !== 'function' ||
          typeof window.shoptet?.cartShared?.addToCart !== 'function'
        );
        i++
      ) await sleep(200);

      const api = window.shoptet?.cartShared;

      if (
        typeof window.getShoptetDataLayer !== 'function' ||
        typeof api?.addToCart !== 'function' ||
        typeof api?.removeFromCart !== 'function'
      ) {
        throw new Error(
          'Košík se nepodařilo načíst.'
        );
      }

      const response = await fetch(endpoint, {
        method: 'POST',
        credentials: 'omit',
        redirect: 'error',
        headers: {
          'Content-Type': 'text/plain;charset=UTF-8'
        },
        body: JSON.stringify({
          id, token
        }),
        signal: AbortSignal.timeout(30000)
      });

      if (!response.ok) {
        throw new Error(
          'Uložený košík se nepodařilo načíst.'
        );
      }

      const data = await response.json();

      if (!host.isConnected) return;

      if (!data.ok) {
        throw new Error(
          'Uložený košík již není dostupný nebo vypršela platnost odkazu.'
        );
      }

      if (
        !Array.isArray(data.cart?.items) ||
        !data.cart.items.length ||
        data.cart.total == null ||
        !Number.isFinite(Number(data.cart.total))
      ) {
        throw new Error(
          'Uložené položky nejsou platné.'
        );
      }

      saved = data.cart.items.map(normalizeItem);
      savedTotal = Number(data.cart.total);

      if (
        !validate(saved) ||
        saved.some(x => x.unitPrice <= 0 && !isService(x)) || !validServices(saved) ||
        saved.some(x =>
          !validRules(x) &&
          !Object.hasOwn(legacyProducts, x.priceId)
        ) ||
        saved.some(x =>
          !quantityAllowed(x.quantity, x)
        ) ||
        Math.abs(cartTotal(saved) - savedTotal) > 0.01
      ) {
        throw new Error(
          'Uložené produkty nelze bezpečně obnovit.'
        );
      }

      original = readDetailed();

      if (!validate(original, true) || !validServices(original)) {
        throw new Error(
          'Současný košík obsahuje neověřené položky.'
        );
      }

      if (!compatible(original,saved)) throw new Error('Současný košík má jiné nádobí. V tomto interním testu nejprve ručně sjednoťte výběr nádobí nebo použijte prázdný košík. Nic jsme nezměnili.');
      saved.forEach(renderProduct);

      $('.section-label').textContent =
        'Váš uložený výběr · ' + saved.length;

      total.hidden = false;
      totalPrice.textContent = money(savedTotal);

      if (original.length) {
        mode = 'merge';
        existing.hidden = false;

        existingInfo.textContent =
          original.length + ' položek v hodnotě ' +
          money(cartTotal(original));

        close.textContent =
          'Ponechat současný košík';
      }

      restore.hidden = false;

      status.textContent =
        data.priceChanged ? 'Cena se změnila z '+money(data.savedTotal)+' na '+money(savedTotal)+'. Dostupnost ověří Shoptet při obnovení.' : 'Cena podle aktuálního katalogu. Dostupnost ověří Shoptet při obnovení.';

      updateChoice();

      console.log('[JCR Restore V10 Preview]', {
        ok: true,
        products: saved.length,
        dynamicPhotos: saved.filter(
          x => x.imageUrl
        ).length,
        dynamicLinks: saved.filter(
          x => x.productUrl
        ).length,
        quantityRules: saved.filter(
          validRules
        ).length,
        savedTotal,
        originalItems: original.length
      });

      restore.onclick = async () => {
        if (busy) return;

        if (
          mode === 'replace' &&
          !confirmInput.checked
        ) return;

        busy = true;

        restore.disabled = true;
        close.disabled = true;
        closeX.disabled = true;

        radios.forEach(x => x.disabled = true);

        confirmInput.disabled = true;

        restore.textContent =
          'Obnovujeme košík…';

        progress.hidden = false;
        progressBar.style.width = '0%';

        let attempted = false;
        let shouldClose = false;

        try {
          let current = readDetailed();

          if (!sameSnapshot(current, original)) {
            throw new Error(
              'Košík se mezitím změnil. Otevřete odkaz znovu.'
            );
          }

          const target = mode === 'merge'
            ? mergeCarts(current, saved)
            : saved.map(x => ({ ...x }));

          if (!validate(target) || !validServices(target)) {
            throw new Error(
              'Výsledné množství produktů není platné.'
            );
          }

          // Validate identities and quantity constraints
          // before starting any cart modifications.

          for (const item of target) {
            const present = current.find(
              x => x.priceId === item.priceId
            );

            if (
              present &&
              (
                present.guid !== item.guid ||
                present.code !== item.code
              )
            ) {
              throw new Error(
                'Identifikace produktu se změnila: ' +
                item.name
              );
            }

            const constraints = present || item;

            if (!quantityAllowed(
              item.quantity,
              constraints
            )) {
              throw new Error(
                'Požadované množství není dostupné: ' +
                item.name
              );
            }
          }

          const estimatedTotal =
            mode === 'merge'
              ? cartTotal(mergeCarts(original,saved))
              : savedTotal;

          if (mode === "replace" && current.some(x => target.some(y=>y.priceId===x.priceId && y.quantity<x.quantity))) throw new Error("V tomto interním testu nelze bezpečně snížit množství při nahrazení. Košík zůstal nezměněn.");
          const operations = [];

          // First add food, then dish selection, then return service.

          for (const item of [...target].sort((a,b)=>(isService(a)?([310,313].includes(a.priceId)?2:1):0)-(isService(b)?([310,313].includes(b.priceId)?2:1):0))) {
            const present = current.find(
              x => x.priceId === item.priceId
            );

            const difference =
              item.quantity -
              (present?.quantity || 0);

            if (difference > 0) {
              operations.push({
                type: 'add',
                item,
                amount: difference
              });
            }
          }

          // Remove surplus items only in replace mode.

          if (mode === 'replace') {
            for (const item of current) {
              const wanted = target.find(
                x => x.priceId === item.priceId
              );

              if (!wanted) {
                operations.push({
                  type: 'remove',
                  item
                });

              } else if (
                wanted.quantity < item.quantity
              ) {
                operations.push({
                  type: 'remove',
                  item
                });

                operations.push({
                  type: 'add',
                  item: wanted,
                  amount: wanted.quantity
                });
              }
            }
          }

          let expected = current.map(
            x => ({ ...x })
          );

          for (
            let i = 0;
            i < operations.length;
            i++
          ) {
            const operation = operations[i];

            current = read();

            if (
              !validate(current, true) ||
              !same(current, expected)
            ) {
              throw new Error(
                'Obsah košíku se neočekávaně změnil.'
              );
            }

            status.textContent =
              'Upravujeme košík · ' +
              (i + 1) + ' z ' +
              operations.length;

            const present = current.find(
              x => x.priceId ===
                operation.item.priceId
            );

            if (operation.type === 'add') {
              const quantity =
                (present?.quantity || 0) +
                operation.amount;

              expected = setQuantity(
                current,
                operation.item,
                quantity
              );

              attempted = true;

              api.addToCart({
                priceId: operation.item.priceId,
                amount: operation.amount
              }, true);

            } else {
              if (!present?.itemId) {
                throw new Error(
                  'Položku nelze bezpečně odstranit.'
                );
              }

              expected = setQuantity(
                current,
                present,
                0
              );

              attempted = true;

              api.removeFromCart({
                itemId: present.itemId
              });
            }

            await waitFor(expected);

            progressBar.style.width =
              (
                (i + 1) /
                operations.length *
                100
              ) + '%';
          }

          const actual = read();

          if (
            !validate(actual, true) ||
            !same(actual, target)
          ) {
            throw new Error(
              'Výsledný košík neodpovídá požadovanému výběru.'
            );
          }

          // Verify actual cart quantity rules after
          // the final Shoptet update.

          let verified = false;

          for (let i = 0; i < 15; i++) {
            try {
              const detailed = readDetailed();

              if (same(detailed, target)) {
                verified = true;
                break;
              }
            } catch (error) {}

            await sleep(300);
          }

          if (!verified) {
            throw new Error(
              'Aktuální množstevní pravidla nelze potvrdit.'
            );
          }

          const currentTotal = cartTotal(actual);

          const changedTotal =
            Math.abs(
              currentTotal - estimatedTotal
            ) > 0.01;

          const changedPrices = [
            ...saved,
            ...(mode === 'merge' ? original : [])
          ].some(item => {
            const currentItem = actual.find(
              x => x.priceId === item.priceId
            );

            return !currentItem ||
              Math.abs(
                currentItem.unitPrice -
                item.unitPrice
              ) > 0.01;
          });

          const changed =
            changedTotal || changedPrices;

          clearHash();

          totalPrice.textContent = money(currentTotal);
          totalLabel.textContent = 'Aktuální hodnota';

          existing.hidden = true;
          restore.hidden = true;
          progress.hidden = true;

          close.textContent = 'Přejít do košíku';

          showSuccess(changed);

          shouldClose = !changed;

          console.log('[JCR Restore V10]', {
            ok: true,
            mode,
            originalItemCount: original.length,
            savedItemCount: saved.length,
            finalItemCount: actual.length,
            dynamicPhotos: saved.filter(
              x => x.imageUrl
            ).length,
            quantityRulesVerified: verified,
            quantity: actual.reduce(
              (sum, x) => sum + x.quantity,
              0
            ),
            savedTotal,
            estimatedTotal,
            currentTotal,
            priceChanged: changed,
            autoClose: shouldClose
          });

        } catch (error) {
          status.className = 'status error';

          status.textContent = error.message +
            (
              attempted
                ? ' Košík může být upraven pouze částečně. Zkontrolujte jeho obsah. Operaci automaticky neopakujeme.'
                : ''
            );

          restore.hidden = true;
          progress.hidden = true;

          console.warn('[JCR Restore V10]', {
            ok: false,
            mode,
            message: error.message,
            partialChangesPossible: attempted
          });

        } finally {
          busy = false;
          close.disabled = false;
          closeX.disabled = false;
        }

        if (shouldClose) autoClose();
      };

    } catch (error) {
      status.className = 'status error';
      status.textContent = error.message;
      restore.hidden = true;

      console.warn('[JCR Restore V10 Preview]', {
        ok: false,
        message: error.message
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener(
      'DOMContentLoaded',
      start,
      { once: true }
    );
  } else {
    start();
  }
})();
