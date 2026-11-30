(function(){
var L=(function(){try{return localStorage.getItem("fs_lang")||"ar"}catch(e){return"ar"}})();
var S={ar:[["اختار موديلك","حدد ماركة وموديل تليفونك."],["ارفع صورتك","صورتك بتتحط على شكل الجراب."],["شوف جرابك","حرّك الصورة وكبّرها وجرّب الألوان."]],
en:[["Pick your phone","Choose the brand and model."],["Upload your image","Your image takes the shape of the case."],["Preview it","Move and zoom the image and try edge colors."]]}[L];
window.FS_MIN=3600;
var el=document.getElementById("ldSteps");if(!el)return;
el.innerHTML=S.map(function(s,i){return '<div class="ld-step" style="animation-delay:'+(.5+i*.8)+'s"><i>'+(i+1)+'</i><div><b>'+s[0]+'</b><small>'+s[1]+'</small></div></div>'}).join("");
})();
