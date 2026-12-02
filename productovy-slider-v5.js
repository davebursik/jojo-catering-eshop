(function(){
'use strict';
if(location.pathname!=='/' || window.__jojoSliderV5) return;
window.__jojoSliderV5=true;
const config=[
 {match:'slané koláčky',tag:'SLANÉ SPECIALITY',title:'Malé dobroty. Velká oslava.',copy:'Drobné pohoštění, které potěší každou návštěvu.'},
 {match:'kuřecí rarášci',tag:'OBLÍBENÉ POHOŠTĚNÍ',title:'Křupavé štěstí.',copy:'Kuřecí rarášci s domácími dipy.'},
 {match:'bezlepková roláda',tag:'SLADKÉ POTĚŠENÍ',title:'Život chutná sladce.',copy:'Sladká tečka pro vaše výjimečné chvíle.'}
];
const norm=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/\s+/g,' ').trim();
const el=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt)n.textContent=txt;return n;};
function collect(doc){return [...doc.querySelectorAll('.product, .products-block .p, [data-micro="product"]')].map(p=>{const a=p.querySelector('a.name, a[data-testid="productCardName"], .name a, a[data-micro="url"]');const im=p.querySelector('a.image img, img');if(!a||!im)return null;const src=im.getAttribute('data-src')||im.getAttribute('data-original')||im.getAttribute('src');if(!src||src.startsWith('data:'))return null;try{const url=new URL(a.getAttribute('href'),location.origin),img=new URL(src,location.origin);if(url.origin!==location.origin||!/^https?:$/.test(img.protocol))return null;return {name:a.textContent.trim(),url:url.href,img:img.href};}catch(e){return null;}}).filter(Boolean);}
function mount(){if(document.getElementById('jojo-speciality'))return true;const products=collect(document);const slides=config.map(c=>{const p=products.find(p=>norm(p.name).includes(norm(c.match)));return p?{...c,...p}:null;}).filter(Boolean);if(slides.length<2)return false;
const anchor=[...document.querySelectorAll('.products-block')].filter(e=>e.querySelector('.product,.p')).pop();if(!anchor)return false;
const style=el('style');style.textContent=`
#jojo-speciality{--wine:#4c1536;--soft:#fff9f2;margin:24px auto;color:var(--wine);font-family:inherit;width:100%;max-width:100%;min-width:0;box-sizing:border-box;clear:both}
#jojo-speciality *{box-sizing:border-box}
#jojo-speciality .js-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;gap:12px}
#jojo-speciality .js-head h2{margin:0;color:var(--wine);font-family:inherit;font-size:clamp(20px,2.4vw,29px);line-height:1.2;font-weight:700}
#jojo-speciality .js-panel{display:grid;grid-template-columns:minmax(0,46fr) minmax(0,54fr);background:var(--soft);border:1px solid #eee3da;border-radius:12px;overflow:hidden;position:relative;text-decoration:none!important;color:var(--wine)!important;min-height:260px}
#jojo-speciality .js-copy{padding:clamp(20px,3vw,40px);display:flex;flex-direction:column;justify-content:center;align-items:flex-start;gap:12px;min-width:0}
#jojo-speciality .js-tag{font-size:11px;letter-spacing:1.5px;font-weight:700;color:var(--wine)}
#jojo-speciality .js-title{font-family:inherit;font-size:clamp(27px,3.2vw,45px);line-height:1.08;letter-spacing:-.035em;color:var(--wine);margin:0;font-weight:700;overflow-wrap:break-word}
#jojo-speciality p{color:#65545e;margin:0;font-size:15px;line-height:1.55}
#jojo-speciality .js-cta{display:inline-flex;align-items:center;justify-content:center;background:var(--wine)!important;color:#fff!important;padding:12px 20px;border:0;border-radius:var(--jojo-button-radius,6px);font-weight:600;font-size:14px;margin-top:4px;white-space:normal;line-height:1.3}
#jojo-speciality .js-image{position:relative;min-height:260px;overflow:hidden;background:#eee3da}
#jojo-speciality .js-image img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;transition:transform .35s ease}
@media(hover:hover){#jojo-speciality .js-panel:hover img{transform:scale(1.025)}}
#jojo-speciality .js-nav{display:flex;justify-content:center;align-items:center;gap:4px;margin-top:6px}
#jojo-speciality button{font:inherit;cursor:pointer;color:var(--wine);background:transparent;border:0;border-radius:6px;padding:8px;text-align:center;min-width:0;line-height:1}
#jojo-speciality .js-tab{width:34px;height:36px;display:grid;place-items:center}
#jojo-speciality .js-tab span{display:none}
#jojo-speciality .js-tab i{display:block;width:8px;height:8px;border-radius:8px;background:#d8c8d1;transition:width .2s}
#jojo-speciality .js-tab[aria-current=true] i{width:24px;background:var(--wine)}
#jojo-speciality .js-controls{display:flex;gap:5px;align-items:center;flex-shrink:0}
#jojo-speciality .js-controls button{border:1px solid #e8dce3;background:#fff;width:36px;height:36px;padding:0;font-size:20px}
#jojo-speciality a:focus-visible,#jojo-speciality button:focus-visible{outline:2px solid var(--wine);outline-offset:3px}
@media(max-width:767px){#jojo-speciality{margin:18px auto}#jojo-speciality .js-panel{grid-template-columns:minmax(0,1fr);min-height:0}#jojo-speciality .js-image{grid-row:1;min-height:0;aspect-ratio:16/9}#jojo-speciality .js-copy{padding:20px;gap:10px}#jojo-speciality .js-title{font-size:clamp(25px,6vw,34px)}#jojo-speciality .js-head h2{font-size:20px}#jojo-speciality .js-controls button{width:32px;height:36px}}
#jojo-speciality .js-track{position:relative;min-width:0}
#jojo-speciality .js-controls{position:absolute;inset:0;pointer-events:none;display:block}
#jojo-speciality .js-controls button{pointer-events:auto;position:absolute;top:50%;transform:translateY(-50%);width:44px;height:44px;border-radius:50%;display:grid;place-items:center;background:#fff;color:var(--wine);border:1px solid #e8dce3;box-shadow:0 2px 12px #4c15361a;padding:0}
#jojo-speciality .js-prev{left:10px}#jojo-speciality .js-next{right:10px}
#jojo-speciality .js-copy{padding-left:clamp(64px,6vw,84px)}
#jojo-speciality .js-controls button:hover{background:var(--wine);color:#fff}
#jojo-speciality .js-pause{font-size:13px;width:32px;height:36px;color:var(--wine)}
@media(max-width:767px){#jojo-speciality .js-controls{height:auto;aspect-ratio:16/9;bottom:auto}#jojo-speciality .js-controls button{width:42px;height:42px}#jojo-speciality .js-copy{padding:20px}}
@media(prefers-reduced-motion:reduce){#jojo-speciality *{transition:none!important}}
`;document.head.append(style);
const root=el('section');root.id='jojo-speciality';const sample=document.querySelector('.products-block .btn-primary, .products-block .btn-cart');if(sample){const c=getComputedStyle(sample);root.style.setProperty('--jojo-button-radius',c.borderRadius);}root.setAttribute('aria-label','Jojo speciality');const controls=el('div','js-controls'),panel=el('a','js-panel'),nav=el('div','js-nav');const track=el('div','js-track');track.append(panel,controls);root.append(track,nav);anchor.insertAdjacentElement('afterend',root);
let index=0,timer,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,hover=false,focus=false;
function button(parent,txt,label,fn,cls){const b=el('button',cls,txt);b.type='button';b.setAttribute('aria-label',label);b.addEventListener('click',fn);parent.append(b);return b;}
const tabs=slides.map((s,i)=>{const b=button(nav,'','Zobrazit '+s.name,()=>go(i),'js-tab');b.append(el('span','',s.tag),el('i'));return b;});
const prev=button(controls,'','Předchozí produkt',()=>go(index-1),'js-prev');const next=button(controls,'','Další produkt',()=>go(index+1),'js-next');[prev,next].forEach((b,i)=>{b.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+(i?'M9 5l7 7-7 7':'M15 5l-7 7 7 7')+'"/></svg>';});const pause=button(nav,paused?'▶':'Ⅱ',paused?'Spustit střídání':'Pozastavit střídání',()=>{paused=!paused;pause.textContent=paused?'▶':'Ⅱ';pause.setAttribute('aria-label',paused?'Spustit střídání':'Pozastavit střídání');schedule();},'js-pause');
function render(){const s=slides[index],copy=el('div','js-copy'),image=el('div','js-image'),img=el('img');img.src=s.img;img.alt=s.name;img.decoding='async';img.loading='lazy';image.append(img);copy.append(el('span','js-tag',s.tag),el('h3','js-title',s.title),el('p','',s.copy),el('span','js-cta btn btn-primary','Prohlédnout produkt →'));panel.href=s.url;panel.replaceChildren(copy,image);tabs.forEach((b,i)=>b.setAttribute('aria-current',String(i===index)));}
function schedule(){clearInterval(timer);if(!paused&&!hover&&!focus&&!document.hidden)timer=setInterval(()=>go(index+1,false),7000);}
function go(i,manual=true){index=(i+slides.length)%slides.length;render();if(manual)schedule();}
root.addEventListener('mouseenter',()=>{hover=true;schedule()});root.addEventListener('mouseleave',()=>{hover=false;schedule()});root.addEventListener('focusin',()=>{focus=true;schedule()});root.addEventListener('focusout',e=>{if(!root.contains(e.relatedTarget)){focus=false;schedule()}});document.addEventListener('visibilitychange',schedule);render();schedule();return true;
}
function init(){if(mount())return;let attempts=0;const t=setInterval(()=>{if(mount()||++attempts>=20){clearInterval(t);if(!document.getElementById('jojo-speciality'))console.warn('[Jojo Slider V5] Nedostatek produktů nebo chybí produktová sekce.');}},500);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
