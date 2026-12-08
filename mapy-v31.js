(function () {
    'use strict';
    if (window.__jojoMapyV27) return;
    window.__jojoMapyV27 = true;

    var MAPY_API_KEY = 'F5w5TlZz8C5HDhk2SSRklbiv242GQ4jH-sBiPOxuEBY';
    var DEPOT_LAT = 49.80028;
    var DEPOT_LON = 18.23062;

    var ZONES = [
        { maxKm: 15,  label: 'Jojo rozvoz – do 15 km',  price: 150 },
        { maxKm: 20,  label: 'Jojo rozvoz – do 20 km',  price: 220 },
        { maxKm: 25,  label: 'Jojo rozvoz – do 25 km',  price: 280 },
        { maxKm: 30,  label: 'Jojo rozvoz – do 30 km',  price: 350 },
        { maxKm: 40,  label: 'Jojo rozvoz – do 40 km',  price: 400 },
        { maxKm: 50,  label: 'Jojo rozvoz – do 50 km',  price: 450 },
        { maxKm: 60,  label: 'Jojo rozvoz – do 60 km',  price: 550 },
        { maxKm: 70,  label: 'Jojo rozvoz – do 70 km',  price: 650 },
        { maxKm: 80,  label: 'Jojo rozvoz – do 80 km',  price: 760 },
        { maxKm: 90,  label: 'Jojo rozvoz – do 90 km',  price: 880 },
        { maxKm: 100, label: 'Jojo rozvoz – do 100 km', price: 1000 },
    ];

    var SESSION_KEY = 'jojo_delivery';
    var CHECKOUT_KEY = 'jojo_checkout_delivery_v26';
    var pickupChosen = false;
    // V31: opt-in in this tab only; otherwise preserve V30 behaviour.
    var testV31 = false;
    try { testV31 = sessionStorage.getItem('jojoMapyV31') === '1'; } catch (e) {}
    var choiceVersion = 0;
    var verifiedChoiceVersion = 0;
    var PRIMARY    = '#4C1536';
    var FREE_DELIVERY_THRESHOLD = 2500; // Kč — doprava zdarma v zóně do 15 km
    var FREE_DELIVERY_MAX_KM    = 15;

    // ─── Krok-1: možnost „Jojo kurýr" ─────────────────────────────────────────
    // Vše je v jedné sekci „Zvolte způsob dopravy": adresní pole (pod nadpisem)
    // + náš vždy viditelný box „Jojo kurýr" (nad seznamem dopravy). Shoptet
    // vyrenderuje skutečnou možnost #shipping-29 až po zadání adresy.

    function scrollToKrok1Widget() {
        var w = document.getElementById('jojo-krok1-widget');
        if (!w) return;
        var input = w.querySelector('input[type="text"]');
        if (input) input.focus();
    }

    // Vloží náš informační box těsně NAD seznam dopravy (jen jednou)
    function injectKuryrNotice(beforeEl) {
        if (document.getElementById('jojo-kuryr-notice')) return;
        var n = document.createElement('div');
        n.id = 'jojo-kuryr-notice';
        n.style.cssText = 'border-radius:10px;padding:14px 16px;margin:0 0 12px;cursor:pointer;transition:background .15s,border-color .15s;';
        n.addEventListener('click', scrollToKrok1Widget);
        beforeEl.insertAdjacentElement('beforebegin', n);
    }

    // Zobrazí náš box a skryje případnou skutečnou (teď neplatnou) možnost kurýra.
    // Idempotentní — bezpečné z MutationObserveru (nezacyklí se).
    function showKuryrNotice(state) {
        var n = document.getElementById('jojo-kuryr-notice');
        if (!n) return;

        // Skrýt skutečnou možnost kurýra, pokud ji Shoptet vyrenderoval z dřívějška
        var real = document.getElementById('shipping-29');
        if (real && real.style.display !== 'none') real.style.display = 'none';
        var kuryrRadio = document.getElementById('shippingId-29');
        if (kuryrRadio && kuryrRadio.checked) {
            var pickup = document.getElementById('shippingId-4');
            if (pickup) { pickup.checked = true; pickup.dispatchEvent(new Event('change', { bubbles: true })); }
        }

        if (n.dataset.state === state && n.style.display === 'block') return; // už nastaveno
        n.dataset.state = state;
        n.style.display = 'block';

        if (state === 'outofrange') {
            n.style.border = '2px dashed #e0a3a3';
            n.style.background = '#fff5f5';
            n.innerHTML = [
                '<div style="display:flex;align-items:flex-start;gap:12px;">',
                '  <span style="font-size:24px;line-height:1;">❌</span>',
                '  <div style="flex:1;">',
                '    <div style="font-weight:700;color:#c62828;font-size:14px;">Jojo kurýr — mimo dosah</div>',
                '    <div style="font-size:13px;color:#666;margin-top:2px;">Adresa je dál než 100 km, kam běžně nedoručujeme. Domluva je ale možná individuálně telefonicky na <a href="tel:+420776003155" style="color:' + PRIMARY + ';font-weight:600;white-space:nowrap;">+420 776 003 155</a>. Jinak zvolte osobní odběr nebo zadejte jinou adresu výše.</div>',
                '  </div>',
                '</div>',
            ].join('');
        } else {
            n.style.border = '2px dashed #c9a0bb';
            n.style.background = '#faf5f8';
            n.innerHTML = [
                '<div style="display:flex;align-items:center;gap:12px;">',
                '  <span style="font-size:26px;line-height:1;">🚗</span>',
                '  <div style="flex:1;">',
                '    <div style="font-weight:700;color:' + PRIMARY + ';font-size:14px;">Jojo kurýr — doručení až k vám domů</div>',
                '    <div style="font-size:13px;color:#666;margin-top:2px;">Zadejte adresu a zjistěte cenu doručení.</div>',
                '  </div>',
                '  <span style="flex-shrink:0;font-size:13px;color:#fff;background:' + PRIMARY + ';padding:7px 14px;border-radius:20px;white-space:nowrap;font-weight:600;">Zadat adresu</span>',
                '</div>',
            ].join('');
        }
    }

    // Adresa je platná → schovat náš box a vybrat skutečnou možnost kurýra.
    // Idempotentní.
    function activateKuryr() {
        var n = document.getElementById('jojo-kuryr-notice');
        if (n && n.style.display !== 'none') { n.style.display = 'none'; n.dataset.state = ''; }

        var radio = document.getElementById('shippingId-29');
        if (!radio) {
            // Shoptet teprve renderuje (AJAX po přepnutí regionu) — počkat
            var obs = new MutationObserver(function (m, o) {
                if (document.getElementById('shippingId-29')) { o.disconnect(); activateKuryr(); }
            });
            obs.observe(document.body, { childList: true, subtree: true });
            setTimeout(function () { obs.disconnect(); }, 6000);
            return;
        }
        var w = document.getElementById('shipping-29');
        if (w && (w.style.display === 'none' || w.style.opacity)) {
            w.style.display = 'block'; w.style.opacity = ''; w.style.pointerEvents = '';
        }
        if (!radio.checked && !pickupChosen) { radio.checked = true; radio.dispatchEvent(new Event('change', { bubbles: true })); }
    }

    // ─── Widget ───────────────────────────────────────────────────────────────

    var _widgetCounter = 0;

    function createWidget(container, opts) {
        opts = opts || {};
        var uid = 'jojo-w' + (++_widgetCounter);

        var btnLabel = opts.isHomepage ? 'Zjistit' : 'Ověřit adresu';
        container.innerHTML = [
            '<div style="font-family:inherit;position:relative;">',
            '  <div style="position:relative;">',
            '    <span style="position:absolute;left:13px;top:50%;transform:translateY(-50%);font-size:15px;pointer-events:none;line-height:1;">📍</span>',
            '    <input type="text" id="' + uid + '-input"',
            '      placeholder="Ulice a číslo, např. Opavská 5, Ostrava"',
            '      autocomplete="off"',
            '      style="width:100%;box-sizing:border-box;padding:11px 90px 11px 38px;border:1.5px solid #e0e0e0;border-radius:8px;font-size:14px;outline:none;transition:border-color .2s;background:#fafafa;" />',
            '    <button type="button" id="' + uid + '-btn"',
            '      style="position:absolute;right:4px;top:4px;bottom:4px;padding:0 16px;background:' + PRIMARY + ';color:#fff;border:none;border-radius:6px;cursor:pointer;font-size:13px;font-weight:700;white-space:nowrap;letter-spacing:.01em;">',
            '      ' + btnLabel,
            '    </button>',
            '  </div>',
            '  <ul id="' + uid + '-sugg" style="list-style:none;padding:0;margin:0;border:1px solid #e8e8e8;display:none;position:absolute;background:#fff;z-index:9999;width:100%;max-height:240px;overflow-y:auto;box-shadow:0 8px 24px rgba(0,0,0,.10);border-radius:8px;margin-top:4px;"></ul>',
            '  <div id="' + uid + '-result" style="display:none;margin-top:10px;"></div>',
            '</div>',
        ].join('');

        var input       = document.getElementById(uid + '-input');
        var suggestions = document.getElementById(uid + '-sugg');
        var result      = document.getElementById(uid + '-result');
        var calcBtn     = document.getElementById(uid + '-btn');
        var selectedCoords    = null;
        var currentComponents = null;
        var suggestTimer      = null;

        // Předvyplnit z sessionStorage
        var saved = loadSession();
        if (saved && saved.address) {
            input.value = saved.address;
            if (saved.km !== undefined) {
                if (saved.zone) {
                    showOk(saved.km, saved.zone);
                    if (opts.switchRegion) switchRegion(saved.zone.label);
                    if (opts.onDelivery) opts.onDelivery(true, "restore");
                } else {
                    showOutOfRange(saved.km, opts);
                    if (opts.onDelivery) opts.onDelivery(false);
                }
            }
        }

        input.addEventListener('focus', function () { this.style.borderColor = PRIMARY; });
        input.addEventListener('blur', function () {
            this.style.borderColor = '#ddd';
            setTimeout(hideSuggestions, 200);
        });

        input.addEventListener('input', function () {
            selectedCoords    = null;
            currentComponents = null;
            if (opts.switchRegion) {
                try { sessionStorage.removeItem(SESSION_KEY); } catch (e) {}
                result.style.display = 'none';
                if (opts.onDelivery) opts.onDelivery(false);
            }
            clearTimeout(suggestTimer);
            var q = this.value.trim();
            if (q.length < 3) { hideSuggestions(); return; }
            suggestTimer = setTimeout(function () { fetchSuggestions(q); }, 350);
        });

        input.addEventListener('keydown', function (e) {
            if (e.key === 'Enter') { e.preventDefault(); calcBtn.click(); }
        });

        calcBtn.addEventListener('click', function () {
            if (testV31 && opts.switchRegion) verifiedChoiceVersion = choiceVersion;
            if (selectedCoords) { calculateRoute(selectedCoords); return; }
            var q = input.value.trim();
            if (!q) { showWarn('Zadejte prosím adresu doručení.'); return; }
            showLoading('Hledám adresu…');
            fetch('https://api.mapy.cz/v1/geocode?query=' + encodeURIComponent(q) + '&lang=cs&limit=1&apikey=' + MAPY_API_KEY)
                .then(function (r) { return r.json(); })
                .then(function (data) {
                    var item = data.items && data.items[0];
                    if (!item) { showWarn('Adresu se nepodařilo najít. Zkuste zadat přesněji, např. „Opavská 5, Ostrava".'); return; }
                    selectedCoords    = { lat: item.position.lat, lon: item.position.lon };
                    currentComponents = parseAddressComponents(item);
                    calculateRoute(selectedCoords);
                })
                .catch(function () { showError('Chyba připojení. Zkuste to znovu.'); });
        });

        function fetchSuggestions(q) {
            fetch('https://api.mapy.cz/v1/suggest?query=' + encodeURIComponent(q) + '&lang=cs&limit=6&type=regional.address&apikey=' + MAPY_API_KEY)
                .then(function (r) { return r.json(); })
                .then(function (data) {
                    var items = data.items || [];
                    suggestions.innerHTML = '';
                    if (!items.length) { hideSuggestions(); return; }
                    items.forEach(function (item) {
                        var text = item.name || '';
                        if (item.location) text += ', ' + item.location;
                        var li = document.createElement('li');
                        li.style.cssText = 'padding:11px 16px;cursor:pointer;border-bottom:1px solid #f0f0f0;font-size:14px;display:flex;align-items:center;gap:10px;';
                        li.innerHTML = '<span style="color:#999;font-size:18px;">📍</span><span>' + escHtml(text) + '</span>';
                        li.addEventListener('mouseenter', function () { this.style.background = '#f8f8f8'; });
                        li.addEventListener('mouseleave', function () { this.style.background = ''; });
                        li.addEventListener('mousedown', function (e) {
                            if (testV31 && opts.switchRegion) verifiedChoiceVersion = choiceVersion;
                            e.preventDefault();
                            input.value = text;
                            hideSuggestions();
                            if (!item.position) return;
                            selectedCoords = { lat: item.position.lat, lon: item.position.lon };
                            // Suggest API nevrací PSČ — dohledáme přes geocode
                            fetch('https://api.mapy.cz/v1/geocode?query=' + encodeURIComponent(text) + '&lang=cs&limit=1&apikey=' + MAPY_API_KEY)
                                .then(function (r) { return r.json(); })
                                .then(function (gd) {
                                    var gi = gd.items && gd.items[0];
                                    currentComponents = gi ? parseAddressComponents(gi) : parseAddressComponents(item);
                                })
                                .catch(function () { currentComponents = parseAddressComponents(item); })
                                .then(function () { calculateRoute(selectedCoords); });
                        });
                        suggestions.appendChild(li);
                    });
                    suggestions.style.display = 'block';
                })
                .catch(function () { hideSuggestions(); });
        }

        function hideSuggestions() { suggestions.style.display = 'none'; }

        document.addEventListener('click', function (e) {
            if (!container.contains(e.target)) hideSuggestions();
        });

        function calculateRoute(coords) {
            showLoading('Zjišťuji cenu dopravy…');
            var url = [
                'https://api.mapy.cz/v1/routing/route',
                '?start=' + DEPOT_LON + ',' + DEPOT_LAT,
                '&end=' + coords.lon + ',' + coords.lat,
                '&routeType=car_fast&lang=cs',
                '&apikey=' + MAPY_API_KEY,
            ].join('');
            fetch(url)
                .then(function (r) { return r.json(); })
                .then(function (data) {
                    if (!data.length) { showError('Trasu se nepodařilo vypočítat. Zkuste adresu zadat přesněji.'); return; }
                    var km   = Math.round(data.length / 1000);
                    var zone = getZone(km);
                    saveSession({
                        address:    input.value,
                        km:         km,
                        zone:       zone || null,
                        components: currentComponents || null,
                    });
                    if (!zone) {
                        showOutOfRange(km, opts);
                        if (opts.onDelivery) opts.onDelivery(false);
                    } else {
                        showOk(km, zone);
                        if (opts.switchRegion) switchRegion(zone.label);
                        if (opts.onDelivery) opts.onDelivery(true, "verified");
                    }
                })
                .catch(function () { showError('Chyba při výpočtu trasy. Zkuste to znovu.'); });
        }

        function showOk(km, zone) {
            var cartTotal = getCartTotal();
            var isFree15  = km <= FREE_DELIVERY_MAX_KM && cartTotal >= FREE_DELIVERY_THRESHOLD;
            var showProgress = opts.switchRegion && km <= FREE_DELIVERY_MAX_KM && cartTotal > 0 && cartTotal < FREE_DELIVERY_THRESHOLD;

            var priceHtml;
            if (opts.isHomepage) {
                // Na homepage/topbaru nezobrazujeme cenu — jen hint pro 15km zónu
                priceHtml = km <= FREE_DELIVERY_MAX_KM
                    ? '<span style="color:#4C1536;font-weight:600;">Při objednávce od 2 500 Kč doprava zdarma!</span>'
                    : '';
            } else if (isFree15) {
                priceHtml = '<strong style="color:#4C1536;">Doprava zdarma</strong>';
            } else {
                priceHtml = 'Cena doručení: <strong>' + zone.price + ' Kč</strong>';
            }

            var progressHtml = '';
            if (showProgress) {
                var missing  = FREE_DELIVERY_THRESHOLD - cartTotal;
                var pct      = Math.min(100, Math.round(cartTotal / FREE_DELIVERY_THRESHOLD * 100));
                progressHtml = [
                    '<div style="margin-top:10px;background:#f3eaf0;border-radius:8px;padding:10px 14px;">',
                    '  <div style="font-size:13px;color:#4C1536;margin-bottom:7px;">',
                    '    Nakupte ještě za <strong>' + missing + ' Kč</strong> a dopravu máte zdarma.',
                    '  </div>',
                    '  <div style="background:#e5d7e0;border-radius:4px;height:8px;overflow:hidden;">',
                    '    <div style="background:#4C1536;height:8px;border-radius:4px;width:' + pct + '%;"></div>',
                    '  </div>',
                    '  <div style="font-size:11px;color:#555;margin-top:5px;text-align:right;">' + cartTotal + ' Kč / ' + FREE_DELIVERY_THRESHOLD.toLocaleString('cs-CZ') + ' Kč</div>',
                    '</div>',
                ].join('');
            }

            if (opts.switchRegion) {
                result.style.display = 'block';
                result.innerHTML = '<div style="font-size:13px;color:#4C1536;font-weight:600;">✓ Na tuto adresu doručujeme</div>' + progressHtml;
                return;
            }
            result.style.display = 'block';
            result.innerHTML = [
                '<div style="background:#faf7f9;border:1px solid #e5d7e0;border-radius:10px;padding:14px 18px;display:flex;align-items:center;gap:14px;">',
                '  <span style="font-size:22px;line-height:1;color:#4C1536;background:#efe4eb;border-radius:50%;width:36px;height:36px;display:flex;align-items:center;justify-content:center;flex-shrink:0;">✓</span>',
                '  <div style="flex:1;">',
                '    <div style="font-size:15px;font-weight:700;color:#4C1536;">Na tuto adresu doručujeme</div>',
                '    <div style="font-size:14px;color:#333;margin-top:3px;">' + priceHtml + '</div>',
                progressHtml,
                '  </div>',
                '</div>',
            ].join('');
        }

        function showOutOfRange(km, o) {
            var pickupBtnId = uid + '-pickup';
            var btn = (o && o.switchRegion)
                ? '<button type="button" id="' + pickupBtnId + '" style="margin-top:10px;padding:9px 18px;background:' + PRIMARY + ';color:#fff;border:none;border-radius:6px;cursor:pointer;font-size:14px;font-weight:600;">Zvolit osobní odběr v Jojo Parku</button>'
                : '';
            result.style.display = 'block';
            result.innerHTML = [
                '<div style="background:#fff5f5;border:1.5px solid #e53935;border-radius:10px;padding:14px 18px;display:flex;align-items:flex-start;gap:14px;">',
                '  <span style="font-size:28px;line-height:1;">❌</span>',
                '  <div>',
                '    <div style="font-size:15px;font-weight:700;color:#c62828;">Bohužel nedoručujeme</div>',
                '    <div style="font-size:14px;color:#555;margin-top:3px;">Adresa je <strong>' + km + ' km</strong> od naší kuchyně. Doručujeme max. 100 km.</div>',
                btn,
                '  </div>',
                '</div>',
            ].join('');
            var pickupBtn = document.getElementById(pickupBtnId);
            if (pickupBtn) {
                pickupBtn.addEventListener('click', function () {
                    selectPersonalPickup();
                    this.textContent = '✓ Osobní odběr zvolen';
                    this.style.background = '#4C1536';
                    this.disabled = true;
                });
            }
        }

        function showLoading(msg) {
            result.style.display = 'block';
            result.innerHTML = '<div style="padding:12px 16px;color:#555;font-size:14px;">⏳ ' + msg + '</div>';
        }

        function showWarn(msg) {
            result.style.display = 'block';
            result.innerHTML = '<div style="background:#fff8e1;border:1.5px solid #ffc107;border-radius:8px;padding:12px 16px;font-size:14px;color:#856404;">⚠️ ' + msg + '</div>';
        }

        function showError(msg) {
            result.style.display = 'block';
            result.innerHTML = '<div style="background:#fff5f5;border:1.5px solid #e53935;border-radius:8px;padding:12px 16px;font-size:14px;color:#c62828;">❌ ' + msg + '</div>';
        }
    }

    // ─── Helpers ──────────────────────────────────────────────────────────────

    function parseAddressComponents(item) {
        var rs = item.regionalStructure || [];
        function find(type) {
            for (var i = 0; i < rs.length; i++) {
                if (rs[i].type === type) return rs[i].name || '';
            }
            return '';
        }
        return {
            street:      find('regional.street'),
            houseNumber: find('regional.address'),
            city:        find('regional.municipality'),
            zip:         item.zip || find('regional.zip'), // PSČ je přímo na item.zip
        };
    }

    function getZone(km) {
        for (var i = 0; i < ZONES.length; i++) {
            if (km <= ZONES[i].maxKm) return ZONES[i];
        }
        return null;
    }

    function switchRegion(label) {
        var select = document.getElementById('deliveryRegionId');
        if (!select) return;
        for (var i = 0; i < select.options.length; i++) {
            if (select.options[i].text.trim() === label) {
                select.value = select.options[i].value;
                select.dispatchEvent(new Event('change', { bubbles: true }));
                return;
            }
        }
    }

    function selectPersonalPickup() {
        var radio = document.querySelector('input[name="shippingId"][data-code="personal-collection"]');
        if (radio) {
            radio.checked = true;
            radio.dispatchEvent(new Event('change', { bubbles: true }));
            radio.dispatchEvent(new Event('click', { bubbles: true }));
        }
    }

    function hideRegionDropdown() {
        var el = document.getElementById('deliveryRegionId');
        if (el) {
            var wrapper = el.closest('.col-sm-6');
            if (wrapper) wrapper.style.display = 'none';
        }
    }

    function fillField(selector, value) {
        if (!value) return;
        var el = document.querySelector(selector);
        if (!el) return;
        el.value = value;
        el.dispatchEvent(new Event('input',  { bubbles: true }));
        el.dispatchEvent(new Event('change', { bubbles: true }));
    }

    // Najde hodnotu option v selectu podle textu a nastaví select + hidden input
    function setSelectByLabel(selectId, hiddenId, label) {
        var sel = document.getElementById(selectId);
        if (!sel || !label) return;
        for (var i = 0; i < sel.options.length; i++) {
            if (sel.options[i].text.trim() === label) {
                var val = sel.options[i].value;
                sel.value = val;
                if (hiddenId) {
                    var hidden = document.getElementById(hiddenId);
                    if (hidden) hidden.value = val;
                }
                return val;
            }
        }
        return null;
    }

    function saveSession(data) {
        try { sessionStorage.setItem(SESSION_KEY, JSON.stringify(data)); } catch (e) {}
    }

    function loadSession() {
        try { return JSON.parse(sessionStorage.getItem(SESSION_KEY)); } catch (e) { return null; }
    }

    function getCartTotal() {
        var el = document.querySelector('[data-testid="recapItemTotalPrice"]');
        if (!el) return 0;
        var text = el.textContent.replace(/\s/g, '').replace(/[^\d]/g, '');
        return parseInt(text, 10) || 0;
    }

    function escHtml(str) {
        return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
    }

    // ─── Krok 2 – Informace o vás ─────────────────────────────────────────────

    function rememberCheckoutDelivery() {
        var radio = document.querySelector('input[name="shippingId"]:checked');
        if (!radio) return;
        var sess = loadSession();
        try {
            sessionStorage.setItem(CHECKOUT_KEY, JSON.stringify({
                courier: radio.id === 'shippingId-29',
                delivery: radio.id === 'shippingId-29' ? sess : null
            }));
        } catch (e) {}
    }

    function initKrok2() {
        if (!document.body.classList.contains('in-krok-2')) return;
        var checkout;
        try { checkout = JSON.parse(sessionStorage.getItem(CHECKOUT_KEY)); } catch (e) {}
        var sess = checkout && checkout.delivery;
        // Osobní odběr: ponechat standardní formulář Shoptetu.
        if (checkout && !checkout.courier) return;
        var anchor = document.querySelector('.co-billing-address') || document.getElementById('billStreet');
        var banner = document.createElement('div');
        banner.style.cssText = 'background:#faf7f9;border:1px solid #e5d7e0;border-radius:10px;padding:14px 18px;margin-bottom:20px;';
        var status = document.createElement('div');
        banner.appendChild(status);
        var link = document.createElement('a');
        link.href = '/objednavka/krok-1/';
        link.textContent = 'Změnit adresu';
        link.style.cssText = 'display:inline-block;margin-top:4px;color:#4C1536;text-decoration:underline;font-weight:600;';
        banner.appendChild(link);
        if (anchor) anchor.insertAdjacentElement('beforebegin', banner);
        else document.body.prepend(banner);
        var comp = sess && sess.components;
        var fields = { deliveryStreet: 'street', deliveryHouseNumber: 'houseNumber', deliveryCity: 'city', deliveryZip: 'zip' };
        var ready = false;
        var syncing = false;
        var billingInitialized = false;
        function syncDelivery() {
            if (!sess || !sess.zone || !comp || !comp.city || !comp.zip || !comp.houseNumber) return false;
            var cb = document.getElementById('another-shipping');
            if (!cb || cb.disabled) return false;
            if (!cb.checked) {
                cb.click();
                if (!cb.checked) {
                    cb.checked = true;
                    cb.dispatchEvent(new Event('input', { bubbles: true }));
                    cb.dispatchEvent(new Event('change', { bubbles: true }));
                }
            }
            if (!cb.checked) return false;
            var ok = true;
            Object.keys(fields).forEach(function (id) {
                var el = document.getElementById(id);
                var value = comp[fields[id]] || '';
                if (!el || el.disabled || !el.name) { ok = false; return; }
                if (el.value !== value) {
                    el.value = value;
                    el.dispatchEvent(new Event('input', { bubbles: true }));
                    el.dispatchEvent(new Event('change', { bubbles: true }));
                }
                el.readOnly = true;
                if (el.value !== value) ok = false;
            });
            if (ok && !billingInitialized) {
                billingInitialized = true;
                Object.keys(fields).forEach(function (id) {
                    var bill = document.getElementById(id.replace('delivery', 'bill'));
                    if (bill && !bill.value && !bill.dataset.jojoPrefilled) {
                        bill.dataset.jojoPrefilled = '1';
                        fillField('#' + bill.id, comp[fields[id]]);
                    }
                });
            }
            // Region doručení ponechat Shoptetu z kroku 1; neměnit fakturační region.
            cb.setAttribute('aria-disabled', 'true');
            if (ok) {
                // Skrýt pouze ovládání checkboxu, nikoli doručovací formulář.
                cb.style.display = 'none';
                document.querySelectorAll('label[for="another-shipping"]').forEach(function (label) {
                    if (!label.querySelector('#deliveryStreet')) label.style.display = 'none';
                });
                var name = document.getElementById('deliveryFullName');
                var billName = document.getElementById('billFullName');
                if (name && billName && !name.disabled && (!name.value || name.value === name.dataset.jojoAutoName)) {
                    if (name.value !== billName.value) {
                        name.value = billName.value;
                        name.dataset.jojoAutoName = name.value;
                        name.dispatchEvent(new Event('input', { bubbles: true }));
                        name.dispatchEvent(new Event('change', { bubbles: true }));
                    }
                }
            }
            return ok;
        }
        function refresh() {
            if (syncing) return;
            syncing = true;
            try { ready = syncDelivery(); } finally { syncing = false; }
            var displayKey = ready ? 'ready:' + sess.address : 'error';
            if (status.dataset.jojoDisplay === displayKey) return;
            status.dataset.jojoDisplay = displayKey;
            status.textContent = '';
            status.style.cssText = 'margin-bottom:12px;';
            if (ready) {
                var heading = document.createElement('div');
                heading.style.cssText = 'font-size:13px;font-weight:700;color:#4C1536;margin-bottom:6px;';
                heading.textContent = '✓ Místo doručení';
                var address = document.createElement('div');
                address.style.cssText = 'font-size:17px;font-weight:700;color:#333;line-height:1.5;overflow-wrap:anywhere;';
                address.textContent = [comp.street, comp.houseNumber].filter(Boolean).join(' ');
                var city = document.createElement('div');
                city.style.cssText = 'font-size:14px;color:#555;';
                city.textContent = [comp.zip, comp.city].filter(Boolean).join(' ');
                var note = document.createElement('div');
                note.style.cssText = 'font-size:13px;color:#666;margin-top:12px;';
                note.textContent = 'Sem vám přivezeme vaši objednávku.';
                status.appendChild(heading); status.appendChild(address); status.appendChild(city); status.appendChild(note);
                banner.style.background = '#faf7f9'; banner.style.borderColor = '#e5d7e0';
            } else {
                status.textContent = 'Doručovací adresu nelze potvrdit. Vraťte se prosím k dopravě a zadejte úplnou adresu.';
                status.style.color = '#c62828'; status.style.fontWeight = '700';
                banner.style.background = '#fff5f5'; banner.style.borderColor = '#e0a3a3';
            }
        }
        document.addEventListener('click', function (e) {
            var cb = document.getElementById('another-shipping');
            if (!syncing && ready && cb && (e.target === cb || (e.target.closest && e.target.closest('label[for="another-shipping"]')))) e.preventDefault();
        }, true);
        document.addEventListener('change', function (e) {
            if (e.target.id === 'another-shipping' || Object.prototype.hasOwnProperty.call(fields, e.target.id)) refresh();
        });
        document.addEventListener('submit', function (e) {
            var form = e.target;
            if (!form.querySelector || !form.querySelector('#billStreet')) return;
            refresh();
            if (!ready) { e.preventDefault(); e.stopImmediatePropagation(); banner.scrollIntoView({block:'center'}); }
        }, true);
        refresh();
        setTimeout(refresh, 300);
        setTimeout(refresh, 1000);
        setTimeout(refresh, 2500);
        document.addEventListener('change', function (e) {
            if (e.target.id && /^bill/.test(e.target.id)) setTimeout(refresh, 0);
        });
        document.addEventListener('input', function (e) {
            if (e.target.id === 'billFullName') refresh();
            if (e.target.id === 'deliveryFullName' && !syncing) delete e.target.dataset.jojoAutoName;
        });
        if (sess && sess.address && comp && !comp.zip) {
            fetch('https://api.mapy.cz/v1/geocode?query=' + encodeURIComponent(sess.address) + '&lang=cs&limit=1&apikey=' + MAPY_API_KEY)
                .then(function(r) { return r.json(); }).then(function(data) {
                    var item = data.items && data.items[0];
                    if (item && item.zip) { comp.zip = item.zip; refresh(); }
                }).catch(function() {});
        }
    }

    // ─── Init ─────────────────────────────────────────────────────────────────

    function init() {
        // Widget kdekoliv na webu přes placeholder
        var placeholder = document.getElementById('jojo-doprava-kalkulacka');
        if (placeholder) {
            createWidget(placeholder, { switchRegion: false });
        }

        // Topbar widget — eager init (dorucime.js ho vytvoří před DOMContentLoaded)
        var topbarSlot = document.getElementById('jojo-topbar-widget');
        if (topbarSlot) {
            createWidget(topbarSlot, { isHomepage: true });
        }
        // Fallback pro případ opačného pořadí načtení scriptů
        document.addEventListener('jojo:panel-open', function () {
            var slot = document.getElementById('jojo-topbar-widget');
            if (slot && !slot._jojoInit) {
                slot._jojoInit = true;
                createWidget(slot, { isHomepage: true });
            }
        });

        // Homepage – automatická injekce za .hp-categories
        if (document.body.classList.contains('in-index')) {
            var hpAnchor = document.querySelector('.hp-categories')
                        || document.querySelector('.benefits-banners-line');
            if (hpAnchor) {
                var hpSection = document.createElement('div');
                hpSection.style.cssText = 'background:#faf5f7;border-top:1px solid #ede0e6;border-bottom:1px solid #ede0e6;padding:28px 0 24px;margin:0;';
                var hpContainer = document.createElement('div');
                hpContainer.className = 'container';
                hpContainer.innerHTML = [
                    '<div style="font-size:20px;font-weight:800;color:' + PRIMARY + ';margin-bottom:4px;">Doručujeme i k vám?</div>',
                    '<div style="font-size:14px;color:#777;margin-bottom:16px;">Ověřte si dostupnost doručení na vaši adresu.</div>',
                ].join('');
                var hpInner = document.createElement('div');
                hpContainer.appendChild(hpInner);
                hpSection.appendChild(hpContainer);
                hpAnchor.insertAdjacentElement('afterend', hpSection);
                createWidget(hpInner, { isHomepage: true });
            }
        }

        // Krok 1 – Doprava a platba
        if (document.body.classList.contains('in-krok-1')) {
            hideRegionDropdown();
            if (testV31) {
                // Restore an earlier pickup choice when Shoptet itself has pickup selected.
                try {
                    var previous = JSON.parse(sessionStorage.getItem(CHECKOUT_KEY) || 'null');
                    var initialPickup = document.getElementById('shippingId-4');
                    pickupChosen = !!(previous && previous.courier === false && initialPickup && initialPickup.checked);
                } catch (e) {}
                // Shoptet can trigger jQuery change without a native change event.
                // Capture the customer's intent before its handlers or the calendar redraw.
                function captureChoice(e) {
                    if (!e.isTrusted || !e.target.closest) return;
                    var row = e.target.closest('#shipping-4, #shipping-29');
                    if (!row || e.target.closest('a,button,[role="button"]')) return;
                    if (e.type === 'keydown' && !/^( |Spacebar|Enter|ArrowLeft|ArrowRight|ArrowUp|ArrowDown)$/.test(e.key)) return;
                    // Arrow keys choose another radio: let native change determine which.
                    if (e.type === 'keydown' && /^Arrow/.test(e.key)) return;
                    pickupChosen = row.id === 'shipping-4';
                    choiceVersion++;
                    setTimeout(function () { layoutCourier(); rememberCheckoutDelivery(); }, 0);
                }
                document.addEventListener('click', captureChoice, true);
                document.addEventListener('keydown', captureChoice, true);
                console.info('[JOJO Mapy V31] Test aktivni');
            }
            document.addEventListener('change', function(e) {
                if (e.target.name === 'shippingId' && e.target.checked) {
                    if (!testV31 || e.isTrusted || e.target.id === 'shippingId-4' || !pickupChosen) {
                        pickupChosen = e.target.id !== 'shippingId-29';
                    }
                    if (testV31 && e.isTrusted) choiceVersion++;
                    rememberCheckoutDelivery();
                }
            });
            document.addEventListener('submit', rememberCheckoutDelivery, true);
            window.addEventListener('pagehide', rememberCheckoutDelivery);

            var sess = loadSession();
            var kuryrState = (sess && sess.zone)              ? 'active'
                           : (sess && sess.km !== undefined)  ? 'outofrange'
                           : 'noaddress';

            function applyKuryrState() {
                if (kuryrState === 'active') activateKuryr();
                else showKuryrNotice(kuryrState);
            }

            // Vše do jedné sekce „Zvolte způsob dopravy": adresa pod nadpis,
            // box kurýra nad seznam dopravy. Re-injektuje se, kdyby Shoptet
            // sekci přerenderoval (AJAX).
            function layoutCourier() {
                var widget = document.getElementById('jojo-krok1-widget');
                var real = document.getElementById('shipping-29');
                var notice = document.getElementById('jojo-kuryr-notice');
                var radio = document.getElementById('shippingId-29');
                var anchor = kuryrState === 'active' && real && radio ? real : notice;
                if (!widget || !anchor || !anchor.parentNode) return;
                // Keep native shipping controls in their original parent; move only our widget.
                if (anchor.nextElementSibling !== widget) anchor.insertAdjacentElement('afterend', widget);
                anchor.classList.add('jojo-courier-head');
                if (real && real !== anchor) real.classList.remove('jojo-courier-head');
                if (notice && notice !== anchor) notice.classList.remove('jojo-courier-head');
                var collapsed = kuryrState === 'active' && radio && !radio.checked;
                widget.style.display = collapsed ? 'none' : 'block';
                anchor.classList.toggle('jojo-courier-expanded', !collapsed);
            }
            var style = document.createElement('style');
            style.textContent = '.jojo-courier-head.jojo-courier-expanded{margin-bottom:0!important;border-radius:10px 10px 0 0!important;background:#f8f3f6!important;border:1px solid #e5d7e0!important;border-bottom:0!important;} #jojo-krok1-widget{box-sizing:border-box;background:#f8f3f6;border:1px solid #e5d7e0;border-top:0;border-radius:0 0 10px 10px;padding:14px 18px;margin:0 0 10px!important;} #jojo-krok1-widget input[type=text]{padding-right:125px!important;}';
            document.head.appendChild(style);
            document.addEventListener('change', function(e) { if(e.target.name === 'shippingId') layoutCourier(); });
            function ensureKrok1UI() {
                var box = document.querySelector('.co-delivery-method');
                if (!box) return;
                var heading = box.querySelector('.order-delivery') || box.querySelector('h2, h4');
                var list    = box.querySelector('#order-shipping-methods');

                // Adresní pole pod nadpisem
                if (!document.getElementById('jojo-krok1-widget') && heading) {
                    var widget = document.createElement('div');
                    widget.id = 'jojo-krok1-widget';
                    widget.style.cssText = 'margin:14px 0 16px;';
                    widget.innerHTML = '<div style="font-size:14px;font-weight:700;color:#333;margin-bottom:3px;">Adresa doručení</div>';
                    var inner = document.createElement('div');
                    widget.appendChild(inner);
                    heading.insertAdjacentElement('afterend', widget);
                    createWidget(inner, {
                        switchRegion: true,
                        onDelivery: function (canDeliver, source) {
                            kuryrState = canDeliver ? 'active' : (loadSession() ? 'outofrange' : 'noaddress');
                            if (canDeliver && (!testV31 || (source === 'verified' && verifiedChoiceVersion === choiceVersion))) pickupChosen = false;
                            applyKuryrState();
                        },
                    });
                }

                // Box „Jojo kurýr" těsně nad seznamem dopravy
                if (!document.getElementById('jojo-kuryr-notice') && list) {
                    injectKuryrNotice(list);
                }

                applyKuryrState();
                layoutCourier();
            }

            ensureKrok1UI();
            rememberCheckoutDelivery();

            var box0   = document.querySelector('.co-delivery-method');
            var parent = box0 ? (box0.parentNode || document.body) : document.body;
            var krok1Obs = new MutationObserver(function () { ensureKrok1UI(); });
            krok1Obs.observe(parent, { childList: true, subtree: true });
            setTimeout(function () { krok1Obs.disconnect(); }, 12000);
        }

        // Krok 2 – Informace o vás
        initKrok2();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
