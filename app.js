const $=s=>document.querySelector(s),m=$('#m');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
let D={pin:'',secs:['عقد تجديد الصداقة ٢٠٢٧–٢٠٢٨','أجمل الذكريات','أمنياتنا','المستقبل'].map((n,i)=>({id:'s'+i,n,items:[]})),seal:{},trash:[],look:{}},db,open=false,cur=null;
const st=()=>db.transaction('a','readwrite').objectStore('a');
const save=()=>{st().put(D,'d').onerror=()=>alert('لم يتم الحفظ')};
let svT;const saveSoon=()=>{clearTimeout(svT);svT=setTimeout(save,300)};
const rq=indexedDB.open('ahd',1);
rq.onupgradeneeded=()=>rq.result.createObjectStore('a');
rq.onsuccess=()=>{db=rq.result;const g=st().get('d');g.onsuccess=()=>{D=g.result||D;look();gate()}};

/* ---------- ألوان ---------- */
const DEF={bg:'#0d0618',card:'#1b0d33',a:'#8d5bd6',g:'#d9bd7a',t:'#f1e9ff'};
const rgb=h=>{h=h.replace('#','');if(h.length==3)h=[...h].map(c=>c+c).join('');const n=parseInt(h,16);return[n>>16&255,n>>8&255,n&255]};
const hex=(r,g,b)=>'#'+[r,g,b].map(v=>Math.round(Math.max(0,Math.min(255,v))).toString(16).padStart(2,'0')).join('');
const mix=(a,b,t)=>{const A=rgb(a),B=rgb(b);return hex(...A.map((v,i)=>v+(B[i]-v)*t))};
const hsv2rgb=(h,s,v)=>{const f=n=>{const k=(n+h/60)%6;return v-v*s*Math.max(0,Math.min(k,4-k,1))};return[f(5)*255,f(3)*255,f(1)*255]};
const rgb2hsv=([r,g,b])=>{r/=255;g/=255;b/=255;const M=Math.max(r,g,b),n=Math.min(r,g,b),d=M-n;let h=0;if(d){h=M==r?((g-b)/d)%6:M==g?(b-r)/d+2:(r-g)/d+4;h*=60;if(h<0)h+=360}return[h,M?d/M:0,M]};
let TH={...DEF},TC={};
function tc(){TC={top:mix(TH.bg,'#000000',.4),mid:mix(TH.a,TH.bg,.45),low:mix(TH.bg,TH.card,.5),star:mix(TH.g,'#ffffff',.5),mt:mix(TH.bg,'#000000',.35),pool:mix(TH.a,'#ffffff',.25)+'55',streak:mix(TH.a,'#ffffff',.8),bird:TH.g,moon:mix(TH.g,'#ffffff',.35)}}
tc();

