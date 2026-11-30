const T={ar:{brand:"استوديو الجرابات",h:"صمّم جرابك بنفسك",sub:"اختار موديلك وارفع صورتك وشوفها على الجراب فورًا",s1:"اختار الماركة والموديل",q:"ابحث عن موديلك...",s2:"ارفع صورتك",upl:"اضغط لاختيار صورة",s3:"اظبط الصورة",hint:"اسحب الصورة لتحريكها واستخدم السلايدر للتكبير",s4:"لون الحواف",reset:"إعادة ضبط",save:"حمّل المعاينة",price:"180 جنيه + التوصيل",pn:"سعر تجريبي",lang:"English",back:"← كل الخدمات",sbg:"إزالة الخلفية",rm:"إزالة الخلفية",rs:"الصورة الأصلية",tol:"الحساسية",note:"بتشتغل كويس مع الخلفيات الواحدة (أبيض، ستوديو). مش بتفصل الشخص من خلفية مزدحمة.",sbase:"لون الجراب (يظهر مكان الشفاف)",busy:"جاري المعالجة..."},
en:{brand:"Case Studio",h:"Design your own case",sub:"Pick your phone, upload a photo and see it on the case instantly",s1:"Choose brand and model",q:"Search your model...",s2:"Upload your image",upl:"Tap to choose an image",s3:"Adjust the image",hint:"Drag the image to move it, use the slider to zoom",s4:"Edge color",reset:"Reset",save:"Download preview",price:"180 EGP + delivery",pn:"Demo price",lang:"عربي",back:"← All services",sbg:"Remove background",rm:"Remove background",rs:"Original image",tol:"Strength",note:"Works well on plain backgrounds (white, studio). It cannot cut a person out of a busy background.",sbase:"Case color (shows through transparent areas)",busy:"Working..."}};
// cam types: tri, dual, pill, s3 (3 separate circles), s4 (4 circles), quad, circ, bar, dpill
const B={
"Apple":[
["iPhone 16 Pro Max",77.6,163,12,"tri"],["iPhone 16 Pro",71.5,149.6,11,"tri"],["iPhone 16 Plus",77.8,160.9,11,"pill"],["iPhone 16",71.6,147.6,11,"pill"],
["iPhone 15 Pro Max",76.7,159.9,11,"tri"],["iPhone 15 Pro",70.6,146.6,11,"tri"],["iPhone 15 Plus",77.8,160.9,11,"dual"],["iPhone 15",71.6,147.6,11,"dual"],
["iPhone 14 Pro Max",77.6,160.7,11,"tri"],["iPhone 14 Pro",71.5,147.5,11,"tri"],["iPhone 14 Plus",78.1,160.8,10,"dual"],["iPhone 14",71.5,146.7,10,"dual"],
["iPhone 13 Pro Max",78.1,160.8,10,"tri"],["iPhone 13 Pro",71.5,146.7,10,"tri"],["iPhone 13",71.5,146.7,10,"dual"],["iPhone 12",71.5,146.7,10,"dual"],["iPhone 11",75.7,150.9,10,"dual"],["iPhone XR",75.7,150.9,10,"single"]],
"Samsung":[
["Galaxy S24 Ultra",79,162.3,5,"s4"],["Galaxy S24+",75.9,158.5,9,"s3"],["Galaxy S24",70.6,147,9,"s3"],["Galaxy S23 Ultra",78.1,163.4,5,"s4"],["Galaxy S23",70.9,146.3,9,"s3"],
["Galaxy A55",77.4,161.1,9,"s3"],["Galaxy A54",76.7,158.2,9,"s3"],["Galaxy A35",78,161.7,9,"s3"],["Galaxy A25",76.5,161,9,"s3"],["Galaxy A15",76.8,160.1,9,"s3"],["Galaxy A14",77.9,167.7,9,"s3"],["Galaxy A05s",77.8,168,9,"s3"]],
"Xiaomi":[
["Redmi Note 13 Pro",76,161.1,9,"quad"],["Redmi Note 13",75.7,161.1,9,"quad"],["Redmi Note 12",76,165.7,9,"quad"],["Redmi 13C",77.3,168,9,"quad"],["Redmi 12",75.6,168.6,9,"quad"],["Redmi A3",76.3,168.4,9,"dpill"],
["Poco X6 Pro",74.3,160.4,9,"quad"],["Poco X6",74.3,160.4,9,"quad"],["Poco M6 Pro",76.3,168.6,9,"quad"],["Xiaomi 14",71.5,152.8,10,"quad"],["Xiaomi 13T",75.7,162.2,10,"quad"]],
"Oppo":[
["Oppo Reno 11",74.3,162.2,10,"circ"],["Oppo Reno 10",74.2,162.2,10,"circ"],["Oppo A78",75.1,164,9,"circ"],["Oppo A58",75.1,165.6,9,"circ"],["Oppo A38",75.6,165.7,9,"circ"],["Oppo A18",75.6,163.8,9,"circ"],["Oppo A17",75.0,163.9,9,"circ"]],
"Realme":[
["Realme 12 Pro+",74.2,161.5,10,"circ"],["Realme 11 Pro",74.2,161.6,10,"circ"],["Realme C67",75.6,165.7,9,"circ"],["Realme C55",74.0,164,9,"dpill"],["Realme C53",76,167.9,9,"dpill"],["Realme Note 50",76.3,167.5,9,"dpill"]],
"Vivo/Honor":[
["Vivo Y36",75.5,163.9,9,"circ"],["Vivo Y27",76.2,164.1,9,"circ"],["Vivo V29",74.9,164.1,9,"circ"],["Honor X8b",74.9,161.9,9,"circ"],["Honor X7b",77,166,9,"quad"],["Honor 90",75.5,161.9,10,"circ"]],
"Infinix/Tecno":[
["Infinix Hot 40 Pro",76,168,9,"dpill"],["Infinix Hot 30",76.4,168.2,9,"dpill"],["Infinix Note 40",76,167,9,"circ"],["Infinix Smart 8",76.3,168,9,"dpill"],["Tecno Spark 20",76.4,168.2,9,"dpill"],["Tecno Camon 20",76.5,165,9,"circ"],["Tecno Spark Go",76.3,168,9,"dpill"]],
"Google/OnePlus":[
["Pixel 8 Pro",76.5,162.6,10,"bar"],["Pixel 8",70.8,150.5,10,"bar"],["Pixel 7",72.7,155.6,10,"bar"],["OnePlus 12",76.4,164.3,10,"circ"],["OnePlus Nord CE 3",72.1,162.2,9,"quad"]]
};
let lang=(()=>{try{return localStorage.getItem("fs_lang")||"ar"}catch(e){return"ar"}})(),brand="Apple",cur=B.Apple[3],img=null,ox=0,oy=0,sc=1,edge="#ffffff",caseBg="#f0f0f0",orig=null,anim={w:cur[1],h:cur[2],r:cur[3]};
const $=id=>document.getElementById(id),cv=$("cv"),ctx=cv.getContext("2d");
["#ffffff","#ff8fb3","#111111","#d4a017","#7c5cff","#2e86de"].forEach((c,i)=>{const s=document.createElement("span");s.style.background=c;if(!i)s.className="on";s.onclick=()=>{edge=c;[...$("sw").children].forEach(x=>x.className="");s.className="on";draw()};$("sw").appendChild(s)});
["#f0f0f0","#ffffff","#ffd1e3","#111111","#fff2b3","#cfe8ff"].forEach((c,i)=>{const s=document.createElement("span");s.style.background=c;if(!i)s.className="on";s.onclick=()=>{caseBg=c;[...$("sw2").children].forEach(x=>x.className="");s.className="on";draw()};$("sw2").appendChild(s)});
function brands(){$("brands").innerHTML="";Object.keys(B).forEach(b=>{const e=document.createElement("button");e.className="chip"+(b==brand?" on":"");e.textContent=b;e.onclick=()=>{brand=b;$("q").value="";brands();models();pick(B[b][0])};$("brands").appendChild(e)})}
function models(){const q=$("q").value.toLowerCase().trim(),box=$("models");box.innerHTML="";
 const list=q?Object.values(B).flat().filter(m=>m[0].toLowerCase().includes(q)):B[brand];
 list.forEach(m=>{const e=document.createElement("button");e.className="chip"+(m==cur?" on":"");e.textContent=m[0];e.onclick=()=>pick(m);box.appendChild(e)})}
