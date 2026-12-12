
/* JOJO fakturacni adresa V1 — testovaci verze, pouze krok 2.
 * Samostatne naseptavani, bez zmen dopravy, kosiku a povinnosti poli. */
(() => {
  'use strict';
  if (!/^\/objednavka\/krok-2\/?$/i.test(location.pathname)) return;
  if (window.__jojoBillingAddressV1) return;
  window.__jojoBillingAddressV1 = true;
  // Verejny klientsky klic pouzivany v mapy-v32.js; omezit na domeny JOJO v Mapy.com.
  const API_KEY = 'F5w5TlZz8C5HDhk2SSRklbiv242GQ4jH-sBiPOxuEBY';
  const IDS = {street:'billStreet', house:'billHouseNumber', city:'billCity', district:'billDistrict', zip:'billZip'};
  const ROOT = 'jojo-billing-address-v1';
  const DEFAULT = 'Vyberte adresu z nabídky nebo vyplňte údaje ručně.';
  const $ = id => document.getElementById(id);
  const clean = v => typeof v === 'string' ? v.trim() : '';
  const zipFormat = v => { const s = clean(v).replace(/\s/g,''); return /^\d{5}$/.test(s) ? s.slice(0,3)+' '+s.slice(3) : ''; };
  function components(item) {
    const rs = Array.isArray(item?.regionalStructure) ? item.regionalStructure : [];
    const get = type => clean(rs.find(x => x.type === 'regional.'+type)?.name);
    const country = rs.find(x => x.type === 'regional.country');
    if (item?.type !== 'regional.address' || (country?.isoCode && country.isoCode.toUpperCase() !== 'CZ')) return null;
    const street = get('street');
    const house = get('address');
    const municipality = get('municipality');
    const part = get('municipality_part');
    if (!house || !municipality) return null;
    // Cast obce muze byt pro adresu bez ulice podstatna; nic nevymyslime.
    const city = !street && part && part !== municipality ? `${part}, ${municipality}` : municipality;
    const regions = rs.filter(x => x.type === 'regional.region');
    const district = regions.length >= 2 ? clean(regions[0].name) : '';
    return {street,house,city,district,zip:zipFormat(item.zip)};
  }
  function sameAddress(a,b) {
    const ac=components(a),bc=components(b);
    if (!ac || !bc || !['street','house','city'].every(k=>ac[k]===bc[k])) return false;
    const p=a.position,q=b.position;
    return !!p && !!q && [p.lat,p.lon,q.lat,q.lon].every(Number.isFinite) && Math.abs(p.lat-q.lat)<0.00002 && Math.abs(p.lon-q.lon)<0.00002;
  }
  async function request(method,query,signal) {
    const url = new URL('https://api.mapy.cz/v1/'+method);
    Object.entries({query,lang:'cs',limit:'6',type:'regional.address',locality:'cz',apikey:API_KEY}).forEach(([k,v])=>url.searchParams.set(k,v));
    const response = await fetch(url.toString(),{signal,credentials:'omit',cache:'no-store'});
    if (!response.ok) throw new Error('HTTP '+response.status);
    const data=await response.json();
    return Array.isArray(data.items)?data.items:[];
  }
  function currentFields() {
    const f = Object.fromEntries(Object.entries(IDS).map(([k,id])=>[k,$(id)]));
    if (Object.values(f).some(el=>!el || !el.closest('.co-billing-address'))) return null;
    return f;
  }
  function mount() {
    if ($(ROOT)) return;
    const f=currentFields(), group=f?.street.closest('.form-group');
    if (!group || !group.parentElement || !f.street.closest('fieldset')) return;
    if (!$('jojo-billing-address-v1-css')) {
      const style=document.createElement('style'); style.id='jojo-billing-address-v1-css';
      style.textContent=`
#${ROOT}{grid-column:1/-1!important;min-width:0;max-width:100%;margin:0 0 18px;font:inherit;color:#333;box-sizing:border-box}
#${ROOT} *{box-sizing:border-box}
#${ROOT} .jb-label{display:block;font-weight:700;font-size:14px;margin:0 0 7px;color:#4c1536}
#${ROOT} .jb-search{display:flex;align-items:center;gap:11px;border:1px solid #d9c8d2;border-radius:9px;padding:0 13px;background:#fff;min-height:48px}
#${ROOT} .jb-search:focus-within{border-color:#4c1536;box-shadow:0 0 0 2px #4c15361a}
#${ROOT} .jb-search svg{flex:none;color:#4c1536}
#${ROOT} input.jb-input{display:block;flex:1;min-width:0;width:100%;border:0!important;box-shadow:none!important;outline:0!important;background:transparent!important;padding:12px 0!important;margin:0!important;font:inherit;font-size:16px;line-height:24px;color:#222;height:auto!important}
#${ROOT} .jb-clear{border:0;background:transparent;font-size:23px;line-height:1;color:#765c6b;cursor:pointer;padding:7px}
#${ROOT} .jb-list{margin:5px 0 0;border:1px solid #e8dce3;border-radius:9px;background:#fff;max-height:270px;overflow:auto;box-shadow:0 5px 20px #4c15360d}
#${ROOT} [hidden]{display:none!important}
#${ROOT} .jb-option{display:block;width:100%;padding:11px 14px;cursor:pointer;border-bottom:1px solid #f0e8ed;line-height:1.35;overflow-wrap:anywhere}
#${ROOT} .jb-option:last-child{border-bottom:0}
#${ROOT} .jb-option:hover,#${ROOT} .jb-option[aria-selected=true]{background:#faf4f7}
#${ROOT} .jb-option strong{display:block;font-size:14px;color:#4c1536}
#${ROOT} .jb-option small{display:block;font-size:12px;color:#6d6068;margin-top:3px}
#${ROOT} .jb-meta{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:5px 12px;margin-top:7px;font-size:12px;color:#71616a;line-height:1.45}
#${ROOT} .jb-brand{display:inline-flex;align-items:center;gap:7px;flex-wrap:wrap;font-size:10px;color:#71616a}
#${ROOT} .jb-brand img{display:block;height:13px;width:auto;max-width:none}
#${ROOT} .jb-brand a{color:inherit;text-decoration:underline}
#${ROOT} .jb-status[data-state=success]{color:#267044}
#${ROOT} .jb-status[data-state=notice]{color:#805724}
.jojo-billing-optional{font-weight:400;color:#735e68}
@media(max-width:767px){#${ROOT}{margin-bottom:15px}#${ROOT} .jb-meta{font-size:12px}#${ROOT} .jb-option{padding:13px 12px}}
`; document.head.appendChild(style);
    }
    const box=document.createElement('div'); box.id=ROOT; box.setAttribute('data-clarity-mask','true');
    box.innerHTML=`<label class="jb-label" for="${ROOT}-input">Vyhledat fakturační adresu <span class="jojo-billing-optional">(nepovinné)</span></label>
<div class="jb-search"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m16 16 5 5"/></svg><input class="jb-input" id="${ROOT}-input" type="text" placeholder="Ulice, obec nebo číslo domu" autocomplete="off" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="${ROOT}-list" aria-describedby="${ROOT}-status" data-clarity-mask="true"><button type="button" class="jb-clear" aria-label="Vymazat hledání" hidden>×</button></div>
<div class="jb-list" id="${ROOT}-list" role="listbox" aria-label="Nabídka adres" hidden></div>
<div class="jb-meta"><span class="jb-status" id="${ROOT}-status" role="status" aria-live="polite"></span><span class="jb-brand"><a href="https://mapy.com/" target="_blank" rel="noopener noreferrer"><img src="https://api.mapy.com/img/api/logo.svg" alt="Mapy.com"></a><a href="https://api.mapy.com/copyright" target="_blank" rel="noopener noreferrer">© Seznam.cz a.s. a další</a></span></div>
<div class="jb-meta">Při vyhledávání se zadaný text odesílá službě Mapy.com.</div>`;
    group.before(box);
    const streetLabel=f.street.labels?.[0];
    if(streetLabel && !f.street.required && !/nepovinn/i.test(streetLabel.textContent)) {
      const s=document.createElement('span');s.className='jojo-billing-optional';s.textContent=' (nepovinné)';streetLabel.append(s);
    }
    const input=box.querySelector('input'), clear=box.querySelector('button'), list=box.querySelector('.jb-list'), status=box.querySelector('.jb-status');
    let timer, controller, revision=0, items=[], active=-1, selecting=false, writing=false;
    function message(text,state=''){status.textContent=text;status.dataset.state=state;}
    function cancel(){clearTimeout(timer); controller?.abort(); controller=null; revision++; selecting=false;}
    function close(){list.hidden=true;list.replaceChildren();items=[];active=-1;input.setAttribute('aria-expanded','false');input.removeAttribute('aria-activedescendant');}
    function setActive(i){active=i;[...list.children].forEach((el,j)=>el.setAttribute('aria-selected',String(j===i)));const el=list.children[i];if(el){input.setAttribute('aria-activedescendant',el.id);el.scrollIntoView({block:'nearest'});}else input.removeAttribute('aria-activedescendant');}
    function display(results){close();items=results;results.forEach((item,i)=>{const el=document.createElement('div');el.className='jb-option';el.id=ROOT+'-option-'+i;el.setAttribute('role','option');el.setAttribute('aria-selected','false');const title=document.createElement('strong');title.textContent=clean(item.name);const sub=document.createElement('small');sub.textContent=clean(item.location);el.append(title,sub);el.addEventListener('mousedown',e=>e.preventDefault());el.addEventListener('click',()=>choose(item));list.append(el);});list.hidden=!items.length;input.setAttribute('aria-expanded',String(!!items.length));}
    function snapshot(fields){return Object.fromEntries(Object.entries(fields).map(([k,el])=>[k,el.value]));}
    async function choose(item){
      cancel();close();const base=components(item), fields=currentFields();if(!base||!fields)return;
      const before=snapshot(fields), token=revision;selecting=true;
      input.value=[clean(item.name),clean(item.location)].filter(Boolean).join(', ');clear.hidden=false;
      message('Doplňujeme adresu…');
      let resolved=base;
      if(!base.zip){controller=new AbortController();const timeout=setTimeout(()=>controller?.abort(),6000);try{const results=await request('geocode',input.value,controller.signal);const match=results.find(x=>sameAddress(item,x));if(match){const parsed=components(match);if(parsed?.zip)resolved={...base,zip:parsed.zip};}}catch(_){}finally{clearTimeout(timeout);}}
      if(token!==revision || !box.isConnected)return;
      selecting=false;
      const latest=currentFields();
      if(!latest || Object.keys(fields).some(k=>latest[k]!==fields[k]||latest[k].value!==before[k]||latest[k].disabled||latest[k].readOnly)) {message('Údaje nebyly přepsány. Zkontrolujte adresu ručně.','notice');return;}
      writing=true;
      try {
        const changed=[];
        for(const [k,el] of Object.entries(latest)){const value=resolved[k]||'';if(el.value!==value){el.value=value;changed.push(el);}}
        for(const el of changed){el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}));}
      } finally {writing=false;}
      message(resolved.zip?'Adresa doplněna. Zkontrolujte prosím údaje.':'Adresa doplněna částečně. PSČ prosím vyplňte ručně.',resolved.zip?'success':'notice');
    }
    function schedule(){
      cancel();close();const q=input.value.trim(), token=revision;clear.hidden=!input.value;
      if(q.length<3){message(DEFAULT);return;}
      message('Hledáme adresy…');
      timer=setTimeout(async()=>{
        controller=new AbortController();const ac=controller;const timeout=setTimeout(()=>ac.abort(),7000);
        try{const results=(await request('suggest',q,ac.signal)).filter(x=>components(x));if(token!==revision||!box.isConnected)return;display(results);message(results.length?DEFAULT:'Adresu jsme nenašli. Zkuste obec a číslo domu, nebo ji vyplňte ručně.',results.length?'':'notice');}
        catch(_){if(token===revision&&box.isConnected){close();message('Vyhledávání není dostupné. Údaje můžete vyplnit ručně.','notice');}}
        finally{clearTimeout(timeout);}
      },400);
    }
    input.addEventListener('input',e=>{if(!e.isComposing)schedule();});
    input.addEventListener('compositionend',schedule);
    input.addEventListener('keydown',e=>{
      if(e.isComposing)return;
      if(e.key==='Enter'){e.preventDefault();e.stopPropagation();if(active>=0&&items[active])choose(items[active]);else if(items.length===1)choose(items[0]);return;}
      if(e.key==='Escape'){e.preventDefault();e.stopPropagation();cancel();close();message(DEFAULT);return;}
      if((e.key==='ArrowDown'||e.key==='ArrowUp')&&items.length){e.preventDefault();setActive(active<0?(e.key==='ArrowDown'?0:items.length-1):(active+(e.key==='ArrowDown'?1:-1)+items.length)%items.length);}
    });
    clear.addEventListener('click',()=>{cancel();close();input.value='';clear.hidden=true;message(DEFAULT);input.focus();});
    box.addEventListener('focusout',()=>{setTimeout(()=>{if(!box.contains(document.activeElement)&&!selecting){cancel();close();if(status.textContent==='Hledáme adresy…')message(DEFAULT);}},0);});
    // Pri rucni uprave nebo doplneni firemnich udaju neprepisujeme cekajici vysledky.
    const billing=group.closest('.co-billing-address');
    const onEdit=e=>{if(writing||!Object.values(IDS).includes(e.target.id))return;cancel();close();if(input.value){input.value='';clear.hidden=true;}message(DEFAULT);};
    billing.addEventListener('input',onEdit);billing.addEventListener('change',onEdit);
    message(DEFAULT);
    box._jojoCleanup=()=>{cancel();billing.removeEventListener('input',onEdit);billing.removeEventListener('change',onEdit);};
  }
  let lastBox=null, queued=false;
  function refresh(){queued=false;if(lastBox&&!lastBox.isConnected)lastBox._jojoCleanup?.();mount();lastBox=$(ROOT);}
  function start(){refresh();const root=$('checkoutContent')||document.body;new MutationObserver(()=>{if(queued)return;queued=true;requestAnimationFrame(refresh);}).observe(root,{childList:true,subtree:true});}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
