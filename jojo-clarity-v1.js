(function () {
    'use strict';
    if (window.__jojoClarity) return;
    if (/^\/(objednavka|kosik|klient|prihlaseni|registrace)(\/|$)/i.test(location.pathname)) return;
    window.__jojoClarity = true;
    var loaded = false;
    function consent() {
        try {
            var c = document.cookie.split(';').map(function(s){return s.trim();}).find(function(s){return s.indexOf('CookiesConsent=')===0;});
            return !!c && String(JSON.parse(decodeURIComponent(c.slice('CookiesConsent='.length))).consent || '').split(',').some(function(s){return s.trim()==='analytics';});
        } catch(e) { return false; }
    }
    function check() {
        if (consent()) {
            if (loaded) return;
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
