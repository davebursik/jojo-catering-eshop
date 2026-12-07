/* JOJO Homepage tracking V2 — replaces V1, compatible with layout V4. */
(function(){
'use strict';
if(location.pathname!=='/' || window.__jojoHomepageTracking) return;
window.__jojoHomepageTracking=true;
const sections=[['#jojo-hero','hero'],['#jojo-cat-nav','category'],['#jojo-karty','recommended'],['#jojo-speciality','speciality'],['#jojo-banner-party-bedynka','party_box'],['#jojo-catering-na-miru','custom_catering'],['#jojo-sety-promo-v5','sets_banner'],['#jojo-preview-guide','configurator'],['[id^="jojo-kat-"]','category_products'],['.products-block','products'],['#navigation, #jojo-nav7','navigation']];
const selector=sections.map(x=>x[0]).join(',');
const strips='#jojo-karty, .jdk-wrap[id^="jojo-kat-"]';
const norm=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
function consent(){try{const c=document.cookie.split(';').map(s=>s.trim()).find(s=>s.startsWith('CookiesConsent='));return !!c && String(JSON.parse(decodeURIComponent(c.slice('CookiesConsent='.length))).consent||'').split(',').some(s=>s.trim()==='analytics');}catch(e){return false;}}
function section(el){for(const [sel,name] of sections)if(el.matches(sel))return name;return 'other';}
function category(el){if(!el)return '';if(el.id==='jojo-karty')return 'recommended';const t=norm(el.querySelector('.jdk-title')?.textContent);return [['party bedynky','party_boxes'],['chlebicky a pomazanky','sandwiches'],['sladke dobroty','desserts'],['teple pokrmy','hot_food'],['napoje','drinks']].find(x=>t.startsWith(x[0]))?.[1]||'';}
function send(name,params={}){if(!consent())return false;let sent=false;try{const p=Object.assign({send_to:'G-88EZCE3WXJ'},params);if(typeof window.gtag==='function'){window.gtag('event',name,p);sent=true;}else if(Array.isArray(window.dataLayer)){(function(){window.dataLayer.push(arguments);})('event',name,p);sent=true;}}catch(e){}try{if(typeof window.clarity==='function'){const names=new Set([name]);if(params.hp_section)names.add(name+'_'+params.hp_section);if(params.hp_category)names.add(name+'_'+params.hp_category);names.forEach(n=>window.clarity('event',n));sent=true;}}catch(e){}if(window.__jojoHomepageDebug||window.__jojoClarityDebug)console.log('[JOJO HP V2]',name,params);return sent;}
function destination(a){try{const u=new URL(a.getAttribute('href'),location.href);if(u.origin!==location.origin)return '';return /^\/[a-z0-9-]+\/?$/i.test(u.pathname)?u.pathname.replace(/\/$/,''):'';}catch(e){return '';}}
function kind(path){if(path==='/cateringove-sety')return 'sets';if(path==='/catering-na-1-klik')return 'configurator';if(path==='/catering-na-miru')return 'custom_catering';if(/^\/(vanoce|silvestr|vanocni-[a-z-]+)$/.test(path))return 'seasonal';return '';}
function context(el){const strip=el.closest(strips);const root=el.closest(selector);return {hp_section:strip?section(strip):root?section(root):el.closest('#header')?'navigation':'other',...(category(strip)?{hp_category:category(strip)}:{})};}
document.addEventListener('click',e=>{if(!e.isTrusted||!(e.target instanceof Element)||!consent())return;const el=e.target;const a=el.closest('a[href]');const p=context(el),s=p.hp_section;
// Track cart intent, not confirmed addition. events-v1 retains confirmed add_to_cart.
const cart=el.closest('.add-to-cart-button,.btn-cart,[data-testid="buttonAddToCart"],form[action*="addCartItem"] button[type="submit"]');
if(cart&&el.closest(strips)&&!cart.disabled&&cart.getAttribute('aria-disabled')!=='true'){send('homepage_add_to_cart_attempt',p);return;}
if(!a)return;const path=destination(a);let type=kind(path);
if(!type){if(s==='hero'&&a.matches('#jojo-hero-cta,.jojo-btn'))type='hero';else if(s==='category'||a.matches('.jdk-all,.jdk-more'))type='category';else if(a.matches('.jdk-link,.jdk-go')||s==='speciality'||((s==='products'||s==='category_products'||s==='recommended')&&a.closest('.product,.p,[data-micro="product"]')))type='product';else if(s==='party_box')type='hero';else if(s==='navigation'&&path)type='navigation';else if(s==='custom_catering')type='custom_catering';}
if(type)send('homepage_'+type+'_click',Object.assign(p,{hp_target:path||type}));},true);
const seen=new WeakSet();let version=false;
function scan(){if(!consent()||document.visibilityState!=='visible')return;if(!version&&document.getElementById('jojo-layout-v4-style'))version=send('homepage_v2');document.querySelectorAll(selector).forEach(el=>{if(seen.has(el))return;const r=el.getBoundingClientRect();const h=Math.max(0,Math.min(r.bottom,innerHeight)-Math.max(r.top,0));const w=Math.max(0,Math.min(r.right,innerWidth)-Math.max(r.left,0));if(r.height>0&&r.width>0&&h>=Math.min(r.height,innerHeight)*0.5&&w>=r.width*0.5){const p={hp_section:section(el)};const cat=category(el);if(cat)p.hp_category=cat;if(send('homepage_section_view',p))seen.add(el);}});}
// Count horizontal browsing once per category per page, not every scroll frame.
const scrolled=new Set(),positions=new WeakMap();
document.addEventListener('scroll',e=>{const el=e.target;if(!(el instanceof Element)||!consent()||el.scrollWidth<=el.clientWidth+20)return;const strip=el.closest(strips);const cat=category(strip);if(!cat||scrolled.has(cat))return;const prev=positions.has(el)?positions.get(el):0;positions.set(el,el.scrollLeft);if(Math.abs(el.scrollLeft-prev)<24&&Math.abs(el.scrollLeft)<24)return;if(send('homepage_slider_scroll',{hp_section:section(strip),hp_category:cat}))scrolled.add(cat);},true);
setInterval(scan,1000);scan();
})();