function pick(m){cur=m;ox=oy=0;models();$("mname").textContent=m[0];tween()}
function tween(){const t=cur;(function s(){anim.w+=(t[1]-anim.w)*.2;anim.h+=(t[2]-anim.h)*.2;anim.r+=(t[3]-anim.r)*.2;draw();if(Math.abs(anim.w-t[1])+Math.abs(anim.h-t[2])>.1)requestAnimationFrame(s);else{anim={w:t[1],h:t[2],r:t[3]};draw()}})()}
function setLang(){const t=T[lang];try{localStorage.setItem("fs_lang",lang)}catch(e){}$("back").textContent=t.back;document.documentElement.lang=lang;document.documentElement.dir=lang=="ar"?"rtl":"ltr";$("h").style.fontFamily=lang=="ar"?"Cairo":"";
 $("h").textContent=t.h;$("sub").textContent=t.sub;$("s1").textContent=t.s1;$("q").placeholder=t.q;$("s2").textContent=t.s2;$("upl").textContent=t.upl;$("s3").textContent=t.s3;$("hint").textContent=t.hint;$("s4").textContent=t.s4;$("reset").textContent=t.reset;$("save").textContent=t.save;$("langBtn").textContent=t.lang;$("sbg").textContent=t.sbg;$("rmbg").textContent=t.rm;$("rsbg").textContent=t.rs;$("tolL").textContent=t.tol;$("bgnote").textContent=t.note;$("sbase").textContent=t.sbase;$("price").innerHTML=t.price+"<small>"+t.pn+"</small>";$("mname").textContent=cur[0]}
