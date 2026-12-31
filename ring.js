 (function(){
var NS="http://www.w3.org/2000/svg",busy=false;
function hp(sc){
  var d="",i,t,x,y;
  for(i=0;i<=160;i++){
    t=i/160*2*Math.PI;
    x=16*Math.pow(Math.sin(t),3);
    y=13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t);
    x=100+x*6.25*sc;
    y=90+(75-y*6.25-90)*sc;
    d+=(i?"L":"M")+x.toFixed(1)+" "+y.toFixed(1);
  }
  return d+"Z";
}
function fix(){
  if(busy)return;
  var m=document.getElementById("m");if(!m)return;
  var svg=m.querySelector(".heart svg");if(!svg)return;
  var l=(typeof D!=="undefined"&&D.look)||{};
  var ring=(l.hr||"Love you")+" \u2665 ";
  if(svg.getAttribute("data-ring")===ring)return;
  busy=true;
  try{
    svg.setAttribute("data-ring",ring);
    [].slice.call(svg.querySelectorAll("textPath")).forEach(function(x){x.parentNode.remove()});
    [].slice.call(svg.querySelectorAll(".rg,.rp")).forEach(function(x){x.remove()});
    var p=document.createElementNS(NS,"path");
    p.setAttribute("class","rp");p.setAttribute("id","rp1");
    p.setAttribute("d",hp(1.07));p.setAttribute("fill","none");
    svg.appendChild(p);
    var L=p.getTotalLength();
    var t=document.createElementNS(NS,"text");
    t.setAttribute("class","rg");t.setAttribute("font-size","12");
    t.setAttribute("style","fill:var(--g);font-family:var(--h),serif");
    var tp=document.createElementNS(NS,"textPath");
    tp.setAttribute("href","#rp1");
    tp.textContent=ring;
    t.appendChild(tp);svg.appendChild(t);
    var w=tp.getComputedTextLength()||60;
    var k=Math.max(1,Math.round(L/w));
    tp.textContent=ring.repeat(k);
    tp.setAttribute("textLength",L);
    tp.setAttribute("lengthAdjust","spacing");
       alert("ok "+Math.round(L)+" "+Math.round(w)+" "+k);}catch(e){alert("err "+e)}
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
