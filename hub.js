const T={
ar:{h:"خدماتنا",sub:"اختار الخدمة اللي محتاجها",lang:"English",open:"افتح",soon:"قريبًا",newsvc:"خدمة جديدة"},
en:{h:"Our services",sub:"Choose the service you need",lang:"عربي",open:"Open",soon:"Coming soon",newsvc:"New service"}};
const SV=[
{id:"case",href:"designer.html",ar:["صمّم جرابك","اختار موديل تليفونك وارفع صورتك وشوف الجراب قبل ما تطلبه."],en:["Design your case","Pick your phone, upload a photo and preview your case before you order."],
 icon:'<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="13" y="5" width="22" height="38" rx="6"/><rect x="17" y="9" width="8" height="8" rx="3"/></svg>'},
{id:"s2"},{id:"s3"}];
let lang=(()=>{try{return localStorage.getItem("fs_lang")||"ar"}catch(e){return"ar"}})();
const $=id=>document.getElementById(id);
function render(){const t=T[lang];
 document.documentElement.lang=lang;document.documentElement.dir=lang=="ar"?"rtl":"ltr";
 try{localStorage.setItem("fs_lang",lang)}catch(e){}
 $("h").textContent=t.h;$("sub").textContent=t.sub;$("langBtn").textContent=t.lang;
 $("services").innerHTML=SV.map((s,i)=>s.href?
  `<a class="svc" href="${s.href}" style="animation-delay:${.15+i*.1}s"><div class="svc-ic">${s.icon}</div><h3>${s[lang][0]}</h3><p>${s[lang][1]}</p><span class="svc-go">${t.open}</span></a>`:
  `<div class="svc soon" style="animation-delay:${.15+i*.1}s"><div class="svc-ic">+</div><h3>${t.newsvc}</h3><p></p><span class="svc-tag">${t.soon}</span></div>`).join("");}
$("langBtn").onclick=()=>{lang=lang=="ar"?"en":"ar";render()};
render();