function rr(x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()}
function lens(x,y,r){ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fillStyle="#0b0b0f";ctx.fill();ctx.lineWidth=r*.28;ctx.strokeStyle="#6a6a74";ctx.stroke();ctx.beginPath();ctx.arc(x,y,r*.42,0,7);ctx.fillStyle="#26304a";ctx.fill();ctx.beginPath();ctx.arc(x-r*.2,y-r*.2,r*.14,0,7);ctx.fillStyle="#fff9";ctx.fill()}
function flash(x,y,r){ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fillStyle="#f6e7b4";ctx.fill()}
function camera(type,X,Y,k){const mod=(x,y,w,h,r)=>{ctx.fillStyle="#17171c";ctx.globalAlpha=.96;rr(X+x*k,Y+y*k,w*k,h*k,r*k);ctx.fill();ctx.globalAlpha=1;ctx.lineWidth=1.5;ctx.strokeStyle="#ffffff30";ctx.stroke()};
 const L=(x,y,r=5)=>lens(X+x*k,Y+y*k,r*k),F=(x,y,r=1.8)=>flash(X+x*k,Y+y*k,r*k);
 switch(type){
 case"tri":mod(4,4,35,35,8);L(13,13,6);L(13,30,6);L(30,21.5,6);F(31,10);break;
 case"dual":mod(4,4,29,29,8);L(12.5,12.5);L(24.5,24.5);F(25,10,1.6);break;
 case"pill":mod(5,5,17,33,8.5);L(13.5,14,6);L(13.5,29,6);break;
 case"single":mod(4,4,16,16,8);L(12,12,5.5);break;
 case"s3":L(11,11,5.2);L(11,24,5.2);L(11,37,5.2);break;
 case"s4":L(12,11,6);L(12,26,6);L(12,41,6);L(12,56,6);break;
 case"quad":mod(5,5,33,33,9);L(14,14,5.3);L(29,14,5.3);L(14,29,5.3);F(29,29,2);break;
 case"circ":mod(5,5,32,32,16);L(15,15,5.4);L(27,15,5.4);L(21,27,5.4);break;
 case"dpill":mod(7,6,15,28,7.5);L(14.5,14,5.2);L(14.5,26,5.2);break;
 case"bar":{ctx.fillStyle="#17171c";rr(X,Y+30*k,anim.w*k,17*k,0);ctx.fill();L(18,38.5,6);L(32,38.5,6);F(46,38.5,2)}break}}
