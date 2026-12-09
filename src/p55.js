// ═════════════ ป่าดารา: a huge ancient star forest in ทะเลดารา, entered through a cave-like gate of two intertwined trees
// no cities or sects; forest beasts, resources, a great boss in the heart, cultivation pools and many secrets
const SKFN='ป่าดารา',SKF={W:360,H:300,ST:{x:180.5,y:286.5},B:{x:180.5,y:44.5},BR:22};
const skfS=()=>S.skf||(S.skf={sec:0,st:0,got:[],gd:-1,bu:0,fr:0,gr:0,kg:0,sw:0});
const SKFL=()=>{const W=WD.SKF||WD.SKY;return W?W.L1:Lof(31,9)};
const SKFP=20; // sprite px per tile
// ── forest beasts (a new kind: born of the old trees, not of the stars)
const SKFK=[
 {n:'กวางเขาดารา',c:'#7affe8',hp:1.1,at:1.4,df:1,sp:'wolf'},
 {n:'หมีพฤกษา',c:'#ffb85a',hp:2.1,at:1.2,df:1.8,sp:'ape'},
 {n:'เสือเถาวัลย์',c:'#b8ff5a',hp:1.2,at:1.8,df:1,sp:'wolf'},
 {n:'แมงมุมเห็ดเรือง',c:'#9a8aff',hp:1,at:1.5,df:1,sp:'ape',rng:1},
 {n:'ภูตหิ่งห้อย',c:'#ffe86a',hp:.8,at:1.5,df:.8,sp:'ape',rng:1,fly:1}];
const SKFT=SKFK.map((k,i)=>({n:k.n,sp:k.sp,pal:[k.c,'#0a1410'],hp:k.hp,at:k.at,df:k.df,rng:k.rng?1:0,skf:i}));
const SKFBT={n:'เทพพฤกษาบรรพกาล',sp:'ape',pal:['#7affc8','#0a1410'],hp:9,at:1.7,df:1.6,skf:9};
const SKFKT={n:'ราชาเสือเถาวัลย์',sp:'wolf',pal:['#d8ff6a','#0a1410'],hp:2.4,at:2,df:1.4,skf:2};
// ── the hidden glades
const SKFH=[
 {n:'ศิลาจารึกพฤกษา',g:'碑',c:'#9fffd8'},
 {n:'ต้นผลดาราวิญญาณ',g:'果',c:'#ffe08a'},
 {n:'บ่อดาราลับ',g:'泉',c:'#8ae0ff'},
 {n:'สุสานผู้บำเพ็ญไร้นาม',g:'墓',c:'#d8c8ff'},
 {n:'รังราชาเสือเถาวัลย์',g:'王',c:'#d8ff6a'},
 {n:'กระบี่ในศิลา',g:'劍',c:'#ffd0a0'}];

// ═════════════ sprites
const SKFTV=[['#0a2226','#17504e','#3a9c90','#9ff8ff'],['#0a1a2e','#183e62','#3a7ab0','#cfe4ff'],['#0b2216','#1e5634','#46a062','#e8ffb0'],['#1c1232','#40286c','#8a5ed0','#ffd0ff'],['#0a1c20','#164046','#348484','#a8fff0'],['#0a2024','#1a524c','#44a898','#ffe08a']];
const SKFTC=new Map();
function skfTreeSpr(v,s){const key=v*10+s;let o=SKFTC.get(key);if(o)return o;
 const P=SKFP,giant=v===5,spire=v===4;let sd=v*131+s*17+5;const rr=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};rr();rr();
 const R=giant?4.4:spire?1.6:1.9+rr()*.8,h=giant?3:spire?1.1:1.2+rr()*.9,crH=spire?R*3.8:R*1.75,Wt=2*R+1.6,Ht=crH+h+1.4,C=SKFTV[v];
 const c=document.createElement('canvas');c.width=Math.ceil(Wt*P);c.height=Math.ceil(Ht*P);const g=c.getContext('2d'),ax=c.width/2,ay=c.height-P*.7;
 g.fillStyle='rgba(0,0,0,.38)';g.beginPath();g.ellipse(ax,ay,R*.95*P,R*.36*P,0,0,6.283);g.fill();
 const tw=(giant?.95:.3)*P,top=ay-h*P-(spire?0:crH*.35*P);
 let gr=g.createLinearGradient(ax-tw*2,0,ax+tw*2,0);gr.addColorStop(0,'#160c14');gr.addColorStop(.4,'#4a3238');gr.addColorStop(.6,'#3a262c');gr.addColorStop(1,'#120a10');g.fillStyle=gr;
 g.beginPath();g.moveTo(ax-tw*2.2,ay+P*.1);g.quadraticCurveTo(ax-tw*.9,ay-P*.25,ax-tw*.8,ay-h*P*.55);g.lineTo(ax-tw*.55,top);g.lineTo(ax+tw*.55,top);g.lineTo(ax+tw*.8,ay-h*P*.55);g.quadraticCurveTo(ax+tw*.9,ay-P*.25,ax+tw*2.2,ay+P*.1);g.closePath();g.fill();
 if(giant){g.save();g.globalCompositeOperation='lighter';g.strokeStyle='rgba(120,255,220,.55)';g.lineWidth=2;for(let k=0;k<5;k++){const x0=ax+(rr()-.5)*tw*1.2;g.beginPath();g.moveTo(x0,ay);for(let j=1;j<6;j++)g.lineTo(x0+(rr()-.5)*tw*.5,ay-j*h*P*.16);g.stroke()}g.restore()}
 const cx=ax,cy=ay-h*P-crH*.5*P;
 if(spire){for(let k=0;k<6;k++){const q=k/5,yb=ay-h*P-q*crH*.78*P,w=R*(1-q*.75)*P,hh=crH*.3*P;const gg=g.createLinearGradient(0,yb-hh,0,yb);gg.addColorStop(0,C[2]);gg.addColorStop(.5,C[1]);gg.addColorStop(1,C[0]);g.fillStyle=gg;g.beginPath();g.moveTo(cx,yb-hh);g.quadraticCurveTo(cx+w*.4,yb-hh*.4,cx+w,yb);g.quadraticCurveTo(cx,yb-hh*.18,cx-w,yb);g.quadraticCurveTo(cx-w*.4,yb-hh*.4,cx,yb-hh);g.fill()}}
 else{g.fillStyle=C[0];g.beginPath();g.ellipse(cx,cy,R*P,crH*.5*P,0,0,6.283);g.fill();
  const B=[];const N=giant?40:18;for(let i=0;i<N;i++){const a=rr()*6.283,rd=Math.pow(rr(),.6)*.78;B.push({x:cx+Math.cos(a)*rd*R*P,y:cy+Math.sin(a)*rd*crH*.5*P,r:(R*.36+rr()*R*.24)*P})}
  B.sort((a,b)=>b.y-a.y);for(const b of B){const gg=g.createRadialGradient(b.x-b.r*.35,b.y-b.r*.45,b.r*.1,b.x,b.y,b.r);gg.addColorStop(0,C[2]);gg.addColorStop(.55,C[1]);gg.addColorStop(1,C[0]);g.fillStyle=gg;g.beginPath();g.arc(b.x,b.y,b.r,0,6.283);g.fill()}
  g.globalAlpha=.5;g.strokeStyle=C[2];g.lineWidth=1.5;g.beginPath();g.ellipse(cx,cy,R*.98*P,crH*.49*P,0,3.4,5.2);g.stroke();g.globalAlpha=1}
 // star specks in the leaves
 g.globalCompositeOperation='lighter';const ns=giant?60:spire?12:15;for(let i=0;i<ns;i++){let x,y;if(spire){const q=rr();y=ay-h*P-q*crH*.85*P;x=cx+(rr()-.5)*2*R*(1-q*.75)*P*.9}else{const a=rr()*6.283,rd=Math.sqrt(rr())*.9;x=cx+Math.cos(a)*rd*R*P;y=cy+Math.sin(a)*rd*crH*.5*P}
  const r=(rr()<.15?2.6:1.3)*(giant?1.3:1),gg=g.createRadialGradient(x,y,0,x,y,r*3);gg.addColorStop(0,'#ffffff');gg.addColorStop(.3,C[3]);gg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gg;g.fillRect(x-r*3,y-r*3,r*6,r*6)}
 if(giant){for(let i=0;i<9;i++){const a=rr()*3.14,x=cx+Math.cos(a)*R*.7*P*(rr()<.5?-1:1),y=cy+R*.2*P+rr()*crH*.25*P;g.strokeStyle='rgba(255,220,140,.5)';g.lineWidth=1;g.beginPath();g.moveTo(x,y-P*.8);g.lineTo(x,y);g.stroke();const gg=g.createRadialGradient(x,y+3,0,x,y+3,P*.55);gg.addColorStop(0,'#fff8d8');gg.addColorStop(.35,'#ffc860');gg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gg;g.fillRect(x-P*.6,y-P*.4,P*1.2,P*1.2)}}
 g.globalCompositeOperation='source-over';o={c,ax,ay,R,crH,h};SKFTC.set(key,o);return o}
