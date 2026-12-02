(function(){
'use strict';
function init(){
 if(!document.body || document.getElementById('jojo-footer') || /(?:^|\s)in-krok-\d|in-kosik|in-dekujeme/.test(document.body.className) || /^\/(kosik|objednavka)(\/|$)/.test(location.pathname)) return;
 const native=document.querySelector('#footer') || document.querySelector('footer.footer, footer[role="contentinfo"]');
 if(!native) return;
 const links=[...document.querySelectorAll('a[href]')].map(a=>({text:a.textContent.trim(),href:a.getAttribute('href')})).filter(a=>a.href&&!/^(#|javascript:)/i.test(a.href));
 const find=(re)=>links.find(a=>re.test(a.text));
 const SOCIAL={Instagram:'',Facebook:''}; // sem lze vlozit overene URL profilu
 const contact=find(/poptávka|kontaktujte nás|^kontakty?$|poptat catering/i);
 const tel=links.find(a=>/^tel:/i.test(a.href));
 const mail=links.find(a=>/^mailto:/i.test(a.href));
 const social=links.filter(a=>/^https?:\/\/(?:www\.)?(instagram\.com|facebook\.com|fb\.com)\//i.test(a.href));
 const el=document.createElement('section');el.id='jojo-footer';el.setAttribute('aria-label','JOJO Catering – informace a kontakty');
 const style=document.createElement('style');style.textContent=`
 #jojo-footer{--jf-wine:#4c1536;--jf-cream:#fff9f2;--jf-gold:#e4cda9;width:100%;clear:both;box-sizing:border-box;font-family:inherit;color:#fff;line-height:1.55;margin-top:32px;background:var(--jf-wine)}
 #jojo-footer *{box-sizing:border-box}#jojo-footer a{color:inherit;text-decoration:none}#jojo-footer a:hover{text-decoration:underline}#jojo-footer a:focus-visible,#jojo-footer summary:focus-visible{outline:2px solid currentColor;outline-offset:4px}
 #jojo-footer .jf-inner{width:var(--jojo-real-width,100%);max-width:calc(100% - 32px);margin:auto;padding:36px 0}#jojo-footer .jf-cta{background:var(--jf-cream);color:var(--jf-wine);text-align:center}#jojo-footer h2,#jojo-footer h3,#jojo-footer p{margin:0;color:inherit;font-family:inherit}#jojo-footer h2{font-size:clamp(25px,3vw,38px);line-height:1.15;font-weight:700}#jojo-footer .jf-cta p{margin:12px auto 20px;max-width:620px}#jojo-footer .jf-actions{display:flex;justify-content:center;flex-wrap:wrap;gap:10px}#jojo-footer .jf-btn{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:10px 22px;border:1px solid var(--jf-wine);border-radius:7px;font-weight:700;color:var(--jf-wine)}#jojo-footer .jf-primary{background:var(--jf-wine);color:white}#jojo-footer .jf-grid{display:grid;grid-template-columns:1.35fr 1fr 1fr 1.15fr;gap:clamp(20px,3vw,48px)}#jojo-footer .jf-logo{display:inline-block;background:var(--jf-cream);padding:10px 16px;border-radius:6px;margin-bottom:12px}#jojo-footer .jf-logo img{display:block;width:145px;max-width:100%;height:auto}#jojo-footer .jf-tag{font-size:21px;color:var(--jf-gold);font-weight:700;margin-bottom:8px}#jojo-footer .jf-copy,#jojo-footer .jf-links{color:#eedfe7;font-size:14px}#jojo-footer summary,#jojo-footer h3{font-size:16px;font-weight:700;margin-bottom:14px;color:#fff;list-style:none}#jojo-footer summary::-webkit-details-marker{display:none}#jojo-footer summary{cursor:default}#jojo-footer .jf-links{display:grid;gap:8px}#jojo-footer .jf-social{display:flex;gap:8px;flex-wrap:wrap;margin-top:15px}#jojo-footer .jf-social a{border:1px solid #956c83;border-radius:20px;padding:5px 12px;font-size:13px}#jojo-footer .jf-contact a{overflow-wrap:anywhere}#jojo-footer .jf-contact .jf-phone{font-size:21px;font-weight:700;color:#fff}#jojo-footer .jf-bottom{background:#361027;color:#d6bfcf;text-align:center;font-size:12px;padding:15px 12px}#jojo-footer .jf-bottom p+p{margin-top:4px}
 @media(max-width:900px){#jojo-footer .jf-grid{grid-template-columns:1fr 1fr}}@media(max-width:767px){#jojo-footer .jf-inner{max-width:calc(100% - 16px);padding:24px 12px}#jojo-footer .jf-grid{grid-template-columns:1fr;gap:18px}#jojo-footer details{border-top:1px solid #81536d;padding-top:14px}#jojo-footer summary{cursor:pointer;display:flex;justify-content:space-between;margin:0}#jojo-footer summary:after{content:'+';font-size:20px;line-height:1}#jojo-footer details[open] summary:after{content:'−'}#jojo-footer details[open] .jf-links{padding-top:12px}#jojo-footer .jf-actions{flex-direction:column}#jojo-footer .jf-btn{width:100%}}
 `;document.head.appendChild(style);
 el.innerHTML=`<div class="jf-cta"><div class="jf-inner"><h2>Plánujete něco dobrého?</h2><p>Ať už chystáte malou oslavu nebo velkou událost, jsme tu pro vás.</p><div class="jf-actions"></div></div></div><div class="jf-inner jf-grid"><div><a class="jf-logo" href="/" aria-label="JOJO Catering – úvod"><img src="https://cdn.myshoptet.com/usr/www.jojocatering.cz/user/logos/jojo-catering-dark-crop.png" alt="JOJO Catering" loading="lazy"></a><p class="jf-tag">Radost na stole.</p><p class="jf-copy">Dobré jídlo spojuje lidi. My se staráme o to, aby vaše společné chvíle chutnaly ještě lépe.</p><div class="jf-social"></div></div><details open><summary>Naše nabídka</summary><div class="jf-links jf-offer"></div></details><details open><summary>Užitečné informace</summary><div class="jf-links jf-info"></div></details><div class="jf-contact"><h3>Jsme tu pro vás</h3><div class="jf-links jf-contacts"></div><p class="jf-copy" style="margin-top:10px">Ostrava a okolí</p></div></div><div class="jf-bottom"><p>© ${new Date().getFullYear()} JOJO Catering · Všechna práva vyhrazena</p><p>Vytvořeno s láskou k dobrému jídlu.</p></div>`;
 function add(parent,label,href,cls){if(!href)return;const a=document.createElement('a');a.textContent=label;a.href=href;if(cls)a.className=cls;parent.appendChild(a);}
 const q=s=>el.querySelector(s);
 const phone=tel?tel.href:'tel:+420776003155';
 add(q('.jf-actions'),'Poptat catering',contact?contact.href:phone,'jf-btn jf-primary');add(q('.jf-actions'),'Kontaktujte nás',phone,'jf-btn');
 [['Párty bedýnky','/party-bedynky-misy-salaty/'],['Chlebíčky a pomazánky','/chlebicky-a-pomazanky/'],['Sladké dobroty','/sladke-dobroty/'],['Teplé pokrmy','/teple-pokrmy/'],['Nápoje','/napoje/'],['Firemní catering','/firemni-catering/']].forEach(a=>add(q('.jf-offer'),...a));add(q('.jf-offer'),'Catering na míru',contact?contact.href:phone);
 [['Jak objednat',/jak objednat|průvodce první objednávkou/i],['Doprava a platba',/doprava.*platba|platba.*doprava/i],['Bonusový program',/bonusov/i],['Hodnocení zákazníků',/hodnocení|recenze/i],['Obchodní podmínky',/obchodní podmínky/i],['Ochrana osobních údajů',/osobních údajů|soukromí/i]].forEach(([label,re])=>{const a=find(re);if(a)add(q('.jf-info'),label,a.href);});
 if(contact)add(q('.jf-info'),'Poptávka / Kontakty',contact.href);
 add(q('.jf-contacts'),phone.replace(/^tel:/i,'').replace(/^(\+420)\s*(\d{3})\s*(\d{3})\s*(\d{3})$/,'$1 $2 $3 $4'),phone,'jf-phone');const email=mail?mail.href:'mailto:info@jojocatering.cz';add(q('.jf-contacts'),email.replace(/^mailto:/i,'').split('?')[0],email);
 ['Instagram','Facebook'].forEach(name=>{const a=social.find(a=>a.href.toLowerCase().includes(name.toLowerCase())||(name==='Facebook'&&a.href.includes('fb.com')));const href=SOCIAL[name]||(a&&a.href);if(href){add(q('.jf-social'),name,href);const link=q('.jf-social').lastElementChild;link.insertAdjacentHTML('afterbegin',name==='Instagram'?'<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/></svg>':'<svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden="true"><path d="M14 21v-8h3l.5-3H14V8c0-1 .4-2 2-2h2V3h-3c-3 0-5 2-5 5v2H7v3h3v8z"/></svg>');}});
 if(!q('.jf-info').children.length)q('.jf-info').closest('details').hidden=true;
 // Preserve native links and controls that are not represented in the new design.
 const extra=document.createElement('div');extra.className='jf-native-extra';
 const represented=new Set([...el.querySelectorAll('a[href]')].map(a=>a.href));
 for(const a of native.querySelectorAll('a[href]')){
   if(represented.has(a.href)||!a.textContent.trim())continue;
   if(!/podmínk|osobních údaj|soukromí|reklamac|odstoupen|cookies|shoptet|shoptak/i.test(a.textContent))continue;
   if(/^(javascript:|#)/i.test(a.getAttribute('href')||''))continue;
   if(/visa|mastercard|platební kart/i.test(a.textContent))continue;
   add(extra,a.textContent.trim(),a.href);represented.add(a.href);
 }
 // Move original cookie controls (not clones) to retain event handlers.
 const controls=[...native.querySelectorAll('button, a, [role="button"]')].filter(a=>/cookie|souhlas|nastavení soukromí/i.test([a.textContent,a.getAttribute('aria-label'),a.className,a.id].join(' ')));
 controls.forEach(a=>{if(!controls.some(b=>b!==a&&b.contains(a)))extra.appendChild(a);});
 const legal=[...native.querySelectorAll('.copyright,.footer-copyright,.site-name,.footer-bottom')].filter(a=>!a.querySelector('a,button')&&/IČO|DIČ|s\.r\.o\.|provozovatel/i.test(a.textContent));
 legal.forEach(a=>{const p=document.createElement('p');p.textContent=a.textContent.trim();extra.appendChild(p);});
 if(extra.children.length)el.querySelector('.jf-bottom').prepend(extra);
 native.insertAdjacentElement('afterend',el);
 native.hidden=true;native.style.setProperty('display','none','important');
 style.textContent+=`#jojo-footer{margin-bottom:0}#jojo-footer .jf-native-extra{display:flex;flex-wrap:wrap;justify-content:center;gap:8px 18px;margin:0 auto 12px;max-width:1100px}#jojo-footer .jf-native-extra button{color:inherit;background:transparent;border:1px solid currentColor;border-radius:4px;padding:4px 8px;cursor:pointer}`;
 style.textContent+=`#jojo-footer .jf-inner{width:min(1360px,100%);max-width:calc(100% - 80px);padding:30px 0}#jojo-footer .jf-grid{grid-template-columns:1.3fr 1fr 1fr 1fr;gap:32px}#jojo-footer .jf-logo img{width:125px}#jojo-footer .jf-social a{display:inline-flex;align-items:center;gap:7px;padding:8px 13px}#jojo-footer .jf-social a:hover{background:#fff;color:#4c1536;text-decoration:none}#jojo-footer .jf-native-extra{gap:6px 16px}#jojo-footer .jf-cta h2{font-size:clamp(25px,3vw,34px)}@media(max-width:900px){#jojo-footer .jf-grid{grid-template-columns:1fr 1fr}}@media(max-width:767px){#jojo-footer .jf-inner{max-width:calc(100% - 32px);padding:22px 0}#jojo-footer .jf-grid{grid-template-columns:1fr;gap:18px}}`;
 const mq=window.matchMedia('(max-width:767px)');function responsive(){el.querySelectorAll('details').forEach(d=>d.open=!mq.matches);}responsive();if(mq.addEventListener)mq.addEventListener('change',responsive);else if(mq.addListener)mq.addListener(responsive);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
window.addEventListener('load',init,{once:true});
})();
