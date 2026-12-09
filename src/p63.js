// ═════════════ ทะเลสาบเนบิวลา: the special zone of ทะเลเนบิวลาชมพู (SKI[1]) — a whole world map ('SNL').
// a pink nebula lake: islets, sandbars and coral reefs in starry water, a whirlpool down to the mermaid palace under the lake,
// cultivation pools, hidden places, and มังกรเนบิวลาดารา coiled around the great island in the middle.
const SNLN='ทะเลสาบเนบิวลา',SNLV=1;
const snlW=()=>!!(SC&&SC.w==='SNL'&&SC.kind==='world');
const snlS=()=>S.snl||(S.snl={sec:0,st:0,sw:0,eg:{},gr:{},kg:{},got:[],gd:-1,bu:0,fd:-1,fn:0,qd:-1,cl:{}});
const SNLK=[
 {n:'งูทะเลเนบิวลา',c:'#ff43d8',hp:1.3,at:1.6,df:1.2,sp:'wolf'},
 {n:'หมาป่าหมอกชมพู',c:'#ff60e0',hp:1.1,at:1.8,df:1,sp:'wolf'},
 {n:'โกเลมปะการัง',c:'#ff3ad8',hp:2.4,at:1.3,df:2,sp:'ape'},
 {n:'นกนางนวลดารา',c:'#ffd8f4',hp:.9,at:1.7,df:.9,sp:'bird',rng:1},
 {n:'แมงกะพรุนเนบิวลา',c:'#d8a8ff',hp:.9,at:1.5,df:.8,sp:'ape',rng:1}];
const SNLT=SNLK.map((k,i)=>({n:k.n,sp:k.sp,pal:[k.c,'#100614'],hp:k.hp,at:k.at,df:k.df,rng:k.rng?1:0,nbk:i}));
const SNLBT={n:'มังกรเนบิวลาดารา',sp:'ape',pal:['#ff43d8','#100614'],hp:10,at:1.8,df:1.7,nbk:9};
const SNLKT={n:'ราชาปูยักษ์ปะการัง',sp:'ape',pal:['#ff54d8','#100614'],hp:2.6,at:2.1,df:1.5,nbk:2};
const SNLH=[{n:'ศิลาจารึกเนบิวลา',c:'#ff54e0'},{n:'หอยมุกพันปี',c:'#ffe0f4'},{n:'บ่อน้ำดาราลับ',c:'#ffb0f0'},{n:'ซากเรือเซียนโบราณ',c:'#e8d0e0'},{n:'รังราชาปูปะการัง',c:'#ff54d8'},{n:'กระบี่ใต้ปะการัง',c:'#fff0fa'}];
const SNLSK=['ฝนดาวตกเนบิวลา','ลมหายใจเนบิวลา','คลื่นยักษ์ดารา','วังวนดาราไล่ล่า'];
function snlReg(){if(!WD.SNL||WD.SNL.src!==S)WD.SNL={src:S,n:SNLN,g:'湖',L0:Lof(31,4),L1:Lof(31,9),nC:0,nS:0,one:1,base:'m',nci:[0],nsi:[0]};FOE.SNL=SNLT;SEAFOE.SNL=[SNLT[0],SNLT[4]];OPAL.SNL=MXENC;S.unlocked.SNL=1}
{const _r=regStars;regStars=function(){_r.apply(this,arguments);if(S&&S.snlOn)snlReg()}}
{const _g=geo;geo=function(w){const G=_g(w);if(w==='SNL'&&!G.snld){G.snld=1;G.cont[0].name=SNLN;G.lm=G.lm.filter(m=>!G.isl.includes(m));G.isl=[]}return G}}
// terrain: 0/1 nebula water (fly), 3 islet meadow, 5 sand, 4 star-flower field, 6 coral reef (ride), 8 pink crystal
{const _b=baseAt;baseAt=function(w,x,y){const v=_b(w,x,y);if(w!=='SNL'||v<=2)return v;const G=geo(w),c=G.cont[0],r=hyp(x-c.x,y-c.y);
 if(r<30)return r>24&&r<27?8:3;if(r<36)return 5;if(r<40)return 1;const i=fbm(G.n2,x/58+3,y/58+5,4)+(fbm(G.n4,x/14,y/14,2)-.5)*.1;
 if(i>.66){if(fbm(G.n4,x/26+2,y/26+7,2)>.6)return 4;return i>.69?3:5}if(i>.6&&fbm(G.n4,x/18+5,y/18+1,2)>.58)return 6;
 return i>.52?1:0;
 }}
{const _sd=spawnDun;spawnDun=function(w){if(w==='SNL')return;return _sd.apply(this,arguments)}}
{const _gw=genWorld;genWorld=function(w){const r=_gw.apply(this,arguments);if(w!=='SNL')return r;const D=S.W.SNL,G=geo(w),c=G.cont[0];D.duns=[];
 let sp={x:c.x,y:c.y+c.ry*.6};for(let q=.86;q>.3;q-=.02){const x=c.x,y=c.y+c.ry*q;if(geoAt(w,x,y).e<.8&&baseAt(w,x|0,y|0)===3){sp={x:(x|0)+.5,y:(y|0)+.5};break}}D.spawn=sp;D.plat={x:sp.x,y:sp.y-6};
 let s=(S.seed^0x7e11)>>>0;const rr=()=>(s=(s*1664525+1013904223)>>>0)/4294967296;const inC=(emax)=>{for(let k=0;k<400;k++){const a=rr()*6.283,q=Math.sqrt(rr())*emax,x=c.x+Math.cos(a)*q*c.rx,y=c.y+Math.sin(a)*q*c.ry;if(geoAt(w,x,y).e<.95)return{x:Math.floor(x)+.5,y:Math.floor(y)+.5}}return{x:c.x,y:c.y}};
 const O={heart:{x:Math.floor(c.x)+.5,y:Math.floor(c.y)+.5},pools:[],hid:[],res:[],dig:[],forge:null},far=(p,L,d)=>L.every(o=>hyp(o.x-p.x,o.y-p.y)>d),dH=p=>hyp(p.x-O.heart.x,p.y-O.heart.y),dS=p=>hyp(p.x-sp.x,p.y-sp.y);
 for(let k=0;k<900&&!O.forge;k++){const p=inC(.5);if(dH(p)>80&&dH(p)<200&&dS(p)>60&&baseAt(w,p.x|0,p.y|0)<=1&&baseAt(w,(p.x|0)+4,p.y|0)<=1&&baseAt(w,(p.x|0)-4,p.y|0)<=1)O.forge=p}if(!O.forge)O.forge={x:c.x+60.5,y:c.y+.5};
 for(let k=0;k<400&&O.pools.length<4;k++){const p=inC(.85);if(far(p,O.pools,260)&&dH(p)>170&&dS(p)>120&&far(p,[O.forge],90))O.pools.push(p)}
 for(let k=0;k<5000&&O.hid.length<12;k++){const p=inC(.92);const v=baseAt(w,p.x|0,p.y|0);if(v!==3&&v!==5&&v!==4)continue;if(dH(p)<95||!far(p,O.hid,150)||!far(p,O.pools,60)||!far(p,[O.forge],30)||dS(p)<60)continue;O.hid.push({x:p.x,y:p.y,role:O.hid.length%6})}
 for(let k=0;k<260;k++){const p=inC(.95);O.res.push({id:'r'+k,k:rr()<.65?'ore':'herb',x:p.x,y:p.y})}
 for(let k=0;k<150;k++){const p=inC(.95);O.dig.push({id:'d'+k,x:p.x,y:p.y})}
 D.snlo=O;D.snlv=SNLV;const t=TERR.SNL;if(t&&t.__fin){snlClear(t);delete WSC.SNL}return r}}
function snlClear(t){const D=S.W.SNL,O=D&&D.snlo;if(!D)return;if(O){for(const p of O.pools)clearAt(t,p.x|0,p.y|0,9);for(const h of O.hid)clearAt(t,h.x|0,h.y|0,6)}clearAt(t,D.spawn.x|0,D.spawn.y|0,9)}
{const _ft=finishTerrain;finishTerrain=function(w,t){if(w==='SNL')snlClear(t);return _ft.apply(this,arguments)}}
// ── ground: starry nebula water (violet/pink swirls), lavender meadows, rose sand, coral reefs, star flowers
let SNL8=null;
function snlRecolor(d,W,H,tile,ppt){const N=W*H;if(!SNL8||SNL8.length<N)SNL8=new Uint8Array(N);const V=SNL8;for(let i=0;i<N;i++){const k=i*4;V[i]=clamp(Math.round((d[k+1]-d[k])/12),0,9)}const rim=Math.max(1,Math.round(ppt*.35));
 for(let py=0;py<H;py++)for(let px=0;px<W;px++){const i=py*W+px,k=i*4,v=V[i],T=tile(px,py),wx=T[0]*8,wy=T[1]*8,sh=(d[k]-90)*.35,n=hash2(px*7+(T[0]|0),py*13+(T[1]|0));let r,g,b;
  if(v<=1){const q=Math.sin(wx*.035+Math.sin(wy*.027)*2.4)+Math.sin(wy*.041+Math.sin(wx*.023)*2.6)+(n-.5)*.3,dp=v===0?.75:1;if(n>.996){r=255;g=240;b=255}else if(q>1.25){r=250*dp;g=150*dp;b=230*dp}else if(q>.35){r=170*dp;g=70*dp;b=170*dp}else if(q>-.6){r=96*dp;g=40*dp;b=130*dp}else{r=46*dp;g=24*dp;b=86*dp}}
  else{const lv=(px>=rim&&V[i-rim]<=1)||(px<W-rim&&V[i+rim]<=1)||(py>=rim&&V[i-rim*W]<=1)||(py<H-rim&&V[i+rim*W]<=1);
   if(v===2){r=70;g=36;b=90}else if(v===3){r=164;g=128;b=188}else if(v===4){r=150;g=116;b=176;if(n>.86){r=255;g=180;b=230}else if(n>.8){r=250;g=240;b=255}}
   else if(v===5){r=226;g=186;b=206}else if(v===6){r=120;g=40;b=110;if(n>.7){r=255;g=110;b=170}else if(n>.5){r=200;g=70;b=140}}else if(v===7){r=90;g=60;b=110}else if(v===8){r=n>.85?255:220;g=n>.85?220:120;b=n>.85?250:220}else{r=180;g=150;b=196}
   const sp=n>.985?22:n<.02?-14:0;r+=sh+sp;g+=sh+sp;b+=sh+sp;if(lv){r=r*.45+140;g=g*.45+130;b=b*.45+140}}
  d[k]=clamp(r,0,255);d[k+1]=clamp(g,0,255);d[k+2]=clamp(b,0,255);d[k+3]=255}}
let SNLPUT=null;{const P=CanvasRenderingContext2D.prototype,_p=P.putImageData;P.putImageData=function(img){if(SNLPUT){const f=SNLPUT;SNLPUT=null;try{snlRecolor(img.data,img.width,img.height,f.tile,f.ppt)}catch(e){console.error(e)}}return _p.apply(this,arguments)}}
{const _b=bakeWorld;bakeWorld=function(sc){if(sc.w==='SNL')SNLPUT={tile:(x,y)=>[x*OVS,y*OVS],ppt:.25};try{return _b.apply(this,arguments)}finally{SNLPUT=null}}}
{const DI=CanvasRenderingContext2D.prototype.drawImage;const _wc=worldChunk;worldChunk=function(sc,cx,cy){if(sc.w!=='SNL'||sc.ck.has(cy*1000+cx))return _wc.apply(this,arguments);const X0=cx*CK,Y0=cy*CK;SNLPUT={tile:(x,y)=>[X0+x/TS,Y0+y/TS],ppt:TS};const P=CanvasRenderingContext2D.prototype;
 P.drawImage=function(s){if(s&&s.tagName==='CANVAS'&&s.width<=64&&s.height<=96&&arguments.length===3)return;return DI.apply(this,arguments)};try{return _wc.apply(this,arguments)}finally{SNLPUT=null;P.drawImage=DI}}}
{const SP=new WeakSet(),post=m=>{const g=m.c.getContext('2d'),im=g.getImageData(0,0,m.c.width,m.c.height);snlRecolor(im.data,m.c.width,m.c.height,(x,y)=>[m.x+x,m.y+y],1);CanvasRenderingContext2D.prototype.putImageData.call(g,im,0,0)};
 const _m=mapDetail;mapDetail=function(sc){const m=_m.apply(this,arguments);if(sc.w==='SNL'&&m&&!SP.has(m)){SP.add(m);SNLPUT=null;post(m)}return m};
 const _n=miniLocal;miniLocal=function(sc){const m=_n.apply(this,arguments);if(sc.w==='SNL'&&m&&!SP.has(m)){SP.add(m);SNLPUT=null;post(m)}return m}}