// small ground plants: 0 fern, 1 glowcaps, 2 star flowers, 3 mossy rock
const SKFDC=new Map();
function skfDecoSpr(v,s){const key=v*10+s;let o=SKFDC.get(key);if(o)return o;const P=SKFP,c=document.createElement('canvas');c.width=P*2.4;c.height=P*2;const g=c.getContext('2d'),ax=c.width/2,ay=c.height-3;let sd=v*71+s*13+3;const rr=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};rr();
 if(v===0){for(let i=0;i<7;i++){const a=-1.57+(i-3)*.38+(rr()-.5)*.2,l=P*(.9+rr()*.6);g.strokeStyle=i%2?'#2a6a4a':'#3a8a5a';g.lineWidth=2.4;g.beginPath();g.moveTo(ax,ay);g.quadraticCurveTo(ax+Math.cos(a)*l*.6,ay+Math.sin(a)*l*.9,ax+Math.cos(a)*l,ay+Math.sin(a)*l*.7+P*.2);g.stroke();g.strokeStyle='rgba(160,255,200,.35)';g.lineWidth=1;g.stroke()}}
 else if(v===1){for(let i=0;i<3;i++){const x=ax+(i-1)*P*.5+(rr()-.5)*4,hh=P*(.35+rr()*.5),r=P*(.22+rr()*.16);g.fillStyle='#c8d0e0';g.fillRect(x-1.5,ay-hh,3,hh);g.globalCompositeOperation='lighter';const gg=g.createRadialGradient(x,ay-hh,0,x,ay-hh,r*2.6);gg.addColorStop(0,'rgba(140,200,255,.8)');gg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gg;g.fillRect(x-r*3,ay-hh-r*3,r*6,r*6);g.globalCompositeOperation='source-over';g.fillStyle=['#4a7aff','#8a5aff','#3ad0ff'][i];g.beginPath();g.ellipse(x,ay-hh,r,r*.6,0,3.14,6.283);g.fill();g.fillStyle='rgba(220,240,255,.9)';g.fillRect(x-r*.4,ay-hh-r*.35,2,2)}}
 else if(v===2){for(let i=0;i<5;i++){const x=ax+(rr()-.5)*P*1.3,hh=P*(.4+rr()*.5);g.strokeStyle='#2a5a3a';g.lineWidth=1.2;g.beginPath();g.moveTo(x,ay);g.lineTo(x+(rr()-.5)*4,ay-hh);g.stroke();g.globalCompositeOperation='lighter';const gg=g.createRadialGradient(x,ay-hh,0,x,ay-hh,P*.35);gg.addColorStop(0,'#ffffff');gg.addColorStop(.3,i%2?'#ffe8a0':'#c8f0ff');gg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gg;g.fillRect(x-P*.4,ay-hh-P*.4,P*.8,P*.8);g.globalCompositeOperation='source-over'}}
 else{const gg=g.createRadialGradient(ax-P*.2,ay-P*.6,1,ax,ay-P*.35,P*.8);gg.addColorStop(0,'#6a7478');gg.addColorStop(1,'#20282c');g.fillStyle=gg;g.beginPath();g.ellipse(ax,ay-P*.35,P*.75,P*.45,0,0,6.283);g.fill();g.fillStyle='#2e6a3a';g.beginPath();g.ellipse(ax-P*.1,ay-P*.66,P*.55,P*.18,0,0,6.283);g.fill()}
 o={c,ax,ay};SKFDC.set(key,o);return o}
// the gate: two ancient trees leaning together into an arch, like a cave mouth made of forest
let SKFGS=null;
function skfGateSpr(){if(SKFGS)return SKFGS;const P=SKFP,Wt=12,Ht=13,c=document.createElement('canvas');c.width=Wt*P;c.height=Ht*P;const g=c.getContext('2d'),ax=c.width/2,ay=c.height-P*.8;let sd=4242;const rr=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};
 const X=x=>ax+x*P,Y=y=>ay+y*P;
 g.fillStyle='rgba(0,0,0,.45)';g.beginPath();g.ellipse(ax,ay,5.2*P,1.5*P,0,0,6.283);g.fill();
 // roots
 g.strokeStyle='#24161c';g.lineCap='round';for(let i=0;i<10;i++){const s=i%2?1:-1,x0=s*(2.4+rr()*.6);g.lineWidth=P*(.25+rr()*.2);g.beginPath();g.moveTo(X(x0),Y(-.8));g.quadraticCurveTo(X(x0+s*(.8+rr())),Y(-.1),X(x0+s*(1.6+rr()*1.6)),Y(.25+rr()*.3));g.stroke()}
 // two trunks curving into an arch
 for(const s of[-1,1]){const gr=g.createLinearGradient(X(s*3.6),0,X(s*1.6),0);gr.addColorStop(0,'#140a10');gr.addColorStop(.5,'#4a3036');gr.addColorStop(1,'#1c1016');g.fillStyle=gr;g.beginPath();
  g.moveTo(X(s*3.9),Y(0));g.bezierCurveTo(X(s*3.4),Y(-3),X(s*3.6),Y(-6),X(s*1.4),Y(-8.2));g.bezierCurveTo(X(s*.6),Y(-8.7),X(-s*.4),Y(-8.6),X(-s*.9),Y(-8.1));g.bezierCurveTo(X(-s*.2),Y(-7.7),X(s*.4),Y(-7.6),X(s*1),Y(-7.2));g.bezierCurveTo(X(s*2.3),Y(-5.8),X(s*2.2),Y(-3),X(s*1.9),Y(0));g.closePath();g.fill();
  g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=2;for(let k=0;k<4;k++){g.beginPath();g.moveTo(X(s*(2.2+k*.4)),Y(0));g.bezierCurveTo(X(s*(2.1+k*.35)),Y(-3),X(s*(2.3+k*.3)),Y(-5.5),X(s*(1.2+k*.1)),Y(-7.6-k*.1));g.stroke()}}
 // canopy on top
 const C=SKFTV[0],B=[];for(let i=0;i<34;i++){const a=rr()*6.283,rd=Math.sqrt(rr());B.push({x:X(Math.cos(a)*rd*5),y:Y(-9.6+Math.sin(a)*rd*2.2),r:(1+rr()*.9)*P})}B.sort((a,b)=>b.y-a.y);
 for(const b of B){const gg=g.createRadialGradient(b.x-b.r*.35,b.y-b.r*.45,b.r*.1,b.x,b.y,b.r);gg.addColorStop(0,C[2]);gg.addColorStop(.55,C[1]);gg.addColorStop(1,C[0]);g.fillStyle=gg;g.beginPath();g.arc(b.x,b.y,b.r,0,6.283);g.fill()}
 // hanging vines with glowing buds
 g.globalCompositeOperation='lighter';for(let i=0;i<14;i++){const x=X(-3+rr()*6),y0=Y(-8.3),l=P*(1+rr()*3);g.strokeStyle='rgba(120,220,170,.5)';g.lineWidth=1.2;g.beginPath();g.moveTo(x,y0);g.quadraticCurveTo(x+(rr()-.5)*P,y0+l*.5,x+(rr()-.5)*P*.4,y0+l);g.stroke();const gg=g.createRadialGradient(x,y0+l,0,x,y0+l,P*.3);gg.addColorStop(0,'#fff');gg.addColorStop(.3,'#9fffd8');gg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gg;g.fillRect(x-P*.3,y0+l-P*.3,P*.6,P*.6)}
 for(let i=0;i<60;i++){const a=rr()*6.283,rd=Math.sqrt(rr()),x=X(Math.cos(a)*rd*5),y=Y(-9.6+Math.sin(a)*rd*2.2),r=rr()<.2?2.6:1.3,gg=g.createRadialGradient(x,y,0,x,y,r*3);gg.addColorStop(0,'#fff');gg.addColorStop(.3,C[3]);gg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gg;g.fillRect(x-r*3,y-r*3,r*6,r*6)}
 g.globalCompositeOperation='source-over';SKFGS={c,ax,ay};return SKFGS}
