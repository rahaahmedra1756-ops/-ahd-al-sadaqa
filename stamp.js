try{[
["عنابي",{bg:"#14040a",card:"#2e0c18",a:"#b3294e",g:"#f0a6b8",t:"#ffeef2"}],
["ذهبي ملكي",{bg:"#0f0a02",card:"#2a1d08",a:"#c9962b",g:"#f0c75e",t:"#fff3d6"}],
["فيروزي",{bg:"#02161a",card:"#07303a",a:"#1fb5c4",g:"#8ee6ee",t:"#e6fcff"}],
["ليلكي",{bg:"#120a1f",card:"#2a1745",a:"#a67cf0",g:"#e0c8ff",t:"#f6eeff"}],
["فضي",{bg:"#0c0d10",card:"#1d2027",a:"#8a93a6",g:"#d5dae6",t:"#f1f3f8"}],
["أخضر زيتوني",{bg:"#0a0f05",card:"#1b2610",a:"#8aa63a",g:"#cfe08a",t:"#f4f8e3"}]
].forEach(function(t){if(!PRE.some(function(p){return p[0]===t[0]}))PRE.push(t)})}catch(e){};(function(){
var MSG="عزيزي المشترك تم توريطك معاي لسنة أخرى بنجاح";
var css=".seal{width:104px;height:104px;border-radius:50%!important;padding:0!important;font-size:13px;transition:all .4s;background:radial-gradient(circle at 50% 40%,#1b1033,#0d0618)!important;border:2px double #d9bd7a99!important;color:#d9bd7aaa!important;box-shadow:inset 0 0 0 6px #0d0618,inset 0 0 0 7px #d9bd7a40}"+
".seal.on{background:radial-gradient(circle at 35% 30%,#fff1b8,#e6c35c 40%,#a67c1f 100%)!important;color:#3b2606!important;font-weight:700;border:2px solid #fff1b8!important;box-shadow:0 0 20px #e6c35cbb,inset 0 0 0 5px #a67c1f,inset 0 0 0 6px #fff1b8aa;text-shadow:0 1px 0 #fff7}"+
".seal.pop{animation:stIn .55s cubic-bezier(.2,1.6,.4,1)}"+
"@keyframes stIn{from{transform:scale(1.9) rotate(-20deg);opacity:0}to{transform:none;opacity:1}}"+
"#oldScroll{margin:24px auto 10px;width:min(92%,420px);text-align:center}"+
"#oldScroll .rod{height:18px;border-radius:9px;background:linear-gradient(#6b3f14,#c88a3d 50%,#4f2d0c);box-shadow:0 3px 9px #000a}"+
"#oldScroll .sheet{overflow:hidden;max-height:0;margin:0 9px;background:linear-gradient(90deg,#c9a56a,#f0dcaa 12%,#f7ebc6 50%,#f0dcaa 88%,#c9a56a);box-shadow:inset 0 0 28px #8a5a1a99;animation:unr 1.7s ease-out forwards}"+
"#oldScroll .sheet p{margin:0;padding:30px 20px;color:#4a2c0a;font-family:var(--h),serif;font-size:21px;line-height:1.9;opacity:0;animation:fdT 1.2s 1.2s forwards}"+
"@keyframes unr{to{max-height:280px}}@keyframes fdT{to{opacity:1}}";
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
var prev={};
function run(){
var m=document.getElementById("m");if(!m)return;
var bs=[].slice.call(m.querySelectorAll("button.seal"));
var old=document.getElementById("oldScroll");
if(!bs.length){if(old)old.remove();return}
var all=true;
bs.forEach(function(b){
var on=b.classList.contains("on");
var k=b.textContent.replace(/^(ختمت|ختم)\s*/,"");
if(on&&prev[k]===false)b.classList.add("pop");
prev[k]=on;if(!on)all=false});
if(all&&!old){
var d=document.createElement("div");d.id="oldScroll";
d.innerHTML='<div class="rod"></div><div class="sheet"><p></p></div><div class="rod"></div>';
d.querySelector("p").textContent=MSG;
m.append(d)}
else if(!all&&old)old.remove()}
function init(){
var m=document.getElementById("m");
if(!m){setTimeout(init,300);return}
new MutationObserver(run).observe(m,{childList:true,subtree:true});
run()}
init();
})();
