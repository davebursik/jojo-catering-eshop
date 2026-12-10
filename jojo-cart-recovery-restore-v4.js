
/* JOJO Cart Recovery V4 – Product photos & automatic modal closing */
(() => {
  'use strict';

  if (
    !['www.jojocatering.cz', 'jojocatering.cz'].includes(location.hostname) ||
    !/^\/kosik\/?$/.test(location.pathname)
  ) return;

  const match = /^#jojo-cart-test=([a-f0-9]{64})$/.exec(location.hash);

  if (!match || window.__jcrRestoreV4) return;
  window.__jcrRestoreV4 = true;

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

  const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

  const money = n =>
    new Intl.NumberFormat('cs-CZ', {
      style: 'currency',
      currency: 'CZK',
      minimumFractionDigits: 0,
      maximumFractionDigits: 2
    }).format(Number(n));

  const read = () => {
    const cart = window.getShoptetDataLayer('cart');

    if (!Array.isArray(cart)) {
      throw new Error('Obsah košíku nelze ověřit.');
    }

    return cart.map(x => ({
      priceId: Number(x.priceId),
      quantity: Number(x.quantity),
      unitPrice: Number(x.priceWithVat)
    }));
  };

  const same = (a, b) =>
    a.length === b.length &&
    b.every(x => a.some(y =>
      y.priceId === x.priceId &&
      y.quantity === x.quantity
    ));

  async function getProductPhoto(priceId) {
    const product = products[priceId];

    if (!product) return null;

    try {
      const response = await fetch(product.url, {
        credentials: 'omit',
        signal: AbortSignal.timeout(8000)
      });

      if (!response.ok) return null;

      const html = await response.text();

      const doc = new DOMParser().parseFromString(
        html,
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

        .items {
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
          justify-content: center;
          align-items: center;
          color: #86586a;
          font-size: 11px;
          text-align: center;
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
          transition: background .2s ease;
        }

        .restore:hover {
          background: #642248;
        }

        button:focus-visible {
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
            Interní test · JOJO Cart Recovery V4
          </p>
        </div>

      </dialog>
    `;

    const dialog = root.querySelector('dialog');
    const status = root.querySelector('.status');
    const itemsWrap = root.querySelector('.items');
    const restore = root.querySelector('.restore');
    const close = root.querySelector('.close-link');
    const closeX = root.querySelector('.close-x');
    const total = root.querySelector('.total');
    const totalPrice = root.querySelector('.total-price');
    const progress = root.querySelector('.progress');
    const progressBar = root.querySelector('.progress-bar');

    root.querySelector('.logo').src = logo;

    let busy = false;
    let closeTimer = null;

    const safeClose = () => {
      if (!busy && dialog.open) {
        dialog.close();
      }
    };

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
              {
                opacity: 1,
                transform: 'scale(1)'
              },
              {
                opacity: 0,
                transform: 'scale(0.97)'
              }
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
        'Váš košík byl úspěšně obnoven.';

      status.append(message);

      const detail = document.createElement('span');
      detail.className = 'success-detail';

      detail.textContent = changed
        ? 'Upozornění: celková cena se mezitím změnila.'
        : 'Přecházíme do Vašeho košíku…';

      status.append(detail);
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

      if (
        typeof window.getShoptetDataLayer !== 'function' ||
        typeof window.shoptet?.cartShared?.addToCart !== 'function'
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

      const items = data.cart?.items;

      if (
        !Array.isArray(items) ||
        !items.length ||
        items.some(x =>
          !Number.isSafeInteger(x.priceId) ||
          x.priceId < 1 ||
          !Number.isSafeInteger(x.quantity) ||
          x.quantity < 1
        ) ||
        new Set(items.map(x => x.priceId)).size !== items.length ||
        data.cart.total == null ||
        !Number.isFinite(Number(data.cart.total))
      ) {
        throw new Error('Uložené položky nejsou platné.');
      }

      for (const item of items) {
        const row = document.createElement('div');
        row.className = 'item';

        const photo = document.createElement('div');
        photo.className = 'photo';
        photo.textContent = 'JOJO';

        const info = document.createElement('div');

        const name = document.createElement('div');
        name.className = 'item-name';
        name.textContent = String(
          item.name || 'Produkt'
        );

        const meta = document.createElement('div');
        meta.className = 'item-meta';

        const unit = products[item.priceId]?.unit || '';

        meta.textContent = unit
          ? `${item.quantity} ${unit}`
          : `Množství: ${item.quantity}`;

        const price = document.createElement('div');
        price.className = 'item-price';

        const unitPrice = Number(item.unitPrice);

        if (
          item.unitPrice != null &&
          Number.isFinite(unitPrice)
        ) {
          price.textContent = money(
            unitPrice * item.quantity
          );
        }

        info.append(name, meta);
        row.append(photo, info, price);
        itemsWrap.append(row);

        getProductPhoto(item.priceId).then(url => {
          if (!url || !host.isConnected) return;

          const img = document.createElement('img');

          img.alt = String(item.name || 'Produkt');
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

      root.querySelector('.section-label').textContent =
        `Váš uložený výběr · ${items.length}`;

      totalPrice.textContent = money(data.cart.total);
      total.hidden = false;

      if (read().length) {
        throw new Error(
          'V košíku již máte produkty. V tomto testu je ponecháme beze změny. Obnovu vyzkoušejte v prázdném košíku.'
        );
      }

      status.textContent =
        'Aktuální ceny a dostupnost ověříme při obnovení.';

      restore.hidden = false;

      restore.onclick = async () => {
        if (busy) return;

        busy = true;

        restore.disabled = true;
        close.disabled = true;
        closeX.disabled = true;

        restore.textContent = 'Obnovujeme košík…';

        progress.hidden = false;
        progressBar.style.width = '0%';

        let attempted = false;
        let shouldClose = false;

        try {
          if (read().length) {
            throw new Error(
              'Košík již není prázdný.'
            );
          }

          const expected = [];

          for (const item of items) {
            if (!same(read(), expected)) {
              throw new Error(
                'Košík se mezitím změnil.'
              );
            }

            expected.push({
              priceId: item.priceId,
              quantity: item.quantity
            });

            status.textContent =
              `Obnovujeme položku ${expected.length} z ${items.length}…`;

            attempted = true;

            window.shoptet.cartShared.addToCart({
              priceId: item.priceId,
              amount: item.quantity
            }, true);

            const deadline = Date.now() + 15000;

            while (!same(read(), expected)) {
              if (Date.now() > deadline) {
                throw new Error(
                  'Shoptet nepotvrdil přidání položky.'
                );
              }

              await sleep(300);
            }

            progressBar.style.width =
              `${expected.length / items.length * 100}%`;
          }

          const actual = read();

          if (!same(actual, items)) {
            throw new Error(
              'Obsah košíku neodpovídá uloženému výběru.'
            );
          }

          const currentTotal = actual.reduce(
            (sum, x) => sum + x.quantity * x.unitPrice,
            0
          );

          if (!Number.isFinite(currentTotal)) {
            throw new Error(
              'Košík byl přidán, ale aktuální cenu nelze ověřit.'
            );
          }

          const changed =
            Math.abs(
              currentTotal - Number(data.cart.total)
            ) > 0.01;

          history.replaceState(
            history.state,
            '',
            location.pathname + location.search
          );

          totalPrice.textContent = money(currentTotal);

          root.querySelector('.total-label').textContent =
            'Aktuální hodnota';

          progressBar.style.width = '100%';

          restore.hidden = true;
          progress.hidden = true;

          close.textContent = 'Přejít do košíku';

          showSuccess(changed);

          shouldClose = !changed;

          console.log('[JCR Restore V4]', {
            ok: true,
            itemCount: actual.length,
            quantity: actual.reduce(
              (s, x) => s + x.quantity,
              0
            ),
            savedTotal: data.cart.total,
            currentEstimatedTotal: currentTotal,
            priceChanged: changed,
            autoClose: shouldClose
          });

        } catch (e) {
          status.className = 'status error';

          status.textContent = e.message +
            (attempted
              ? ' Některé položky mohou být přidány. Zkontrolujte košík.'
              : '');

          restore.hidden = true;
          progress.hidden = true;

          console.warn(
            '[JCR Restore V4] Obnova zastavena.'
          );

        } finally {
          busy = false;
          close.disabled = false;
          closeX.disabled = false;
        }

        if (shouldClose) {
          autoClose();
        }
      };

    } catch (e) {
      status.className = 'status error';
      status.textContent = e.message;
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