function skfSprDraw(o,x,y,k,al){const z=TZ()/SKFP*(k||1),W=o.c.width*z,H=o.c.height*z,X=sx(x)-o.ax*z,Y=sy(y)-o.ay*z;if(X>cw||Y>ch||X+W<0||Y+H<0)return;if(al!=null)ctx.globalAlpha=al;ctx.drawImage(o.c,X,Y,W,H);ctx.globalAlpha=1}
// the gate with its living portal of green starlight
function skfGateDraw(o,t){const z=TZ(),X=sx(o.x),Y=sy(o.y);if(X<-z*8||X>cw+z*8||Y<-z*14||Y>ch+z*3)return;
 ctx.save();ctx.globalCompositeOperation='lighter';const gg=ctx.createRadialGradient(X,Y-z*3.6,0,X,Y-z*3.6,z*3.4);gg.addColorStop(0,'rgba(220,255,240,.95)');gg.addColorStop(.35,'rgba(90,240,190,.65)');gg.addColorStop(.75,'rgba(30,120,140,.35)');gg.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=gg;ctx.beginPath();ctx.ellipse(X,Y-z*3.6,z*1.9,z*3.6,0,0,6.283);ctx.fill();
 for(let i=0;i<3;i++){ctx.strokeStyle=`rgba(${i?'160,255,220':'255,255,255'},${.35-i*.08})`;ctx.lineWidth=2;ctx.beginPath();for(let k=0;k<=40;k++){const a=k/40*6.283*2+t*(1.4+i*.4)*(i%2?-1:1),r=(k/40)*z*1.7;const x=X+Math.cos(a)*r*.95,y=Y-z*3.6+Math.sin(a)*r*1.8;k?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.stroke()}
 const lg=ctx.createRadialGradient(X,Y+z*.6,0,X,Y+z*.6,z*5);lg.addColorStop(0,'rgba(120,255,200,.35)');lg.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=lg;ctx.beginPath();ctx.ellipse(X,Y+z*.6,z*5,z*1.8,0,0,6.283);ctx.fill();ctx.restore();
 skfSprDraw(skfGateSpr(),o.x,o.y,1);
 ctx.save();ctx.globalCompositeOperation='lighter';for(let i=0;i<12;i++){const q=(t*.25+i/12)%1,a=i*2.4+t*.6,x=X+Math.cos(a)*z*(2+i%3)*.9,y=Y-z*(1+q*8);glowDot(x,y,z*.35,'#c8ffb0',(1-q)*.8)}ctx.restore();
 if(o.lab0!==0)label(SC.kind==='world'?SKFN:'ทางออกสู่ทะเลดารา',o.x,o.y-9.4,'#b8ffd8',13,1)}

// ═════════════ the forest scene
let SKFSC=null;
function skfGen(){const{W,H,ST,B,BR}=SKF,sc=mkScene('dun',W,H),D=S.W.SKY,gp=D&&D.skfp||{x:SKI[4].x,y:SKI[4].y};
 sc.ref={w:'SKY',x:gp.x,y:gp.y,L:SKFL(),kind:'rift',name:SKFN,cs:7717,id:'skf'};sc.w='SKY';sc.skf=1;sc.name=SKFN;
 const old=seed;seed=((S.seed|0)*31+7717)|0;const t=sc.t,I=(x,y)=>y*W+x,inb=(x,y)=>x>2&&y>2&&x<W-3&&y<H-3;t.fill(6);const riv=new Uint8Array(W*H);
 const blob=(cx,cy,r,v,nz,ok)=>{for(let y=Math.floor(cy-r-2);y<=cy+r+2;y++)for(let x=Math.floor(cx-r-2);x<=cx+r+2;x++){if(!inb(x,y))continue;const i=I(x,y);if(ok&&!ok(t[i],i))continue;if(hyp(x+.5-cx,y+.5-cy)+(rand()-.5)*(nz||0)<r)t[i]=v}};
 const wob=(a,b,amp,f)=>{const L=hyp(b.x-a.x,b.y-a.y)||1,n=Math.ceil(L*1.6),ph=rand()*6,nx=-(b.y-a.y)/L,ny=(b.x-a.x)/L,A=Math.min(amp,L*.14);for(let k=0;k<=n;k++){const q=k/n,w=Math.sin(q*Math.PI)*Math.sin(q*6.5+ph)*A;f(a.x+(b.x-a.x)*q+nx*w,a.y+(b.y-a.y)*q+ny*w,q)}};
 // a river crossing the forest, with grassy banks, and a lake in the east
 const rv=[{x:3,y:178},{x:70,y:168},{x:130,y:184},{x:200,y:166},{x:262,y:180},{x:300,y:205},{x:W-3,y:214}];
 for(let k=1;k<rv.length;k++)wob(rv[k-1],rv[k],7,(x,y)=>blob(x,y,4.4,1,2.4,v=>v===6));
 for(let k=1;k<rv.length;k++)wob(rv[k-1],rv[k],7,(x,y)=>{for(let yy=Math.floor(y-3);yy<=y+3;yy++)for(let xx=Math.floor(x-3);xx<=x+3;xx++)if(inb(xx,yy)&&hyp(xx+.5-x,yy+.5-y)<2.1){t[I(xx,yy)]=5;riv[I(xx,yy)]=1}});
 blob(300,222,13,1,3,v=>v===6);blob(302,222,8.5,5,2.2,v=>v!==9);for(let i=0;i<W*H;i++)if(t[i]===5)riv[i]=1;
 // glades
 const G=[{x:ST.x,y:ST.y-2,r:10},{x:70,y:258,r:14,ro:'herb'},{x:292,y:262,r:13,ro:'den'},{x:58,y:204,r:14,ro:'ore'},{x:252,y:140,r:9,ro:'den'},{x:306,y:120,r:14,ro:'pool'},{x:56,y:128,r:15,ro:'herb'},{x:108,y:74,r:13,ro:'den'},{x:272,y:62,r:13,ro:'ore'},{x:118,y:150,r:10},{x:232,y:212,r:11},{x:150,y:222,r:9},{x:210,y:104,r:8}];
 for(const g of G)blob(g.x,g.y,g.r,1,3.2,v=>v===6);
 // the heart of the forest
 blob(B.x,B.y,BR+6,1,3,()=>true);
 const trail=(a,b,w)=>{const pts=[];wob(a,b,6,(x,y)=>pts.push([x,y]));for(const[x,y]of pts)blob(x,y,w+1.7,1,1.6,v=>v===6);for(const[x,y]of pts)blob(x,y,w*.6,9,.7,v=>v!==0)};
 const M=[{x:ST.x,y:ST.y-2},{x:176,y:258},{x:150,y:234},{x:186,y:206},{x:170,y:172},{x:196,y:138},{x:168,y:108},{x:186,y:80},{x:B.x,y:B.y+BR}];
 for(let k=1;k<M.length;k++)trail(M[k-1],M[k],2.1);
 const near=(g)=>M.reduce((b,m)=>hyp(m.x-g.x,m.y-g.y)<hyp(b.x-g.x,b.y-g.y)?m:b,M[1]);
 for(const g of G.slice(1))trail(near(g),g,1.5);
 for(const[a,b]of[[1,3],[3,6],[6,7],[5,8],[2,10],[10,5],[4,5],[9,6],[11,1],[12,4],[8,12]])trail(G[a],G[b],1.2);
 // stone ring of the heart
 for(let y=B.y-BR-2;y<=B.y+BR+2;y++)for(let x=B.x-BR-2;x<=B.x+BR+2;x++){const X=Math.floor(x),Y=Math.floor(y),d=hyp(X+.5-B.x,Y+.5-B.y);if(inb(X,Y)&&d>BR-.7&&d<BR+.7&&t[I(X,Y)]===9)t[I(X,Y)]=1}
 for(let i=0;i<W*H;i++)sc.walk[i]=IWALK[t[i]];
 // distance from any walkable tile (for hidden glades and deep trees)
 const dist=new Int16Array(W*H).fill(-1),q=[];for(let i=0;i<W*H;i++)if(sc.walk[i]){dist[i]=0;q.push(i)}for(let h=0;h<q.length;h++){const c=q[h],x=c%W,y=(c/W)|0;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+dx,Y=y+dy;if(X<0||Y<0||X>=W||Y>=H)continue;const j=Y*W+X;if(dist[j]<0){dist[j]=dist[c]+1;q.push(j)}}}
 // hidden glades: deep in the trees, reached only by illusion paths that look like forest
 const hid=[];for(let k=0;k<6000&&hid.length<6;k++){const x=14+Math.floor(rand()*(W-28)),y=14+Math.floor(rand()*(H-28));if(dist[I(x,y)]<12)continue;if(hid.some(h=>hyp(h.x-x,h.y-y)<44))continue;if(hyp(x-B.x,y-B.y)<BR+16)continue;hid.push({x:x+.5,y:y+.5,r:6.2})}
 sc.hid=hid.map((h,i)=>{blob(h.x,h.y,h.r,1,2.2,v=>v===6);
  let best=null,bd=1e9;for(let y=Math.floor(h.y-36);y<h.y+36;y++)for(let x=Math.floor(h.x-36);x<h.x+36;x++){if(!inb(x,y)||!sc.walk[I(x,y)])continue;const d=hyp(x+.5-h.x,y+.5-h.y);if(d<bd){bd=d;best={x:x+.5,y:y+.5}}}
  const pass=new Set();if(best)wob(h,best,4,(x,y)=>{for(let yy=Math.floor(y-1);yy<=y+1;yy++)for(let xx=Math.floor(x-1);xx<=x+1;xx++){if(!inb(xx,yy))continue;const j=I(xx,yy);if(t[j]===6&&hyp(xx+.5-x,yy+.5-y)<1.05)pass.add(j)}});
  return{x:h.x,y:h.y,r:h.r,i,role:i,pass:[...pass],mouth:best}});
 for(let i=0;i<W*H;i++)sc.walk[i]=IWALK[t[i]];for(const h of sc.hid)for(const j of h.pass)sc.walk[j]=1;
 sc.brg=[];for(let i=0;i<W*H;i++)if(riv[i]&&t[i]===9)sc.brg.push(i);
 sc.pal={4:[38,74,52],9:[84,70,54],7:[20,46,34],5:[26,74,96],0:[92,100,96],11:[110,118,108]};
 // trees and plants
 const tr=[],pl=[];for(let y=1;y<H;y+=2.05)for(let x=1+((y/2.05)|0)%2*1;x<W-1;x+=2.1){const X=x+rand()*1.3,Y=y+rand()*1.3,i=I(X|0,Y|0);if(t[i]!==6)continue;const dd=dist[i];
  const giant=dd>=7&&rand()<.05,q=rand(),v=giant?5:q<.2?4:q<.48?0:q<.7?1:q<.8?3:q<.9?2:6;tr.push({x:X,y:Y,v,s:Math.floor(rand()*4),i})}
 for(let i=0;i<W*H;i++){if(!sc.walk[i]||t[i]===5)continue;const x=i%W,y=(i/W)|0;let edge=0;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]])if(t[(y+dy)*W+x+dx]===6)edge=1;if(edge?rand()<.3:(t[i]===1&&rand()<.035))pl.push({x:x+rand(),y:y+rand(),v:Math.floor(rand()*4),s:Math.floor(rand()*3)})}
 sc.trees=tr;sc.plants=pl;const GB=16;sc.tg=[];sc.pg=[];const gw=Math.ceil(W/GB),gh=Math.ceil(H/GB);sc.tgw=gw;for(let k=0;k<gw*gh;k++){sc.tg.push([]);sc.pg.push([])}
 for(const o of tr)sc.tg[((o.y/GB)|0)*gw+((o.x/GB)|0)].push(o);for(const o of pl)sc.pg[((o.y/GB)|0)*gw+((o.x/GB)|0)].push(o);for(const b of sc.pg)b.sort((a,b)=>a.y-b.y);
 // spawn points, resources, glints
 const free=[];for(let i=0;i<W*H;i++){if(!(t[i]===1||t[i]===9)||!sc.walk[i])continue;const x=i%W+.5,y=((i/W)|0)+.5;if(hyp(x-ST.x,y-ST.y)<22||hyp(x-B.x,y-B.y)<BR+5)continue;if(sc.hid.some(h=>hyp(x-h.x,y-h.y)<h.r+3)||sc.hid.some(h=>h.pass.includes(i)))continue;free.push({x,y,i})}
 sc.free=free;sc.spawnAt=[];for(let k=0;k<90&&free.length;k++)sc.spawnAt.push(free[Math.floor(rand()*free.length)]);
 const pool=G.find(g=>g.ro==='pool');sc.pool={x:pool.x,y:pool.y};
 sc.res=[];let id=0;const inG=(g,n,k)=>{for(let j=0;j<n;j++){const a=rand()*6.283,r=2+rand()*(g.r-3),x=g.x+Math.cos(a)*r,y=g.y+Math.sin(a)*r;if(sc.walk[I(x|0,y|0)]&&t[I(x|0,y|0)]!==5)sc.res.push({id:id++,k,x,y})}};
 for(const g of G){if(g.ro==='herb')inG(g,16,'herb');else if(g.ro==='ore')inG(g,13,'ore');else if(g.ro!=='pool'&&g!==G[0])inG(g,3,rand()<.5?'herb':'ore')}
 for(let k=0;k<30;k++){const f=free[Math.floor(rand()*free.length)];sc.res.push({id:id++,k:rand()<.6?'herb':'ore',x:f.x,y:f.y})}
 sc.dig=[];for(let k=0;k<16;k++){const f=free[Math.floor(rand()*free.length)];sc.dig.push({id:'d'+k,x:f.x,y:f.y})}
 sc.start={x:ST.x,y:ST.y-2};sc.bossAt={x:B.x,y:B.y};
 seed=old;for(let i=0;i<W*H;i++)t[i]=t[i]===6?7:t[i]===1?4:t[i];bakeInterior(sc);for(let i=0;i<W*H;i++)t[i]=t[i]===7?6:t[i]===4?1:t[i];skfPaint(sc);return sc}
