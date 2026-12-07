(function () {
  'use strict';

  const KEY = 'jojoCalendarPreviewV1';
  if (!/^\/objednavka\/krok-1\/?$/.test(location.pathname)) return;
  try { if (sessionStorage.getItem(KEY) !== '1') return; } catch (_) { return; }
  if (window.__jojoCalendarPreviewV2) return;
  window.__jojoCalendarPreviewV2 = true;

  const DAYS = ['Neděle', 'Pondělí', 'Úterý', 'Středa', 'Čtvrtek', 'Pátek', 'Sobota'];
  const MONTHS = ['ledna', 'února', 'března', 'dubna', 'května', 'června', 'července', 'srpna', 'září', 'října', 'listopadu', 'prosince'];
  const SLOTS = Array.from({ length: 12 }, (_, i) => {
    const from = String(i + 8).padStart(2, '0') + ':00';
    const to = String(i + 9).padStart(2, '0') + ':00';
    return from + ' - ' + to;
  });

  function rules(now, blocked) {
    const parts = Object.fromEntries(
      new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Europe/Prague',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        hourCycle: 'h23'
      }).formatToParts(now).map(function (x) { return [x.type, x.value]; })
    );

    const start = new Date(Date.UTC(
      +parts.year,
      +parts.month - 1,
      +parts.day + (+parts.hour < 10 ? 1 : 2)
    ));

    const denied = new Set(blocked || []);
    const iso = function (d) { return d.toISOString().slice(0, 10); };

    function allowed(value) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
      const d = new Date(value + 'T00:00:00Z');
      return !isNaN(d) && iso(d) === value && d >= start && !denied.has(value);
    }

    function next(n) {
      const out = [];
      const d = new Date(start);
      for (let i = 0; i < 3660 && out.length < n; i++, d.setUTCDate(d.getUTCDate() + 1)) {
        const value = iso(d);
        if (allowed(value)) out.push(value);
      }
      return out;
    }

    return { allowed: allowed, next: next, start: start, denied: denied };
  }

  function currentRules() {
    return rules(
      new Date(),
      typeof datesToDisable !== 'undefined' && Array.isArray(datesToDisable) ? datesToDisable : []
    );
  }

  function fullLabel(value) {
    const d = new Date(value + 'T00:00:00Z');
    return DAYS[d.getUTCDay()] + ' ' + d.getUTCDate() + '. ' + MONTHS[d.getUTCMonth()];
  }

  function shortLabel(value) {
    const d = new Date(value + 'T00:00:00Z');
    return DAYS[d.getUTCDay()] + ' ' + d.getUTCDate() + '. ' + MONTHS[d.getUTCMonth()];
  }

  function noteRemark(value, time) {
    const d = new Date(value + 'T00:00:00Z');
    return 'Zvolené datum: ' + DAYS[d.getUTCDay()] + ': ' + d.getUTCDate() + '.' + (d.getUTCMonth() + 1) + '.' + d.getUTCFullYear() + ', Na čas: ' + time;
  }

  function start() {
    if (document.getElementById('jojo-calendar-preview-v2')) return;

    const root = document.createElement('section');
    root.id = 'jojo-calendar-preview-v2';
    root.setAttribute('data-clarity-mask', 'true');

    const style = document.createElement('style');
    style.textContent = [
      '#jojo-calendar-preview-v2{--wine:#4C1536;--wine-2:#6d3657;--gold:#b48b52;--line:#eadce4;--bg:#fff;--soft:#faf6f8;--soft-2:#f4edf1;--text:#4c1536;box-sizing:border-box;max-width:820px;margin:22px auto;padding:24px;border:1px solid var(--line);border-radius:20px;background:linear-gradient(180deg,#fff 0%,#fcf9fb 100%);box-shadow:0 12px 34px rgba(76,21,54,.08);color:var(--text);font:inherit}',
      '#jojo-calendar-preview-v2 *{box-sizing:border-box}',
      '#jojo-calendar-preview-v2 .jc-top{display:flex;align-items:flex-start;justify-content:space-between;gap:16px;margin-bottom:14px}',
      '#jojo-calendar-preview-v2 .jc-test{display:inline-flex;align-items:center;gap:8px;font-size:12px;font-weight:700;color:#8b6632;background:#fbf3e2;border:1px solid #eed7a8;padding:7px 10px;border-radius:999px}',
      '#jojo-calendar-preview-v2 .jc-close{appearance:none;border:1px solid #dbc7d1;background:#fff;color:var(--wine);border-radius:10px;padding:10px 14px;min-height:42px;font:inherit;font-weight:700;cursor:pointer;transition:.18s ease}',
      '#jojo-calendar-preview-v2 .jc-close:hover{background:var(--soft)}',
      '#jojo-calendar-preview-v2 .jc-heading{margin:0 0 6px;font-size:40px;line-height:1.05;color:var(--wine);font-weight:800;letter-spacing:-.02em}',
      '#jojo-calendar-preview-v2 .jc-sub{margin:0 0 20px;color:#735e68;font-size:15px;line-height:1.5}',
      '#jojo-calendar-preview-v2 .jc-section{margin-top:18px}',
      '#jojo-calendar-preview-v2 .jc-label{display:flex;align-items:center;gap:8px;margin:0 0 10px;font-size:15px;font-weight:800;color:var(--wine)}',
      '#jojo-calendar-preview-v2 .jc-small{display:block;margin-top:2px;font-size:12px;font-weight:600;color:#8b7280}',
      '#jojo-calendar-preview-v2 .jc-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}',
      '#jojo-calendar-preview-v2 .jc-chip,#jojo-calendar-preview-v2 .jc-time{appearance:none;border:1px solid #e7d8e0;background:#fff;color:var(--wine);border-radius:14px;padding:14px 12px;min-height:58px;font:inherit;cursor:pointer;transition:.18s ease;white-space:normal;text-align:center}',
      '#jojo-calendar-preview-v2 .jc-chip:hover,#jojo-calendar-preview-v2 .jc-time:hover{border-color:#cba8b8;background:#fdfbfd;transform:translateY(-1px)}',
      '#jojo-calendar-preview-v2 .jc-chip[aria-pressed=true],#jojo-calendar-preview-v2 .jc-time[aria-pressed=true]{background:var(--wine);border-color:var(--wine);color:#fff;box-shadow:0 10px 22px rgba(76,21,54,.22)}',
      '#jojo-calendar-preview-v2 .jc-chip-title{display:block;font-size:16px;font-weight:800;line-height:1.15}',
      '#jojo-calendar-preview-v2 .jc-chip-sub{display:block;margin-top:3px;font-size:12px;opacity:.82}',
      '#jojo-calendar-preview-v2 .jc-inline{display:grid;grid-template-columns:1.3fr .9fr;gap:14px;align-items:end}',
      '#jojo-calendar-preview-v2 .jc-date-wrap{position:relative}',
      '#jojo-calendar-preview-v2 .jc-date-wrap input{display:block;width:100%;padding:14px 48px 14px 14px;border:1px solid #e7d8e0;border-radius:14px;background:#fff;color:var(--wine);font:inherit;min-height:56px;outline:none;transition:.18s ease}',
      '#jojo-calendar-preview-v2 .jc-date-wrap input:hover{border-color:#cba8b8}',
      '#jojo-calendar-preview-v2 .jc-date-wrap input:focus{border-color:#a47791;box-shadow:0 0 0 4px rgba(164,119,145,.12)}',
      '#jojo-calendar-preview-v2 .jc-date-icon{position:absolute;right:14px;top:50%;transform:translateY(-50%);pointer-events:none;color:#8a7080;font-size:16px}',
      '#jojo-calendar-preview-v2 .jc-date-note{margin-top:8px;font-size:12px;color:#8b7280}',
      '#jojo-calendar-preview-v2 .jc-times{margin-top:10px}',
      '#jojo-calendar-preview-v2 .jc-time{min-height:48px;padding:12px 8px;font-size:15px;font-weight:700}',
      '#jojo-calendar-preview-v2 .jc-time:disabled{opacity:.46;cursor:not-allowed;transform:none;background:#faf7f9}',
      '#jojo-calendar-preview-v2 .jc-help{display:flex;align-items:flex-start;gap:10px;margin:14px 0 0;padding:12px 14px;background:#fbf6f8;border:1px solid #efe1e8;border-radius:14px;color:#6f5b66;font-size:14px;line-height:1.45}',
      '#jojo-calendar-preview-v2 .jc-help strong{color:var(--wine)}',
      '#jojo-calendar-preview-v2 .jc-error{margin:14px 0 0;padding:12px 14px;border-radius:14px;background:#fff6f6;border:1px solid #f0c5c5;color:#a12727;font-size:14px;font-weight:700;display:none}',
      '#jojo-calendar-preview-v2 .jc-error:not(:empty){display:block}',
      '#jojo-calendar-preview-v2 .jc-summary{margin-top:16px;padding:16px;border-radius:16px;background:linear-gradient(180deg,var(--soft) 0%,var(--soft-2) 100%);border:1px solid #efdfE7;color:var(--wine)}',
      '#jojo-calendar-preview-v2 .jc-summary-title{display:block;margin-bottom:6px;font-size:12px;letter-spacing:.08em;text-transform:uppercase;font-weight:800;color:#8a7080}',
      '#jojo-calendar-preview-v2 .jc-summary-main{font-size:18px;font-weight:800;line-height:1.3}',
      '#jojo-calendar-preview-v2 .jc-summary-sub{margin-top:6px;font-size:13px;color:#7a6670;line-height:1.5;word-break:break-word}',
      '#jojo-calendar-preview-v2 button:focus-visible,#jojo-calendar-preview-v2 input:focus-visible{outline:2px solid #a47791;outline-offset:2px}',
      '#jojo-calendar-preview-v2 .flatpickr-calendar{font-family:inherit}',
      '@media (max-width:800px){#jojo-calendar-preview-v2 .jc-heading{font-size:32px}#jojo-calendar-preview-v2 .jc-inline{grid-template-columns:1fr}#jojo-calendar-preview-v2 .jc-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}',
      '@media (max-width:560px){#jojo-calendar-preview-v2{margin:14px 0;padding:16px;border-radius:16px}#jojo-calendar-preview-v2 .jc-top{flex-direction:column;align-items:stretch}#jojo-calendar-preview-v2 .jc-close{width:100%}#jojo-calendar-preview-v2 .jc-heading{font-size:28px}#jojo-calendar-preview-v2 .jc-grid{grid-template-columns:1fr}#jojo-calendar-preview-v2 .jc-chip,#jojo-calendar-preview-v2 .jc-time{min-height:54px}}'
    ].join('');
    document.head.appendChild(style);

    root.innerHTML = [
      '<div class="jc-top">',
      '  <div class="jc-test">TEST – neovlivňuje skutečnou objednávku</div>',
      '  <button type="button" class="jc-close">Ukončit test</button>',
      '</div>',
      '<h3 class="jc-heading"></h3>',
      '<p class="jc-sub">Rychlý náhled vlastního JOJO Calendaru. Zatím jen testovací prototyp bez zásahu do reálné objednávky.</p>',
      '<div class="jc-section">',
      '  <div class="jc-label">Nejbližší dostupné termíny</div>',
      '  <div class="jc-grid jc-days"></div>',
      '</div>',
      '<div class="jc-section jc-inline">',
      '  <div>',
      '    <div class="jc-label">Jiný termín</div>',
      '    <label class="jc-date-wrap">',
      '      <input class="jc-date" type="text" placeholder="Vyberte datum" autocomplete="off" inputmode="none" readonly>',
      '      <span class="jc-date-icon" aria-hidden="true">🗓️</span>',
      '    </label>',
      '    <div class="jc-date-note">Zakázané a nedostupné dny nejdou vybrat.</div>',
      '  </div>',
      '  <div>',
      '    <div class="jc-label">Typ termínu<span class="jc-small jc-mode-note"></span></div>',
      '    <div class="jc-help jc-mode-box"></div>',
      '  </div>',
      '</div>',
      '<div class="jc-section">',
      '  <div class="jc-label jc-time-label"></div>',
      '  <div class="jc-grid jc-times"></div>',
      '</div>',
      '<div class="jc-help"><span aria-hidden="true">⏱️</span><div>Objednávky na <strong>následující den</strong> přijímáme do <strong>10:00</strong>. Po uzávěrce se automaticky nabídne nejbližší další dostupný termín.</div></div>',
      '<div class="jc-error" role="alert"></div>',
      '<div class="jc-summary" aria-live="polite"></div>'
    ].join('');

    const old = document.querySelector('#aDate');
    const anchor = old && old.closest('.co-delivery-method');
    if (anchor) anchor.insertAdjacentElement('afterend', root);
    else (document.querySelector('#content') || document.body).append(root);

    const q = function (selector) { return root.querySelector(selector); };
    const summary = q('.jc-summary');
    const errorEl = q('.jc-error');
    const input = q('.jc-date');
    let selectedDate = '';
    let selectedTime = '';
    let timer = null;
    let fp = null;

    function setError(message) {
      errorEl.textContent = message || '';
    }

    function clearError() {
      setError('');
    }

    function isPickup() {
      return !!document.querySelector('#shippingId-4:checked,input[name="shippingId"][data-code="personal-collection"]:checked');
    }

    function choose(value) {
      const r = currentRules();
      if (!r.allowed(value)) {
        setError('Tento den není dostupný. Vyberte prosím jiný termín.');
        if (fp) fp.clear();
        input.value = selectedDate || '';
        return;
      }
      if (selectedDate !== value) selectedTime = '';
      selectedDate = value;
      clearError();
      update();
    }

    function buildDayButton(value) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'jc-chip';
      btn.setAttribute('aria-pressed', String(selectedDate === value));
      btn.innerHTML = '<span class="jc-chip-title">' + shortLabel(value) + '</span>' +
        '<span class="jc-chip-sub">Doporučený termín</span>';
      btn.addEventListener('click', function () {
        choose(value);
        if (fp) fp.setDate(value, false);
      });
      return btn;
    }

    function buildTimeButton(value) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'jc-time';
      btn.textContent = value;
      btn.disabled = !selectedDate;
      btn.setAttribute('aria-pressed', String(selectedTime === value));
      btn.addEventListener('click', function () {
        if (!selectedDate) return;
        selectedTime = value;
        clearError();
        update();
      });
      return btn;
    }

    function renderSummary() {
      if (!selectedDate) {
        summary.innerHTML = [
          '<span class="jc-summary-title">Vybraný termín</span>',
          '<div class="jc-summary-main">Nejdříve vyberte datum</div>',
          '<div class="jc-summary-sub">Jakmile zvolíte datum, nabídneme navazující časové okno.</div>'
        ].join('');
        return;
      }

      if (!selectedTime) {
        summary.innerHTML = [
          '<span class="jc-summary-title">Vybraný termín</span>',
          '<div class="jc-summary-main">' + fullLabel(selectedDate) + '</div>',
          '<div class="jc-summary-sub">Teď už stačí vybrat časové okno.</div>'
        ].join('');
        return;
      }

      summary.innerHTML = [
        '<span class="jc-summary-title">Vybraný termín</span>',
        '<div class="jc-summary-main">' + fullLabel(selectedDate) + ' · ' + selectedTime + '</div>',
        '<div class="jc-summary-sub">Testovací formát poznámky pro objednávku: ' + noteRemark(selectedDate, selectedTime) + '</div>'
      ].join('');
    }

    function syncPicker() {
      const r = currentRules();
      const next = r.next(4);

      if (selectedDate && !r.allowed(selectedDate)) {
        selectedDate = '';
        selectedTime = '';
        setError('Tento termín již není dostupný. Vyberte prosím jiný.');
      }

      input.value = selectedDate || '';
      input.setAttribute('min', next[0] || '');

      if (window.flatpickr) {
        if (!fp) {
          fp = window.flatpickr(input, {
            dateFormat: 'Y-m-d',
            altInput: true,
            altFormat: 'j. n. Y',
            allowInput: false,
            disableMobile: true,
            locale: 'cs',
            minDate: next[0] || null,
            disable: Array.from(r.denied),
            onChange: function (selectedDates, dateStr) {
              if (!dateStr) return;
              choose(dateStr);
            },
            onReady: function (_, __, inst) {
              if (inst.altInput) {
                inst.altInput.setAttribute('placeholder', 'Vyberte datum');
                inst.altInput.classList.add('jc-alt-input');
              }
            }
          });
        } else {
          fp.set('minDate', next[0] || null);
          fp.set('disable', Array.from(r.denied));
        }

        if (selectedDate) fp.setDate(selectedDate, false);
        else fp.clear();
      }
    }

    function update() {
      const pickup = isPickup();
      const r = currentRules();
      const next = r.next(4);

      q('.jc-heading').textContent = pickup ? 'Kdy si objednávku vyzvednete?' : 'Kdy si přejete objednávku doručit?';
      q('.jc-time-label').textContent = pickup ? 'Čas vyzvednutí' : 'Čas doručení';
      q('.jc-mode-note').textContent = pickup ? 'Osobní odběr v Jojo Parku' : 'Jojo kurýr';
      q('.jc-mode-box').innerHTML = pickup
        ? '<span aria-hidden="true">📦</span><div>Máte zvolený <strong>osobní odběr</strong>. Vybíráte termín, kdy si objednávku vyzvednete.</div>'
        : '<span aria-hidden="true">🚗</span><div>Máte zvolené <strong>doručení kurýrem</strong>. Vybíráte termín, kdy objednávku přivezeme.</div>';

      q('.jc-days').replaceChildren.apply(q('.jc-days'), next.map(buildDayButton));
      q('.jc-times').replaceChildren.apply(q('.jc-times'), SLOTS.map(buildTimeButton));

      syncPicker();
      renderSummary();
    }

    function handleShippingChange(e) {
      if (e.target && e.target.name === 'shippingId') update();
    }

    q('.jc-close').addEventListener('click', function () {
      clearInterval(timer);
      document.removeEventListener('change', handleShippingChange);
      try { if (fp) fp.destroy(); } catch (_) {}
      root.remove();
      style.remove();
      try { sessionStorage.removeItem(KEY); } catch (_) {}
      delete window.__jojoCalendarPreviewV2;
    });

    input.addEventListener('change', function (e) {
      if (e.target.value) choose(e.target.value);
    });

    document.addEventListener('change', handleShippingChange);
    update();
    timer = setInterval(update, 60000);
    console.info('[JOJO Calendar V2] Izolovaný test aktivní.');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, { once: true });
  } else {
    start();
  }
})();
