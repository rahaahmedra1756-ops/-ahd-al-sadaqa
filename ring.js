(function(){
var NS="http://www.w3.org/2000/svg",busy=false;
function mk(svg,path,id,size,color,txt){
  var L=path.getTotalLength();
  var t=document.createElementNS(NS,"text");
  t.setAttribute("class","rg");t.setAttribute("font-size",size);
  t.setAttribute("style","fill:"+color+";font-family:var(--h),serif");
  var tp=document.createElementNS(NS,"textPath");
  tp.setAttribute("href","#"+id);
  tp.textContent=txt;t.appendChild(tp);svg.appendChild(t);
  var w=tp.getComputedTextLength()||60;
  var k=Math.max(1,Math.round(L/w));
  tp.textContent=txt.repeat(k);
  tp.setAttribute("textLength",L);
  tp.setAttribute("lengthAdjust","spacing");
}
function fix(){
  if(busy)return;
  var m=document.getElementById("m");if(!m)return;
  var svg=m.querySelector(".heart svg");if(!svg)return;
  var l=(typeof D!=="undefined"&&D.look)||{};
  var ring=(l.hr||"Love you")+" \u2665 ";
  if(svg.getAttribute("data-ring")===ring)return;
  var p1=svg.querySelector("#hp1"),p2=svg.querySelector("#hp2");
  if(!p1||!p2)return;
  busy=true;
  try{
    svg.setAttribute("data-ring",ring);
    [].slice.call(svg.querySelectorAll("textPath")).forEach(function(x){x.parentNode.remove()});
    [].slice.call(svg.querySelectorAll(".rg")).forEach(function(x){x.remove()});
    mk(svg,p1,"hp1",12,"var(--g)",ring);
    mk(svg,p2,"hp2",10.5,"var(--t)",ring);
  }catch(e){}
  busy=false;
}
function init(){
  var m=document.getElementById("m");
  if(!m){setTimeout(init,300);return}
  new MutationObserver(fix).observe(m,{childList:true,subtree:true});
  fix();
}
init();
})();
