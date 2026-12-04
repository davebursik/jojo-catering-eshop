(()=>{'use strict';
if(window.__jojoHeaderV2||/^\/(objednavka|kosik)(\/|$)/.test(location.pathname))return;
window.__jojoHeaderV2=true;
const css=`
@media(min-width: 992px){
#navigation.jojo-native-v2{background:#fbf1e2!important;color:#4c1536!important;}
#navigation.jojo-native-v2 .navigation-in{background:transparent!important;}
#navigation.jojo-native-v2 .navigation-in>ul>li>a{color:#4c1536!important;font-weight:700;}
#navigation.jojo-native-v2 .navigation-in>ul>li>a:hover,#navigation.jojo-native-v2 .navigation-in>ul>li>a:focus-visible{background:#f0e2d0!important;}
#navigation.jojo-native-v2 .navigation-in>ul>li.jojo-sets-link>a{background:#4c1536!important;color:#fff!important;border-radius:6px;padding:10px 15px;margin:5px 8px 5px 0;line-height:1.4;}
#navigation.jojo-native-v2 .navigation-in>ul>li>ul{background:#fff;box-shadow:0 12px 24px #32102418;}
#navigation.jojo-native-v2 .navigation-in>ul>li>ul a{color:#4c1536!important;}
}
`;
function init(){const nav=document.querySelector('#navigation');const list=nav?.querySelector('.navigation-in > ul');if(!list||!list.children.length)return false;
if(!document.getElementById('jojo-header-v2-css')){const s=document.createElement('style');s.id='jojo-header-v2-css';s.textContent=css;document.head.append(s);}
nav.classList.add('jojo-native-v2');
if(!Array.from(list.querySelectorAll('a[href]')).some(a=>{try{return new URL(a.href).pathname.replace(/\/$/,'')==='/cateringove-sety';}catch{return false;}})){
const li=document.createElement('li');li.className='jojo-sets-link';const a=document.createElement('a');a.href='/cateringove-sety/';const span=document.createElement('span');span.textContent='Cateringové sety';a.append(span);li.append(a);list.prepend(li);}
return true;}
let n=0;function start(){if(!init()&&++n<40)setTimeout(start,250);}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