function draw(){
 const pad=20,k=Math.min((cv.width-2*pad)/anim.w,(cv.height-2*pad)/anim.h);
 const W=anim.w*k,H=anim.h*k,X=(cv.width-W)/2,Y=(cv.height-H)/2,R=anim.r*k;
 ctx.clearRect(0,0,cv.width,cv.height);
 ctx.save();rr(X,Y,W,H,R);ctx.fillStyle=caseBg;ctx.fill();ctx.clip();
 if(img){const b=Math.max(W/img.width,H/img.height)*sc,iw=img.width*b,ih=img.height*b;ctx.drawImage(img,X+(W-iw)/2+ox,Y+(H-ih)/2+oy,iw,ih)}
 const g=ctx.createLinearGradient(X,Y,X+W,Y+H);g.addColorStop(0,"#fff5");g.addColorStop(.4,"#fff0");g.addColorStop(1,"#0002");ctx.fillStyle=g;ctx.fillRect(X,Y,W,H);
 if(cur[4]=="bar"){} camera(cur[4],X,Y,k);
 ctx.restore();
 ctx.lineWidth=8;ctx.strokeStyle=edge;rr(X+1,Y+1,W-2,H-2,R);ctx.stroke();
 ctx.lineWidth=1.5;ctx.strokeStyle="#0003";rr(X-.5,Y-.5,W+1,H+1,R);ctx.stroke();
 // side buttons
 ctx.fillStyle=edge;const bx=X+W+1;rr(bx,Y+H*.22,3,H*.1,1.5);ctx.fill();rr(X-4,Y+H*.2,3,H*.07,1.5);ctx.fill();rr(X-4,Y+H*.3,3,H*.07,1.5);ctx.fill();
}
$("q").oninput=models;
$("file").onchange=e=>{const f=e.target.files[0];if(!f)return;const i=new Image();i.onload=()=>{img=i;orig=i;ox=oy=0;sc=1;$("zoom").value=1;draw()};i.src=URL.createObjectURL(f)};
function setZ(v){sc=Math.min(4,Math.max(.4,v));$("zoom").value=sc;draw()}
$("zoom").oninput=e=>setZ(+e.target.value);
$("zp").onclick=()=>setZ(sc*1.15);$("zm").onclick=()=>setZ(sc/1.15);
cv.addEventListener("wheel",e=>{e.preventDefault();setZ(sc*(e.deltaY<0?1.06:1/1.06))},{passive:false});
$("rsbg").onclick=()=>{if(orig){img=orig;draw()}};
$("rmbg").onclick=()=>{if(!orig)return;const b=$("rmbg"),old=b.textContent;b.textContent=T[lang].busy;setTimeout(()=>{img=removeBg(orig,+$("tol").value);b.textContent=old;draw()},30)};
function removeBg(src,tol){
 const m=Math.min(1,900/Math.max(src.width,src.height)),w=Math.round(src.width*m),h=Math.round(src.height*m);
 const c=document.createElement("canvas");c.width=w;c.height=h;const x=c.getContext("2d");x.drawImage(src,0,0,w,h);
 const id=x.getImageData(0,0,w,h),d=id.data,N=w*h;
 // reference color: median of border pixels
 const rs=[],gs=[],bs=[];const add=(px,py)=>{const i=(py*w+px)*4;rs.push(d[i]);gs.push(d[i+1]);bs.push(d[i+2])};
 for(let i=0;i<w;i++){add(i,0);add(i,h-1)}for(let j=0;j<h;j++){add(0,j);add(w-1,j)}
 const med=a=>a.sort((p,q)=>p-q)[a.length>>1],R0=med(rs),G0=med(gs),B0=med(bs),t2=tol*tol;
 const near=p=>{const i=p*4,dr=d[i]-R0,dg=d[i+1]-G0,db=d[i+2]-B0;return dr*dr+dg*dg+db*db<=t2};
 const bg=new Uint8Array(N),st=[];
 const push=p=>{if(!bg[p]&&near(p)){bg[p]=1;st.push(p)}};
 for(let i=0;i<w;i++){push(i);push((h-1)*w+i)}for(let j=0;j<h;j++){push(j*w);push(j*w+w-1)}
 while(st.length){const p=st.pop(),px=p%w;if(px>0)push(p-1);if(px<w-1)push(p+1);if(p>=w)push(p-w);if(p<N-w)push(p+w)}
 // soften edge: alpha = average of 3x3 bg mask
 for(let y=0;y<h;y++)for(let xx=0;xx<w;xx++){const p=y*w+xx;let s=0,n=0;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const X=xx+dx,Y=y+dy;if(X>=0&&Y>=0&&X<w&&Y<h){s+=bg[Y*w+X];n++}}d[p*4+3]=Math.round(255*(1-s/n))}
 x.putImageData(id,0,0);return c}

