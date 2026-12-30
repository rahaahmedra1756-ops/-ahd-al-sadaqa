const $=s=>document.querySelector(s),m=$('#m');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
let D={pin:'',secs:['عقد تجديد الصداقة ٢٠٢٧–٢٠٢٨','أجمل الذكريات','أمنياتنا','المستقبل'].map((n,i)=>({id:'s'+i,n,items:[]})),seal:{},trash:[],look:{}},db,open=false,cur=null;
const st=()=>db.transaction('a','readwrite').objectStore('a');
const save=()=>{st().put(D,'d').onerror=()=>alert('لم يتم الحفظ')};
const rq=indexedDB.open('ahd',1);
rq.onupgradeneeded=()=>rq.result.createObjectStore('a');
rq.onsuccess=()=>{db=rq.result;const g=st().get('d');g.onsuccess=()=>{D=g.result||D;look();gate()}};
function look(){const l=D.look,s=document.documentElement.style;for(const k of['bg','card','a','g'])l[k]&&s.setProperty('--'+k,l[k]);l.f&&s.setProperty('--f',l.f);
 $('#hero').style.backgroundImage=l.img?`url("${l.img}")`:'';$('#c').style.display=l.img?'none':''}
function gate(){m.innerHTML=`<h2>${D.pin?'متى بدأت صداقتنا؟':'اختاري تاريخ بداية صداقتكما'}</h2><input type="date" id="d"><div class="row"><button id="ok">ادخلي</button></div>`;
 $('#ok').onclick=()=>{const v=$('#d').value;if(!v)return;if(!D.pin){D.pin=v;save()}if(v!==D.pin)return alert('التاريخ غير صحيح');open=true;home()}}
const btn=(t,f,c='')=>{const b=document.createElement('button');b.textContent=t;b.className=c;b.onclick=f;return b};
function home(){cur=null;m.innerHTML='';D.secs.forEach(s=>m.append(btn(s.n,()=>section(s),'tile')));
 const r=document.createElement('div');r.className='row';
 r.append(btn('قسم جديد',()=>{const n=prompt('اسم القسم');if(n){D.secs.push({id:'s'+Date.now(),n,items:[]});save();home()}}),btn('سلة المحذوفات',trash),btn('المظهر والنسخ',settings));m.append(r)}
function section(s){cur=s;m.innerHTML=`<h2>${esc(s.n)}</h2>`;
 const top=document.createElement('div');top.className='row';
 top.append(btn('رجوع',home),btn('إضافة',()=>form(s)),btn('تغيير الاسم',()=>{const n=prompt('الاسم',s.n);if(n){s.n=n;save();section(s)}}),btn('حذف القسم',()=>{if(confirm('نقل القسم للسلة؟')){D.secs=D.secs.filter(x=>x!==s);D.trash.push({sec:s});save();home()}}));m.append(top);
 if(!s.items.length)m.insertAdjacentHTML('beforeend','<p style="text-align:center">لسه فاضي، ابدئي بأول إضافة.</p>');
 [...s.items].sort((a,b)=>a.date.localeCompare(b.date)).forEach(it=>{const e=document.createElement('div');e.className='item';
  e.innerHTML=`<small>${esc(it.date)}${it.done?' • تحققت ✓':''}</small><div>${esc(it.text)}</div>${it.img?`<img src="${esc(it.img)}" alt="">`:''}`;
  const r=document.createElement('div');r.className='row';
  if(s.id==='s2')r.append(btn(it.done?'لم تتحقق':'تحققت',()=>{it.done=!it.done;save();section(s)}));
  r.append(btn('تعديل',()=>form(s,it)),btn('حذف',()=>{s.items=s.items.filter(x=>x!==it);D.trash.push({sid:s.id,it});save();section(s)}));e.append(r);m.append(e)});
 if(s.id==='s0'){const r=document.createElement('div');r.className='row';['رحا','رناد'].forEach(n=>r.append(btn((D.seal[n]?'ختمت ':'ختم ')+n,()=>{D.seal[n]=!D.seal[n];save();section(s)},'seal'+(D.seal[n]?' on':''))));m.append(r)}}
function form(s,it){m.innerHTML=`<h2>${it?'تعديل':'إضافة'}</h2><textarea id="x" rows="5">${esc(it?.text)}</textarea><input type="date" id="d" value="${esc(it?.date||new Date().toLocaleDateString('en-CA'))}"><input type="file" id="p" accept="image/*"><div class="row"></div>`;
 m.lastChild.append(btn('حفظ',async()=>{const f=$('#p').files[0],o=it||{};const text=$('#x').value,img=f?await pic(f):o.img;Object.assign(o,{text,date:$('#d').value,img});if(!it)s.items.push(o);save();section(s)}),btn('إلغاء',()=>section(s)))}
