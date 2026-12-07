(function () {
  'use strict';
  // V1: opt-in, read-only prototype. Never replaces or writes to Applypark.
  const KEY = 'jojoCalendarPreviewV1';
  if (!/^\/objednavka\/krok-1\/?$/.test(location.pathname)) return;
  try { if (sessionStorage.getItem(KEY) !== '1') return; } catch (_) { return; }
  if (window.__jojoCalendarPreviewV1) return;
  window.__jojoCalendarPreviewV1 = true;
  const days = ['Neděle','Pondělí','Úterý','Středa','Čtvrtek','Pátek','Sobota'];
  const months = ['ledna','února','března','dubna','května','června','července','srpna','září','října','listopadu','prosince'];
  const slots = Array.from({length:12}, (_,i) => String(i+8).padStart(2,'0')+':00 - '+String(i+9).padStart(2,'0')+':00');
  function rules(now, blocked) {
    const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Prague',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',hourCycle:'h23'}).formatToParts(now).map(x=>[x.type,x.value]));
    const start = new Date(Date.UTC(+p.year,+p.month-1,+p.day+(+p.hour<10?1:2)));
    const denied = new Set(blocked);
    const iso = d=>d.toISOString().slice(0,10);
    function allowed(v) {
      if(!/^\d{4}-\d{2}-\d{2}$/.test(v)) return false;
      const d=new Date(v+'T00:00:00Z');
      return !isNaN(d)&&iso(d)===v&&d>=start&&!denied.has(v);
    }
    function next(n){const out=[];const d=new Date(start);for(let i=0;i<3660&&out.length<n;i++,d.setUTCDate(d.getUTCDate()+1)){if(allowed(iso(d)))out.push(iso(d));}return out;}
    return {allowed,next};
  }
  function currentRules(){return rules(new Date(),typeof datesToDisable!=='undefined'&&Array.isArray(datesToDisable)?datesToDisable:[]);}
  function label(v){const d=new Date(v+'T00:00:00Z');return days[d.getUTCDay()]+' '+d.getUTCDate()+'. '+months[d.getUTCMonth()];}
  function start(){
    if(document.getElementById('jojo-calendar-preview-v1'))return;
    const root=document.createElement('section');root.id='jojo-calendar-preview-v1';root.setAttribute('data-clarity-mask','true');
    const style=document.createElement('style');style.textContent=`
#jojo-calendar-preview-v1{--wine:#4c1536;box-sizing:border-box;max-width:760px;margin:20px auto;padding:20px;border:2px dashed #b48b52;border-radius:16px;background:#fff;color:var(--wine);font:inherit}
#jojo-calendar-preview-v1 *{box-sizing:border-box}#jojo-calendar-preview-v1 h3{margin:8px 0 16px;color:var(--wine);font-size:23px}#jojo-calendar-preview-v1 p{margin:10px 0}#jojo-calendar-preview-v1 .jc-test{font-size:12px;font-weight:700;color:#79501e;background:#fff4db;padding:8px;border-radius:8px}#jojo-calendar-preview-v1 .jc-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin:8px 0 16px}#jojo-calendar-preview-v1 button{font:inherit;cursor:pointer;color:var(--wine);background:#fff;border:1px solid #e3d5de;border-radius:9px;padding:12px 6px;min-height:44px;white-space:normal}#jojo-calendar-preview-v1 button[aria-pressed=true]{background:var(--wine);color:#fff;border-color:var(--wine)}#jojo-calendar-preview-v1 button:disabled{opacity:.45;cursor:not-allowed}#jojo-calendar-preview-v1 button:focus-visible,#jojo-calendar-preview-v1 input:focus-visible{outline:2px solid #a47791;outline-offset:2px}#jojo-calendar-preview-v1 input{display:block;width:100%;padding:10px;margin:8px 0 16px;border:1px solid #e3d5de;border-radius:8px}#jojo-calendar-preview-v1 .jc-summary{padding:12px;background:#faf4f8;border-radius:8px;white-space:pre-line}#jojo-calendar-preview-v1 .jc-error{color:#a12727}#jojo-calendar-preview-v1 .jc-close{float:right;padding:4px 10px;min-height:32px}#jojo-calendar-preview-v1 .jc-help{font-size:12px;color:#65545e}@media(max-width:600px){#jojo-calendar-preview-v1{margin:12px 0;padding:12px}#jojo-calendar-preview-v1 .jc-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
`;document.head.append(style);
    root.innerHTML='<button type="button" class="jc-close">Ukončit test</button><div class="jc-test">TEST – neovlivňuje skutečnou objednávku</div><h3 class="jc-heading"></h3><b>Nejbližší dostupné termíny</b><div class="jc-grid jc-days"></div><label>Jiný termín<input class="jc-date" type="date"></label><b class="jc-time-label">Čas</b><div class="jc-grid jc-times"></div><p class="jc-help">Objednávky na následující den přijímáme do 10:00.</p><p class="jc-error" role="alert"></p><p class="jc-summary" aria-live="polite"></p>';
    const old=document.querySelector('#aDate');const anchor=old&&old.closest('.co-delivery-method');
    if(anchor)anchor.insertAdjacentElement('afterend',root);else (document.querySelector('#content')||document.body).append(root);
    const q=s=>root.querySelector(s);let date='',time='',timer;
    function update(){
      const r=currentRules(), next=r.next(4), pickup=!!document.querySelector('#shippingId-4:checked,input[name="shippingId"][data-code="personal-collection"]:checked');
      if(date&&!r.allowed(date)){date='';time='';q('.jc-error').textContent='Tento termín již není dostupný. Vyberte jiný.';}
      q('.jc-heading').textContent=pickup?'Kdy si objednávku vyzvednete?':'Kdy si přejete objednávku doručit?';
      q('.jc-time-label').textContent=pickup?'Čas vyzvednutí':'Čas doručení';
      q('.jc-date').min=next[0]||'';q('.jc-date').value=date;
      q('.jc-days').replaceChildren(...next.map(v=>button(label(v),date===v,()=>choose(v))));
      q('.jc-times').replaceChildren(...slots.map(v=>{const b=button(v,time===v,()=>{time=v;update();});b.disabled=!date;return b;}));
      q('.jc-summary').textContent=date?(time?'Vybraný termín: '+label(date)+' · '+time+'\nTestovací formát poznámky: '+remark(date,time):'Vyberte čas.'):'Nejdříve vyberte datum.';
    }
    function remark(v,t){const d=new Date(v+'T00:00:00Z');return 'Zvolené datum: '+days[d.getUTCDay()]+': '+d.getUTCDate()+'.'+(d.getUTCMonth()+1)+'.'+d.getUTCFullYear()+', Na čas: '+t;}
    function button(text,active,fn){const b=document.createElement('button');b.type='button';b.textContent=text;b.setAttribute('aria-pressed',String(active));b.addEventListener('click',fn);return b;}
    function choose(v){if(!currentRules().allowed(v)){q('.jc-error').textContent='Tento den není dostupný. Vyberte jiný.';q('.jc-date').value=date;return;}if(date!==v)time='';date=v;q('.jc-error').textContent='';update();}
    q('.jc-date').addEventListener('change',e=>choose(e.target.value));
    const shipping=e=>{if(e.target.name==='shippingId')update();};document.addEventListener('change',shipping);
    q('.jc-close').addEventListener('click',()=>{clearInterval(timer);document.removeEventListener('change',shipping);root.remove();style.remove();try{sessionStorage.removeItem(KEY);}catch(_){}delete window.__jojoCalendarPreviewV1;});
    update();timer=setInterval(update,60000);console.info('[JOJO Calendar V1] Izolovaný test aktivní.');
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
