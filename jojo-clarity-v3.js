(function () {
    'use strict';
    if (window.__jojoClarity) return;
    var path = location.pathname;
    if (/^\/(objednavka|klient|prihlaseni|registrace)(\/|$)/i.test(path) && !/^\/objednavka\/krok-1\/?$/i.test(path)) return;
    window.__jojoClarity = true;
    var loaded = false;
    function consent() {
        try {
            var c = document.cookie.split(';').map(function(s){return s.trim();}).find(function(s){return s.indexOf('CookiesConsent=')===0;});
            return !!c && String(JSON.parse(decodeURIComponent(c.slice('CookiesConsent='.length))).consent || '').split(',').some(function(s){return s.trim()==='analytics';});
        } catch(e) { return false; }
    }
    // Explicit masking of known address widgets, including dynamically inserted ones.
    var selector = '#jojo-krok1-widget, #jojo-delivery-panel, #jojo-topbar-widget, [id^="jojo-w"][id$="-input"], [id^="jojo-w"][id$="-sugg"], [id^="jojo-w"][id$="-result"]';
    function mask() {
        document.querySelectorAll(selector).forEach(function(el) {
            if (!el.hasAttribute('data-clarity-mask')) el.setAttribute('data-clarity-mask', 'true');
        });
    }
    mask();
    new MutationObserver(mask).observe(document.documentElement, {childList:true, subtree:true});
    function check() {
        if (consent()) {
            if (loaded) return;
            mask();
            loaded = true;
            window.clarity = window.clarity || function(){(window.clarity.q=window.clarity.q||[]).push(arguments);};
            window.clarity('consentv2',{analytics_Storage:'granted',ad_Storage:'denied'});
            var s=document.createElement('script');
            s.async=true;
            s.src='https://www.clarity.ms/tag/zo1h4emi7z';
            document.head.appendChild(s);
        } else if (loaded) {
            window.clarity('consentv2',{analytics_Storage:'denied',ad_Storage:'denied'});
            location.reload();
        }
    }
    check();
    setInterval(check,1000);
})();