/* ---------- خطوط ---------- */
const FONTS=['Tajawal','Amiri','Aref Ruqaa','Cairo','Almarai','El Messiri','Reem Kufi','Harmattan','Lateef','Scheherazade New','Markazi Text','Changa','Mada','Lalezar','Katibeh','Rakkas','Noto Naskh Arabic','Noto Kufi Arabic','Lemonada','Mirza','Jomhuria','Kufam','Vibes','Rubik'];
const loaded=new Set(['Tajawal','Amiri','Aref Ruqaa']);
function loadFont(n){if(loaded.has(n))return;loaded.add(n);const l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family='+n.replace(/ /g,'+')+'&display=swap';document.head.append(l)}

function look(){const l=D.look||(D.look={}),s=document.documentElement.style;
 for(const k in DEF){TH[k]=l[k]||DEF[k];s.setProperty('--'+k,TH[k])}
 const f=l.f||'Tajawal',h=l.h||'Aref Ruqaa';loadFont(f);loadFont(h);
 s.setProperty('--f',`"${f}"`);s.setProperty('--h',`"${h}"`);s.setProperty('--fs',(l.fs||17)+'px');
 TH.bx=l.bx||TH.card;TH.bc=l.bc||TH.g;s.setProperty('--bx',TH.bx);s.setProperty('--bc',TH.bc);
 s.setProperty('--tr',l.tr||'40px 10px');s.setProperty('--ir',l.ir||'10px 28px');s.setProperty('--bw',(l.bw??1)+'px');s.setProperty('--op',(l.op||100)+'%');s.setProperty('--ol',l.ol===0?'0px':'1px');
 document.querySelector('meta[name=theme-color]').content=TH.bg;
 const none=!l.img&&l.scene==='none';$('#hero').style.backgroundImage=l.img?`url("${l.img}")`:'';$('#c').style.display=(l.img||none)?'none':'';$('#hero').style.height=none?'24vh':'';
 tc();if(still)requestAnimationFrame(draw)}

/* ---------- عجلة الألوان ---------- */
function wheel(init,onchange){
 const box=document.createElement('div');box.className='wheel';
 const S=220,R=S/2,cv=document.createElement('canvas');cv.width=cv.height=S;const ctx=cv.getContext('2d');
 let[h,s,v]=rgb2hsv(rgb(init));
 const sl=document.createElement('input');sl.type='range';sl.min=0;sl.max=100;sl.value=v*100;
 const hx=document.createElement('input');hx.type='text';hx.maxLength=7;
 const sw=document.createElement('div');sw.className='sw';
 function paint(){const im=ctx.createImageData(S,S);
  for(let y=0;y<S;y++)for(let x=0;x<S;x++){const dx=x-R,dy=y-R,d=Math.hypot(dx,dy);if(d>R)continue;
   const hh=(Math.atan2(dy,dx)*180/Math.PI+360)%360,c=hsv2rgb(hh,d/R,v),i=(y*S+x)*4;im.data[i]=c[0];im.data[i+1]=c[1];im.data[i+2]=c[2];im.data[i+3]=255}
  ctx.putImageData(im,0,0);const a=h*Math.PI/180,px=R+Math.cos(a)*s*R,py=R+Math.sin(a)*s*R;
  ctx.beginPath();ctx.arc(px,py,9,0,7);ctx.lineWidth=3;ctx.strokeStyle='#fff';ctx.stroke();ctx.lineWidth=1;ctx.strokeStyle='#000';ctx.stroke()}
 function upd(fire=true){const c=hex(...hsv2rgb(h,s,v));hx.value=c;sw.style.background=c;paint();if(fire)onchange(c)}
 function pt(e){const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*S-R,y=(e.clientY-r.top)/r.height*S-R;h=(Math.atan2(y,x)*180/Math.PI+360)%360;s=Math.min(1,Math.hypot(x,y)/R);upd()}
 cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);pt(e);cv.onpointermove=pt};
 cv.onpointerup=cv.onpointercancel=()=>{cv.onpointermove=null;save()};
 sl.oninput=()=>{v=sl.value/100;upd()};sl.onchange=save;
 hx.onchange=()=>{if(/^#[0-9a-f]{6}$/i.test(hx.value)){[h,s,v]=rgb2hsv(rgb(hx.value));sl.value=v*100;upd()}};
 upd(false);box.append(cv,sl,sw,hx);return box}

/* ---------- سحب لإعادة الترتيب (ضغط مطوّل ثانيتين) ---------- */
let LPon=false,swallow=false;
document.addEventListener('touchmove',e=>{if(LPon)e.preventDefault()},{passive:false});
function sortable(box,sel,done,LP=2000){
 box.addEventListener('contextmenu',e=>{if(e.target.closest(sel))e.preventDefault()});
 box.addEventListener('click',e=>{if(swallow){e.stopPropagation();e.preventDefault()}},true);
 box.addEventListener('pointerdown',e=>{
  if(e.button>0)return;const el=e.target.closest(sel);if(!el||el.parentNode!==box)return;
  const b=e.target.closest('button');if(b&&!b.classList.contains('tile'))return;
  const sx=e.clientX,sy=e.clientY;let t,on=false,grab=0;
  const mv=ev=>{
   if(!on){if(Math.hypot(ev.clientX-sx,ev.clientY-sy)>10)clearTimeout(t);return}
   const y=ev.clientY;
   for(const sib of[...box.children]){if(sib===el||!sib.matches(sel))continue;const r=sib.getBoundingClientRect(),mid=(r.top+r.bottom)/2;
    if(y>r.top&&y<r.bottom){const after=el.compareDocumentPosition(sib)&4;if(after&&y>mid)box.insertBefore(el,sib.nextSibling);else if(!after&&y<mid)box.insertBefore(el,sib);break}}
   el.style.transform='';const top=el.getBoundingClientRect().top;el.style.transform=`translateY(${y-grab-top}px) scale(1.03)`;
   if(y<90)scrollBy(0,-14);else if(y>innerHeight-90)scrollBy(0,14)};
  const up=()=>{clearTimeout(t);removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);
   if(on){LPon=false;el.classList.remove('drag');el.style.transform='';swallow=true;setTimeout(()=>swallow=false,350);
    done([...box.children].filter(c=>c.matches(sel)).map(c=>c._o))}};
  t=setTimeout(()=>{on=true;LPon=true;grab=sy-el.getBoundingClientRect().top;el.classList.add('drag');navigator.vibrate&&navigator.vibrate(40)},LP);
  addEventListener('pointermove',mv);addEventListener('pointerup',up);addEventListener('pointercancel',up)})}

