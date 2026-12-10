
/* JOJO Cart Recovery – test-only automatic link handler. No public save or mail. */
(() => {
  'use strict';
  if (!['www.jojocatering.cz','jojocatering.cz'].includes(location.hostname) || !/^\/kosik\/?$/.test(location.pathname)) return;
  const match = /^#jojo-cart-test=([a-f0-9]{64})$/.exec(location.hash);
  if (!match || window.__jcrRestoreV1) return;
  window.__jcrRestoreV1 = true;
  const token = match[1];
  const endpoint = 'https://script.google.com/macros/s/AKfycby5kimYFhPvGMBliodn2qzFkWTkl09TKANFHJWmCQ9tdUp_G3K77X9IIp8VG7mhU9Ys/exec';
  const sleep = ms => new Promise(r=>setTimeout(r,ms));
  const read = () => {
    const cart = window.getShoptetDataLayer('cart');
    if (!Array.isArray(cart)) throw Error('Obsah košíku nelze ověřit.');
    return cart.map(x=>({priceId:Number(x.priceId),quantity:Number(x.quantity),unitPrice:Number(x.priceWithVat)}));
  };
  const same = (a,b) => a.length===b.length && b.every(x=>a.some(y=>y.priceId===x.priceId && y.quantity===x.quantity));
  const money = n=>new Intl.NumberFormat('cs-CZ',{style:'currency',currency:'CZK'}).format(n);
  async function start(){
    const host=document.createElement('div'); document.body.append(host);
    const root=host.attachShadow({mode:'closed'});
    root.innerHTML=`<style>dialog{box-sizing:border-box;width:min(440px,calc(100% - 32px));max-height:85vh;overflow:auto;border:0;border-radius:16px;padding:24px;color:#29232a;background:#fff;font:15px/1.5 Helvetica,Arial,sans-serif;box-shadow:0 12px 64px #0003}dialog::backdrop{background:#21121e88}h2{font-size:23px;line-height:1.2;color:#4b1735;margin:8px 0 12px}small{color:#76576a;font-weight:bold;letter-spacing:1px}p{margin:10px 0}button{font:inherit;cursor:pointer;border:0;border-radius:8px;padding:12px 16px;width:100%;margin-top:10px;background:#4b1735;color:white;font-weight:bold}button.secondary{background:#f5eff3;color:#4b1735}button:disabled{opacity:.5;cursor:default}ul{padding-left:20px}li{margin:6px 0}</style><dialog aria-labelledby="heading"><small>JOJO CATERING · TEST</small><h2 id="heading">Váš uložený košík</h2><p role="status" aria-live="polite">Načítáme uložený výběr…</p><ul></ul><button class="restore" hidden>Obnovit košík</button><button class="secondary">Zavřít</button></dialog>`;
    const dialog=root.querySelector('dialog'),status=root.querySelector('p'), list=root.querySelector('ul'),button=root.querySelector('.restore'),close=root.querySelector('.secondary');
    let busy=false;
    close.onclick=()=>{if(!busy)dialog.close();};
    dialog.addEventListener('cancel',e=>{if(busy)e.preventDefault();});
    dialog.addEventListener('close',()=>host.remove());
    dialog.showModal();
    try{
      for(let i=0;i<50 && (typeof window.getShoptetDataLayer!=='function'||typeof window.shoptet?.cartShared?.addToCart!=='function');i++)await sleep(200);
      if(typeof window.shoptet?.cartShared?.addToCart!=='function')throw Error('Košík se nepodařilo načíst.');
      const res=await fetch(endpoint,{method:'POST',credentials:'omit',redirect:'follow',headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify({action:'loadPreview',token})});
      const data=await res.json();
      if(!data.ok)throw Error(data.code==='NOT_FOUND'?'Odkaz již není platný. Vytvořte nový.':'Uložený košík nyní nelze načíst.');
      const items=data.cart?.items;
      if(!Array.isArray(items)||!items.length||items.some(x=>!Number.isSafeInteger(x.priceId)||x.priceId<1||!Number.isSafeInteger(x.quantity)||x.quantity<1)||new Set(items.map(x=>x.priceId)).size!==items.length)throw Error('Uložené položky nejsou platné.');
      if(read().length)throw Error('V košíku již máte produkty. V tomto testu je ponecháme beze změny. Obnovu vyzkoušejte v prázdném košíku.');
      for(const x of items){const li=document.createElement('li');li.textContent=x.name+' — množství: '+x.quantity;list.append(li);}
      status.textContent='Uložená hodnota: '+money(data.cart.total)+'. Aktuální ceny a dostupnost ověří Shoptet při obnovení.';
      button.hidden=false;
      button.onclick=async()=>{
        if(busy)return; busy=true;button.disabled=true;close.disabled=true;
        let attempted=false;
        try{
          if(read().length)throw Error('Košík již není prázdný.');
          const expected=[];
          for(const item of items){
            if(!same(read(),expected))throw Error('Košík se mezitím změnil.');
            expected.push({priceId:item.priceId,quantity:item.quantity});
            status.textContent='Obnovujeme položku '+expected.length+' z '+items.length+'…';
            attempted=true;
            window.shoptet.cartShared.addToCart({priceId:item.priceId,amount:item.quantity},true);
            const deadline=Date.now()+15000;
            while(!same(read(),expected)){if(Date.now()>deadline)throw Error('Shoptet nepotvrdil přidání položky.');await sleep(300);}
          }
          const actual=read();if(!same(actual,items))throw Error('Obsah košíku neodpovídá uloženému výběru.');
          const total=actual.reduce((s,x)=>s+x.quantity*x.unitPrice,0);
          history.replaceState(history.state,'',location.pathname+location.search);
          status.textContent='Košík obnoven. Aktuální hodnota: '+money(total)+(Math.abs(total-Number(data.cart.total))>0.01?' (cena se změnila).':'.');
          console.log('[JCR Restore V1]',{ok:true,itemCount:actual.length,quantity:actual.reduce((s,x)=>s+x.quantity,0),savedTotal:data.cart.total,currentEstimatedTotal:total});
        }catch(e){status.textContent=e.message+(attempted?' Některé položky mohou být přidány. Zkontrolujte košík; požadavky neopakujeme.':'');console.warn('[JCR Restore V1] Obnova zastavena.');}
        finally{busy=false;close.disabled=false;button.hidden=true;}
      };
    }catch(e){status.textContent=e.message;}
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
