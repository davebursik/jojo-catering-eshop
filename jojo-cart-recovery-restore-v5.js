
/* JOJO Cart Recovery Restore V5
   Merge, replace, product photos & automatic closing
   Internal test mode
*/

(() => {
  'use strict';

  if (
    !['www.jojocatering.cz', 'jojocatering.cz'].includes(location.hostname) ||
    !/^\/kosik\/?$/.test(location.pathname)
  ) return;

  const match = /^#jojo-cart-test=([a-f0-9]{64})$/.exec(location.hash);

  if (!match || window.__jcrRestoreV5) return;
  window.__jcrRestoreV5 = true;

  const token = match[1];

  const endpoint =
    'https://script.google.com/macros/s/AKfycby5kimYFhPvGMBliodn2qzFkWTkl09TKANFHJWmCQ9tdUp_G3K77X9IIp8VG7mhU9Ys/exec';

  const logo =
    'https://www.jojocatering.cz/user/documents/upload/cropped-Bez-n%C3%A1zvu-1-2.png';

  const products = {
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

  function read() {
    const cart = window.getShoptetDataLayer('cart');

    if (!Array.isArray(cart)) {
      throw new Error('Obsah košíku nelze ověřit.');
    }

    return cart.map(x => ({
      name: String(x.name || 'Produkt'),
      priceId: Number(x.priceId),
      itemId: String(x.itemId || ''),
      quantity: Number(x.quantity),
      unitPrice: Number(x.priceWithVat)
    }));
  }

  function validate(items, requireItemId = false) {
    return Array.isArray(items) &&
      items.every(x =>
        Number.isSafeInteger(x.priceId) &&
        x.priceId > 0 &&
        Number.isSafeInteger(x.quantity) &&
        x.quantity > 0 &&
        x.unitPrice != null &&
        Number.isFinite(Number(x.unitPrice)) &&
        Number(x.unitPrice) >= 0 &&
        (!requireItemId || Boolean(x.itemId))
      ) &&
      new Set(items.map(x => x.priceId)).size === items.length;
  }

  function normalize(items) {
    return items.map(x => ({
      priceId: x.priceId,
      quantity: x.quantity
    })).sort((a, b) => a.priceId - b.priceId);
  }

  function same(a, b) {
    return JSON.stringify(normalize(a)) ===
      JSON.stringify(normalize(b));
  }

  function sameSnapshot(a, b) {
    if (!same(a, b)) return false;

    return a.every(x => b.some(y =>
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
      const existing = result.find(
        x => x.priceId === product.priceId
      );

      result = setQuantity(
        result,
        existing || product,
        (existing?.quantity || 0) + product.quantity
      );
    }

    return result;
  }

  async function waitFor(expected) {
    const deadline = Date.now() + 15000;

    while (Date.now() < deadline) {
      const actual = read();

      if (validate(actual, true) && same(actual, expected)) {
        await sleep(350);

        const confirmed = read();

        if (validate(confirmed, true) && same(confirmed, expected)) {
          return confirmed;
        }
      }

      await sleep(300);
    }

    throw new Error(
      'Shoptet nepotvrdil požadovanou změnu košíku.'
    );
  }

  async function getProductPhoto(priceId) {
    const product = products[priceId];

    if (!product) return null;

    try {
      const response = await fetch(product.url, {
        credentials: 'omit',
        signal: AbortSignal.timeout(8000)
      });

      if (!response.ok) return null;

      const doc = new DOMParser().parseFromString(
        await response.text(),
        'text/html'
      );

      const image = doc
        .querySelector('meta[property="og:image"]')
        ?.getAttribute('content');

      if (!image) return null;

      const url = new URL(image, location.origin);

      if (
        url.protocol !== 'https:' ||
        ![
          'cdn.myshoptet.com',
          'www.jojocatering.cz',
          'jojocatering.cz'
        ].includes(url.hostname)
      ) return null;

      return url.href;

    } catch {
      return null;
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
          background: #fff;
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
          grid-template-columns: 76px minmax(0, 1fr) auto;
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
          position: relative;
          display: flex;
          align-items: flex-start;
          gap: 12px;
          padding: 14px;
          background: #fff;
          border: 1px solid #e8dce4;
          border-radius: 10px;
          cursor: pointer;
          transition: border-color .2s, background .2s;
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
        input:focus-visible {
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
            grid-template-columns: 58px minmax(0, 1fr);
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
          <div class="section-label">
            Váš uložený výběr
          </div>

          <div class="items"></div>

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
                    Ponecháme současné produkty
                    a přidáme uložený výběr.
                    Množství stejných produktů se sečte.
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
                    V košíku zůstane pouze
                    Vaše uložené občerstvení.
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
              Uložená hodnota
            </span>

            <strong class="total-price">—</strong>
          </div>

          <button type="button" class="restore" hidden>
            Obnovit nákupní košík →
          </button>

          <div class="progress" hidden aria-hidden="true">
            <div class="progress-bar"></div>
          </div>

          <p class="status" role="status" aria-live="polite">
            Načítáme uložený výběr…
          </p>

          <button type="button" class="close-link">
            Zavřít
          </button>

          <p class="note">
            Interní test · JOJO Cart Recovery V5
          </p>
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
        ? 'Upozornění: aktuální ceny se liší od uloženého výběru.'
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
          cartTotal(original) + savedTotal
        );

      } else if (replacing) {
        restore.textContent = 'Nahradit košík →';
        totalLabel.textContent = 'Uložená hodnota';
        totalPrice.textContent = money(savedTotal);

      } else {
        restore.textContent = 'Obnovit nákupní košík →';
        totalLabel.textContent = 'Uložená hodnota';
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

    confirmInput.addEventListener('change', updateChoice);

    function renderProduct(item) {
      const row = document.createElement('div');
      row.className = 'item';

      const photo = document.createElement('div');
      photo.className = 'photo';
      photo.textContent = 'JOJO';

      const info = document.createElement('div');

      const name = document.createElement('div');
      name.className = 'item-name';
      name.textContent = item.name;

      const meta = document.createElement('div');
      meta.className = 'item-meta';

      const unit = products[item.priceId]?.unit || '';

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

      getProductPhoto(item.priceId).then(url => {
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
        throw new Error('Košík se nepodařilo načíst.');
      }

      const response = await fetch(endpoint, {
        method: 'POST',
        credentials: 'omit',
        redirect: 'follow',
        headers: {
          'Content-Type': 'text/plain;charset=UTF-8'
        },
        body: JSON.stringify({
          action: 'loadPreview',
          token
        })
      });

      const data = await response.json();

      if (!data.ok) {
        throw new Error(
          'Uložený košík již není dostupný nebo vypršela platnost odkazu.'
        );
      }

      if (
        !validate(data.cart?.items) ||
        !data.cart.items.length ||
        data.cart.total == null ||
        !Number.isFinite(Number(data.cart.total))
      ) {
        throw new Error('Uložené položky nejsou platné.');
      }

      saved = data.cart.items.map(x => ({
        ...x,
        name: String(x.name || 'Produkt'),
        unitPrice: Number(x.unitPrice)
      }));

      savedTotal = Number(data.cart.total);

      original = read();

      if (!validate(original, true)) {
        throw new Error(
          'Současný košík obsahuje položky, které zatím nelze bezpečně obnovit.'
        );
      }

      saved.forEach(renderProduct);

      $('.section-label').textContent =
        'Váš uložený výběr · ' + saved.length;

      total.hidden = false;
      totalPrice.textContent = money(savedTotal);

      /*
        During internal testing, nonempty cart operations
        are limited to the three verified products.
      */

      if (
        original.length &&
        [...original, ...saved].some(
          item => !Object.hasOwn(products, item.priceId)
        )
      ) {
        throw new Error(
          'Tento košík obsahuje dosud neověřené produkty. Jeho obsah ponecháváme beze změny.'
        );
      }

      if (original.length) {
        mode = 'merge';
        existing.hidden = false;

        existingInfo.textContent =
          original.length + ' položek v hodnotě ' +
          money(cartTotal(original));

        close.textContent = 'Ponechat současný košík';
      }

      restore.hidden = false;

      status.textContent =
        'Aktuální ceny a dostupnost ověříme při obnovení.';

      updateChoice();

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

        restore.textContent = 'Obnovujeme košík…';

        progress.hidden = false;
        progressBar.style.width = '0%';

        let attempted = false;
        let shouldClose = false;

        try {
          let current = read();

          if (!sameSnapshot(current, original)) {
            throw new Error(
              'Košík se mezitím změnil. Otevřete odkaz znovu.'
            );
          }

          const target = mode === 'merge'
            ? mergeCarts(original, saved)
            : saved.map(x => ({ ...x }));

          if (!validate(target)) {
            throw new Error(
              'Výsledné množství produktů není platné.'
            );
          }

          const estimatedTotal =
            mode === 'merge'
              ? cartTotal(original) + savedTotal
              : savedTotal;

          const operations = [];

          /*
            1. Add missing products and quantities first.
          */

          for (const item of target) {
            const present = current.find(
              x => x.priceId === item.priceId
            );

            const difference =
              item.quantity - (present?.quantity || 0);

            if (difference > 0) {
              operations.push({
                type: 'add',
                item,
                amount: difference
              });
            }
          }

          /*
            2. Remove surplus items only in replace mode.

            For reduced quantities use the already tested
            remove and add mechanism.
          */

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

              } else if (wanted.quantity < item.quantity) {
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

          let expected = current.map(x => ({ ...x }));

          for (let i = 0; i < operations.length; i++) {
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
              (i + 1) + ' z ' + operations.length;

            const present = current.find(
              x => x.priceId === operation.item.priceId
            );

            if (operation.type === 'add') {
              expected = setQuantity(
                current,
                operation.item,
                (present?.quantity || 0) +
                  operation.amount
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
              ((i + 1) / operations.length * 100) + '%';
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

          const currentTotal = cartTotal(actual);

          const changedTotal =
            Math.abs(currentTotal - estimatedTotal) > 0.01;

          const changedPrices = [...saved,
            ...(mode === 'merge' ? original : [])
          ].some(item => {
            const currentItem = actual.find(
              x => x.priceId === item.priceId
            );

            return !currentItem ||
              Math.abs(
                currentItem.unitPrice - item.unitPrice
              ) > 0.01;
          });

          const changed = changedTotal || changedPrices;

          history.replaceState(
            history.state,
            '',
            location.pathname + location.search
          );

          totalPrice.textContent = money(currentTotal);
          totalLabel.textContent = 'Aktuální hodnota';

          existing.hidden = true;
          restore.hidden = true;
          progress.hidden = true;

          close.textContent = 'Přejít do košíku';

          showSuccess(changed);

          shouldClose = !changed;

          console.log('[JCR Restore V5]', {
            ok: true,
            mode,
            originalItemCount: original.length,
            savedItemCount: saved.length,
            finalItemCount: actual.length,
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
            (attempted
              ? ' Košík může být upraven pouze částečně. Zkontrolujte jeho obsah. Operaci automaticky neopakujeme.'
              : '');

          restore.hidden = true;
          progress.hidden = true;

          console.warn('[JCR Restore V5]', {
            ok: false,
            mode,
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