// ── props: nebula trees with pink canopies, coral, shells, pink crystals, reeds
function snlProp(k,s){return spr('snlp'+k+'_'+s,()=>{const c=document.createElement('canvas'),R=a=>hash2(k*31+s*7+3,a*1.7+1);const WH=[[22,32],[24,32],[22,14],[14,18],[18,28]][k],W=WH[0],H=WH[1];c.width=W;c.height=H;const g=c.getContext('2d');
 const tri=(x,w,h,c1,c2)=>{const tx=x+(R(x)-.5)*2;g.fillStyle=c1;g.beginPath();g.moveTo(x-w/2,H-1);g.lineTo(tx,H-1-h);g.lineTo(x+w/2,H-1);g.closePath();g.fill();g.fillStyle=c2;g.beginPath();g.moveTo(x-w/2+1,H-1);g.lineTo(tx,H-1-h);g.lineTo(x-w/6,H-1);g.closePath();g.fill()};
 if(k===0){for(let i=0;i<5;i++){const x=3+i*4+R(i)*2,h=6+R(i+9)*10;g.strokeStyle=i%2?'#ff3ad8':'#ff54d8';g.lineWidth=2;g.beginPath();g.moveTo(x,H-1);g.quadraticCurveTo(x+(R(i+2)-.5)*8,H-h*.6,x+(R(i+4)-.5)*6,H-1-h);g.stroke();g.fillStyle='#ffe0f0';g.fillRect(x+(R(i+4)-.5)*6-1|0,H-2-h|0,2,2)}}
 if(k===1){g.fillStyle='#4a2a4a';g.fillRect(11,H-14,3,13);g.fillStyle='#3a1a3a';g.fillRect(13,H-14,1,13);const bl=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,6.283);g.fill()};bl(12,H-18,8,'#9a3a8a');bl(8,H-16,5,'#b84aa0');bl(17,H-17,5,'#b84aa0');bl(11,H-21,5,'#e03dc0');bl(15,H-20,3,'#ff54d8');g.fillStyle='#fff0fa';for(let i=0;i<6;i++)g.fillRect(5+R(i+20)*14|0,(H-24+R(i+30)*12)|0,1,1)}
 if(k===2){g.fillStyle='#e8c8d8';g.beginPath();g.ellipse(11,10,8,4,0,0,6.283);g.fill();g.strokeStyle='#b88aa8';g.lineWidth=1;for(let i=-3;i<=3;i++){g.beginPath();g.moveTo(11,13);g.lineTo(11+i*2.4,7);g.stroke()}g.fillStyle='#fff8fc';g.fillRect(8,7,3,1)}
 if(k===3){for(let i=0;i<3;i++){const x=4+i*3+R(i)*2,h=8+R(i+5)*8;tri(x,4,h,'#c828aa','#ffc8f0')}g.fillStyle='#ffffff';g.fillRect(6,H-8,1,2)}
 if(k===4){g.strokeStyle='#6a8a6a';g.lineWidth=1;for(let i=0;i<7;i++){const x=2+i*2.2;g.beginPath();g.moveTo(x,H-1);g.lineTo(x+(R(i)-.5)*3,H-10-R(i+3)*12);g.stroke()}g.fillStyle='#ff60e0';for(let i=0;i<3;i++)g.fillRect(3+R(i+9)*12|0,H-16-R(i+5)*8|0,2,3)}
 c.ax=W/2;c.ay=H-1;return c})}
const SNLTO=new Map();let SNLHT=null;
function snlProps(){SNLHT=S.W.SNL&&S.W.SNL.snlo&&S.W.SNL.snlo.heart;const sc=SC,z=cam.z,vw=cw/z/TS,vh=ch/z/TS,cx=cam.x/TS,cy=cam.y/TS,key=`${Math.round(cx/3)},${Math.round(cy/3)},${Math.round(vw/4)}`;if(sc.snlK===key)return;sc.snlK=key;
 const Sx=2.1,Sy=2,x0=cx-vw/2-4,x1=cx+vw/2+4,y0=cy-vh/2-2,y1=cy+vh/2+6,out=[];
 for(let j=Math.floor(y0/Sy);j<=y1/Sy;j++)for(let i=Math.floor(x0/Sx);i<=x1/Sx;i++){const h=hash2(i*3+5,j*7+1),x=(i+hash2(i,j)*.8)*Sx,y=(j+hash2(j,i)*.8)*Sy;if(x<2||y<2||x>WW-2||y>WH-2)continue;if(SNLHT&&hyp(x-SNLHT.x,y-SNLHT.y)<33)continue;const v=tAt(sc.t,x|0,y|0);
  let k=-1;if(v===6){if(h<.45)k=0}else if(v===3){if(h<.14)k=1;else if(h<.18)k=3}else if(v===4){if(h<.08)k=1}else if(v===5){if(h<.05)k=2;else if(h<.09)k=4}else if(v===8&&h<.35)k=3;if(k<0)continue;
  const key2=j*4000+i;let o=SNLTO.get(key2);if(!o){const c=snlProp(k,Math.floor(hash2(j*5,i*11)*4));o={k:'snlt',x,y,r:0,c,draw:o=>skfPxDraw(o.c,o.x,o.y)};SNLTO.set(key2,o);if(SNLTO.size>9000)SNLTO.delete(SNLTO.keys().next().value)}out.push(o)}
 sc.objs=sc.objs.filter(o=>o.k!=='snlt').concat(out)}
// ── live ground: star glints and lotus lights on the water, the dragon island rune ring
{const _dm=drawMedGround;drawMedGround=function(t){_dm.apply(this,arguments);if(!snlW())return;const z=cam.z,Z=TZ(),vw=cw/z/TS,vh=ch/z/TS,x0=cam.x/TS-vw/2-1,y0=cam.y/TS-vh/2-1,S2=2.6;ctx.save();ctx.globalCompositeOperation='lighter';
 for(let j=Math.floor(y0/S2);j<=(y0+vh+2)/S2;j++)for(let i=Math.floor(x0/S2);i<=(x0+vw+2)/S2;i++){const h=hash2(i*5+3,j*9+1);if(h>.4)continue;const x=(i+hash2(j,i))*S2,y=(j+hash2(i,j))*S2,v=tAt(SC.t,x|0,y|0);if(v>1)continue;const q=(t*.45+h*9)%1;
  glowDot(sx(x),sy(y),Z*(.5+q*1.1),'#ff60d8',.5*(1-q));if(q>.85)glowDot(sx(x),sy(y)-Z*(q-.85)*6,Z*.25,'#ff84d8',.9)}
 ctx.restore();
 const H=S.W.SNL&&S.W.SNL.snlo&&S.W.SNL.snlo.heart;if(H&&hyp(PL.x-H.x,PL.y-H.y)<80){const X=sx(H.x),Y=sy(H.y),R=20*Z;ctx.save();ctx.translate(X,Y);ctx.scale(1,.55);ctx.globalCompositeOperation='lighter';ctx.strokeStyle='rgba(255,77,216,.4)';for(const[r,w]of[[1,3],[.84,2],[.5,2]]){ctx.lineWidth=w;ctx.beginPath();ctx.arc(0,0,R*r,0,6.283);ctx.stroke()}
  ctx.fillStyle='rgba(255,93,216,.5)';ctx.font=`bold ${Z*1.6}px "Noto Serif TC",serif`;ctx.textAlign='center';ctx.textBaseline='middle';for(let k=0;k<16;k++){const a=k/16*6.283-t*.04;ctx.fillText('湖星雲龍潮霧蓮珠'[k%8],Math.cos(a)*R*.92,Math.sin(a)*R*.92)}ctx.restore()}}}