/* ---------- الشاشات ---------- */
function gate(){m.innerHTML=`<h2>${esc((D.look&&D.look.lock)||'نايس تو ميت يو')}</h2><p class="sub">${D.pin?'اكتبي تاريخ صداقتنا':'اختاري تاريخ بداية صداقتكما'}</p><input type="date" id="d"><div class="row"><button id="ok">ادخلي</button></div>`;
 $('#ok').onclick=()=>{const v=$('#d').value;if(!v)return;if(!D.pin){D.pin=v;save()}if(v!==D.pin)return alert('التاريخ غير صحيح');open=true;home()}}

/* ---------- القلب الكبير ---------- */
const HP=[[100,178],[22,124,0,74,30,38],[54,10,90,20,100,50],[110,20,146,10,170,38],[200,74,178,124,100,178]];
const hpath=k=>{const f=(v,i)=>(i%2?105+(v-105)*k:100+(v-100)*k).toFixed(1);const p=a=>a.map((v,i)=>f(v,i)).join(' ');return`M${p(HP[0])}`+HP.slice(1).map(a=>`C${p(a)}`).join('')+'Z'};
function heart(){const l=D.look||{},ring=(l.hr||'Love you')+' ♥ ',mid=l.hm||"Ti'amo",low=l.hl||'Tisor';
 const d=document.createElement('div');d.className='heart';
 d.innerHTML=`<svg viewBox="-12 -6 224 204" dir="ltr" aria-label="${esc(mid)}"><defs><radialGradient id="hg" cx=".5" cy=".45" r=".6"><stop offset="0" stop-color="${TH.a}" stop-opacity=".5"/><stop offset="1" stop-color="${TH.a}" stop-opacity=".06"/></radialGradient><path id="hp1" d="${hpath(1)}"/><path id="hp2" d="${hpath(.8)}"/></defs><path d="${hpath(.97)}" fill="url(#hg)"/><text font-size="11.5" fill="${TH.g}" style="font-family:var(--h),serif"><textPath href="#hp1" id="t1"></textPath></text><text font-size="10" fill="${TH.t}" opacity=".85" style="font-family:var(--h),serif"><textPath href="#hp2" id="t2"></textPath></text><text x="100" y="96" text-anchor="middle" font-size="27" fill="${TH.g}" style="font-family:var(--h),serif">${esc(mid)}</text><text x="100" y="124" text-anchor="middle" font-size="21" fill="${TH.t}" style="font-family:var(--h),serif">${esc(low)}</text></svg>`;
 requestAnimationFrame(()=>{[['hp1','t1'],['hp2','t2']].forEach(([p,t])=>{const P=d.querySelector('#'+p),T=d.querySelector('#'+t);if(!P||!T)return;const L=P.getTotalLength();T.textContent=ring;const w=T.getComputedTextLength()||60,k=Math.max(1,Math.round(L/w));T.textContent=ring.repeat(k);T.setAttribute('textLength',L);T.setAttribute('lengthAdjust','spacing')})});
 return d}
let rec=null;const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
function mic(ta,b){if(rec){rec.stop();return}
 if(!SR)return alert('هذا المتصفح لا يدعم الإملاء الصوتي هنا، استخدمي ميكروفون لوحة المفاتيح');
 rec=new SR();rec.lang='ar-SA';rec.continuous=true;rec.interimResults=false;
 rec.onresult=e=>{for(let i=e.resultIndex;i<e.results.length;i++)if(e.results[i].isFinal)ta.value+=(ta.value?' ':'')+e.results[i][0].transcript};
 rec.onend=()=>{rec=null;b.textContent='🎤 إملاء صوتي'};rec.onerror=e=>{if(e.error!=='no-speech')alert('تعذر استخدام الميكروفون: '+e.error)};
 b.textContent='⏹ إيقاف';rec.start()}
