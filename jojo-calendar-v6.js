(function () {
  'use strict';

  const KEY = 'jojoCalendarPreviewV1';
  if (!/^\/objednavka\/krok-1\/?$/.test(location.pathname)) return;
  try { if (sessionStorage.getItem(KEY) !== '1') return; } catch (_) { return; }
  if (window.__jojoCalendarPreviewV6) return;
  window.__jojoCalendarPreviewV6 = true;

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
    if (document.getElementById('jojo-calendar-preview-v6')) return;

    const root = document.createElement('section');
    root.id = 'jojo-calendar-preview-v6';
    root.setAttribute('data-clarity-mask', 'true');

    const style = document.createElement('style');
    style.textContent = [
      '#jojo-calendar-preview-v6{--wine:#4C1536;--wine-2:#6d3657;--gold:#b48b52;--line:#eadce4;--bg:#fff;--soft:#faf6f8;--soft-2:#f4edf1;--text:#4c1536;box-sizing:border-box;max-width:820px;margin:22px auto;padding:24px;border:1px solid var(--line);border-radius:20px;background:linear-gradient(180deg,#fff 0%,#fcf9fb 100%);box-shadow:0 12px 34px rgba(76,21,54,.08);color:var(--text);font:inherit}',
      '#jojo-calendar-preview-v6 *{box-sizing:border-box}',
      '#jojo-calendar-preview-v6 .jc-top{display:flex;align-items:flex-start;justify-content:space-between;gap:16px;margin-bottom:14px}',
      '#jojo-calendar-preview-v6 .jc-test{display:inline-flex;align-items:center;gap:8px;font-size:12px;font-weight:700;color:#8b6632;background:#fbf3e2;border:1px solid #eed7a8;padding:7px 10px;border-radius:999px}',
      '#jojo-calendar-preview-v6 .jc-close{appearance:none;border:1px solid #dbc7d1;background:#fff;color:var(--wine);border-radius:10px;padding:10px 14px;min-height:42px;font:inherit;font-weight:700;cursor:pointer;transition:.18s ease}',
      '#jojo-calendar-preview-v6 .jc-close:hover{background:var(--soft)}',
      '#jojo-calendar-preview-v6 .jc-heading{margin:0 0 6px;font-size:40px;line-height:1.05;color:var(--wine);font-weight:800;letter-spacing:-.02em}',
      '#jojo-calendar-preview-v6 .jc-sub{margin:0 0 20px;color:#735e68;font-size:15px;line-height:1.5}',
      '#jojo-calendar-preview-v6 .jc-section{margin-top:18px}',
      '#jojo-calendar-preview-v6 .jc-label{display:flex;align-items:center;gap:8px;margin:0 0 10px;font-size:15px;font-weight:800;color:var(--wine)}',
      '#jojo-calendar-preview-v6 .jc-small{display:block;margin-top:2px;font-size:12px;font-weight:600;color:#8b7280}',
      '#jojo-calendar-preview-v6 .jc-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}',
      '#jojo-calendar-preview-v6 .jc-chip,#jojo-calendar-preview-v6 .jc-time{appearance:none;border:1px solid #e7d8e0;background:#fff;color:var(--wine);border-radius:14px;padding:14px 12px;min-height:58px;font:inherit;cursor:pointer;transition:.18s ease;white-space:normal;text-align:center}',
      '#jojo-calendar-preview-v6 .jc-chip:hover,#jojo-calendar-preview-v6 .jc-time:hover{border-color:#cba8b8;background:#fdfbfd;transform:translateY(-1px)}',
      '#jojo-calendar-preview-v6 .jc-chip[aria-pressed=true],#jojo-calendar-preview-v6 .jc-time[aria-pressed=true]{background:var(--wine);border-color:var(--wine);color:#fff;box-shadow:0 10px 22px rgba(76,21,54,.22)}',
      '#jojo-calendar-preview-v6 .jc-chip-title{display:block;font-size:16px;font-weight:800;line-height:1.15}',
      '#jojo-calendar-preview-v6 .jc-chip-sub{display:block;margin-top:3px;font-size:12px;opacity:.82}',
      '#jojo-calendar-preview-v6 .jc-inline{display:grid;grid-template-columns:1.3fr .9fr;gap:14px;align-items:end}',
      '#jojo-calendar-preview-v6 .jc-date-wrap{position:relative}',
      '#jojo-calendar-preview-v6 .jc-date-wrap input{display:block;width:100%;padding:14px 48px 14px 14px;border:1px solid #e7d8e0;border-radius:14px;background:#fff;color:var(--wine);font:inherit;min-height:56px;outline:none;transition:.18s ease}',
      '#jojo-calendar-preview-v6 .jc-date-wrap input:hover{border-color:#cba8b8}',
      '#jojo-calendar-preview-v6 .jc-date-wrap input:focus{border-color:#a47791;box-shadow:0 0 0 4px rgba(164,119,145,.12)}',
      '#jojo-calendar-preview-v6 .jc-date-icon{position:absolute;right:14px;top:50%;transform:translateY(-50%);pointer-events:none;color:#8a7080;font-size:16px}',
      '#jojo-calendar-preview-v6 .jc-date-note{margin-top:8px;font-size:12px;color:#8b7280}',
      '#jojo-calendar-preview-v6 .jc-times{margin-top:10px}',
      '#jojo-calendar-preview-v6 .jc-time{min-height:48px;padding:12px 8px;font-size:15px;font-weight:700}',
      '#jojo-calendar-preview-v6 .jc-time:disabled{opacity:.46;cursor:not-allowed;transform:none;background:#faf7f9}',
      '#jojo-calendar-preview-v6 .jc-help{display:flex;align-items:flex-start;gap:10px;margin:14px 0 0;padding:12px 14px;background:#fbf6f8;border:1px solid #efe1e8;border-radius:14px;color:#6f5b66;font-size:14px;line-height:1.45}',
      '#jojo-calendar-preview-v6 .jc-help strong{color:var(--wine)}',
      '#jojo-calendar-preview-v6 .jc-error{margin:14px 0 0;padding:12px 14px;border-radius:14px;background:#fff6f6;border:1px solid #f0c5c5;color:#a12727;font-size:14px;font-weight:700;display:none}',
      '#jojo-calendar-preview-v6 .jc-error:not(:empty){display:block}',
      '#jojo-calendar-preview-v6 .jc-summary{margin-top:16px;padding:16px;border-radius:16px;background:linear-gradient(180deg,var(--soft) 0%,var(--soft-2) 100%);border:1px solid #efdfE7;color:var(--wine)}',
      '#jojo-calendar-preview-v6 .jc-summary-title{display:block;margin-bottom:6px;font-size:12px;letter-spacing:.08em;text-transform:uppercase;font-weight:800;color:#8a7080}',
      '#jojo-calendar-preview-v6 .jc-summary-main{font-size:18px;font-weight:800;line-height:1.3}',
      '#jojo-calendar-preview-v6 .jc-summary-sub{margin-top:6px;font-size:13px;color:#7a6670;line-height:1.5;word-break:break-word}',
      '#jojo-calendar-preview-v6 button:focus-visible,#jojo-calendar-preview-v6 input:focus-visible{outline:2px solid #a47791;outline-offset:2px}',
      '#jojo-calendar-preview-v6 .flatpickr-calendar{font-family:inherit}',
      '@media (max-width:800px){#jojo-calendar-preview-v6 .jc-heading{font-size:32px}#jojo-calendar-preview-v6 .jc-inline{grid-template-columns:1fr}#jojo-calendar-preview-v6 .jc-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}',
      '@media (max-width:560px){#jojo-calendar-preview-v6{margin:14px 0;padding:16px;border-radius:16px}#jojo-calendar-preview-v6 .jc-top{flex-direction:column;align-items:stretch}#jojo-calendar-preview-v6 .jc-close{width:100%}#jojo-calendar-preview-v6 .jc-heading{font-size:28px}#jojo-calendar-preview-v6 .jc-grid{grid-template-columns:1fr}#jojo-calendar-preview-v6 .jc-chip,#jojo-calendar-preview-v6 .jc-time{min-height:54px}}'
    ].join('');
    style.textContent += `
#jojo-calendar-preview-v6{font-family:Arial,Helvetica,sans-serif;font-size:14px;background:#fff;box-shadow:none;padding:22px}
#jojo-calendar-preview-v6 .jc-heading{font-family:inherit;font-weight:600;font-size:clamp(23px,3vw,30px);letter-spacing:-.025em}
#jojo-calendar-preview-v6 .jc-label,#jojo-calendar-preview-v6 .jc-chip-title,#jojo-calendar-preview-v6 .jc-summary-main{font-weight:600}
#jojo-calendar-preview-v6 .jc-time{font-weight:500;box-shadow:none}
#jojo-calendar-preview-v6 .jc-chip,#jojo-calendar-preview-v6 .jc-time{border-radius:8px;box-shadow:none;transform:none}
#jojo-calendar-preview-v6 .jc-date{width:100%;text-align:left;background:#fff;color:#4c1536;border:1px solid #e7d8e0;border-radius:8px;padding:13px 40px 13px 14px;cursor:pointer;font:inherit;min-height:48px}
#jojo-calendar-preview-v6 #jc-month-panel{margin-top:8px;padding:10px;border:1px solid #e7d8e0;border-radius:10px;background:white}
#jojo-calendar-preview-v6 #jc-month-panel[hidden]{display:none!important}
#jojo-calendar-preview-v6 .jc-month-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;text-transform:capitalize}
#jojo-calendar-preview-v6 .jc-month-grid{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:3px;text-align:center;align-items:center}
#jojo-calendar-preview-v6 .jc-month-grid span{font-size:11px;color:#78616e}
#jojo-calendar-preview-v6 .jc-month-grid button,#jojo-calendar-preview-v6 .jc-month-head button{font:inherit;border:1px solid #eadce4;background:white;color:#4c1536;border-radius:6px;min-height:36px;padding:3px;cursor:pointer}
#jojo-calendar-preview-v6 .jc-month-head button{min-width:36px;font-size:20px}
#jojo-calendar-preview-v6 .jc-month-grid button[aria-pressed=true]{background:#4c1536;color:white}
#jojo-calendar-preview-v6 .jc-month-grid button:disabled,#jojo-calendar-preview-v6 .jc-month-head button:disabled{background:#f5f3f4;color:#aaa;border-color:transparent;cursor:not-allowed;text-decoration:line-through}
#jojo-calendar-preview-v6 .jc-summary{background:#faf6f8;border-radius:8px}
@media(max-width:560px){#jojo-calendar-preview-v6{padding:14px}#jojo-calendar-preview-v6 .jc-grid{grid-template-columns:repeat(2,minmax(0,1fr))}#jojo-calendar-preview-v6 .jc-time{font-size:13px;min-height:44px}}
`;
    document.head.appendChild(style);

    root.innerHTML = [
      '<div class="jc-top">',
      '  <div class="jc-test">TEST – propojeno s původním kalendářem</div>',
      '  <button type="button" class="jc-close">Ukončit test</button>',
      '</div>',
      '<h3 class="jc-heading"></h3>',
      '<p class="jc-sub">Vyberte datum a čas, který vám vyhovuje.</p>',
      '<div class="jc-section">',
      '  <div class="jc-label">Nejbližší dostupné termíny</div>',
      '  <div class="jc-grid jc-days"></div>',
      '</div>',
      '<div class="jc-section jc-inline">',
      '  <div>',
      '    <div class="jc-label">Jiný termín</div>',
      '    <div class="jc-date-wrap">',
      '      <button class="jc-date" type="button" aria-expanded="false" aria-controls="jc-month-panel">Vybrat jiný termín</button>',
      '      <span class="jc-date-icon" aria-hidden="true">🗓️</span>',
      '    </div><div id="jc-month-panel" hidden></div>',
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
    let monthView = null;
    let bridgeReady = false;
    let lastBridgeDate = null, lastBridgeTime = null, lastBridgePicker = null;
    let shippingSyncUntil = 0;
    let lastShippingMode = null;
    let touched = false;
    const bridgeStatus = document.createElement('p');
    bridgeStatus.className = 'jc-date-note';
    bridgeStatus.setAttribute('role', 'status');
    q('.jc-top').insertAdjacentElement('afterend', bridgeStatus);

    function originalFields() {
      const container = document.getElementById('aDate');
      const date = container && container.querySelector('#datepicker');
      const time = container && container.querySelector('select[name="timepicker"]');
      return date && date._flatpickr && time ? {date, time, fp: date._flatpickr} : null;
    }

    function checkBridge() {
      refreshShippingMode();
      const f = originalFields();
      const statusText = f ? 'Propojení s Applypark je aktivní. Původní kalendář zůstává viditelný pro kontrolu.' : 'Čekáme na původní kalendář Applypark. Pokud se nenačte, ukončete test.';
      if (bridgeStatus.textContent !== statusText) bridgeStatus.textContent = statusText;
      if (f) {
        const changed = !bridgeReady || f.date !== lastBridgeDate || f.time !== lastBridgeTime || f.fp !== lastBridgePicker;
        bridgeReady = true;
        lastBridgeDate = f.date; lastBridgeTime = f.time; lastBridgePicker = f.fp;
        if (!root.isConnected) {
          const anchor = f.date.closest('.co-delivery-method');
          if (anchor) anchor.insertAdjacentElement('afterend', root);
        }
        if (changed && !touched && !selectedDate && currentRules().allowed(f.date.value)) {
          selectedDate = f.date.value;
          selectedTime = SLOTS.includes(f.time.value) ? f.time.value : '';
          update();
        }
        if ((changed || Date.now() < shippingSyncUntil) && currentRules().allowed(selectedDate)) {
          syncOriginal();
        }
      } else {
        bridgeReady = false;
        lastBridgeDate = lastBridgeTime = lastBridgePicker = null;
      }
      return !!f;
    }

    // Only the original Applypark handlers write the existing storage keys.
    function syncOriginal() {
      const f = originalFields();
      if (!f || !currentRules().allowed(selectedDate)) return false;
      const desiredTime = SLOTS.includes(selectedTime) ? selectedTime : 'none';
      if (!Array.from(f.time.options).some(o => o.value === desiredTime)) return false;
      try {
        if (f.date.value === selectedDate && f.time.value === desiredTime && localStorage.getItem('selectedDate') === selectedDate && localStorage.getItem('selectedTime') === desiredTime) return true;
        f.fp.setDate(selectedDate, true, 'Y-m-d');
        if (f.date.value !== selectedDate) return false;
        f.time.value = desiredTime;
        f.time.dispatchEvent(new Event('change', {bubbles:true}));
        return f.date.value === selectedDate && f.time.value === desiredTime &&
          localStorage.getItem('selectedDate') === selectedDate &&
          localStorage.getItem('selectedTime') === desiredTime;
      } catch (_) { return false; }
    }

    function validateSelection() {
      if (!currentRules().allowed(selectedDate) || !SLOTS.includes(selectedTime)) {
        setError('Vyberte prosím dostupné datum a čas.');
      } else if (!syncOriginal()) {
        setError('Termín se nepodařilo předat původnímu kalendáři. Ukončete test a použijte původní výběr.');
      } else { clearError(); return true; }
      root.scrollIntoView({block:'center', behavior:'auto'});
      input.focus({preventScroll:true});
      return false;
    }

    // Only intercept the real checkout control, and only in this opt-in tab.
    function guardClick(e) {
      const b = e.target instanceof Element && e.target.closest('#orderFormButton');
      if (!b) return;
      if (!validateSelection()) { e.preventDefault(); e.stopImmediatePropagation(); }
    }
    function guardSubmit(e) {
      const b = document.getElementById('orderFormButton');
      const form = b && (b.form || b.closest('form'));
      if (form && e.target === form && !validateSelection()) {
        e.preventDefault(); e.stopImmediatePropagation();
      }
    }
    document.addEventListener('click', guardClick, true);
    document.addEventListener('submit', guardSubmit, true);
    const bridgeTimer = setInterval(checkBridge, 500);


    function setError(message) {
      errorEl.textContent = message || '';
    }

    function clearError() {
      setError('');
    }

    function shippingMode() {
      const radio = document.querySelector('input[name="shippingId"]:checked');
      if (!radio) return null;
      if (radio.id === 'shippingId-4' || radio.value === '4' || radio.getAttribute('data-code') === 'personal-collection') return 'pickup';
      if (radio.id === 'shippingId-29' || radio.value === '29') return 'delivery';
      return null;
    }

    function refreshShippingMode() {
      const mode = shippingMode();
      // During an AJAX redraw no radio may be checked momentarily.
      if (!mode || mode === lastShippingMode) return;
      lastShippingMode = mode;
      const pickup = mode === 'pickup';
      q('.jc-heading').textContent = pickup ? 'Kdy si přejete objednávku vyzvednout?' : 'Kdy si přejete objednávku doručit?';
      q('.jc-time-label').textContent = pickup ? 'Čas vyzvednutí' : 'Čas doručení';
      q('.jc-mode-note').textContent = pickup ? 'Osobní odběr v Jojo Parku' : 'Jojo kurýr';
      q('.jc-mode-box').innerHTML = pickup
        ? '<span aria-hidden="true">📦</span><div>Máte zvolený <strong>osobní odběr</strong>. Vybíráte termín, kdy si objednávku vyzvednete.</div>'
        : '<span aria-hidden="true">🚗</span><div>Máte zvolené <strong>doručení kurýrem</strong>. Vybíráte termín, kdy objednávku přivezeme.</div>';
    }

    function choose(value) {
      const r = currentRules();
      if (!r.allowed(value)) {
        setError('Tento den není dostupný. Vyberte prosím jiný termín.');
        
        input.textContent = selectedDate ? fullLabel(selectedDate) : 'Vybrat jiný termín';
        return;
      }
      if (selectedDate !== value) selectedTime = '';
      selectedDate = value;
      touched = true;
      clearError();
      update();
      if (originalFields() && !syncOriginal()) setError('Termín zatím nelze předat původnímu kalendáři.');
    }

    function buildDayButton(value) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'jc-chip';
      btn.setAttribute('aria-pressed', String(selectedDate === value));
      btn.textContent = shortLabel(value);
      btn.addEventListener('click', function () {
        choose(value);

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
        if (!selectedDate || !currentRules().allowed(selectedDate)) { update(); return; }
        selectedTime = value;
        touched = true;
        clearError();
        update();
        if (originalFields() && !syncOriginal()) setError('Termín zatím nelze předat původnímu kalendáři.');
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
        '<div class="jc-summary-sub">Formát poznámky pro objednávku: ' + noteRemark(selectedDate, selectedTime) + '</div>'
      ].join('');
    }

    const panel = q('#jc-month-panel');
    function renderMonth() {
      const r = currentRules();
      const first = new Date(Date.UTC(monthView.getUTCFullYear(), monthView.getUTCMonth(), 1));
      const offset = (first.getUTCDay()+6)%7;
      const count = new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth()+1,0)).getUTCDate();
      const title = new Intl.DateTimeFormat('cs-CZ',{month:'long',year:'numeric',timeZone:'UTC'}).format(first);
      panel.innerHTML = '<div class="jc-month-head"><button type="button" data-month="-1" aria-label="Předchozí měsíc">‹</button><strong>'+title+'</strong><button type="button" data-month="1" aria-label="Další měsíc">›</button></div><div class="jc-month-grid"></div>';
      const prev = panel.querySelector('[data-month="-1"]');
      prev.disabled = first <= new Date(Date.UTC(r.start.getUTCFullYear(),r.start.getUTCMonth(),1));
      const grid = panel.querySelector('.jc-month-grid');
      ['Po','Út','St','Čt','Pá','So','Ne'].forEach(v=>{const el=document.createElement('span');el.textContent=v;grid.append(el);});
      for(let i=0;i<offset;i++) grid.append(document.createElement('span'));
      for(let i=1;i<=count;i++) {
        const v=new Date(Date.UTC(first.getUTCFullYear(),first.getUTCMonth(),i)).toISOString().slice(0,10);
        const b=document.createElement('button');b.type='button';b.textContent=i;b.disabled=!r.allowed(v);b.setAttribute('aria-label',fullLabel(v)+(b.disabled?' – nedostupné':''));b.setAttribute('aria-pressed',String(selectedDate===v));
        b.addEventListener('click',()=>{if(!currentRules().allowed(v)){renderMonth();return;}panel.hidden=true;input.setAttribute('aria-expanded','false');choose(v);input.focus();});grid.append(b);
      }
      panel.querySelectorAll('[data-month]').forEach(b=>b.addEventListener('click',()=>{monthView=new Date(Date.UTC(first.getUTCFullYear(),first.getUTCMonth()+Number(b.dataset.month),1));renderMonth();}));
    }
    function syncPicker() {
      input.textContent = selectedDate ? fullLabel(selectedDate) : 'Vybrat jiný termín';
      if(!panel.hidden) renderMonth();
    }
    input.addEventListener('click',()=>{
      panel.hidden=!panel.hidden;input.setAttribute('aria-expanded',String(!panel.hidden));
      if(!panel.hidden){const r=currentRules();monthView=new Date((selectedDate||r.next(1)[0]||r.start.toISOString().slice(0,10))+'T00:00:00Z');renderMonth();}
    });
    root.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){e.preventDefault();e.stopPropagation();panel.hidden=true;input.setAttribute('aria-expanded','false');input.focus();}});

    function update() {
      const r = currentRules();
      const next = r.next(4);
      if(selectedDate&&!r.allowed(selectedDate)){selectedDate='';selectedTime='';setError('Tento termín již není dostupný. Vyberte prosím jiný.');}

      refreshShippingMode();

      q('.jc-days').replaceChildren.apply(q('.jc-days'), next.map(buildDayButton));
      q('.jc-times').replaceChildren.apply(q('.jc-times'), SLOTS.map(buildTimeButton));

      syncPicker();
      renderSummary();
    }

    function handleShippingChange(e) {
      if (!e.target || e.target.name !== 'shippingId') return;
      // Shoptet can replace the original inputs asynchronously after shipping changes.
      // Preserve the currently selected date/time and retry through the existing bridge.
      shippingSyncUntil = Date.now() + 15000;
      if (currentRules().allowed(selectedDate)) touched = true;
      update();
      checkBridge();
    }

    q('.jc-close').addEventListener('click', function () {
      clearInterval(timer);
      clearInterval(bridgeTimer);
      document.removeEventListener('click', guardClick, true);
      document.removeEventListener('submit', guardSubmit, true);
      document.removeEventListener('change', handleShippingChange);
      root.remove();
      style.remove();
      try { sessionStorage.removeItem(KEY); } catch (_) {}
      delete window.__jojoCalendarPreviewV6;
    });

    document.addEventListener('change', handleShippingChange);
    q('.jc-heading').textContent = 'Vyberte termín objednávky';
    q('.jc-time-label').textContent = 'Čas';
    q('.jc-mode-box').textContent = 'Zvolte způsob dopravy nebo osobní odběr.';
    update();
    checkBridge();
    timer = setInterval(update, 60000);
    console.info('[JOJO Calendar V6] Integrační test aktivní.');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, { once: true });
  } else {
    start();
  }
})();
