(function(){
var P="soulmate-2719f",K="AIzaSyBcqSEylCbcjHGbENbMw6p7Y_VhplGJ-vg";
var B="https://firestore.googleapis.com/v1/projects/"+P+"/databases/(default)/documents/ahd/";
var TS="ahd_sync_ts",lastSnap=null,busy=false,CH=700000;
function lts(){return Number(localStorage.getItem(TS)||0)}
function esc(s){return s.replace(/[\u007f-\uffff]/g,function(c){return"\\u"+("0000"+c.charCodeAt(0).toString(16)).slice(-4)})}
function open(){return new Promise(function(res,rej){var r=indexedDB.open("ahd");r.onupgradeneeded=function(e){e.target.transaction.abort()};r.onsuccess=function(){res(r.result)};r.onerror=function(){rej(0)};r.onblocked=function(){rej(0)}})}
async function dump(){var db=await open(),out={};
for(var n of [].slice.call(db.objectStoreNames)){out[n]=await new Promise(function(res,rej){var t=db.transaction(n,"readonly"),s=t.objectStore(n),a=s.getAllKeys(),b=s.getAll();t.oncomplete=function(){res(a.result.map(function(k,i){return[k,b.result[i]]}))};t.onerror=rej})}
db.close();
return JSON.stringify(out,function(k,v){if(v instanceof Blob||v instanceof ArrayBuffer)throw 1;return v})}
function count(s){var o=JSON.parse(s),c=0;for(var n in o)c+=o[n].length;return c}
async function restore(str){var o=JSON.parse(str),db=await open();
var names=Object.keys(o).filter(function(n){return db.objectStoreNames.contains(n)});
await new Promise(function(res,rej){var t=db.transaction(names,"readwrite");
names.forEach(function(n){var s=t.objectStore(n);s.clear();o[n].forEach(function(p){if(s.keyPath!=null)s.put(p[1]);else s.put(p[1],p[0])})});
t.oncomplete=res;t.onerror=rej;t.onabort=rej});db.close()}
async function gj(n){var r=await fetch(B+n+"?key="+K);if(r.status===404)return null;if(!r.ok)throw 0;return(await r.json()).fields||{}}
async function pj(n,f){var r=await fetch(B+n+"?key="+K,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({fields:f})});if(!r.ok)throw 0}
async function getMeta(){var f=await gj("meta");return f?{ts:Number(f.ts.integerValue),n:Number(f.n.integerValue)}:null}
async function pull(m){var s="";for(var i=0;i<m.n;i++){var f=await gj("c"+i);s+=f.s.stringValue}return s}
async function push(str){var a=esc(str),n=Math.ceil(a.length/CH)||1;
for(var i=0;i<n;i++)await pj("c"+i,{s:{stringValue:a.slice(i*CH,(i+1)*CH)}});
var t=Date.now();await pj("meta",{ts:{integerValue:String(t)},n:{integerValue:String(n)}});
localStorage.setItem(TS,String(t));lastSnap=str}
async function apply(m){var s=await pull(m);await restore(s);localStorage.setItem(TS,String(m.ts));location.reload()}
async function tick(){if(busy||document.hidden)return;busy=true;try{
var cur=await dump();
if(cur!==lastSnap){if(count(cur)>0)await push(cur)}
else{var m=await getMeta();if(m&&m.ts>lts())await apply(m)}
}catch(e){}busy=false}
async function start(){var cur;try{
cur=await dump();var m=await getMeta();
if(!m){if(count(cur)>0)await push(cur)}
else if(m.ts>lts()){
if(lts()===0&&count(cur)>0&&!confirm("توجد نسخة مشتركة. هل تريدين استبدال بيانات هذا الجهاز بها؟"))return;
await apply(m);return}
}catch(e){setTimeout(start,5000);return}
setTimeout(async function(){try{lastSnap=await dump()}catch(e){}setInterval(tick,8000)},2500)}
start();
})();