const btn=(t,f,c='')=>{const b=document.createElement('button');b.textContent=t;b.className=c;b.onclick=f;return b};
const hint=()=>{const p=document.createElement('p');p.className='hint';p.textContent='للترتيب: اضغطي مطولًا ثانيتين ثم اسحبي دون رفع إصبعك';return p};
function home(){cur=null;m.innerHTML='';m.append(heart());const list=document.createElement('div');
 D.secs.forEach(s=>{const b=btn(s.n,()=>section(s),'tile sortable');b._o=s;list.append(b)});m.append(list);
 if(D.secs.length>1)m.append(hint());
 sortable(list,'.tile',a=>{D.secs=a;save()});
 const r=document.createElement('div');r.className='row';
 r.append(btn('قسم جديد',()=>{const n=prompt('اسم القسم');if(n){D.secs.push({id:'s'+Date.now(),n,items:[]});save();home()}}),btn('سلة المحذوفات',trash),btn('المظهر والنسخ',settings));m.append(r)}
function section(s){cur=s;m.innerHTML=`<h2>${esc(s.n)}</h2>`;
 const top=document.createElement('div');top.className='row';
 top.append(btn('رجوع',home),btn('إضافة',()=>form(s)),btn('تغيير الاسم',()=>{const n=prompt('الاسم',s.n);if(n){s.n=n;save();section(s)}}),btn('حذف القسم',()=>{if(confirm('نقل القسم للسلة؟')){D.secs=D.secs.filter(x=>x!==s);D.trash.push({sec:s});save();home()}}));
 if(s.manual)top.append(btn('ترتيب بالتاريخ',()=>{s.manual=false;save();section(s)}));m.append(top);
 if(!s.items.length)m.insertAdjacentHTML('beforeend','<p style="text-align:center">لسه فاضي، ابدئي بأول إضافة.</p>');
 const list=document.createElement('div');m.append(list);
 const arr=s.manual?s.items:[...s.items].sort((a,b)=>a.date.localeCompare(b.date));
 arr.forEach(it=>{const e=document.createElement('div');e.className='item sortable';e._o=it;
  e.innerHTML=`<small>${esc(it.date)}${it.done?' • تحققت ✓':''}</small><div>${esc(it.text)}</div>${it.img?`<img src="${esc(it.img)}" alt="">`:''}`;
  const r=document.createElement('div');r.className='row';
  if(s.id==='s2')r.append(btn(it.done?'لم تتحقق':'تحققت',()=>{it.done=!it.done;save();section(s)}));
  r.append(btn('تعديل',()=>form(s,it)),btn('حذف',()=>{s.items=s.items.filter(x=>x!==it);D.trash.push({sid:s.id,it});save();section(s)}));e.append(r);list.append(e)});
 if(arr.length>1)m.append(hint());
 sortable(list,'.item',a=>{s.items=a;s.manual=true;save();section(s)});
 if(s.id==='s0'){const r=document.createElement('div');r.className='row';['رحا','رناد'].forEach(n=>r.append(btn((D.seal[n]?'ختمت ':'ختم ')+n,()=>{D.seal[n]=!D.seal[n];save();section(s)},'seal'+(D.seal[n]?' on':''))));m.append(r)}}
function form(s,it){m.innerHTML=`<h2>${it?'تعديل':'إضافة'}</h2><textarea id="x" rows="5">${esc(it?.text)}</textarea><input type="date" id="d" value="${esc(it?.date||new Date().toLocaleDateString('en-CA'))}"><input type="file" id="p" accept="image/*"><div class="row"></div>`;
 const mb=btn('🎤 إملاء صوتي',()=>mic($('#x'),mb));m.lastChild.append(mb,btn('حفظ',async()=>{const f=$('#p').files[0],o=it||{};const text=$('#x').value,img=f?await pic(f):o.img;Object.assign(o,{text,date:$('#d').value,img});if(!it)s.items.push(o);save();section(s)}),btn('إلغاء',()=>section(s)))}
