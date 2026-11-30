// Order form: sends the order and the case preview image to the Google Sheet backend (see config.js).
(function(){
const OT={
ar:{h:"اطلب جرابك",name:"الاسم",phone:"رقم الموبايل",addr:"العنوان",notes:"ملاحظات (اختياري)",send:"ابعت الطلب",sending:"جاري الإرسال...",
 noimg:"ارفع صورتك الأول عشان نبعتها مع الطلب.",bad:"اكتب الاسم ورقم موبايل صحيح.",err:"حصلت مشكلة وماقدرناش نبعت الطلب. حاول تاني.",
 ok:"وصلنا طلبك. رقم الطلب: ",okn:"هنتواصل معاك لتأكيده.",hint:"هنبعت الموديل وشكل الجراب اللي صممته مع الطلب."},
en:{h:"Order your case",name:"Name",phone:"Mobile number",addr:"Address",notes:"Notes (optional)",send:"Send order",sending:"Sending...",
 noimg:"Upload your image first so we can send it with the order.",bad:"Enter your name and a valid mobile number.",err:"Something went wrong and the order was not sent. Please try again.",
 ok:"We got your order. Order number: ",okn:"We will contact you to confirm it.",hint:"We send the model and your case design with the order."}};
const $=id=>document.getElementById(id);
let busy=false;
window.orderLang=function(lang){const t=OT[lang];
 $("oh").textContent=t.h;$("on").placeholder=t.name;$("op").placeholder=t.phone;$("oa").placeholder=t.addr;$("ono").placeholder=t.notes;$("osend").textContent=busy?t.sending:t.send;$("ohint").textContent=t.hint;};
function msg(txt,ok){const m=$("omsg");m.textContent=txt;m.className="omsg "+(ok?"ok":"bad")}
window.orderSubmit=async function(lang,getState){
 if(busy)return;const t=OT[lang],s=getState();
 const name=$("on").value.trim(),phone=$("op").value.trim();
 if(!s.hasImage){msg(t.noimg,false);return}
 if(!name||!/^[0-9+\s\-]{8,20}$/.test(phone)){msg(t.bad,false);return}
 busy=true;$("osend").disabled=true;$("osend").textContent=t.sending;msg("",true);
 try{
  const body={name:name,phone:phone,address:$("oa").value.trim(),notes:(s.clear?"[Clear silicone case] ":"[Case color "+(s.color||"")+"] ")+$("ono").value.trim(),website:$("ohp").value,
   brand:s.brand,model:s.model,price:String(SHOP.PRICE_EGP),image:s.image};
  const r=await fetch(SHOP.ENDPOINT,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(body)});
  const j=await r.json();
  if(j&&j.ok){msg(t.ok+(j.orderId||"")+". "+t.okn,true);["on","op","oa","ono"].forEach(i=>$(i).value="")}
  else msg(t.err,false);
 }catch(e){msg(t.err,false)}
 busy=false;$("osend").disabled=false;$("osend").textContent=t.send;
};
})();
