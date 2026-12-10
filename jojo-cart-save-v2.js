/* JOJO Cart Save V2 – internal only. No public email or reminder requests. */
(() => {
  'use strict';
  if (!['jojocatering.cz','www.jojocatering.cz'].includes(location.hostname) || !/^\/kosik\/?$/.test(location.pathname)) return;
  if (new URLSearchParams(location.search).get('jojo-cart-ui-test') !== '2') return;
  if (window.__jojoCartSaveV2) return;
  window.__jojoCartSaveV2 = true;
  const endpoint = 'https://script.google.com/macros/s/AKfycby5kimYFhPvGMBliodn2qzFkWTkl09TKANFHJWmCQ9tdUp_G3K77X9IIp8VG7mhU9Ys/exec';
  const host = document.createElement('div');
  host.id = 'jojo-cart-save-v2';
  const root = host.attachShadow({mode:'closed'});
  root.innerHTML = `<style>
    :host{display:block;margin:20px 0;font-family:inherit;color:#4b1735}*{box-sizing:border-box}[hidden]{display:none!important}.panel{padding:20px;border:1px solid #e6d9e1;border-radius:12px;background:#fcf8f2}.tag{font-size:10px;letter-spacing:1px;font-weight:700;color:#795568}h2{font-size:19px;line-height:1.3;margin:7px 0;color:#4b1735}p{font-size:13px;line-height:1.5;margin:6px 0 14px;color:#62545d}.actions{display:flex;gap:8px;flex-wrap:wrap}button{font:inherit;font-size:13px;font-weight:600;min-height:44px;padding:10px 15px;border:1px solid #4b1735;border-radius:7px;background:white;color:#4b1735;cursor:pointer}button.primary{background:#4b1735;color:white}button:disabled{opacity:.55;cursor:wait}button:focus-visible,input:focus-visible{outline:2px solid #86586a;outline-offset:3px}label{display:block;font-size:13px;margin:12px 0 6px}input{width:100%;padding:11px;border:1px solid #cbb8c4;border-radius:7px;font:inherit;background:white;color:#32252e}small{display:block;font-size:12px;color:#62545d;line-height:1.5;margin-top:8px}.result{margin-top:12px}.status{white-space:pre-wrap;font-size:13px;margin-top:10px}.field{margin-bottom:10px}@media(max-width:480px){.panel{padding:14px}.actions button{flex:1 1 100%}}
  </style><section class="panel" aria-label="Uložení košíku"><div class="tag">INTERNÍ TEST · JOJO CART SAVE V2</div><h2>Necháte si výběr na později?</h2><p>Uložte si své pohoštění a dokončete objednávku, až Vám to bude vyhovovat.</p><div class="actions"><button type="button" class="primary" id="email">Poslat košík e-mailem</button><button type="button" id="link">Uložit a sdílet odkaz</button></div><div id="form" hidden><div id="emailField" hidden><label for="recipient">Testovací e-mail</label><input id="recipient" type="email" autocomplete="off" maxlength="254" class="field"></div><label for="key">Jednorázový testovací klíč z Apps Scriptu</label><input id="key" type="password" autocomplete="off" spellcheck="false" class="field"><div class="actions"><button type="button" class="primary" id="save">Uložit testovací košík</button><button type="button" id="cancel">Zrušit</button></div></div><div id="result" class="result" hidden><label id="resultLabel" for="value">Odkaz</label><input id="value" readonly><div class="actions" style="margin-top:8px"><button type="button" id="copy">Zkopírovat</button></div><small id="hint"></small></div><div id="status" class="status" role="status" aria-live="polite"></div><small>Uložením nevzniká objednávka. Testovací odkaz platí 15 minut. Pouze interní testovací příjemce. Automatické připomínky jsou vypnuté.</small></section>`;
  const $ = id => root.getElementById(id);
  let busy = false, mode = 'link';
  function safeUrl(value, image) {
    if (!value) return '';
    try {
      const u = new URL(value,location.origin);
      if(u.protocol!=='https:'||u.username||u.password||u.port) return '';
      if(image){if(u.hostname!=='cdn.myshoptet.com'||!u.pathname.startsWith('/usr/www.jojocatering.cz/user/shop/')||!/\.(png|jpe?g|webp)$/i.test(u.pathname))return '';}
      else {if(!['www.jojocatering.cz','jojocatering.cz'].includes(u.hostname))return '';u.search='';u.hash='';}
      return u.href;
    } catch {return '';}
  }
  function collect(){
    const cart = getShoptetDataLayer('cart');
    if(!Array.isArray(cart)||!cart.length)throw Error('Košík je prázdný.');
    const rows=[...document.querySelectorAll('.cart-table tr[data-micro="cartItem"]')];
    const items=cart.map(x=>{
      const matches=rows.filter(r=>r.getAttribute('data-micro-sku')===String(x.code)&&r.getAttribute('data-micro-identifier')===String(x.guid));
      if(matches.length!==1)throw Error('Produkt nelze jednoznačně ověřit: '+x.name);
      const row=matches[0], img=row.querySelector('img'), link=row.querySelector('.p-name a[href], a.main-link[href], a[href^="/"]'), input=row.querySelector('input[type="number"], input.amount');
      const item={priceId:Number(x.priceId),code:String(x.code),guid:String(x.guid),name:String(x.name),quantity:Number(x.quantity),unitPrice:Number(x.priceWithVat),imageUrl:safeUrl(img?.currentSrc||img?.getAttribute('data-src')||img?.src,true),productUrl:safeUrl(link?.href,false),unit:'',minQuantity:Number(input?.getAttribute('min')),maxQuantity:Number(input?.getAttribute('max')),quantityStep:Number(input?.getAttribute('step'))};
      if(!Number.isSafeInteger(item.priceId)||item.priceId<1||!Number.isSafeInteger(item.quantity)||item.quantity<1||!Number.isFinite(item.unitPrice)||item.unitPrice<=0||!item.imageUrl||!item.productUrl||![item.minQuantity,item.maxQuantity,item.quantityStep].every(n=>Number.isSafeInteger(n)&&n>=1&&n<=10000)||item.quantity<item.minQuantity||item.quantity>item.maxQuantity||(item.quantity-item.minQuantity)%item.quantityStep!==0||Number(input?.value)!==item.quantity||input?.disabled)throw Error('Nepodporovaný nebo neověřený produkt: '+x.name);
      return item;
    });
    if(new Set(items.map(x=>x.priceId)).size!==items.length)throw Error('Duplicitní Price ID.');
    return items;
  }
  async function request(body){
    const r=await fetch(endpoint,{method:'POST',credentials:'omit',headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify(body),signal:AbortSignal.timeout(60000)});
    if(!r.ok)throw Error('HTTP '+r.status);const data=await r.json();if(!data.ok)throw Error(data.code||'API_ERROR');return data;
  }
  const normalize=items=>JSON.stringify(items.map(x=>[Number(x.priceId),String(x.code),String(x.guid),String(x.name),Number(x.quantity),Number(x.unitPrice),x.imageUrl||'',x.productUrl||'',x.unit||'',Number(x.minQuantity),Number(x.maxQuantity),Number(x.quantityStep)]).sort((a,b)=>a[0]-b[0]));
  function open(which){if(busy)return;mode=which;$('emailField').hidden=mode!=='email';$('recipient').value='';$('save').textContent=mode==='email'?'Poslat testovací košík':'Uložit testovací košík';$('form').hidden=false;$('result').hidden=true;$('value').value='';$('status').textContent='';$('key').value='';$('key').focus();}
  $('link').onclick=()=>open('link');$('email').onclick=()=>open('email');$('cancel').onclick=()=>{if(!busy){$('form').hidden=true;$('key').value='';$('status').textContent='';}};
  $('save').onclick=async()=>{
    if(busy)return;
    const key=$('key').value.trim();
    if(!/^[a-f0-9]{64}$/.test(key)){$('status').textContent='Vlož platný jednorázový klíč.';return;}
    const recipient=$('recipient').value.trim();if(mode==='email'&&(!recipient||!$('recipient').checkValidity())){$('status').textContent='Zadej platný testovací e-mail.';return;}
    busy=true;for(const id of ['save','cancel','link','email','key','recipient'])$(id).disabled=true;
    $('key').value='';$('status').textContent='Ukládáme a ověřujeme košík…';
    try{
      const items=collect(), total=items.reduce((s,x)=>s+x.quantity*x.unitPrice,0);
      const saved=await request(mode==='email'?{action:'saveEmailPreview',key,items,recipient}:{action:'savePreview',key,items});
      if(!/^[a-f0-9]{64}$/.test(saved.token||''))throw Error('Neplatný token.');
      const loaded=await request({action:'loadPreview',token:saved.token});
      if(saved.connectionVersion!==4||loaded.connectionVersion!==4||saved.expiresInMinutes!==15||(mode==='link'&&saved.mailSent!==0)||!Array.isArray(loaded.cart?.items)||normalize(items)!==normalize(loaded.cart.items)||!(Math.abs(Number(loaded.cart.total)-total)<.01))throw Error('Kontrola uloženého košíku neprošla.');
      $('resultLabel').textContent='Testovací odkaz na košík';
      $('value').value=location.origin+'/kosik/#jojo-cart-test='+saved.token;
      $('hint').textContent=mode==='link'?'Platnost 15 minut. Odkaz obsahuje přístup k uloženému výběru; sdílejte pouze s důvěryhodnou osobou.':saved.emailStatus==='submitted'&&saved.mailSent===1?'E-mail byl předán poštovnímu serveru. Platnost odkazu 15 minut od uložení.':'Odeslání nepotvrzeno ('+(saved.emailCode||'UNKNOWN')+'). Odkaz je uložen. Zkontroluj schránku a test neopakuj automaticky.';
      $('form').hidden=true;$('result').hidden=false;$('status').textContent='Košík uložen a ověřen. Počet položek: '+items.length+'.';
      console.info('[JOJO CART SAVE V2]',{ok:true,itemCount:items.length,total,mailSent:saved.mailSent,emailStatus:saved.emailStatus||null});
    }catch(e){$('status').textContent='Výsledek nepotvrzen: '+e.message+' Před dalším pokusem zkontroluj schránku.';}
    finally{busy=false;for(const id of ['save','cancel','link','email','key','recipient'])$(id).disabled=false;}
  };
  $('copy').onclick=async()=>{try{await navigator.clipboard.writeText($('value').value);$('status').textContent='Zkopírováno.';}catch{$('value').focus();$('value').select();$('status').textContent='Zkopíruj označený text ručně.';}};
  function mount(){const table=document.querySelector('.cart-table');const hasRows=!!table?.querySelector('tr[data-micro="cartItem"]');if(!hasRows){host.hidden=true;return;}host.hidden=false;if(!host.isConnected||host.previousElementSibling!==table)table.insertAdjacentElement('afterend',host);}
  let pending=false;const observer=new MutationObserver(()=>{if(!pending){pending=true;requestAnimationFrame(()=>{pending=false;mount();});}});observer.observe(document.body,{childList:true,subtree:true});mount();
})();
