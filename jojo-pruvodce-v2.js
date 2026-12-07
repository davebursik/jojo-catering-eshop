
odebral bych catering na 1 klik... ten zatím nemáme hotový... máme jen sety....


objednávky na následující den do 13:00 


doručujeme 100Km od provozovny, tedy:

Kraj
Oblast rozvozu
Moravskoslezský
Téměř celý kraj
Olomoucký
Hranice, Přerov, Lipník nad Bečvou, Olomouc a okolí
Zlínský
Valašské Meziříčí, Rožnov pod Radhoštěm, část Valašska


nad 100km+ individuálně před předchozí domluvě


platby:
Hotově při převzetíZDARMA
Kartou při převzetíZDARMA
Převodem zdarma
Upravil jsem průvodce podle aktuálních informací. Design zůstává stejný, mění se obsah a přibývá přehledná grafika oblastí rozvozu a plateb.
Aktualizované části průvodce
Kdy nejpozději objednat?
Objednávky na následující den přijímáme do 13:00, podle dostupnosti termínu.
Teplé pokrmy objednávejte minimálně 3 dny předem.
Kam všude doručujeme?
Až 100 km od provozovny
Moravskoslezský kraj
Téměř celý kraj
Olomoucký kraj
Hranice, Přerov, Lipník nad Bečvou, Olomouc a okolí
Zlínský kraj
Valašské Meziříčí, Rožnov pod Radhoštěm, část Valašska
Nad 100 km doručujeme individuálně po předchozí domluvě.
Jak můžete zaplatit?
Hotově při převzetí
ZDARMA
Kartou při převzetí
ZDARMA
Bankovním převodem
ZDARMA
Nevíte, kolik toho objednat?
Vyzkoušejte naše hotové cateringové sety nebo si nechte pomoci s výběrem občerstvení.
Prohlédnout cateringové sety →
Aktualizovaný JS soubor
jojo-pruvodce-v2.js
Aktualizovaná verze · 7,2 kB
Stáhnout jojo-pruvodce-v2.js⁠
Nahraj na GitHub a v HEAD nahraď předchozí skript:
<script defer src="https://cdn.jsdelivr.net/gh/davebursik/jojo-catering-eshop@main/jojo-pruvodce-v2.js"></script>

HTML v článku zůstává stejné.
Přehled změn
 Kompletně odstraněný Catering na 1 klik.
 Zachované cateringové sety.
 Uzávěrka objednávek ve 13:00.
 Rozvoz do 100 km včetně přehledu krajů.
 Individuální doprava nad 100 km.
 Všechny tři platební metody zdarma.
 Responzivní zobrazení na mobilu.
Ponechal jsem původní podmínku dopravy zdarma nad 2 500 Kč do 15 km a minimálně třídenní předstih u teplých pokrmů.
Kontrola syntaxe JS proběhla úspěšně. Živé zobrazení ověříme po nasazení na Shoptet.

jojo-pruvodce-v2.js
Kód
napiš jako txt
Stáhnout jojo-pruvodce-v2.txt⁠
Kompletní aktualizovaný JS kód v textovém souboru, připravený ke zkopírování na GitHub. Obsah kódu zůstává beze změny.

jojo-pruvodce-v2.txt
Dokument



