(() => {
'use strict';
if (!document.body.classList.contains('in-index') && location.pathname !== '/') return;
if (document.getElementById('jojo-motion-v2')) return;
const style = document.createElement('style');
style.id = 'jojo-motion-v2';
style.textContent = `
@media (prefers-reduced-motion:no-preference){
@keyframes jojoRevealV2{from{opacity:.15;translate:0 16px}to{opacity:1;translate:0 0}}
.jojo-reveal-v2{animation:jojoRevealV2 .7s cubic-bezier(.22,.61,.36,1) both;animation-delay:var(--jojo-delay,0ms)}
@media(hover:hover) and (pointer:fine){
body.in-index .products-block .p{transition:translate .25s ease}
body.in-index .products-block .p:hover{translate:0 -3px}
body.in-index .products-block .p a.image{overflow:hidden}
body.in-index .products-block .p a.image img{transition:scale .35s ease}
body.in-index .products-block .p a.image:hover img{scale:1.04}
#jojo-hero a,#jojo-cat-nav a,#jojo-sety-promo-v4 a{transition:filter .2s ease}
#jojo-hero a:hover,#jojo-cat-nav a:hover,#jojo-sety-promo-v4 a:hover{filter:brightness(1.09)}
}}
`;
document.head.appendChild(style);
const selector='#jojo-hero,#jojo-cat-nav,#jojo-karty,#jojo-banner-party-bedynka,#jojo-sety-promo-v4,.products-block .p';
console.info('[JOJO Motion V2] CSS loaded',document.querySelectorAll(selector).length,'elements');
if(matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
const seen=new WeakSet();
const observer=new IntersectionObserver(entries=>{
let i=0;
entries.forEach(({target,isIntersecting})=>{
if(!isIntersecting)return;
observer.unobserve(target);
target.style.setProperty('--jojo-delay',Math.min(i++,4)*65+'ms');
target.classList.add('jojo-reveal-v2');
setTimeout(()=>{target.classList.remove('jojo-reveal-v2');target.style.removeProperty('--jojo-delay');},1100);
});
},{threshold:.08});
function scan(){document.querySelectorAll(selector).forEach(el=>{if(seen.has(el))return;seen.add(el);observer.observe(el);});}
scan();
let queued=false;
const mutations=new MutationObserver(()=>{if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;scan();});});
mutations.observe(document.body,{childList:true,subtree:true});
setTimeout(()=>{scan();mutations.disconnect();},20000);
})();
