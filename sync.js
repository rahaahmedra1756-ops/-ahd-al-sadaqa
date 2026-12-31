(function(){
var P="soulmate-2719f",K="AIzaSyBcqSEylCbcjHGbENbMw6p7Y_VhplGJ-vg";
var U="https://firestore.googleapis.com/v1/projects/"+P+"/databases/(default)/documents/ahd/shared?key="+K;
var SK="__sync_ts",lastSnap="",busy=false;
function snap(){var o={};for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(k!==SK)o[k]=localStorage.getItem(k)}return JSON.stringify(o)}
function lts(){return Number(localStorage.getItem(SK)||0)}
async function get(){var r=await fetch(U);if(r.status===404)return null;if(!r.ok)throw 0;var j=await r.json();var f=j.fields||{};return{ts:Number((f.ts||{}).integerValue||0),data:(f.data||{}).stringValue||"{}"}}
async function put(s){var t=Date.now();var r=await fetch(U,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({fields:{data:{stringValue:s},ts:{integerValue:String(t)}}})});if(!r.ok)throw 0;localStorage.setItem(SK,String(t));lastSnap=s}
function apply(d,ts){var o=JSON.parse(d);localStorage.clear();for(var k in o)localStorage.setItem(k,o[k]);localStorage.setItem(SK,String(ts));location.reload()}
async function tick(){if(busy||document.hidden)return;busy=true;try{
var cur=snap();
if(cur!==lastSnap){await put(cur)}
else{var r=await get();if(!r){await put(cur)}else if(r.ts>lts()){apply(r.data,r.ts)}}
}catch(e){}busy=false}
async function start(){try{var r=await get();if(!r){await put(snap())}else if(r.ts>lts()){apply(r.data,r.ts);return}}catch(e){}
setTimeout(function(){lastSnap=snap();setInterval(tick,6000)},2500)}
start();
})();