const pic=f=>new Promise(r=>{const i=new Image;i.onload=()=>{const k=Math.min(1,1200/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=i.width*k;c.height=i.height*k;c.getContext('2d').drawImage(i,0,0,c.width,c.height);r(c.toDataURL('image/jpeg',.8))};i.src=URL.createObjectURL(f)});
function trash(){m.innerHTML='<h2>سلة المحذوفات</h2>';m.append(btn('رجوع',home));D.trash.forEach(t=>{const e=document.createElement('div');e.className='item';e.textContent=t.sec?t.sec.n:t.it.text;
 e.append(document.createElement('br'),btn('استرجاع',()=>{if(t.sec)D.secs.push(t.sec);else{const s=D.secs.find(x=>x.id===t.sid);if(!s)return alert('استرجعي القسم أولاً');s.items.push(t.it)}D.trash=D.trash.filter(x=>x!==t);save();trash()}));m.append(e)})}

const PRE=[['بنفسجي ليلي',{bg:'#0d0618',card:'#1b0d33',a:'#8d5bd6',g:'#d9bd7a',t:'#f1e9ff'}],
 ['وردي',{bg:'#1a0a14',card:'#2e1223',a:'#e0679b',g:'#f3c9a0',t:'#fff0f6'}],
 ['أزرق محيط',{bg:'#04101c',card:'#0a2236',a:'#2f8fd6',g:'#9fe0e8',t:'#e8f6ff'}],
 ['زمردي',{bg:'#04140f',card:'#0b2a20',a:'#2fb585',g:'#e2c98a',t:'#eafff5'}],
 ['غروب',{bg:'#1a0b08',card:'#331710',a:'#e0663a',g:'#f5c26b',t:'#fff1e6'}]];
const SHP=[['الأصلي','40px 10px','10px 28px'],['كبسولة','999px','28px'],['حاد','0px','0px'],['مستدير','22px','22px'],['ورقة','40px 4px 40px 4px','4px 28px 4px 28px']];
const COLS=[['bg','الخلفية'],['card','البطاقات'],['bx','لون الصناديق'],['bc','لون إطار الصناديق'],['a','لون الشلال والتمييز'],['g','الذهبي (العناوين)'],['t','لون النص']];
function settings(){const l=D.look;m.innerHTML='<h2>المظهر والنسخ</h2>';
 m.insertAdjacentHTML('beforeend','<h3>ثيمات جاهزة</h3>');
 const pr=document.createElement('div');pr.className='row';
 PRE.forEach(([n,v])=>pr.append(btn(n,()=>{Object.assign(l,v);delete l.bx;delete l.bc;look();save();settings()})));m.append(pr);
 m.insertAdjacentHTML('beforeend','<h3>الألوان — اضغطي على اللون لفتح العجلة</h3>');
 const cr=document.createElement('div');cr.className='row';const wb=document.createElement('div');let openK=null;
 COLS.forEach(([k,n])=>{const b=btn('',()=>{wb.innerHTML='';if(openK===k){openK=null;return}openK=k;
   wb.append(wheel(TH[k],c=>{l[k]=c;look();b.querySelector('i').style.background=c}))},'chip');
  b.innerHTML=`<i style="background:${TH[k]}"></i>${n}`;cr.append(b)});
 m.append(cr,wb);
 const fsel=(label,key,def)=>{m.insertAdjacentHTML('beforeend',`<h3>${label}</h3>`);const s=document.createElement('select');FONTS.forEach(x=>s.add(new Option(x,x)));s.value=l[key]||def;s.onchange=()=>{l[key]=s.value;look();save()};m.append(s)};
 fsel('خط النصوص','f','Tajawal');fsel('خط العناوين','h','Aref Ruqaa');
 
 m.insertAdjacentHTML('beforeend','<h3>شكل الصناديق</h3>');
 const sr=document.createElement('div');sr.className='row';
 SHP.forEach(([n,a,b])=>sr.append(btn(n,()=>{l.tr=a;l.ir=b;look();save()})));m.append(sr);
 const sl=(lab,min,max,val,fn)=>{m.insertAdjacentHTML('beforeend',`<p style="margin:6px 0 0">${lab}</p>`);const i=document.createElement('input');i.type='range';i.min=min;i.max=max;i.value=val;i.oninput=()=>{fn(+i.value);look();saveSoon()};m.append(i)};
 sl('استدارة الزوايا',0,50,parseInt(l.tr)||0,v=>{l.tr=l.ir=v+'px'});
 sl('سماكة الإطار',0,6,l.bw??1,v=>l.bw=v);
 sl('شفافية الصندوق',15,100,l.op||100,v=>l.op=v);
 m.append(btn('إطار خارجي: تشغيل / إيقاف',()=>{l.ol=l.ol===0?1:0;look();save()}));
 m.insertAdjacentHTML('beforeend','<h3>العبارات</h3>');
 [['lock','عبارة القفل','نايس تو ميت يو'],['hr','عبارة محيط القلب','Love you'],['hm','وسط القلب',"Ti'amo"],['hl','تحت وسط القلب','Tisor']].forEach(([k,n,d])=>{m.insertAdjacentHTML('beforeend',`<p style="margin:6px 0 0">${n}</p>`);const i=document.createElement('input');i.type='text';i.value=l[k]||d;i.oninput=()=>{l[k]=i.value.trim()||d;saveSoon()};m.append(i)});
 m.insertAdjacentHTML('beforeend',`<h3>حجم الخط</h3><input type="range" id="fs" min="14" max="26" value="${l.fs||17}">`);
 $('#fs').oninput=e=>{l.fs=+e.target.value;look();saveSoon()};
 m.insertAdjacentHTML('beforeend','<h3>الخلفية العلوية</h3><div id="sc"></div><p>أو صورة / GIF متحرك خاص بك</p><input type="file" id="h" accept="image/*"><h3>النسخ الاحتياطي</h3><p>استيراد نسخة (تستبدل الحالية)</p><input type="file" id="i" accept=".json">');
 const ss=document.createElement('select');[['falls','الشلال'],['stars','سماء نجوم'],['aurora','شفق'],['rain','مطر'],['snow','ثلج'],['fireflies','يراعات'],['waves','أمواج'],['none','بدون خلفية متحركة']].forEach(([v,n])=>ss.add(new Option(n,v)));ss.value=l.scene||'falls';ss.onchange=()=>{l.scene=ss.value;delete l.img;look();save()};$('#sc').append(ss);
 $('#h').onchange=async e=>{const f=e.target.files[0];if(!f)return;if(f.type==='image/gif'){if(f.size>6e6)return alert('ملف GIF كبير، اختاري أقل من 6 ميغا');l.img=await new Promise(r=>{const fr=new FileReader;fr.onload=()=>r(fr.result);fr.readAsDataURL(f)})}else l.img=await pic(f);look();save()};
 $('#i').onchange=async e=>{try{const n=JSON.parse(await e.target.files[0].text());if(!Array.isArray(n.secs))throw 0;D=n;save();look();home()}catch{alert('الملف غير صالح')}};
 const r=document.createElement('div');r.className='row';
 r.append(btn('المشهد المتحرك',()=>{delete l.img;look();save()}),btn('تصدير نسخة',()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(D)]));a.download='ahd.json';a.click()}),btn('استعادة الافتراضي',()=>{if(confirm('إعادة الألوان والخطوط للأصل؟')){D.look={};look();save();settings()}}),btn('رجوع',home));m.append(r)}