const pic=f=>new Promise(r=>{const i=new Image;i.onload=()=>{const k=Math.min(1,1200/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=i.width*k;c.height=i.height*k;c.getContext('2d').drawImage(i,0,0,c.width,c.height);r(c.toDataURL('image/jpeg',.8))};i.src=URL.createObjectURL(f)});
function trash(){m.innerHTML='<h2>سلة المحذوفات</h2>';m.append(btn('رجوع',home));D.trash.forEach(t=>{const e=document.createElement('div');e.className='item';e.textContent=t.sec?t.sec.n:t.it.text;
 e.append(document.createElement('br'),btn('استرجاع',()=>{if(t.sec)D.secs.push(t.sec);else{const s=D.secs.find(x=>x.id===t.sid);if(!s)return alert('استرجعي القسم أولاً');s.items.push(t.it)}D.trash=D.trash.filter(x=>x!==t);save();trash()}));m.append(e)})}
function settings(){const l=D.look;m.innerHTML='<h2>المظهر والنسخ</h2>';
 [['bg','الخلفية','#0d0618'],['card','البطاقات','#1b0d33'],['a','البنفسجي','#8d5bd6'],['g','الذهبي','#d9bd7a']].forEach(([k,n,d])=>{m.insertAdjacentHTML('beforeend',`<label>${n} <input type="color" style="height:44px" value="${esc(l[k]||d)}"></label>`);m.lastChild.querySelector('input').onchange=e=>{l[k]=e.target.value;look();save()}});
 const f=document.createElement('select');['Tajawal','Amiri','Aref Ruqaa'].forEach(x=>f.add(new Option(x,x)));f.value=l.f||'Tajawal';f.onchange=()=>{l.f=f.value;look();save()};
 m.insertAdjacentHTML('beforeend','<p>صورة الواجهة</p><input type="file" id="h" accept="image/*"><p>استيراد نسخة (تستبدل الحالية)</p><input type="file" id="i" accept=".json">');
 $('#h').onchange=async e=>{l.img=await pic(e.target.files[0]);look();save()};
 $('#i').onchange=async e=>{try{const n=JSON.parse(await e.target.files[0].text());if(!Array.isArray(n.secs))throw 0;D=n;save();look();home()}catch{alert('الملف غير صالح')}};
 m.append(f,btn('المشهد المتحرك',()=>{delete l.img;look();save()}),btn('تصدير نسخة',()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(D)]));a.download='ahd.json';a.click()}),btn('رجوع',home))}
const c=$('#c'),x=c.getContext('2d'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
function draw(t){const w=c.width=c.clientWidth,h=c.height=c.clientHeight;if(!w)return requestAnimationFrame(draw);
 const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#05020c');g.addColorStop(.6,'#4b2683');g.addColorStop(1,'#140826');x.fillStyle=g;x.fillRect(0,0,w,h);
 x.fillStyle='#f0ddb0';for(let i=0;i<40;i++)x.fillRect(i*97%w,i*53%(h/2),1.5,1.5);
 x.fillStyle='#0b0416';for(const[a,b]of[[0,.42],[w,.62]]){x.beginPath();x.moveTo(a,h*.3);x.quadraticCurveTo(w*.3,h*.45,w*b,h*.55);x.lineTo(w*b,h);x.lineTo(a,h);x.fill()}
 x.fillStyle='#8d6bd055';x.fillRect(w*.42,h*.55,w*.2,h*.45);x.strokeStyle='#e8dcff';x.lineWidth=1.5;
 for(let i=0;i<70;i++){const px=w*.425+i*37%(w*.19),py=h*.55+(i*29+t*.14)%(h*.42);x.beginPath();x.moveTo(px,py);x.lineTo(px,py+12);x.stroke()}
 x.fillStyle='#ffffff30';for(let i=0;i<7;i++){x.beginPath();x.arc(w*(.4+i*.04),h*.97,14+Math.sin(t/300+i)*5,0,7);x.fill()}
 x.strokeStyle='#f0ddb0';for(let i=0;i<5;i++){const bx=(t*.03+i*83)%(w+60)-30,by=h*.15+i*13%50+Math.sin(t/700+i)*8,f=Math.sin(t/160+i)*6;x.beginPath();x.moveTo(bx-10,by-f);x.quadraticCurveTo(bx-4,by-4,bx,by);x.quadraticCurveTo(bx+4,by-4,bx+10,by-f);x.stroke()}
 if(!still)requestAnimationFrame(draw)}
draw(0);
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js');