// painted detail on the baked ground: moss and light on the grass, worn trail edges, bridges, the heart's root mandala
function skfPaint(sc){const c=sc.cv.getContext('2d'),S8=TS,W=sc.W,H=sc.H,t=sc.t;c.save();
 for(let i=0;i<W*H;i++){const v=t[i];const x=i%W,y=(i/W)|0,h=hash2(x*3+1,y*7+2);if(v===1&&h<.06){c.fillStyle=h<.02?'rgba(200,255,220,.55)':'rgba(120,200,140,.35)';c.fillRect(x*S8+hash2(y,x)*6,y*S8+hash2(x,y)*6,h<.02?2:1,h<.02?2:1)}
  if(v===6&&h<.03){c.fillStyle='rgba(120,255,220,.4)';c.fillRect(x*S8+hash2(y,x)*6,y*S8+hash2(x,y)*6,1,1)}}
 for(const i of sc.brg){const x=i%W,y=(i/W)|0;c.fillStyle='#5a3e2a';c.fillRect(x*S8,y*S8,S8,S8);c.fillStyle='#3a2618';for(let k=0;k<S8;k+=3)c.fillRect(x*S8,y*S8+k,S8,1)}
 const B=SKF.B,X=B.x*S8,Y=B.y*S8,R=SKF.BR;for(let k=0;k<64;k++){const a=k/64*6.283,x=X+Math.cos(a)*R*S8,y=Y+Math.sin(a)*R*S8,w=S8*(.9+hash2(k,2)*.5);c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(x+1,y+2,w,w*.6,a,0,6.283);c.fill();c.fillStyle=k%3?'#6a7470':'#7e8a84';c.beginPath();c.ellipse(x,y,w,w*.6,a,0,6.283);c.fill();c.fillStyle='#3a7a44';c.beginPath();c.ellipse(x-1,y-2,w*.6,w*.25,a,0,6.283);c.fill()}c.globalCompositeOperation='lighter';c.strokeStyle='rgba(120,255,200,.35)';for(const[r,w]of[[R*.85,3],[R*.7,2],[R*.4,2]]){c.lineWidth=w;c.beginPath();c.arc(X,Y,r*S8,0,6.283);c.stroke()}
 for(let k=0;k<24;k++){const a=k/24*6.283;c.lineWidth=2;c.beginPath();c.moveTo(X+Math.cos(a)*R*.4*S8,Y+Math.sin(a)*R*.4*S8);c.quadraticCurveTo(X+Math.cos(a+.3)*R*.62*S8,Y+Math.sin(a+.3)*R*.62*S8,X+Math.cos(a+.12)*R*.85*S8,Y+Math.sin(a+.12)*R*.85*S8);c.stroke()}
 c.fillStyle='rgba(160,255,220,.5)';c.font=`bold ${S8*1.5}px "Noto Serif TC",serif`;c.textAlign='center';c.textBaseline='middle';for(let k=0;k<12;k++){const a=k/12*6.283;c.fillText('林木森古靈星'[k%6],X+Math.cos(a)*R*.77*S8,Y+Math.sin(a)*R*.77*S8)}c.restore()}

// ═════════════ entering
function skfFill(sc){const s=skfS();if(s.gd!==S.day){s.gd=S.day;s.got=[]}
 sc.foes=[];sc.items=[];sc.proj=[];sc.fx=[];sc.objs=[];sc.foeN=0;
 const L1=SKFL(),L0=WD.SKY?WD.SKY.L0:L1-8,lv=()=>clamp(L1-ri(0,6),L0,wcap('SKY'));
 for(const p of sc.spawnAt.slice(0,70))sc.foes.push(skfMob(lv(),p.x,p.y));
 if(S.day>=s.bu){const e=mkFoe(clamp(L1+2,1,wcap('SKY')),'SKY',sc.bossAt.x,sc.bossAt.y,{boss:1,T:SKFBT,name:SKFBT.n});e.skfB=1;e.stun=1e9;e.skfIn=0;if(e.spd)e.spd*=.55;sc.foes.push(e)}
 for(const r of sc.res)if(!s.got.includes(r.id))sc.items.push({k:r.k,x:r.x,y:r.y,L:L1,site:1,skf:r.id});
 sc.objs.push({k:'exit',x:SKF.ST.x,y:SKF.ST.y+3.5,r:2.2,portal:1,lab0:0,draw:skfGateDraw});
 sc.objs.push({k:'skfpool',x:sc.pool.x,y:sc.pool.y,r:3.6,lab:'บ่อฝึกฝนดารา · นั่งสมาธิ',use:()=>skfMed(0),draw:(o,t)=>skfPoolDraw(o,t,0)});
 for(const d of sc.dig)if(!s.got.includes(d.id))sc.objs.push({k:'skfdig',x:d.x,y:d.y,r:1.3,id:d.id,lab:'ขุดประกายแสงใต้ดิน',use:skfDig,draw:skfDigDraw});
 if(S.day>=s.bu)sc.objs.push({k:'skfaltar',x:sc.bossAt.x,y:sc.bossAt.y+SKF.BR-3,r:0,draw:()=>{}});
 for(const h of sc.hid)skfHidObjs(sc,h);
 sc.tvis=null;sc.camK=null}
