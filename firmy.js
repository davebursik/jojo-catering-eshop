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
    var cs = document.currentScript;
    if (cs && cs.parentNode && cs.closest && cs.closest('#content, .content-inner, .type-page, .type-post')) {
      host = document.createElement('div'); host.id = 'jojo-firmy'; cs.parentNode.insertBefore(host, cs);
    } else if (PATH.test(location.pathname)) {
      var m = document.querySelector('#content .content-inner') || document.getElementById('content') || document.body;
      host = document.createElement('div'); host.id = 'jojo-firmy'; m.appendChild(host);
    }
  }
  if (!host || window.__jojoFirmy) return; window.__jojoFirmy = 1;

  var CFG = { cartUrl: '/kosik/', addUrl: '/action/Cart/addCartItem/', phone: '+420 776 003 155', tel: 'tel:+420776003155', free: 2500,
    cats: ['/party-bedynky-misy-salaty/', '/chlebicky-a-pomazanky/', '/sladke-dobroty/', '/teple-pokrmy/', '/napoje/'], debug: /[?&]jojodebug=1/.test(location.search) };

  /* f = pro kolik hostů vystačí 1 kus (odhad), min = minimální objednávka, a = alkohol 18+, v = vegetariánské,
     alt = vegetariánská náhrada při volbě „bez masa“ (bez alt se položka vynechá) */
  var P = {
    bedynka: { re: /^party bedynka\s*$/, f: 8, e: '📦' }, premium: { re: /^party bedynka premium/, f: 12, e: '👑' },
    sunkove: { re: /chlebicky sunkove/, f: 2, e: '🥪', alt: 'syrovy' }, syrovy: { re: /syrovy chlebicek/, f: 2, e: '🧀', v: 1 }, mrkvove: { re: /chlebicky mrkvove/, f: 2.6, e: '🥕', v: 1 },
    hermelin: { re: /hermelinove kanapky/, f: 4, e: '🥪', v: 1 }, niva: { re: /kanapky s trenou nivou/, f: 4.8, e: '🧀', v: 1 },
    avokprosc: { re: /kanapky s avokadovou pomazankou a prosciuttem/, f: 4.8, e: '🥑', alt: 'hermelin' }, avoklosos: { re: /kanapky s avokadovou pomazankou a uzenym lososem/, f: 4, e: '🐟', alt: 'niva' },
    losos: { re: /slane kolacky s pomazankou z uzeneho lososa/, f: 2, e: '🐟', alt: 'quiche' }, quiche: { re: /cibulovo.?syrovy quiche/, f: 2, e: '🥧', v: 1 },
    minicr: { re: /minicroissant/, f: 1, e: '🥐', alt: 'syrovy' }, tortila: { re: /^1\/2 tortila/, f: 1, e: '🌯', alt: 'quiche' }, burger: { re: /mini bacon burger/, f: 1, e: '🍔', alt: 'quiche' },
    tasticky: { re: /masove tasticky/, f: 8, e: '🥟', alt: 'quiche' }, rarasci: { re: /kureci rarasci/, f: 6, e: '🍗', alt: 'quiche' },
    mozz: { re: /salat mozzarella/, f: 10, e: '🍅', v: 1 }, brambor: { re: /bramborovy salat/, f: 8, e: '🥔', v: 1 }, zel: { re: /zeleninova miska/, f: 10, e: '🥒', v: 1 }, humus: { re: /repny h?umus|repny hummus/, f: 10, e: '🫓', v: 1 },
    ovoce: { re: /^ovocna misa/, f: 10, e: '🍇', v: 1 }, muffiny: { re: /mechove muffiny/, f: 1, e: '🧁', v: 1 }, bublanina: { re: /bublanina/, f: 1, e: '🍰', v: 1 },
    panna: { re: /panna ?cotta mango/, f: 1, min: 5, e: '🍮', v: 1 }, tiramisu: { re: /^tiramisu/, f: 1, e: '🍰', v: 1 },
    sekt: { re: /bohemia sekt/, f: 6, a: 1, e: '🥂', v: 1 }, bile: { re: /vino .*bile/, f: 5, a: 1, e: '🍷', v: 1 }, cervene: { re: /vino .*cervene/, f: 5, a: 1, e: '🍷', v: 1 }
  };

  /* lines: [klíč, podíl hostů, které pokrývá]; extra = doporučené doplňky jedním klikem */
  var SETS = [
    { id: 'porada', t: 'Pracovní porada a meeting', tag: 'Porady do 60 osob', em: '📋', min: 5, max: 60, n: 10,
      d: 'Chlebíčky, kanapky a ovoce, které se jí bez příborů a nezdrží jednání.',
      lines: [['sunkove', .4], ['hermelin', .3], ['ovoce', .6]], extra: ['minicr', 'muffiny', 'zel', 'humus'],
      tip: 'Pro vegetariány zapněte volbu „bez masa“ nebo přidejte zeleninovou misku a hummus.' },
    { id: 'skoleni', t: 'Školení a workshop', tag: 'Celodenní akce', em: '🎓', min: 5, max: 100, n: 15,
      d: 'Ranní croissanty, tortily k obědu, salát, ovoce a sladká tečka na odpoledne.',
      lines: [['minicr', .6], ['tortila', .6], ['mozz', 1], ['ovoce', .8], ['muffiny', .8]], extra: ['zel', 'brambor', 'panna', 'bublanina'],
      tip: 'U delších akcí rozložte jídlo do dne: croissanty na úvod, tortily v poledne, muffiny na odpoledne.' },
    { id: 'obed', t: 'Pracovní oběd', tag: 'Teplejší varianta', em: '🍔', min: 5, max: 150, n: 12,
      d: 'Mini burgery a tortily se salátem a dezertem. Sytější oběd bez objednávání menu.',
      lines: [['burger', .6], ['tortila', .4], ['brambor', 1], ['panna', .7]], extra: ['ovoce', 'tiramisu', 'rarasci', 'mozz'],
      tip: 'Chcete sytější oběd? Přidejte kuřecí rarášky, pro vegetariány zapněte „bez masa“.' },
    { id: 'raut', t: 'Networking a raut', tag: 'Akce 10–200 osob', em: '🥂', min: 10, max: 200, n: 30,
      d: 'Párty bedýnky, kanapky, taštičky a mini burgery pro stání a volné setkávání.',
      lines: [['bedynka', .3], ['niva', .25], ['avokprosc', .25], ['tasticky', .25], ['burger', .2], ['panna', 1]], extra: ['sekt', 'bile', 'cervene', 'ovoce'],
      tip: 'Sekt se hodí k úvodnímu přípitku, víno k bedýnkám a sýrovým kanapkám.' },
    { id: 'oslava', t: 'Firemní oslava', tag: 'Akce 15–300 osob', em: '🎉', min: 15, max: 300, n: 40,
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
  function thumb(k, cls) { var c = CAT[k]; return c && c.img ? '<img class="' + cls + '" src="' + esc(c.img) + '" alt="" loading="lazy">' : '<span class="' + cls + ' jf-ph">' + P[k].e + '</span>'; }
  function short(k) { return esc(CAT[k].name.replace(/ - .*$/, '').replace(/\s0,7 l/i, '')); }

  function shell() {
    var cards = SETS.map(function (s) {
      return '<button type="button" class="jf-set" data-set="' + s.id + '" aria-pressed="false"><span class="jf-mos" data-mos="' + s.id + '"></span><small>' + esc(s.tag) + '</small><h3>' + s.em + ' ' + esc(s.t) + '</h3><p>' + esc(s.d) + '</p><span class="jf-sp" data-sp="' + s.id + '"></span><u>Vybrat a upravit</u></button>';
    }).join('');
    host.innerHTML = '<div class="jf">' +
      '<div class="jf-hero"><div class="jf-hw"><span class="jf-kick">Firemní catering Ostrava</span><h1>Občerstvení pro firmu <em>na pár kliknutí</em></h1><p>Porady, školení, pracovní obědy i firemní oslavy. Vyberte typ akce a počet lidí, set se přepočítá a jedním kliknutím je v košíku.</p><a class="jf-cta" href="#jf-sety">Sestavit objednávku</a></div><div class="jf-col" id="jf-col" aria-hidden="true"></div></div>' +
      '<div class="jf-usp"><span>🚚 Doprava zdarma v Ostravě do 15 km nad 2 500 Kč</span><span>🕒 Doručujeme už od druhého dne</span><span>👩‍🍳 Domácí recepty, čerstvě na váš termín</span><span>⭐ 98 % spokojených zákazníků</span></div>' +
      '<h2 class="jf-h" id="jf-sety"><small>Krok 1</small>Kolik vás bude?</h2><div class="jf-ns" id="jf-ns"></div>' +
      '<h2 class="jf-h"><small>Krok 2</small>Vyberte typ akce</h2><div class="jf-sets">' + cards + '</div>' +
      '<h2 class="jf-h"><small>Krok 3</small>Upravte a objednejte</h2><div class="jf-cfg"><div class="jf-ctl" id="jf-ctl"></div><div class="jf-res" id="jf-res"><div class="jf-load">Načítám aktuální nabídku a ceny…</div></div></div>' +
      '<h2 class="jf-h"><small>Přehled</small>Orientační ceny setů podle počtu hostů</h2><div class="jf-tw" id="jf-mx"></div><p class="jf-fine">Ceny jsou součtem položek v aktuální nabídce. Klikněte na cenu a set se nastaví na daný počet hostů.</p>' +
      '<div class="jf-band"><b>Větší akce, pravidelné objednávky nebo speciální přání?</b><span>Sestavíme nabídku na míru. Zavolejte paní manažerce Janě.</span><a href="' + CFG.tel + '">📞 ' + CFG.phone + '</a></div></div>' +
      '<div class="jf-bar" id="jf-bar" hidden><div><small>Celkem</small><b id="jf-bt"></b></div><button type="button" class="jf-btn" data-a="add">Do košíku</button></div>';
  }
  function paintNs() {
    var el = $('#jf-ns'); if (!el) return;
    el.innerHTML = NS.map(function (n) { return '<button type="button" class="jf-n' + (n === S.n ? ' on' : '') + '" data-n="' + n + '">' + n + '</button>'; }).join('') + '<label class="jf-cu">nebo jiný počet <input id="jf-n" class="jf-num" type="number" inputmode="numeric" min="5" max="300" value="' + S.n + '"></label>';
  }
  function paintSets() {
    SETS.forEach(function (s) {
      var L = linesFor(s, Math.max(s.min, Math.min(s.max, S.n)), S.veg, {}, {}, {}), mos = $('[data-mos="' + s.id + '"]'), sp = $('[data-sp="' + s.id + '"]'), ok = S.n >= s.min && S.n <= s.max, b = $('[data-set="' + s.id + '"]');
      if (b) b.classList.toggle('off', !ok);
      if (mos) mos.innerHTML = L.slice(0, 4).map(function (l) { return thumb(l.k, 'jf-mi'); }).join('') || '<span class="jf-big">' + s.em + '</span>';
      if (sp) sp.innerHTML = !L.length ? '<small>Nabídka se načítá</small>' : ok ? '<b>' + kc(sum(L)) + '</b><small>pro ' + S.n + ' hostů · ' + kc(sum(L) / S.n) + ' na osobu</small>' : '<small>Vhodné pro ' + s.min + ' až ' + s.max + ' hostů. Klikněte a nastavíme ' + (S.n < s.min ? s.min : s.max) + '.</small>';
    });
    var col = $('#jf-col'), ks = ['bedynka', 'hermelin', 'panna'].filter(function (k) { return CAT[k]; });
    if (col) col.innerHTML = ks.map(function (k, i) { return '<figure class="jf-pol jf-p' + i + '">' + thumb(k, 'jf-pi') + '<figcaption>' + short(k) + '</figcaption></figure>'; }).join('');
  }
  function paintMx() {
    var el = $('#jf-mx'); if (!el || !Object.keys(CAT).length) return;
    el.innerHTML = '<table class="jf-t"><thead><tr><th>Set</th>' + MX.map(function (n) { return '<th>' + n + ' hostů</th>'; }).join('') + '</tr></thead><tbody>' + SETS.map(function (s) {
      return '<tr><th>' + s.em + ' ' + esc(s.t) + '</th>' + MX.map(function (n) {
        if (n < s.min || n > s.max) return '<td class="x">–</td>'; var p = setPrice(s, n);
        return '<td><button type="button" data-set="' + s.id + '" data-n="' + n + '"><b>' + kc(p) + '</b><small>' + kc(p / n) + ' / os.</small></button></td>';
      }).join('') + '</tr>';
    }).join('') + '</tbody></table>';
  }
  function paintCtl() {
    var s = cur(), c = $('#jf-ctl'); if (!c) return;
    var ex = s.extra.filter(function (k) { return CAT[k]; }).map(function (k) {
      return '<label class="jf-ch"><input type="checkbox" data-ex="' + k + '"' + (S.ex[k] ? ' checked' : '') + '><span>' + P[k].e + ' ' + short(k) + '<small>' + kc(CAT[k].price) + '</small></span></label>';
    }).join('');
    c.innerHTML = '<div class="jf-card"><h3>' + s.em + ' ' + esc(s.t) + '</h3><label class="jf-lb">Počet hostů</label><div class="jf-row"><button type="button" class="jf-st" data-a="n-" aria-label="Méně">−</button><output class="jf-nn" id="jf-nn">' + S.n + '</output><button type="button" class="jf-st" data-a="n+" aria-label="Více">+</button></div>' +
      '<label class="jf-tog"><input type="checkbox" id="jf-veg"' + (S.veg ? ' checked' : '') + '><span>🌱 Bez masa (vegetariánská varianta)</span></label>' +
      (ex ? '<label class="jf-lb">Doplňte o doporučené extra</label><div class="jf-chs">' + ex + '</div>' : '') + '<p class="jf-tip">💡 ' + esc(s.tip) + '</p></div>';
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
    r.innerHTML = '<div class="jf-rh"><h3>Váš set pro ' + S.n + ' hostů</h3><span>' + L.length + ' položek</span></div><ul class="jf-ul">' + L.map(function (l) {
      var c = CAT[l.k], cov = P[l.k].f > 1 ? 'pro cca ' + Math.round(P[l.k].f * l.q) + ' hostů' : '';
      return '<li class="jf-li"><a class="jf-th" href="' + esc(c.href) + '" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true">' + thumb(l.k, 'jf-ti') + '</a><div class="jf-lt"><a href="' + esc(c.href) + '" target="_blank" rel="noopener">' + esc(c.name) + '</a><small>' + kc(c.price) + ' / ks' + (cov ? ' · ' + cov : '') + '</small></div>' +
        '<div class="jf-q"><button type="button" data-a="q-" data-k="' + l.k + '" aria-label="Ubrat">−</button><output>' + l.q + '</output><button type="button" data-a="q+" data-k="' + l.k + '" aria-label="Přidat">+</button></div><b class="jf-lp">' + kc(l.q * c.price) + '</b><button type="button" class="jf-x" data-a="rm" data-k="' + l.k + '" aria-label="Odebrat">×</button></li>';
    }).join('') + '</ul>' +
      '<div class="jf-tot"><span>Celkem</span><b>' + kc(t) + '</b></div><div class="jf-pp">' + (S.n ? kc(t / S.n) + ' na osobu · ' : '') + (t >= CFG.free ? '<em>doprava v Ostravě zdarma</em>' : 'doprava zdarma v Ostravě nad ' + kc(CFG.free)) + '</div>' +
      note.map(function (x) { return '<p class="jf-msg">' + x + '</p>'; }).join('') + S.rep +
      '<button type="button" class="jf-btn jf-main" data-a="add"' + (!L.length || S.busy ? ' disabled' : '') + '>' + (S.busy ? 'Přidávám do košíku…' : '🛒 Přidat set do košíku') + '</button>' +
      '<p class="jf-fine">Termín a čas doručení vyberete v košíku, kde můžete položky ještě upravit. Složení a alergeny najdete u každého produktu. Poradit s výběrem? <a href="' + CFG.tel + '">' + CFG.phone + '</a></p>';
    var bar = $('#jf-bar'); if (bar) { bar.hidden = !L.length; $('#jf-bt').textContent = kc(t); }
    SETS.forEach(function (x) { var b = $('.jf-set[data-set="' + x.id + '"]'); if (b) { b.classList.toggle('on', x.id === S.set); b.setAttribute('aria-pressed', x.id === S.set); } });
  }
  function all() { paintNs(); paintSets(); paintMx(); paintCtl(); paintRes(); }
  function setN(v) { v = Math.max(5, Math.min(300, v | 0)); S.n = v; S.ov = {}; S.rep = ''; var a = $('#jf-n'); document.activeElement === a ? (paintSets(), paintMx(), paintCtl(), paintRes(), $('#jf-ns') && Array.prototype.forEach.call(host.querySelectorAll('.jf-n'), function (b) { b.classList.toggle('on', +b.getAttribute('data-n') === v); })) : all(); }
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

  function css() {
    var s = document.createElement('style'); s.id = 'jf-style';
    s.textContent = '.jf{--p:#4C1536;--p2:#6a1e4b;--g:#DFC15E;--c:#F7EAC4;--m:#6b5a61;--l:#efe4eb;--t:#faf4f7;font-family:inherit;color:var(--p);margin:0 0 40px}.jf *,.jf *::before,.jf *::after{box-sizing:border-box}.jf a{text-decoration:none}' +
      '.jf-hero{position:relative;overflow:hidden;border-radius:22px;background:linear-gradient(135deg,#5d1a42 0%,var(--p) 55%,#2e0b20);color:#fff;padding:54px 44px;display:flex;align-items:center;gap:30px;justify-content:space-between;min-height:360px}' +
      '.jf-hero:before{content:"";position:absolute;inset:0;background-image:linear-gradient(rgba(223,193,94,.09) 1px,transparent 1px),linear-gradient(90deg,rgba(223,193,94,.09) 1px,transparent 1px);background-size:44px 44px}.jf-hero:after{content:"";position:absolute;right:-90px;top:-90px;width:340px;height:340px;border-radius:50%;background:radial-gradient(circle,rgba(223,193,94,.35),transparent 68%)}' +
      '.jf-hw{position:relative;z-index:1;max-width:540px}.jf-kick{display:inline-block;background:var(--g);color:#4a3500;font-size:12px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;padding:8px 14px;border-radius:30px}' +
      '.jf-hw h1{margin:16px 0 12px;padding:0;border:0;color:#fff;font-family:inherit;font-size:clamp(30px,4.6vw,52px);line-height:1.1;font-weight:800;letter-spacing:-.015em;text-transform:none}.jf-hw h1 em{font-style:normal;color:var(--g)}.jf-hw p{margin:0 0 24px;font-size:17px;line-height:1.55;color:#f3e3ec}' +
      '.jf-cta{display:inline-block;background:var(--g);color:var(--p)!important;font-weight:800;font-size:16px;padding:15px 28px;border-radius:40px;box-shadow:0 10px 24px rgba(0,0,0,.3);transition:transform .15s}.jf-cta:hover{transform:translateY(-2px)}' +
      '.jf-col{position:relative;z-index:1;width:300px;height:280px;flex:0 0 300px}.jf-pol{position:absolute;margin:0;width:150px;background:#fff;padding:8px 8px 6px;border-radius:6px;box-shadow:0 12px 28px rgba(0,0,0,.4);color:var(--p)}.jf-pol figcaption{font-size:11px;font-weight:700;text-align:center;margin-top:5px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}' +
      '.jf-p0{left:0;top:40px;transform:rotate(-7deg)}.jf-p1{left:130px;top:0;transform:rotate(5deg);z-index:2}.jf-p2{left:140px;top:150px;transform:rotate(-3deg);z-index:3}.jf-pi{display:block;width:100%;height:120px;object-fit:cover;border-radius:3px}.jf-ph{display:flex;align-items:center;justify-content:center;background:var(--c);font-size:38px}' +
      '.jf-usp{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:8px;margin:14px 0 0;padding:14px 18px;border-radius:14px;background:var(--c);font-size:14px;font-weight:700;text-align:center}' +
      '.jf-h{margin:44px 0 16px;padding:0;border:0;text-transform:none;font-family:inherit;font-size:28px;font-weight:800;line-height:1.15;color:var(--p)}.jf-h small{display:block;font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:#a07d12;margin-bottom:4px}' +
      '.jf-ns{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.jf-n{min-width:58px;height:48px;padding:0 14px;font:inherit;font-size:18px;font-weight:800;color:var(--p);background:#fff;border:2px solid #e3d3dc;border-radius:12px;cursor:pointer;transition:.2s}.jf-n:hover{border-color:var(--p)}.jf-n.on{background:var(--p);color:var(--g);border-color:var(--p)}.jf-cu{margin-left:8px;font-size:14px;font-weight:700;color:var(--m);display:flex;align-items:center;gap:8px}' +
      '.jf .jf-num{width:90px;height:44px;text-align:center;font:inherit;font-size:20px;font-weight:800;color:var(--p);border:1.5px solid #e3d3dc;border-radius:11px;background:#fff;-moz-appearance:textfield}.jf-num::-webkit-outer-spin-button,.jf-num::-webkit-inner-spin-button{-webkit-appearance:none}' +
      '.jf-sets{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:16px}.jf-set{position:relative;display:flex;flex-direction:column;text-align:left;font:inherit;padding:0 0 18px;background:#fff;border:2px solid var(--l);border-radius:20px;overflow:hidden;cursor:pointer;box-shadow:0 6px 18px rgba(76,21,54,.08);transition:transform .2s,box-shadow .2s,border-color .2s}.jf-set:hover{transform:translateY(-4px);box-shadow:0 14px 30px rgba(76,21,54,.18)}.jf-set.on{border-color:var(--p);box-shadow:0 0 0 4px rgba(223,193,94,.5)}.jf-set.off{opacity:.7}' +
      '.jf-mos{display:grid;grid-template-columns:1fr 1fr;height:140px;background:var(--c)}.jf-mi{width:100%;height:70px;object-fit:cover;display:block}.jf-mi.jf-ph{font-size:26px}.jf-big{grid-column:1/3;display:flex;align-items:center;justify-content:center;font-size:52px}' +
      '.jf-set small{padding:0 16px;margin-top:12px;font-size:11px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:#a07d12}.jf-set h3{margin:3px 0 6px;padding:0 16px;border:0;font-family:inherit;font-size:19px;font-weight:800;line-height:1.2;color:var(--p);text-transform:none}.jf-set p{margin:0 0 10px;padding:0 16px;font-size:13px;line-height:1.5;color:var(--m);flex:1}' +
      '.jf-sp{display:block;padding:0 16px}.jf-sp b{display:block;font-size:23px;font-weight:800;color:var(--p)}.jf-sp small{padding:0;margin:0;text-transform:none;letter-spacing:0;font-weight:600;color:var(--m)}.jf-set u{display:block;margin:12px 16px 0;text-decoration:none;text-align:center;background:var(--p);color:#fff;font-weight:800;font-size:14px;padding:11px;border-radius:12px}.jf-set:hover u,.jf-set.on u{background:var(--p2)}' +
      '.jf-cfg{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:22px;align-items:start}.jf-card{padding:22px;border:1px solid var(--l);border-radius:20px;background:#fff;box-shadow:0 6px 18px rgba(76,21,54,.06)}.jf-card h3{margin:0 0 14px;padding:0;border:0;font-family:inherit;font-size:20px;font-weight:800;color:var(--p);text-transform:none}.jf-lb{display:block;margin:16px 0 8px;font-size:12.5px;font-weight:800;color:#a07d12;text-transform:uppercase;letter-spacing:.08em}' +
      '.jf-row{display:flex;align-items:center;gap:12px}.jf-st{width:46px;height:46px;flex:0 0 46px;padding:0;border:1.5px solid #e3d3dc;border-radius:50%;background:#fff;color:var(--p);font-size:22px;cursor:pointer}.jf-st:hover{background:var(--p);color:#fff}.jf-nn{min-width:70px;text-align:center;font-size:32px;font-weight:800;color:var(--p)}' +
      '.jf-tog{position:relative;display:block;margin-top:14px;cursor:pointer}.jf-tog input{position:absolute;opacity:0;inset:0;margin:0;cursor:pointer}.jf-tog span{display:block;padding:12px 14px;border:1.5px solid #e3d3dc;border-radius:12px;font-size:14px;font-weight:700;color:var(--p);transition:.2s}.jf-tog input:checked+span{border-color:var(--p);background:var(--t);box-shadow:0 0 0 3px rgba(223,193,94,.45)}.jf-tog input:focus-visible+span,.jf-ch input:focus-visible+span{outline:3px solid var(--g)}' +
      '.jf-chs{display:grid;gap:8px}.jf-ch{position:relative;display:block;cursor:pointer}.jf-ch input{position:absolute;opacity:0;inset:0;margin:0;cursor:pointer}.jf-ch span{display:flex;justify-content:space-between;gap:10px;align-items:center;padding:11px 14px;border:1.5px solid #e3d3dc;border-radius:12px;font-size:14px;font-weight:700;color:var(--p);transition:.2s}.jf-ch small{font-weight:600;color:var(--m);white-space:nowrap}.jf-ch input:checked+span{border-color:var(--p);background:var(--t);box-shadow:0 0 0 3px rgba(223,193,94,.45)}' +
      '.jf-tip{margin:16px 0 0;padding:12px 14px;border-radius:12px;background:var(--c);font-size:13px;line-height:1.5;color:#5b4410}' +
      '.jf-res{position:sticky;top:96px;padding:22px;border:1px solid var(--l);border-radius:20px;background:linear-gradient(135deg,#fff,#fdf6fa);box-shadow:0 14px 34px rgba(76,21,54,.12)}.jf-rh{display:flex;justify-content:space-between;align-items:baseline;gap:10px}.jf-rh h3{margin:0;padding:0;border:0;font-family:inherit;font-size:22px;font-weight:800;color:var(--p);text-transform:none}.jf-rh span{font-size:13px;color:var(--m);white-space:nowrap}' +
      '.jf-ul{list-style:none;margin:10px 0 0;padding:0}.jf-li{display:grid;grid-template-columns:60px minmax(0,1fr) auto auto 26px;align-items:center;gap:10px;padding:10px 0;border-bottom:1px solid #f3e9ef}.jf-th{display:block;width:60px;height:60px;border-radius:12px;overflow:hidden;background:var(--c)}.jf-ti{width:100%;height:100%;object-fit:cover;display:flex}.jf-lt a{display:block;font-size:14px;font-weight:800;line-height:1.3;color:var(--p)!important}.jf-lt small{display:block;margin-top:2px;font-size:12px;color:var(--m)}' +
      '.jf-q{display:flex;align-items:center;border:1.5px solid #e3d3dc;border-radius:30px;background:#fff}.jf-q button{width:30px;height:30px;padding:0;border:0;border-radius:50%;background:none;font-size:17px;color:var(--p);cursor:pointer}.jf-q button:hover{background:var(--c)}.jf-q output{min-width:26px;text-align:center;font-size:14px;font-weight:800}.jf-lp{min-width:72px;text-align:right;font-size:14px;white-space:nowrap}.jf-x{width:26px;height:26px;padding:0;border:0;border-radius:50%;background:none;font-size:20px;color:#a8929e;cursor:pointer}.jf-x:hover{background:var(--t);color:var(--p)}' +
      '.jf-tot{display:flex;justify-content:space-between;align-items:baseline;margin-top:16px;font-weight:800}.jf-tot b{font-size:30px}.jf-pp{margin-top:2px;font-size:13px;color:var(--m)}.jf-pp em{font-style:normal;font-weight:800;color:#a07d12}' +
      '.jf-msg{margin:12px 0 0;padding:10px 13px;border-radius:12px;background:var(--t);border:1px solid #efe2ea;font-size:13px;line-height:1.5;color:var(--m)}.jf-warn{background:#fff6e0;border-color:#ecd9a0;color:#6b4e08}.jf-warn ul{margin:6px 0 8px;padding-left:18px}.jf-warn a{color:var(--p);font-weight:700;text-decoration:underline}.jf-ok{background:#eef7ee;border-color:#cfe5cf;color:#2d5a2d;font-weight:700}' +
      '.jf-btn{display:inline-flex;align-items:center;justify-content:center;padding:13px 22px;font:inherit;font-size:16px;font-weight:800;color:#fff;background:var(--p);border:0;border-radius:12px;cursor:pointer;transition:background .2s}.jf-btn:hover:not(:disabled){background:var(--p2)}.jf-btn:disabled{opacity:.6;cursor:default}.jf-main{width:100%;margin-top:16px;padding:16px;font-size:17px;box-shadow:0 10px 22px rgba(76,21,54,.25)}.jf-fine{margin:12px 0 0;font-size:12px;line-height:1.5;color:var(--m)}.jf-fine a{color:var(--p);font-weight:700}' +
      '.jf-load,.jf-empty{padding:36px 8px;text-align:center;font-size:14.5px;font-weight:700;color:var(--m)}.jf-empty a{color:var(--p)}' +
      '.jf-tw{overflow-x:auto;border:1px solid var(--l);border-radius:16px;background:#fff}.jf-t{width:100%;min-width:640px;border-collapse:collapse;font-size:14px}.jf-t th,.jf-t td{padding:10px 12px;border-bottom:1px solid #f3e9ef;text-align:center}.jf-t thead th{background:var(--p);color:var(--g);font-size:13px;white-space:nowrap}.jf-t tbody th{text-align:left;color:var(--p);font-weight:800;min-width:210px}.jf-t td.x{color:#bbb}.jf-t td button{display:block;width:100%;padding:6px;font:inherit;background:none;border:0;border-radius:10px;color:var(--p);cursor:pointer}.jf-t td button:hover{background:var(--c)}.jf-t td b{display:block}.jf-t td small{color:var(--m);font-size:11.5px}' +
      '.jf-band{margin-top:44px;padding:26px 30px;border-radius:20px;background:linear-gradient(120deg,var(--p),#7a2556);color:#fff;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px}.jf-band b{font-size:20px}.jf-band span{flex:1;min-width:220px;color:#f3e3ec;font-size:14.5px}.jf-band a{background:var(--g);color:var(--p)!important;font-weight:800;padding:13px 24px;border-radius:40px}' +
      '.jf-bar{display:none}.jf :focus-visible{outline:3px solid var(--g);outline-offset:2px}' +
      '@media(max-width:991px){.jf-cfg{grid-template-columns:1fr}.jf-res{position:static}.jf-col{display:none}.jf-hero{padding:40px 24px;min-height:0}}' +
      '@media(max-width:767px){.jf-h{font-size:24px}.jf-li{grid-template-columns:52px minmax(0,1fr) auto;grid-template-areas:"th lt x" "th q lp";row-gap:6px}.jf-th{grid-area:th;width:52px;height:52px}.jf-lt{grid-area:lt}.jf-q{grid-area:q;justify-self:start}.jf-lp{grid-area:lp}.jf-x{grid-area:x;align-self:start}.jf-cu{margin:6px 0 0;width:100%}' +
      '.jf-bar{position:fixed;left:0;right:0;bottom:0;z-index:900;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 16px calc(10px + env(safe-area-inset-bottom,0px));background:#fff;border-top:1px solid var(--l);box-shadow:0 -10px 28px rgba(76,21,54,.16);transition:transform .25s}.jf-bar[hidden]{display:none}.jf-bar.hid{transform:translateY(110%)}.jf-bar small{display:block;font-size:12px;color:var(--m)}.jf-bar b{font-size:20px;color:var(--p)}}' +
      '@media(prefers-reduced-motion:reduce){.jf-set,.jf-cta,.jf-bar,.jf-n{transition:none}}';
    document.head.appendChild(s);
  }

  function init() {
    window.__jojoFirmyDbg = { S: S, P: P, SETS: SETS, CAT: CAT, linesFor: linesFor, sum: sum };
    css(); shell(); bind(); paintNs(); paintCtl();
    loadAll().then(all).catch(function (e) { console.warn('[firmy]', e); paintRes(); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