/* ---------- الشلال (يتبع ألوان المظهر) ---------- */
const c=$('#c'),x=c.getContext('2d'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
function drawFalls(w,h,t){
 const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,TC.top);g.addColorStop(.6,TC.mid);g.addColorStop(1,TC.low);x.fillStyle=g;x.fillRect(0,0,w,h);
 x.fillStyle=TC.star;for(let i=0;i<40;i++)x.fillRect(i*97%w,i*53%(h/2),1.5,1.5);
 x.save();x.shadowColor=TC.moon;x.shadowBlur=24;x.fillStyle=TC.moon;x.beginPath();x.arc(w*.82,h*.17,15,0,7);x.fill();x.restore();
 x.fillStyle=TC.mt;for(const[a,b]of[[0,.42],[w,.62]]){x.beginPath();x.moveTo(a,h*.3);x.quadraticCurveTo(w*.3,h*.45,w*b,h*.55);x.lineTo(w*b,h);x.lineTo(a,h);x.fill()}
 x.fillStyle=TC.pool;x.fillRect(w*.42,h*.55,w*.2,h*.45);x.strokeStyle=TC.streak;x.lineWidth=1.5;
 for(let i=0;i<70;i++){const px=w*.425+i*37%(w*.19),py=h*.55+(i*29+t*.14)%(h*.42);x.beginPath();x.moveTo(px,py);x.lineTo(px,py+12);x.stroke()}
 x.fillStyle='#ffffff30';for(let i=0;i<7;i++){x.beginPath();x.arc(w*(.4+i*.04),h*.97,14+Math.sin(t/300+i)*5,0,7);x.fill()}
 x.strokeStyle=TC.bird;for(let i=0;i<5;i++){const bx=(t*.03+i*83)%(w+60)-30,by=h*.15+i*13%50+Math.sin(t/700+i)*8,f=Math.sin(t/160+i)*6;x.beginPath();x.moveTo(bx-10,by-f);x.quadraticCurveTo(bx-4,by-4,bx,by);x.quadraticCurveTo(bx+4,by-4,bx+10,by-f);x.stroke()}
}

