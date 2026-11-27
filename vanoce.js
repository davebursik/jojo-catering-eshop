(function () {
  'use strict';
  /* ═══ JOJO CATERING – VÁNOCE (limitka + konfigurátor setů) v1 ═══
     Stránka /vanoce/ : vložte do ní  <div id="jojo-vanoce"></div>
     (na adrese /vanoce se skript vloží sám). Ceny, fotky i dostupnost čte živě z kategorií e-shopu.
     UPRAVTE: tabulku P (porce) a pole SETS (složení setů). Produkt, který zrovna není v nabídce, se přeskočí. */
  var host = document.getElementById('jojo-vanoce');
  if (!host && /^\/vanoce/.test(location.pathname)) {
    var m = document.querySelector('#content .content-inner') || document.getElementById('content') || document.body;
    host = document.createElement('div'); host.id = 'jojo-vanoce'; m.appendChild(host);
  }
  if (!host || window.__jojoVanoce) return; window.__jojoVanoce = 1;

  var CFG = { cartUrl: '/kosik/', addUrl: '/action/Cart/addCartItem/', phone: '+420 776 003 155', tel: 'tel:+420776003155', free: 2500,
    cats: ['/party-bedynky-misy-salaty/', '/chlebicky-a-pomazanky/', '/sladke-dobroty/', '/teple-pokrmy/', '/napoje/'], debug: /[?&]jojodebug=1/.test(location.search) };

  /* f = pro kolik hostů vystačí 1 kus (odhad), min = minimální objednávka, a = alkohol 18+ */
  var P = {
    bedynka: { re: /^party bedynka\s*$/, f: 8, e: '📦' }, premium: { re: /^party bedynka premium/, f: 12, e: '👑' },
    hermelin: { re: /hermelinove kanapky/, f: 4, e: '🥪' }, niva: { re: /kanapky s trenou nivou/, f: 4.8, e: '🧀' },
    losos: { re: /slane kolacky s pomazankou z uzeneho lososa/, f: 2, e: '🐟' }, tasticky: { re: /masove tasticky/, f: 8, e: '🥟' },
    rarasci: { re: /kureci rarasci/, f: 6, e: '🍗' }, brambor: { re: /bramborovy salat/, f: 8, e: '🥔' },
    mozz: { re: /salat mozzarella/, f: 10, e: '🍅' }, pecivo: { re: /^mix peciva/, f: 10, e: '🥖' },
    linecke: { re: /^linecke cukrovi/, f: 10, e: '🍪' }, medove: { re: /kulicky medovo/, f: 10, e: '🍯' }, kokos: { re: /kulicky kokosove/, f: 10, e: '🥥' },
    kolecka: { re: /^linecka kolecka/, f: 1, e: '🎄' }, strudl: { re: /jablecny strudl/, f: 1, e: '🍎' },
    panna: { re: /panna ?cotta mango/, f: 1, min: 5, e: '🍮' }, tiramisu: { re: /^tiramisu/, f: 1, e: '🍰' }, ovoce: { re: /^ovocna misa/, f: 10, e: '🍇' },
    sekt: { re: /bohemia sekt/, f: 6, a: 1, e: '🥂' }, bile: { re: /vino .*bile/, f: 5, a: 1, e: '🍷' }, cervene: { re: /vino .*cervene/, f: 5, a: 1, e: '🍷' }
  };

  /* lines: [klíč, podíl hostů, které pokrývá]; extra = doporučené doplňky jedním klikem */
  var SETS = [
    { id: 'firemni', t: 'Firemní vánoční večírek', tag: 'Pro firmy', em: '🥂', n: 20, min: 6, max: 200, u: 'hostů',
      d: 'Párty bedýnka, kanapky, slané koláčky a panna cotta. Hotový raut pro kancelář i sál.',
      lines: [['bedynka', .4], ['hermelin', .25], ['niva', .25], ['losos', .2], ['panna', 1]], extra: ['sekt', 'bile', 'cervene', 'pecivo'],
      tip: 'K lososovým koláčkům se hodí bílé víno, k bedýnce a sýrům červené, k panna cotta sekt.' },
    { id: 'rodinny', t: 'Štědrovečerní stůl', tag: 'Pro domácnosti', em: '🎄', n: 6, min: 2, max: 40, u: 'osob',
      d: 'Řízečky s bramborovým salátem, pečivo, cukroví a sekt k přípitku. Nemusíte vařit.',
      lines: [['rarasci', 1], ['brambor', 1], ['pecivo', 1], ['linecke', 1], ['sekt', 1]], extra: ['tiramisu', 'strudl', 'medove', 'mozz'],
      tip: 'K řízečkům a bramborovému salátu přidejte lehký zeleninový nebo mozzarella salát, k přípitku sekt.' },
    { id: 'cukrovi', t: 'Sladká vánoční krabice', tag: 'Cukroví a dárky', em: '🍪', n: 8, min: 2, max: 60, u: 'osob',
      d: 'Linecké, medovooříškové a kokosové kuličky a štrůdl. Na návštěvy i jako dárek.',
      lines: [['linecke', 1], ['medove', 1], ['kokos', 1], ['strudl', .5]], extra: ['kolecka', 'tiramisu', 'sekt'],
      tip: 'Cukroví se hodí jako dárek pro klienty, sousedy i rodinu.' },
    { id: 'premium', t: 'Premium hostina', tag: 'Pro firmy i domů', em: '👑', n: 12, min: 6, max: 100, u: 'hostů',
      d: 'Premium párty bedýnka, masové taštičky, kanapky s nivou, tiramisu a sekt.',
      lines: [['premium', .6], ['tasticky', .5], ['niva', .3], ['tiramisu', 1], ['sekt', 1]], extra: ['cervene', 'bile', 'ovoce'],
      tip: 'K prémiové bedýnce a taštičkám podáváme nejraději červené víno.' }
  ];

  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function nrm(s) { return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, ' ').trim(); }
  function abs(u) { try { return new URL(u, location.href).href; } catch (e) { return ''; } }
  function pth(u) { try { return new URL(u, location.href).pathname; } catch (e) { return u; } }
  function kc(n) { return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0') + '\u00a0Kč'; }
  function log() { if (CFG.debug) console.log.apply(console, ['[vanoce]'].concat([].slice.call(arguments))); }
  function $(s) { return host.querySelector(s); }

  /* ── živý katalog z kategorií ── */
  var CAT = {};
  function img(p) {
    var ims = p.querySelectorAll('img');
    for (var i = 0; i < ims.length; i++) {
      var im = ims[i]; if (im.closest('.flags,.ratings-wrapper,.stars-wrapper')) continue;
      var c = [im.getAttribute('data-src'), im.getAttribute('data-original'), (im.getAttribute('data-srcset') || '').split(/\s+/)[0], (im.getAttribute('srcset') || '').split(/\s+/)[0], im.getAttribute('src')];
      for (var j = 0; j < c.length; j++) if (c[j] && !/^data:|placeholder|blank|loader|spacer|pixel/i.test(c[j])) return abs(c[j]);
    }
    return '';
  }
  function price(p) {
    var re = /(\d[\d ]*(?:,\d+)?)\s*(?:Kč|CZK)/i, s = ['.price-final', '[data-micro="price"]', '.prices'];
    for (var i = 0; i < s.length; i++) { var el = p.querySelector(s[i]); if (el) { var m = el.textContent.replace(/\u00a0/g, ' ').match(re); if (m) return parseFloat(m[1].replace(/\s/g, '').replace(',', '.')); } }
    var m2 = p.textContent.replace(/\u00a0/g, ' ').match(re); return m2 ? parseFloat(m2[1].replace(/\s/g, '').replace(',', '.')) : 0;
  }
  function listing(doc) {
    var out = [];
    Array.prototype.forEach.call(doc.querySelectorAll('.product'), function (p) {
      if (p.closest('.slick-cloned')) return;
      var a = p.querySelector('a.name[href]') || p.querySelector('a[data-micro="url"][href]') || p.querySelector('a[href]'); if (!a) return;
      var ne = p.querySelector('[data-micro="name"]') || p.querySelector('.name') || a, name = ne.textContent.replace(/\s+/g, ' ').trim(), pr = price(p);
      if (!name || !pr) return;
      var f = p.querySelector('form.pr-action') || p.querySelector('form[action*="addCartItem"]');
      out.push({ name: name.replace(/\.?\s*Objednávka\s+min\.?\s*\d+\s*dn\w*\s+předem\.?/i, '').replace(/[.\s]+$/, ''), href: abs(a.getAttribute('href')), path: pth(a.getAttribute('href')), price: pr, img: img(p), form: f,
        bad: (f && f.querySelector('select')) || /zvolit variantu/i.test(p.textContent) || (/vyprodáno|nedostupn|není skladem/i.test(p.textContent) && !f) });
    });
    return out;
  }
  function fdoc(u) { return fetch(u, { credentials: 'same-origin' }).then(function (r) { return r.ok ? r.text() : Promise.reject(new Error('HTTP ' + r.status)); }).then(function (h) { return new DOMParser().parseFromString(h, 'text/html'); }); }
  function loadCat(u) {
    return fdoc(u).then(function (d) {
      var items = listing(d), pg = {};
      Array.prototype.forEach.call(d.querySelectorAll('a[href*="/strana-"]'), function (a) { var m = (a.getAttribute('href') || '').match(/\/strana-(\d+)/); if (m) pg[m[1]] = abs(a.getAttribute('href')); });
      return Promise.all(Object.keys(pg).slice(0, 5).map(function (k) { return fdoc(pg[k]).then(listing).catch(function () { return []; }); })).then(function (ls) { ls.forEach(function (l) { items = items.concat(l); }); return items; });
    }).catch(function (e) { log('kategorie', u, e); return []; });
  }
  function loadAll() {
    return Promise.all(CFG.cats.map(loadCat)).then(function (ls) {
      ls.forEach(function (l) { l.forEach(function (p) {
        if (p.bad) return; var n = nrm(p.name);
        Object.keys(P).forEach(function (k) { if (!CAT[k] && P[k].re.test(n)) CAT[k] = p; });
      }); });
      log('katalog', Object.keys(CAT));
    });
  }

  /* ── stav a výpočet ── */
  var S = { set: 'firemni', n: 20, ex: {}, rm: {}, ov: {}, busy: false, rep: '' };
  function cur() { return SETS.filter(function (s) { return s.id === S.set; })[0]; }
  function qty(k, share, n) { var d = P[k]; return Math.max(d.min || 1, Math.max(1, Math.ceil(n * share / d.f - .25))); }
  function linesFor(set, n, ex, rm, ov) {
    var L = [], seen = {};
    set.lines.forEach(function (l) { if (!rm[l[0]] && CAT[l[0]]) { seen[l[0]] = 1; L.push({ k: l[0], q: ov[l[0]] || qty(l[0], l[1], n) }); } });
    Object.keys(ex).forEach(function (k) { if (ex[k] && !seen[k] && CAT[k]) L.push({ k: k, q: ov[k] || qty(k, 1, n) }); });
    return L;
  }
  function lines() { return linesFor(cur(), S.n, S.ex, S.rm, S.ov); }
  function sum(L) { return L.reduce(function (s, l) { return s + l.q * CAT[l.k].price; }, 0); }
  function setPrice(set) { return sum(linesFor(set, set.n, {}, {}, {})); }

  /* ── vykreslení ── */
  function thumb(k, cls) { var c = CAT[k]; return c && c.img ? '<img class="' + cls + '" src="' + esc(c.img) + '" alt="" loading="lazy">' : '<span class="' + cls + ' jv-ph">' + P[k].e + '</span>'; }
  var BAUBLES = '<svg class="jv-orn" viewBox="0 0 420 120" aria-hidden="true"><g stroke="#DFC15E" stroke-width="1.5" fill="none"><path d="M40 0v40M120 0v62M210 0v30M300 0v54M380 0v36"/></g><g><circle cx="40" cy="56" r="16" fill="#DFC15E"/><circle cx="120" cy="82" r="20" fill="#9c2c5f"/><circle cx="210" cy="48" r="18" fill="#F7EAC4"/><circle cx="300" cy="74" r="20" fill="#DFC15E"/><circle cx="380" cy="52" r="16" fill="#9c2c5f"/></g><g fill="#fff" opacity=".55"><circle cx="34" cy="50" r="4"/><circle cx="113" cy="75" r="5"/><circle cx="204" cy="42" r="4"/><circle cx="293" cy="67" r="5"/><circle cx="374" cy="46" r="4"/></g></svg>';

  function shell() {
    var cards = SETS.map(function (s) {
      return '<button type="button" class="jv-set" data-set="' + s.id + '" aria-pressed="false"><i class="jv-tg">Limitovaná edice</i><span class="jv-mos" data-mos="' + s.id + '"></span><small>' + esc(s.tag) + '</small><h3>' + esc(s.t) + '</h3><p>' + esc(s.d) + '</p><span class="jv-sp" data-sp="' + s.id + '"></span><u>Upravit a objednat</u></button>';
    }).join('');
    host.innerHTML = '<div class="jv">' +
      '<div class="jv-hero"><div class="jv-snow"></div>' + BAUBLES + '<div class="jv-hw"><span class="jv-kick">🎄 Vánoční limitovaná edice</span><h1>Vánoce <em>bez stresu</em> u prostřeného stolu</h1><p>Hotové vánoční sety pro firmy i domácnosti. Vyberte set, upravte počet hostů a doplňky, my vše čerstvě připravíme a doručíme.</p><a class="jv-cta" href="#jv-sety">Vybrat vánoční set</a></div>' +
      '<div class="jv-col" id="jv-col" aria-hidden="true"></div></div>' +
      '<div class="jv-usp"><span>🚚 Doprava zdarma v Ostravě do 15 km nad 2 500 Kč</span><span>🕒 Doručujeme už od druhého dne</span><span>👩‍🍳 Domácí recepty, žádné polotovary</span><span>⭐ 98 % spokojených zákazníků</span></div>' +
      '<h2 class="jv-h" id="jv-sety"><small>Krok 1</small>Vyberte si vánoční set</h2><div class="jv-sets">' + cards + '</div>' +
      '<h2 class="jv-h"><small>Krok 2</small>Upravte si ho podle sebe</h2><div class="jv-cfg"><div class="jv-ctl" id="jv-ctl"></div><div class="jv-res" id="jv-res"><div class="jv-load">Načítám aktuální nabídku a ceny…</div></div></div>' +
      '<div class="jv-band"><b>Firemní akce nebo větší množství?</b><span>Sestavíme nabídku na míru. Zavolejte paní manažerce Janě.</span><a href="' + CFG.tel + '">📞 ' + CFG.phone + '</a></div></div>' +
      '<div class="jv-bar" id="jv-bar" hidden><div><small>Celkem</small><b id="jv-bt"></b></div><button type="button" class="jv-btn" data-a="add">Do košíku</button></div>';
  }
  function paintSets() {
    SETS.forEach(function (s) {
      var L = linesFor(s, s.n, {}, {}, {}), mos = $('[data-mos="' + s.id + '"]'), sp = $('[data-sp="' + s.id + '"]');
      if (mos) mos.innerHTML = L.slice(0, 4).map(function (l) { return thumb(l.k, 'jv-mi'); }).join('') || '<span class="jv-big">' + s.em + '</span>';
      if (sp) sp.innerHTML = L.length ? '<b>' + kc(sum(L)) + '</b><small>pro ' + s.n + ' ' + s.u + '</small>' : '<small>Nabídka se načítá</small>';
    });
    var col = $('#jv-col'), ks = ['bedynka', 'linecke', 'sekt'].filter(function (k) { return CAT[k]; });
    if (col) col.innerHTML = ks.map(function (k, i) { return '<figure class="jv-pol jv-p' + i + '">' + thumb(k, 'jv-pi') + '<figcaption>' + esc(CAT[k].name.replace(/ - .*$/, '')) + '</figcaption></figure>'; }).join('');
  }
  function paintCtl() {
    var s = cur(), c = $('#jv-ctl'); if (!c) return;
    var ex = s.extra.filter(function (k) { return CAT[k]; }).map(function (k) {
      return '<label class="jv-ch"><input type="checkbox" data-ex="' + k + '"' + (S.ex[k] ? ' checked' : '') + '><span>' + P[k].e + ' ' + esc(CAT[k].name.replace(/ - .*$/, '').replace(/\s0,7 l/i, '')) + '<small>' + kc(CAT[k].price) + '</small></span></label>';
    }).join('');
    c.innerHTML = '<div class="jv-card"><h3>' + s.em + ' ' + esc(s.t) + '</h3><label class="jv-lb">Počet ' + s.u + '</label><div class="jv-row"><button type="button" class="jv-st" data-a="n-" aria-label="Méně">−</button><input id="jv-n" class="jv-num" type="number" inputmode="numeric" min="' + s.min + '" max="' + s.max + '" value="' + S.n + '"><button type="button" class="jv-st" data-a="n+" aria-label="Více">+</button></div>' +
      '<input id="jv-nr" class="jv-rg" type="range" min="' + s.min + '" max="' + Math.min(s.max, 100) + '" value="' + Math.min(S.n, Math.min(s.max, 100)) + '" aria-label="Počet">' +
      (ex ? '<label class="jv-lb">Doplňte o doporučené extra</label><div class="jv-chs">' + ex + '</div>' : '') + '<p class="jv-tip">💡 ' + esc(s.tip) + '</p></div>';
  }
  function paintRes() {
    var r = $('#jv-res'); if (!r) return;
    var L = lines();
    if (!Object.keys(CAT).length) { r.innerHTML = '<div class="jv-empty"><b>Nabídku se nepodařilo načíst.</b><p>Obnovte stránku, nebo zavolejte na <a href="' + CFG.tel + '">' + CFG.phone + '</a>.</p></div>'; return; }
    var t = sum(L), note = [];
    if (L.some(function (l) { return P[l.k].a; })) note.push('Nápoje obsahují alkohol a jsou určené osobám starším 18 let.');
    if (L.some(function (l) { return P[l.k].min; })) note.push('Panna cotta lze objednat od 5 kusů.');
    r.innerHTML = '<div class="jv-rh"><h3>Váš set</h3><span>' + L.length + ' položek</span></div><ul class="jv-ul">' + L.map(function (l, i) {
      var c = CAT[l.k], cov = P[l.k].f > 1 ? 'pro cca ' + Math.round(P[l.k].f * l.q) + ' ' + cur().u : '';
      return '<li class="jv-li">' + '<a class="jv-th" href="' + esc(c.href) + '" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true">' + thumb(l.k, 'jv-ti') + '</a><div class="jv-lt"><a href="' + esc(c.href) + '" target="_blank" rel="noopener">' + esc(c.name) + '</a><small>' + kc(c.price) + ' / ks' + (cov ? ' · ' + cov : '') + '</small></div>' +
        '<div class="jv-q"><button type="button" data-a="q-" data-k="' + l.k + '" aria-label="Ubrat">−</button><output>' + l.q + '</output><button type="button" data-a="q+" data-k="' + l.k + '" aria-label="Přidat">+</button></div><b class="jv-lp">' + kc(l.q * c.price) + '</b><button type="button" class="jv-x" data-a="rm" data-k="' + l.k + '" aria-label="Odebrat">×</button></li>';
    }).join('') + '</ul>' +
      '<div class="jv-tot"><span>Celkem</span><b>' + kc(t) + '</b></div><div class="jv-pp">' + (S.n ? kc(t / S.n) + ' na osobu · ' : '') + (t >= CFG.free ? '<em>doprava v Ostravě zdarma</em>' : 'doprava zdarma v Ostravě nad ' + kc(CFG.free)) + '</div>' +
      (note.length ? '<p class="jv-msg">' + note.join(' ') + '</p>' : '') + S.rep +
      '<button type="button" class="jv-btn jv-main" data-a="add"' + (!L.length || S.busy ? ' disabled' : '') + '>' + (S.busy ? 'Přidávám do košíku…' : '🛒 Přidat set do košíku') + '</button>' +
      '<p class="jv-fine">Termín a čas doručení vyberete v košíku, kde můžete položky ještě upravit. Složení a alergeny najdete u každého produktu. Poradit s výběrem? <a href="' + CFG.tel + '">' + CFG.phone + '</a></p>';
    var bar = $('#jv-bar'); if (bar) { bar.hidden = !L.length; $('#jv-bt').textContent = kc(t); }
    SETS.forEach(function (s) { var b = $('[data-set="' + s.id + '"]'); if (b) { b.classList.toggle('on', s.id === S.set); b.setAttribute('aria-pressed', s.id === S.set); } });
  }
  function reset(id) { var s = SETS.filter(function (x) { return x.id === id; })[0]; S.set = id; S.n = s.n; S.ex = {}; S.rm = {}; S.ov = {}; S.rep = ''; paintCtl(); paintRes(); }

  /* ── košík (stejný postup jako v 1-klik.js) ── */
  function csrf() { var e = document.querySelector('input[name="__csrf__"]'); if (e && e.value) return e.value; try { if (window.shoptet && shoptet.csrf && shoptet.csrf.token) return shoptet.csrf.token; } catch (x) {} return ''; }
  function formOf(c) {
    if (c.form && c.form.querySelector('[name="productId"]')) return Promise.resolve(c.form);
    return fdoc(c.href).then(function (d) { var f = d.querySelector('form.pr-action') || d.querySelector('form#product-detail-form') || d.querySelector('form[action*="addCartItem"]'); if (!f || f.querySelector('select')) throw new Error('formulář'); c.form = f; return f; });
  }
  function addOne(c, q) {
    return formOf(c).then(function (f) {
      var fd = new FormData(f); fd.set('amount', String(q)); if (!fd.get('__csrf__')) { var t = csrf(); if (t) fd.set('__csrf__', t); }
      return fetch(abs(f.getAttribute('action') || CFG.addUrl), { method: 'POST', body: fd, credentials: 'same-origin', headers: { 'X-Requested-With': 'XMLHttpRequest', 'Accept': 'application/json, text/javascript, */*; q=0.01' } })
        .then(function (r) { return r.text().then(function (b) { log('add', c.name, r.status, b.slice(0, 120)); if (!r.ok) throw new Error('HTTP ' + r.status);
          try { var j = JSON.parse(b); if (j && typeof j.code !== 'undefined' && String(j.code) !== '200' && String(j.code) !== '0') throw new Error(j.message || 'kód ' + j.code); } catch (e) { if (!(e instanceof SyntaxError)) throw e; } }); });
    });
  }
  function addAll() {
    var L = lines(); if (S.busy || !L.length) return; S.busy = true; S.rep = ''; paintRes();
    var done = 0, bad = [], ch = Promise.resolve();
    function prog() { Array.prototype.forEach.call(host.querySelectorAll('[data-a="add"]'), function (b) { b.textContent = 'Přidávám ' + done + ' z ' + L.length + '…'; }); } prog();
    L.forEach(function (l) { ch = ch.then(function () { return addOne(CAT[l.k], l.q).catch(function (e) { log('chyba', l.k, e); bad.push(l); }).then(function () { done++; prog(); }); }); });
    ch.then(function () { return fetch(CFG.cartUrl, { credentials: 'same-origin' }).then(function (r) { return r.text(); }).catch(function () { return ''; }); }).then(function (h) {
      if (h) L.forEach(function (l) { if (bad.indexOf(l) < 0 && h.indexOf(CAT[l.k].path) < 0) bad.push(l); });
      S.busy = false;
      if (!bad.length) { S.rep = '<p class="jv-msg jv-ok">Hotovo, přesměrovávám do košíku…</p>'; paintRes(); setTimeout(function () { location.href = CFG.cartUrl; }, 500); return; }
      S.rep = '<div class="jv-msg jv-warn"><b>Nepodařilo se přidat ' + bad.length + ' z ' + L.length + ' položek.</b> Přidejte je prosím ručně:<ul>' + bad.map(function (l) { return '<li><a href="' + esc(CAT[l.k].href) + '" target="_blank" rel="noopener">' + esc(CAT[l.k].name) + '</a> (' + l.q + '×)</li>'; }).join('') + '</ul><a href="' + CFG.cartUrl + '">Pokračovat do košíku</a></div>';
      paintRes();
    });
  }

  /* ── události ── */
  function setN(v) { var s = cur(); v = Math.max(s.min, Math.min(s.max, v | 0)); S.n = v; S.ov = {}; S.rep = ''; var a = $('#jv-n'), b = $('#jv-nr'); if (a && document.activeElement !== a) a.value = v; if (b) b.value = Math.min(v, b.max); paintRes(); }
  function bind() {
    host.addEventListener('click', function (e) {
      var st = e.target.closest('[data-set]'); if (st) { reset(st.getAttribute('data-set')); var c = $('.jv-cfg'); if (c && c.scrollIntoView) c.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
      var b = e.target.closest('[data-a]'); if (!b) return; var a = b.getAttribute('data-a'), k = b.getAttribute('data-k');
      if (a === 'n+') setN(S.n + 1); else if (a === 'n-') setN(S.n - 1); else if (a === 'add') addAll();
      else if (a === 'q+' || a === 'q-') { var L = lines().filter(function (l) { return l.k === k; })[0]; if (L) { S.ov[k] = Math.max(P[k].min || 1, L.q + (a === 'q+' ? 1 : -1)); S.rep = ''; paintRes(); } }
      else if (a === 'rm') { S.rm[k] = 1; S.ex[k] = 0; S.rep = ''; paintRes(); }
    });
    host.addEventListener('input', function (e) { var t = e.target; if (t.id === 'jv-n' || t.id === 'jv-nr') { var v = parseInt(t.value, 10); if (isFinite(v)) setN(v); } });
    host.addEventListener('change', function (e) { var t = e.target, k = t.getAttribute && t.getAttribute('data-ex'); if (k) { S.ex[k] = t.checked; if (t.checked) delete S.rm[k]; delete S.ov[k]; S.rep = ''; paintRes(); } });
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (en) { var bar = $('#jv-bar'); if (bar) bar.classList.toggle('hid', en.some(function (x) { return x.isIntersecting; })); }), cu;
      new MutationObserver(function () { var m = $('.jv-main'); if (m && m !== cu) { if (cu) io.unobserve(cu); cu = m; io.observe(m); } }).observe(host, { childList: true, subtree: true });
    }
  }

  /* ── styly (barvy značky: švestková, zlatá, krémová) ── */
  function css() {
    var s = document.createElement('style'); s.id = 'jv-style';
    s.textContent = '.jv{--p:#4C1536;--p2:#6a1e4b;--g:#DFC15E;--gd:#c39a32;--c:#F7EAC4;--m:#6b5a61;--l:#efe4eb;--t:#faf4f7;font-family:inherit;color:var(--p);margin:0 0 40px}.jv *,.jv *::before,.jv *::after{box-sizing:border-box}.jv a{text-decoration:none}' +
      '.jv-hero{position:relative;overflow:hidden;border-radius:22px;background:radial-gradient(circle at 15% 0,#7a2556,var(--p) 60%,#2e0b20);color:#fff;padding:54px 44px 60px;display:flex;align-items:center;gap:30px;justify-content:space-between;min-height:380px}' +
      '.jv-snow{position:absolute;inset:0;background-image:radial-gradient(#fff 1.6px,transparent 2.2px),radial-gradient(#fff 1px,transparent 1.6px),radial-gradient(#DFC15E 1.2px,transparent 1.8px);background-size:110px 110px,60px 60px,170px 170px;background-position:0 0,30px 40px,70px 20px;opacity:.3;animation:jvs 22s linear infinite}@keyframes jvs{to{background-position:0 1100px,30px 1140px,70px 1020px}}' +
      '.jv-orn{position:absolute;top:0;right:0;width:min(46%,420px);opacity:.95}.jv-hw{position:relative;max-width:520px;z-index:1}' +
      '.jv-kick{display:inline-block;background:var(--g);color:#4a3500;font-size:12px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;padding:8px 14px;border-radius:30px}' +
      '.jv-hw h1{margin:16px 0 12px;padding:0;border:0;color:#fff;font-family:inherit;font-size:clamp(32px,5vw,54px);line-height:1.08;font-weight:800;letter-spacing:-.015em;text-transform:none}.jv-hw h1 em{font-style:normal;color:var(--g)}' +
      '.jv-hw p{margin:0 0 24px;font-size:17px;line-height:1.55;color:#f3e3ec}.jv-cta{display:inline-block;background:var(--g);color:var(--p)!important;font-weight:800;font-size:16px;padding:15px 28px;border-radius:40px;box-shadow:0 10px 24px rgba(0,0,0,.3);transition:transform .15s}.jv-cta:hover{transform:translateY(-2px)}' +
      '.jv-col{position:relative;z-index:1;width:300px;height:280px;flex:0 0 300px;margin-top:70px}.jv-pol{position:absolute;margin:0;width:150px;background:#fff;padding:8px 8px 6px;border-radius:6px;box-shadow:0 12px 28px rgba(0,0,0,.4);color:var(--p)}.jv-pol figcaption{font-size:11px;font-weight:700;text-align:center;line-height:1.25;margin-top:5px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}' +
      '.jv-p0{left:0;top:30px;transform:rotate(-8deg)}.jv-p1{left:120px;top:0;transform:rotate(5deg);z-index:2}.jv-p2{left:150px;top:150px;transform:rotate(-3deg);z-index:3}.jv-pi{display:block;width:100%;height:120px;object-fit:cover;border-radius:3px}.jv-ph{display:flex;align-items:center;justify-content:center;background:var(--c);font-size:38px}' +
      '.jv-usp{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:8px;margin:14px 0 0;padding:14px 18px;border-radius:14px;background:var(--c);font-size:14px;font-weight:700;text-align:center}' +
      '.jv-h{margin:44px 0 18px;padding:0;border:0;text-transform:none;font-family:inherit;font-size:30px;font-weight:800;line-height:1.15;color:var(--p)}.jv-h small{display:block;font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:#a07d12;margin-bottom:4px}' +
      '.jv-sets{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:18px}.jv-set{position:relative;display:flex;flex-direction:column;text-align:left;font:inherit;padding:0 0 20px;background:#fff;border:2px solid var(--l);border-radius:20px;overflow:hidden;cursor:pointer;box-shadow:0 6px 18px rgba(76,21,54,.08);transition:transform .2s,box-shadow .2s,border-color .2s}.jv-set:hover{transform:translateY(-4px);box-shadow:0 14px 30px rgba(76,21,54,.18)}.jv-set.on{border-color:var(--p);box-shadow:0 0 0 4px rgba(223,193,94,.5)}' +
      '.jv-tg{position:absolute;top:10px;left:10px;z-index:2;background:var(--p);color:var(--g);font-style:normal;font-size:10.5px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;padding:5px 10px;border-radius:20px}' +
      '.jv-mos{display:grid;grid-template-columns:1fr 1fr;height:150px;background:var(--c)}.jv-mi{width:100%;height:75px;object-fit:cover;display:block}.jv-mi.jv-ph{font-size:28px}.jv-big{grid-column:1/3;display:flex;align-items:center;justify-content:center;font-size:56px}' +
      '.jv-set small{padding:0 18px;margin-top:14px;font-size:11.5px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:#a07d12}.jv-set h3{margin:3px 0 6px;padding:0 18px;border:0;font-family:inherit;font-size:21px;font-weight:800;line-height:1.2;color:var(--p);text-transform:none}.jv-set p{margin:0 0 12px;padding:0 18px;font-size:13.5px;line-height:1.5;color:var(--m);flex:1}' +
      '.jv-sp{display:block;padding:0 18px}.jv-sp b{display:block;font-size:24px;font-weight:800;color:var(--p)}.jv-sp small{padding:0;margin:0;text-transform:none;letter-spacing:0;font-weight:600;color:var(--m)}.jv-set u{display:block;margin:14px 18px 0;text-decoration:none;text-align:center;background:var(--p);color:#fff;font-weight:800;font-size:14.5px;padding:12px;border-radius:12px}.jv-set:hover u,.jv-set.on u{background:var(--p2)}' +
      '.jv-cfg{display:grid;grid-template-columns:minmax(0,.85fr) minmax(0,1.15fr);gap:22px;align-items:start}.jv-card{padding:22px;border:1px solid var(--l);border-radius:20px;background:#fff;box-shadow:0 6px 18px rgba(76,21,54,.06)}.jv-card h3{margin:0 0 14px;padding:0;border:0;font-family:inherit;font-size:20px;font-weight:800;color:var(--p);text-transform:none}.jv-lb{display:block;margin:14px 0 8px;font-size:13px;font-weight:800;color:#a07d12;text-transform:uppercase;letter-spacing:.08em}' +
      '.jv-row{display:flex;align-items:center;gap:10px}.jv-st{width:44px;height:44px;flex:0 0 44px;padding:0;border:1.5px solid #e3d3dc;border-radius:50%;background:#fff;color:var(--p);font-size:22px;cursor:pointer}.jv-st:hover{background:var(--p);color:#fff}.jv .jv-num{width:96px;height:44px;margin:0;text-align:center;font:inherit;font-size:22px;font-weight:800;color:var(--p);border:1.5px solid #e3d3dc;border-radius:11px;background:#fff;-moz-appearance:textfield}.jv-num::-webkit-outer-spin-button,.jv-num::-webkit-inner-spin-button{-webkit-appearance:none}' +
      '.jv-rg{display:block;width:100%;margin:14px 0 0;accent-color:var(--p)}.jv-chs{display:grid;gap:8px}.jv-ch{position:relative;display:block;cursor:pointer}.jv-ch input{position:absolute;opacity:0;inset:0;margin:0;cursor:pointer}.jv-ch span{display:flex;justify-content:space-between;gap:10px;align-items:center;padding:11px 14px;border:1.5px solid #e3d3dc;border-radius:12px;font-size:14px;font-weight:700;color:var(--p);transition:.2s}.jv-ch small{font-weight:600;color:var(--m);white-space:nowrap}.jv-ch input:checked+span{border-color:var(--p);background:var(--t);box-shadow:0 0 0 3px rgba(223,193,94,.45)}.jv-ch input:focus-visible+span{outline:3px solid var(--g)}' +
      '.jv-tip{margin:16px 0 0;padding:12px 14px;border-radius:12px;background:var(--c);font-size:13px;line-height:1.5;color:#5b4410}' +
      '.jv-res{position:sticky;top:96px;padding:22px;border:1px solid var(--l);border-radius:20px;background:linear-gradient(135deg,#fff,#fdf6fa);box-shadow:0 14px 34px rgba(76,21,54,.12)}.jv-rh{display:flex;justify-content:space-between;align-items:baseline}.jv-rh h3{margin:0;padding:0;border:0;font-family:inherit;font-size:24px;font-weight:800;color:var(--p);text-transform:none}.jv-rh span{font-size:13px;color:var(--m)}' +
      '.jv-ul{list-style:none;margin:10px 0 0;padding:0}.jv-li{display:grid;grid-template-columns:60px minmax(0,1fr) auto auto 26px;align-items:center;gap:10px;padding:10px 0;border-bottom:1px solid #f3e9ef}.jv-th{display:block;width:60px;height:60px;border-radius:12px;overflow:hidden;background:var(--c)}.jv-ti{width:100%;height:100%;object-fit:cover;display:flex}.jv-lt a{display:block;font-size:14px;font-weight:800;line-height:1.3;color:var(--p)!important}.jv-lt small{display:block;margin-top:2px;font-size:12px;color:var(--m)}' +
      '.jv-q{display:flex;align-items:center;border:1.5px solid #e3d3dc;border-radius:30px;background:#fff}.jv-q button{width:30px;height:30px;padding:0;border:0;border-radius:50%;background:none;font-size:17px;color:var(--p);cursor:pointer}.jv-q button:hover{background:var(--c)}.jv-q output{min-width:24px;text-align:center;font-size:14px;font-weight:800}.jv-lp{min-width:72px;text-align:right;font-size:14px;white-space:nowrap}.jv-x{width:26px;height:26px;padding:0;border:0;border-radius:50%;background:none;font-size:20px;color:#a8929e;cursor:pointer}.jv-x:hover{background:var(--t);color:var(--p)}' +
      '.jv-tot{display:flex;justify-content:space-between;align-items:baseline;margin-top:16px;font-weight:800}.jv-tot b{font-size:30px;color:var(--p)}.jv-pp{margin-top:2px;font-size:13px;color:var(--m)}.jv-pp em{font-style:normal;font-weight:800;color:#a07d12}' +
      '.jv-msg{margin:12px 0 0;padding:10px 13px;border-radius:12px;background:var(--t);border:1px solid #efe2ea;font-size:13px;line-height:1.5;color:var(--m)}.jv-warn{background:#fff6e0;border-color:#ecd9a0;color:#6b4e08}.jv-warn ul{margin:6px 0 8px;padding-left:18px}.jv-warn a{color:var(--p);font-weight:700;text-decoration:underline}.jv-ok{background:#eef7ee;border-color:#cfe5cf;color:#2d5a2d;font-weight:700}' +
      '.jv-btn{display:inline-flex;align-items:center;justify-content:center;padding:13px 22px;font:inherit;font-size:16px;font-weight:800;color:#fff;background:var(--p);border:0;border-radius:12px;cursor:pointer;transition:background .2s}.jv-btn:hover:not(:disabled){background:var(--p2)}.jv-btn:disabled{opacity:.6;cursor:default}.jv-main{width:100%;margin-top:16px;padding:16px;font-size:17px;box-shadow:0 10px 22px rgba(76,21,54,.25)}.jv-fine{margin:12px 0 0;font-size:12px;line-height:1.5;color:var(--m)}.jv-fine a{color:var(--p);font-weight:700}' +
      '.jv-load,.jv-empty{padding:36px 8px;text-align:center;font-size:14.5px;font-weight:700;color:var(--m)}.jv-empty a{color:var(--p)}' +
      '.jv-band{margin-top:44px;padding:26px 30px;border-radius:20px;background:linear-gradient(120deg,var(--p),#7a2556);color:#fff;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px}.jv-band b{font-size:21px}.jv-band span{flex:1;min-width:220px;color:#f3e3ec;font-size:14.5px}.jv-band a{background:var(--g);color:var(--p)!important;font-weight:800;padding:13px 24px;border-radius:40px}' +
      '.jv-bar{display:none}.jv :focus-visible{outline:3px solid var(--g);outline-offset:2px}' +
      '@media(max-width:991px){.jv-cfg{grid-template-columns:1fr}.jv-res{position:static}.jv-col{display:none}.jv-hero{padding:40px 24px 46px;min-height:0}.jv-orn{width:60%;opacity:.55}}' +
      '@media(max-width:767px){.jv-h{font-size:25px}.jv-li{grid-template-columns:52px minmax(0,1fr) auto;grid-template-areas:"th lt x" "th q lp";row-gap:6px}.jv-th{grid-area:th;width:52px;height:52px}.jv-lt{grid-area:lt}.jv-q{grid-area:q;justify-self:start}.jv-lp{grid-area:lp}.jv-x{grid-area:x;align-self:start}' +
      '.jv-bar{position:fixed;left:0;right:0;bottom:0;z-index:900;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 16px calc(10px + env(safe-area-inset-bottom,0px));background:#fff;border-top:1px solid var(--l);box-shadow:0 -10px 28px rgba(76,21,54,.16);transition:transform .25s}.jv-bar[hidden]{display:none}.jv-bar.hid{transform:translateY(110%)}.jv-bar small{display:block;font-size:12px;color:var(--m)}.jv-bar b{font-size:20px;color:var(--p)}}' +
      '@media(prefers-reduced-motion:reduce){.jv-snow{animation:none}.jv-set,.jv-cta,.jv-bar{transition:none}}';
    document.head.appendChild(s);
  }

  function init() {
    css(); shell(); bind(); paintCtl();
    loadAll().then(function () { paintSets(); paintCtl(); paintRes(); }).catch(function (e) { console.warn('[vanoce]', e); paintRes(); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
