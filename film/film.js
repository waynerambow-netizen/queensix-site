
(function(){
var A="media/",RM=matchMedia("(prefers-reduced-motion: reduce)").matches;


function court(cx,qh,rows){var o={QH:[cx,qh[0]-.45*qh[1],qh[1],0]};rows.forEach(function(r){
  r[4].forEach(function(c,i){o[c]=[cx-r[2]-i*r[3],r[0]-.45*r[1],r[1],1]});r[5].forEach(function(c,i){o[c]=[cx+r[2]+i*r[3],r[0]-.45*r[1],r[1],0]})});return o}

var T2W={KH:[1035,528,140,1],QH:[1135,524,142,1],QS:[1235,522,142,0],KS:[1335,524,142,0],QD:[1430,528,140,0]},
 RAILW=[[300,600],[450,585],[600,578],[750,585],[900,640],[930,566],[1050,550],[1235,544],[1430,550],[1500,562]];
var SHOTS={
 W:{bg:"qs6_env_E01_master-desktop.avif",
    scr:{tv:[[860,139],[1277,139],[1277,373],[860,373]],lap:[[17,617],[166,601],[202,728],[50,753]]},
    seats:{JC:[330,592,165,1],KD:[452,578,186,1],QH:[600,571,192,0],KS:[742,578,186,0],XA:[862,612,182,0],KH:T2W.KH,QS:T2W.QS,QD:T2W.QD},
    rail:RAILW},
 V:{bg:"qs6_env_E01_master-desktop.avif",scr:{tv:[[860,139],[1277,139],[1277,373],[860,373]]},seats:T2W,rail:RAILW},
 T:{bg:"qs6_env_E03_table1-closer.avif",
    scr:{tv:[[1112,81],[1409,81],[1409,248],[1112,248]]},
    seats:{JC:[282,505,300,1],KD:[515,500,300,1],QH:[768,492,305,0],KS:[1020,500,300,1],XA:[1262,515,290,0]},
    rail:[[200,530],[500,500],[768,494],[1050,500],[1290,525],[1330,1200]]},
 U:{bg:"qs6_env_E05_table2-closer.avif",scr:{},
    seats:{KH:[248,425,300,1],QH:[503,420,300,1],QS:[757,414,305,0],KS:[1028,420,300,0],QD:[1290,432,290,0]},
    rail:[[170,450],[500,420],[757,412],[1030,420],[1300,445],[1340,1200]]},
 P:{bg:"qs6_env_E02_master-phone.avif",w:1024,h:1536,
    scr:{tv:[[238,336],[786,336],[786,644],[238,644]]},
    seats:{JC:[140,955,205,1],KD:[285,944,235,1],QH:[512,940,240,0],KS:[742,944,235,0],XA:[885,955,205,0]},
    rail:[[60,990],[285,955],[512,945],[742,955],[960,990]]},
 L:{bg:"qs6_env_E04_laptop-insert.avif",scr:{lap:[[375,113],[1159,113],[1159,603],[375,603]]},seats:{},rail:[[0,0]]},

 G:{bg:"qs6_env_E01_master-desktop.avif",scr:{tv:[[860,139],[1277,139],[1277,373],[860,373]]},depth:1,dais:[1120,950,320,-135],
    seats:court(1120,[975,165],[[960,160,124,118,["KS","KD","JC"],["KH","QS","QD"]],[840,140,96,108,["KC","JS","JH","XA"],["QC","JD","XB"]]]),
    rail:[[0,5000],[1536,5000]]},
 Q:{bg:"qs6_env_E02_master-phone.avif",w:1024,h:1536,scr:{tv:[[238,336],[786,336],[786,644],[238,644]]},depth:1,dais:[512,1392,280,-128],
    seats:court(512,[1418,160],[[1405,155,112,100,["KS","KD","JC"],["KH","QS","QD"]],[1270,135,86,92,["KC","JS","JH","XA"],["QC","JD","XB"]]]),
    rail:[[0,5000],[1024,5000]]}
};

var SCR={"e1": "v11-e1-ff3f577d", "e2": "v11-e2-11de5bad", "e3": "v11-e3-b95aa830", "e4": "v11-e4-f6ceee64", "i2": "v11-i2-b2300efd", "c1": "v11-c1-c7c90309", "c2": "v11-c2-3a6d025d", "g1": "v11-g1-8ed54e25", "i1": "v11-i1-ac1d0bc1", "b1": "v11-b1-f869dd7e", "b2": "v11-b2-348cf358", "a1": "v11-a1-1294035a", "b3": "v11-b3-8c44dd94", "f0": "v11-f0-dc623c39", "f1": "v11-f1-35f51832", "f2": "v11-f2-2d6d8f25", "f3": "v11-f3-9197158f", "d1": "v11-d1-40684b61", "g0": "v11-g0-8573f5fd", "s1": "v11-s1-f7a5be9f"};
var T1=["JC","KD","QH","KS","XA"],T2=["KH","QH","QS","KS","QD"],T2R=["KH","QS","QD"],T1W=T1.concat(T2R),ALL=["KH","QH","JH","KD","QD","JD","KS","QS","JS","KC","QC","JC","XA","XB"];

function wave(c){var s=SHOTS.G.seats[c],q=SHOTS.G.seats.QH;return Math.abs(s[0]-q[0])/600}
function all(list,pl){var o={};list.forEach(function(c,i){o[c]=typeof pl=="function"?pl(c,i):pl});return o}

var CH=[
 {intro:true,name:"",vh:160,eyebrow:"For Mac.",h1:"A premium way to run your home poker league.",
  lines:[[0,"QueenSix runs tournament night for your league: your Mac runs the game; your TV shows the room, and every league game counts toward the season."],[0,"Scroll through a whole tournament night, start to finish, on the real QueenSix screens."]],
  cuts:[[0,"W"]],cam:{W:[[0,1,768,512],[1,1.04,768,512]]},camPh:{P:[[0,1,512,760],[1,1,512,760]]},
  cast:{W:[],P:[]},tv:[[0,"e1"]],lap:[[0,"i1"]],clicks:[],pose:{},hops:[]},
 {name:"Seating",vh:280,h1:"Seats are set.",
  lines:[[.05,"Before the first card, the TV pages through every table so each player finds their seat."]],
  cuts:[[0,"W"],[.14,"T"],[.56,"W"],[.82,"T"]],
  cam:{W:[[0,1,768,512],[.14,1.04,768,512],[.56,1.6,983,300],[.82,1.75,983,290]],T:[[.14,1.02,768,470],[.56,1.04,768,470],[.82,1.02,768,470],[1,1.08,768,470]]},
  camPh:{P:[[0,1,512,760],[.14,1,512,760],[.56,1.35,512,490],[.82,1.45,512,490]],
   T:[[.14,1,1250,470],[.24,1,1060,470],[.31,1,800,470],[.38,1,560,470],[.47,1,330,470],[.56,1,560,470],[.82,1,768,470],[1,1,768,470]]},
  cast:{W:T1W,P:T1,T:T1},tv:[[0,"e1"],[.53,"e2"]],lap:[[0,"i1"]],clicks:[],
  pose:all(T1W,function(c,i){return [[0,"P02"],[.86+i*.025,"P03"]]}),
  hops:["XA","KS","QH","KD","JC"].map(function(c,i){return {c:c,mode:"in",win:[.15+i*.07,.24+i*.07],from:"R"}})},
 {name:"Deal",vh:300,h1:"Shuffle up and deal.",
  lines:[[.05,"One click on Live Game and the TV becomes the game clock: the level, the time left, the blinds, the players still in and every knockout as it happens."],[.50,"Switch the TV between Seating and Live Game from the director window, as often as the room needs."]],
  cuts:[[0,"L"],[.34,"W"],[.64,"T"]],
  cam:{L:[[0,.98,620,380],[.34,1.06,640,350]],W:[[.34,1.6,983,300],[.64,1.75,983,290]],T:[[.64,1.02,768,470],[1,1.1,900,450]]},
  camPh:{L:[[0,1,768,380],[.34,1.05,768,360]],P:[[.34,1.35,512,490],[.64,1.45,512,490]],T:[[.64,1,768,470],[1,1,900,450]]},
  cast:{W:T1W,P:T1,T:T1},tv:[[0,"e2"],[.12,"i2"],[.44,"c1"]],lap:[[0,"i1"]],
  clicks:[[0.12,"i1",0.641,0.069],[0.27,"i1",0.83,0.069]],
  pose:all(T1W,function(c,i){return [[0,"P02"],[.68+i*.03,"P03"]]}),hops:[]},
 {name:"Rebuys, knockouts and undo",vh:520,h1:"Rebuys, knockouts, and the odd mistake.",

  lines:[[.13,"Every knockout is credited to the player who made it.",.30],[.19,"Bust a player inside the rebuy window: record who knocked them out, and QueenSix asks whether they rebuy.",.43],
   [.44,"Add-ons for the whole room from one list.",.60],[.60,"Bust the wrong player?"],[.66,"Undo the last bust: the knockout and bounty chip go back too."]],
  cuts:[[0,"T"],[.13,"L"],[.33,"T"],[.42,"L"],[.86,"W"]],
  cam:{T:[[0,1.02,768,470],[.13,1.12,1000,450],[.33,1.04,768,470],[.42,1.1,820,460]],
   L:[[.13,.98,620,380],[.33,1.06,640,350],[.42,.98,620,380],[.86,1.06,640,350]],
   W:[[.86,1.08,700,560],[1,1,768,512]]},
  camPh:{T:[[0,1,1170,450],[.05,1,1170,450],[.09,1,820,450],[.13,1,820,450],[.33,1,1000,450],[.42,1,1200,450]],
   L:[[.13,1,768,380],[.33,1.05,768,360],[.42,1,768,380],[.86,1.05,768,360]],P:[[.86,1,512,760],[1,1,512,760]]},
  cast:{W:T1W,P:T1,T:T1},tv:[[0,"c1"]],lap:[[0,"b1"],[.27,"b2"],[.44,"a1"],[.50,"b3"],[.60,"f0"],[.69,"f1"],[.74,"f2"],[.80,"f3"]],
  clicks:[[0.18,"b1",0.5,0.524],[0.24,"b1",0.616,0.796],[0.3,"b2",0.5,0.584],[0.47,"a1",0.762,0.123],[0.53,"b3",0.497,0.457],[0.56,"b3",0.497,0.51],[0.585,"b3",0.615,0.809],[0.66,"f0",0.683,0.123],[0.72,"f1",0.5,0.393],[0.78,"f2",0.641,0.735]],
  pose:{XA:[[0,"P02"],[.03,"P11"],[.13,"P02"],[.34,"P12"],[.41,"P02"]],KS:[[0,"P02"],[.025,"P10"],[.13,"P02"],[.35,"P03"],[.42,"P02"]],
   QH:[[0,"P02"],[.04,"P04"],[.13,"P02"],[.35,"P03"],[.42,"P02"],[.88,"P04"],[.95,"P02"]],JC:[[0,"P02"],[.035,"P03"],[.13,"P02"],[.36,"P03"],[.42,"P02"],[.89,"P03"]],
   KD:[[0,"P02"],[.045,"P04"],[.13,"P02"],[.355,"P03"],[.42,"P02"]]},hops:[]},
 {name:"Table breaks",vh:360,h1:"Table 1 breaks.",
  lines:[[.04,"QueenSix names every move and pauses the game while players find their new seats."]],
  cuts:[[0,"T"],[.28,"V"],[.50,"U"],[.78,"L"]],
  cam:{T:[[0,1.02,768,470],[.28,1.06,900,470]],V:[[.28,1.12,900,560],[.50,1.3,1150,520]],U:[[.48,1.02,768,420],[.78,1.08,768,420]],L:[[.78,.98,620,380],[1,1.04,640,360]]},
  camPh:{T:[[0,1,768,470],[.04,1,1100,470],[.28,1,600,470]],P:[[.28,1.35,512,490],[.50,1.45,512,490]],U:[[.50,1,360,420],[.62,1,600,420],[.78,1,900,420]],L:[[.78,1,768,380],[1,1.05,768,360]]},
  cast:{V:T2,P:[],T:T1,U:T2},tv:[[0,"c1"],[.04,"e3"],[.40,"e4"],[.92,"c2"]],lap:[[0,"d1"]],clicks:[[0.9,"d1",0.5,0.776]],
  pose:(function(){var o={};["XA","KS","QH","KD","JC"].forEach(function(c,i){o[c]=[[0,"P02"],[.03+i*.04,"P01"]]});
   o.QH=o.QH.concat([[.47,"P02"],[.70,"P03"]]);o.KS=o.KS.concat([[.48,"P02"],[.72,"P03"]]);
   o.KH=[[0,"P02"],[.60,"P04"],[.70,"P03"]];o.QS=[[0,"P02"],[.66,"P04"],[.74,"P03"]];o.QD=[[0,"P02"],[.64,"P04"],[.72,"P03"]];return o})(),
  hops:["XA","KS","QH","KD","JC"].map(function(c,i){return {c:c,shot:"T",mode:"out",win:[.05+i*.04,.14+i*.04],from:"R"}})
   .concat([{c:"QH",shot:"V",mode:"in",win:[.29,.46],from:"L"},{c:"KS",shot:"V",mode:"in",win:[.31,.48],from:"L"}])},
 {name:"Game over",vh:400,h1:"Game over. Season on.",
  lines:[[.06,"When the last player is out, QueenSix ends the game and the results are ready: points and knockouts for every player on your Mac, the winner, the next three and the league standings on the TV."]],
  cuts:[[0,"U"],[.14,"L"],[.34,"V"],[.50,"G"]],
  cam:{U:[[0,1.02,768,420],[.14,1.1,560,420]],L:[[.14,.98,620,380],[.34,1.06,640,350]],V:[[.34,1.6,983,300],[.50,1.72,983,290]],G:[[.50,1.62,1130,820],[1,1.48,1110,800]]},
  camPh:{U:[[0,1,560,420],[.14,1,503,420]],L:[[.14,1,768,380],[.34,1.05,768,360]],P:[[.34,1.35,512,490],[.50,1.45,512,490]],Q:[[.50,1.42,512,1300],[1,1.34,512,1300]]},
  cast:{U:T2,V:T2,P:[],G:ALL,Q:ALL},tv:[[0,"c2"],[.36,"g1"]],lap:[[0,"g0"]],clicks:[],
  pose:(function(){var o={};ALL.forEach(function(c){o[c]=[[0,"P01"],[.52+wave(c)*.06,"CLAP"]]});
   ["KH","QS","KS","QD"].forEach(function(c,i){o[c]=[[0,"P02"],[.03+i*.01,"P03"],[.45,"P01"],[.52+wave(c)*.06,"CLAP"]]});
   o.QH=[[0,"P02"],[.04,"P04"],[.45,"P01"]];return o})(),hops:[]},
 {name:"Crowned",vh:380,h1:"Crowned for the season.",
  lines:[[.46,"Every league game counts toward the season."]],
  cuts:[[0,"G"],[.48,"L"],[.74,"G"]],dais:.05,rise:{QH:[.13,.21]},
  cam:{G:[[0,1.48,1110,800],[.21,1.62,1120,760],[.48,1.66,1120,750],[.74,1.5,1110,790],[1,1.4,1100,780]],L:[[.48,.98,620,380],[.74,1.06,640,350]]},
  camPh:{Q:[[0,1.34,512,1300],[.21,1.5,512,1250],[.48,1.52,512,1250],[.74,1.38,512,1300],[1,1.3,512,1300]],L:[[.48,1,768,380],[.74,1.05,768,360]]},
  glow:[[0,0],[.05,0],[.21,1],[1,1]],
  cast:{G:ALL,Q:ALL},tv:[[0,"g1"]],lap:[[0,"s1"]],clicks:[],
  pose:(function(){var o={};ALL.forEach(function(c){var d=wave(c)*.08;o[c]=[[0,"CLAP"],[.24+d,"P07"],[.70+d*.5,"P01"],[.78+d*.5,"CLAP"]]});
   o.QH=[[0,"P01"],[.21,"P13"]];return o})(),hops:[]}
];
var TOT=0;CH.forEach(function(c){c.a=TOT;TOT+=c.vh});CH.forEach(function(c){c.a/=TOT;c.b=c.a+c.vh/TOT});

var stage=document.getElementById("stage"),RUN=document.querySelector(".run");RUN.style.height=TOT+"vh";
function homog(w,h,q){var s=[[0,0],[w,0],[w,h],[0,h]],M=[],b=[];for(var i=0;i<4;i++){var X=s[i][0],Y=s[i][1],u=q[i][0],v=q[i][1];M.push([X,Y,1,0,0,0,-u*X,-u*Y]);b.push(u);M.push([0,0,0,X,Y,1,-v*X,-v*Y]);b.push(v)}
 for(var c=0;c<8;c++){var m=c;for(var r=c+1;r<8;r++)if(Math.abs(M[r][c])>Math.abs(M[m][c]))m=r;var t=M[c];M[c]=M[m];M[m]=t;t=b[c];b[c]=b[m];b[m]=t;for(r=0;r<8;r++)if(r!=c){var f=M[r][c]/M[c][c];for(var k=c;k<8;k++)M[r][k]-=f*M[c][k];b[r]-=f*b[c]}}
 var h_=b.map(function(v,i){return v/M[i][i]});return "matrix3d("+[h_[0],h_[3],0,h_[6],h_[1],h_[4],0,h_[7],0,0,1,0,h_[2],h_[5],0,1].join(",")+")"}
var SEATED_TOP=0.275;
Object.keys(SHOTS).forEach(function(k){var S=SHOTS[k],sh=document.createElement("div");sh.className="shot";var pl=document.createElement("div");pl.className="plate";
 S.w=S.w||1536;S.h=S.h||1024;pl.style.width=S.w+'px';pl.style.height=S.h+'px';var lazy=innerWidth<760?(k!="P"):(k!="W");
 pl.innerHTML='<img class="bg" alt="" '+(lazy?'data-src':'src')+'="'+A+S.bg+'">';S.el=sh;S.plate=pl;S.scrEl={};S.figEl={};
 Object.keys(S.scr).forEach(function(n){var q=S.scr[n],ar=n=="tv"?16/9:16/10,w=1000,h=w/ar,d=document.createElement("div");d.className="scr";d.style.width=w+"px";d.style.height=h+"px";d.style.transform=homog(w,h,q);pl.appendChild(d);S.scrEl[n]=d;
  if(n=="lap"&&k=="L"){var cu=document.createElement("div");cu.className="cursor";cu.innerHTML='<svg viewBox="0 0 24 24"><path d="M4 2l15 11-6.5 1 3.8 7.2-2.7 1.4-3.8-7.3L4 20z" fill="#fff" stroke="#000" stroke-width="1.4" stroke-linejoin="round"/></svg>';d.appendChild(cu);S.cursor=cu}});
 Object.keys(S.seats).forEach(function(c){var d=document.createElement("div");d.className="fig";d.innerHTML='<div class="sh"></div><img alt="">';pl.appendChild(d);S.figEl[c]=d});
 if(S.dais){var g=document.createElement("div");g.className="glow";g.style.left=(S.dais[0]-S.dais[2]*1.5)+"px";g.style.top=(S.dais[1]-S.dais[2]*2.6)+"px";g.style.width=S.dais[2]*3+"px";g.style.height=S.dais[2]*3+"px";pl.insertBefore(g,pl.children[1]);S.glow=g;
  var di=document.createElement("img");di.className="dais";di.alt="";di.dataset.src=A+"qs6_env_E06.avif";di.style.left=(S.dais[0]-S.dais[2]/2)+"px";di.style.width=S.dais[2]+"px";di.style.zIndex=Math.round(S.dais[1]);pl.appendChild(di);S.daisEl=di}
 sh.appendChild(pl);var fl=document.createElement("div");fl.className="flick";sh.appendChild(fl);S.flick=fl;var vg=document.createElement("div");vg.className="vig";sh.appendChild(vg);stage.appendChild(sh)});
var pager=document.getElementById("pager");CH.forEach(function(c){if(!c.intro)pager.appendChild(document.createElement("i"))});

function warm(u){if(!PRE[u]){PRE[u]=new Image();PRE[u].decoding="async";PRE[u].src=u;if(PRE[u].decode)PRE[u].decode().catch(function(){})}}
var PRE={},LOADED={};function preload(i){if(i<0||i>=CH.length||LOADED[i])return;LOADED[i]=1;var c=CH[i];
 c.cuts.forEach(function(x){var k=x[1],P=innerWidth<760;k=P&&(k=="W"||k=="V")?"P":P&&k=="G"?"Q":k;var S=SHOTS[k];if(S){var b=S.plate.firstChild;if(b.dataset.src){b.src=b.dataset.src;delete b.dataset.src}}});
 Object.keys(c.pose).forEach(function(cn){c.pose[cn].concat([[0,"P01"]]).forEach(function(x){(x[1]=="CLAP"?["P05","P06"]:[x[1]]).forEach(function(n){warm(A+"qs6_char_"+cn+"_"+n+".avif")})})});
 if(c.name=="Game over")warm(A+"qs6_env_E06.avif");
 c.tv.concat(c.lap).forEach(function(x){warm(A+SCR[x[1]]+".avif")})}

function at(list,p){var v=list[0][1];for(var i=0;i<list.length;i++)if(p>=list[i][0])v=list[i][1];return v}
function ease(t){return t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2}
function interp(L,p){if(p<=L[0][0])return L[0].slice(1);for(var i=0;i<L.length-1;i++)if(p<=L[i+1][0]){var t=ease((p-L[i][0])/((L[i+1][0]-L[i][0])||1));return [1,2,3].map(function(j){return L[i][j]+(L[i+1][j]-L[i][j])*t})}return L[L.length-1].slice(1)}
function railY(S,x){var c=S.rail;for(var i=0;i<c.length-1;i++)if(x<=c[i+1][0]){var t=(x-c[i][0])/(c[i+1][0]-c[i][0]);return c[i][1]+t*(c[i+1][1]-c[i][1])}return c[c.length-1][1]}

var LIFT=[0,.09,.06,0],TILT=[0,-3,2,0];if(RM){LIFT=[0,0,0,0];TILT=[0,0,0,0]}
function trip(e,S,seat){var w=seat[2]/(0.92-SEATED_TOP)*1024/1536;
 return e.from=="R"?S.w*1.02-seat[0]+w/2:e.from=="L"?-(seat[0]+w/2+S.w*.02):e.from*seat[2]}
function figState(ch,k,cn,q,S,seat){
 var E=ch.hops.filter(function(e){return e.c==cn&&(!e.shot||e.shot==k||(e.shot=="W"&&k=="P"))});
 if(!E.length)return {vis:true,off:0};
 var last=null;E.forEach(function(e){if(q>=e.win[0])last=e});
 if(!last)return {vis:E[0].mode!="in",off:0};
 if(q>last.win[1])return {vis:last.mode=="in",off:0};
 var d=trip(last,S,seat),n=Math.max(3,Math.round(Math.abs(d)/(seat[2]*.55))),u=(q-last.win[0])/(last.win[1]-last.win[0]),kk=Math.min(n-1,Math.floor(u*n)),f=Math.floor((u*n-kk)*4)%4,prog=(kk+f/4)/n;
 var off=last.mode=="in"?d*(1-prog):d*prog,dir=last.mode=="in"?-Math.sign(d):Math.sign(d);
 return {vis:true,off:off,moving:true,lift:LIFT[f],tilt:TILT[f]*dir,right:dir>0,fr:kk*4+f}}
var boil={},FORCE=null,lastCh=-1,lastLines="";

var SB="media/snd/",SON=false,lastKnock=0,lastPress=false,lastTv=null,lastQ=-1,curCh=0,BED=null,bedLvl=0,nextLaugh=0,nextChip=0,dealN=0,chT={};
function K(n,k){var o=[];for(var i=1;i<=k;i++)o.push("k-"+n+"-"+i);return o}
var CHIPS=K("chips-collide",4).concat(K("chips-handle",6)),STACK=K("chips-stack",6).concat(K("chip-lay",3)),SLIDE=K("card-slide",8),PLACE=K("card-place",4);
var PREF=null;function pref(v){if(v!=null)PREF=v;return PREF}
var POOL={};
function player(n){var l=POOL[n]||(POOL[n]=[]);for(var i=0;i<l.length;i++)if(l[i].paused||l[i].ended)return l[i];if(l.length<3){var x=new Audio(SB+n+".m4a");x.preload="auto";l.push(x);return x}return null}
function clip(n,vol,rate,from,len){if(!SON)return;var a=player(n);if(!a)return;clearInterval(a._f);a.volume=Math.max(0,Math.min(1,vol));a.preservesPitch=false;a.mozPreservesPitch=false;a.playbackRate=rate||1;
 if(from){if(a.readyState>=1)a.currentTime=from;else a.addEventListener("loadedmetadata",function(){a.currentTime=from},{once:true})}else if(a.readyState>=1)a.currentTime=0;
 if(len)setTimeout(function(){var v=a.volume;a._f=setInterval(function(){v-=vol/8;if(v<=0){a.pause();clearInterval(a._f)}else a.volume=v},50)},len*1000);
 var pr=a.play();if(pr&&pr.catch)pr.catch(function(){})}
var LAUGHS=["laugh-1","laugh-2","laugh-man","laugh-woman","laugh-women"];

var BEATS={"Rebuys, knockouts and undo":[[.03,"bust"],[.335,"yay"],[.86,"laugh"]],"Game over":[[.04,"yay"],[.52,"ovation"]],"Crowned":[[.21,"crown"],[.25,"ovation"],[.78,"ovation"]]};
function pick(l){return l[Math.floor(Math.random()*l.length)]}
function rnd(a,b){return a+Math.random()*(b-a)}

function bed(n,v){var a=new Audio(SB+n+".m4a");a.loop=true;a.volume=0;a._v=v;return a}
function startBed(){if(!BED){BED=[bed("room-chatter",.16),bed("fire",.32)];BED[0].currentTime=rnd(0,90)}BED.forEach(function(a){var pr=a.play();if(pr&&pr.catch)pr.catch(function(){})})}
setInterval(function(){if(!BED)return;var want=SON&&!document.body.classList.contains("past")?1:0;bedLvl+=(want-bedLvl)*.12;if(Math.abs(want-bedLvl)<.01)bedLvl=want;
 BED.forEach(function(a){a.volume=Math.max(0,Math.min(1,a._v*bedLvl));if(bedLvl==0&&!a.paused)a.pause()});
 if(!SON||document.body.classList.contains("past")||curCh<1)return;var t=performance.now();
 if(t>nextLaugh){if(nextLaugh)clip(pick(LAUGHS),rnd(.12,.2));nextLaugh=t+rnd(9000,22000)}
 if(t>nextChip){if(nextChip)fiddle(rnd(.12,.25));nextChip=t+rnd(4000,11000)}},100);
function fiddle(v){var n=2+Math.floor(Math.random()*3);for(var i=0;i<n;i++)setTimeout(function(){clip(pick(CHIPS),v,rnd(.92,1.08))},i*rnd(140,260))}
var FX={
 knock:function(){clip("wood-hit",rnd(.12,.2),rnd(.85,1.25))},
 bust:function(){clip("groan",.5,0,28.8,2.6);setTimeout(function(){clip(pick(["laugh-1","laugh-man","laugh-women"]),.4)},1100);nextLaugh=performance.now()+12000},
 laugh:function(){clip(pick(LAUGHS),.3)},
 ovation:function(){clip("ovation",.5);setTimeout(function(){clip("cheer",.22,1,0,5)},600);nextLaugh=performance.now()+14000},
 crown:function(){clip("chime",.5,.9);setTimeout(function(){clip("cheer-happy",.42)},200)},
 thud:function(){clip("wood-hit",.4,.6)},
 yay:function(){clip("yes",.5);setTimeout(function(){clip("cheer-happy",.45)},250);nextLaugh=performance.now()+9000},
 click:function(){clip("click",.7)},
 chips:function(){var n=3+Math.floor(Math.random()*3);for(var i=0;i<n;i++)setTimeout(function(){clip(pick(STACK),.55,rnd(.95,1.05))},i*rnd(110,200))},
 ding:function(){clip("chime",.35)},
 shuffle:function(){clip("k-card-shuffle",.85);setTimeout(function(){clip("k-card-shuffle",.8,1.04)},1500);setTimeout(function(){clip("deck-tap",.6)},3100)},
 deal:function(){clip(pick(SLIDE),.75,rnd(.95,1.08));if(dealN++%3==2)setTimeout(function(){clip(pick(PLACE),.5)},180)}};
function sfx(n){if(SON&&FORCE==null&&FX[n])FX[n]()}
var sndB=document.getElementById("snd");
function sndUi(){sndB.classList.toggle("on",SON);sndB.setAttribute("aria-pressed",SON?"true":"false");sndB.innerHTML=(SON?"&#128266;":"&#128264;")+'<span> Sound '+(SON?"on":"off")+'</span>'}
function soundOn(){SON=true;startBed();sndUi()}
function soundOff(){SON=false;sndUi()}
sndB.addEventListener("click",function(){if(SON){soundOff();pref("0")}else{soundOn();pref("1")}});
function soundForPlay(){if(pref()!=="0")soundOn()}

function cues(ci,ch,q,cur){if(!SON||FORCE!=null){curCh=ci;return}var fwd=q>lastQ&&ci==curCh;
 if(ci!==curCh){var now=performance.now();if(ci>curCh&&ci>=1&&now-(chT[ci]||-1e9)>8000){chT[ci]=now;if(ch.name!="Crowned")sfx(ch.name=="Deal"?"shuffle":ch.name=="Game over"?"ding":"chips")}curCh=ci;lastQ=q;return}
 (BEATS[ch.name]||[]).forEach(function(b){if(fwd&&lastQ<b[0]&&q>=b[0])sfx(b[1])});
 if(ch.name=="Deal"&&fwd)for(var d=.45;d<.85;d+=.04)if(lastQ<d&&q>=d){sfx("deal");break}
 var tv=at(ch.tv,q);if(lastTv!=null&&tv!==lastTv&&/^[WPTVGQ]$/.test(cur))sfx("ding");lastTv=tv;lastQ=q}



var copyEl=document.querySelector(".copy"),copyCi=-1,copyNext=null,swapT=null;
function renderCopy(){var c=copyNext,ch=c.ch,L=document.getElementById("lines"),old={};
 document.getElementById("eb").textContent=ch.intro?ch.eyebrow:"Chapter "+c.ci+" of 6 · "+ch.name;document.getElementById("h1").textContent=ch.h1;
 [].forEach.call(L.children,function(p){old[p.textContent]=1});var fresh=[];
 L.innerHTML=c.vis.map(function(l){var t=document.createElement("p");t.textContent=l[1];if(old[t.textContent]||FORCE!=null)t.className="on";else fresh.push(l[1]);return t.outerHTML}).join("");
 setTimeout(function(){[].forEach.call(L.children,function(p){p.classList.add("on")})},FORCE!=null?0:40);
 if(typeof playing!="undefined"&&playing&&fresh.length)holdUntil=Math.max(holdUntil,performance.now()+readMs(fresh.join(" ")))}
function setCopy(ci,ch,vis){copyNext={ci:ci,ch:ch,vis:vis};
 if(ci!==copyCi&&copyCi>=0&&FORCE==null){copyCi=ci;copyEl.classList.add("swap");clearTimeout(swapT);swapT=setTimeout(function(){renderCopy();copyEl.classList.remove("swap")},400)}
 else if(!copyEl.classList.contains("swap")){copyCi=ci;renderCopy()}}

function draw(){
 var max=RUN.offsetHeight-innerHeight,p=FORCE!=null?FORCE:(max>0?Math.min(1,Math.max(0,scrollY/max)):0);
 var vw=innerWidth,vh=innerHeight,PH=vw<760,ci=0;CH.forEach(function(c,i){if(p>=c.a)ci=i});var ch=CH[ci],q=Math.min(1,(p-ch.a)/(ch.b-ch.a));
 if(ci!==lastCh){preload(ci);if(ARMED)preload(ci+1);lastCh=ci;[].forEach.call(pager.children,function(d,i){d.classList.toggle("on",i==ci-1)})}

 var cuts=[];CH.forEach(function(c){c.cuts.forEach(function(x){cuts.push([c.a+x[0]*(c.b-c.a),PH&&(x[1]=="W"||x[1]=="V")?"P":PH&&x[1]=="G"?"Q":x[1]])})});
 var cur=at(cuts,p);
 Object.keys(SHOTS).forEach(function(k){var S=SHOTS[k],o=0;cuts.forEach(function(c,i){var nx=cuts[i+1]?cuts[i+1][0]:1.01;if(c[1]===k){var a=Math.min(1,(p-c[0])/.006+(i==0?1:0)),b=Math.min(1,(nx-p)/.006);o=Math.max(o,Math.max(0,Math.min(a,b,1)))}});
  S.el.style.opacity=o.toFixed(3);S.el.style.visibility=o>0?"visible":"hidden";if(o<=0)return;var bgi=S.plate.firstChild;if(bgi.dataset.src){bgi.src=bgi.dataset.src;delete bgi.dataset.src}if(S.daisEl&&S.daisEl.dataset.src){S.daisEl.src=S.daisEl.dataset.src;delete S.daisEl.dataset.src}

  var keys=(PH&&ch.camPh&&ch.camPh[k])||ch.cam[k]||(PH&&k=="P"&&(ch.cam.W||ch.cam.V))||(k=="Q"&&ch.cam.G&&[[0,1.15,512,1260]])||[[0,1,S.w/2,S.h/2]];if(RM)keys=[keys[0]];
  var c=interp(keys,q),top0=PH?150:0,base=Math.max(vw/S.w,(vh-top0)/S.h),s=base*c[0],tx=vw*(PH?.5:.58)-c[1]*s,ty=top0+(vh-top0)*.5-c[2]*s;
  tx=Math.min(0,Math.max(vw-S.w*s,tx));ty=Math.min(top0,Math.max(vh-S.h*s,ty));
  S.plate.style.transform="translate("+tx.toFixed(1)+"px,"+ty.toFixed(1)+"px) scale("+s.toFixed(4)+")";
  if(S.scrEl.tv)S.scrEl.tv.style.backgroundImage="url("+A+SCR[at(ch.tv,q)]+".avif)";
  if(S.scrEl.lap){var ls=at(ch.lap,q);S.scrEl.lap.style.backgroundImage="url("+A+SCR[ls]+".avif)";
   if(S.cursor){
    var nx=null;for(var j=0;j<ch.clicks.length;j++)if(ch.clicks[j][0]+.012>=q){nx=ch.clicks[j];break}
    var on=nx&&nx[1]==ls&&nx[0]-q<.05;S.cursor.classList.toggle("on",!!on);var pr=!!(on&&q>=nx[0]);S.cursor.classList.toggle("press",pr);if(k===cur){if(pr&&!lastPress)sfx(/^(a1|b3)$/.test(ls)?"chips":"click");lastPress=pr}
    if(on){S.cursor.style.left=(nx[2]*100)+"%";S.cursor.style.top=(nx[3]*100)+"%"}}}

  if(S.daisEl){var dv=ch.dais!=null&&q>=ch.dais;S.daisEl.style.display=dv?"block":"none";
   if(dv){var df=Math.min(3,Math.floor((q-ch.dais)/.012)),drop=[-70,-28,-8,0][df]*S.dais[2]/320;S.daisEl.style.top=(S.dais[1]-S.dais[2]*722/1024+drop).toFixed(1)+"px";if(k===cur&&df!==S._df&&df>0)sfx(df==3?"thud":"knock");S._df=df}
   S.glow.style.opacity=ch.glow?(interp(ch.glow.map(function(g){return [g[0],g[1],0,0]}),q)[0]*(RM?.8:(.85+Math.random()*.15))).toFixed(2):0}

  var cast=ch.cast[k]||[];
  Object.keys(S.figEl).forEach(function(cn){var d=S.figEl[cn],seat=S.seats[cn];
   var st=cast.indexOf(cn)<0?{vis:false}:figState(ch,k,cn,q,S,seat);if(k===cur&&st.moving){var hk=k+cn,fr=st.fr;if(boil["_"+hk]!==undefined&&fr!==boil["_"+hk]&&st.lift==0&&performance.now()-lastKnock>55){sfx("knock");lastKnock=performance.now()}boil["_"+hk]=fr}if(!st.vis){d.style.display="none";return}d.style.display="block";
   var pose=at(ch.pose[cn]||[[0,"P02"]],q);if(pose=="CLAP"){CLAPPING=true;pose=RM?"P05":((Math.floor(performance.now()/83)+CODES.indexOf(cn))%2?"P06":"P05")}
   var standing=/P01|P05|P06|P07|P11|P12|P13/.test(pose);if(st.moving&&!standing){pose="P01";standing=true}
   var rise=0;if(ch.rise&&ch.rise[cn]&&S.dais){var R=ch.rise[cn],u=(q-R[0])/(R[1]-R[0]);if(u>=1)rise=S.dais[3];else if(u>0){var rf=Math.min(3,Math.floor(u*4));rise=S.dais[3]*[.2,.65,1.08,1][rf];st.lift=0;if(k===cur&&rf!==boil["_r"+cn]&&rf==3)sfx("knock");boil["_r"+cn]=rf}}
   var x=seat[0]+st.off,hS=seat[2],H=hS/0.75,lift=st.lift||0,tilt=st.tilt||0;
   var img=d.querySelector("img"),src=A+"qs6_char_"+cn+"_"+pose+".avif";if(img.getAttribute("src")!==src)img.setAttribute("src",src);
   var floor=seat[1]+0.45*hS,cs=hS/(0.92-SEATED_TOP),chh=standing?cs*.97:cs,w=chh*1024/1536;
   var top=floor-chh*0.92-lift*H+rise;if(S.depth)d.style.zIndex=Math.round(floor+1);d.style.left=(x-w/2).toFixed(1)+"px";d.style.top=top.toFixed(1)+"px";d.style.width=w.toFixed(1)+"px";
   var flip=st.moving?st.right:seat[3],b=RM?[0,0,0]:(boil[cn]||[0,0,0]);
   d.style.transform=(flip?"scaleX(-1) ":"")+"translate("+b[0]+"px,"+b[1]+"px) rotate("+(tilt+b[2])+"deg)";
   var cut=railY(S,x)-top;d.style.clipPath="inset(0 0 "+Math.max(0,chh-cut).toFixed(1)+"px 0)";
   d.querySelector(".sh").style.display=lift?"none":"block"})});
 cues(ci,ch,q,cur);

 document.body.classList.toggle("intro",!!ch.intro);
 document.body.classList.toggle("past",FORCE==null&&scrollY>RUN.offsetHeight-innerHeight+40);
 document.body.classList.toggle("lap",!PH&&cur==="L");
 var vis=ch.lines.filter(function(l){return q>=l[0]&&!(l[2]!=null&&q>=l[2])});if(PH&&!ch.intro)vis=vis.slice(-1);
 var key=ci+"|"+vis.map(function(l){return l[1]}).join("|");
 if(key!==lastLines){lastLines=key;setCopy(ci,ch,vis)}
}

var ARMED=false;function arm(){if(ARMED)return;ARMED=true;preload(lastCh+1)}
["scroll","wheel","touchstart","keydown","pointerdown"].forEach(function(e){addEventListener(e,arm,{passive:true,once:true})});
addEventListener("scroll",draw,{passive:true});addEventListener("resize",draw);
var CLAPPING=false;setInterval(function(){if(CLAPPING&&!RM){CLAPPING=false;draw()}},1000/12);

var CODES=ALL;
if(!RM){setInterval(function(){CODES.forEach(function(c){boil[c]=[(Math.random()-.5)*1.2,(Math.random()-.5)*1.0,(Math.random()-.5)*.3]});draw()},1000/6);
 setInterval(function(){Object.keys(SHOTS).forEach(function(k){SHOTS[k].flick.style.opacity=(.55+Math.random()*.45).toFixed(2)})},1000/12)}

var DUR=TOT*150/3010,HOLD=.3;
function readMs(t){return Math.min(8000,1200+t.split(/\s+/).length*240)}
(function(){var extra=0;CH.forEach(function(c,i){if(i)c.lines.forEach(function(l){extra+=readMs(l[1])/1000*(1-HOLD)})});
 var m=Math.round((DUR*(1-CH[1].a)+extra)/30)/2,h=document.querySelector("#hero small");if(h)h.textContent="about "+String(m).replace(".5","½")+" minutes"})();
var holdUntil=0,playing=false,pos=0,lastT=0,pb=document.getElementById("pb"),ended=false;
function ui(){var top=scrollY<20&&!playing,past=scrollY>RUN.offsetHeight-innerHeight+40;pb.classList.toggle("hide",top||past||FORCE!=null);document.body.classList.toggle("attop",top&&FORCE==null);
 pb.innerHTML=playing?"&#10074;&#10074; Pause":ended?"&#8635; Replay":top?"&#9654; Play the night":"&#9654; Resume";pb.setAttribute("aria-label",playing?"Pause":ended?"Replay":"Resume")}
function tick(t){if(!playing)return;var max=RUN.offsetHeight-innerHeight;if(RM){if(!lastT)lastT=t;if(t-lastT<Math.max(1600,holdUntil-performance.now())){requestAnimationFrame(tick);return}lastT=t;pos+=max/90}else{if(lastT)pos+=max/DUR*Math.min(100,t-lastT)/1000*(performance.now()<holdUntil?HOLD:1);lastT=t}
 if(pos>=max){scrollTo(0,max);playing=false;ended=true;ui();return}scrollTo(0,pos);requestAnimationFrame(tick)}
function play(){var max=RUN.offsetHeight-innerHeight,start=Math.ceil(CH[1].a*max)+2;
 if(ended||scrollY>=max-2||scrollY<start){pos=start;scrollTo(0,pos)}else pos=scrollY;ended=false;playing=true;lastT=0;ui();requestAnimationFrame(tick)}
function stop(){if(!playing)return;playing=false;ui()}
document.getElementById("get").addEventListener("click",function(){playing=false;ui()});pb.addEventListener("click",function(){if(playing)stop();else{soundForPlay();play()}});document.getElementById("hero").addEventListener("click",function(){soundForPlay();play()});
addEventListener("wheel",stop,{passive:true});addEventListener("touchstart",function(e){if(e.target!==pb&&e.target.id!=="hero"&&!sndB.contains(e.target))stop()},{passive:true});
addEventListener("keydown",function(e){if(e.target!==pb&&e.target.id!=="hero"&&!sndB.contains(e.target))stop()});
addEventListener("scroll",function(){if(!playing&&scrollY<RUN.offsetHeight-innerHeight-2)ended=false;ui()},{passive:true});

function hashGo(){var m=/p=([\d.]+)/.exec(location.hash),c=/c=(\d)&q=([\d.]+)/.exec(location.hash);
 FORCE=c?CH[+c[1]].a+parseFloat(c[2])*(CH[+c[1]].b-CH[+c[1]].a)-1e-6:m?parseFloat(m[1]):null;if(c&&parseFloat(c[2])==0)FORCE+=2e-6;draw()}
addEventListener("hashchange",hashGo);addEventListener("load",function(){hashGo();ui()});draw();ui();
})();
