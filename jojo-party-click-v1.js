(function () {
    'use strict';
    if (window.__jojoPartyClickV1) return;
    window.__jojoPartyClickV1 = true;
    function init() {
        if (!document.body.classList.contains('in-index')) return;
        var selector = '#jojo-banner-party-bedynka .jojo-party-v4';
        var style = document.createElement('style');
        style.id = 'jojo-party-click-v1-style';
        style.textContent = selector + '{position:relative;cursor:pointer}' +
            selector + ' .jojo-party-detail-link{position:absolute!important;inset:0!important;display:block!important;z-index:5!important;background:transparent!important;border:0!important;margin:0!important;padding:0!important;cursor:pointer!important;text-decoration:none!important}' +
            selector + ' .jojo-party-detail-link:focus-visible{outline:3px solid #f4d28a;outline-offset:-4px;border-radius:inherit}' +
            selector + ' .jpv4-action{position:relative!important;z-index:6!important;pointer-events:auto!important}';
        document.head.appendChild(style);
        function attach() {
            document.querySelectorAll(selector).forEach(function (card) {
                if (card.querySelector('.jojo-party-detail-link')) return;
                var cta = card.querySelector('.jpv4-action[href]');
                if (!cta) return;
                var link = document.createElement('a');
                link.className = 'jojo-party-detail-link';
                link.setAttribute('href', cta.getAttribute('href'));
                link.setAttribute('aria-label', 'Párty bedýnka – detail produktu');
                card.appendChild(link);
                console.info('[JOJO PARTY CLICK V1] Viditelny banner aktivni', link.getAttribute('href'));
            });
        }
        attach();
        var pending = false;
        new MutationObserver(function () {
            if (pending) return;
            pending = true;
            requestAnimationFrame(function () { pending = false; attach(); });
        }).observe(document.body, {childList:true, subtree:true});
        // Fallback for non-interactive descendants that may sit above the overlay.
        document.addEventListener('click', function (e) {
            if (e.defaultPrevented || e.button !== 0 || !e.target.closest) return;
            var card = e.target.closest(selector);
            if (!card || e.target.closest('a,button,input,select,textarea,[role="button"],[contenteditable="true"]')) return;
            var link = card.querySelector('.jojo-party-detail-link');
            if (!link || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
            if (window.getSelection && String(window.getSelection())) return;
            window.location.assign(link.href);
        });
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
})();