function skfMob(L,x,y,o){const k=Math.random();const i=k<.22?0:k<.4?1:k<.6?2:k<.8?3:4;return mkFoe(L,'SKY',x,y,Object.assign({T:SKFT[i]},o||{}))}
function skfHidObjs(sc,h){const s=skfS(),H=SKFH[h.role],x=h.x,y=h.y;
 if(h.role===0)sc.objs.push({k:'skfh',x,y,r:2.2,get lab(){return s.st?`${H.n} · ซึมซับแล้ว`:`ซึมซับ${H.n}`},use:()=>{if(s.st){toast('อักษรบนศิลาหลอมเข้าสู่ตัวท่านแล้ว','gold');return}s.st=1;PS=pst();banner(H.n,'พลังพฤกษาบรรพกาลซึมสู่กาย · โจมตี ป้องกัน โลหิต +6% ถาวร',H.c,3,1);log(`ซึมซับ${H.n}: โจมตี ป้องกัน โลหิต +6% ถาวร`,'gold');sparks(x,y-1,H.c,50,1,5);save()},draw:(o,t)=>skfStele(o,t,!s.st)});
 if(h.role===1)sc.objs.push({k:'skfh',x,y,r:2.6,get lab(){return S.day<s.fr?`${H.n} · ผลจะสุกวันที่ ${s.fr}`:`เก็บ${H.n}`},use:()=>{if(S.day<s.fr){toast(`ผลดารายังไม่สุก จะสุกอีกครั้งวันที่ ${s.fr}`,'war');return}s.fr=S.day+3;const q=qiRate()*900;gainQi(q);banner(H.n,`กลืนผลดารา · ปราณ +${nf(q)}`,H.c,3,1);log(`กินผลดาราวิญญาณ ได้ปราณ ${nf(q)}`,'gold');sparks(x,y-2,H.c,60,1,5);save()},draw:(o,t)=>skfFruit(o,t,S.day>=s.fr)});
 if(h.role===2)sc.objs.push({k:'skfpool',x,y,r:3.6,lab:`${H.n} · นั่งสมาธิ`,use:()=>skfMed(1),draw:(o,t)=>skfPoolDraw(o,t,1)});
 if(h.role===3){sc.objs.push({k:'skfh',x,y:y-1.5,r:2,get lab(){return S.day<s.gr?`${H.n}`:`คารวะ${H.n}`},use:()=>{if(S.day<s.gr){modal(headH(H.g,H.n,'ป้ายหลุมศพไร้ชื่อ',H.c)+'<p>“ผู้ใดมาถึงที่นี่ จงรับมรดกของข้าไป แล้วเดินต่อไปให้ไกลกว่าข้า” ... ของในหลุมถูกรับไปแล้ว รอจนกว่าวิญญาณผู้บำเพ็ญจะทิ้งมรดกไว้อีกครั้ง</p>');return}
   s.gr=S.day+5;for(let k=0;k<3;k++){const c=nearWalk(SC,x+(k-1)*1.8,y+1.5);SC.items.push({k:'chest',x:c.x,y:c.y})}banner(H.n,'วิญญาณผู้บำเพ็ญทิ้งมรดกไว้ให้ท่าน','#d8c8ff',3,1);sparks(x,y-1,'#d8c8ff',40,1,4);save()},draw:(o,t)=>skfGrave(o,t)})}
 if(h.role===4){if(S.day>=s.kg){const e=mkFoe(clamp(SKFL()+1,1,wcap('SKY')),'SKY',x,y,{king:1,T:SKFKT,name:SKFKT.n});e.skfK=1;sc.foes.push(e)}sc.objs.push({k:'skfh',x:x+3,y:y-3,r:0,draw:(o,t)=>skfLair(o,t)})}
 if(h.role===5)sc.objs.push({k:'skfh',x,y,r:2,get lab(){return s.sw?'ศิลาว่างเปล่า':`ดึง${H.n}`},use:()=>{if(s.sw){toast('กระบี่ถูกดึงออกไปแล้ว','gold');return}s.sw=1;const g=clamp(gOf(S.p.r)+1,1,15),it=mkItem(g,'wpn');it.pot=Math.max(it.pot||0,5);S.inv.push(it);banner(H.n,`ได้รับ ${it.n} [${(GRD[g]||{}).n||''}]`,H.c,3.5,1);log(`ดึงกระบี่ในศิลาออกมาได้ ${it.n}`,'gold');shake(10);sparks(x,y-1.5,'#fff0d0',70,1,6);save()},draw:(o,t)=>skfSword(o,t,!s.sw)});
 if(h.mouth)sc.objs.push({k:'skfhint',x:h.mouth.x,y:h.mouth.y,r:0,h,draw:skfHintDraw})}
function skfEnter(){if(!S||!SC)return;closeModal&&closeModal();loading(SKFN,'ป่าบรรพกาลอันกว้างใหญ่ · ไม่มีเมือง ไม่มีสำนัก มีเพียงอสูรพฤกษาและความลับ',()=>{if(!SKFSC||SKFSC.seed!==S.seed){SKFSC=skfGen();SKFSC.seed=S.seed}const sc=SKFSC;skfFill(sc);
  setScene(sc,sc.start.x,sc.start.y);S.p.where={k:'world',w:'SKY',x:sc.ref.x,y:sc.ref.y+1.8};const s=skfS(),n=skfSecN();
  setTimeout(()=>{banner(SKFN,'ใจกลางป่าคือที่หลับใหลของเทพพฤกษาบรรพกาล','#b8ffd8',3.5,1);toast(`ความลับที่ค้นพบ ${n}/${SKFH.length} · เส้นทางมายาซ่อนอยู่หลังแนวไม้ หิ่งห้อยสีทองชอบรวมตัวตรงนั้น`,'gold')},700)})}
const skfSecN=()=>{const s=skfS();let n=0;for(let i=0;i<SKFH.length;i++)if(s.sec>>i&1)n++;return n};
function openSkfGate(){modal(headH('林',SKFN,'ป่าบรรพกาลกลางทะเลดารา','#7affc8')+`<p>ต้นไม้ยักษ์สองต้นโน้มเข้าหากันจนกลายเป็นปากถ้ำ ข้างในคือป่าดาราผืนมหึมา ไม่มีเมือง ไม่มีสำนัก มีเพียง<b style="color:#b8ff5a">อสูรพฤกษา</b> สมุนไพรและแร่ระดับสูง <b style="color:#8ae0ff">บ่อฝึกฝน</b> และใจกลางป่าเป็นที่หลับใหลของ<b style="color:#7affc8">${SKFBT.n}</b></p><p style="opacity:.8">ว่ากันว่ามีสถานที่ลับซ่อนอยู่หลังแนวไม้หลายแห่ง</p><button class="go" data-a="skfgo">เข้าสู่ป่า</button>`)}
{const _ax=actX;actX=function(k,v,x){if(k==='skfgo'){skfEnter();return true}if(k==='mxd'&&v==='skf'&&!window.MX_MAIN){skfTest();return true}return _ax.apply(this,arguments)}}
// test: go straight in (makes sure the star sea exists first)
function skfTest(){S.skyOn=1;skyReg();if(!S.W.SKY||S.W.SKY.skv!==SKV){delete S.W.SKY;delete WSC.SKY;delete TERR.SKY;for(const k in GEO)if(k.startsWith('SKY:'))delete GEO[k];genWorld('SKY')}
 if(!(SC.w==='SKY'))S.skyBack=SC.kind==='world'?{w:SC.w,x:PL.x,y:PL.y}:(S.skyBack||null);const D=S.W.SKY;if(!D.skfp)D.skfp={x:SKI[4].x+.5,y:SKI[4].y+.5};skfEnter()}
{const _mp=mxPanel;mxPanel=function(){_mp.apply(this,arguments);try{const el=document.getElementById('mxdemo');if(el&&!el.querySelector('[data-a="mxd:skf"]')){const b=document.createElement('button');b.dataset.a='mxd:skf';b.textContent='林 เข้าป่าดารา (ทดสอบ)';b.style.cssText='font:600 13px Anuphan,sans-serif;padding:7px 10px;border-radius:8px;border:1px solid #8affc8;background:rgba(16,60,40,.88);color:#e8fff0;text-align:left;cursor:pointer';el.appendChild(b)}}catch(e){}}}
// the gate on the green continent of the star sea
{const _r=refreshWorldObjsOf;refreshWorldObjsOf=function(sc){const r=_r.apply(this,arguments);try{if(sc&&sc.kind==='world'&&sc.w==='SKY'&&S.W.SKY){const D=S.W.SKY;if(!D.skfp)D.skfp={x:SKI[4].x+.5,y:SKI[4].y+.5};if(!D.skfv){const p=nearWalk(sc,D.skfp.x,D.skfp.y);D.skfp={x:p.x,y:p.y};D.skfv=1}
  sc.objs=sc.objs.filter(o=>o.k!=='skfg');sc.objs.push({k:'skfg',x:D.skfp.x,y:D.skfp.y,r:3,lab:'ทางเข้าป่าดารา',use:openSkfGate,draw:skfGateDraw})}}catch(e){console.error(e)}return r}}

// ═════════════ living forest: trees sorted with everyone, plants on the ground, light and fireflies
{const _dm=drawMedGround;drawMedGround=function(t){_dm.apply(this,arguments);if(!SC||!SC.skf||!SC.pg)return;const z=cam.z,vw=cw/z/TS,vh=ch/z/TS,x0=cam.x/TS-vw/2-2,y0=cam.y/TS-vh/2-2,x1=x0+vw+4,y1=y0+vh+4,GB=16,gw=SC.tgw;
 for(let gy=Math.max(0,(y0/GB)|0);gy<=Math.min(SC.pg.length/gw-1,(y1/GB)|0);gy++)for(let gx=Math.max(0,(x0/GB)|0);gx<=Math.min(gw-1,(x1/GB)|0);gx++)for(const p of SC.pg[gy*gw+gx]){if(p.x<x0||p.x>x1||p.y<y0||p.y>y1)continue;skfSprDraw(skfDecoSpr(p.v,p.s),p.x,p.y,.8)}
 // river shimmer
 ctx.save();ctx.globalCompositeOperation='lighter';for(let i=0;i<40;i++){const a=hash2(i,9),b=hash2(9,i),x=x0+a*(x1-x0),y=y0+b*(y1-y0),ti=(y|0)*SC.W+(x|0);if(SC.t[ti]!==5)continue;glowDot(sx(x+Math.sin(t+i)*.4),sy(y),z*TS*.25,'#9fe8ff',.25+.2*Math.sin(t*3+i))}ctx.restore()}}
function skfTreeObjs(){const sc=SC,z=cam.z,vw=cw/z/TS,vh=ch/z/TS,cx=cam.x/TS,cy=cam.y/TS,k=`${Math.round(cx/3)},${Math.round(cy/3)},${Math.round(vw/4)}`;if(sc.camK===k&&sc.tvis)return;sc.camK=k;
 const x0=cx-vw/2-6,x1=cx+vw/2+6,y0=cy-vh/2-2,y1=cy+vh/2+12,GB=16,gw=sc.tgw,out=[];
 for(let gy=Math.max(0,(y0/GB)|0);gy<=Math.min(sc.tg.length/gw-1,(y1/GB)|0);gy++)for(let gx=Math.max(0,(x0/GB)|0);gx<=Math.min(gw-1,(x1/GB)|0);gx++)for(const o of sc.tg[gy*gw+gx])if(o.x>x0&&o.x<x1&&o.y>y0&&o.y<y1)out.push(o.ob||(o.ob={k:'skft',x:o.x,y:o.y,r:0,tr:o,draw:skfTreeDraw}));
 sc.objs=sc.objs.filter(o=>o.k!=='skft').concat(out);sc.tvis=out}