// ── ambience: pink haze, drifting star motes, nebula clouds over the lake
function snlAmb(t){const z=TZ();ctx.save();const v=ctx.createRadialGradient(cw/2,ch/2,Math.min(cw,ch)*.32,cw/2,ch/2,Math.max(cw,ch)*.78);v.addColorStop(0,'rgba(40,3,34,0)');v.addColorStop(1,'rgba(50,4,42,.5)');ctx.fillStyle=v;ctx.fillRect(0,0,cw,ch);ctx.restore();
 ctx.save();ctx.globalCompositeOperation='lighter';const F=SC.snlF||(SC.snlF=[...Array(80)].map(()=>({x:Math.random(),y:Math.random(),p:Math.random()*9,v:.4+Math.random()*.8})));
 const vw=cw/z,vh=ch/z,X0=cam.x/TS-vw/2,Y0=cam.y/TS-vh/2;for(const f of F){const wx=X0+((f.x*vw+Math.sin(t*.5*f.v+f.p)*2)%vw+vw)%vw,wy=Y0+((f.y*vh-t*1.1*f.v)%vh+vh)%vh,a=.5+.5*Math.sin(t*3*f.v+f.p);glowDot(sx(wx),sy(wy),z*(f.p<2?.32:.2),f.p<4?'#ff4bd8':f.p<7?'#ff6ed8':'#ff31d8',a*.85)}ctx.restore();
 const H=S.W.SNL&&S.W.SNL.snlo&&S.W.SNL.snlo.heart;if(H&&hyp(PL.x-H.x,PL.y-H.y)<160){const X=sx(H.x),Y=sy(H.y);ctx.save();for(let i=0;i<9;i++){const q=(t*.08+i/9)%1;stGlow(X+Math.sin(t*.3+i)*z*4*q,Y-z*(6+q*60),z*(5+q*14),'rgba(70,52,52,.7)',.5*(1-q))}
  ctx.globalCompositeOperation='lighter';glowDot(X,Y-z*2,z*22,'#ff3ad8',.18+.06*Math.sin(t*1.7));ctx.restore()}}
{const _n=nightFx;nightFx=function(t){_n(t);if(snlW()){const tf=ctx.getTransform();try{snlAmb(t)}catch(e){}finally{ctx.setTransform(tf);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'}}}}
// ── gate (coral arch with a nebula portal), pools, the whirlpool to the mermaid palace, hidden places
function snlGateSpr(){return spr('snlgate',()=>{const c=document.createElement('canvas');c.width=56;c.height=48;const g=c.getContext('2d');
 g.fillStyle='#1a1216';g.beginPath();g.moveTo(4,47);g.lineTo(10,12);g.quadraticCurveTo(28,-6,46,12);g.lineTo(52,47);g.lineTo(39,47);g.lineTo(38,22);g.quadraticCurveTo(28,12,18,22);g.lineTo(17,47);g.closePath();g.fill();
 g.fillStyle='#4a3440';g.beginPath();g.moveTo(7,47);g.lineTo(12,13);g.quadraticCurveTo(20,4,27,3);g.lineTo(26,7);g.quadraticCurveTo(17,9,15,17);g.lineTo(11,47);g.closePath();g.fill();
 const sp=(x,y,h)=>{g.fillStyle='#120c10';g.beginPath();g.moveTo(x-2,y);g.lineTo(x,y-h);g.lineTo(x+2,y);g.fill()};sp(10,14,8);sp(18,6,9);sp(28,2,10);sp(38,6,9);sp(46,14,8);sp(3,47,10);sp(53,47,11);
 g.strokeStyle='#ff3ad8';g.lineWidth=1;g.beginPath();g.moveTo(9,40);g.lineTo(12,33);g.lineTo(10,26);g.moveTo(46,42);g.lineTo(44,34);g.lineTo(47,27);g.moveTo(24,6);g.lineTo(30,8);g.stroke();
 g.fillStyle='#ff60d8';g.fillRect(27,9,2,2);g.fillRect(12,30,1,1);g.fillRect(45,31,1,1);c.ax=28;c.ay=47;return c})}
function snlGateDraw(o,t){const z=TZ(),X=sx(o.x),Y=sy(o.y);if(X<-z*10||X>cw+z*10||Y<-z*10||Y>ch+z*3)return;const p=.75+.25*Math.sin(t*3);ctx.save();ctx.globalCompositeOperation='lighter';glowDot(X,Y-z*2.2,z*4,'#ff3ad8',.5*p);ctx.restore();
 ctx.save();ctx.fillStyle=`rgba(255,${110+40*Math.sin(t*4)|0},225,.92)`;ctx.beginPath();ctx.ellipse(X,Y-z*1.75,z*1.3,z*1.75,0,0,6.283);ctx.fill();ctx.fillStyle='rgba(255,124,216,.85)';ctx.beginPath();ctx.ellipse(X,Y-z*1.75,z*.6*(1+.2*Math.sin(t*5)),z*1.15,0,0,6.283);ctx.fill();
 ctx.strokeStyle='rgba(255,137,216,.7)';ctx.lineWidth=1.5;for(let i=0;i<3;i++){ctx.beginPath();ctx.ellipse(X,Y-z*1.75,z*(.4+i*.32),z*(.6+i*.4),0,t*(1+i*.4),t*(1+i*.4)+3.4);ctx.stroke()}ctx.restore();skfPxDraw(snlGateSpr(),o.x,o.y)}
function snlPoolDraw(o,t,h){const z=TZ(),X=sx(o.x),Y=sy(o.y);if(X<-z*6||X>cw+z*6||Y<-z*6||Y>ch+z*6)return;const R=z*3;ctx.save();
 ctx.fillStyle='#241a1c';ctx.beginPath();ctx.ellipse(X,Y,R*1.15,R*.62,0,0,6.283);ctx.fill();ctx.fillStyle=h?'#ff72d8':'#ff3ad8';ctx.beginPath();ctx.ellipse(X,Y,R,R*.52,0,0,6.283);ctx.fill();ctx.fillStyle=h?'#ff86d8':'#ff60d8';ctx.beginPath();ctx.ellipse(X,Y,R*.62,R*.3,0,0,6.283);ctx.fill();
 ctx.globalCompositeOperation='lighter';glowDot(X,Y,R*1.4,h?'#ff7fd8':'#ff4bd8',.35+.1*Math.sin(t*2));for(let i=0;i<6;i++){const q=(t*.6+i/6)%1,a=i*1.05+o.x;glowDot(X+Math.cos(a)*R*.6,Y+Math.sin(a)*R*.3-q*z*3,z*.35*(1-q)+1,'#ff72d8',1-q)}
 ctx.strokeStyle=h?'rgba(255,132,216,.6)':'rgba(255,88,216,.5)';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(X,Y,R*1.35,R*.72,0,0,6.283);ctx.stroke();ctx.fillStyle='rgba(255,115,216,.6)';ctx.font=`bold ${z*.9}px "Noto Serif TC",serif`;ctx.textAlign='center';ctx.textBaseline='middle';
 for(let k=0;k<8;k++){const a=k/8*6.283+t*.15;ctx.fillText('湖星雲蓮珠潮丹氣'[k],X+Math.cos(a)*R*1.35,Y+Math.sin(a)*R*.72)}ctx.restore()}
function snlForgeSpr(){return null}



function snlForgeDraw(o,t){const z=TZ(),X=sx(o.x),Y=sy(o.y);if(X<-z*10||X>cw+z*10||Y<-z*8||Y>ch+z*8)return;ctx.save();ctx.translate(X,Y);ctx.scale(1,.55);for(let i=0;i<6;i++){const R=z*(5.5-i*.85);ctx.fillStyle=`rgba(${60-i*8},${20+i*4},${110-i*10},${.35+i*.1})`;ctx.beginPath();ctx.arc(0,0,R,0,6.283);ctx.fill()}
 ctx.globalCompositeOperation='lighter';for(let a=0;a<4;a++){ctx.strokeStyle=`rgba(255,${150+a*20},225,.55)`;ctx.lineWidth=z*.25;ctx.beginPath();for(let k=0;k<40;k++){const q=k/40,r=z*5.4*(1-q),an=a*1.57+q*7-t*2.2;const px=Math.cos(an)*r,py=Math.sin(an)*r;k?ctx.lineTo(px,py):ctx.moveTo(px,py)}ctx.stroke()}glowDot(0,0,z*2.4,'#ffb0f0',.6+.2*Math.sin(t*3));ctx.restore();
 ctx.save();ctx.globalCompositeOperation='lighter';for(let i=0;i<5;i++){const q=(t*.5+i/5)%1;glowDot(X+Math.sin(i*2.3+t)*z*2,Y-q*z*4,z*.3*(1-q)+1,'#ffe0fa',1-q)}ctx.restore()}

function snlHint(x,y,t){const z=TZ(),X=sx(x),Y=sy(y)-z*(1.5+.4*Math.sin(t*2+x));ctx.save();ctx.globalCompositeOperation='lighter';glowDot(X,Y,z*.9,'#ff60d8',.7+.3*Math.sin(t*5));for(let i=0;i<3;i++){const a=t*2+i*2.1;glowDot(X+Math.cos(a)*z*1.2,Y+Math.sin(a)*z*.5,z*.3,'#ff7bd8',.8)}ctx.restore()}
function snlMark(o,t,draw){const z=TZ(),X=sx(o.x),Y=sy(o.y);if(X<-z*6||X>cw+z*6||Y<-z*8||Y>ch+z*3)return;ctx.save();ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(X,Y,z*1.6,z*.5,0,0,6.283);ctx.fill();draw(X,Y,z);ctx.restore()}
function snlStele(o,t,lit){snlMark(o,t,(X,Y,z)=>{ctx.fillStyle='#1a1218';ctx.beginPath();ctx.moveTo(X-z*.9,Y);ctx.lineTo(X-z*.7,Y-z*4);ctx.lineTo(X,Y-z*4.6);ctx.lineTo(X+z*.7,Y-z*4);ctx.lineTo(X+z*.9,Y);ctx.fill();ctx.fillStyle='#4a3644';ctx.fillRect(X-z*.7,Y-z*4,z*.25,z*3.9);
 ctx.font=`bold ${z*1.3}px "Noto Serif TC",serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=lit?`rgba(255,${150+60*Math.sin(t*3)|0},225,1)`:'#5a4048';ctx.fillText('湖',X,Y-z*2.4);if(lit){ctx.globalCompositeOperation='lighter';glowDot(X,Y-z*2.4,z*2,'#ff4bd8',.5)}})}
function snlEgg(o,t,rp){snlMark(o,t,(X,Y,z)=>{ctx.fillStyle='#2a2024';for(let i=0;i<7;i++){const a=i/7*6.283;ctx.beginPath();ctx.ellipse(X+Math.cos(a)*z*1.1,Y+Math.sin(a)*z*.35-z*.2,z*.5,z*.35,0,0,6.283);ctx.fill()}
 const g=ctx.createRadialGradient(X-z*.25,Y-z*1.5,z*.1,X,Y-z*1.1,z*1.2);g.addColorStop(0,rp?'#ff88d8':'#8a3a75');g.addColorStop(.5,rp?'#ff69d8':'#5a234c');g.addColorStop(1,rp?'#e02cbe':'#2a1a14');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(X,Y-z*1.1,z*.85,z*1.15,0,0,6.283);ctx.fill();
 if(rp){ctx.globalCompositeOperation='lighter';glowDot(X,Y-z*1.2,z*2.6,'#ff60d8',.4+.15*Math.sin(t*3));for(let i=0;i<4;i++){const q=(t*.7+i/4)%1;glowDot(X+Math.sin(i*2+t)*z*.6,Y-z*(2+q*2.5),z*.3,'#ff72d8',1-q)}}})}
function snlRemains(o,t){snlMark(o,t,(X,Y,z)=>{ctx.fillStyle='#3a3036';ctx.fillRect(X-z*1.6,Y-z*.7,z*3.2,z*.7);ctx.fillStyle='#5a5058';ctx.fillRect(X-z*1.6,Y-z*.7,z*3.2,z*.15);ctx.fillStyle='#d86eb8';ctx.beginPath();ctx.arc(X-z*.6,Y-z*1.1,z*.42,0,6.283);ctx.fill();ctx.fillStyle='#1a1214';ctx.fillRect(X-z*.78,Y-z*1.2,z*.12,z*.12);ctx.fillRect(X-z*.5,Y-z*1.2,z*.12,z*.12);
 ctx.save();ctx.translate(X+z*.7,Y-z*.9);ctx.rotate(-.5);ctx.fillStyle='#5a1f4c';ctx.fillRect(-z*.08,-z*1.2,z*.16,z*1.6);ctx.fillStyle='#6a6070';ctx.fillRect(-z*.4,-z*1.45,z*.8,z*.4);ctx.restore();ctx.globalCompositeOperation='lighter';glowDot(X,Y-z*.8,z*1.6,'#d8a8ff',.18+.08*Math.sin(t*2))})}
function snlLair(o,t){snlMark(o,t,(X,Y,z)=>{ctx.fillStyle='#24181a';ctx.beginPath();ctx.ellipse(X,Y-z*.6,z*2.6,z*1.6,0,Math.PI,0);ctx.fill();ctx.fillStyle='#0c0606';ctx.beginPath();ctx.ellipse(X,Y-z*.1,z*1.2,z*1,0,Math.PI,0);ctx.fill();
 const b=Math.sin(t*1.3)>.92?.1:1;ctx.globalCompositeOperation='lighter';glowDot(X-z*.4,Y-z*.6,z*.35*b,'#ff72d8',.9);glowDot(X+z*.4,Y-z*.6,z*.35*b,'#ff72d8',.9)})}
function snlAnvil(o,t,full){snlMark(o,t,(X,Y,z)=>{ctx.fillStyle='#2e262c';ctx.fillRect(X-z*.5,Y-z*.9,z*1,z*.9);ctx.fillStyle='#4a4048';ctx.beginPath();ctx.moveTo(X-z*1.6,Y-z*1.6);ctx.lineTo(X+z*1.3,Y-z*1.6);ctx.lineTo(X+z*1.8,Y-z*1.3);ctx.lineTo(X-z*1.2,Y-z*.9);ctx.closePath();ctx.fill();ctx.fillStyle='#9a90a0';ctx.fillRect(X-z*1.6,Y-z*1.6,z*2.9,z*.12);
 if(full){ctx.save();ctx.translate(X+z*.1,Y-z*1.7);ctx.rotate(.2);ctx.fillStyle='#ff84d8';ctx.fillRect(-z*.1,-z*3,z*.2,z*3);ctx.fillStyle='#ff60d8';ctx.fillRect(-z*.45,-z*.3,z*.9,z*.18);ctx.restore();ctx.globalCompositeOperation='lighter';glowDot(X,Y-z*3,z*2.4,'#ff84d8',.4+.15*Math.sin(t*4))}})}
function snlObjs(sc){const D=S.W.SNL,O=D.snlo,s=snlS();if(!O)return;if(s.gd!==S.day){s.gd=S.day;s.got=[]}
 sc.objs=sc.objs.filter(o=>!['dun','site','plat','snlg','snlpool','snlh','snldig','snlfg'].includes(o.k));
 sc.objs.push({k:'snlg',x:D.plat.x,y:D.plat.y,r:3,lab:'ซุ้มปะการัง · กลับสู่ทะเลดารา',use:snlLeave,draw:snlGateDraw});
 sc.objs.push({k:'snlfg',x:O.forge.x,y:O.forge.y,r:4,lab:'วังวนน้ำ · ดำลงสู่วังเงือก',use:openSnlForge,draw:snlForgeDraw});
 O.pools.forEach(p=>sc.objs.push({k:'snlpool',x:p.x,y:p.y,r:3.6,lab:'บ่อน้ำเนบิวลา · นั่งสมาธิ',use:()=>snlMed(0),draw:(o,t)=>snlPoolDraw(o,t,0)}));
 O.hid.forEach((h,i)=>sc.objs.push(snlHid(h,i)));
 for(const d of O.dig)if(!s.got.includes(d.id))sc.objs.push({k:'snldig',x:d.x,y:d.y,r:1.3,id:d.id,lab:'งมประกายใต้ทราย',use:o=>{const g=snlS().got;if(!g.includes(o.id))g.push(o.id);SC.objs=SC.objs.filter(x=>x!==o);const r=Math.random();if(r<.5){const q=clamp(szMB()+Math.floor(Math.random()*3),1,22),n=ri(1,3);addMat('o',q,n);floatTxt(o.x,o.y-.6,`+${matName('o',q)} ×${n}`,'#ff60d8')}else if(r<.8){const n=Math.round(itVal(10,S.p.r)*.6);S.res.s+=n;floatTxt(o.x,o.y-.6,`+${nf(n)} หินวิญญาณ`,'#ff7bd8')}else{const c=nearWalk(SC,o.x,o.y);SC.items.push({k:'chest',x:c.x,y:c.y});floatTxt(o.x,o.y-.6,'หีบสมบัติใต้ทราย!','#ff72d8')}sparks(o.x,o.y,'#ff54d8',14,1,3);save()},draw:snlDigDraw});
 sc.items=sc.items.filter(it=>it.snlw==null);const L=WD.SNL.L1;for(const r of O.res)if(!s.got.includes(r.id))sc.items.push({k:r.k,x:r.x,y:r.y,L,site:1,snlw:r.id})}
function snlDigDraw(o,t){const z=TZ(),X=sx(o.x),Y=sy(o.y);if(X<-z||X>cw+z||Y<-z||Y>ch+z)return;ctx.save();ctx.globalCompositeOperation='lighter';const a=.35+.35*Math.max(0,Math.sin(t*2.6+o.x));glowDot(X,Y,z*.7,'#ff54d8',a);ctx.strokeStyle=`rgba(255,110,216,${a})`;ctx.lineWidth=1;const r=z*.5*(1+.3*Math.sin(t*5+o.y));ctx.beginPath();ctx.moveTo(X-r,Y);ctx.lineTo(X+r,Y);ctx.moveTo(X,Y-r);ctx.lineTo(X,Y+r);ctx.stroke();ctx.restore()}
{const _r=refreshWorldObjsOf;refreshWorldObjsOf=function(sc){const r=_r.apply(this,arguments);try{if(sc&&sc.kind==='world'&&sc.w==='SNL')snlObjs(sc);
 if(sc&&sc.kind==='world'&&sc.w==='SKY'&&S.W.SKY){const D=S.W.SKY;if(!D.snlp){const c=SKI[1],p=nearWalk(sc,c.x-60,c.y+40);D.snlp={x:p.x,y:p.y}}sc.objs=sc.objs.filter(o=>o.k!=='snlgo');sc.objs.push({k:'snlgo',x:D.snlp.x,y:D.snlp.y,r:3,lab:'ทางเข้า'+SNLN,use:openSnlGate,draw:snlGateDraw})}}catch(e){console.error(e)}return r}}
function snlHid(h,i){const s=snlS(),H=SNLH[h.role],x=h.x,y=h.y,seen=()=>(s.sec>>i&1)||hyp(PL.x-x,PL.y-y)<14;
 const o={k:'snlh',x,y,i,r:0,draw:(o,t)=>{if(!seen()){if(hyp(PL.x-x,PL.y-y)<60)snlHint(x,y,t);return}o.r=o.r0;D0(o,t)}};let D0=()=>{};
 if(h.role===0){o.r0=2.2;Object.defineProperty(o,'lab',{get:()=>s.st>>i&1?`${H.n} · ซึมซับแล้ว`:`ซึมซับ${H.n}`});o.use=()=>{if(s.st>>i&1){toast('อักษรเพลิงหลอมเข้าสู่ตัวท่านแล้ว','gold');return}s.st|=1<<i;PS=pst();banner(H.n,'ไฟแห่งดาวแคระแดงหลอมกาย · โจมตี ป้องกัน โลหิต +3% ถาวร',H.c,3,1);sparks(x,y-1,H.c,50,1,5);save()};D0=(o,t)=>snlStele(o,t,!(s.st>>i&1))}
 if(h.role===1){o.r0=2.6;Object.defineProperty(o,'lab',{get:()=>S.day<(s.eg[i]|0)?`${H.n} · จะฟักพลังอีกครั้งวันที่ ${s.eg[i]}`:`ดูดซับ${H.n}`});o.use=()=>{if(S.day<(s.eg[i]|0)){toast(`ไข่ยังสะสมไฟไม่พอ อีกครั้งวันที่ ${s.eg[i]}`,'war');return}s.eg[i]=S.day+3;const q=qiRate()*900;gainQi(q);banner(H.n,`ไฟหงส์ไหลเข้าสู่ร่าง · ปราณ +${nf(q)}`,H.c,3,1);sparks(x,y-2,H.c,60,1,5);save()};D0=(o,t)=>snlEgg(o,t,S.day>=(s.eg[i]|0))}
 if(h.role===2){o.k='snlpool';o.hp=1;o.r0=3.6;o.lab=`${H.n} · นั่งสมาธิ`;o.use=()=>snlMed(1);D0=(o,t)=>snlPoolDraw(o,t,1)}
 if(h.role===3){o.r0=2;o.lab=`คารวะ${H.n}`;o.use=()=>{if(S.day<(s.gr[i]|0)){modal(headH('骸',H.n,'ค้อนที่ไม่เคยวาง',H.c)+'<p>“เตาของข้ายังไม่ดับ ผู้มาทีหลังจงหลอมต่อ” ... มรดกถูกรับไปแล้ว รอจนกว่าเถ้าถ่านจะสะสมใหม่</p>');return}s.gr[i]=S.day+5;for(let k=0;k<3;k++){const c=nearWalk(SC,x+(k-1)*1.8,y+1.5);SC.items.push({k:'chest',x:c.x,y:c.y})}const q=clamp(szMB()+1+Math.floor(Math.random()*3),1,22),n=ri(3,6);addMat('o',q,n);banner(H.n,`มรดกช่างหลอม · ${matName('o',q)} ×${n}`,H.c,3,1);save()};D0=(o,t)=>snlRemains(o,t)}
 if(h.role===4){o.r0=0;D0=(o,t)=>snlLair(o,t)}
 if(h.role===5){o.r0=2;Object.defineProperty(o,'lab',{get:()=>s.sw>>i&1?'ปะการังว่างเปล่า':`ดึง${H.n}`});o.use=()=>{if(s.sw>>i&1){toast('ศาสตราถูกดึงออกไปแล้ว','gold');return}s.sw|=1<<i;const g=clamp(gOf(S.p.r)+1,1,15),it=mkItem(g,'wpn');it.pot=Math.max(it.pot||0,5);S.inv.push(it);banner(H.n,`ได้รับ ${it.n} [${(GRD[g]||{}).n||''}]`,H.c,3.5,1);shake(10);sparks(x,y-1.5,'#ff84d8',70,1,6);save()};D0=(o,t)=>snlAnvil(o,t,!(s.sw>>i&1))}
 if(!o.use)o.use=()=>{};if(!('lab' in o))o.lab=H.n;return o}
function snlMed(hid){PL.path=null;PL.dest=null;PL.med=true;toast(`${hid?SNLH[2].n:'บ่อน้ำเนบิวลา'} · นั่งสมาธิในไอดารา ความเร็วบำเพ็ญ ×${hid?14:6}`,'gold')}
{const _p=pst;pst=function(){const o=_p.apply(this,arguments);try{const st=S&&S.snl&&S.snl.st;if(st){let n=0;for(let i=0;i<12;i++)if(st>>i&1)n++;const k=1+.03*n;o.atk*=k;o.def*=k;o.mhp*=k}}catch(e){}return o}}
{const _mm=medMul;medMul=function(){const m=_mm.apply(this,arguments);try{if(snlW())for(const o of SC.objs)if(o.k==='snlpool'&&hyp(PL.x-o.x,PL.y-o.y)<3.6&&(!o.hp||o.r))return m*(o.hp?14:6)}catch(e){}return m}}
{const _sg=siteGather;siteGather=function(it){if(!(snlW()&&it&&it.snlw!=null))return _sg.apply(this,arguments);const s=snlS();SC.items=SC.items.filter(x=>x!==it);s.got.push(it.snlw);
 const r=Math.random(),g=clamp(szMB()+(r<.45?0:r<.75?1:r<.92?2:3),1,22),k=it.k==='ore'?'o':'h',n=ri(2,4)*RMd();addMat(k,g,n);floatTxt(it.x,it.y-.6,`+${matName(k,g)} ×${n}`,GRD[g]?GRD[g].c:'#fff');sparks(it.x,it.y,k==='o'?'#ff60d8':'#ff7bd8',8,1,2)}}
{const _oc=openChest;openChest=function(it){if(!snlW())return _oc.apply(this,arguments);const r0=SC.ref;SC.ref={L:WD.SNL.L1,kind:'rift',w:'SNL'};try{return _oc.apply(this,arguments)}finally{SC.ref=r0}}}
{const _kf=killFoe;killFoe=function(e){const r=_kf.apply(this,arguments);try{if(snlW()&&e&&e.T&&e.T.nbk!=null&&!e.boss&&Math.random()<.2){const g=clamp(szMB()+Math.floor(Math.random()*3),1,22),k=Math.random()<.65?'o':'h';addMat(k,g,1);floatTxt(e.x,e.y-1.4,`+${matName(k,g)}`,'#ff60d8')}}catch(x){}return r}}
// ── the whirlpool down to the mermaid palace (an interior scene under the lake)
function openSnlForge(){snlPalEnter()}



function openSnlGate(){modal(headH('湖',SNLN,'แดนพิเศษแห่งทะเลเนบิวลาชมพู','#ff54e0')+`<p>ซุ้มปะการังเปล่งแสงชมพู ข้างในคือ<b style="color:#ffb0f0">ทะเลสาบเนบิวลา</b>ทั้งผืน ผืนน้ำเต็มไปด้วยดวงดาว มีเกาะเล็กเกาะน้อยและแนวปะการัง ใต้ทะเลสาบมี<b style="color:#a8e0ff">วังเงือก</b>ซ่อนอยู่ ลงไปได้ทาง<b style="color:#ffd0f4">วังวนน้ำ</b></p><p>เกาะใหญ่กลางทะเลสาบคือรังของ<b style="color:#ff43d8">${SNLBT.n}</b></p><p style="opacity:.8">ว่ากันว่าบนเกาะเล็ก ๆ มีสถานที่ลับซ่อนอยู่ มองหาประกายดาวลอยวน</p><button class="go" data-a="snlgo">เข้าสู่ทะเลสาบ</button>`)}
{const _ax=actX;actX=function(k,v,x){if(k==='snlgo'){snlEnter();return true}if(k==='mxd'&&v==='snl'&&!window.MX_MAIN){snlTest();return true}



 return _ax.apply(this,arguments)}}
// ── monsters drawn live; u = a tenth of the body, origin at the feet, facing right
function snlCrack(pts,w){ctx.save();ctx.globalCompositeOperation='lighter';ctx.strokeStyle='#ff4bd8';ctx.lineWidth=w;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)ctx.lineTo(pts[i],pts[i+1]);ctx.stroke();ctx.restore()}
const SNLD=[
 // 0 nebula sea serpent
 (u,t,ph,mv)=>{const w=Math.sin(t*(mv?10:2)+ph),b=-u*2.4;ctx.fillStyle='#3a0c31';for(const[lx,s]of[[-u*4,1],[-u*1.5,-1],[u*2.5,-1],[u*4.5,1]]){ctx.save();ctx.translate(lx,b+u*1);ctx.rotate(w*s*.5);ctx.fillRect(-u*.5,0,u*1,u*1.8);ctx.restore()}
  ctx.fillStyle='#b81c9c';ctx.beginPath();ctx.moveTo(-u*5,b);ctx.quadraticCurveTo(-u*10,b+w*u*2,-u*13,b-u*1+w*u*3);ctx.quadraticCurveTo(-u*9,b+u*1.6,-u*4,b+u*1.4);ctx.fill();
  ctx.beginPath();ctx.ellipse(0,b,u*6,u*2.1,0,0,6.283);ctx.fill();ctx.fillStyle='#d82cb7';ctx.beginPath();ctx.ellipse(u*6.5,b-u*.6,u*2.4,u*1.5,-.15,0,6.283);ctx.fill();ctx.fillStyle='#5a0f4c';ctx.beginPath();ctx.ellipse(0,b+u*1,u*5,u*.8,0,0,6.283);ctx.fill();
  ctx.save();ctx.globalCompositeOperation='lighter';for(let i=0;i<7;i++){const x=u*(4-i*1.6),y=b-u*1.8+Math.sin(i+t*4)*u*.2;glowDot(x,y,u*(.9-i*.06),'#ff72d8',.8)}glowDot(u*7.4,b-u*1.1,u*.6,'#ff84d8',1);ctx.restore()},
 // 1 pink mist wolf
 (u,t,ph,mv)=>{const run=mv?Math.sin(t*12+ph):Math.sin(t*2+ph)*.2,b=-u*5;ctx.strokeStyle='#2a2226';ctx.lineWidth=u*1.2;ctx.lineCap='round';for(const[lx,s]of[[-u*4,1],[-u*2.5,-1],[u*3,-1],[u*4.5,1]]){ctx.beginPath();ctx.moveTo(lx,b+u*1);ctx.lineTo(lx+run*s*u*1.6,-u*.2);ctx.stroke()}
  ctx.fillStyle='#3a3034';ctx.beginPath();ctx.ellipse(0,b,u*6,u*2.6,0,0,6.283);ctx.fill();ctx.beginPath();ctx.moveTo(-u*5,b-u);ctx.quadraticCurveTo(-u*9,b-u*3-run*u,-u*10,b-u*1);ctx.quadraticCurveTo(-u*8,b,-u*5,b+u);ctx.fill();
  ctx.fillStyle='#4a3e42';ctx.beginPath();ctx.moveTo(u*4,b-u*2);ctx.lineTo(u*9,b-u*1.4);ctx.lineTo(u*9.5,b);ctx.lineTo(u*5,b+u*1.2);ctx.closePath();ctx.fill();ctx.beginPath();ctx.moveTo(u*5,b-u*2);ctx.lineTo(u*5.6,b-u*4);ctx.lineTo(u*6.6,b-u*2);ctx.fill();
  snlCrack([-u*3,b-u*.6,-u*1,b+u*.4,u*1,b-u*.8,u*3,b+u*.2],Math.max(1,u*.35));ctx.save();ctx.globalCompositeOperation='lighter';for(let i=0;i<6;i++){const q=(t*1.4+i/6)%1;glowDot(u*(3-i*1.4),b-u*(2.4+q*3),u*(1-q)*.9+1,'#ff43d8',.8*(1-q))}glowDot(u*7.6,b-u*1,u*.55,'#ff7bd8',1);ctx.restore()},
 // 2 coral golem
 (u,t,ph,mv)=>{const s=Math.sin(t*(mv?6:1.5)+ph)*u*.5,b=0;ctx.fillStyle='#2a2024';ctx.fillRect(-u*3.6,b-u*4+Math.abs(s),u*2.6,u*4);ctx.fillRect(u*1,b-u*4+Math.abs(-s),u*2.6,u*4);
  ctx.fillStyle='#3e3236';ctx.beginPath();ctx.moveTo(-u*5,b-u*4);ctx.lineTo(-u*5.5,b-u*11);ctx.lineTo(-u*2,b-u*13);ctx.lineTo(u*3,b-u*12.5);ctx.lineTo(u*5.5,b-u*10);ctx.lineTo(u*5,b-u*4);ctx.closePath();ctx.fill();
  ctx.fillStyle='#2e2428';ctx.fillRect(-u*8,b-u*11.5+s,u*3,u*7);ctx.fillRect(u*5,b-u*11.5-s,u*3,u*7);ctx.fillStyle='#4a3c40';ctx.fillRect(-u*8.4,b-u*5+s,u*3.8,u*2.6);ctx.fillRect(u*4.6,b-u*5-s,u*3.8,u*2.6);
  ctx.fillStyle='#463a3e';ctx.fillRect(-u*1.8,b-u*16,u*4,u*3.4);snlCrack([-u*4,b-u*10,-u*1.5,b-u*8,u*.5,b-u*9.6,u*3.5,b-u*6.5],Math.max(1,u*.5));snlCrack([-u*7,b-u*9+s,-u*6,b-u*6+s],Math.max(1,u*.4));
  ctx.save();ctx.globalCompositeOperation='lighter';glowDot(0,b-u*8.5,u*2.6,'#ff43d8',.7+.2*Math.sin(t*3+ph));glowDot(-u*.5,b-u*14.6,u*.5,'#ff7bd8',1);glowDot(u*1.2,b-u*14.6,u*.5,'#ff7bd8',1);ctx.restore()},
 // 3 star gull
 (u,t,ph)=>{const b=-u*9-Math.sin(t*2.4+ph)*u*1.5,f=Math.sin(t*9+ph);ctx.save();ctx.globalCompositeOperation='lighter';for(let i=0;i<8;i++){const q=i/8;glowDot(-u*(4+q*9),b+Math.sin(t*5+i)*u*.8,u*(1.8-q*1.4),q<.4?'#ff72d8':'#ff31d8',.75*(1-q))}
  ctx.fillStyle='rgba(255,77,216,.85)';for(const s of[1,-1]){ctx.beginPath();ctx.moveTo(-u*1,b);ctx.quadraticCurveTo(-u*2,b-u*7*f*s,-u*7,b-u*6*f*s-u*1);ctx.quadraticCurveTo(-u*3,b-u*2*f*s,u*1,b);ctx.fill()}
  ctx.fillStyle='#ff72d8';ctx.beginPath();ctx.ellipse(0,b,u*3.6,u*1.6,0,0,6.283);ctx.fill();ctx.beginPath();ctx.ellipse(u*3.6,b-u*.8,u*1.4,u*1.1,0,0,6.283);ctx.fill();ctx.fillStyle='#ff87d8';ctx.beginPath();ctx.moveTo(u*4.8,b-u*.9);ctx.lineTo(u*6.4,b-u*.5);ctx.lineTo(u*4.8,b-u*.2);ctx.fill();glowDot(0,b,u*5,'#ff4bd8',.45);ctx.restore()},
 // 4 nebula jellyfish
 (u,t,ph)=>{const b=-u*8-Math.sin(t*1.6+ph)*u*1.2,pu=1+.12*Math.sin(t*3+ph);ctx.save();ctx.globalCompositeOperation='lighter';ctx.strokeStyle='rgba(255,150,230,.55)';ctx.lineWidth=Math.max(1,u*.35);for(let i=0;i<7;i++){const x0=(i-3)*u*.9;ctx.beginPath();ctx.moveTo(x0,b);for(let k=1;k<=8;k++)ctx.lineTo(x0+Math.sin(t*3+i+k*.7)*u*.8,b+k*u*.9);ctx.stroke()}
  stGlow(0,b-u*1,u*5.5,'rgba(220,130,255,1)',.35);ctx.globalCompositeOperation='source-over';ctx.fillStyle='rgba(200,110,230,.75)';ctx.beginPath();ctx.ellipse(0,b,u*4.2*pu,u*3.4/pu,0,Math.PI,0);ctx.fill();ctx.fillStyle='rgba(255,200,250,.7)';ctx.beginPath();ctx.ellipse(0,b-u*.8,u*2.6*pu,u*2/pu,0,Math.PI,0);ctx.fill();ctx.globalCompositeOperation='lighter';glowDot(0,b-u*1.4,u*1.4,'#fff0ff',.8);ctx.restore()}];
function snlFoeDraw(e,t){const T=e.T,k=T.nbk,z=TZ(),X=sx(e.x),Y=sy(e.y)+.35*z,sc=e.king?2.6:e.lord?1.6:e.chief?1.4:1;if(X<-z*10||X>cw+z*10||Y<-z*4||Y>ch+z*14)return;const u=z*.19*sc,ph=(e.id||e.x*7)%6.283;
 if(k<3){ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(X,Y,u*6,u*1.5,0,0,6.283);ctx.fill()}const lx=e.lunge>0?(PL.x-e.x)*.15*z:0,ly=e.lunge>0?(PL.y-e.y)*.15*z:0;
 ctx.save();ctx.translate(X+lx,Y+ly);if(e.fl)ctx.scale(-1,1);SNLD[k](u,t,ph,!!e.moving);ctx.restore();
 if(e.king){ctx.save();ctx.globalCompositeOperation='lighter';stGlow(X,Y-u*5,u*16,'rgba(255,104,216,1)',.25+.1*Math.sin(t*4));ctx.fillStyle='#ff7bd8';ctx.font=`bold ${u*3}px "Noto Serif TC",serif`;ctx.textAlign='center';ctx.fillText('王',X,Y-u*10);ctx.restore()}
 if(e.flash>0){ctx.save();ctx.globalCompositeOperation='lighter';stGlow(X,Y-u*5,u*9,'rgba(255,255,255,1)',e.flash*4);ctx.restore()}if(e.frozen>0){ctx.save();ctx.globalCompositeOperation='lighter';stGlow(X,Y-u*5,u*9,'rgba(160,224,255,1)',.6);ctx.restore()}}
// ── the boss: a nebula dragon, its long body arching out of the lake, head rearing when it casts, rage below 40%





function snlBossDraw(e,t){const z=TZ(),X=sx(e.x),Y=sy(e.y)+.35*z;if(X<-z*30||X>cw+z*30||Y<-z*6||Y>ch+z*34)return;const u=z*.75,rage=!!e.snlRage,now=performance.now()/1000;let lift=0,lunge=0;
 if(e.skS){const q=now-e.skS;if(q<1.6){const k=q<.8?q/.8:Math.max(0,1-(q-.8)/.8);lift=k;lunge=e.skA===1?k:e.skA===2?-k*.4:0}}
 ctx.save();ctx.translate(X,Y);ctx.scale(1,.4);ctx.globalCompositeOperation='lighter';for(let i=0;i<3;i++){const q=(t*.4+i/3)%1;ctx.strokeStyle=`rgba(255,170,240,${.5*(1-q)})`;ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,0,u*(6+q*10),0,6.283);ctx.stroke()}ctx.restore();
 if(e.skS&&now-e.skS<1.3){const q=(now-e.skS)/1.3;ctx.save();ctx.translate(X,Y);ctx.scale(1,.42);ctx.globalCompositeOperation='lighter';ctx.fillStyle=`rgba(255,200,250,${.6*(1-q*.5)})`;ctx.font=`bold ${u*1.8}px "Noto Serif TC",serif`;ctx.textAlign='center';ctx.textBaseline='middle';for(let k=0;k<8;k++){const a=k/8*6.283+t;ctx.fillText('龍星雲潮湖霧蓮天'[k],Math.cos(a)*u*11,Math.sin(a)*u*11)}ctx.restore()}
 if(rage){ctx.save();ctx.globalCompositeOperation='lighter';for(let i=0;i<12;i++){const q=(t*1+i/12)%1,a=i*.53;glowDot(X+Math.cos(a)*u*9*(1-q*.3),Y-u*(2+q*18),u*(2-q*1.4),i%2?'#ff3ad8':'#b070ff',.5*(1-q))}ctx.restore()}
 ctx.save();ctx.translate(X,Y);if(e.fl)ctx.scale(-1,1);const N=40,P=[];for(let i=0;i<=N;i++){const q=i/N,x=-u*17+q*u*25+Math.sin(q*6-t*1.4)*u*.8+lunge*u*5*q*q*q,hump=q<.72?Math.max(0,Math.sin(q*Math.PI*3.4-t*1.3))*u*4.2:0,nk=q>.62?Math.pow((q-.62)/.38,1.6)*u*(11+lift*6):0,y=-(u*.6+hump+nk),r=u*(.9+1.5*Math.sin(Math.PI*Math.min(.9,.08+q*.85)));P.push([x,y,r])}
 for(let i=0;i<=N;i++){const[x,y,r]=P[i],sub=y>-u*1.6;ctx.globalAlpha=sub?.45:1;ctx.fillStyle=i%2?'#2a1248':'#321652';ctx.beginPath();ctx.arc(x,y,r,0,6.283);ctx.fill();ctx.fillStyle='#ffb8e8';ctx.beginPath();ctx.ellipse(x,y+r*.45,r*.8,r*.42,0,0,6.283);ctx.fill();ctx.fillStyle='#5a2a8a';ctx.beginPath();ctx.arc(x-r*.15,y-r*.3,r*.6,0,6.283);ctx.fill()
  if(i%3===1&&i<N-2){ctx.fillStyle='#ff3ad8';ctx.beginPath();ctx.moveTo(x-r*.5,y-r*.8);ctx.lineTo(x-r*.1,y-r*2.1);ctx.lineTo(x+r*.4,y-r*.8);ctx.fill()}}ctx.globalAlpha=1;
 for(const qi of[.5,.72]){const i=Math.round(qi*N),[x,y,r]=P[i];ctx.strokeStyle='#2a1248';ctx.lineWidth=r*.5;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x,y+r*.6);ctx.lineTo(x+r*.8,y+r*1.9+Math.sin(t*3+qi*9)*r*.3);ctx.stroke();ctx.strokeStyle='#ffd0f0';ctx.lineWidth=r*.15;for(let c=-1;c<=1;c++){ctx.beginPath();ctx.moveTo(x+r*.8,y+r*1.9);ctx.lineTo(x+r*(1+c*.3),y+r*2.4);ctx.stroke()}}
 const[hx,hy]=P[N],hr=u*1.9,[px,py]=P[N-3],ha=Math.atan2(hy-py,hx-px)*.5+(lift?-.25:0);ctx.save();ctx.translate(hx,hy);ctx.rotate(ha);const jaw=lift*.35+.05;
 ctx.fillStyle='#ff3ad8';for(let i=0;i<7;i++){const a=-2.6+i*.32,L=hr*(2.2+Math.sin(t*4+i)*.3);ctx.beginPath();ctx.moveTo(-hr*.4,-hr*.2);ctx.quadraticCurveTo(Math.cos(a)*L*.6-hr*.4,Math.sin(a)*L*.6-hr*.5,Math.cos(a)*L-hr*.6,Math.sin(a)*L-hr*.2);ctx.lineTo(-hr*.2,hr*.1);ctx.fill()}
 ctx.fillStyle='#321652';ctx.beginPath();ctx.moveTo(-hr*1.1,-hr*.9);ctx.quadraticCurveTo(hr*.8,-hr*1.4,hr*2.6,-hr*.5);ctx.lineTo(hr*2.7,0);ctx.lineTo(-hr*.6,hr*.2);ctx.closePath();ctx.fill();ctx.save();ctx.rotate(jaw);ctx.fillStyle='#2a1248';ctx.beginPath();ctx.moveTo(-hr*.6,0);ctx.lineTo(hr*2.4,hr*.1);ctx.lineTo(hr*2.2,hr*.55);ctx.lineTo(-hr*.6,hr*.8);ctx.closePath();ctx.fill();ctx.fillStyle='#ffe8f8';for(let k=0;k<5;k++)ctx.fillRect(hr*(.4+k*.42),-hr*.02,hr*.12,hr*.2);ctx.restore();
 ctx.fillStyle='#ffe8f8';for(let k=0;k<5;k++)ctx.fillRect(hr*(.4+k*.42),-hr*.12,hr*.12,hr*.16);ctx.fillStyle='#e8d8ff';for(const s of[0,1]){ctx.beginPath();ctx.moveTo(-hr*.4+s*hr*.3,-hr*1);ctx.quadraticCurveTo(-hr*1.6,-hr*2.6,-hr*2.8+s*hr*.4,-hr*2.4-s*hr*.5);ctx.quadraticCurveTo(-hr*1.4,-hr*2,-hr*.0+s*hr*.3,-hr*.9);ctx.fill()}
 ctx.strokeStyle='rgba(255,200,250,.85)';ctx.lineWidth=Math.max(1,hr*.08);for(const s of[-1,1]){ctx.beginPath();ctx.moveTo(hr*2.2,-hr*.2);for(let k=1;k<=10;k++)ctx.lineTo(hr*(2.2-k*.35),-hr*.1+s*hr*.15+Math.sin(t*4+k*.6+s)*hr*.35+k*hr*.12);ctx.stroke()}
 ctx.globalCompositeOperation='lighter';glowDot(hr*1.1,-hr*.55,hr*.45,rage?'#ffffff':'#ff9af0',1);glowDot(hr*1.1,-hr*.55,hr*1.4,'#ff3ad8',.5);if(lift>.2){glowDot(hr*2.8,hr*.2,hr*(1.2+lift*1.5),'#ffc8f8',.7*lift);glowDot(hr*2.8,hr*.2,hr*.6,'#ffffff',lift)}ctx.restore();
 ctx.save();ctx.globalCompositeOperation='lighter';for(let i=2;i<N;i+=2){const[x,y,r]=P[i];glowDot(x+Math.sin(t*2+i)*r*.5,y-r*.2,r*.25,i%4?'#ffe0fa':'#c8a0ff',.6+.4*Math.sin(t*5+i))}glowDot(P[Math.round(N*.55)][0],P[Math.round(N*.55)][1],u*(rage?6:4),rage?'#ff3ad8':'#b070ff',.25);ctx.restore();ctx.restore()}




{const _df=drawFoe;drawFoe=function(e,t){if(!e.T||e.T.nbk==null)return _df(e,t);const tf=ctx.getTransform();try{if(e.T.nbk===9)snlBossDraw(e,t);else snlFoeDraw(e,t)}catch(err){console.error(err)}finally{ctx.setTransform(tf);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';ctx.shadowBlur=0}}}
function snlName(n,rage){fxAdd({layer:'s',T:1.8,draw(f,p){ctx.save();ctx.setTransform(DPR,0,0,DPR,0,0);const a=p<.15?p/.15:p>.7?(1-p)/.3:1;ctx.globalAlpha=a;ctx.font=`bold ${Math.min(46,cw/12)}px "Noto Serif TC",Anuphan,serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.shadowColor=rage?'#ff17d8':'#ff4be0';ctx.shadowBlur=20;ctx.fillStyle='#fff0fa';ctx.fillText(n,cw/2,ch*.2);ctx.restore()}})}
function snlBoom(x,y,R){fxAdd({layer:'a',T:.7,draw(f,p){const z=TZ(),X=sx(x),Y=sy(y);ctx.save();ctx.globalCompositeOperation='lighter';glowDot(X,Y-z*.5,z*R*(1+p),'#ff4bd8',.9*(1-p));glowDot(X,Y-z*.5,z*R*.5*(1+p),'#ff84d8',1-p);ctx.restore()}});sparks(x,y,'#ff60d8',10,1,4)}
function snlBossCast(e){const i=(e.skI=((e.skI|0)+1)%4),rage=!!e.snlRage;e.skA=i;e.skS=performance.now()/1000;snlName(SNLSK[i],rage);const D=rage?1.25:1;
 if(i===0){const n=rage?15:9,pts=[{x:PL.x,y:PL.y}];for(let k=1;k<n;k++){const a=Math.random()*6.283,r=1.5+Math.random()*10;pts.push({x:PL.x+Math.cos(a)*r,y:PL.y+Math.sin(a)*r})}
  pts.forEach((p,k)=>{const T=1.15+k*.07;fxAdd({layer:'g',T:T+.5,draw(f){const z=TZ(),X=sx(p.x),Y=sy(p.y);ctx.save();if(f.t<T){const q=f.t/T;ctx.strokeStyle='rgba(255,60,216,.85)';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(X,Y,z*2.3,z*1.15,0,0,6.283);ctx.stroke();ctx.fillStyle='rgba(255,49,216,.22)';ctx.beginPath();ctx.ellipse(X,Y,z*2.3*q,z*1.15*q,0,0,6.283);ctx.fill();
    if(q>.55){const h=(1-q)/.45;ctx.globalCompositeOperation='lighter';const mx=X+z*10*h,my=Y-z*26*h;ctx.strokeStyle='rgba(255,99,216,.9)';ctx.lineWidth=z*.6;ctx.beginPath();ctx.moveTo(mx,my);ctx.lineTo(mx+z*3,my-z*7);ctx.stroke();glowDot(mx,my,z*1.4,'#ff72d8',1)}}
    if(f.t>=T&&!f.hit){f.hit=1;shake(5);snlBoom(p.x,p.y,2.6);if(hyp(PL.x-p.x,PL.y-p.y)<2.3)hurtMe(e,2*D)}ctx.restore()}})})}
 else if(i===1){const a0=Math.atan2(PL.y-e.y,PL.x-e.x),W=rage?.62:.45,L=24,T=1.1;
  fxAdd({layer:'g',T:T+.9,draw(f){const z=TZ(),X=sx(e.x),Y=sy(e.y);ctx.save();if(f.t<T){ctx.fillStyle=`rgba(255,44,216,${.16+.1*Math.sin(f.t*18)})`;ctx.beginPath();ctx.moveTo(X,Y);ctx.arc(X,Y,z*L,a0-W,a0+W);ctx.closePath();ctx.fill();ctx.strokeStyle='rgba(255,77,216,.8)';ctx.lineWidth=2;ctx.stroke()}
   else{const q=Math.min(1,(f.t-T)/.6);ctx.globalCompositeOperation='lighter';for(let k=0;k<26;k++){const a=a0-W+2*W*(k/25),r=z*L*q*(.85+.15*Math.sin(k*3+f.t*20));glowDot(X+Math.cos(a)*r,Y+Math.sin(a)*r,z*(1.6+Math.sin(k)*.4),k%3?'#ff43d8':'#ff7bd8',.9*(1-Math.max(0,(f.t-T-.5)/.4)))}}
   if(f.t>=T+.2&&!f.hit){f.hit=1;shake(12);const dx=PL.x-e.x,dy=PL.y-e.y,d=hyp(dx,dy);let da=Math.atan2(dy,dx)-a0;da=Math.atan2(Math.sin(da),Math.cos(da));if(d<L&&Math.abs(da)<W)hurtMe(e,2.5*D)}ctx.restore()}})}
 else if(i===2){const rings=rage?[[4.5,13],[13,22]]:[[4.5,15]];rings.forEach(([R0,R1],k)=>{const T=1.3+k*.7;
  fxAdd({layer:'g',T:T+.7,draw(f){const z=TZ(),X=sx(e.x),Y=sy(e.y);ctx.save();if(f.t<T){ctx.fillStyle=`rgba(255,38,216,${.13+.1*Math.sin(f.t*18)})`;ctx.beginPath();ctx.ellipse(X,Y,z*R1,z*R1*.5,0,0,6.283);ctx.ellipse(X,Y,z*R0,z*R0*.5,0,0,6.283,true);ctx.fill('evenodd');ctx.strokeStyle='rgba(255,77,216,.75)';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(X,Y,z*R1,z*R1*.5,0,0,6.283);ctx.stroke()}
    else{const q=(f.t-T)/.7;ctx.globalCompositeOperation='lighter';for(let j=0;j<22;j++){const a=j/22*6.283,r=R0+(R1-R0)*hash2(j,k+1);const px=e.x+Math.cos(a)*r,py=e.y+Math.sin(a)*r*.5*2;glowDot(sx(px),sy(py)-z*q*6,z*(2.2-q*1.5),j%2?'#ff3ad8':'#ff72d8',1-q)}}
    if(f.t>=T&&!f.hit){f.hit=1;shake(16);const d=hyp(PL.x-e.x,PL.y-e.y);if(d>R0&&d<R1)hurtMe(e,2.6*D)}ctx.restore()}})})}
 else{const n=rage?9:6;for(let k=0;k<n;k++){const T=.7,dl=k*.38;fxAdd({layer:'g',T:T+.6,delay:dl,p:null,draw(f){if(!f.p)f.p={x:PL.x,y:PL.y};const z=TZ(),X=sx(f.p.x),Y=sy(f.p.y);ctx.save();if(f.t<T){ctx.fillStyle=`rgba(255,49,216,${.25+.15*Math.sin(f.t*30)})`;ctx.beginPath();ctx.ellipse(X,Y,z*1.9,z*.95,0,0,6.283);ctx.fill()}
   else{const q=(f.t-T)/.6;ctx.globalCompositeOperation='lighter';const g=ctx.createLinearGradient(0,Y-z*14,0,Y);g.addColorStop(0,'rgba(255,49,216,0)');g.addColorStop(.5,`rgba(255,77,216,${.85*(1-q)})`);g.addColorStop(1,`rgba(255,132,216,${1-q})`);ctx.fillStyle=g;ctx.fillRect(X-z*1.3*(1-q*.5),Y-z*14,z*2.6*(1-q*.5),z*14)}
   if(f.t>=T&&!f.hit){f.hit=1;shake(4);sparks(f.p.x,f.p.y,'#ff60d8',10,1,3);if(hyp(PL.x-f.p.x,PL.y-f.p.y)<1.8)hurtMe(e,1.8*D)}ctx.restore()}})}}}
// ── tick: props, hidden places, the king, the dragon of the great island
let SNLBT0=0;
function snlTick(dt){if(!snlW()||!S||S.p.hp<=0)return;snlProps();const D=S.W.SNL,O=D.snlo,s=snlS();if(!O)return;
 
 O.hid.forEach((h,i)=>{const d=hyp(PL.x-h.x,PL.y-h.y);if(d<8&&!(s.sec>>i&1)){s.sec|=1<<i;const H=SNLH[h.role];let n=0;for(let k=0;k<O.hid.length;k++)if(s.sec>>k&1)n++;banner('ค้นพบสถานที่ลับ',`${H.n} · ${n}/${O.hid.length}`,H.c,3.2,1);log(`ค้นพบสถานที่ลับในทะเลสาบเนบิวลา: ${H.n}`,'gold');sparks(PL.x,PL.y,H.c,30,1,4);save()}
  if(h.role===4&&d<30&&S.day>=(s.kg[i]|0)&&!SC.foes.some(e=>e.snlK===i+1&&!e.dead)){const e=mkFoe(clamp(WD.SNL.L1+1,1,wcap('SNL')),'SNL',h.x,h.y+1,{king:1,T:SNLKT,name:SNLKT.n});e.snlK=i+1;SC.foes.push(e)}});
 const H=O.heart,dh=hyp(PL.x-H.x,PL.y-H.y);let b=SC.foes.find(e=>e.snlB&&!e.dead);
 if(!b&&dh<90&&S.day>=(s.bu|0)){b=mkFoe(clamp(WD.SNL.L1+2,1,wcap('SNL')),'SNL',H.x,H.y,{boss:1,T:SNLBT,name:SNLBT.n});b.snlB=1;b.stun=1e9;b.snlIn=0;b.hx=H.x;b.hy=H.y;if(b.spd)b.spd*=.5;SC.foes.push(b)}
 if(b){if(dh>150&&!b.snlIn)SC.foes=SC.foes.filter(e=>e!==b);const d=hyp(b.x-PL.x,b.y-PL.y);if(!b.snlIn&&d<24){b.snlIn=1;b.stun=0;b.aggro=true;b.skc=2.4;banner(SNLBT.n,'ผู้ใดกล้ารบกวนทะเลสาบของข้า','#ff54e0',3,1,1);shake(16);sparks(b.x,b.y-10,'#ff60d8',90,1,8)}
  if(b.snlIn&&!b.snlRage&&b.hp<b.mhp*.4){b.snlRage=1;if(b.spd)b.spd*=1.35;b.skc=Math.min(b.skc,1);banner(SNLBT.n+'คลั่ง!','เนบิวลาทั้งทะเลสาบลุกโชน · สกิลรุนแรงขึ้น','#ff1fd8',3,1,1);shake(22);snlBoom(b.x,b.y-6,9)}
  if(b.snlIn&&!(b.stun>0)){b.skc-=dt;if(b.skc<=0&&d<36){b.skc=b.snlRage?3+Math.random()*1.2:4.6+Math.random()*1.6;snlBossCast(b)}}}}
{const _u=update;update=function(dt){const r=_u.apply(this,arguments);try{snlTick(dt)}catch(e){console.error(e)}return r}}
{const _bd=bossDown;bossDown=function(e){if(!(snlW()&&e&&(e.snlB||e.snlK)))return _bd.apply(this,arguments);const s=snlS();
 if(e.snlK){s.kg[e.snlK-1]=S.day+3;const c=nearWalk(SC,e.x,e.y+1.5);SC.items.push({k:'chest',x:c.x,y:c.y});banner('ปราบ'+SNLKT.n,'หีบสมบัติในรังปะการัง',SNLH[4].c,2.6,1);save();return}
 s.bu=S.day+3;for(let k=0;k<4;k++){const c=nearWalk(SC,e.x+(k-1.5)*1.8,e.y+2);SC.items.push({k:'chest',x:c.x,y:c.y})}const got=[];
 try{const g=clamp(Math.max(gOf(e.r)+1,gOf(S.p.r)),1,22),it=mkItem(g,pick(['wpn','arm','acc']));it.pot=Math.max(it.pot||0,4);S.inv.push(it);got.push(it.n)}catch(x){}try{const n=ri(6,10);addMat('o',szMT(),n);got.push(`${matName('o',szMT())} ×${n}`)}catch(x){}
 banner('ปราบ'+SNLBT.n,'ทะเลสาบสงบลง · มังกรจะกลับมาอีกครั้งในอีก 3 วัน','#ff60d8',4,1);log(`ปราบ${SNLBT.n} ได้รับ ${got.join(', ')}`,'gold');pillar(e.x,e.y,'#ff69d8',3,2);sparks(e.x,e.y-8,'#ff69d8',120,1,12);shake(22);dirty=1;save()}}
{const _cc=clampCam;clampCam=function(snap){const b=snlW()&&SC.foes.find(e=>e.snlB&&!e.dead&&e.snlIn);if(!b)return _cc.apply(this,arguments);const d=hyp(b.x-PL.x,b.y-PL.y);if(d>42)return _cc.apply(this,arguments);
 const k=clamp((42-d)/12,0,1),z=baseZ()*(1-.45*k);cam.z=z;let tx=(PL.x+(b.x-PL.x)*.45*k)*TS,ty=(PL.y+(b.y-8-PL.y)*.6*k)*TS;if(snap){cam.x=tx;cam.y=ty}else{cam.x+=(tx-cam.x)*.2;cam.y+=(ty-cam.y)*.2}}}
// ── enter from the coral gate on ทะเลเนบิวลาชมพู; leave from the gate inside or the corner button
function snlEnter(){if(!S||!SC)return;closeModal&&closeModal();S.snlOn=1;snlReg();if(SC.kind==='world'&&SC.w!=='SNL')S.snlBack={w:SC.w,x:PL.x,y:PL.y+2};
 const go=()=>{const D=S.W.SNL;goWorld('SNL',{x:D.spawn.x,y:D.spawn.y},SNLN);setTimeout(()=>{banner(SNLN,'แดนพิเศษแห่งทะเลเนบิวลาชมพู · ผืนน้ำดาราและเกาะนับร้อย','#ff60d8',3.5,1);toast('เกาะใหญ่กลางทะเลสาบคือรังของมังกรเนบิวลาดารา · วังวนน้ำพาลงสู่วังเงือก','gold')},1600)};
 if(!S.W.SNL||S.W.SNL.snlv!==SNLV)loading(SNLN,'ผืนน้ำเนบิวลาก่อตัว...',()=>{delete S.W.SNL;delete WSC.SNL;delete TERR.SNL;for(const k in GEO)if(k.startsWith('SNL:'))delete GEO[k];SNLTO.clear();genWorld('SNL');go()});else go()}
function snlLeave(){const b=S.snlBack;if(b&&WD[b.w]&&S.W[b.w])goWorld(b.w,{x:b.x,y:b.y});else if(S.W.SKY){const p=S.W.SKY.snlp||S.W.SKY.spawn;goWorld('SKY',{x:p.x,y:p.y+2})}else{const D=S.W.m;goWorld('m',{x:D.spawn.x,y:D.spawn.y})}}
function snlTest(){S.skyOn=1;skyReg();if(!S.W.SKY||S.W.SKY.skv!==SKV){delete S.W.SKY;delete WSC.SKY;delete TERR.SKY;for(const k in GEO)if(k.startsWith('SKY:'))delete GEO[k];genWorld('SKY')}const D=S.W.SKY;if(!D.snlp)D.snlp={x:SKI[1].x-59.5,y:SKI[1].y+40.5};
 if(SC.w!=='SNL')S.snlBack=SC.w==='SKY'&&SC.kind==='world'?{w:'SKY',x:PL.x,y:PL.y}:{w:'SKY',x:D.snlp.x,y:D.snlp.y+2};if(SC.w!=='SKY'&&SC.w!=='SNL'&&SC.kind==='world')S.skyBack={w:SC.w,x:PL.x,y:PL.y};snlEnter()}
{const _i=iwxBtn;iwxBtn=function(){_i.apply(this,arguments);const b=document.getElementById('iwx');if(!b)return;
 if(!b._snlh){b._snlh=1;b.addEventListener('click',e=>{if(b._m==='snl'){e.stopImmediatePropagation();closeModal();snlLeave()}},true)}
 if(snlW()){if(b._m!=='snl'){b._m='snl';b.style.display='block';b.textContent='⟲ ออกจาก'+SNLN}}else if(b._m==='snl'){b._m=null;b.style.display='none'}}}
{const _mp=mxPanel;mxPanel=function(){_mp.apply(this,arguments);try{const el=document.getElementById('mxdemo');if(el&&!el.querySelector('[data-a="mxd:snl"]')){const b=document.createElement('button');b.dataset.a='mxd:snl';b.textContent='湖 เข้าทะเลสาบเนบิวลา (ทดสอบ)';b.style.cssText='font:600 13px Anuphan,sans-serif;padding:7px 10px;border-radius:8px;border:1px solid #ff54e0;background:rgba(60,16,56,.88);color:#ff84e0;text-align:left;cursor:pointer';el.appendChild(b)}}catch(e){}}}
setTimeout(()=>{if(window.__G)Object.assign(window.__G,{snlEnter,snlLeave,snlTest,snlBossCast,snlS,snlPalEnter,snlPalLeave})},0);
// ── วังเงือกใต้ทะเลสาบ: an interior under the whirlpool — the mermaid queen's daily blessing, the pearl pool (best in the lake), giant clams with treasure
let SNLRET=null;
function snlPalScene(){const W=40,H=28,sc=mkScene('hall',W,H),t=sc.t;sc.w='SNL';sc.snlPal=1;sc.ref={w:'SNL',name:'วังเงือก',kind:'hall'};
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const dx=(x-19.5)/18.5,dy=(y-14)/12.5;t[y*W+x]=dx*dx+dy*dy>1||y<3?3:11}for(let x=19;x<=20;x++)for(let y=H-3;y<H;y++)t[y*W+x]=y===H-1?8:11;
 for(let i=0;i<W*H;i++)sc.walk[i]=IWALK[t[i]];sc.pal={3:[30,22,62],11:[70,96,140],8:[120,210,230]};sc.name='วังเงือกใต้ทะเลสาบ';bakeInterior(sc);
 const c=sc.cv.getContext('2d'),T=TS;c.save();c.fillStyle='rgba(255,140,210,.28)';c.fillRect(18*T,9*T,4*T,17*T);c.strokeStyle='rgba(255,220,250,.5)';c.lineWidth=2;c.strokeRect(18.2*T,9.2*T,3.6*T,16.6*T);
 c.strokeStyle='rgba(200,240,255,.35)';for(const r of[3.4,4.2]){c.beginPath();c.arc(20*T,16*T,r*T,0,6.283);c.stroke()}c.fillStyle='rgba(255,255,255,.18)';for(let k=0;k<160;k++){const x=hash2(k,3)*W,y=3+hash2(k,7)*(H-4);c.fillRect(x*T,y*T,2,2)}c.restore();
 sc.objs.push({k:'snlpx',x:20,y:H-1.4,r:1.8,lab:'ว่ายขึ้นสู่ทะเลสาบ',use:snlPalLeave});
 sc.objs.push({k:'snlq',x:20,y:6.2,r:3,lab:'ราชินีเงือก · รับพรประจำวัน',use:snlQueen,draw:snlQueenDraw});
 sc.objs.push({k:'snlpp',x:20,y:16,r:3.4,lab:'บ่อไข่มุกเนบิวลา · นั่งสมาธิ ×16',use:()=>{PL.path=null;PL.dest=null;PL.med=true;toast('บ่อไข่มุกเนบิวลา · ความเร็วบำเพ็ญ ×16','gold')},draw:snlPearlDraw});
 [[7,9],[33,9],[7,20],[33,20]].forEach(([x,y],i)=>sc.objs.push({k:'snlcl',x,y,i,r:2.2,get lab(){return (snlS().cl[i]|0)>S.day?'หอยยักษ์ · ปิดอยู่':'หอยยักษ์ · เปิดหาสมบัติ'},use:snlClam,draw:snlClamDraw}));
 for(const[x,y,s]of[[13,9,1],[27,9,-1],[13,22,1],[27,22,-1]])sc.objs.push({k:'snlmg',x,y,r:0,draw:o=>snlMermaid(o.x,o.y,s,0)});
 for(const[x,y]of[[4,13],[36,13],[10,4.5],[30,4.5],[4,22],[36,22]])sc.objs.push({k:'snlcor',x,y,r:0,draw:o=>{const z=TZ(),X=sx(o.x),Y=sy(o.y),tt=performance.now()/1000;ctx.save();ctx.lineCap='round';for(let i=0;i<6;i++){const a=-1.57+(i-2.5)*.28;ctx.strokeStyle=i%2?'#ff6aa8':'#ff9ad0';ctx.lineWidth=z*.3;ctx.beginPath();ctx.moveTo(X,Y);ctx.quadraticCurveTo(X+Math.cos(a)*z*1.4+Math.sin(tt+i)*z*.2,Y+Math.sin(a)*z*1.6,X+Math.cos(a)*z*2.4+Math.sin(tt*1.3+i)*z*.3,Y+Math.sin(a)*z*3);ctx.stroke()}ctx.restore()}});
 return sc}
function snlMermaid(x,y,s,queen){const z=TZ(),X=sx(x),Y=sy(y),tt=performance.now()/1000,w=Math.sin(tt*2+x)*.25,k=queen?1.25:1;ctx.save();ctx.translate(X,Y-z*(.4+.15*Math.sin(tt*1.5+x)));ctx.scale(s*k,k);
 ctx.fillStyle=queen?'#c84aa8':'#3aa8a8';ctx.beginPath();ctx.moveTo(-z*.45,-z*1.4);ctx.quadraticCurveTo(-z*.6,-z*.2,z*.1+w*z,z*.3);ctx.quadraticCurveTo(z*.5,-z*.4,z*.45,-z*1.4);ctx.fill();ctx.fillStyle=queen?'#ff9ad8':'#7ae0d0';ctx.beginPath();ctx.moveTo(w*z,z*.25);ctx.lineTo(w*z-z*.7,z*.75);ctx.lineTo(w*z+z*.1,z*.45);ctx.lineTo(w*z+z*.8,z*.8);ctx.closePath();ctx.fill();
 ctx.fillStyle='#f0d0c0';ctx.fillRect(-z*.32,-z*2.2,z*.64,z*.85);ctx.beginPath();ctx.arc(0,-z*2.55,z*.38,0,6.283);ctx.fill();ctx.fillStyle=queen?'#ffc8f0':'#2a5a8a';ctx.beginPath();ctx.moveTo(-z*.42,-z*2.6);ctx.quadraticCurveTo(-z*.7,-z*1.6,-z*.5,-z*1.1);ctx.lineTo(-z*.25,-z*2.1);ctx.lineTo(z*.25,-z*2.1);ctx.lineTo(z*.5,-z*1.1);ctx.quadraticCurveTo(z*.7,-z*1.6,z*.42,-z*2.6);ctx.arc(0,-z*2.6,z*.42,0,Math.PI,true);ctx.fill();
 ctx.fillStyle=queen?'#ffe070':'#ffb0e0';ctx.fillRect(-z*.3,-z*1.85,z*.6,z*.18);if(queen){ctx.fillStyle='#ffe070';for(let i=-2;i<=2;i++){ctx.beginPath();ctx.moveTo(i*z*.14-z*.07,-z*2.9);ctx.lineTo(i*z*.14,-z*(3.15+(i?0:.12)));ctx.lineTo(i*z*.14+z*.07,-z*2.9);ctx.fill()}}
 else{ctx.strokeStyle='#d8e0f0';ctx.lineWidth=z*.08;ctx.beginPath();ctx.moveTo(z*.5,-z*.4);ctx.lineTo(z*.5,-z*3.2);ctx.stroke();ctx.fillStyle='#ffe0f8';ctx.beginPath();ctx.moveTo(z*.4,-z*3.1);ctx.lineTo(z*.5,-z*3.6);ctx.lineTo(z*.6,-z*3.1);ctx.fill()}ctx.restore()}
function snlQueenDraw(o,t){const z=TZ(),X=sx(o.x),Y=sy(o.y);ctx.save();ctx.fillStyle='#4a2a6a';ctx.beginPath();ctx.ellipse(X,Y,z*3,z*.9,0,0,6.283);ctx.fill();ctx.fillStyle='#e8c8e8';ctx.beginPath();ctx.moveTo(X-z*3,Y-z*.2);for(let i=0;i<=8;i++){const a=Math.PI+i/8*Math.PI;ctx.lineTo(X+Math.cos(a)*z*3,Y-z*.2+Math.sin(a)*z*3.6)}ctx.closePath();ctx.fill();ctx.strokeStyle='#b890c0';ctx.lineWidth=1.5;for(let i=1;i<8;i++){const a=Math.PI+i/8*Math.PI;ctx.beginPath();ctx.moveTo(X,Y-z*.2);ctx.lineTo(X+Math.cos(a)*z*3,Y-z*.2+Math.sin(a)*z*3.6);ctx.stroke()}
 ctx.globalCompositeOperation='lighter';glowDot(X,Y-z*2,z*3.4,'#ff9af0',.25+.08*Math.sin(t*2));ctx.restore();snlMermaid(o.x,o.y-.3,1,1);label('ราชินีเงือก',o.x,o.y-4.6,'#ffd8f4',12,1)}
function snlPearlDraw(o,t){const z=TZ(),X=sx(o.x),Y=sy(o.y),R=z*3;ctx.save();ctx.fillStyle='#2a1a4a';ctx.beginPath();ctx.ellipse(X,Y,R*1.2,R*.65,0,0,6.283);ctx.fill();ctx.fillStyle='#5a8ac8';ctx.beginPath();ctx.ellipse(X,Y,R,R*.52,0,0,6.283);ctx.fill();
 ctx.globalCompositeOperation='lighter';const g=ctx.createRadialGradient(X-z*.3,Y-z*1.6,z*.1,X,Y-z*1.2,z*1.2);g.addColorStop(0,'#ffffff');g.addColorStop(.6,'#ffd8f4');g.addColorStop(1,'rgba(200,140,220,.2)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(X,Y-z*1.3-z*.2*Math.sin(t*1.5),z*1.1,0,6.283);ctx.fill();glowDot(X,Y-z*1.3,R*1.3,'#ffc8f8',.3+.1*Math.sin(t*2));
 for(let i=0;i<8;i++){const q=(t*.5+i/8)%1,a=i*.8;glowDot(X+Math.cos(a)*R*.7,Y+Math.sin(a)*R*.35-q*z*3,z*.25*(1-q)+1,'#e0f4ff',1-q)}ctx.restore()}
function snlClamDraw(o,t){const z=TZ(),X=sx(o.x),Y=sy(o.y),open=(snlS().cl[o.i]|0)<=S.day,a=open?.45+.08*Math.sin(t*2+o.i):.05;ctx.save();ctx.fillStyle='#6a4a8a';ctx.beginPath();ctx.ellipse(X,Y-z*.3,z*1.6,z*.7,0,0,Math.PI);ctx.fill();ctx.save();ctx.translate(X,Y-z*.3);ctx.rotate(-a);ctx.fillStyle='#a888c8';ctx.beginPath();ctx.ellipse(0,0,z*1.6,z*1.1,0,Math.PI,0);ctx.fill();ctx.strokeStyle='#7a5a9a';ctx.lineWidth=1;for(let i=1;i<6;i++){const b=Math.PI+i/6*Math.PI;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(Math.cos(b)*z*1.6,Math.sin(b)*z*1.1);ctx.stroke()}ctx.restore();
 if(open){ctx.globalCompositeOperation='lighter';glowDot(X,Y-z*.5,z*1.2,'#fff0fa',.7)}ctx.restore()}
function snlQueen(){const s=snlS();if(s.qd===S.day){modal(headH('后','ราชินีเงือก','ผู้ปกครองวังใต้ทะเลสาบเนบิวลา','#ff9ae0')+`<p>“พรของทะเลสาบมอบให้ได้วันละครั้ง ผู้ฝึกตนจงกลับมาพรุ่งนี้”</p>${s.bu>S.day?'<p style="opacity:.8">มังกรถูกปราบแล้ว ทะเลสาบสงบสุขขึ้นมาก</p>':'<p style="opacity:.8">“มังกรเนบิวลาบนเกาะกลางทะเลสาบกักขังพวกเรามานาน หากท่านปราบมันได้ วังเงือกจะเป็นหนี้บุญคุณท่าน”</p>'}`);return}
 s.qd=S.day;const q=qiRate()*(s.bu>S.day?2400:1200),g=clamp(szMB()+1+Math.floor(Math.random()*3),1,22),n=ri(2,4);gainQi(q);addMat('h',g,n);banner('พรแห่งราชินีเงือก',`ปราณ +${nf(q)} · ${matName('h',g)} ×${n}`,'#ff9ae0',3.2,1);sparks(PL.x,PL.y-1,'#ffd0f4',50,1,4);save()}
function snlClam(o){const s=snlS();if((s.cl[o.i]|0)>S.day){toast('หอยยักษ์ปิดสนิท จะเปิดอีกครั้งพรุ่งนี้','war');return}s.cl[o.i]=S.day+1;const r=Math.random();
 if(r<.45){const g=clamp(szMB()+1+Math.floor(Math.random()*3),1,22),n=ri(2,5),k=Math.random()<.5?'o':'h';addMat(k,g,n);floatTxt(o.x,o.y-1.4,`+${matName(k,g)} ×${n}`,'#ffd0f4')}else if(r<.8){const n=Math.round(itVal(10,S.p.r)*.8);S.res.s+=n;floatTxt(o.x,o.y-1.4,`+${nf(n)} หินวิญญาณ`,'#ffe08a')}else{const g=clamp(gOf(S.p.r),1,22),it=mkItem(g,pick(['wpn','arm','acc']));it.pot=Math.max(it.pot||0,ri(2,4));S.inv.push(it);banner('ไข่มุกในหอยยักษ์',`${it.n} [${(GRD[g]||{}).n||''}]`,'#ffd0f4',3,1)}sparks(o.x,o.y-1,'#fff0fa',24,1,3);save()}
function snlPalEnter(){if(!SC||SC.kind!=='world')return;closeModal&&closeModal();SNLRET={x:PL.x,y:PL.y+4.5};S.p.where={k:'world',w:'SNL',x:PL.x,y:PL.y+4.5};loading('วังเงือก','ดำดิ่งลงใต้ทะเลสาบ...',()=>{const sc=snlPalScene();setScene(sc,20,24.5);banner('วังเงือกใต้ทะเลสาบ','ราชินีเงือกประทานพรวันละครั้ง · บ่อไข่มุกบำเพ็ญ ×16','#ff9ae0',3.2,1);save()})}
function snlPalLeave(){closeModal&&closeModal();const r=SNLRET||(S.W.SNL&&S.W.SNL.snlo&&{x:S.W.SNL.snlo.forge.x,y:S.W.SNL.snlo.forge.y+4.5})||S.W.SNL.spawn;goWorld('SNL',{x:r.x,y:r.y})}
{const _mm=medMul;medMul=function(){const m=_mm.apply(this,arguments);try{if(SC&&SC.snlPal&&hyp(PL.x-20,PL.y-16)<3.4)return m*16}catch(e){}return m}}
function snlPalAmb(t){const z=TZ();ctx.save();ctx.globalCompositeOperation='lighter';for(let i=0;i<5;i++){const x=cw*(.15+i*.18)+Math.sin(t*.3+i)*cw*.03;const g=ctx.createLinearGradient(x,0,x+cw*.08,ch);g.addColorStop(0,'rgba(160,220,255,.16)');g.addColorStop(1,'rgba(160,220,255,0)');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(x-cw*.02,0);ctx.lineTo(x+cw*.04,0);ctx.lineTo(x+cw*.14,ch);ctx.lineTo(x+cw*.02,ch);ctx.fill()}
 const F=SC.snlB||(SC.snlB=[...Array(50)].map(()=>({x:Math.random(),p:Math.random()*9,v:.3+Math.random()*.7})));for(const f of F){const y=ch*(1-((t*.08*f.v+f.p)%1)),x=f.x*cw+Math.sin(t*1.5*f.v+f.p)*z*.6;glowDot(x,y,z*(.12+f.v*.12),'#e0f4ff',.5)}
 for(let k=0;k<2;k++){const cx=((t*.04*(k?1:-1)+k*.5)%1+1)%1*cw*1.4-cw*.2,cy=ch*(.3+k*.35);for(let i=0;i<9;i++){const fx=cx+Math.cos(i*2.1)*z*2+(k?1:-1)*i*z*.4,fy=cy+Math.sin(i*1.7+t)*z*1.2;ctx.fillStyle=k?'rgba(255,170,230,.6)':'rgba(160,220,255,.6)';ctx.beginPath();ctx.ellipse(fx,fy,z*.35,z*.15,0,0,6.283);ctx.fill()}}
 ctx.globalCompositeOperation='source-over';const v=ctx.createRadialGradient(cw/2,ch/2,Math.min(cw,ch)*.3,cw/2,ch/2,Math.max(cw,ch)*.75);v.addColorStop(0,'rgba(10,20,60,0)');v.addColorStop(1,'rgba(10,20,60,.5)');ctx.fillStyle=v;ctx.fillRect(0,0,cw,ch);ctx.restore()}
{const _n=nightFx;nightFx=function(t){_n(t);if(SC&&SC.snlPal){const tf=ctx.getTransform();try{snlPalAmb(t)}catch(e){}finally{ctx.setTransform(tf);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'}}}}
