/** JOJO Cart Save V10 – production mail API; manual UI test query only. */
(() => {
  'use strict';
  if (!['https://www.jojocatering.cz','https://jojocatering.cz'].includes(location.origin) ||
      !['/kosik','/kosik/'].includes(location.pathname) ||
      new URLSearchParams(location.search).get('jojo-cart-ui-test') !== 'live' ||
      location.hash || (window.__jojoCartSaveV9 || window.__jojoCartSaveV10)) return;
  window.__jojoCartSaveV10 = true;
  window.__jojoCartSaveV9 = true; // prevent duplicate old UI if loaded later
  const endpoint = 'https://api.jojocatering.cz/jojo-cart-live-v2.php';
  const mailEndpoint = 'https://api.jojocatering.cz/jojo-cart-live-mail-v1.php';
  const money = n => new Intl.NumberFormat('cs-CZ',{style:'currency',currency:'CZK',minimumFractionDigits:0,maximumFractionDigits:2}).format(n);
  function collect() {
    const cart = window.getShoptetDataLayer?.('cart');
    if (!Array.isArray(cart)||cart.length<1||cart.length>100) throw Error('Košík je prázdný nebo jej nelze načíst.');
    const items = cart.map(x=>({priceId:Number(x.priceId),quantity:Number(x.quantity),code:String(x.code??''),guid:String(x.guid??'')}));
    if (items.some(x=>!Number.isSafeInteger(x.priceId)||x.priceId<=0||
        !Number.isSafeInteger(x.quantity)||x.quantity<=0||x.quantity>10000||!x.code||
        !/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(x.guid))||
        new Set(items.map(x=>x.code)).size!==items.length||
        new Set(items.map(x=>x.priceId)).size!==items.length) throw Error('Některou položku košíku nelze ověřit.');
    const cents=cart.reduce((s,x)=>s+Math.round(Number(x.priceWithVat)*100)*Number(x.quantity),0);
    if (!Number.isSafeInteger(cents)||cents<0) throw Error('Cenu košíku nelze ověřit.');
    return {items,cents};
  }
  const normalized = items=>JSON.stringify(items.map(x=>({code:x.code,guid:x.guid,priceId:x.priceId,quantity:x.quantity})).sort((a,b)=>a.code.localeCompare(b.code)));
  function start() {
    const host=document.createElement('div');host.id='jojo-cart-save-v10';host.setAttribute('data-clarity-mask','true');
    const root=host.attachShadow({mode:'closed'});
    root.innerHTML=`
      <style>
      :host{display:block;margin:20px 0;font:inherit;color:#4b1735}
      *{box-sizing:border-box}[hidden]{display:none!important}
      .panel{border:1px solid #e8dbe2;border-radius:14px;padding:20px;background:#fff;display:flex;align-items:center;gap:14px}
      .copy{flex:1;min-width:0}.panel h2,.panel p,h3,p{margin:0}.panel h2{font-size:18px;font-weight:750}
      p{font-size:14px;line-height:1.55;color:#685964;margin-top:6px}
      button,input{font:inherit}button{border:1px solid #4b1735;background:#fff;color:#4b1735;font-weight:650;border-radius:9px;padding:12px 18px;min-height:44px;cursor:pointer}
      button.primary{background:#4b1735;color:white}button:disabled{opacity:.55;cursor:not-allowed}
      button:focus-visible,input:focus-visible{outline:2px solid #a87b98;outline-offset:3px}
      dialog{border:0;border-radius:18px;width:min(510px,calc(100vw - 24px));max-height:calc(100dvh - 24px);padding:0;background:#fff;color:#4b1735;box-shadow:0 24px 80px #25131f55;overflow:auto}
      dialog::backdrop{background:#25131f88}.head{display:flex;align-items:center;justify-content:space-between;padding:15px 22px;background:#4b1735;color:#fff}
      .head img{max-width:100px;max-height:55px;object-fit:contain}.close{background:#ffffff18;color:white;border:0;padding:0;width:40px;height:40px;font-size:25px;border-radius:50%}
      .body{padding:24px}h3{font-size:25px;line-height:1.2;font-weight:750}
      .summary{display:flex;align-items:center;justify-content:space-between;gap:14px;margin:18px 0;padding:15px;background:#f8f2f6;border-radius:10px;font-size:14px}
      .summary strong{font-size:21px;white-space:nowrap}.full{display:block;width:100%;margin-top:12px}
      .status{font-size:13px;line-height:1.55;margin-top:12px;overflow-wrap:anywhere;white-space:pre-line}.status.error{background:#fff1ef;color:#a52e32;padding:12px;border-radius:8px}.status.success{background:#edf7ef;color:#276538;padding:12px;border-radius:8px;font-weight:650}
      input{display:block;width:100%;margin-top:10px;border:1px solid #dac7d4;border-radius:8px;padding:11px;color:#4b1735;background:#fff}
      .note{font-size:12px;color:#746671;margin-top:16px}.test{color:#86586a;font-size:11px;font-weight:700;margin-bottom:8px}
      #challenge{margin-top:10px;overflow:auto}
      @media(max-width:600px){.panel{padding:16px;flex-direction:column;align-items:stretch}.panel button{width:100%}.body{padding:18px}.summary strong{font-size:18px}h3{font-size:22px}}
      </style>
      <section class="panel"><div class="copy"><div class="test">Interní test V10</div><h2>Nechcete objednávat hned?</h2><p>Uložte si svůj výběr na později.</p></div><button id="open" type="button">Uložit košík</button></section>
      <dialog aria-labelledby="heading"><div class="head"><img alt="JOJO Catering" src="https://www.jojocatering.cz/user/documents/upload/cropped-Bez-n%C3%A1zvu-1-2.png"><button id="close" class="close" aria-label="Zavřít" type="button">×</button></div>
      <div class="body"><h3 id="heading">Vaše pohoštění na vás počká.</h3><p>Vytvoříme soukromý odkaz na váš košík, který můžete otevřít i na jiném zařízení.</p>
      <div class="summary"><span id="count"></span><strong id="total"></strong></div>
      <button id="save" class="primary full" type="button">Vytvořit odkaz na košík</button>
      <div id="challenge"><slot name="turnstile"></slot></div><div id="status" class="status" role="status" aria-live="polite"></div>
      <div id="result" hidden><label for="link">Odkaz na uložený košík</label><input id="link" readonly spellcheck="false" data-clarity-mask="true"><button id="copy" class="primary full" type="button">Kopírovat odkaz</button>
      <section id="mailForm" hidden style="margin-top:20px;padding-top:16px;border-top:1px solid #e8dbe2">
        <label for="email">Nebo poslat košík na e-mail (interní test)</label>
        <input id="email" type="email" maxlength="254" autocomplete="off" spellcheck="false" placeholder="Váš testovací e-mail" data-clarity-mask="true">
        <button id="sendMail" class="full" type="button">Poslat košík na e-mail</button>
        <p id="mailStatus" class="status" role="status" aria-live="polite"></p>
      </section></div>
      <p class="note">Platnost 30 dní. Uložením nevzniká objednávka. Ceny a dostupnost se mohou změnit.</p></div></dialog>`;
    const $=id=>root.getElementById(id);
    const dialog=root.querySelector('dialog');
    const challenge=document.createElement('div');challenge.slot='turnstile';host.append(challenge);
    let busy=false,attempted=false,serial=0,widget=null,challengeTimer,initial,verified=false,mailAttempted=false,verifiedSummary=null;
    const setStatus=(message,type='')=>{$('status').className='status'+(type?' '+type:'');$('status').textContent=message;};
    function cleanWidget(){clearTimeout(challengeTimer);if(widget!==null){try{window.turnstile.remove(widget);}catch(_){}widget=null;}challenge.replaceChildren();}
    function setBusy(v){busy=v;$('close').disabled=v;$('save').disabled=v||attempted;}
    function clear(){serial++;verified=false;verifiedSummary=null;mailAttempted=false;$('email').value='';$('email').disabled=false;$('sendMail').disabled=false;$('mailForm').hidden=true;$('mailStatus').textContent='';$('mailStatus').className='status';cleanWidget();$('link').value='';$('result').hidden=true;attempted=false;setBusy(false);setStatus('');}
    $('open').onclick=()=>{
      if(dialog.open)return;
      clear();
      try{initial=collect();$('count').textContent=initial.items.length+' '+(initial.items.length===1?'položka':initial.items.length<5?'položky':'položek');$('total').textContent=money(initial.cents/100);dialog.showModal();}
      catch(e){initial=null;$('count').textContent='';$('total').textContent='';$('save').disabled=true;setStatus(e.message,'error');dialog.showModal();}
    };
    $('close').onclick=()=>{if(!busy)dialog.close();};
    dialog.addEventListener('cancel',e=>{if(busy)e.preventDefault();});
    dialog.addEventListener('close',()=>{clear();$('open').focus();});
    $('copy').onclick=async()=>{try{await navigator.clipboard.writeText($('link').value);setStatus(verified?'Odkaz zkopírován. Uschovejte si jej soukromě.':'Odkaz zkopírován, ale jeho načtení nebylo potvrzeno.',verified?'success':'error');}catch(_){$('link').focus();$('link').select();setStatus('Odkaz je označený. Zkopírujte ho ručně.');}};
    $('link').onclick=()=>$('link').select();

    async function request(body,url=endpoint) {
      const http=await fetch(url,{method:'POST',credentials:'omit',cache:'no-store',redirect:'error',headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify(body),signal:AbortSignal.timeout(90000)});
      const r=await http.json();
      if(!http.ok||r.ok!==true)throw Error(typeof r.code==='string'&&/^[A-Z0-9_]{1,60}$/.test(r.code)?r.code:'UNKNOWN');
      return r;
    }

    /* V10 – Turnstile se načítá pouze jednou. */

    let turnstileReadyPromise;

    function ready() {
      if (turnstileReadyPromise) return turnstileReadyPromise;

      turnstileReadyPromise = new Promise((resolve, reject) => {
        let settled = false;

        const cb = 'jojoTurnstileSaveV10_' + Date.now();

        const finish = error => {
          if (settled) return;
          settled = true;
          clearTimeout(timeout);
          delete window[cb];

          if (error) reject(error);
          else resolve();
        };

        const loaded = () => {
          if (typeof window.turnstile?.render === 'function') {
            finish();
          } else {
            finish(Error('TURNSTILE_LOAD_FAILED'));
          }
        };

        const timeout = setTimeout(
          () => finish(Error('TURNSTILE_TIMEOUT')),
          20000
        );

        const existing = document.querySelector(
          'script[src^="https://challenges.cloudflare.com/turnstile/v0/api.js"]'
        );

        if (existing) {
          if (typeof window.turnstile?.render === 'function') {
            loaded();
          } else {
            existing.addEventListener(
              'load',
              loaded,
              {once:true}
            );

            existing.addEventListener(
              'error',
              () => finish(Error('TURNSTILE_LOAD_FAILED')),
              {once:true}
            );
          }
        } else {
          const script = document.createElement('script');

          window[cb] = loaded;

          script.src =
            'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=' + cb;

          script.async = true;

          script.onerror = () => {
            script.remove();
            finish(Error('TURNSTILE_LOAD_FAILED'));
          };

          document.head.append(script);
        }
      });

      return turnstileReadyPromise;
    }

    const errorMessage=code=>({
      SWITCH_DISABLED:'Ukládání je nyní vypnuté.',
      CATALOG_UNAVAILABLE:'Katalog se právě nepodařilo načíst.',
      RATE_LIMITED:'Příliš mnoho pokusů. Zkuste to později.',
      INVALID_CART:'Košík obsahuje položku, kterou nelze uložit.',
      CART_CHANGED:'Košík se změnil. Zavřete okno a otevřete jej znovu.',
      TURNSTILE_REJECTED:'Bezpečnostní ověření se nezdařilo.',
      SAVE_UNCONFIRMED:'Uložení se nepodařilo potvrdit. Neopakujte automaticky.'
    }[code]||'Výsledek uložení se nepodařilo potvrdit.');
    $('save').onclick=async()=>{
      if(busy||attempted||!initial)return;
      attempted=true;const id=++serial;let sent=false;
      setBusy(true);setStatus('Připravujeme bezpečnostní ověření…');
      const finish=(message,type)=>{if(serial!==id)return;serial++;cleanWidget();setBusy(false);setStatus(message,type);};
      const fail=code=>{if(serial!==id)return;console.info('[JOJO SAVE V10]',{ok:false,code});finish(errorMessage(code),'error');};
      try{
        await ready();if(serial!==id)return;
        challengeTimer=setTimeout(()=>{if(!sent&&serial===id){sent=true;fail('TURNSTILE_TIMEOUT');}},120000);
        widget=window.turnstile.render(challenge,{
          sitekey:'0x4AAAAAAGpsY4RNDRZVEvqi',
          action:'cart_save',
          callback:async token=>{
            if(sent||serial!==id)return;sent=true;clearTimeout(challengeTimer);
            try{
              const current=collect();
              if(normalized(current.items)!==normalized(initial.items)||current.cents!==initial.cents)throw Error('CART_CHANGED');
              setStatus('Ukládáme váš výběr…');
              const saved=await request({action:'save',items:current.items,token});
              const m=typeof saved.link==='string'&&/^https:\/\/www\.jojocatering\.cz\/kosik\/#jojo-cart=(live_[a-f0-9]{32})\.([a-f0-9]{64})$/.exec(saved.link);
              if(!m||saved.code!=='LIVE_LINK_SAVED'||saved.identityMode!=='PRODUCT_CODE'||saved.ttlDays!==30||saved.mailSent!==0||
                saved.itemCount!==current.items.length||!Number.isSafeInteger(saved.totalCents))throw Error('SAVE_UNCONFIRMED');
              $('link').value=saved.link;$('result').hidden=false;
              setStatus('Uloženo, ověřujeme odkaz…');
              const loaded=await request({action:'load',id:m[1],token:m[2]});
              const checks={loaded:loaded.code==='LIVE_LINK_LOADED'&&loaded.identityMode==='PRODUCT_CODE',
                items:Array.isArray(loaded.cart?.items)&&normalized(loaded.cart.items)===normalized(current.items),
                total:Math.round(Number(loaded.cart?.total)*100)===saved.totalCents,
                currency:loaded.cart?.currency==='CZK',
                cartUnchanged:normalized(collect().items)===normalized(initial.items),
                ttl30:saved.ttlDays===30};
              if(!Object.values(checks).every(Boolean))throw Error('LOAD_UNCONFIRMED');
              verified=true;verifiedSummary={itemCount:saved.itemCount,totalCents:saved.totalCents};$('mailForm').hidden=false;
              console.info('[JOJO SAVE V10]',{ok:true,checks,itemCount:saved.itemCount,totalCents:saved.totalCents,mailSent:0});
              $('total').textContent=money(saved.totalCents/100);
              finish('Košík je uložený na 30 dní. Zkopírujte si odkaz.','success');
            }catch(e){const code=/^[A-Z0-9_]{1,60}$/.test(e?.message||'')?e.message:'TRANSPORT_UNCERTAIN';fail(code);}
          },
          'error-callback':c=>{if(!sent&&serial===id){sent=true;fail('TURNSTILE_'+String(c||'ERROR').replace(/[^A-Z0-9_]/gi,'').slice(0,40));}},
          'expired-callback':()=>{if(!sent&&serial===id){sent=true;fail('TURNSTILE_EXPIRED');}},
          'timeout-callback':()=>{if(!sent&&serial===id){sent=true;fail('TURNSTILE_TIMEOUT');}}
        });
      }catch(_){fail('TURNSTILE_START_FAILED');}
    };
    $('sendMail').onclick=async()=>{
      if(busy||mailAttempted||!verified||!verifiedSummary)return;
      const recipient=$('email').value.trim();
      if(!$('email').checkValidity()||!recipient||recipient.length>254){$('mailStatus').textContent='Zadejte platnou testovací e-mailovou adresu.';return;}
      const m=/^https:\/\/www\.jojocatering\.cz\/kosik\/#jojo-cart=(live_[a-f0-9]{32})\.([a-f0-9]{64})$/.exec($('link').value);
      if(!m){$('mailStatus').textContent='Odkaz již není dostupný.';return;}
      const id=++serial;let sent=false;
      mailAttempted=true;$('sendMail').disabled=true;$('email').disabled=true;$('email').value='';
      setBusy(true);$('mailStatus').textContent='Připravujeme bezpečnostní ověření e-mailu…';
      const finish=(message,type,code)=>{
        if(serial!==id)return;serial++;cleanWidget();setBusy(false);
        $('mailStatus').className='status '+type;$('mailStatus').textContent=message;
        console.info('[JOJO MAIL V10]',{ok:type==='success',code,mailSubmitted:type==='success'?1:([ 'MAIL_DISABLED','SWITCH_DISABLED','RECIPIENT_NOT_ALLOWED','TURNSTILE_REJECTED','RATE_LIMITED','RECIPIENT_LIMIT','HOURLY_LIMIT','DAILY_LIMIT','ALREADY_REQUESTED','CART_NOT_FOUND','NOT_FOUND' ].includes(code)?0:null)});
      };
      const fail=code=>finish(({
        MAIL_DISABLED:'Odesílání e-mailem zatím není aktivní. Odkaz si můžete zkopírovat.',
        SWITCH_DISABLED:'Odesílání e-mailem je nyní vypnuté.',
        GATEWAY_NOT_READY:'E-mailovou službu se nyní nepodařilo připravit. Odkaz je stále k dispozici.',
        RATE_LIMITED:'Příliš mnoho pokusů. Zkuste to později.',
        RECIPIENT_LIMIT:'Denní limit pro tuto e-mailovou adresu byl dosažen.',
        HOURLY_LIMIT:'Hodinový limit odesílání byl dosažen.',
        DAILY_LIMIT:'Denní limit odesílání byl dosažen.',
        ALREADY_REQUESTED:'Odeslání tohoto košíku již bylo vyžádáno. Zkontrolujte svou schránku.',
        CART_NOT_FOUND:'Uložený košík už není dostupný.',
        NOT_FOUND:'Uložený košík už není dostupný.',
        REPLAY_BLOCKED:'Toto ověření už bylo použito. Odeslání nebylo potvrzeno.',
        RECIPIENT_NOT_ALLOWED:'Tato adresa není povolená pro interní test.',
        TURNSTILE_REJECTED:'Bezpečnostní ověření nebylo potvrzeno.',
        MAIL_UNCONFIRMED_DO_NOT_RETRY:'Odeslání nebylo potvrzeno. Zkontrolujte schránku a požadavek neopakujte.'
      }[code]||'E-mail se nepodařilo potvrdit. Požadavek automaticky neopakujte.'),'error',code);
      try{
        await ready();if(serial!==id)return;
        challengeTimer=setTimeout(()=>{if(!sent&&serial===id){sent=true;fail('TURNSTILE_TIMEOUT');}},120000);
        widget=window.turnstile.render(challenge,{
          sitekey:'0x4AAAAAAGpsY4RNDRZVEvqi',
          action:'cart_email',
          callback:async challengeToken=>{
            if(sent||serial!==id)return;sent=true;clearTimeout(challengeTimer);
            try{
              $('mailStatus').textContent='Odesíláme uložený košík…';
              const r=await request({action:'mailPublic',id:m[1],token:m[2],recipient,challengeToken},mailEndpoint);
              if(r.code!=='LIVE_MAIL_SUBMITTED'||r.mailSubmitted!==1||r.publicMailEnabled!==true||r.remindersEnabled!==false||r.ttlDays!==30||r.itemCount!==verifiedSummary.itemCount||r.totalCents!==verifiedSummary.totalCents)throw Error('MAIL_UNCONFIRMED_DO_NOT_RETRY');
              finish('E-mail byl předán poštovnímu serveru. Zkontrolujte svou schránku.','success',r.code);
            }catch(e){fail(/^[A-Z0-9_]{1,60}$/.test(e?.message||'')?e.message:'MAIL_UNCONFIRMED_DO_NOT_RETRY');}
          },
          'error-callback':c=>{if(!sent&&serial===id){sent=true;fail('TURNSTILE_'+String(c||'ERROR').replace(/[^A-Z0-9_]/gi,'').slice(0,40));}},
          'expired-callback':()=>{if(!sent&&serial===id){sent=true;fail('TURNSTILE_EXPIRED');}},
          'timeout-callback':()=>{if(!sent&&serial===id){sent=true;fail('TURNSTILE_TIMEOUT');}}
        });
      }catch(_){fail('TURNSTILE_START_FAILED');}
    };
    function mount(){
      const table=document.querySelector('.cart-table');
      if(!table?.querySelector('tr[data-micro="cartItem"]')){host.hidden=true;return;}
      if(dialog.open)return;
      host.hidden=false;
      if(!host.isConnected||host.previousElementSibling!==table)table.insertAdjacentElement('afterend',host);
    }
    let pending=false;
    new MutationObserver(()=>{if(!pending){pending=true;requestAnimationFrame(()=>{pending=false;mount();});}}).observe(document.body,{childList:true,subtree:true});
    mount();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