$("reset").onclick=()=>{ox=oy=0;sc=1;$("zoom").value=1;draw()};
$("langBtn").onclick=()=>{lang=lang=="ar"?"en":"ar";setLang()};
$("save").onclick=()=>{const a=document.createElement("a");a.download="case-preview.png";a.href=cv.toDataURL();a.click()};
const ptr=new Map();let pd=0;
cv.onpointerdown=e=>{ptr.set(e.pointerId,[e.clientX,e.clientY]);cv.style.cursor="grabbing";cv.setPointerCapture(e.pointerId);if(ptr.size==2){const [p,q]=[...ptr.values()];pd=Math.hypot(p[0]-q[0],p[1]-q[1])}};
cv.onpointermove=e=>{if(!ptr.has(e.pointerId))return;const o=ptr.get(e.pointerId);ptr.set(e.pointerId,[e.clientX,e.clientY]);
 if(ptr.size>=2){const [p,q]=[...ptr.values()],dd=Math.hypot(p[0]-q[0],p[1]-q[1]);if(pd>0)setZ(sc*dd/pd);pd=dd;return}
 const r=cv.width/cv.getBoundingClientRect().width;ox+=(e.clientX-o[0])*r;oy+=(e.clientY-o[1])*r;draw()};
cv.onpointerup=cv.onpointercancel=e=>{ptr.delete(e.pointerId);pd=0;cv.style.cursor="grab"};
// demo image
(function(){const c=document.createElement("canvas");c.width=600;c.height=900;const x=c.getContext("2d");const g=x.createLinearGradient(0,0,600,900);g.addColorStop(0,"#ffd1e3");g.addColorStop(.5,"#ff9ec0");g.addColorStop(1,"#b79cff");x.fillStyle=g;x.fillRect(0,0,600,900);x.fillStyle="#fff7";for(let i=0;i<14;i++){x.beginPath();x.arc(60+(i*97)%520,160+(i*181)%700,30+i*5,0,7);x.fill()}

const i=new Image();i.onload=()=>{if(!img){img=i;orig=i;draw()}};i.src=c.toDataURL()})();
brands();models();setLang();draw();