(() => {
'use strict';
if (!/^\/blog\/pruvodce-objednavkou\/?$/.test(location.pathname)) return;
function init() {
const root = document.getElementById('jojo-pruvodce');
if (!root || root.dataset.ready) return;
const icons = {bag:'<path d="M5 8h14l1 13H4L5 8Z M9 9V6a3 3 0 0 1 6 0v3"/>',cart:'<path d="M2 3h3l3 13h11l3-10H6"/><circle cx="9" cy="21" r="1"/><circle cx="18" cy="21" r="1"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18m-12 5 2 2 4-4"/>',check:'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>'};
const icon = n => `<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[n]}</svg>`;
const steps=[['bag','Vyberte si občerstvení','Nakombinujte si oblíbené dobroty nebo sáhněte po hotovém cateringovém setu.','<a href="/nabidka/">Celá nabídka →</a> <a href="/cateringove-sety/">Cateringové sety →</a>'],['cart','Zkontrolujte košík','Upravte množství podle počtu hostů a zkontrolujte vybrané produkty.',''],['calendar','Naplánujte doručení','Vyplňte adresu, zvolte dostupný termín a čas. Cena dopravy se upřesní podle místa doručení. Vyberte způsob platby.',''],['check','Dokončete objednávku','Doplňte kontaktní a fakturační údaje, případné požadavky uveďte do poznámky. Po odeslání vám přijde e-mail s rekapitulací.','']];
const style=document.createElement('style');style.textContent=`#jojo-pruvodce{--jp:#741f3c;--jp-soft:#faf5f6;color:inherit;font-family:inherit;line-height:1.55;margin:16px 0 32px}#jojo-pruvodce *{box-sizing:border-box}#jojo-pruvodce h2,#jojo-pruvodce h3,#jojo-pruvodce p{margin:0}#jojo-pruvodce h2{font-size:clamp(23px,3vw,34px);line-height:1.2;color:var(--jp)}#jojo-pruvodce h3{font-size:19px;line-height:1.3;color:var(--jp)}#jojo-pruvodce p{font-size:15px;margin-top:8px}#jojo-pruvodce .jp-intro{background:var(--jp-soft);padding:clamp(20px,4vw,36px);border-radius:12px;margin-bottom:20px}#jojo-pruvodce .jp-kicker{font-size:11px;letter-spacing:1.5px;font-weight:700;color:var(--jp);margin-bottom:10px}#jojo-pruvodce .jp-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}#jojo-pruvodce .jp-step{border:1px solid #e8e0e3;border-radius:12px;padding:20px;transition:border-color .2s,transform .2s}#jojo-pruvodce .jp-step:hover{border-color:var(--jp);transform:translateY(-2px)}#jojo-pruvodce .jp-top{display:flex;align-items:center;justify-content:space-between;color:var(--jp);margin-bottom:14px}#jojo-pruvodce .jp-num{font-size:12px;font-weight:700;letter-spacing:1px}#jojo-pruvodce .jp-links{display:flex;flex-wrap:wrap;gap:6px 15px;margin-top:12px}#jojo-pruvodce a{color:var(--jp);font-weight:600}#jojo-pruvodce .jp-info{margin:20px 0}#jojo-pruvodce details{border-bottom:1px solid #e8e0e3;padding:14px 0}#jojo-pruvodce summary{cursor:pointer;font-size:15px;font-weight:600;color:var(--jp)}#jojo-pruvodce .jp-areas,#jojo-pruvodce .jp-payments{margin-top:12px;border:1px solid #e8e0e3;border-radius:8px;overflow:hidden}#jojo-pruvodce .jp-areas>div,#jojo-pruvodce .jp-payments>div{display:flex;justify-content:space-between;gap:12px;padding:12px;font-size:14px;align-items:center}#jojo-pruvodce .jp-areas>div+div,#jojo-pruvodce .jp-payments>div+div{border-top:1px solid #e8e0e3}#jojo-pruvodce .jp-areas>div{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.5fr)}#jojo-pruvodce .jp-payments strong{color:#287747;font-size:12px;white-space:nowrap}@media(max-width:600px){#jojo-pruvodce .jp-areas>div{grid-template-columns:1fr;gap:4px}}#jojo-pruvodce .jp-contact{background:var(--jp-soft);border-radius:12px;padding:22px;margin-top:20px}#jojo-pruvodce .jp-btn{display:inline-flex;align-items:center;justify-content:center;background:var(--jp);color:#fff!important;padding:12px 20px;border-radius:7px;text-decoration:none!important;margin-top:15px}#jojo-pruvodce a:focus-visible,#jojo-pruvodce summary:focus-visible{outline:2px solid var(--jp);outline-offset:3px}@media(max-width:600px){#jojo-pruvodce .jp-grid{grid-template-columns:1fr}#jojo-pruvodce .jp-step{padding:16px}#jojo-pruvodce .jp-btn{width:100%}}@media(prefers-reduced-motion:reduce){#jojo-pruvodce .jp-step{transition:none;transform:none!important}}`;document.head.append(style);
root.innerHTML=`<div class="jp-intro"><div class="jp-kicker">JOJO CATERING · JAK OBJEDNAT</div><h2>Dobré jídlo. Jednoduchá objednávka.</h2><p>Ať chystáte rodinnou oslavu nebo firemní akci, občerstvení objednáte ve čtyřech jednoduchých krocích.</p><a class="jp-btn" href="/nabidka/">Vybrat občerstvení →</a></div><div class="jp-grid">${steps.map((s,i)=>`<section class="jp-step"><div class="jp-top">${icon(s[0])}<span class="jp-num">0${i+1} / 04</span></div><h3>${s[1]}</h3><p>${s[2]}</p>${s[3]?`<div class="jp-links">${s[3]}</div>`:''}</section>`).join('')}</div><div class="jp-contact"><h3>Nevíte, kolik toho objednat?</h3><p>Vyzkoušejte naše hotové cateringové sety nebo si nechte pomoci s výběrem občerstvení.</p><div class="jp-links"><a href="/cateringove-sety/">Prohlédnout sety →</a><a href="/kontakty/">Poradit se s námi →</a></div></div><div class="jp-info"><h3>Co je dobré vědět</h3><details><summary>Kdy nejpozději objednat?</summary><p>Objednávky na následující den přijímáme do 13:00, podle dostupnosti termínu. Teplé pokrmy objednávejte minimálně 3 dny předem.</p></details><details><summary>Kolik stojí doprava?</summary><p>Doručujeme až 100 km od naší provozovny. Konkrétní cenu dopravy uvidíte v objednávce podle adresy. Doprava zdarma v okrese Ostrava do 15 km při objednávce nad 2 500 Kč.</p></details><details><summary>Kam všude doručujeme?</summary><p>Rozvážíme až 100 km od provozovny do těchto oblastí:</p><div class="jp-areas"><div><strong>Moravskoslezský kraj</strong><span>Téměř celý kraj</span></div><div><strong>Olomoucký kraj</strong><span>Hranice, Přerov, Lipník nad Bečvou, Olomouc a okolí</span></div><div><strong>Zlínský kraj</strong><span>Valašské Meziříčí, Rožnov pod Radhoštěm, část Valašska</span></div></div><p>Nad 100 km doručujeme individuálně po předchozí domluvě.</p></details><details><summary>Jak mohu zaplatit?</summary><div class="jp-payments">${["Hotově při převzetí","Kartou při převzetí","Převodem"].map(method=>`<div><span>${method}</span><strong>ZDARMA</strong></div>`).join('')}</div></details><details><summary>Alergie, speciální požadavky a nádobí</summary><p>Dietní požadavky a alergie s námi prosím konzultujte předem. Možnosti servírovacího nádobí a jeho vrácení domluvíme individuálně.</p></details></div><div class="jp-contact"><h3>Jsme tu pro vás.</h3><p>Potřebujete poradit nebo připravit catering na míru? Jana vám ráda pomůže.</p><div class="jp-links"><a href="tel:+420776003155">+420 776 003 155</a><a href="mailto:info@jojocatering.cz">info@jojocatering.cz</a></div><a class="jp-btn" href="/nabidka/">Začít objednávku →</a></div>`;
root.dataset.ready='1';
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
