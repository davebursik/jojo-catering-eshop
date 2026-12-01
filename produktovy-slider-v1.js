(function(){
'use strict';
if(window.__jojoProductSlider || location.pathname !== '/') return;
window.__jojoProductSlider=true;
const config=[
 {match:'Párty bedýnka PREMIUM', tag:'POHOŠTĚNÍ BEZ STAROSTÍ', title:'Oslava ve velkém stylu', copy:'Výběrové šunky, sýry a další dobroty na jeden stůl.'},
 {match:'Kuřecí rarášci s domácími dipy',tag:'OBLÍBENÉ POHOŠTĚNÍ',title:'Křupavá radost pro všechny',copy:'Šťavnaté kuřecí kousky se dvěma domácími dipy.'},
 {match:'Bezlepková roláda',tag:'SLADKÁ TEČKA',title:'Každá oslava si zaslouží dezert',copy:'Jemný korpus, mascarpone a svěží ovoce.'}
];
const norm=s=>s.trim().replace(/\s+/g,' ').toLowerCase();
function init(){
 const cards=[...document.querySelectorAll('.product, .products-block .p, [data-micro="product"]')];
 const slides=config.map(c=>{for(const p of cards){const a=p.querySelector('a.name, a[data-testid="productCardName"], a[data-micro="url"], .name a');if(!a||norm(a.textContent)!==norm(c.match))continue;const im=p.querySelector('a.image img, img'),price=p.querySelector('.price-final strong, .price-final');if(!im||!price)continue;const src=im.getAttribute('data-src')||im.getAttribute('src');if(!src)continue;return {...c,url:a.href,img:new URL(src,location.href).href,price:price.textContent.trim()};}return null;}).filter(Boolean);
 if(slides.length!==3){console.warn('[Jojo Slider] Nenalezeny všechny tři produkty',slides.length);return;}
 const anchor=[...document.querySelectorAll('.products-block')].filter(e=>e.querySelector('.product, .p')).pop();
 if(!anchor||!anchor.parentElement){console.warn('[Jojo Slider] Chybí místo pro vložení');return;}
 const css=document.createElement('style');css.textContent=`#jojo-product-slider{--wine:#4c1536;position:relative;margin:36px 0;max-width:100%;font-family:inherit;color:var(--wine)}#jojo-product-slider *{box-sizing:border-box}#jojo-product-slider .jps-panel{display:grid;grid-template-columns:46% 54%;min-height:320px;background:#f7f0f4;border-radius:14px;overflow:hidden}#jojo-product-slider .jps-copy{padding:42px 38px;display:flex;flex-direction:column;justify-content:center;align-items:flex-start;gap:12px}#jojo-product-slider .jps-tag{font-size:11px;letter-spacing:1.6px;font-weight:700}#jojo-product-slider h2{font-size:clamp(25px,3vw,42px);line-height:1.1;margin:0;color:var(--wine)}#jojo-product-slider p{margin:0;color:#51454c;font-size:15px}#jojo-product-slider .jps-photo{width:100%;height:100%;min-height:320px;object-fit:cover;display:block}#jojo-product-slider .jps-action{display:inline-flex;align-items:center;gap:14px;background:var(--wine);color:white!important;padding:12px 19px;border-radius:7px;text-decoration:none;font-weight:700}#jojo-product-slider .jps-controls{display:flex;align-items:center;justify-content:center;gap:12px;margin:12px 0}#jojo-product-slider button{font:inherit;cursor:pointer;border:1px solid #dfd1da;background:white;color:var(--wine);border-radius:50%;width:34px;height:34px;padding:0}#jojo-product-slider .jps-dot{width:12px;height:12px;background:#e4d6df}#jojo-product-slider .jps-dot[aria-current=true]{background:var(--wine)}#jojo-product-slider button:focus-visible,#jojo-product-slider a:focus-visible{outline:2px solid var(--wine);outline-offset:3px}@media(max-width:650px){#jojo-product-slider .jps-panel{grid-template-columns:1fr}#jojo-product-slider .jps-photo{grid-row:1;height:210px;min-height:0}#jojo-product-slider .jps-copy{padding:24px;min-height:240px}}`;document.head.append(css);
 const root=document.createElement('section');root.id='jojo-product-slider';root.setAttribute('aria-label','Tipy na pohoštění');root.setAttribute('aria-roledescription','karusel');
 const panel=document.createElement('div');panel.className='jps-panel';const controls=document.createElement('div');controls.className='jps-controls';root.append(panel,controls);anchor.insertAdjacentElement('afterend',root);
 let index=0, timer, paused=false,hover=false,focus=false;const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 function el(tag,cls,txt){const n=document.createElement(tag);if(cls)n.className=cls;if(txt)n.textContent=txt;return n;}
 function button(txt,label,fn,cls){const b=el('button',cls,txt);b.type='button';b.setAttribute('aria-label',label);b.addEventListener('click',fn);controls.append(b);return b;}
 function render(){const s=slides[index],copy=el('div','jps-copy');copy.append(el('span','jps-tag',s.tag),el('h2','',s.title),el('p','',s.copy),el('strong','',s.match+' · '+s.price));const a=el('a','jps-action','Prohlédnout nabídku →');a.href=s.url;copy.append(a);const im=el('img','jps-photo');im.src=s.img;im.alt=s.match;panel.replaceChildren(copy,im);dots.forEach((d,i)=>d.setAttribute('aria-current',String(i===index)));}
 function schedule(){clearInterval(timer);if(!paused&&!hover&&!focus&&!reduced&&!document.hidden)timer=setInterval(()=>go(index+1,false),6500);}
 function go(i,manual=true){index=(i+slides.length)%slides.length;render();if(manual)schedule();}
 button('‹','Předchozí produkt',()=>go(index-1));const dots=slides.map((s,i)=>button('','Zobrazit '+s.match,()=>go(i),'jps-dot'));button('›','Další produkt',()=>go(index+1));const pause=button('Ⅱ','Pozastavit střídání',()=>{paused=!paused;pause.textContent=paused?'▶':'Ⅱ';pause.setAttribute('aria-label',paused?'Spustit střídání':'Pozastavit střídání');schedule();});if(reduced)pause.hidden=true;
 root.addEventListener('mouseenter',()=>{hover=true;schedule()});root.addEventListener('mouseleave',()=>{hover=false;schedule()});root.addEventListener('focusin',()=>{focus=true;schedule()});root.addEventListener('focusout',e=>{if(!root.contains(e.relatedTarget)){focus=false;schedule()}});document.addEventListener('visibilitychange',schedule);render();schedule();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
