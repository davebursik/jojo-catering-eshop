(function(){
'use strict';
// true = zapnuto, false = vypnuto
const CONFIG = { hero: true, card: true, navigation: true, banner: false };
if(location.pathname !== '/' || window.__jojoSetyHomepageV1) return;
window.__jojoSetyHomepageV1 = true;
const URL = '/cateringove-sety/';
const PHOTO = 'https://cdn.myshoptet.com/usr/eshop.jojocatering.cz/user/shop/orig/289-3_miniburger-1364x1024-pikto.jpg?66a75e3a';
const style=document.createElement('style');
style.textContent=`
.jsh-link,.jsh-link:visited{display:inline-flex;align-items:center;justify-content:center;gap:8px;background:#4c1536;color:#fff!important;padding:12px 20px;border-radius:8px;font-weight:700;text-decoration:none!important;line-height:1.4;white-space:normal;box-sizing:border-box;transition:background .15s}
.jsh-link:hover{background:#713052;color:#fff!important}.jsh-link:focus-visible,.jsh-card:focus-visible,.jsh-nav:focus-visible{outline:3px solid #a76b8b;outline-offset:3px}
.jsh-hero{grid-column:1/-1;margin:12px 0;display:flex;justify-content:flex-start;flex-wrap:wrap}.jsh-hero .jsh-link{border:1px solid #fff9f2}
.jsh-card,.jsh-card:visited{max-width:var(--jojo-content-width,1440px);display:flex;align-items:center;gap:16px;background:#fff9f2;border:1px solid #e8d9e1;border-radius:12px;padding:12px;color:#4c1536!important;text-decoration:none!important;box-sizing:border-box;min-width:0;width:100%;margin:12px auto}.jsh-card:hover{border-color:#4c1536}.jsh-card img{width:100px;height:90px;object-fit:cover;border-radius:8px;flex-shrink:0}.jsh-copy{display:flex;flex-direction:column;gap:4px;min-width:0}.jsh-copy strong{font-size:19px;line-height:1.25}.jsh-copy small{font-size:13px;color:#6b5260}.jsh-new{font-size:10px;font-weight:800;letter-spacing:1px;color:#4c1536}.jsh-arrow{margin-left:auto;font-size:23px}
.jsh-banner{display:flex;align-items:center;gap:24px;background:#fff9f2;border:1px solid #eadce4;border-radius:12px;overflow:hidden;margin:16px auto;width:100%;max-width:var(--jojo-content-width,1440px);box-sizing:border-box;grid-column:1/-1;color:#4c1536}.jsh-banner img{width:32%;height:160px;object-fit:cover}.jsh-banner-copy{flex:1;padding:16px 16px 16px 0}.jsh-banner h2{color:#4c1536;font-size:24px;margin:4px 0 8px}.jsh-banner p{margin:0 0 12px}.jsh-nav{font-weight:700!important}.jsh-navli{list-style:none}
@media(max-width:600px){.jsh-hero .jsh-link{width:100%}.jsh-card img{width:76px;height:76px}.jsh-copy strong{font-size:16px}.jsh-banner{gap:12px}.jsh-banner img{width:30%;height:190px}.jsh-banner h2{font-size:18px}.jsh-banner-copy{padding:12px 10px 12px 0}.jsh-banner .jsh-link{padding:10px 12px;font-size:13px}}
`;
document.head.appendChild(style);
function link(cls,txt){const a=document.createElement('a');a.href=URL;a.className=cls;a.textContent=txt;return a;}
function mount(){
 const hero=document.querySelector('#jojo-hero');
 if(CONFIG.hero&&hero&&!document.getElementById('jsh-hero')){
  const existing=[...hero.querySelectorAll('a[href]')].find(a=>a.pathname.replace(/\/$/,'')===URL.replace(/\/$/,''));
  if(!existing){const actions=[...hero.querySelectorAll('a[href]')].find(a=>a.textContent.trim().length>2 && a.getClientRects().length && !a.querySelector('img'));const wrap=document.createElement('div');wrap.id='jsh-hero';wrap.className='jsh-hero';wrap.append(link('jsh-link','Vybrat cateringový set →'));if(actions && actions.parentElement!==hero && !actions.parentElement.closest('a'))actions.insertAdjacentElement('afterend',wrap);else hero.insertAdjacentElement('afterend',wrap);}
 }
 const cards=document.querySelector('#jojo-karty');
 if(CONFIG.card&&cards&&!document.getElementById('jsh-card')){
  const a=link('jsh-card','');a.id='jsh-card';a.style.gridColumn='1 / -1';a.innerHTML=`<img src="${PHOTO}" alt="Mini bacon burgery JOJO" loading="lazy"><span class="jsh-copy"><span class="jsh-new">NOVINKA</span><strong>Cateringové sety</strong><small>Hotové menu pro 5–30 osob</small><span>Vybrat set</span></span><span class="jsh-arrow" aria-hidden="true">→</span>`;cards.insertAdjacentElement('beforebegin',a);
 }
 if(CONFIG.navigation&&!document.getElementById('jsh-nav')){
  const ul=document.querySelector('#navigation .navigation-in > ul, #navigation > ul, #navigation .menu-level-1');
  if(ul&&ul.tagName==='UL'&&![...ul.querySelectorAll('a[href]')].some(a=>a.pathname.replace(/\/$/,'')===URL.replace(/\/$/,''))){const li=document.createElement('li');li.id='jsh-nav';li.className='jsh-navli';li.append(link('jsh-nav','Cateringové sety'));ul.append(li);}
 }
 if(CONFIG.banner&&!document.getElementById('jsh-banner')){
  const anchor=document.querySelector('#jojo-karty, #jojo-cat-nav, #jojo-hero');
  if(anchor){const b=document.createElement('section');b.id='jsh-banner';b.className='jsh-banner';b.innerHTML=`<img src="${PHOTO}" alt="Mini bacon burgery JOJO" loading="lazy"><div class="jsh-banner-copy"><span class="jsh-new">NOVINKA · 15 CATERINGOVÝCH SETŮ</span><h2>Občerstvení na celou akci? Máme vyřešeno.</h2><p>Oslavy, firemní akce i party. Vyberte menu pro 5 až 30 osob.</p></div>`;b.lastElementChild.append(link('jsh-link','Prohlédnout cateringové sety →'));anchor.insertAdjacentElement('afterend',b);}
 }
}
function start(){mount();let pending=false;const observer=new MutationObserver(()=>{if(!pending){pending=true;requestAnimationFrame(()=>{pending=false;mount();});}});observer.observe(document.body,{childList:true,subtree:true});setTimeout(()=>observer.disconnect(),20000);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
