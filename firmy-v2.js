(function () {
  'use strict';
  /* ═══ JOJO CATERING – FIREMNÍ CATERING (sety + konfigurátor podle počtu hostů) v1 ═══
     Stránka (např. /firemni-catering/): vložte do ní  <div id="jojo-firmy"></div>
     (na adrese začínající /firemni-catering se skript vloží sám – změňte PATH níže, pokud použijete jinou adresu).
     Ceny, fotky i dostupnost čte živě z kategorií e-shopu. UPRAVTE: tabulku P (porce) a pole SETS (složení).
     Produkt, který zrovna není v nabídce, se v setu přeskočí. Ladění: přidejte ?jojodebug=1 */
  /* kam se stránka vykreslí: 1) <div id="jojo-firmy"></div>, 2) přímo na místo, kam vložíte <script> do HTML editoru stránky,
     3) automaticky na adrese odpovídající PATH (když je skript v zápatí celého e-shopu) */
  var PATH = /^\/firemni-catering/;
  var host = document.getElementById('jojo-firmy');
  if (!host) {
    var cs = document.currentScript || document.querySelector('script[src*="firmy.js"]');
    var inGlobal = cs && cs.closest && cs.closest('head,footer,header,[id*="footer"],[class*="footer"],[id*="header"],[class*="header"]');
    if (cs && cs.parentNode && cs.parentNode !== document.body && cs.parentNode !== document.documentElement && !inGlobal) {
      host = document.createElement('div'); host.id = 'jojo-firmy'; cs.parentNode.insertBefore(host, cs);
    } else if (PATH.test(location.pathname)) {
      var m = document.querySelector('#content .content-inner') || document.getElementById('content') || document.querySelector('main') || document.body;
      host = document.createElement('div'); host.id = 'jojo-firmy'; m.appendChild(host);
    } else {
      console.warn('[firmy.js] Nenašel jsem místo pro vykreslení. Vložte do stránky <div id="jojo-firmy"></div> nebo upravte PATH v souboru. Aktuální adresa: ' + location.pathname);
    }
  }
  console.info('[firmy.js] načteno, kontejner nalezen: ' + !!host);
  if (!host || window.__jojoFirmy) return; window.__jojoFirmy = 1;

  var CFG = { cartUrl: '/kosik/', addUrl: '/action/Cart/addCartItem/', phone: '+420 776 003 155', tel: 'tel:+420776003155', free: 2500,
    cats: ['/party-bedynky-misy-salaty/', '/chlebicky-a-pomazanky/', '/sladke-dobroty/', '/teple-pokrmy/', '/napoje/'], debug: /[?&]jojodebug=1/.test(location.search) };

  /* f = pro kolik hostů vystačí 1 kus (odhad), min = minimální objednávka, a = alkohol 18+, v = vegetariánské,
     alt = vegetariánská náhrada při volbě „bez masa“ (bez alt se položka vynechá) */
  var P = {
    bedynka: { re: /^party bedynka\s*$/, f: 8 }, premium: { re: /^party bedynka premium/, f: 12 },
    sunkove: { re: /chlebicky sunkove/, f: 2, alt: 'syrovy' }, syrovy: { re: /syrovy chlebicek/, f: 2, v: 1 }, mrkvove: { re: /chlebicky mrkvove/, f: 2.6, v: 1 },
    hermelin: { re: /hermelinove kanapky/, f: 4, v: 1 }, niva: { re: /kanapky s trenou nivou/, f: 4.8, v: 1 },
    avokprosc: { re: /kanapky s avokadovou pomazankou a prosciuttem/, f: 4.8, alt: 'hermelin' }, avoklosos: { re: /kanapky s avokadovou pomazankou a uzenym lososem/, f: 4, alt: 'niva' },
    losos: { re: /slane kolacky s pomazankou z uzeneho lososa/, f: 2, alt: 'quiche' }, quiche: { re: /cibulovo.?syrovy quiche/, f: 2, v: 1 },
    minicr: { re: /minicroissant/, f: 1, alt: 'syrovy' }, tortila: { re: /^1\/2 tortila/, f: 1, alt: 'quiche' }, burger: { re: /mini bacon burger/, f: 1, alt: 'quiche' },
    tasticky: { re: /masove tasticky/, f: 8, alt: 'quiche' }, rarasci: { re: /kureci rarasci/, f: 6, alt: 'quiche' },
    mozz: { re: /salat mozzarella/, f: 10, v: 1 }, brambor: { re: /bramborovy salat/, f: 8, v: 1 }, zel: { re: /zeleninova miska/, f: 10, v: 1 }, humus: { re: /repny h?umus|repny hummus/, f: 10, v: 1 },
    ovoce: { re: /^ovocna misa/, f: 10, v: 1 }, muffiny: { re: /mechove muffiny/, f: 1, v: 1 }, bublanina: { re: /bublanina/, f: 1, v: 1 },
    panna: { re: /panna ?cotta mango/, f: 1, min: 5, v: 1 }, tiramisu: { re: /^tiramisu/, f: 1, v: 1 },
    sekt: { re: /bohemia sekt/, f: 6, a: 1, v: 1 }, bile: { re: /vino .*bile/, f: 5, a: 1, v: 1 }, cervene: { re: /vino .*cervene/, f: 5, a: 1, v: 1 }
  };

  /* lines: [klíč, podíl hostů, které pokrývá]; extra = doporučené doplňky jedním klikem */
  var SETS = [
    { id: 'porada', t: 'Pracovní porada a meeting', tag: 'Porady do 60 osob', min: 5, max: 60, n: 10,
      d: 'Chlebíčky, kanapky a ovoce, které se jí bez příborů a nezdrží jednání.',
      lines: [['sunkove', .4], ['hermelin', .3], ['ovoce', .6]], extra: ['minicr', 'muffiny', 'zel', 'humus'],
      tip: 'Pro vegetariány zapněte volbu „bez masa“ nebo přidejte zeleninovou misku a hummus.' },
    { id: 'skoleni', t: 'Školení a workshop', tag: 'Celodenní akce', min: 5, max: 100, n: 15,
      d: 'Ranní croissanty, tortily k obědu, salát, ovoce a sladká tečka na odpoledne.',
      lines: [['minicr', .6], ['tortila', .6], ['mozz', 1], ['ovoce', .8], ['muffiny', .8]], extra: ['zel', 'brambor', 'panna', 'bublanina'],
      tip: 'U delších akcí rozložte jídlo do dne: croissanty na úvod, tortily v poledne, muffiny na odpoledne.' },
    { id: 'obed', t: 'Pracovní oběd', tag: 'Teplejší varianta', min: 5, max: 150, n: 12,
      d: 'Mini burgery a tortily se salátem a dezertem. Sytější oběd bez objednávání menu.',
      lines: [['burger', .6], ['tortila', .4], ['brambor', 1], ['panna', .7]], extra: ['ovoce', 'tiramisu', 'rarasci', 'mozz'],
      tip: 'Chcete sytější oběd? Přidejte kuřecí rarášky, pro vegetariány zapněte „bez masa“.' },
    { id: 'raut', t: 'Networking a raut', tag: 'Akce 10–200 osob', min: 10, max: 200, n: 30,
      d: 'Párty bedýnky, kanapky, taštičky a mini burgery pro stání a volné setkávání.',
      lines: [['bedynka', .3], ['niva', .25], ['avokprosc', .25], ['tasticky', .25], ['burger', .2], ['panna', 1]], extra: ['sekt', 'bile', 'cervene', 'ovoce'],
      tip: 'Sekt se hodí k úvodnímu přípitku, víno k bedýnkám a sýrovým kanapkám.' },
    { id: 'oslava', t: 'Firemní oslava', tag: 'Akce 15–300 osob', min: 15, max: 300, n: 40,
      d: 'Premium bedýnky, kanapky s lososem, taštičky, řízky, tiramisu a sekt na přípitek.',
      lines: [['premium', .4], ['bedynka', .3], ['hermelin', .25], ['avoklosos', .2], ['tasticky', .3], ['rarasci', .3], ['tiramisu', 1], ['sekt', 1]], extra: ['cervene', 'bile', 'ovoce', 'panna'],
      tip: 'Teplé jídlo a dezert dělají z rautu slavnost, sekt a víno přidejte podle charakteru akce.' }
  ];
  var NS = [5, 8, 10, 15, 20, 30, 50, 80, 100, 150], MX = [10, 20, 30, 50, 100];

  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function nrm(s) { return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, ' ').trim(); }
  function abs(u) { try { return new URL(u, location.href).href; } catch (e) { return ''; } }
  function pth(u) { try { return new URL(u, location.href).pathname; } catch (e) { return u; } }
  function kc(n) { return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0') + '\u00a0Kč'; }
  function log() { if (CFG.debug) console.log.apply(console, ['[firmy]'].concat([].slice.call(arguments))); }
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
  var S = { set: 'porada', n: 10, veg: false, ex: {}, rm: {}, ov: {}, busy: false, rep: '' };
  function cur() { return SETS.filter(function (s) { return s.id === S.set; })[0]; }
  function qty(k, share, n) { var d = P[k]; return Math.max(d.min || 1, Math.max(1, Math.ceil(n * share / d.f - .25))); }
  function base(set, veg) {
    if (!veg) return { L: set.lines, dropped: [] };
    var out = [], dropped = [], idx = {};
    function put(k, sh) { if (idx[k] != null) out[idx[k]][1] += sh; else { idx[k] = out.length; out.push([k, sh]); } }
    set.lines.forEach(function (l) { if (P[l[0]].v) put(l[0], l[1]); });
    set.lines.forEach(function (l) { var k = l[0]; if (!P[k].v) { if (P[k].alt) put(P[k].alt, l[1]); else dropped.push(k); } });
    return { L: out, dropped: dropped };
  }
  function linesFor(set, n, veg, ex, rm, ov) {
    var L = [], seen = {};
    base(set, veg).L.forEach(function (l) { if (!rm[l[0]] && CAT[l[0]]) { seen[l[0]] = 1; L.push({ k: l[0], q: ov[l[0]] || qty(l[0], l[1], n) }); } });
    Object.keys(ex).forEach(function (k) { if (ex[k] && !seen[k] && CAT[k]) L.push({ k: k, q: ov[k] || qty(k, 1, n) }); });
    return L;
  }
  function lines() { return linesFor(cur(), S.n, S.veg, S.ex, S.rm, S.ov); }
  function sum(L) { return L.reduce(function (s, l) { return s + l.q * CAT[l.k].price; }, 0); }
  function setPrice(set, n) { return sum(linesFor(set, n, S.veg, {}, {}, {})); }

  /* ── vykreslení ── */
  function thumb(k, cls) { var c = CAT[k]; return c && c.img ? '<img class="' + cls + '" src="' + esc(c.img) + '" alt="" loading="lazy">' : '<span class="' + cls + ' jf-ph"></span>'; }
  function short(k) { return esc(CAT[k].name.replace(/ - .*$/, '').replace(/\s0,7 l/i, '')); }
  function hn(i, t) { return '<div class="jf-hd"><i>' + i + '</i><h2 class="jf-h">' + t + '</h2></div>'; }

  function shell() {
    var cards = SETS.map(function (s) {
      return '<div class="jf-set" data-set="' + s.id + '" role="button" tabindex="0" aria-pressed="false"><div class="jf-mos" data-mos="' + s.id + '"></div><div class="jf-sb"><h3 class="jf-sn">' + esc(s.t) + '</h3><p class="jf-sd">' + esc(s.d) + '</p><div class="jf-meta"><span>' + esc(s.tag) + '</span></div></div><div class="jf-foot"><div class="jf-sp" data-sp="' + s.id + '"></div><span class="jf-go">Vybrat</span></div></div>';
    }).join('');
    host.innerHTML = '<div class="jf">' +
      '<div class="jf-top"><div class="jf-tx"><span class="jf-eb">Firemní catering</span><h1 class="jf-t1">Občerstvení pro vaši firemní akci</h1><p class="jf-sub">Vyberte typ akce a počet hostů. Sestavu si upravíte a celou ji jedním kliknutím přidáte do košíku. Termín a čas doručení zvolíte v košíku.</p><a class="jf-cta" href="#jf-sety">Sestavit objednávku</a></div><div class="jf-ph2" id="jf-col" aria-hidden="true"></div></div>' +
      '<div class="jf-usp"><span>Doprava zdarma v Ostravě do 15 km nad 2 500 Kč</span><span>Doručujeme už od druhého dne</span><span>Domácí recepty, čerstvě připravené</span><span>98 % spokojených zákazníků</span></div>' +
      '<div id="jf-sety">' + hn(1, 'Počet hostů') + '</div><div class="jf-ns" id="jf-ns"></div>' +
      hn(2, 'Typ akce') + '<div class="jf-sets">' + cards + '</div>' +
      hn(3, 'Váš set') + '<div class="jf-cfg"><div class="jf-ctl" id="jf-ctl"></div><div class="jf-res" id="jf-res"><div class="jf-load">Načítám aktuální nabídku a ceny…</div></div></div>' +
      hn(4, 'Ceny setů podle počtu hostů') + '<div class="jf-tw" id="jf-mx"></div><p class="jf-fine">Ceny jsou součtem položek v aktuální nabídce. Kliknutím na cenu nastavíte daný set a počet hostů.</p>' +
      '<div class="jf-band"><div><b>Větší akce nebo pravidelné objednávky?</b><span>Připravíme nabídku na míru. Zavolejte nám nebo napište na info@jojocatering.cz.</span></div><a href="' + CFG.tel + '">' + CFG.phone + '</a></div></div>' +
      '<div class="jf-bar" id="jf-bar" hidden><div><small>Celkem</small><b id="jf-bt"></b></div><button type="button" class="jf-btn" data-a="add">Do košíku</button></div>';
  }
  function paintNs() {
    var el = $('#jf-ns'); if (!el) return;
    el.innerHTML = NS.map(function (n) { return '<button type="button" class="jf-n' + (n === S.n ? ' on' : '') + '" data-n="' + n + '">' + n + '</button>'; }).join('') + '<label class="jf-cu">Jiný počet <input id="jf-n" class="jf-num" type="number" inputmode="numeric" min="5" max="300" value="' + S.n + '"></label>';
  }
  function paintSets() {
    SETS.forEach(function (s) {
      var L = linesFor(s, Math.max(s.min, Math.min(s.max, S.n)), S.veg, {}, {}, {}), mos = $('[data-mos="' + s.id + '"]'), sp = $('[data-sp="' + s.id + '"]'), ok = S.n >= s.min && S.n <= s.max, b = $('.jf-set[data-set="' + s.id + '"]');
      if (b) b.classList.toggle('off', !ok);
      if (mos) mos.innerHTML = L.slice(0, 3).map(function (l) { return thumb(l.k, 'jf-mi'); }).join('');
      if (sp) sp.innerHTML = !L.length ? '' : ok ? '<b>' + kc(sum(L)) + '</b><small>' + kc(sum(L) / S.n) + ' na osobu</small>' : '<small>Pro ' + s.min + ' až ' + s.max + ' hostů</small>';
    });
    var col = $('#jf-col'), ks = ['bedynka', 'hermelin'].filter(function (k) { return CAT[k]; });
    if (col) col.innerHTML = ks.map(function (k) { return thumb(k, 'jf-pi'); }).join('');
  }
  function paintMx() {
    var el = $('#jf-mx'); if (!el || !Object.keys(CAT).length) return;
    el.innerHTML = '<table class="jf-t"><thead><tr><th>Set</th>' + MX.map(function (n) { return '<th>' + n + ' hostů</th>'; }).join('') + '</tr></thead><tbody>' + SETS.map(function (s) {
      return '<tr><th>' + esc(s.t) + '</th>' + MX.map(function (n) {
        if (n < s.min || n > s.max) return '<td class="x">–</td>'; var p = setPrice(s, n);
        return '<td><button type="button" class="jf-cell" data-set="' + s.id + '" data-n="' + n + '"><b>' + kc(p) + '</b><small>' + kc(p / n) + ' / os.</small></button></td>';
      }).join('') + '</tr>';
    }).join('') + '</tbody></table>';
  }
  function paintCtl() {
    var s = cur(), c = $('#jf-ctl'); if (!c) return;
    var ex = s.extra.filter(function (k) { return CAT[k]; }).map(function (k) {
      return '<label class="jf-ch"><input type="checkbox" data-ex="' + k + '"' + (S.ex[k] ? ' checked' : '') + '><span>' + thumb(k, 'jf-ci') + '<em>' + short(k) + '</em><small>' + kc(CAT[k].price) + '</small></span></label>';
    }).join('');
    c.innerHTML = '<div class="jf-card"><h3 class="jf-ct">' + esc(s.t) + '</h3><label class="jf-lb">Počet hostů</label><div class="jf-row"><button type="button" class="jf-st" data-a="n-" aria-label="Méně">−</button><output class="jf-nn" id="jf-nn">' + S.n + '</output><button type="button" class="jf-st" data-a="n+" aria-label="Více">+</button></div>' +
      '<label class="jf-tog"><input type="checkbox" id="jf-veg"' + (S.veg ? ' checked' : '') + '><span>Bez masa</span></label>' +
      (ex ? '<label class="jf-lb">Můžete přidat</label><div class="jf-chs">' + ex + '</div>' : '') + '<p class="jf-tip"><b>Poznámka:</b> ' + esc(s.tip) + '</p></div>';
  }
  function paintRes() {
    var r = $('#jf-res'); if (!r) return;
    var s = cur(), L = lines();
    if (!Object.keys(CAT).length) { r.innerHTML = '<div class="jf-empty"><b>Nabídku se nepodařilo načíst.</b><p>Obnovte stránku, nebo zavolejte na <a href="' + CFG.tel + '">' + CFG.phone + '</a>.</p></div>'; return; }
    var t = sum(L), note = [], dr = base(s, S.veg).dropped.filter(function (k) { return CAT[k]; });
    if (S.n < s.min || S.n > s.max) note.push('Tento set je navržen pro ' + s.min + ' až ' + s.max + ' hostů. Pro jiný počet vám rádi připravíme nabídku na míru.');
    if (S.veg && dr.length) note.push('Bez masa jsme vynechali: ' + dr.map(short).join(', ').toLowerCase() + '.');
    if (L.some(function (l) { return P[l.k].a; })) note.push('Nápoje obsahují alkohol a jsou určené osobám starším 18 let.');
    if (L.some(function (l) { return P[l.k].min; })) note.push('Panna cotta lze objednat od 5 kusů.');
    r.innerHTML = '<div class="jf-rh"><h3 class="jf-rt">Set pro ' + S.n + ' hostů</h3><span>' + L.length + ' položek</span></div><ul class="jf-ul">' + L.map(function (l) {
      var c = CAT[l.k], cov = P[l.k].f > 1 ? 'pro cca ' + Math.round(P[l.k].f * l.q) + ' hostů' : '';
      return '<li class="jf-li"><a class="jf-th" href="' + esc(c.href) + '" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true">' + thumb(l.k, 'jf-ti') + '</a><div class="jf-lt"><a href="' + esc(c.href) + '" target="_blank" rel="noopener">' + esc(c.name) + '</a><small>' + kc(c.price) + ' / ks' + (cov ? ' · ' + cov : '') + '</small></div>' +
        '<div class="jf-q"><button type="button" data-a="q-" data-k="' + l.k + '" aria-label="Ubrat">−</button><output>' + l.q + '</output><button type="button" data-a="q+" data-k="' + l.k + '" aria-label="Přidat">+</button></div><b class="jf-lp">' + kc(l.q * c.price) + '</b><button type="button" class="jf-x" data-a="rm" data-k="' + l.k + '" aria-label="Odebrat">×</button></li>';
    }).join('') + '</ul>' +
      '<div class="jf-tot"><span>Celkem</span><b>' + kc(t) + '</b></div><div class="jf-pp">' + (S.n ? kc(t / S.n) + ' na osobu · ' : '') + (t >= CFG.free ? '<em>doprava v Ostravě zdarma</em>' : 'doprava zdarma v Ostravě nad ' + kc(CFG.free)) + '</div>' +
      note.map(function (x) { return '<p class="jf-msg">' + x + '</p>'; }).join('') + S.rep +
      '<button type="button" class="jf-btn jf-main" data-a="add"' + (!L.length || S.busy ? ' disabled' : '') + '>' + (S.busy ? 'Přidávám do košíku…' : 'Přidat set do košíku') + '</button>' +
      '<p class="jf-fine">Termín a čas doručení vyberete v košíku, kde můžete položky ještě upravit. Složení a alergeny najdete u každého produktu. Poradíme: <a href="' + CFG.tel + '">' + CFG.phone + '</a></p>';
    var bar = $('#jf-bar'); if (bar) { bar.hidden = !L.length; $('#jf-bt').textContent = kc(t); }
    SETS.forEach(function (x) { var b = $('.jf-set[data-set="' + x.id + '"]'); if (b) { b.classList.toggle('on', x.id === S.set); b.setAttribute('aria-pressed', x.id === S.set); } });
  }
  function all() { paintNs(); paintSets(); paintMx(); paintCtl(); paintRes(); }
  function setN(v) { v = Math.max(5, Math.min(300, v | 0)); S.n = v; S.ov = {}; S.rep = ''; var a = $('#jf-n'); document.activeElement === a ? (paintSets(), paintMx(), paintCtl(), paintRes(), Array.prototype.forEach.call(host.querySelectorAll('.jf-n'), function (b) { b.classList.toggle('on', +b.getAttribute('data-n') === v); })) : all(); }
  function pick(id, n) { var s = SETS.filter(function (x) { return x.id === id; })[0]; S.set = id; S.ex = {}; S.rm = {}; S.ov = {}; S.rep = ''; S.n = Math.max(s.min, Math.min(s.max, n || S.n)); all(); }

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
      if (!bad.length) { S.rep = '<p class="jf-msg jf-ok">Hotovo, přesměrovávám do košíku…</p>'; paintRes(); setTimeout(function () { location.href = CFG.cartUrl; }, 500); return; }
      S.rep = '<div class="jf-msg jf-warn"><b>Nepodařilo se přidat ' + bad.length + ' z ' + L.length + ' položek.</b> Přidejte je prosím ručně:<ul>' + bad.map(function (l) { return '<li><a href="' + esc(CAT[l.k].href) + '" target="_blank" rel="noopener">' + esc(CAT[l.k].name) + '</a> (' + l.q + '×)</li>'; }).join('') + '</ul><a href="' + CFG.cartUrl + '">Pokračovat do košíku</a></div>';
      paintRes();
    });
  }


  /* ── události ── */
  function bind() {
    host.addEventListener('click', function (e) {
      var st = e.target.closest('[data-set]');
      if (st) { var nn = parseInt(st.getAttribute('data-n'), 10); pick(st.getAttribute('data-set'), isFinite(nn) ? nn : 0); var c = $('.jf-cfg'); if (c && c.scrollIntoView) c.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
      var nb = e.target.closest('[data-n]'); if (nb) { setN(parseInt(nb.getAttribute('data-n'), 10)); return; }
      var b = e.target.closest('[data-a]'); if (!b) return; var a = b.getAttribute('data-a'), k = b.getAttribute('data-k');
      if (a === 'n+') setN(S.n + (S.n >= 50 ? 5 : 1)); else if (a === 'n-') setN(S.n - (S.n > 50 ? 5 : 1)); else if (a === 'add') addAll();
      else if (a === 'q+' || a === 'q-') { var L = lines().filter(function (l) { return l.k === k; })[0]; if (L) { S.ov[k] = Math.max(P[k].min || 1, L.q + (a === 'q+' ? 1 : -1)); S.rep = ''; paintRes(); } }
      else if (a === 'rm') { S.rm[k] = 1; S.ex[k] = 0; S.rep = ''; paintRes(); paintCtl(); }
    });
    host.addEventListener('keydown', function (e) { var st = e.target.classList && e.target.classList.contains('jf-set') ? e.target : null; if (st && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); st.click(); } });
    host.addEventListener('input', function (e) { if (e.target.id === 'jf-n') { var v = parseInt(e.target.value, 10); if (isFinite(v) && v >= 1) setN(v); } });
    host.addEventListener('change', function (e) {
      var t = e.target, k = t.getAttribute && t.getAttribute('data-ex');
      if (k) { S.ex[k] = t.checked; if (t.checked) delete S.rm[k]; delete S.ov[k]; S.rep = ''; paintRes(); }
      else if (t.id === 'jf-veg') { S.veg = t.checked; S.ov = {}; S.rm = {}; S.rep = ''; paintSets(); paintMx(); paintRes(); }
    });
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (en) { var bar = $('#jf-bar'); if (bar) bar.classList.toggle('hid', en.some(function (x) { return x.isIntersecting; })); }), cu;
      new MutationObserver(function () { var m = $('.jf-main'); if (m && m !== cu) { if (cu) io.unobserve(cu); cu = m; io.observe(m); } }).observe(host, { childList: true, subtree: true });
    }
  }

  /* styly: stejný jazyk jako karty na úvodní stránce (švestková, zlatá, krémová, karty 4:3).
     Stavy hover/focus/active jsou definované výslovně, aby je nepřebíjela šablona Shoptetu. */
  function css() {
    var s = document.createElement('style'); s.id = 'jf-style';
    var K = '.jf button.', H = ':hover,', F = ':focus,', A = ':active';
    s.textContent = '.jf{--p:#4C1536;--p2:#6a1e4b;--g:#DFC15E;--c:#F7EAC4;--m:#6b5a61;--l:#efe4eb;--t:#faf4f7;container-type:inline-size;font-family:inherit;color:var(--p);margin:6px 0 40px;line-height:1.45}.jf *,.jf *::before,.jf *::after{box-sizing:border-box}.jf a{text-decoration:none;color:inherit}' +
      '.jf button,.jf input{font-family:inherit}.jf button{text-transform:none;letter-spacing:normal;box-shadow:none;text-shadow:none}' +
      /* hlavička */
      '.jf-top{display:flex;align-items:center;justify-content:space-between;gap:28px;padding:34px 36px;border-radius:18px;background:var(--p);color:#fff}.jf-tx{max-width:560px}' +
      '.jf-eb{display:inline-flex;font-size:11.5px;letter-spacing:.05em;text-transform:uppercase;font-weight:700;color:#8a6a14;background:var(--c);padding:5px 13px;border-radius:30px}' +
      '.jf .jf-t1{margin:14px 0 8px;padding:0;border:0;color:#fff;font-family:inherit;font-size:34px;font-weight:800;line-height:1.12;letter-spacing:-.01em;text-transform:none}.jf-sub{margin:0 0 20px;font-size:15px;line-height:1.55;color:#ecd9e4}' +
      '.jf .jf-cta{display:inline-block;background:var(--g);color:var(--p);font-weight:700;font-size:14.5px;padding:12px 22px;border-radius:10px;transition:background .2s}.jf .jf-cta:hover,.jf .jf-cta:focus{background:#e9d27d;color:var(--p)}' +
      '.jf-ph2{display:flex;gap:12px;flex:0 0 auto}.jf-pi{display:block;width:170px;height:170px;object-fit:cover;border-radius:14px;background:var(--c)}.jf-ph2 .jf-pi+.jf-pi{margin-top:30px}' +
      '.jf-usp{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:6px 18px;margin:12px 0 0;padding:13px 20px;border-radius:12px;background:var(--c);font-size:13.5px;font-weight:700;color:#5b4410}' +
      /* nadpisy sekcí */
      '.jf-hd{display:flex;align-items:center;gap:12px;margin:36px 0 14px}.jf-hd i{flex:0 0 30px;width:30px;height:30px;display:flex;align-items:center;justify-content:center;border-radius:50%;background:var(--c);color:#8a6a14;font-style:normal;font-size:14px;font-weight:800}' +
      '.jf .jf-h{margin:0;padding:0;border:0;text-transform:none;font-family:inherit;font-size:24px;font-weight:800;line-height:1.15;letter-spacing:-.01em;color:var(--p)}' +
      /* počet hostů */
      '.jf-ns{display:flex;flex-wrap:wrap;gap:8px;align-items:center}' +
      K + 'jf-n{min-width:56px;height:46px;padding:0 14px;font-size:17px;font-weight:800;color:var(--p);background:#fff;border:1.5px solid #e3d3dc;border-radius:12px;cursor:pointer;transition:background .2s,color .2s,border-color .2s}' +
      K + 'jf-n' + H + K + 'jf-n' + F + K + 'jf-n' + A + '{background:#faf4f7!important;color:var(--p)!important;border-color:var(--p)!important}' +
      K + 'jf-n.on,' + K + 'jf-n.on' + H + K + 'jf-n.on' + F + K + 'jf-n.on' + A + '{background:var(--p)!important;color:#fff!important;border-color:var(--p)!important}' +
      '.jf-cu{margin-left:6px;display:flex;align-items:center;gap:8px;font-size:13.5px;font-weight:700;color:var(--m)}.jf .jf-num{width:84px;height:46px;padding:0 8px;text-align:center;font-size:18px;font-weight:800;color:var(--p);border:1.5px solid #e3d3dc;border-radius:12px;background:#fff;-moz-appearance:textfield}.jf-num::-webkit-outer-spin-button,.jf-num::-webkit-inner-spin-button{-webkit-appearance:none}' +
      /* karty setů */
      '.jf-sets{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:16px}' +
      '.jf .jf-set{display:flex;flex-direction:column;background:#fff;color:var(--p);border:1px solid var(--l);border-radius:18px;overflow:hidden;cursor:pointer;box-shadow:0 6px 18px rgba(76,21,54,.06);transition:transform .2s,box-shadow .2s,border-color .2s}' +
      '.jf .jf-set:focus-visible{outline:3px solid var(--g);outline-offset:3px}.jf .jf-set.on{border-color:var(--p);box-shadow:0 0 0 3px var(--g),0 6px 18px rgba(76,21,54,.1)}.jf .jf-set.off{opacity:.72}' +
      '@media (pointer:fine){.jf .jf-set:hover{transform:translateY(-4px);box-shadow:0 14px 28px rgba(76,21,54,.14)}.jf .jf-set:hover .jf-mi{transform:scale(1.05)}}' +
      '.jf-mos{display:grid;grid-template-columns:1.4fr 1fr;grid-template-rows:1fr 1fr;gap:2px;aspect-ratio:4/3;background:var(--c);overflow:hidden}.jf-mos>*:first-child{grid-row:1/3}.jf-mi{width:100%;height:100%;object-fit:cover;display:block;transition:transform .5s}.jf-mi.jf-ph{background:var(--c)}' +
      '.jf-sb{display:flex;flex-direction:column;flex:1;padding:14px 16px 0}.jf .jf-sn{margin:0 0 5px;padding:0;border:0;font-family:inherit;font-size:17px;font-weight:800;line-height:1.25;color:var(--p);text-transform:none}.jf-sd{margin:0 0 10px;font-size:13px;line-height:1.45;color:var(--m);flex:1}' +
      '.jf-meta{display:flex;flex-wrap:wrap;gap:6px}.jf-meta span{font-size:11.5px;color:var(--p);background:var(--t);border:1px solid #efe2ea;padding:3px 9px;border-radius:7px}' +
      '.jf-foot{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:12px 16px 16px;padding-top:12px;border-top:1px solid #f3e9ef}.jf-sp b{display:block;font-size:19px;font-weight:800;line-height:1.1;color:var(--p)}.jf-sp small{font-size:12px;font-weight:600;color:#8c7a83}' +
      '.jf-go{font-size:13px;font-weight:700;color:#fff;background:var(--p);border-radius:9px;padding:9px 16px;white-space:nowrap;transition:background .2s}.jf .jf-set:hover .jf-go,.jf .jf-set.on .jf-go{background:var(--p2)}' +
      /* konfigurace */
      '.jf-cfg{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:20px;align-items:start}' +
      '.jf-card{padding:20px 22px 22px;border:1px solid var(--l);border-radius:18px;background:#fff;box-shadow:0 6px 18px rgba(76,21,54,.06)}.jf .jf-ct{margin:0 0 4px;padding:0;border:0;font-family:inherit;font-size:19px;font-weight:800;color:var(--p);text-transform:none}.jf-lb{display:block;margin:18px 0 8px;font-size:12px;font-weight:700;letter-spacing:.05em;text-transform:uppercase;color:#8a6a14}' +
      '.jf-row{display:flex;align-items:center;gap:12px}' + K + 'jf-st{width:44px;height:44px;flex:0 0 44px;padding:0;border:1.5px solid #e3d3dc;border-radius:50%;background:#fff;color:var(--p);font-size:21px;line-height:1;cursor:pointer;transition:background .2s,color .2s}' +
      K + 'jf-st' + H + K + 'jf-st' + F + K + 'jf-st' + A + '{background:var(--p)!important;color:#fff!important;border-color:var(--p)!important}.jf-nn{min-width:64px;text-align:center;font-size:30px;font-weight:800;color:var(--p)}' +
      '.jf-tog,.jf-ch{position:relative;display:block;cursor:pointer}.jf-tog{margin-top:14px}.jf-tog input,.jf-ch input{position:absolute;opacity:0;inset:0;margin:0;cursor:pointer}' +
      '.jf-tog>span,.jf-ch>span{display:flex;align-items:center;gap:10px;padding:10px 14px;border:1.5px solid #e3d3dc;border-radius:12px;background:#fff;font-size:14px;font-weight:700;color:var(--p);transition:border-color .2s,background .2s}' +
      '.jf-tog>span::before,.jf-ch>span::after{content:"";flex:0 0 20px;width:20px;height:20px;border:2px solid #cdb9c5;border-radius:6px;background:#fff}.jf-ch>span::after{order:5}' +
      '.jf-tog input:checked+span,.jf-ch input:checked+span{border-color:var(--p);background:var(--t)}' +
      '.jf-tog input:checked+span::before,.jf-ch input:checked+span::after{background:var(--p) url("data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 16 16\'><path d=\'M3.5 8.5l3 3 6-7\' fill=\'none\' stroke=\'%23DFC15E\' stroke-width=\'2.4\' stroke-linecap=\'round\' stroke-linejoin=\'round\'/></svg>") center/14px no-repeat;border-color:var(--p)}' +
      '.jf-tog input:focus-visible+span,.jf-ch input:focus-visible+span{outline:3px solid var(--g);outline-offset:2px}' +
      '.jf-chs{display:grid;gap:8px}.jf-ci{width:40px;height:40px;flex:0 0 40px;object-fit:cover;border-radius:8px;background:var(--c)}.jf-ch em{font-style:normal;flex:1;line-height:1.25}.jf-ch small{font-weight:600;color:var(--m);white-space:nowrap}' +
      '.jf-tip{margin:16px 0 0;padding:11px 13px;border-radius:10px;background:var(--t);border:1px solid #efe2ea;font-size:13px;line-height:1.5;color:var(--m)}.jf-tip b{color:var(--p)}' +
      /* výsledek */
      '.jf-res{position:sticky;top:96px;padding:20px 22px;border:1px solid var(--l);border-radius:18px;background:#fff;box-shadow:0 14px 34px rgba(76,21,54,.1)}.jf-rh{display:flex;justify-content:space-between;align-items:baseline;gap:10px}.jf .jf-rt{margin:0;padding:0;border:0;font-family:inherit;font-size:21px;font-weight:800;color:var(--p);text-transform:none}.jf-rh span{font-size:13px;color:var(--m);white-space:nowrap}' +
      '.jf-ul{list-style:none;margin:8px 0 0;padding:0}.jf-li{display:grid;grid-template-columns:56px minmax(0,1fr) auto auto 26px;align-items:center;gap:10px;padding:10px 0;border-bottom:1px solid #f3e9ef}.jf-th{display:block;width:56px;height:56px;border-radius:10px;overflow:hidden;background:var(--c)}.jf-ti{width:100%;height:100%;object-fit:cover;display:block}' +
      '.jf .jf-lt a{display:block;font-size:14px;font-weight:700;line-height:1.3;color:var(--p)}.jf .jf-lt a:hover{color:var(--p2)}.jf-lt small{display:block;margin-top:2px;font-size:12px;color:var(--m)}' +
      '.jf-q{display:flex;align-items:center;border:1.5px solid #e3d3dc;border-radius:30px;background:#fff}.jf .jf-q button{width:30px;height:30px;padding:0;border:0;border-radius:50%;background:transparent;color:var(--p);font-size:17px;line-height:1;cursor:pointer}.jf .jf-q button:hover,.jf .jf-q button:focus,.jf .jf-q button:active{background:var(--c)!important;color:var(--p)!important}.jf-q output{min-width:26px;text-align:center;font-size:14px;font-weight:800}' +
      '.jf-lp{min-width:70px;text-align:right;font-size:14px;white-space:nowrap}.jf .jf-x{width:26px;height:26px;padding:0;border:0;border-radius:50%;background:transparent;font-size:19px;line-height:1;color:#a8929e;cursor:pointer}.jf .jf-x:hover,.jf .jf-x:focus,.jf .jf-x:active{background:var(--t)!important;color:var(--p)!important}' +
      '.jf-tot{display:flex;justify-content:space-between;align-items:baseline;margin-top:16px;font-weight:800}.jf-tot b{font-size:28px}.jf-pp{margin-top:2px;font-size:13px;color:var(--m)}.jf-pp em{font-style:normal;font-weight:700;color:#8a6a14}' +
      '.jf-msg{margin:12px 0 0;padding:10px 13px;border-radius:10px;background:var(--t);border:1px solid #efe2ea;font-size:13px;line-height:1.5;color:var(--m)}.jf-warn{background:#fff6e0;border-color:#ecd9a0;color:#6b4e08}.jf-warn ul{margin:6px 0 8px;padding-left:18px}.jf-warn a{color:var(--p);font-weight:700;text-decoration:underline}.jf-ok{background:#eef7ee;border-color:#cfe5cf;color:#2d5a2d;font-weight:700}' +
      K + 'jf-btn{display:inline-flex;align-items:center;justify-content:center;padding:12px 22px;font-size:15px;font-weight:700;color:#fff;background:var(--p);border:0;border-radius:10px;cursor:pointer;transition:background .2s}' +
      K + 'jf-btn:hover:not(:disabled),' + K + 'jf-btn:focus:not(:disabled),' + K + 'jf-btn:active:not(:disabled){background:var(--p2)!important;color:#fff!important}' + K + 'jf-btn:disabled{opacity:.6;cursor:default}.jf .jf-main{width:100%;margin-top:16px;padding:15px;font-size:16px}.jf-fine{margin:12px 0 0;font-size:12px;line-height:1.5;color:var(--m)}.jf-fine a{color:var(--p);font-weight:700}' +
      '.jf-load,.jf-empty{padding:34px 8px;text-align:center;font-size:14.5px;font-weight:700;color:var(--m)}.jf-empty a{color:var(--p)}' +
      /* tabulka */
      '.jf-tw{overflow-x:auto;border:1px solid var(--l);border-radius:14px;background:#fff}.jf-t{width:100%;min-width:640px;border-collapse:collapse;font-size:14px}.jf-t th,.jf-t td{padding:10px 12px;border-bottom:1px solid #f3e9ef;text-align:center}.jf-t thead th{background:var(--p);color:#fff;font-size:13px;white-space:nowrap}.jf-t tbody th{text-align:left;color:var(--p);font-weight:700;min-width:190px}.jf-t tr:last-child th,.jf-t tr:last-child td{border-bottom:0}.jf-t td.x{color:#b9a9b1}' +
      K + 'jf-cell{display:block;width:100%;padding:6px 4px;background:transparent;border:0;border-radius:10px;color:var(--p);cursor:pointer;transition:background .2s}' + K + 'jf-cell:hover,' + K + 'jf-cell:focus,' + K + 'jf-cell:active{background:var(--c)!important;color:var(--p)!important}.jf-cell b{display:block;font-size:14px}.jf-cell small{font-size:11.5px;color:var(--m)}' +
      '.jf-band{margin-top:40px;padding:22px 26px;border-radius:18px;background:var(--c);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px}.jf-band b{display:block;font-size:19px;color:var(--p)}.jf-band span{font-size:14px;color:#5b4410}.jf .jf-band a{background:var(--p);color:#fff;font-weight:700;font-size:15px;padding:12px 22px;border-radius:10px}.jf .jf-band a:hover{background:var(--p2)}' +
      '.jf-bar{display:none}.jf :focus-visible{outline:3px solid var(--g);outline-offset:2px}' +
      '@container (max-width:760px){.jf-cfg{grid-template-columns:1fr}.jf-res{position:static}.jf-ph2{display:none}.jf-top{padding:26px 22px}.jf .jf-t1{font-size:28px}}' +
      '@media(max-width:767px){.jf .jf-h{font-size:21px}.jf-li{grid-template-columns:50px minmax(0,1fr) auto;grid-template-areas:"th lt x" "th q lp";row-gap:6px}.jf-th{grid-area:th;width:50px;height:50px}.jf-lt{grid-area:lt}.jf-q{grid-area:q;justify-self:start}.jf-lp{grid-area:lp}.jf-x{grid-area:x;align-self:start}.jf-cu{margin:6px 0 0;width:100%}.jf-cfg{grid-template-columns:1fr}.jf-res{position:static}' +
      '.jf-bar{position:fixed;left:0;right:0;bottom:0;z-index:900;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 16px calc(10px + env(safe-area-inset-bottom,0px));background:#fff;border-top:1px solid var(--l);box-shadow:0 -10px 28px rgba(76,21,54,.14);transition:transform .25s}.jf-bar[hidden]{display:none}.jf-bar.hid{transform:translateY(110%)}.jf-bar small{display:block;font-size:12px;color:var(--m)}.jf-bar b{font-size:20px;color:var(--p)}}' +
      '@media(prefers-reduced-motion:reduce){.jf-set,.jf-mi,.jf-bar,.jf-n{transition:none}}';
    document.head.appendChild(s);
  }

  function init() {
    window.__jojoFirmyDbg = { S: S, P: P, SETS: SETS, CAT: CAT, linesFor: linesFor, sum: sum };
    css(); shell(); bind(); paintNs(); paintCtl();
    loadAll().then(all).catch(function (e) { console.warn('[firmy]', e); paintRes(); });
  }
  function safe() { try { init(); } catch (e) { console.error('[firmy.js]', e); host.innerHTML = '<p style="padding:20px;border:1px solid #ecd9a0;background:#fff6e0;border-radius:12px">Konfigurátor se nepodařilo načíst. Zavolejte nám prosím na '+CFG.phone+'.</p>'; } }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', safe); else safe();
})();
