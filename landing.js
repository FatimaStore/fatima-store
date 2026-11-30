const T={
ar:{lang:"English",eyebrow:"أهلاً بيك",tag:"كل خدماتنا في مكان واحد",sub:"بنقدم خدمات كتير، اختار اللي تحتاجه.",open:"افتح",soon:"قريبًا",newsvc:"خدمة جديدة",soonTxt:"خدمات تانية هتتضاف قريب"},
en:{lang:"عربي",eyebrow:"Welcome",tag:"All our services in one place",sub:"We offer many services. Pick the one you need.",open:"Open",soon:"Coming soon",newsvc:"New service",soonTxt:"More services will be added soon"}};
const SV=[
{href:"designer.html",ar:["صمّم جرابك","اختار موديل تليفونك وارفع صورتك وشوف الجراب."],en:["Design your case","Pick your phone, upload a photo and preview the case."],
 icon:'<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="13" y="5" width="22" height="38" rx="6"/><rect x="17" y="9" width="8" height="8" rx="3"/></svg>'},{},{}];
let lang=(()=>{try{return localStorage.getItem("fs_lang")||"ar"}catch(e){return"ar"}})();
const $=id=>document.getElementById(id);
function render(){const t=T[lang];
 document.documentElement.lang=lang;document.documentElement.dir=lang=="ar"?"rtl":"ltr";
 try{localStorage.setItem("fs_lang",lang)}catch(e){}
 $("langBtn").textContent=t.lang;$("eyebrow").textContent=t.eyebrow;$("tag").textContent=t.tag;$("sub").textContent=t.sub;
 $("services").innerHTML=SV.map((s,i)=>s.href?
  `<a class="svc" href="${s.href}" style="animation-delay:${1.2+i*.12}s"><div class="svc-ic">${s.icon}</div><h3>${s[lang][0]}</h3><p>${s[lang][1]}</p><span class="svc-go">${t.open}</span></a>`:
  `<div class="svc soon" style="animation-delay:${1.2+i*.12}s"><div class="svc-ic">+</div><h3>${t.newsvc}</h3><p>${t.soonTxt}</p><span class="svc-tag">${t.soon}</span></div>`).join("");}
$("langBtn").onclick=()=>{lang=lang=="ar"?"en":"ar";render()};
render();
