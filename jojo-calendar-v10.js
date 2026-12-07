(function () {
  'use strict';

  const STEP1 = /^\/objednavka\/krok-1\/?$/.test(location.pathname);
  const STEP2 = /^\/objednavka\/krok-2\/?$/.test(location.pathname);
  const TERM = 'jojoCalendarTermV7';
  if (!STEP1 && !STEP2) return;
  if (window.__jojoCalendarV10) return;
  window.__jojoCalendarV10 = true;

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

  function readTerm() {
    try { return JSON.parse(sessionStorage.getItem(TERM) || 'null'); } catch (_) { return null; }
  }
  function validTerm(t) {
    return !!t && typeof t.date === 'string' && currentRules().allowed(t.date) && SLOTS.includes(t.time);
  }
  function writeTerm(date, time) {
    try {
      sessionStorage.setItem(TERM, JSON.stringify({date, time}));
      const saved = readTerm();
      return !!saved && saved.date === date && saved.time === time;
    } catch (_) { return false; }
  }
  function checkoutButton(e) {
    return e.target instanceof Element && e.target.closest('#orderFormButton');
  }
  function checkoutForm(e) {
    const b = document.getElementById('orderFormButton');
    return !!(b && e.target === (b.form || b.closest('form')));
  }
  function stop(e) { e.preventDefault(); e.stopImmediatePropagation(); }
  function legacyActive() {
    // Old storage alone is not evidence that the retired script is running.
    return !!document.querySelector('#aDate,#datepicker') || Array.from(document.scripts).some(s => /doplnky\.applypark\.cz\/klienti\/jojocatering\/beta\.js(?:[?#]|$)/i.test(s.src));
  }
  function step2() {
    let lastLine = '';
    let notice;
    function error(msg) {
      if (!notice || !notice.isConnected) {
        notice = document.createElement('div'); notice.id = 'jojo-calendar-v7-status';
        notice.setAttribute('role','alert');
        notice.style.cssText = 'padding:14px;margin:12px 0;border:1px solid #e0a3a3;border-radius:8px;color:#a12727;background:#fff5f5;font:14px Arial,sans-serif';
        const b = document.getElementById('orderFormButton');
        const anchor = b && b.parentElement;
        if (anchor) anchor.insertAdjacentElement('beforebegin',notice); else (document.querySelector('#content')||document.body).prepend(notice);
      }
      notice.textContent = msg + ' ';
      const a = document.createElement('a'); a.href='/objednavka/krok-1/'; a.textContent='Zpět k výběru termínu'; notice.append(a);
      notice.scrollIntoView({block:'center'});
    }
    function prepare() {
      if (legacyActive()) { error('Výběr termínu není nyní dostupný. Obnovte prosím stránku.'); return false; }
      const t = readTerm();
      if (!validTerm(t)) { error('Vybraný termín již není platný nebo nebyl uložen.'); return false; }
      const field = document.getElementById('remark');
      if (!field || field.disabled || !('value' in field) || !field.name) { error('Pole poznámky objednávky nebylo nalezeno.'); return false; }
      const line = noteRemark(t.date,t.time);
      // Preserve every customer line; only remove a previous line actually written by V7.
      let previous = lastLine;
      try { previous = previous || sessionStorage.getItem(TERM+'Remark') || ''; } catch (_) {}
      let text = field.value;
      if (previous && previous !== line) {
        const ls = text.split('\n'); const at = ls.lastIndexOf(previous);
        if (at >= 0) { ls.splice(at,1); text = ls.join('\n'); }
      }
      if (!text.split('\n').includes(line)) text += (text && !text.endsWith('\n')?'\n':'') + line;
      if (field.value !== text) field.value = text;
      lastLine = line;
      try { sessionStorage.setItem(TERM+'Remark',line); } catch (_) {}
      if (notice) notice.remove();
      return field.value.split('\n').includes(line);
    }
    document.addEventListener('click', e=>{if(checkoutButton(e)&&!prepare())stop(e);},true);
    document.addEventListener('submit', e=>{if(checkoutForm(e)&&!prepare())stop(e);},true);
    // Same Shoptet lifecycle event used by the original integration; idempotent.
    document.addEventListener('ShoptetSuccessfulValidation', e=>{if(!prepare() && e.cancelable)e.preventDefault();});
    console.info('[JOJO Calendar V10] Krok 2 aktivní.');
  }

  function start() {
    if (document.getElementById('jojo-calendar-preview-v7')) return;

    const root = document.createElement('section');
    root.id = 'jojo-calendar-preview-v7';
    root.setAttribute('data-clarity-mask', 'true');

    const style = document.createElement('style');
    style.textContent = [
      '#jojo-calendar-preview-v7{--wine:#4C1536;--wine-2:#6d3657;--gold:#b48b52;--line:#eadce4;--bg:#fff;--soft:#faf6f8;--soft-2:#f4edf1;--text:#4c1536;box-sizing:border-box;max-width:820px;margin:22px auto;padding:24px;border:1px solid var(--line);border-radius:20px;background:linear-gradient(180deg,#fff 0%,#fcf9fb 100%);box-shadow:0 12px 34px rgba(76,21,54,.08);color:var(--text);font:inherit}',
      '#jojo-calendar-preview-v7 *{box-sizing:border-box}',
      '#jojo-calendar-preview-v7 .jc-top{display:flex;align-items:flex-start;justify-content:space-between;gap:16px;margin-bottom:14px}',
      '#jojo-calendar-preview-v7 .jc-test{display:inline-flex;align-items:center;gap:8px;font-size:12px;font-weight:700;color:#8b6632;background:#fbf3e2;border:1px solid #eed7a8;padding:7px 10px;border-radius:999px}',
      '#jojo-calendar-preview-v7 .jc-close{appearance:none;border:1px solid #dbc7d1;background:#fff;color:var(--wine);border-radius:10px;padding:10px 14px;min-height:42px;font:inherit;font-weight:700;cursor:pointer;transition:.18s ease}',
      '#jojo-calendar-preview-v7 .jc-close:hover{background:var(--soft)}',
      '#jojo-calendar-preview-v7 .jc-heading{margin:0 0 6px;font-size:40px;line-height:1.05;color:var(--wine);font-weight:800;letter-spacing:-.02em}',
      '#jojo-calendar-preview-v7 .jc-sub{margin:0 0 20px;color:#735e68;font-size:15px;line-height:1.5}',
      '#jojo-calendar-preview-v7 .jc-section{margin-top:18px}',
      '#jojo-calendar-preview-v7 .jc-label{display:flex;align-items:center;gap:8px;margin:0 0 10px;font-size:15px;font-weight:800;color:var(--wine)}',
      '#jojo-calendar-preview-v7 .jc-small{display:block;margin-top:2px;font-size:12px;font-weight:600;color:#8b7280}',
      '#jojo-calendar-preview-v7 .jc-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}',
      '#jojo-calendar-preview-v7 .jc-chip,#jojo-calendar-preview-v7 .jc-time{appearance:none;border:1px solid #e7d8e0;background:#fff;color:var(--wine);border-radius:14px;padding:14px 12px;min-height:58px;font:inherit;cursor:pointer;transition:.18s ease;white-space:normal;text-align:center}',
      '#jojo-calendar-preview-v7 .jc-chip:hover,#jojo-calendar-preview-v7 .jc-time:hover{border-color:#cba8b8;background:#fdfbfd;transform:translateY(-1px)}',
      '#jojo-calendar-preview-v7 .jc-chip[aria-pressed=true],#jojo-calendar-preview-v7 .jc-time[aria-pressed=true]{background:var(--wine);border-color:var(--wine);color:#fff;box-shadow:0 10px 22px rgba(76,21,54,.22)}',
      '#jojo-calendar-preview-v7 .jc-chip-title{display:block;font-size:16px;font-weight:800;line-height:1.15}',
      '#jojo-calendar-preview-v7 .jc-chip-sub{display:block;margin-top:3px;font-size:12px;opacity:.82}',
      '#jojo-calendar-preview-v7 .jc-inline{display:grid;grid-template-columns:1fr;gap:14px;align-items:end}',
      '#jojo-calendar-preview-v7 .jc-date-wrap{position:relative}',
      '#jojo-calendar-preview-v7 .jc-date-wrap input{display:block;width:100%;padding:14px 48px 14px 14px;border:1px solid #e7d8e0;border-radius:14px;background:#fff;color:var(--wine);font:inherit;min-height:56px;outline:none;transition:.18s ease}',
      '#jojo-calendar-preview-v7 .jc-date-wrap input:hover{border-color:#cba8b8}',
      '#jojo-calendar-preview-v7 .jc-date-wrap input:focus{border-color:#a47791;box-shadow:0 0 0 4px rgba(164,119,145,.12)}',
      '#jojo-calendar-preview-v7 .jc-date-icon{position:absolute;right:14px;top:50%;transform:translateY(-50%);pointer-events:none;color:#8a7080;font-size:16px}',
      '#jojo-calendar-preview-v7 .jc-date-note{margin-top:8px;font-size:12px;color:#8b7280}',
      '#jojo-calendar-preview-v7 .jc-times{margin-top:10px}',
      '#jojo-calendar-preview-v7 .jc-time{min-height:48px;padding:12px 8px;font-size:15px;font-weight:700}',
      '#jojo-calendar-preview-v7 .jc-time:disabled{opacity:.46;cursor:not-allowed;transform:none;background:#faf7f9}',
      '#jojo-calendar-preview-v7 .jc-help{display:flex;align-items:flex-start;gap:10px;margin:14px 0 0;padding:12px 14px;background:#fbf6f8;border:1px solid #efe1e8;border-radius:14px;color:#6f5b66;font-size:14px;line-height:1.45}',
      '#jojo-calendar-preview-v7 .jc-help strong{color:var(--wine)}',
      '#jojo-calendar-preview-v7 .jc-error{margin:14px 0 0;padding:12px 14px;border-radius:14px;background:#fff6f6;border:1px solid #f0c5c5;color:#a12727;font-size:14px;font-weight:700;display:none}',
      '#jojo-calendar-preview-v7 .jc-error:not(:empty){display:block}',
      '#jojo-calendar-preview-v7 .jc-summary{margin-top:16px;padding:16px;border-radius:16px;background:linear-gradient(180deg,var(--soft) 0%,var(--soft-2) 100%);border:1px solid #efdfE7;color:var(--wine)}',
      '#jojo-calendar-preview-v7 .jc-summary-title{display:block;margin-bottom:6px;font-size:12px;letter-spacing:.08em;text-transform:uppercase;font-weight:800;color:#8a7080}',
      '#jojo-calendar-preview-v7 .jc-summary-main{font-size:18px;font-weight:800;line-height:1.3}',
      '#jojo-calendar-preview-v7 .jc-summary-sub{margin-top:6px;font-size:13px;color:#7a6670;line-height:1.5;word-break:break-word}',
      '#jojo-calendar-preview-v7 button:focus-visible,#jojo-calendar-preview-v7 input:focus-visible{outline:2px solid #a47791;outline-offset:2px}',
      '#jojo-calendar-preview-v7 .flatpickr-calendar{font-family:inherit}',
      '@media (max-width:800px){#jojo-calendar-preview-v7 .jc-heading{font-size:32px}#jojo-calendar-preview-v7 .jc-inline{grid-template-columns:1fr}#jojo-calendar-preview-v7 .jc-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}',
      '@media (max-width:560px){#jojo-calendar-preview-v7{margin:14px 0;padding:16px;border-radius:16px}#jojo-calendar-preview-v7 .jc-top{flex-direction:column;align-items:stretch}#jojo-calendar-preview-v7 .jc-close{width:100%}#jojo-calendar-preview-v7 .jc-heading{font-size:28px}#jojo-calendar-preview-v7 .jc-grid{grid-template-columns:1fr}#jojo-calendar-preview-v7 .jc-chip,#jojo-calendar-preview-v7 .jc-time{min-height:54px}}'
    ].join('');
    style.textContent += `
#jojo-calendar-preview-v7{font-family:Arial,Helvetica,sans-serif;font-size:14px;background:#fff;box-shadow:none;padding:22px}
#jojo-calendar-preview-v7 .jc-heading{font-family:inherit;font-weight:600;font-size:clamp(23px,3vw,30px);letter-spacing:-.025em}
#jojo-calendar-preview-v7 .jc-label,#jojo-calendar-preview-v7 .jc-chip-title,#jojo-calendar-preview-v7 .jc-summary-main{font-weight:600}
#jojo-calendar-preview-v7 .jc-time{font-weight:500;box-shadow:none}
#jojo-calendar-preview-v7 .jc-chip,#jojo-calendar-preview-v7 .jc-time{border-radius:8px;box-shadow:none;transform:none}
#jojo-calendar-preview-v7 .jc-date{width:100%;text-align:left;background:#fff;color:#4c1536;border:1px solid #e7d8e0;border-radius:8px;padding:13px 40px 13px 14px;cursor:pointer;font:inherit;min-height:48px}
#jojo-calendar-preview-v7 #jc-month-panel{margin-top:8px;padding:10px;border:1px solid #e7d8e0;border-radius:10px;background:white}
#jojo-calendar-preview-v7 #jc-month-panel[hidden]{display:none!important}
#jojo-calendar-preview-v7 .jc-month-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;text-transform:capitalize}
#jojo-calendar-preview-v7 .jc-month-grid{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:3px;text-align:center;align-items:center}
#jojo-calendar-preview-v7 .jc-month-grid span{font-size:11px;color:#78616e}
#jojo-calendar-preview-v7 .jc-month-grid button,#jojo-calendar-preview-v7 .jc-month-head button{font:inherit;border:1px solid #eadce4;background:white;color:#4c1536;border-radius:6px;min-height:36px;padding:3px;cursor:pointer}
#jojo-calendar-preview-v7 .jc-month-head button{min-width:36px;font-size:20px}
#jojo-calendar-preview-v7 .jc-month-grid button[aria-pressed=true]{background:#4c1536;color:white}
#jojo-calendar-preview-v7 .jc-month-grid button:disabled,#jojo-calendar-preview-v7 .jc-month-head button:disabled{background:#f5f3f4;color:#aaa;border-color:transparent;cursor:not-allowed;text-decoration:line-through}
#jojo-calendar-preview-v7 .jc-summary{background:#faf6f8;border-radius:8px}
@media(max-width:560px){#jojo-calendar-preview-v7{padding:14px}#jojo-calendar-preview-v7 .jc-grid{grid-template-columns:repeat(2,minmax(0,1fr))}#jojo-calendar-preview-v7 .jc-time{font-size:13px;min-height:44px}}
`;
    // Mobile-only layout correction; no changes to checkout or date logic.
    style.textContent += `
@media (max-width:767px) {
  #jojo-calendar-preview-v7 { width:100%; max-width:100%; min-width:0; margin:16px 0; padding:12px; border-radius:12px; }
  #jojo-calendar-preview-v7 .jc-section, #jojo-calendar-preview-v7 .jc-inline > div, #jojo-calendar-preview-v7 .jc-date-wrap, #jojo-calendar-preview-v7 #jc-month-panel { min-width:0; max-width:100%; }
  #jojo-calendar-preview-v7 .jc-heading { font-size:clamp(20px,5.5vw,25px); line-height:1.2; overflow-wrap:anywhere; }
  #jojo-calendar-preview-v7 .jc-sub { font-size:14px; margin-bottom:12px; }
  #jojo-calendar-preview-v7 .jc-section { margin-top:14px; }
  #jojo-calendar-preview-v7 .jc-grid { grid-template-columns:repeat(2,minmax(0,1fr)); gap:6px; }
  #jojo-calendar-preview-v7 button { -webkit-appearance:none; appearance:none; float:none; margin:0; min-width:0; max-width:100%; letter-spacing:0; text-transform:none; line-height:1.25; }
  #jojo-calendar-preview-v7 .jc-chip, #jojo-calendar-preview-v7 .jc-time { width:100%; padding:8px 4px; min-height:44px; height:auto; font-size:13px; white-space:normal; overflow-wrap:anywhere; }
  #jojo-calendar-preview-v7 .jc-date { display:block; width:100%; height:auto; min-height:44px; font-size:14px; white-space:normal; }
  #jojo-calendar-preview-v7 #jc-month-panel { width:100%; padding:6px; }
  #jojo-calendar-preview-v7 .jc-month-head { gap:4px; }
  #jojo-calendar-preview-v7 .jc-month-head strong { flex:1; min-width:0; text-align:center; font-size:14px; }
  #jojo-calendar-preview-v7 .jc-month-head button { flex:0 0 36px; width:36px; min-height:44px; padding:0; }
  #jojo-calendar-preview-v7 .jc-month-grid { grid-template-columns:repeat(7,minmax(0,1fr)); gap:2px; }
  #jojo-calendar-preview-v7 .jc-month-grid button { display:block; width:100%; min-width:0; height:auto; min-height:40px; padding:2px 0; font-size:13px; }
  #jojo-calendar-preview-v7 .jc-month-grid span { min-width:0; font-size:11px; }
  #jojo-calendar-preview-v7 .jc-help, #jojo-calendar-preview-v7 .jc-summary { padding:10px; }
  #jojo-calendar-preview-v7 .jc-help > div { min-width:0; }
  #jojo-calendar-preview-v7 .jc-summary-main { font-size:16px; overflow-wrap:anywhere; }
  #jojo-calendar-preview-v7 .jc-date-note[hidden] { display:none!important; }
}
`;
    document.head.appendChild(style);

    root.innerHTML = [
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
      '</div>',
      '<div class="jc-section">',
      '  <div class="jc-label jc-time-label"></div>',
      '  <div class="jc-grid jc-times"></div>',
      '</div>',
      '<div class="jc-help"><span aria-hidden="true">⏱️</span><div>Objednávky na <strong>následující den</strong> přijímáme do <strong>10:00</strong>. Po uzávěrce se automaticky nabídne nejbližší další dostupný termín.</div></div>',
      '<div class="jc-error" role="alert"></div>',
      '<div class="jc-summary" aria-live="polite"></div>'
    ].join('');

    const anchor = document.querySelector('#order-shipping-methods')?.closest('.co-delivery-method') || document.querySelector('.co-delivery-method');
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
    let lastShippingMode = null;
    const saved = readTerm();
    if (saved && currentRules().allowed(saved.date)) {
      selectedDate = saved.date;
      selectedTime = SLOTS.includes(saved.time) ? saved.time : '';
    }
    const bridgeStatus = document.createElement('p');
    bridgeStatus.className = 'jc-date-note';
    bridgeStatus.setAttribute('role','status');
    root.prepend(bridgeStatus); bridgeStatus.hidden = true;
    function checkBridge() {
      refreshShippingMode();
      if (!root.isConnected) {
        const anchor = document.querySelector('#order-shipping-methods')?.closest('.co-delivery-method') || document.querySelector('.co-delivery-method');
        if (anchor) anchor.insertAdjacentElement('afterend',root);
      }
      const message = legacyActive() ? 'Výběr termínu není nyní dostupný. Obnovte prosím stránku.' : '';
      bridgeStatus.hidden = !message;
      if (bridgeStatus.textContent !== message) bridgeStatus.textContent = message;
    }
    function validateSelection() {
      if (legacyActive()) setError('Výběr termínu není nyní dostupný. Obnovte prosím stránku.');
      else if (!currentRules().allowed(selectedDate) || !SLOTS.includes(selectedTime)) setError('Vyberte prosím dostupné datum a čas.');
      else if (!writeTerm(selectedDate,selectedTime)) setError('Termín se nepodařilo uložit. Zkontrolujte nastavení prohlížeče.');
      else {clearError(); return true;}
      root.scrollIntoView({block:'center',behavior:'auto'}); input.focus({preventScroll:true}); return false;
    }
    function guardClick(e) {if(checkoutButton(e)&&!validateSelection())stop(e);}
    function guardSubmit(e) {if(checkoutForm(e)&&!validateSelection())stop(e);}
    document.addEventListener('click',guardClick,true);
    document.addEventListener('submit',guardSubmit,true);
    const bridgeTimer=setInterval(checkBridge,500);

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
      clearError();
      update();
      if (!writeTerm(selectedDate,selectedTime)) setError('Termín se nepodařilo uložit.');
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
          clearError();
        update();
        if (!writeTerm(selectedDate,selectedTime)) setError('Termín se nepodařilo uložit.');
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
        '<div class="jc-summary-main">' + fullLabel(selectedDate) + ' · ' + selectedTime + '</div>'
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
      update();
      checkBridge();
    }

    document.addEventListener('change', handleShippingChange);
    q('.jc-heading').textContent = 'Vyberte termín objednávky';
    q('.jc-time-label').textContent = 'Čas';
    update();
    checkBridge();
    timer = setInterval(update, 60000);
    console.info('[JOJO Calendar V10] Kalendář aktivní.');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', STEP1 ? start : step2, { once: true });
  } else {
    (STEP1 ? start : step2)();
  }
})();
