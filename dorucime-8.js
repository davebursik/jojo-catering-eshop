(function () {
  if (window.innerWidth < 768 || document.getElementById('joj-tb')) return;

  var PRIMARY = '#4C1536';
  var GOLD = '#ffffff';
  var s = document.createElement('style');
  s.textContent = [
    '#joj-tb{background:' + PRIMARY + ';color:#f3e8ee;min-height:36px;padding:5px 24px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;gap:20px;font-family:inherit;font-size:13px;line-height:1.45;}',
    '#joj-time{display:flex;align-items:center;gap:6px;flex-wrap:wrap;justify-content:center;}',
    '#joj-time .joj-copy{display:inline;}',
    '.joj-d{width:7px;height:7px;border-radius:50%;background:#c9e6c6;display:inline-block;flex-shrink:0;margin-right:3px;}',
    '#joj-tb strong{color:' + GOLD + ';font-weight:700;}',
    '#joj-tb .sep{opacity:.35;margin:0 8px;}',
    '#joj-deliv-btn{background:transparent;border:0;border-left:1px solid rgba(255,255,255,.25);color:#fff;padding:3px 0 3px 18px;cursor:pointer;font-size:13px;font-weight:600;display:inline-flex;align-items:center;gap:7px;white-space:nowrap;transition:opacity .15s;font-family:inherit;}',
    '#joj-deliv-btn:hover{opacity:.75;} #joj-deliv-btn:focus-visible,#joj-panel-close:focus-visible{outline:2px solid currentColor;outline-offset:3px;}',
    '#joj-deliv-btn svg{width:15px;height:15px;flex:none;} #joj-chv{font-size:10px;}',
    '#jojo-delivery-panel{display:none;background:#fff;padding:26px 0 24px;box-shadow:0 8px 24px rgba(76,21,54,.09);border-bottom:1px solid #e8dce2;position:relative;}',
    '#joj-panel-close{position:absolute;top:10px;right:18px;background:none;border:none;cursor:pointer;font-size:18px;color:' + PRIMARY + ';line-height:1;padding:6px 8px;border-radius:6px;}',
    '#joj-panel-close:hover{background:#f7f0f3;}',
    '@media(max-width:1000px){#joj-tb{gap:12px;padding:5px 12px;font-size:12px;}#joj-deliv-btn{font-size:12px;padding-left:12px;}}'
  ].join('');
  document.head.appendChild(s);
  var bar = document.createElement('div');
  bar.id = 'joj-tb';
  document.body.insertBefore(bar, document.body.firstChild);

  var barText = document.createElement('span');
  barText.id = 'joj-time';

  var barBtn = document.createElement('button');
  barBtn.id = 'joj-deliv-btn';
  barBtn.type = 'button';
  barBtn.setAttribute('aria-expanded', 'false');
  barBtn.setAttribute('aria-controls', 'jojo-delivery-panel');
  barBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg> Přidat adresu doručení <span id="joj-chv">▾</span>';

  bar.appendChild(barText);
  bar.appendChild(barBtn);

  // Panel
  var panel = document.createElement('div');
  panel.id = 'jojo-delivery-panel';
  var closeBtn = document.createElement('button');
  closeBtn.id = 'joj-panel-close';
  closeBtn.type = 'button';
  closeBtn.setAttribute('aria-label', 'Zavřít panel doručení');
  closeBtn.innerHTML = '✕';
  closeBtn.title = 'Zavřít';

  var panelInner = document.createElement('div');
  panelInner.style.cssText = 'max-width:560px;margin:0 auto;padding:0 20px;';

  var panelTitle = document.createElement('div');
  panelTitle.style.cssText = 'font-size:16px;font-weight:800;color:' + PRIMARY + ';margin-bottom:14px;';
  panelTitle.textContent = 'Doručujeme i k vám?';
  var widgetSlot = document.createElement('div');
  widgetSlot.id = 'jojo-topbar-widget';

  panelInner.appendChild(panelTitle);
  panelInner.appendChild(widgetSlot);
  panel.appendChild(closeBtn);
  panel.appendChild(panelInner);
  bar.insertAdjacentElement('afterend', panel);

  var panelOpen = false;
  function openPanel() {
    panelOpen = true;
    barBtn.setAttribute('aria-expanded', 'true');
    panel.style.display = 'block';
    document.getElementById('joj-chv').textContent = '▴';
    document.dispatchEvent(new CustomEvent('jojo:panel-open'));
  }

  function closePanel() {
    panelOpen = false;
    barBtn.setAttribute('aria-expanded', 'false');
    panel.style.display = 'none';
    document.getElementById('joj-chv').textContent = '▾';
  }

  barBtn.addEventListener('click', function () {
    panelOpen ? closePanel() : openPanel();
  });

  closeBtn.addEventListener('click', closePanel);
  function tick() {
    var parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Prague', year: 'numeric', month: '2-digit',
      day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
    }).formatToParts(new Date());
    var p = {};
    parts.forEach(function (part) { p[part.type] = part.value; });
    var rem = 600 - (Number(p.hour) * 60 + Number(p.minute));
    var today = new Date(Date.UTC(+p.year, +p.month - 1, +p.day));
    var delivery = new Date(today);
    delivery.setUTCDate(delivery.getUTCDate() + (rem > 0 ? 1 : 2));
    var blocked = [];
    if (typeof datesToDisable !== 'undefined' && Array.isArray(datesToDisable)) {
      blocked = blocked.concat(datesToDisable);
    }
    while (blocked.indexOf(delivery.toISOString().slice(0, 10)) !== -1) {
      delivery.setUTCDate(delivery.getUTCDate() + 1);
    }
    var weekdays = ['v neděli', 'v pondělí', 'v úterý', 've středu', 've čtvrtek', 'v pátek', 'v sobotu'];
    var dateLabel = weekdays[delivery.getUTCDay()] + ' ' + delivery.getUTCDate() + '. ' + (delivery.getUTCMonth() + 1) + '.';
    var days = Math.round((delivery - today) / 86400000);
    var deadline = days === 1 ? 'dnes do <strong>10:00</strong>' : days === 2 ? 'zítra do <strong>10:00</strong>' : 'do <strong>10:00</strong> den předem';
    var message = '<span class="joj-d" aria-hidden="true"></span><span class="joj-copy">Nejbližší doručení <strong>' + dateLabel + '</strong> – objednejte ' + deadline;
    if (days === 1 && rem > 0) {
      message += '<span class="sep">|</span>zbývá <strong>' + (rem >= 60 ? Math.floor(rem / 60) + ' h ' + (rem % 60) + ' min' : rem + ' min') + '</strong>';
    }
    barText.innerHTML = message + '</span>';
  }
  tick();
  setInterval(tick, 60000);
})();