const sky=(w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,TC.top);g.addColorStop(.6,TC.mid);g.addColorStop(1,TC.low);x.fillStyle=g;x.fillRect(0,0,w,h)};
const twinkle=(w,h,t,n)=>{x.fillStyle=TC.star;for(let i=0;i<n;i++){x.globalAlpha=.35+.65*Math.abs(Math.sin(t/600+i));const z=1.4+(i%3)*.7;x.fillRect(i*97%w,i*53%(h*.85),z,z)}x.globalAlpha=1};
const SC={falls:drawFalls,
 stars(w,h,t){sky(w,h);twinkle(w,h,t,130);const p=(t%6000)/6000;if(p<.1){const q=p/.1;x.strokeStyle=TC.moon;x.lineWidth=2;x.globalAlpha=1-q;x.beginPath();x.moveTo(w*(.9-q*.5),h*(.05+q*.35));x.lineTo(w*(.9-q*.5)+34,h*(.05+q*.35)-14);x.stroke();x.globalAlpha=1}},
 aurora(w,h,t){sky(w,h);twinkle(w,h,t,50);[TH.a,TH.g,mix(TH.a,TH.g,.5)].forEach((col,j)=>{x.save();x.strokeStyle=col;x.globalAlpha=.28;x.lineWidth=h*.14;x.shadowColor=col;x.shadowBlur=30;x.beginPath();for(let i=0;i<=w;i+=8){const y=h*(.28+j*.12)+Math.sin(i/70+t/1400+j*2)*h*.07;i?x.lineTo(i,y):x.moveTo(i,y)}x.stroke();x.restore()})},
 rain(w,h,t){sky(w,h);x.strokeStyle=TC.streak;x.lineWidth=1.2;x.globalAlpha=.6;for(let i=0;i<110;i++){const px=(i*67+t*.04)%(w+20),py=(i*41+t*(.45+(i%5)*.1))%(h+20);x.beginPath();x.moveTo(px,py);x.lineTo(px-3,py+14);x.stroke()}x.globalAlpha=1},
 snow(w,h,t){sky(w,h);x.fillStyle=TC.star;for(let i=0;i<70;i++){const py=(i*37+t*(.03+(i%4)*.012))%(h+10),px=(i*83+Math.sin(t/900+i)*22+w)%w;x.globalAlpha=.5+(i%3)*.2;x.beginPath();x.arc(px,py,1.4+i%3,0,7);x.fill()}x.globalAlpha=1},
 fireflies(w,h,t){sky(w,h);for(let i=0;i<30;i++){const px=w*(.5+.46*Math.sin(t/4200*(.5+i%5*.12)+i)),py=h*(.5+.4*Math.cos(t/3300*(.5+i%4*.12)+i*2)),a=.3+.7*Math.abs(Math.sin(t/700+i)),r=x.createRadialGradient(px,py,0,px,py,14);r.addColorStop(0,TH.g);r.addColorStop(1,'#0000');x.globalAlpha=a;x.fillStyle=r;x.beginPath();x.arc(px,py,14,0,7);x.fill()}x.globalAlpha=1},
 waves(w,h,t){sky(w,h);twinkle(w,h,t,40);for(let j=0;j<4;j++){x.fillStyle=mix(TH.a,TH.bg,.15+.22*j)+'cc';x.beginPath();x.moveTo(0,h);for(let i=0;i<=w;i+=8)x.lineTo(i,h*(.52+j*.11)+Math.sin(i/(50+j*22)+t/(700+j*220)+j)*(9+j*3));x.lineTo(w,h);x.fill()}},
 none(){}};
function draw(t){const w=c.width=c.clientWidth,h=c.height=c.clientHeight;if(!w)return requestAnimationFrame(draw);
 (SC[(D.look||{}).scene]||drawFalls)(w,h,t);if(!still)requestAnimationFrame(draw)}
draw(0);
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js');
