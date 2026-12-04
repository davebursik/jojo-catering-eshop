/* JOJO Minimal V1 — reversible homepage presentation only */
(function(){'use strict';
function init(){
 if(!document.body.classList.contains('in-index')||document.getElementById('jojo-minimal-style'))return;
 const style=document.createElement('style');style.id='jojo-minimal-style';style.textContent=`
 body.in-index.jojo-minimal #jojo-speciality,body.in-index.jojo-minimal [id^="jojo-kat-"]{display:none!important}
 body.in-index.jojo-minimal #jojo-banner-party-bedynka{display:none!important}
 body.in-index.jojo-minimal #jojo-hero .jojo-hero{background:#fff9f2!important;box-shadow:none!important;border:0!important;padding:24px!important;gap:24px!important}
 body.in-index.jojo-minimal #jojo-hero .jojo-mos{min-height:0!important;height:220px!important;aspect-ratio:auto!important;grid-template-rows:repeat(2,minmax(0,1fr))!important}
 body.in-index.jojo-minimal #jojo-hero .jojo-hl{font-size:clamp(24px,3vw,36px)!important;margin:8px 0!important}
 body.in-index.jojo-minimal #jojo-hero .jojo-why{display:none!important}
 body.in-index.jojo-minimal #jojo-cat-nav .jojo-csub,body.in-index.jojo-minimal #jojo-cat-nav .jojo-cat-hint{display:none!important}
 body.in-index.jojo-minimal #jojo-karty .jdk-card{box-shadow:none!important}
 body.in-index.jojo-minimal #jojo-karty .jdk-card:nth-child(n+9){display:none!important}
 body.in-index.jojo-minimal #jojo-catering-sety:not(.jm-expanded) .jcs-track,body.in-index.jojo-minimal #jojo-catering-sety:not(.jm-expanded) .jcs-arrows,body.in-index.jojo-minimal #jojo-catering-sety .jcs-foot{display:none!important}
 body.in-index.jojo-minimal #jojo-catering-sety:not(.jm-expanded) .jcs-heading{display:none!important}
 body.in-index.jojo-minimal #jojo-catering-sety{box-sizing:border-box!important;width:var(--jojo-real-width,100%)!important;max-width:calc(100% - 24px)!important;margin:18px auto!important;padding:0!important;background:none!important;min-width:0!important}
 #jojo-minimal-set-toggle{display:flex;align-items:center;gap:18px;width:100%;box-sizing:border-box;background:#fff9f2;border:1px solid #eee4e6;border-radius:14px;padding:14px;text-align:left;color:#4c1536;font:inherit;cursor:pointer;margin-bottom:12px}
 #jojo-minimal-set-toggle img{width:112px;height:86px;object-fit:cover;border-radius:9px;flex:none}#jojo-minimal-set-toggle span{flex:1;min-width:0}#jojo-minimal-set-toggle strong{display:block;font-size:21px;line-height:1.2}#jojo-minimal-set-toggle small{display:block;font-size:13px;margin-top:5px;color:#66545e}#jojo-minimal-set-toggle b{font-size:24px;flex:none}#jojo-minimal-set-toggle:focus-visible{outline:2px solid #4c1536;outline-offset:3px}
 body.in-index.jojo-minimal #jojo-catering-na-miru .jcm-card{grid-template-columns:1fr!important;background:#fff!important;border:1px solid #eee4e6!important;box-shadow:none!important}body.in-index.jojo-minimal #jojo-catering-na-miru .jcm-photo,body.in-index.jojo-minimal #jojo-catering-na-miru .jcm-occasions{display:none!important}body.in-index.jojo-minimal #jojo-catering-na-miru .jcm-copy{padding:20px!important}body.in-index.jojo-minimal #jojo-catering-na-miru .jcm-title{font-size:24px!important}body.in-index.jojo-minimal #jojo-catering-na-miru .jcm-title br{display:none}body.in-index.jojo-minimal #jojo-catering-na-miru .jcm-desc{max-width:75ch!important}
 @media(max-width:767px){body.in-index.jojo-minimal #jojo-hero .jojo-hero{padding:14px!important;gap:12px!important}body.in-index.jojo-minimal #jojo-hero .jojo-mos{height:120px!important}body.in-index.jojo-minimal #jojo-hero .jojo-hl{font-size:24px!important}body.in-index.jojo-minimal #jojo-karty .jdk-card{flex-basis:58vw!important;max-width:240px!important}body.in-index.jojo-minimal #jojo-catering-sety{max-width:calc(100% - 16px)!important}#jojo-minimal-set-toggle{gap:12px;padding:10px}#jojo-minimal-set-toggle img{width:78px;height:78px}#jojo-minimal-set-toggle strong{font-size:17px}}
 `;document.head.append(style);
 let pending=false;
 function apply(){pending=false;const hero=document.getElementById('jojo-hero'),cat=document.getElementById('jojo-cat-nav'),featured=document.getElementById('jojo-karty');if(!hero||!cat||!featured||!featured.querySelector('.jdk-card'))return;
 document.body.classList.add('jojo-minimal');
 const cta=hero.querySelector('#jojo-hero-cta');if(cta&&!cta.dataset.jm){cta.dataset.jm='1';cta.setAttribute('href','/nabidka/');cta.addEventListener('click',function(e){e.preventDefault();e.stopImmediatePropagation();location.assign('/nabidka/');},true);}
 const set=document.getElementById('jojo-catering-sety'),contact=document.getElementById('jojo-catering-na-miru');
 if(set&&set.querySelector('.jcs-card')&&!set.querySelector('#jojo-minimal-set-toggle')){const b=document.createElement('button');b.type='button';b.id='jojo-minimal-set-toggle';b.setAttribute('aria-expanded','false');const photo=set.querySelector('.jcs-card img');if(photo){const img=document.createElement('img');img.src=photo.src;img.alt='';b.append(img);}const copy=document.createElement('span');copy.innerHTML='<strong>Catering bez starostí</strong><small>Hotové sety, které si upravíte podle sebe.</small>';b.append(copy);const arrow=document.createElement('b');arrow.textContent='+';arrow.setAttribute('aria-hidden','true');b.append(arrow);b.addEventListener('click',()=>{const open=set.classList.toggle('jm-expanded');b.setAttribute('aria-expanded',String(open));arrow.textContent=open?'−':'+';});set.prepend(b);}
 // Only reorder siblings: preserve original layout containers and native product handlers.
 if(set&&set.parentElement===featured.parentElement&&featured.nextElementSibling!==set)featured.after(set);
 const last=set&&set.parentElement===featured.parentElement?set:featured;
 if(contact&&contact.parentElement===last.parentElement&&last.nextElementSibling!==contact)last.after(contact);
 }
 function schedule(){if(!pending){pending=true;requestAnimationFrame(apply);}}
 const observer=new MutationObserver(schedule);observer.observe(document.body,{childList:true,subtree:true});schedule();setTimeout(()=>{observer.disconnect();apply();},20000);
}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
