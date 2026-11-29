var D={
Physics:{t:["Alakh Pandey","Vedantu JEE"],books:"HC Verma for concepts, then DC Pandey for problems.",c:"Units & Measurements|L|3;Kinematics|H|8|nAqPXynLqZw|r;Laws of Motion|H|8|nAqPXynLqZw|r;Work, Energy & Power|H|6|m4T4Lne7Zos|r;Rotational Motion|H|10|WwoNNUG_rFg|r;Gravitation|M|5|rAj2huLVaEk|r;Properties of Solids & Fluids|M|7;Thermodynamics|H|7|iz_kf1jRDRw|r;Kinetic Theory|L|3|XO1tvFhIa0I|r;Oscillations & Waves|M|8;Electrostatics|H|9|3stXbGRMcrk|r;Current Electricity|H|8|gm8FUfjrX18|r;Magnetism|H|9|waBe79yRCYE|r;EMI & AC|H|8|lihju4FBiMY|r;Ray Optics|H|7|yYdFlZd4a00|r;Wave Optics|M|5|LG5nlE8XTeI|r;Dual Nature of Matter|M|4|9VKUnE3mpHk|r;Atoms & Nuclei|M|5|9VKUnE3mpHk|r;Semiconductors|M|4"},
Chemistry:{t:["Vedantu JEE","Physics Wallah"],books:"NCERT line by line first. Then N Awasthi (physical), MS Chouhan (organic), VK Jaiswal (inorganic).",c:"Mole Concept|H|6|X3BMen-CXlM|r;Atomic Structure|H|6|g40iFCf9oKs|c;Chemical Bonding|H|8|gEOUQ0YOArU|c;Periodic Table|M|4;States of Matter|L|3;Chemical Thermodynamics|H|6|FhSv9MCOVhY|c;Chemical Equilibrium|H|7|177_fLFW-Ms|c;Ionic Equilibrium|H|8|177_fLFW-Ms|c;Redox Reactions|M|4;Electrochemistry|H|7|EHy52QPMdsk|c;Chemical Kinetics|M|5|dv_I0sk9tso|c;Solutions|M|5;Coordination Compounds|H|7|-LkvTVDnWwo|r;d & f Block|M|4|AQagzcRoDkM|c;p-Block Elements|M|7;GOC|H|9|eWaRElkCLvI|c;Isomerism|M|4|c_wsMPCc4HM|c;Hydrocarbons|M|7;Haloalkanes & Haloarenes|H|6|mP1mpjdUxHA|r;Alcohols, Phenols & Ethers|M|6|7Hg5KtFYMhU|c;Aldehydes, Ketones & Acids|H|8|7Hg5KtFYMhU|c;Amines|M|4;Biomolecules & Polymers|L|3"},
Maths:{t:["Mohit Tyagi","MathonGo"],books:"Cengage (G Tewani) series or Arihant for practice; solve every PYQ of the chapter.",c:"Sets, Relations & Functions|M|5;Complex Numbers|H|7|o8T4ZG08q8g|r;Quadratic Equations|H|6|xfljVBVyjfs|r;Sequences & Series|H|6|zOdUhsMydtM|m;Permutations & Combinations|H|6|VQ3vHpJzcu0|m;Binomial Theorem|M|5|YiY0Z5sQ47U|m;Matrices|H|4|ZtTDs2FZ2Qw|m;Determinants|H|4|hEFge5SsIz0|m;Trigonometry|M|7;Inverse Trigonometric Functions|M|4|II05jy4LZ4I|m;Straight Lines|H|6|t2SBKwbbU70|r;Circles|H|6|h4KQHFp2FYg|r;Conic Sections|H|9|TYOXYHfmnM4|r;Limits|H|5|Fj6dvUj13GE|r;Continuity & Differentiability|H|6|81v0t4OG6Wc|r;Application of Derivatives|H|8|uyjwlKRcrCI|r;Indefinite Integration|H|5|925SY-xvuj8|r;Definite Integration|H|6|ISth4dTVbWY|m;Differential Equations|M|5|Kqmq47WOvdU|m;Vectors|H|4|cS64-wAFDuI|m;3D Geometry|H|5|7v2vYv6Pl7g|m;Probability|H|8|xwBmzrCh4S0|m;Statistics|L|2"}
};
var WT={H:3,M:2,L:1},WL={H:"high weightage",M:"medium weightage",L:"low weightage"};
var PL={c:"PLnG6YW15b0oRYD4HYLbBNHKTHhutonnol",m:"PLxyGaR3hEy3gk_Li5kx4pJ7TSOYE2EQPQ"};
var subs=Object.keys(D),S={};
subs.forEach(function(s){D[s].list=D[s].c.split(";").map(function(x){var p=x.split("|");return{id:s+":"+p[0],s:s,n:p[0],w:p[1],h:+p[2],v:p[3]||"",k:p[4]||""}})});
try{S=JSON.parse(localStorage.getItem("backlog")||"{}")}catch(e){S={}}
function save(){try{localStorage.setItem("backlog",JSON.stringify(S))}catch(e){}}
function yt(q){return"https://www.youtube.com/results?search_query="+encodeURIComponent(q)}
function vurl(c){return c.v?"https://www.youtube.com/watch?v="+c.v+(PL[c.k]?"&list="+PL[c.k]:""):""}
function esc(t){return String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;")}
function marked(){var a=[];subs.forEach(function(s){D[s].list.forEach(function(c){if(S[c.id])a.push(c)})});return a}

/* PAGE 1: the sheet */
function initSheet(){
var box=document.getElementById("sheet"),tabs=document.getElementById("tabs"),tally=document.getElementById("tally"),go=document.getElementById("go"),cur=subs[0];
function pips(w){var h="";for(var i=1;i<=3;i++)h+="<i"+(i<=WT[w]?' class="on"':"")+"></i>";return'<span class="pips" role="img" aria-label="'+WL[w]+'" title="'+WL[w]+'">'+h+"</span>"}
box.innerHTML=subs.map(function(s){return'<section class="col" data-s="'+s+'"><h2>'+s+'<span class="cnt"></span></h2><p class="legend"><span><i class="o sh"></i>Shaky</span><span><i class="o ns"></i>Not studied</span></p>'+
D[s].list.map(function(c){var v=S[c.id]||0,n=esc(c.n),id=esc(c.id);return'<div class="row"><span class="nm">'+n+"</span>"+pips(c.w)+
'<button class="b sh" aria-label="'+n+': shaky" aria-pressed="'+(v===1)+'" data-id="'+id+'" data-v="1"></button>'+
'<button class="b ns" aria-label="'+n+': not studied" aria-pressed="'+(v===2)+'" data-id="'+id+'" data-v="2"></button></div>'}).join("")+"</section>"}).join("");
tabs.innerHTML=subs.map(function(s){return'<button role="tab" data-s="'+s+'"></button>'}).join("");
function show(){box.dataset.cur=cur;tabs.querySelectorAll("button").forEach(function(b){b.setAttribute("aria-selected",String(b.dataset.s===cur))})}
function count(){var t=0;subs.forEach(function(s){var n=D[s].list.filter(function(c){return S[c.id]}).length;t+=n;
box.querySelector('.col[data-s="'+s+'"] .cnt').textContent=n?n+" marked":"";tabs.querySelector('[data-s="'+s+'"]').textContent=s+(n?" ("+n+")":"")});
tally.textContent=t?t+" chapter"+(t>1?"s":"")+" marked":"Nothing marked yet";go.setAttribute("aria-disabled",String(!t))}
tabs.addEventListener("click",function(e){var s=e.target.dataset.s;if(s){cur=s;show()}});
box.addEventListener("click",function(e){var b=e.target.closest(".b");if(!b)return;var id=b.dataset.id,v=+b.dataset.v;
if(S[id]===v)delete S[id];else S[id]=v;save();
b.parentNode.querySelectorAll(".b").forEach(function(x){x.setAttribute("aria-pressed",String(S[id]===+x.dataset.v))});count()});
go.addEventListener("click",function(e){if(go.getAttribute("aria-disabled")==="true")e.preventDefault()});
show();count()}

/* PAGE 2: the plan */
function initPlan(){
var out=document.getElementById("out"),hin=document.getElementById("hpd");
try{hin.value=localStorage.getItem("hpd")||4}catch(e){}
function A(u,l,cl){return"<a"+(cl?' class="'+cl+'"':"")+' href="'+u+'" target="_blank" rel="noopener">'+l+"</a>"}
function draw(){
var all=marked();
if(!all.length){out.innerHTML='<p class="empty">You haven’t marked any chapters yet.</p><a class="go" href="index.html">Fill the sheet</a>';return}
var k=function(c){return WT[c.w]*(S[c.id]===2?1.5:1)};
all.forEach(function(c){c.hr=Math.round(c.h*(S[c.id]===1?.5:1)*2)/2});
all.sort(function(a,b){return k(b)-k(a)||a.hr-b.hr});
var hpd=Math.min(14,Math.max(1,+hin.value||4)),cum=0;
var h='<div class="sum" id="sum"></div><div class="panel"><ol class="tl">';
all.forEach(function(c){var b=cum;cum+=c.hr;var d1=Math.floor(b/hpd)+1,d2=Math.max(d1,Math.ceil(cum/hpd));
var d=D[c.s],u=vurl(c),rev=c.k==="r",ns=S[c.id]===2,st=ns?"learn from scratch":"quick fix + practice";
if(u&&rev&&ns)st+=" · the picked video is revision-level, so start with a full lecture";
h+='<li class="item"><div class="day">'+(d1===d2?"Day "+d1:"Days "+d1+"–"+d2)+'</div><div><div class="t"><span>'+esc(c.n)+"</span><span>"+c.hr+' h</span></div><div class="meta">'+c.s+" · "+WL[c.w]+" · "+st+'</div><div class="links">'+
(u?A(u,rev?"Revision video":"Recommended video","pick"):"")+
((!u||(rev&&ns))?A(yt(c.n+" JEE "+d.t[0]),d.t[0]+" lecture")+A(yt(c.n+" JEE "+d.t[1]),d.t[1]+" lecture"):A(yt(c.n+" JEE lecture"),"More lectures"))+
A(yt(c.n+" JEE Main previous year questions"),"Previous-year questions")+
(c.s==="Chemistry"?A("https://ncert.nic.in/textbook.php","NCERT text"):"")+"</div></div></li>"});
h+='</ol></div><div class="panel books">';
subs.forEach(function(s){if(all.some(function(c){return c.s===s}))h+="<p><b>"+s+" books:</b> "+D[s].books+"</p>"});
out.innerHTML=h+"</div>";
document.getElementById("sum").textContent=all.length+" chapters · "+cum+" hours · "+Math.ceil(cum/hpd)+" days at "+hpd+" h/day"}
hin.addEventListener("input",function(){try{localStorage.setItem("hpd",hin.value)}catch(e){}draw()});
document.getElementById("print").addEventListener("click",function(){window.print()});
draw()}
