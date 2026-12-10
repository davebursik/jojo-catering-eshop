/* JOJO Cart Recovery – test-only automatic link handler. Improved UI V2. */
(() => {
  'use strict';

  if (!['www.jojocatering.cz', 'jojocatering.cz'].includes(location.hostname) || !/^\/kosik\/?$/.test(location.pathname)) return;

  const match = /^#jojo-cart-test=([a-f0-9]{64})$/.exec(location.hash);
  if (!match || window.__jcrRestoreV2) return;
  window.__jcrRestoreV2 = true;

  const token = match[1];
  const endpoint = 'https://script.google.com/macros/s/AKfycby5kimYFhPvGMBliodn2qzFkWTkl09TKANFHJWmCQ9tdUp_G3K77X9IIp8VG7mhU9Ys/exec';

  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  const read = () => {
    const cart = window.getShoptetDataLayer('cart');
    if (!Array.isArray(cart)) throw new Error('Obsah košíku nelze ověřit.');
    return cart.map((x) => ({
      priceId: Number(x.priceId),
      quantity: Number(x.quantity),
      unitPrice: Number(x.priceWithVat)
    }));
  };

  const same = (a, b) =>
    a.length === b.length &&
    b.every((x) => a.some((y) => y.priceId === x.priceId && y.quantity === x.quantity));

  const money = (n) =>
    new Intl.NumberFormat('cs-CZ', { style: 'currency', currency: 'CZK' }).format(Number(n || 0));

  async function start() {
    const host = document.createElement('div');
    document.body.append(host);

    const root = host.attachShadow({ mode: 'closed' });

    root.innerHTML = `
      <style>
        :host, * { box-sizing: border-box; }
        dialog {
          box-sizing: border-box;
          width: min(520px, calc(100% - 28px));
          max-height: 88vh;
          overflow: auto;
          border: 0;
          border-radius: 22px;
          padding: 0;
          background: #fffdfd;
          color: #2f2430;
          font: 15px/1.5 Helvetica, Arial, sans-serif;
          box-shadow: 0 30px 80px rgba(34, 12, 28, 0.28);
        }
        dialog::backdrop {
          background: rgba(39, 19, 34, 0.48);
          backdrop-filter: blur(4px);
        }
        .wrap {
          position: relative;
          overflow: hidden;
          border-radius: 22px;
          background:
            radial-gradient(circle at top right, rgba(126, 36, 88, 0.08), transparent 28%),
            linear-gradient(180deg, #fffefe 0%, #fffafc 100%);
        }
        .topbar {
          padding: 22px 24px 16px;
          background: linear-gradient(180deg, #fff 0%, #fcf6f9 100%);
          border-bottom: 1px solid #f0dde8;
        }
        .eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: #7d556c;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 1.35px;
          text-transform: uppercase;
          margin-bottom: 10px;
        }
        .eyebrow-dot {
          width: 8px;
          height: 8px;
          border-radius: 999px;
          background: #5a173f;
          display: inline-block;
          box-shadow: 0 0 0 6px rgba(90, 23, 63, 0.08);
        }
        h2 {
          margin: 0;
          font-size: 22px;
          line-height: 1.15;
          color: #4b1735;
          letter-spacing: -0.02em;
          font-weight: 800;
        }
        .lead {
          margin: 12px 0 0;
          color: #4e404c;
          font-size: 16px;
          line-height: 1.45;
        }
        .body {
          padding: 18px 24px 24px;
        }
        .summary {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 14px;
          padding: 16px 18px;
          border-radius: 16px;
          background: linear-gradient(180deg, #fff 0%, #fbf3f7 100%);
          border: 1px solid #eed9e5;
          margin-bottom: 18px;
        }
        .summary-label {
          color: #7a5b6d;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 1.2px;
          text-transform: uppercase;
          margin-bottom: 5px;
        }
        .summary-title {
          color: #3e2e38;
          font-size: 14px;
          line-height: 1.35;
        }
        .summary-price {
          flex: 0 0 auto;
          color: #4b1735;
          font-size: 24px;
          line-height: 1;
          font-weight: 800;
          letter-spacing: -0.03em;
          white-space: nowrap;
        }
        .section-label {
          color: #7a5b6d;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 1.2px;
          text-transform: uppercase;
          margin: 0 0 10px;
        }
        .items {
          display: grid;
          gap: 10px;
          margin-bottom: 18px;
        }
        .item {
          display: grid;
          grid-template-columns: 1fr auto;
          gap: 10px 14px;
          align-items: center;
          padding: 14px 16px;
          border-radius: 14px;
          background: #fff;
          border: 1px solid #f0e2ea;
        }
        .item-name {
          color: #2d2430;
          font-size: 16px;
          line-height: 1.35;
          font-weight: 700;
        }
        .item-meta {
          color: #7a6270;
          font-size: 14px;
          line-height: 1.35;
          margin-top: 3px;
        }
        .item-qty {
          color: #4b1735;
          font-size: 14px;
          font-weight: 700;
          white-space: nowrap;
          background: #faf2f6;
          border: 1px solid #eddce6;
          border-radius: 999px;
          padding: 7px 11px;
        }
        .status {
          margin: 0 0 18px;
          padding: 12px 14px;
          border-radius: 12px;
          background: #faf5f8;
          color: #5f4d5a;
          font-size: 14px;
          line-height: 1.45;
          border: 1px solid #efe1e8;
        }
        .actions {
          display: grid;
          gap: 10px;
        }
        button {
          appearance: none;
          border: 0;
          border-radius: 12px;
          padding: 15px 16px;
          font: inherit;
          cursor: pointer;
          transition: transform .15s ease, opacity .15s ease, background .15s ease, color .15s ease, box-shadow .15s ease;
        }
        button:hover { transform: translateY(-1px); }
        button:active { transform: translateY(0); }
        button:disabled {
          opacity: 0.55;
          cursor: default;
          transform: none;
        }
        .restore {
          background: linear-gradient(180deg, #6a1f4a 0%, #4b1735 100%);
          color: #fff;
          font-weight: 800;
          box-shadow: 0 10px 24px rgba(75, 23, 53, 0.22);
        }
        .secondary {
          background: #f7f0f4;
          color: #4b1735;
          font-weight: 700;
          border: 1px solid #ead7e2;
        }
        .close-x {
          position: absolute;
          top: 14px;
          right: 14px;
          width: 38px;
          height: 38px;
          border-radius: 999px;
          border: 1px solid #eee0e8;
          background: rgba(255,255,255,0.92);
          color: #6c4d61;
          font-size: 18px;
          line-height: 1;
          font-weight: 700;
          box-shadow: 0 8px 20px rgba(50, 20, 40, 0.08);
          padding: 0;
        }
        .close-x:hover {
          background: #fff;
          color: #4b1735;
        }
        .footer-note {
          margin-top: 14px;
          color: #8b7381;
          font-size: 12px;
          line-height: 1.45;
          text-align: center;
        }
        @media (max-width: 560px) {
          dialog {
            width: min(100% - 18px, 100%);
            border-radius: 18px;
          }
          .topbar {
            padding: 18px 18px 14px;
          }
          .body {
            padding: 16px 18px 18px;
          }
          h2 {
            font-size: 20px;
          }
          .lead {
            font-size: 15px;
          }
          .summary {
            flex-direction: column;
            align-items: flex-start;
          }
          .summary-price {
            font-size: 22px;
          }
          .item {
            grid-template-columns: 1fr;
          }
          .item-qty {
            justify-self: start;
          }
        }
      </style>

      <dialog aria-labelledby="jcr-heading">
        <div class="wrap">
          <button class="close-x" type="button" aria-label="Zavřít">×</button>

          <div class="topbar">
            <div class="eyebrow"><span class="eyebrow-dot"></span>JOJO CATERING · TEST</div>
            <h2 id="jcr-heading">Váš uložený košík</h2>
            <p class="lead">Našli jsme Vaše uložené občerstvení. Pokud chcete, obnovíme ho zpět do košíku.</p>
          </div>

          <div class="body">
            <div class="summary">
              <div>
                <div class="summary-label">Uložená hodnota</div>
                <div class="summary-title">Aktuální ceny a dostupnost ověří Shoptet při obnovení.</div>
              </div>
              <div class="summary-price">—</div>
            </div>

            <div class="section-label">Uložené položky</div>
            <div class="items"></div>

            <p class="status" role="status" aria-live="polite">Načítáme uložený výběr…</p>

            <div class="actions">
              <button class="restore" type="button" hidden>Obnovit košík</button>
              <button class="secondary" type="button">Zavřít</button>
            </div>

            <div class="footer-note">Testovací režim JOJO Cart Recovery</div>
          </div>
        </div>
      </dialog>
    `;

    const dialog = root.querySelector('dialog');
    const status = root.querySelector('.status');
    const itemsWrap = root.querySelector('.items');
    const restoreBtn = root.querySelector('.restore');
    const closeBtn = root.querySelector('.secondary');
    const closeX = root.querySelector('.close-x');
    const priceNode = root.querySelector('.summary-price');

    let busy = false;

    const safeClose = () => {
      if (!busy) dialog.close();
    };

    closeBtn.onclick = safeClose;
    closeX.onclick = safeClose;

    dialog.addEventListener('cancel', (e) => {
      if (busy) e.preventDefault();
    });

    dialog.addEventListener('close', () => host.remove());

    dialog.showModal();

    try {
      for (let i = 0; i < 50 && (typeof window.getShoptetDataLayer !== 'function' || typeof window.shoptet?.cartShared?.addToCart !== 'function'); i++) {
        await sleep(200);
      }

      if (typeof window.shoptet?.cartShared?.addToCart !== 'function') {
        throw new Error('Košík se nepodařilo načíst.');
      }

      const res = await fetch(endpoint, {
        method: 'POST',
        credentials: 'omit',
        redirect: 'follow',
        headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
        body: JSON.stringify({ action: 'loadPreview', token })
      });

      const data = await res.json();

      if (!data.ok) {
        throw new Error(
          data.code === 'NOT_FOUND'
            ? 'Odkaz již není platný. Vytvořte nový.'
            : 'Uložený košík nyní nelze načíst.'
        );
      }

      const items = data.cart?.items;

      if (
        !Array.isArray(items) ||
        !items.length ||
        items.some(
          (x) =>
            !Number.isSafeInteger(x.priceId) ||
            x.priceId < 1 ||
            !Number.isSafeInteger(x.quantity) ||
            x.quantity < 1
        ) ||
        new Set(items.map((x) => x.priceId)).size !== items.length
      ) {
        throw new Error('Uložené položky nejsou platné.');
      }

      if (read().length) {
        throw new Error('V košíku již máte produkty. V tomto testu je ponecháme beze změny. Obnovu vyzkoušejte v prázdném košíku.');
      }

      itemsWrap.innerHTML = '';
      for (const item of items) {
        const row = document.createElement('div');
        row.className = 'item';
        row.innerHTML = `
          <div>
            <div class="item-name">${item.name}</div>
            <div class="item-meta">Připraveno k obnovení</div>
          </div>
          <div class="item-qty">Množství: ${item.quantity}</div>
        `;
        itemsWrap.append(row);
      }

      priceNode.textContent = money(data.cart.total);
      status.textContent = 'Vše je připraveno. Pokud chcete pokračovat, obnovíme uložený košík zpět do nákupu.';
      restoreBtn.hidden = false;

      restoreBtn.onclick = async () => {
        if (busy) return;
        busy = true;
        restoreBtn.disabled = true;
        closeBtn.disabled = true;
        closeX.disabled = true;

        let attempted = false;

        try {
          if (read().length) {
            throw new Error('Košík již není prázdný.');
          }

          const expected = [];

          for (const item of items) {
            if (!same(read(), expected)) {
              throw new Error('Košík se mezitím změnil.');
            }

            expected.push({ priceId: item.priceId, quantity: item.quantity });
            status.textContent = `Obnovujeme položku ${expected.length} z ${items.length}…`;
            attempted = true;

            window.shoptet.cartShared.addToCart(
              { priceId: item.priceId, amount: item.quantity },
              true
            );

            const deadline = Date.now() + 15000;
            while (!same(read(), expected)) {
              if (Date.now() > deadline) {
                throw new Error('Shoptet nepotvrdil přidání položky.');
              }
              await sleep(300);
            }
          }

          const actual = read();
          if (!same(actual, items)) {
            throw new Error('Obsah košíku neodpovídá uloženému výběru.');
          }

          const total = actual.reduce((sum, x) => sum + x.quantity * x.unitPrice, 0);

          history.replaceState(history.state, '', location.pathname + location.search);
          priceNode.textContent = money(total);
          status.textContent =
            'Košík byl úspěšně obnoven.' +
            (Math.abs(total - Number(data.cart.total)) > 0.01
              ? ` Aktuální hodnota je ${money(total)} – cena se mezitím změnila.`
              : ` Aktuální hodnota je ${money(total)}.`);

          restoreBtn.hidden = true;

          console.log('[JCR Restore V2]', {
            ok: true,
            itemCount: actual.length,
            quantity: actual.reduce((s, x) => s + x.quantity, 0),
            savedTotal: data.cart.total,
            currentEstimatedTotal: total
          });
        } catch (e) {
          status.textContent =
            e.message +
            (attempted
              ? ' Některé položky mohou být přidány. Zkontrolujte košík; požadavky neopakujeme.'
              : '');
          console.warn('[JCR Restore V2] Obnova zastavena.');
        } finally {
          busy = false;
          closeBtn.disabled = false;
          closeX.disabled = false;
        }
      };
    } catch (e) {
      status.textContent = e.message;
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, { once: true });
  } else {
    start();
  }
})();
