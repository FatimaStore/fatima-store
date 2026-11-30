const T={
ar:{lang:"English",eyebrow:"أهلاً بيك",tag:"كل خدماتنا في مكان واحد",sub:"ابدأ بتصميم جرابك على ذوقك، وخدمات تانية جاية قريب.",cta1:"شوف الخدمات",cta2:"صمّم جرابك",stitle:"إزاي تصمم جرابك",steps:[["اختار موديلك","حدد ماركة وموديل تليفونك."],["ارفع صورتك","صورتك بتتحط على شكل الجراب."],["شوف جرابك","حرّك الصورة وكبّرها وجرّب الألوان."]]},
en:{lang:"عربي",eyebrow:"Welcome",tag:"All our services in one place",sub:"Start by designing your own phone case. More services are coming soon.",cta1:"See services",cta2:"Design your case",stitle:"How to design your case",steps:[["Pick your phone","Choose the brand and model."],["Upload your image","Your image takes the shape of the case."],["Preview it","Move and zoom the image and try edge colors."]]}};
let lang=(()=>{try{return localStorage.getItem("fs_lang")||"ar"}catch(e){return"ar"}})();
const $=id=>document.getElementById(id);
function render(){const t=T[lang];
 document.documentElement.lang=lang;document.documentElement.dir=lang=="ar"?"rtl":"ltr";
 try{localStorage.setItem("fs_lang",lang)}catch(e){}
 $("langBtn").textContent=t.lang;$("eyebrow").textContent=t.eyebrow;$("tag").textContent=t.tag;$("sub").textContent=t.sub;$("cta1").textContent=t.cta1;$("cta2").textContent=t.cta2;$("stitle").textContent=t.stitle;
 $("steps").innerHTML=t.steps.map((s,i)=>`<div class="step-card" style="animation-delay:${.9+i*.15}s"><span class="step-n">${i+1}</span><b>${s[0]}</b><p>${s[1]}</p></div>`).join("");}
$("langBtn").onclick=()=>{lang=lang=="ar"?"en":"ar";render()};
render();