function skfTreeDraw(o){const T=o.tr,S0=skfTreeSpr(T.v,T.s);let al=null;const dx=PL.x-T.x,dy=T.y-PL.y;if(dy>0&&dy<S0.crH+S0.h+1&&Math.abs(dx)<S0.R+.4)al=.42;skfSprDraw(S0,T.x,T.y,1,al)}
// ambience: canopy shade, light shafts, fireflies, star motes
function skfAmb(t){const z=TZ();ctx.save();
 const v=ctx.createRadialGradient(cw/2,ch/2,Math.min(cw,ch)*.3,cw/2,ch/2,Math.max(cw,ch)*.75);v.addColorStop(0,'rgba(0,10,8,0)');v.addColorStop(1,'rgba(0,16,14,.55)');ctx.fillStyle=v;ctx.fillRect(0,0,cw,ch);
 ctx.globalCompositeOperation='lighter';for(let i=0;i<5;i++){const x=((hash2(i,5)*1.4-.2)*cw+Math.sin(t*.1+i)*40),w=cw*(.05+hash2(5,i)*.07),g=ctx.createLinearGradient(x,0,x-ch*.35,ch);g.addColorStop(0,'rgba(190,255,230,.10)');g.addColorStop(1,'rgba(190,255,230,0)');ctx.fillStyle=g;ctx.globalAlpha=.6+.4*Math.sin(t*.4+i*2);ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x+w,0);ctx.lineTo(x+w-ch*.35,ch);ctx.lineTo(x-ch*.35,ch);ctx.fill()}ctx.globalAlpha=1;
 const F=SC.skfF||(SC.skfF=[...Array(80)].map(()=>({x:Math.random(),y:Math.random(),p:Math.random()*9,v:.3+Math.random()*.7})));
 const vw=cw/z,vh=ch/z,X0=cam.x/TS-vw/2,Y0=cam.y/TS-vh/2;for(const f of F){const wx=X0+((f.x*vw+Math.sin(t*.3*f.v+f.p)*3)%vw+vw)%vw,wy=Y0+((f.y*vh+Math.cos(t*.25*f.v+f.p)*2)%vh+vh)%vh,a=.5+.5*Math.sin(t*2.2*f.v+f.p);glowDot(sx(wx),sy(wy),z*.32,f.p<3?'#d8ff8a':f.p<6?'#8affd8':'#ffe08a',a*.85)}
 for(let i=0;i<24;i++){const q=(t*.05*(1+hash2(i,2))+hash2(2,i))%1,x=(hash2(i,7)*cw+Math.sin(t+i)*20),y=q*ch;ctx.fillStyle='rgba(220,255,240,.5)';ctx.fillRect(x,y,1.5,1.5)}
 ctx.restore()}
{const _n=nightFx;nightFx=function(t){_n(t);if(SC&&SC.skf){const tf=ctx.getTransform();try{skfAmb(t)}catch(e){console.error(e)}finally{ctx.setTransform(tf);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'}}}}

// ═════════════ pools, secrets, glints
function skfPoolDraw(o,t,hid){const z=TZ(),X=sx(o.x),Y=sy(o.y);if(X<-z*6||X>cw+z*6||Y<-z*8||Y>ch+z*3)return;const R=hid?2.4:3.2,col=hid?'140,220,255':'130,255,210';
 ctx.save();ctx.fillStyle='#3a4440';ctx.beginPath();ctx.ellipse(X,Y,z*(R+.6),z*(R+.6)*.5,0,0,6.283);ctx.fill();ctx.fillStyle='#5a6a64';for(let k=0;k<16;k++){const a=k/16*6.283;ctx.beginPath();ctx.ellipse(X+Math.cos(a)*z*(R+.3),Y+Math.sin(a)*z*(R+.3)*.5,z*.45,z*.28,0,0,6.283);ctx.fill()}
 const g=ctx.createRadialGradient(X,Y,0,X,Y,z*R);g.addColorStop(0,`rgba(${col},.95)`);g.addColorStop(.6,`rgba(${col},.55)`);g.addColorStop(1,'rgba(20,60,80,.9)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(X,Y,z*R,z*R*.5,0,0,6.283);ctx.fill();
 ctx.globalCompositeOperation='lighter';for(let k=0;k<3;k++){const p=(t*.35+k/3)%1;ctx.strokeStyle=`rgba(${col},${(1-p)*.6})`;ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(X,Y,z*R*p,z*R*p*.5,0,0,6.283);ctx.stroke()}
 const lg=ctx.createLinearGradient(0,Y-z*9,0,Y);lg.addColorStop(0,`rgba(${col},0)`);lg.addColorStop(1,`rgba(${col},.28)`);ctx.fillStyle=lg;ctx.fillRect(X-z*R*.8,Y-z*9,z*R*1.6,z*9);
 for(let i=0;i<10;i++){const q=(t*.3+i/10)%1;glowDot(X+Math.sin(i*2.1+t)*z*R*.7,Y-q*z*7,z*.25,`rgb(${col})`,(1-q)*.9)}
 for(let k=0;k<3;k++){const a=k*2.1+t*.1,lx=X+Math.cos(a)*z*R*.5,ly=Y+Math.sin(a)*z*R*.25;ctx.fillStyle='rgba(255,200,240,.85)';for(let p=0;p<6;p++){const b=p/6*6.283;ctx.beginPath();ctx.ellipse(lx+Math.cos(b)*z*.22,ly+Math.sin(b)*z*.11,z*.2,z*.08,b,0,6.283);ctx.fill()}}
 ctx.restore();const near=hyp(PL.x-o.x,PL.y-o.y)<o.r;label(hid?SKFH[2].n:'บ่อฝึกฝนดารา',o.x,o.y-2.6,hid?'#8ae0ff':'#9fffd8',12,1);if(near&&PL.med)label(`บำเพ็ญ ×${hid?12:5}`,o.x,o.y-3.6,'#fff2b0',12,1)}
function skfMed(hid){PL.path=null;PL.dest=null;PL.med=true;toast(`${hid?SKFH[2].n:'บ่อฝึกฝนดารา'} · นั่งสมาธิในบ่อ ความเร็วบำเพ็ญ ×${hid?12:5}`,'gold')}
{const _mm=medMul;medMul=function(){const m=_mm.apply(this,arguments);try{if(SC&&SC.skf){for(const o of SC.objs)if(o.k==='skfpool'&&hyp(PL.x-o.x,PL.y-o.y)<o.r)return m*(o.lab.startsWith(SKFH[2].n)?12:5)}}catch(e){}return m}}
{const _p=pst;pst=function(){const o=_p.apply(this,arguments);try{if(S&&S.skf&&S.skf.st){o.atk*=1.06;o.def*=1.06;o.mhp*=1.06}}catch(e){}return o}}
function skfDigDraw(o,t){const z=TZ(),X=sx(o.x),Y=sy(o.y);if(X<-z||X>cw+z||Y<-z||Y>ch+z)return;ctx.save();ctx.globalCompositeOperation='lighter';const a=.35+.35*Math.max(0,Math.sin(t*2.6+o.x));glowDot(X,Y,z*.7,'#ffe8a0',a);ctx.strokeStyle=`rgba(255,240,200,${a})`;ctx.lineWidth=1;const r=z*.5*(1+.3*Math.sin(t*5+o.y));ctx.beginPath();ctx.moveTo(X-r,Y);ctx.lineTo(X+r,Y);ctx.moveTo(X,Y-r);ctx.lineTo(X,Y+r);ctx.stroke();ctx.restore()}
function skfDig(o){const s=skfS();if(s.got.includes(o.id))return;s.got.push(o.id);SC.objs=SC.objs.filter(x=>x!==o);const r0=rsOf(SKFL())[0],q=Math.random();let txt;
 if(q<.2){const c=nearWalk(SC,o.x,o.y);SC.items.push({k:'chest',x:c.x,y:c.y});txt='พบหีบสมบัติที่ฝังไว้!'}
 else if(q<.55){const g=clamp(szMB()+Math.floor(Math.random()*4),1,22),k=Math.random()<.5?'h':'o',n=ri(2,5);addMat(k,g,n);txt=`+${matName(k,g)} ×${n}`}
 else{const st=Math.round(80*V(r0)*(.8+Math.random()*.6)*RMd());S.res.s+=st;txt=`หินวิญญาณ ${nf(st)}`}
 floatTxt(o.x,o.y-.8,txt,'#ffe8a0');sparks(o.x,o.y,'#ffe8a0',20,1,3);dirty=1}
function skfHintDraw(o,t){const s=skfS();if(s.sec>>o.h.role&1)return;const z=TZ(),X=sx(o.x),Y=sy(o.y);if(X<-z*4||X>cw+z*4||Y<-z*4||Y>ch+z*4)return;ctx.save();ctx.globalCompositeOperation='lighter';for(let i=0;i<7;i++){const a=t*(.8+i*.13)+i*.9,r=z*(.8+.6*Math.sin(t*.7+i));glowDot(X+Math.cos(a)*r,Y-z*1.2+Math.sin(a*1.3)*r*.6,z*.3,'#ffd86a',.55+.35*Math.sin(t*3+i))}ctx.restore()}
// hidden-glade landmarks
function skfStele(o,t,lit){const z=TZ(),X=sx(o.x),Y=sy(o.y);ctx.save();ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(X,Y,z*1.6,z*.5,0,0,6.283);ctx.fill();const g=ctx.createLinearGradient(X-z,0,X+z,0);g.addColorStop(0,'#2a3432');g.addColorStop(.5,'#5a6a64');g.addColorStop(1,'#1e2624');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(X-z*.9,Y);ctx.lineTo(X-z*.8,Y-z*4);ctx.quadraticCurveTo(X,Y-z*4.7,X+z*.8,Y-z*4);ctx.lineTo(X+z*.9,Y);ctx.fill();ctx.fillStyle='#2e6a3a';ctx.beginPath();ctx.ellipse(X-z*.3,Y-z*4.1,z*.7,z*.25,0,0,6.283);ctx.fill();
 ctx.globalCompositeOperation='lighter';ctx.fillStyle=lit?`rgba(150,255,210,${.7+.3*Math.sin(t*2)})`:'rgba(150,255,210,.25)';ctx.font=`bold ${z*.75}px "Noto Serif TC",serif`;ctx.textAlign='center';ctx.textBaseline='middle';'古木長生'.split('').forEach((c,i)=>ctx.fillText(c,X,Y-z*(3.4-i*.8)));if(lit)glowDot(X,Y-z*2.2,z*2.4,'#7affc8',.25);ctx.restore();label(SKFH[0].n,o.x,o.y-5.2,'#9fffd8',12,1)}
function skfFruit(o,t,ripe){skfSprDraw(skfTreeSpr(5,1),o.x,o.y,.9);if(!ripe){label(SKFH[1].n,o.x,o.y-10,'#ffe08a',12,1);return}const z=TZ(),X=sx(o.x),Y=sy(o.y);ctx.save();ctx.globalCompositeOperation='lighter';for(let i=0;i<9;i++){const a=i/9*6.283,x=X+Math.cos(a)*z*2.6,y=Y-z*6.5+Math.sin(a)*z*1.4+Math.sin(t*2+i)*z*.15;glowDot(x,y,z*.75,'#ffd060',.7+.3*Math.sin(t*3+i))}ctx.restore();label(SKFH[1].n+' · สุกแล้ว',o.x,o.y-10,'#ffe08a',12,1)}
function skfGrave(o,t){const z=TZ(),X=sx(o.x),Y=sy(o.y);ctx.save();ctx.fillStyle='#3e4a44';ctx.beginPath();ctx.ellipse(X,Y+z*.2,z*2.2,z*.9,0,0,6.283);ctx.fill();ctx.fillStyle='#2a3430';ctx.beginPath();ctx.moveTo(X-z*.8,Y);ctx.lineTo(X-z*.8,Y-z*2.4);ctx.arc(X,Y-z*2.4,z*.8,3.14,0);ctx.lineTo(X+z*.8,Y);ctx.fill();ctx.strokeStyle='#8a7a6a';ctx.lineWidth=z*.18;ctx.beginPath();ctx.moveTo(X+z*1.4,Y+z*.4);ctx.lineTo(X+z*1.9,Y-z*2.2);ctx.stroke();ctx.globalCompositeOperation='lighter';glowDot(X,Y-z*1.6,z*2,'#c8b8ff',.25+.1*Math.sin(t*2));ctx.fillStyle='rgba(210,200,255,.6)';ctx.font=`bold ${z*.7}px "Noto Serif TC",serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('墓',X,Y-z*1.8);ctx.restore();label(SKFH[3].n,o.x,o.y-4,'#d8c8ff',12,1)}
function skfLair(o,t){const z=TZ(),X=sx(o.x),Y=sy(o.y);ctx.save();ctx.strokeStyle='rgba(200,255,120,.5)';ctx.lineWidth=2;for(let k=0;k<7;k++){const a=k*.9;ctx.beginPath();ctx.moveTo(X+Math.cos(a)*z*.5,Y);ctx.quadraticCurveTo(X+Math.cos(a)*z*2,Y-z*1.5,X+Math.cos(a)*z*2.6,Y-z*(.3+k%3*.4));ctx.stroke()}ctx.fillStyle='rgba(220,230,200,.7)';for(let k=0;k<5;k++)ctx.fillRect(X+(hash2(k,1)-.5)*z*3,Y-hash2(1,k)*z*.6,z*.5,z*.15);ctx.restore();label(SKFH[4].n,o.x,o.y-2.6,'#d8ff6a',12,1)}
function skfSword(o,t,lit){const z=TZ(),X=sx(o.x),Y=sy(o.y);ctx.save();const g=ctx.createRadialGradient(X-z*.4,Y-z*1,1,X,Y-z*.6,z*1.8);g.addColorStop(0,'#7a8480');g.addColorStop(1,'#2a302e');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(X,Y-z*.6,z*1.8,z*1.1,0,0,6.283);ctx.fill();
 if(lit){ctx.globalCompositeOperation='lighter';const p=ctx.createLinearGradient(0,Y-z*14,0,Y);p.addColorStop(0,'rgba(255,230,180,0)');p.addColorStop(1,'rgba(255,230,180,.35)');ctx.fillStyle=p;ctx.fillRect(X-z*.7,Y-z*14,z*1.4,z*14);ctx.globalCompositeOperation='source-over';
  ctx.fillStyle='#e8eef0';ctx.beginPath();ctx.moveTo(X-z*.14,Y-z*1.2);ctx.lineTo(X-z*.14,Y-z*3.8);ctx.lineTo(X,Y-z*4.1);ctx.lineTo(X+z*.14,Y-z*3.8);ctx.lineTo(X+z*.14,Y-z*1.2);ctx.fill();ctx.fillStyle='#c8a050';ctx.fillRect(X-z*.6,Y-z*3.95,z*1.2,z*.18);ctx.fillStyle='#3a2418';ctx.fillRect(X-z*.1,Y-z*4.9,z*.2,z*.95);ctx.globalCompositeOperation='lighter';glowDot(X,Y-z*3,z*1.6,'#ffe0b0',.4+.2*Math.sin(t*3))}
 ctx.restore();label(SKFH[5].n,o.x,o.y-5.4,'#ffd0a0',12,1)}
// discovering hidden glades; illusion paths stay closed to tap-to-walk until found
function skfFound(i){const s=skfS();if(s.sec>>i&1)return;s.sec|=1<<i;const H=SKFH[i];banner('ค้นพบสถานที่ลับ',`${H.n} · ${skfSecN()}/${SKFH.length}`,H.c,3.2,1);log(`ค้นพบสถานที่ลับในป่าดารา: ${H.n}`,'gold');sparks(PL.x,PL.y,H.c,30,1,4);save()}
{const _fp=findPath;findPath=function(sc){if(!(sc&&sc.skf&&sc.hid))return _fp.apply(this,arguments);const s=skfS(),off=[];for(const h of sc.hid)if(!(s.sec>>h.role&1))for(const j of h.pass)if(sc.walk[j]){sc.walk[j]=0;off.push(j)}try{return _fp.apply(this,arguments)}finally{for(const j of off)sc.walk[j]=1}}}
{const _sg=siteGather;siteGather=function(it){if(!(SC&&SC.skf&&it&&it.skf!=null))return _sg.apply(this,arguments);const s=skfS();SC.items=SC.items.filter(x=>x!==it);s.got.push(it.skf);
 const r=Math.random(),g=clamp(szMB()+(r<.45?0:r<.75?1:r<.92?2:3),1,22),k=it.k==='ore'?'o':'h',n=ri(2,4)*RMd();addMat(k,g,n);floatTxt(it.x,it.y-.6,`+${matName(k,g)} ×${n}`,GRD[g]?GRD[g].c:'#fff');sparks(it.x,it.y,k==='o'?'#ffd27a':'#9fffd0',8,1,2)}}

// ═════════════ tick: secrets, waking the boss, respawns, boss skills
let SKFRT=0;
function skfTick(dt){if(!SC||!SC.skf||!S||S.p.hp<=0)return;skfTreeObjs();const s=skfS();
 for(const h of SC.hid){if(s.sec>>h.role&1)continue;const ti=(PL.y|0)*SC.W+(PL.x|0);if(hyp(PL.x-h.x,PL.y-h.y)<h.r||h.pass.includes(ti))skfFound(h.role)}
 const b=SC.foes.find(e=>e.skfB&&!e.dead);if(b){const d=hyp(b.x-PL.x,b.y-PL.y);if(!b.skfIn&&d<26){b.skfIn=1;b.stun=0;b.aggro=true;b.skc=2.5;banner(SKFBT.n,'ผู้ใดบังอาจรบกวนการหลับใหลของป่า','#7affc8',3,1,1);shake(14);sparks(b.x,b.y-8,'#9fffd8',80,1,8)}
  if(b.skfIn&&!(b.stun>0)){b.skc-=dt;if(b.skc<=0&&d<34){b.skc=4.6+Math.random()*1.8;skfBossCast(b)}}}
 SKFRT-=dt;if(SKFRT<=0){SKFRT=6;const n=SC.foes.filter(e=>!e.dead&&!e.boss&&!e.king).length;if(n<56){const L1=SKFL(),L0=WD.SKY?WD.SKY.L0:L1-8;for(let k=0;k<4;k++){const p=SC.free[Math.floor(Math.random()*SC.free.length)];if(hyp(p.x-PL.x,p.y-PL.y)>30)SC.foes.push(skfMob(clamp(L1-ri(0,6),L0,wcap('SKY')),p.x,p.y))}}
  if(SC.foes.length>160)SC.foes=SC.foes.filter(e=>!e.dead)}}
{const _u=update;update=function(dt){const r=_u.apply(this,arguments);try{skfTick(dt)}catch(e){console.error(e)}return r}}
// the boss rotates four skills, each telegraphed and dodgeable
const SKFSK=['รากทะลวงปฐพี','ฝนสปอร์ดารา','แส้เถาวัลย์บรรพกาล','เรียกภูตพฤกษา'];
function skfBossCast(e){const i=(e.skI=((e.skI|0)+1)%4);const nm=SKFSK[i];e.skfCast=1.2;e.skA=i;e.skS=performance.now()/1000;skfName(nm);
 if(i===0){const a0=Math.atan2(PL.y-e.y,PL.x-e.x),L=26,lines=[-.5,-.25,0,.25,.5].map(d=>({a:a0+d}));const T=1.1;
  fxAdd({layer:'g',T:T+1.2,x:e.x,y:e.y,draw(f){const z=TZ();ctx.save();for(const l of lines){const x1=e.x+Math.cos(l.a)*L,y1=e.y+Math.sin(l.a)*L;if(f.t<T){ctx.strokeStyle=`rgba(255,90,60,${.25+.3*Math.sin(f.t*20)})`;ctx.lineWidth=z*1.6;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(sx(e.x),sy(e.y));ctx.lineTo(sx(x1),sy(y1));ctx.stroke()}
    else{const q=Math.min(1,(f.t-T)/.45);for(let k=1;k<=Math.floor(q*L/1.3);k++){const px=e.x+Math.cos(l.a)*k*1.3,py=e.y+Math.sin(l.a)*k*1.3,X=sx(px),Y=sy(py),h=z*(1.4+hash2(k,l.a*9|0)*1.2)*(1-Math.max(0,(f.t-T-.7)/.5));if(h<=0)continue;ctx.fillStyle='#3a2a20';ctx.beginPath();ctx.moveTo(X-z*.35,Y);ctx.lineTo(X+(hash2(k,3)-.5)*z*.3,Y-h);ctx.lineTo(X+z*.35,Y);ctx.fill();ctx.fillStyle='rgba(140,255,200,.7)';ctx.fillRect(X-1,Y-h*.8,2,h*.5)}}}
    if(f.t>=T&&!f.hit){f.hit=1;shake(10);for(const l of lines){const ux=Math.cos(l.a),uy=Math.sin(l.a),px=PL.x-e.x,py=PL.y-e.y,pr=px*ux+py*uy;if(pr>0&&pr<L&&Math.abs(px*uy-py*ux)<1.3){hurtMe(e,2.2);break}}}ctx.restore()}})}
 else if(i===1){const pts=[{x:PL.x,y:PL.y}];for(let k=0;k<11;k++){const a=Math.random()*6.283,r=2+Math.random()*8;pts.push({x:PL.x+Math.cos(a)*r,y:PL.y+Math.sin(a)*r})}const T=1.3;
  fxAdd({layer:'g',T:T+.6,x:PL.x,y:PL.y,draw(f){const z=TZ();ctx.save();for(const p of pts){const X=sx(p.x),Y=sy(p.y);if(f.t<T){const q=f.t/T;ctx.strokeStyle='rgba(200,120,255,.8)';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(X,Y,z*2.4,z*1.2,0,0,6.283);ctx.stroke();ctx.fillStyle='rgba(200,120,255,.22)';ctx.beginPath();ctx.ellipse(X,Y,z*2.4*q,z*1.2*q,0,0,6.283);ctx.fill();glowDot(X,Y-z*8*(1-q),z*.6,'#e0b0ff',.9)}
    else{const q=(f.t-T)/.6;ctx.globalCompositeOperation='lighter';glowDot(X,Y-z*.5,z*3*(1+q),'#c89aff',.8*(1-q));ctx.globalCompositeOperation='source-over'}}
   if(f.t>=T&&!f.hit){f.hit=1;shake(8);for(const p of pts){sparks(p.x,p.y,'#d8a8ff',6,1,3);}if(pts.some(p=>hyp(PL.x-p.x,PL.y-p.y)<2.4))hurtMe(e,2)}ctx.restore()}})}
 else if(i===2){const T=1.2,R0=4.5,R1=14;
  fxAdd({layer:'g',T:T+.7,x:e.x,y:e.y,draw(f){const z=TZ(),X=sx(e.x),Y=sy(e.y);ctx.save();if(f.t<T){ctx.fillStyle=`rgba(255,80,60,${.12+.1*Math.sin(f.t*18)})`;ctx.beginPath();ctx.ellipse(X,Y,z*R1,z*R1*.5,0,0,6.283);ctx.ellipse(X,Y,z*R0,z*R0*.5,0,0,6.283,true);ctx.fill('evenodd');ctx.strokeStyle='rgba(255,120,90,.7)';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(X,Y,z*R1,z*R1*.5,0,0,6.283);ctx.stroke()}
    else{const q=(f.t-T)/.7;ctx.globalCompositeOperation='lighter';ctx.strokeStyle=`rgba(170,255,120,${1-q})`;ctx.lineWidth=z*.7;for(let k=0;k<3;k++){ctx.beginPath();ctx.ellipse(X,Y,z*(R0+(R1-R0)*(.3+k*.3)),z*(R0+(R1-R0)*(.3+k*.3))*.5,0,q*6.283+k,q*6.283+k+3.6);ctx.stroke()}}
    if(f.t>=T&&!f.hit){f.hit=1;shake(14);const d=hyp(PL.x-e.x,PL.y-e.y);if(d>R0&&d<R1)hurtMe(e,2.6)}ctx.restore()}})}
 else{const L1=SKFL();for(let k=0;k<4;k++){const a=k*1.57+Math.random(),p=nearWalk(SC,PL.x+Math.cos(a)*5,PL.y+Math.sin(a)*5),m=mkFoe(clamp(L1-2,1,wcap(SC.w)),SC.w,p.x,p.y,{T:SKFT[4]});m.aggro=true;SC.foes.push(m);sparks(p.x,p.y,'#ffe86a',16,1,3)}}}
function skfName(n){fxAdd({layer:'s',T:1.8,draw(f,p){ctx.save();ctx.setTransform(DPR,0,0,DPR,0,0);const a=p<.15?p/.15:p>.7?(1-p)/.3:1;ctx.globalAlpha=a;ctx.font=`bold ${Math.min(46,cw/12)}px "Noto Serif TC",Anuphan,serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.shadowColor='#3aff9a';ctx.shadowBlur=18;ctx.fillStyle='#e8fff0';ctx.fillText(n,cw/2,ch*.2);ctx.restore()}})}
{const _bd=bossDown;bossDown=function(e){if(!(SC&&SC.skf&&e&&(e.skfB||e.skfK)))return _bd.apply(this,arguments);const s=skfS();
 if(e.skfK){s.kg=S.day+3;const c=nearWalk(SC,e.x,e.y+1.5);SC.items.push({k:'chest',x:c.x,y:c.y});banner('ปราบ'+SKFKT.n,'หีบสมบัติในรัง',SKFH[4].c,2.6,1);save();return}
 s.bu=S.day+3;for(let k=0;k<4;k++){const c=nearWalk(SC,e.x+(k-1.5)*1.8,e.y+2);SC.items.push({k:'chest',x:c.x,y:c.y})}const got=[];
 try{const g=clamp(Math.max(gOf(e.r)+1,gOf(S.p.r)),1,22),it=mkItem(g,pick(['wpn','arm','acc']));it.pot=Math.max(it.pot||0,4);S.inv.push(it);got.push(it.n)}catch(x){}try{const n=ri(6,10);addMat('h',szMT(),n);got.push(`${matName('h',szMT())} ×${n}`)}catch(x){}
 banner('ปราบ'+SKFBT.n,'ป่าดาราสงบลง · จะตื่นอีกครั้งในอีก 3 วัน','#7affc8',4,1);log(`ปราบ${SKFBT.n} ได้รับ ${got.join(', ')}`,'gold');pillar(e.x,e.y,'#b8ffd8',3,2);sparks(e.x,e.y-8,'#b8ffd8',120,1,12);shake(22);
 const p=nearWalk(SC,e.x+4,e.y+5);SC.objs.push({k:'exit',x:p.x,y:p.y,r:1.3,portal:1});dirty=1;save()}}
// stronger forest beasts drop herbs of high grades
{const _kf=killFoe;killFoe=function(e){const r=_kf.apply(this,arguments);try{if(SC&&SC.skf&&e&&e.T&&e.T.skf!=null&&!e.boss&&Math.random()<.22){const g=clamp(szMB()+Math.floor(Math.random()*3),1,22),k=Math.random()<.6?'h':'o';addMat(k,g,1);floatTxt(e.x,e.y-1.4,`+${matName(k,g)}`,'#9fffd0')}}catch(x){}return r}}
// camera pulls back near the boss
{const _cc=clampCam;clampCam=function(snap){const b=SC&&SC.skf&&SC.foes.find(e=>e.skfB&&!e.dead&&e.skfIn);if(!b)return _cc.apply(this,arguments);const d=hyp(b.x-PL.x,b.y-PL.y);if(d>40)return _cc.apply(this,arguments);
 const k=clamp((40-d)/12,0,1),z=baseZ()*(1-.42*k);cam.z=z;const vw=cw/z,vh=ch/z,W=SC.W*TS,H=SC.H*TS;let tx=(PL.x+(b.x-PL.x)*.45*k)*TS,ty=(PL.y+(b.y-7-PL.y)*.55*k)*TS;tx=clamp(tx,vw/2,W-vw/2);ty=clamp(ty,vh/2,H-vh/2);if(snap){cam.x=tx;cam.y=ty}else{cam.x+=(tx-cam.x)*.2;cam.y+=(ty-cam.y)*.2}}}
setTimeout(()=>{if(window.__G)Object.assign(window.__G,{skfEnter,skfTest,skfGen,SKF,SKFT,SKFBT,skfS,skfFound,skfBossCast})},0);
