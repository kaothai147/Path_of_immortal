// ═════════════ ถ้ำผลึกน้ำแข็ง: the special zone of ป่าผลึกดาวฟ้า (SKI[2]) — a whole world map ('SKQ').
// a frozen labyrinth: narrow ice corridors and caverns, deep ice walls nothing can pass (not even a flying sword), thin walls a sword
// can cross, frost ground that bites, streams under the ice, a crystal vein, 4 light mirrors that must be turned to open the ice seal on the heart.
const SKQN='ถ้ำผลึกน้ำแข็ง',SKQV=1;
const skqW=()=>!!(SC&&SC.w==='SKQ'&&SC.kind==='world');
const skqS=()=>S.skq||(S.skq={sec:0,st:0,sw:0,eg:{},gr:{},kg:{},got:[],gd:-1,bu:0,fd:-1,fn:0,mir:0,ma:null});
const SKQK=[
 {n:'กิ้งก่าผลึกน้ำแข็ง',c:'#7ad0ff',hp:1.3,at:1.6,df:1.2,sp:'wolf'},
 {n:'หมาป่าน้ำแข็ง',c:'#b0e0ff',hp:1.1,at:1.8,df:1,sp:'wolf'},
 {n:'โกเลมผลึกน้ำแข็ง',c:'#5ab0ff',hp:2.4,at:1.3,df:2,sp:'ape'},
 {n:'นกหิมะดารา',c:'#d8f4ff',hp:.9,at:1.7,df:.9,sp:'bird',rng:1},
 {n:'ภูตหมอกเยือกแข็ง',c:'#c8d8ff',hp:.9,at:1.5,df:.8,sp:'ape',rng:1}];
const SKQT=SKQK.map((k,i)=>({n:k.n,sp:k.sp,pal:[k.c,'#060814'],hp:k.hp,at:k.at,df:k.df,rng:k.rng?1:0,iqk:i}));
const SKQBT={n:'ราชันย์น้ำแข็งดารา',sp:'ape',pal:['#6ac0ff','#060814'],hp:10,at:1.8,df:1.7,iqk:9};
const SKQKT={n:'ราชาหมาป่าน้ำแข็ง',sp:'wolf',pal:['#c8ecff','#060814'],hp:2.6,at:2.1,df:1.5,iqk:1};
const SKQH=[{n:'ศิลาจารึกน้ำแข็ง',c:'#8ad0ff'},{n:'ดอกบัวหิมะพันปี',c:'#e0f4ff'},{n:'บ่อน้ำแข็งวิญญาณ',c:'#a0e0ff'},{n:'ซากนักพรตแช่แข็ง',c:'#c8d8f0'},{n:'รังราชาหมาป่าน้ำแข็ง',c:'#c8ecff'},{n:'กระบี่ในน้ำแข็ง',c:'#f0faff'}];
const SKQSK=['พายุหิมะดารา','หอกน้ำแข็งพุ่ง','วงแหวนเยือกแข็ง','ผลึกน้ำแข็งไล่ล่า'];
function skqReg(){if(!WD.SKQ||WD.SKQ.src!==S)WD.SKQ={src:S,n:SKQN,g:'冰',L0:Lof(31,4),L1:Lof(31,9),nC:0,nS:0,one:1,base:'m',nci:[0],nsi:[0]};FOE.SKQ=SKQT;SEAFOE.SKQ=[SKQT[3],SKQT[4]];OPAL.SKQ=MXENC;S.unlocked.SKQ=1}
{const _r=regStars;regStars=function(){_r.apply(this,arguments);if(S&&S.skqOn)skqReg()}}
{const _g=geo;geo=function(w){const G=_g(w);if(w==='SKQ'&&!G.skqd){G.skqd=1;G.cont[0].name=SKQN;G.lm=G.lm.filter(m=>!G.isl.includes(m));G.isl=[]}return G}}
// terrain: 3 ice floor, 4 frost (bites), 5 snow drift, 6 thin ice wall (sword crosses), 7 deep ice wall (blocked), 1 stream (fly), 8 crystal
{const _b=baseAt;baseAt=function(w,x,y){const v=_b(w,x,y);if(w!=='SKQ'||v<=2)return v;const G=geo(w),c=G.cont[0],r=hyp(x-c.x,y-c.y);
 if(r<44)return r>33&&r<39?8:3;if(r<52)return r<48?6:5;const m=fbm(G.n2,x/42+3,y/42+5,3),cv=fbm(G.n4,x/75+11,y/75+2,3),dm=Math.abs(m-.5);
 if(dm<.045||cv>.6){if(Math.abs(fbm(G.n4,x/130+9,y/130+3,3)-.5)<.011)return 1;if(fbm(G.n4,x/32+2,y/32+7,2)>.6)return 4;if(fbm(G.n2,x/9,y/9,2)>.72)return 8;return 3}
 if(dm<.06)return 5;const d=fbm(G.n4,x/16,y/16,2);if(dm>.12&&d>.42)return 7;return 6;
 }}
{const _sd=spawnDun;spawnDun=function(w){if(w==='SKQ')return;return _sd.apply(this,arguments)}}
{const _w=walkable;walkable=function(sc,x,y){const r=_w.apply(this,arguments);if(r&&sc&&sc.w==='SKQ'&&sc.lz&&!WALKM&&sc.t[(y|0)*sc.W+(x|0)]===7)return false;return r}}
{const _gw=genWorld;genWorld=function(w){const r=_gw.apply(this,arguments);if(w!=='SKQ')return r;const D=S.W.SKQ,G=geo(w),c=G.cont[0];D.duns=[];
 let sp={x:c.x,y:c.y+c.ry*.6};for(let q=.86;q>.3;q-=.02){const x=c.x,y=c.y+c.ry*q;if(geoAt(w,x,y).e<.8&&baseAt(w,x|0,y|0)===3){sp={x:(x|0)+.5,y:(y|0)+.5};break}}D.spawn=sp;D.plat={x:sp.x,y:sp.y-6};
 let s=(S.seed^0x7e11)>>>0;const rr=()=>(s=(s*1664525+1013904223)>>>0)/4294967296;const inC=(emax)=>{for(let k=0;k<400;k++){const a=rr()*6.283,q=Math.sqrt(rr())*emax,x=c.x+Math.cos(a)*q*c.rx,y=c.y+Math.sin(a)*q*c.ry;if(geoAt(w,x,y).e<.95)return{x:Math.floor(x)+.5,y:Math.floor(y)+.5}}return{x:c.x,y:c.y}};
 const O={heart:{x:Math.floor(c.x)+.5,y:Math.floor(c.y)+.5},pools:[],hid:[],res:[],dig:[],forge:null},far=(p,L,d)=>L.every(o=>hyp(o.x-p.x,o.y-p.y)>d),dH=p=>hyp(p.x-O.heart.x,p.y-O.heart.y),dS=p=>hyp(p.x-sp.x,p.y-sp.y);
 for(let k=0;k<600&&!O.forge;k++){const p=inC(.6);if(dH(p)>120&&dS(p)>90&&dS(p)<380&&baseAt(w,p.x|0,p.y|0)===3)O.forge=p}if(!O.forge)O.forge={x:sp.x+16,y:sp.y-26};
 for(let k=0;k<400&&O.pools.length<4;k++){const p=inC(.85);if(far(p,O.pools,260)&&dH(p)>170&&dS(p)>120&&far(p,[O.forge],90))O.pools.push(p)}
 for(let k=0;k<4000&&O.hid.length<12;k++){const p=inC(.92);const v=baseAt(w,p.x|0,p.y|0);if(v!==6&&v!==7)continue;if(dH(p)<95||!far(p,O.hid,150)||!far(p,O.pools,60)||dS(p)<60)continue;O.hid.push({x:p.x,y:p.y,role:O.hid.length%6})}
 for(let k=0;k<260;k++){const p=inC(.95);O.res.push({id:'r'+k,k:rr()<.65?'ore':'herb',x:p.x,y:p.y})}
 for(let q=0;q<4;q++){let best=null;for(let k=0;k<300;k++){const a=q*1.5708+.5+rr()*.6,rd=150+rr()*140,p={x:Math.floor(c.x+Math.cos(a)*rd)+.5,y:Math.floor(c.y+Math.sin(a)*rd*.8)+.5};if(geoAt(w,p.x,p.y).e<.9&&far(p,O.pools,40)&&far(p,O.hid,40)){best=p;break}}O.mir=O.mir||[];O.mir.push(best||{x:c.x+Math.cos(q*1.57+.8)*170,y:c.y+Math.sin(q*1.57+.8)*130})}
 for(let k=0;k<150;k++){const p=inC(.95);O.dig.push({id:'d'+k,x:p.x,y:p.y})}
 D.skqo=O;D.skqv=SKQV;const t=TERR.SKQ;if(t&&t.__fin){skqClear(t);delete WSC.SKQ}return r}}
function skqCarve(t,p){const H=S.W.SKQ.skqo.heart,d=hyp(H.x-p.x,H.y-p.y),ux=(H.x-p.x)/d,uy=(H.y-p.y)/d;let out=0;for(let k=8;k<d-40;k+=2){const x=p.x+ux*k,y=p.y+uy*k,v=baseAt('SKQ',x|0,y|0);if(v===7)out=0;else if(++out>3)break;clearAt(t,x|0,y|0,2)}}
function skqClear(t){const D=S.W.SKQ,O=D&&D.skqo;if(!D)return;if(O){for(const p of O.pools)clearAt(t,p.x|0,p.y|0,9);for(const h of O.hid)clearAt(t,h.x|0,h.y|0,6);if(O.forge)clearAt(t,O.forge.x|0,O.forge.y|0,8);for(const m of O.mir||[])clearAt(t,m.x|0,m.y|0,7);for(const p of [...O.pools,...O.hid,...(O.mir||[]),O.forge].filter(Boolean))skqCarve(t,p)}clearAt(t,D.spawn.x|0,D.spawn.y|0,9)}
{const _ft=finishTerrain;finishTerrain=function(w,t){if(w==='SKQ')skqClear(t);return _ft.apply(this,arguments)}}
// ── ground: pale ice floor with cracks, frost glitter, snow drifts, deep blue ice walls, black water streams under thin ice
let SKQ8=null;
function skqRecolor(d,W,H,tile,ppt){const N=W*H;if(!SKQ8||SKQ8.length<N)SKQ8=new Uint8Array(N);const V=SKQ8;for(let i=0;i<N;i++){const k=i*4;V[i]=clamp(Math.round((d[k+1]-d[k])/12),0,9)}const rim=Math.max(1,Math.round(ppt*.35));
 for(let py=0;py<H;py++)for(let px=0;px<W;px++){const i=py*W+px,k=i*4,v=V[i],T=tile(px,py),wx=T[0]*8,wy=T[1]*8,sh=(d[k]-90)*.35,n=hash2(px*7+(T[0]|0),py*13+(T[1]|0));let r,g,b;
  if(v<=1){const q=Math.sin(wx*.045+Math.sin(wy*.031)*2.2)+Math.sin(wy*.052+Math.sin(wx*.027)*2.4)+(n-.5)*.35;if(q>1.2){r=200;g=236;b=255}else if(q>.4){r=70;g=140;b=200}else if(q>-.6){r=30;g=74;b=130}else{r=14;g=30;b=64}}
  else{const lv=(px>=rim&&V[i-rim]<=1)||(px<W-rim&&V[i+rim]<=1)||(py>=rim&&V[i-rim*W]<=1)||(py<H-rim&&V[i+rim*W]<=1);
   if(v===2){r=30;g=60;b=96}else if(v===3){r=150;g=178;b=204;const cr=Math.abs(Math.sin(wx*.07+Math.sin(wy*.05)*3)*Math.sin(wy*.06+Math.sin(wx*.04)*2));if(cr<.03){r=200;g=226;b=245}}else if(v===4){r=170;g=210;b=236;const cr=Math.abs(Math.sin(wx*.11+Math.sin(wy*.07)*3)*Math.sin(wy*.09+Math.sin(wx*.05)*2));if(cr<.06){r=240;g=252;b=255}else if(n>.93){r=255;g=255;b=255}}
   else if(v===5){r=214;g=228;b=240}else if(v===6){r=72;g=120;b=176}else if(v===7){r=34;g=58;b=104}else if(v===8){r=n>.85?230:110;g=n>.85?250:180;b=n>.85?255:236}else{r=176;g=196;b=214}
   const sp=n>.985?22:n<.02?-14:0;r+=sh+sp;g+=sh+sp;b+=sh+sp;if(lv){r=r*.4+110;g=g*.4+150;b=b*.4+160}}
  d[k]=clamp(r,0,255);d[k+1]=clamp(g,0,255);d[k+2]=clamp(b,0,255);d[k+3]=255}}
let SKQPUT=null;{const P=CanvasRenderingContext2D.prototype,_p=P.putImageData;P.putImageData=function(img){if(SKQPUT){const f=SKQPUT;SKQPUT=null;try{skqRecolor(img.data,img.width,img.height,f.tile,f.ppt)}catch(e){console.error(e)}}return _p.apply(this,arguments)}}
{const _b=bakeWorld;bakeWorld=function(sc){if(sc.w==='SKQ')SKQPUT={tile:(x,y)=>[x*OVS,y*OVS],ppt:.25};try{return _b.apply(this,arguments)}finally{SKQPUT=null}}}
{const DI=CanvasRenderingContext2D.prototype.drawImage;const _wc=worldChunk;worldChunk=function(sc,cx,cy){if(sc.w!=='SKQ'||sc.ck.has(cy*1000+cx))return _wc.apply(this,arguments);const X0=cx*CK,Y0=cy*CK;SKQPUT={tile:(x,y)=>[X0+x/TS,Y0+y/TS],ppt:TS};const P=CanvasRenderingContext2D.prototype;
 P.drawImage=function(s){if(s&&s.tagName==='CANVAS'&&s.width<=64&&s.height<=96&&arguments.length===3)return;return DI.apply(this,arguments)};try{return _wc.apply(this,arguments)}finally{SKQPUT=null;P.drawImage=DI}}}
{const SP=new WeakSet(),post=m=>{const g=m.c.getContext('2d'),im=g.getImageData(0,0,m.c.width,m.c.height);skqRecolor(im.data,m.c.width,m.c.height,(x,y)=>[m.x+x,m.y+y],1);CanvasRenderingContext2D.prototype.putImageData.call(g,im,0,0)};
 const _m=mapDetail;mapDetail=function(sc){const m=_m.apply(this,arguments);if(sc.w==='SKQ'&&m&&!SP.has(m)){SP.add(m);SKQPUT=null;post(m)}return m};
 const _n=miniLocal;miniLocal=function(sc){const m=_n.apply(this,arguments);if(sc.w==='SKQ'&&m&&!SP.has(m)){SP.add(m);SKQPUT=null;post(m)}return m}}
// ── props: ice spires and crystal clusters on the walls, frozen trees, snow mounds, icicles
function skqProp(k,s){return spr('skqp'+k+'_'+s,()=>{const c=document.createElement('canvas'),R=a=>hash2(k*31+s*7+3,a*1.7+1);const WH=[[22,32],[24,32],[22,14],[14,18],[18,28]][k],W=WH[0],H=WH[1];c.width=W;c.height=H;const g=c.getContext('2d');
 const tri=(x,w,h,c1,c2)=>{const tx=x+(R(x)-.5)*2;g.fillStyle=c1;g.beginPath();g.moveTo(x-w/2,H-1);g.lineTo(tx,H-1-h);g.lineTo(x+w/2,H-1);g.closePath();g.fill();g.fillStyle=c2;g.beginPath();g.moveTo(x-w/2+1,H-1);g.lineTo(tx,H-1-h);g.lineTo(x-w/6,H-1);g.closePath();g.fill()};
 if(k===0){for(let i=0;i<4;i++){const x=4+i*4.3+R(i)*3,h=12+R(i+9)*18;tri(x,5+R(i+3)*3,h,'#2a5a9a','#b8e4ff')}g.fillStyle='rgba(220,244,255,.85)';g.fillRect(2,H-2,W-4,1);g.fillStyle='#ffffff';g.fillRect(6+(R(20)*8|0),H-12,1,3)}
 if(k===1){g.strokeStyle='#3a4a5c';g.lineCap='round';g.lineWidth=3;g.beginPath();g.moveTo(12,H-1);g.lineTo(12,H-15);g.stroke();g.lineWidth=2;for(let i=0;i<5;i++){const y=H-12-i*3.5,a=(i%2?1:-1)*(.6+R(i)*.5);g.beginPath();g.moveTo(12,y+2);g.lineTo(12+Math.sin(a)*8,y-5-R(i+4)*3);g.stroke()}g.lineWidth=1.5;g.beginPath();g.moveTo(12,H-15);g.lineTo(12+(R(7)-.5)*4,2);g.stroke();g.fillStyle='#e8f6ff';for(let i=0;i<5;i++){const y=H-12-i*3.5,a=(i%2?1:-1)*(.6+R(i)*.5);g.fillRect((12+Math.sin(a)*6)|0,(y-4-R(i+4)*3)|0,3,2)}g.fillStyle='#ffffff';for(let i=0;i<6;i++)g.fillRect(9+R(i+20)*6|0,(H-4-R(i+30)*20)|0,1,1)}
 if(k===2){g.fillStyle='#b8cce0';g.beginPath();g.ellipse(11,9,10,5,0,0,6.283);g.fill();g.fillStyle='#f0f8ff';g.beginPath();g.ellipse(9,7,7,3.5,0,0,6.283);g.fill();g.fillStyle='#ffffff';g.fillRect(6,5,4,1)}
 if(k===3){for(let i=0;i<3;i++){const x=4+i*3+R(i)*2,h=8+R(i+5)*8;tri(x,4,h,'#4aa0f0','#e0f6ff')}g.fillStyle='#ffffff';g.fillRect(6,H-8,1,2)}
 if(k===4){for(let i=0;i<4;i++){const x=1+i*4,h=12+R(i+2)*15;g.fillStyle='#3a6aa8';g.beginPath();g.moveTo(x,H-1);g.lineTo(x+2,H-1-h);g.lineTo(x+4,H-1);g.fill();g.fillStyle='#c8ecff';g.fillRect(x+1,H-1-h*.8,1,h*.7)}g.fillStyle='rgba(220,244,255,.8)';g.fillRect(1,H-1,16,1)}
 c.ax=W/2;c.ay=H-1;return c})}
const SKQTO=new Map();
function skqProps(){const sc=SC,z=cam.z,vw=cw/z/TS,vh=ch/z/TS,cx=cam.x/TS,cy=cam.y/TS,key=`${Math.round(cx/3)},${Math.round(cy/3)},${Math.round(vw/4)}`;if(sc.skqK===key)return;sc.skqK=key;
 const Sx=2.1,Sy=2,x0=cx-vw/2-4,x1=cx+vw/2+4,y0=cy-vh/2-2,y1=cy+vh/2+6,out=[];
 for(let j=Math.floor(y0/Sy);j<=y1/Sy;j++)for(let i=Math.floor(x0/Sx);i<=x1/Sx;i++){const h=hash2(i*3+5,j*7+1),x=(i+hash2(i,j)*.8)*Sx,y=(j+hash2(j,i)*.8)*Sy;if(x<2||y<2||x>WW-2||y>WH-2)continue;const v=tAt(sc.t,x|0,y|0);
  let k=-1;if(v===6||v===7){if(h<.6)k=h<.33?0:4}else if(v===5){if(h<.18)k=h<.1?2:1}else if(v===4){if(h<.06)k=3}else if(v===3){if(h<.02)k=1;else if(h<.04)k=2}else if(v===8&&h<.35)k=3;if(k<0)continue;
  const key2=j*4000+i;let o=SKQTO.get(key2);if(!o){const c=skqProp(k,Math.floor(hash2(j*5,i*11)*4));o={k:'skqt',x,y,r:0,c,draw:o=>skfPxDraw(o.c,o.x,o.y)};SKQTO.set(key2,o);if(SKQTO.size>9000)SKQTO.delete(SKQTO.keys().next().value)}out.push(o)}
 sc.objs=sc.objs.filter(o=>o.k!=='skqt').concat(out)}
// ── live ground: glints on the streams, the heart rune ring, the ice seal and mirror beams
{const _dm=drawMedGround;drawMedGround=function(t){_dm.apply(this,arguments);if(!skqW())return;const z=cam.z,Z=TZ(),vw=cw/z/TS,vh=ch/z/TS,x0=cam.x/TS-vw/2-1,y0=cam.y/TS-vh/2-1,S2=2.6;ctx.save();ctx.globalCompositeOperation='lighter';
 for(let j=Math.floor(y0/S2);j<=(y0+vh+2)/S2;j++)for(let i=Math.floor(x0/S2);i<=(x0+vw+2)/S2;i++){const h=hash2(i*5+3,j*9+1);if(h>.4)continue;const x=(i+hash2(j,i))*S2,y=(j+hash2(i,j))*S2,v=tAt(SC.t,x|0,y|0);if(v>1)continue;const q=(t*.45+h*9)%1;
  glowDot(sx(x),sy(y),Z*(.5+q*1.1),'#40b0ff',.5*(1-q));if(q>.85)glowDot(sx(x),sy(y)-Z*(q-.85)*6,Z*.25,'#b0f0ff',.9)}
 ctx.restore();
 const H=S.W.SKQ&&S.W.SKQ.skqo&&S.W.SKQ.skqo.heart;if(H&&hyp(PL.x-H.x,PL.y-H.y)<80){const X=sx(H.x),Y=sy(H.y),R=20*Z;ctx.save();ctx.translate(X,Y);ctx.scale(1,.55);ctx.globalCompositeOperation='lighter';ctx.strokeStyle='rgba(70,140,255,.4)';for(const[r,w]of[[1,3],[.84,2],[.5,2]]){ctx.lineWidth=w;ctx.beginPath();ctx.arc(0,0,R*r,0,6.283);ctx.stroke()}
  ctx.fillStyle='rgba(100,170,255,.5)';ctx.font=`bold ${Z*1.6}px "Noto Serif TC",serif`;ctx.textAlign='center';ctx.textBaseline='middle';for(let k=0;k<16;k++){const a=k/16*6.283-t*.04;ctx.fillText('冰雪寒霜晶凍星封'[k%8],Math.cos(a)*R*.92,Math.sin(a)*R*.92)}ctx.restore()}
 skqSealDraw(t)}}
// ── ambience: cold blue haze, falling snow, glittering frost motes, mist rising from the heart
function skqAmb(t){const z=TZ();ctx.save();const v=ctx.createRadialGradient(cw/2,ch/2,Math.min(cw,ch)*.32,cw/2,ch/2,Math.max(cw,ch)*.78);v.addColorStop(0,'rgba(0,6,40,0)');v.addColorStop(1,'rgba(2,8,50,.5)');ctx.fillStyle=v;ctx.fillRect(0,0,cw,ch);ctx.restore();
 ctx.save();ctx.globalCompositeOperation='lighter';const F=SC.skqF||(SC.skqF=[...Array(80)].map(()=>({x:Math.random(),y:Math.random(),p:Math.random()*9,v:.4+Math.random()*.8})));
 const vw=cw/z,vh=ch/z,X0=cam.x/TS-vw/2,Y0=cam.y/TS-vh/2;for(const f of F){const wx=X0+((f.x*vw+Math.sin(t*.5*f.v+f.p)*2)%vw+vw)%vw,wy=Y0+((f.y*vh+t*1.3*f.v)%vh+vh)%vh,a=.5+.5*Math.sin(t*3*f.v+f.p);glowDot(sx(wx),sy(wy),z*(f.p<2?.3:.18),f.p<4?'#ffffff':f.p<7?'#cfeaff':'#8ad0ff',a*.8)}ctx.restore();skqFzDraw(t);
 const H=S.W.SKQ&&S.W.SKQ.skqo&&S.W.SKQ.skqo.heart;if(H&&hyp(PL.x-H.x,PL.y-H.y)<160){const X=sx(H.x),Y=sy(H.y);ctx.save();for(let i=0;i<9;i++){const q=(t*.08+i/9)%1;stGlow(X+Math.sin(t*.3+i)*z*4*q,Y-z*(6+q*60),z*(5+q*14),'rgba(52,52,70,.7)',.5*(1-q))}
  ctx.globalCompositeOperation='lighter';glowDot(X,Y-z*2,z*22,'#206aff',.18+.06*Math.sin(t*1.7));ctx.restore()}}
{const _n=nightFx;nightFx=function(t){_n(t);if(skqW()){const tf=ctx.getTransform();try{skqAmb(t)}catch(e){}finally{ctx.setTransform(tf);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'}}}}
// ── gate (ice arch with a frozen portal), pools, the crystal vein, hidden places
function skqGateSpr(){return spr('skqgate',()=>{const c=document.createElement('canvas');c.width=56;c.height=48;const g=c.getContext('2d');
 g.fillStyle='#16121a';g.beginPath();g.moveTo(4,47);g.lineTo(10,12);g.quadraticCurveTo(28,-6,46,12);g.lineTo(52,47);g.lineTo(39,47);g.lineTo(38,22);g.quadraticCurveTo(28,12,18,22);g.lineTo(17,47);g.closePath();g.fill();
 g.fillStyle='#40344a';g.beginPath();g.moveTo(7,47);g.lineTo(12,13);g.quadraticCurveTo(20,4,27,3);g.lineTo(26,7);g.quadraticCurveTo(17,9,15,17);g.lineTo(11,47);g.closePath();g.fill();
 const sp=(x,y,h)=>{g.fillStyle='#100c12';g.beginPath();g.moveTo(x-2,y);g.lineTo(x,y-h);g.lineTo(x+2,y);g.fill()};sp(10,14,8);sp(18,6,9);sp(28,2,10);sp(38,6,9);sp(46,14,8);sp(3,47,10);sp(53,47,11);
 g.strokeStyle='#286aff';g.lineWidth=1;g.beginPath();g.moveTo(9,40);g.lineTo(12,33);g.lineTo(10,26);g.moveTo(46,42);g.lineTo(44,34);g.lineTo(47,27);g.moveTo(24,6);g.lineTo(30,8);g.stroke();
 g.fillStyle='#60b0ff';g.fillRect(27,9,2,2);g.fillRect(12,30,1,1);g.fillRect(45,31,1,1);c.ax=28;c.ay=47;return c})}
function skqGateDraw(o,t){const z=TZ(),X=sx(o.x),Y=sy(o.y);if(X<-z*10||X>cw+z*10||Y<-z*10||Y>ch+z*3)return;const p=.75+.25*Math.sin(t*3);ctx.save();ctx.globalCompositeOperation='lighter';glowDot(X,Y-z*2.2,z*4,'#206aff',.5*p);ctx.restore();
 ctx.save();ctx.fillStyle=`rgba(36,${110+40*Math.sin(t*4)|0},255,.92)`;ctx.beginPath();ctx.ellipse(X,Y-z*1.75,z*1.3,z*1.75,0,0,6.283);ctx.fill();ctx.fillStyle='rgba(140,226,255,.85)';ctx.beginPath();ctx.ellipse(X,Y-z*1.75,z*.6*(1+.2*Math.sin(t*5)),z*1.15,0,0,6.283);ctx.fill();
 ctx.strokeStyle='rgba(210,250,255,.7)';ctx.lineWidth=1.5;for(let i=0;i<3;i++){ctx.beginPath();ctx.ellipse(X,Y-z*1.75,z*(.4+i*.32),z*(.6+i*.4),0,t*(1+i*.4),t*(1+i*.4)+3.4);ctx.stroke()}ctx.restore();skfPxDraw(skqGateSpr(),o.x,o.y)}
function skqPoolDraw(o,t,h){const z=TZ(),X=sx(o.x),Y=sy(o.y);if(X<-z*6||X>cw+z*6||Y<-z*6||Y>ch+z*6)return;const R=z*3;ctx.save();
 ctx.fillStyle='#1c1a24';ctx.beginPath();ctx.ellipse(X,Y,R*1.15,R*.62,0,0,6.283);ctx.fill();ctx.fillStyle=h?'#70d0ff':'#246aff';ctx.beginPath();ctx.ellipse(X,Y,R,R*.52,0,0,6.283);ctx.fill();ctx.fillStyle=h?'#d0f4ff':'#48b0ff';ctx.beginPath();ctx.ellipse(X,Y,R*.62,R*.3,0,0,6.283);ctx.fill();
 ctx.globalCompositeOperation='lighter';glowDot(X,Y,R*1.4,h?'#a0e8ff':'#3a8aff',.35+.1*Math.sin(t*2));for(let i=0;i<6;i++){const q=(t*.6+i/6)%1,a=i*1.05+o.x;glowDot(X+Math.cos(a)*R*.6,Y+Math.sin(a)*R*.3-q*z*3,z*.35*(1-q)+1,'#80d0ff',1-q)}
 ctx.strokeStyle=h?'rgba(180,240,255,.6)':'rgba(90,160,255,.5)';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(X,Y,R*1.35,R*.72,0,0,6.283);ctx.stroke();ctx.fillStyle='rgba(150,210,255,.6)';ctx.font=`bold ${z*.9}px "Noto Serif TC",serif`;ctx.textAlign='center';ctx.textBaseline='middle';
 for(let k=0;k<8;k++){const a=k/8*6.283+t*.15;ctx.fillText('冰雪寒霜晶凍丹氣'[k],X+Math.cos(a)*R*1.35,Y+Math.sin(a)*R*.72)}ctx.restore()}
function skqForgeSpr(){return spr('skqvein',()=>{const c=document.createElement('canvas');c.width=48;c.height=46;const g=c.getContext('2d'),R=a=>hash2(a*3.1,7.7);
 g.fillStyle='#24406a';g.beginPath();g.ellipse(24,40,22,6,0,0,6.283);g.fill();const sh=[[24,4,7],[14,14,6],[33,12,6],[8,24,5],[40,22,5],[20,20,5],[29,22,5]];
 for(const[x,y,w]of sh){const top=y,hx=x+(R(x)-.5)*4;g.fillStyle='#2a6ab8';g.beginPath();g.moveTo(x-w,44);g.lineTo(hx,top);g.lineTo(x+w,44);g.fill();g.fillStyle='#8ad4ff';g.beginPath();g.moveTo(x-w+1,44);g.lineTo(hx,top);g.lineTo(x-1,44);g.fill();g.fillStyle='#e8faff';g.fillRect(hx-1|0,top+3,1,8)}
 c.ax=24;c.ay=44;return c})}
function skqForgeDraw(o,t){const z=TZ(),X=sx(o.x),Y=sy(o.y);if(X<-z*8||X>cw+z*8||Y<-z*12||Y>ch+z*3)return;const s=skqS(),full=s.fd!==S.day;ctx.save();ctx.globalCompositeOperation='lighter';glowDot(X,Y-z*2.6,z*(full?5:3),'#6ac8ff',full?.45+.15*Math.sin(t*2):.18);ctx.restore();skfPxDraw(skqForgeSpr(),o.x,o.y);
 if(full){ctx.save();ctx.globalCompositeOperation='lighter';for(let i=0;i<6;i++){const q=(t*.4+i/6)%1,a=i*1.05+t*.3;glowDot(X+Math.cos(a)*z*2.2*q,Y-z*(1+q*5),z*.35*(1-q)+1,'#e0f6ff',1-q)}ctx.restore()}}


function skqHint(x,y,t){const z=TZ(),X=sx(x),Y=sy(y)-z*(1.5+.4*Math.sin(t*2+x));ctx.save();ctx.globalCompositeOperation='lighter';glowDot(X,Y,z*.9,'#40b0ff',.7+.3*Math.sin(t*5));for(let i=0;i<3;i++){const a=t*2+i*2.1;glowDot(X+Math.cos(a)*z*1.2,Y+Math.sin(a)*z*.5,z*.3,'#a0e0ff',.8)}ctx.restore()}
function skqMark(o,t,draw){const z=TZ(),X=sx(o.x),Y=sy(o.y);if(X<-z*6||X>cw+z*6||Y<-z*8||Y>ch+z*3)return;ctx.save();ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(X,Y,z*1.6,z*.5,0,0,6.283);ctx.fill();draw(X,Y,z);ctx.restore()}
function skqStele(o,t,lit){skqMark(o,t,(X,Y,z)=>{ctx.fillStyle='#18121a';ctx.beginPath();ctx.moveTo(X-z*.9,Y);ctx.lineTo(X-z*.7,Y-z*4);ctx.lineTo(X,Y-z*4.6);ctx.lineTo(X+z*.7,Y-z*4);ctx.lineTo(X+z*.9,Y);ctx.fill();ctx.fillStyle='#44364a';ctx.fillRect(X-z*.7,Y-z*4,z*.25,z*3.9);
 ctx.font=`bold ${z*1.3}px "Noto Serif TC",serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=lit?`rgba(60,${150+60*Math.sin(t*3)|0},255,1)`:'#48405a';ctx.fillText('冰',X,Y-z*2.4);if(lit){ctx.globalCompositeOperation='lighter';glowDot(X,Y-z*2.4,z*2,'#3a8aff',.5)}})}
function skqEgg(o,t,rp){skqMark(o,t,(X,Y,z)=>{ctx.fillStyle='#24202a';for(let i=0;i<7;i++){const a=i/7*6.283;ctx.beginPath();ctx.ellipse(X+Math.cos(a)*z*1.1,Y+Math.sin(a)*z*.35-z*.2,z*.5,z*.35,0,0,6.283);ctx.fill()}
 const g=ctx.createRadialGradient(X-z*.25,Y-z*1.5,z*.1,X,Y-z*1.1,z*1.2);g.addColorStop(0,rp?'#d0f8ff':'#506a8a');g.addColorStop(.5,rp?'#40c0ff':'#30405a');g.addColorStop(1,rp?'#1c50e0':'#141a2a');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(X,Y-z*1.1,z*.85,z*1.15,0,0,6.283);ctx.fill();
 if(rp){ctx.globalCompositeOperation='lighter';glowDot(X,Y-z*1.2,z*2.6,'#40b0ff',.4+.15*Math.sin(t*3));for(let i=0;i<4;i++){const q=(t*.7+i/4)%1;glowDot(X+Math.sin(i*2+t)*z*.6,Y-z*(2+q*2.5),z*.3,'#70d0ff',1-q)}}})}
function skqRemains(o,t){skqMark(o,t,(X,Y,z)=>{ctx.fillStyle='#36303a';ctx.fillRect(X-z*1.6,Y-z*.7,z*3.2,z*.7);ctx.fillStyle='#58505a';ctx.fillRect(X-z*1.6,Y-z*.7,z*3.2,z*.15);ctx.fillStyle='#b8c8d8';ctx.beginPath();ctx.arc(X-z*.6,Y-z*1.1,z*.42,0,6.283);ctx.fill();ctx.fillStyle='#14121a';ctx.fillRect(X-z*.78,Y-z*1.2,z*.12,z*.12);ctx.fillRect(X-z*.5,Y-z*1.2,z*.12,z*.12);
 ctx.save();ctx.translate(X+z*.7,Y-z*.9);ctx.rotate(-.5);ctx.fillStyle='#243a5a';ctx.fillRect(-z*.08,-z*1.2,z*.16,z*1.6);ctx.fillStyle='#6a6070';ctx.fillRect(-z*.4,-z*1.45,z*.8,z*.4);ctx.restore();ctx.globalCompositeOperation='lighter';glowDot(X,Y-z*.8,z*1.6,'#d8a8ff',.18+.08*Math.sin(t*2))})}
function skqLair(o,t){skqMark(o,t,(X,Y,z)=>{ctx.fillStyle='#1a1824';ctx.beginPath();ctx.ellipse(X,Y-z*.6,z*2.6,z*1.6,0,Math.PI,0);ctx.fill();ctx.fillStyle='#06060c';ctx.beginPath();ctx.ellipse(X,Y-z*.1,z*1.2,z*1,0,Math.PI,0);ctx.fill();
 const b=Math.sin(t*1.3)>.92?.1:1;ctx.globalCompositeOperation='lighter';glowDot(X-z*.4,Y-z*.6,z*.35*b,'#40d0ff',.9);glowDot(X+z*.4,Y-z*.6,z*.35*b,'#40d0ff',.9)})}
function skqAnvil(o,t,full){skqMark(o,t,(X,Y,z)=>{ctx.fillStyle='#2c262e';ctx.fillRect(X-z*.5,Y-z*.9,z*1,z*.9);ctx.fillStyle='#48404a';ctx.beginPath();ctx.moveTo(X-z*1.6,Y-z*1.6);ctx.lineTo(X+z*1.3,Y-z*1.6);ctx.lineTo(X+z*1.8,Y-z*1.3);ctx.lineTo(X-z*1.2,Y-z*.9);ctx.closePath();ctx.fill();ctx.fillStyle='#9a90a0';ctx.fillRect(X-z*1.6,Y-z*1.6,z*2.9,z*.12);
 if(full){ctx.save();ctx.translate(X+z*.1,Y-z*1.7);ctx.rotate(.2);ctx.fillStyle='#d0f0ff';ctx.fillRect(-z*.1,-z*3,z*.2,z*3);ctx.fillStyle='#40b0ff';ctx.fillRect(-z*.45,-z*.3,z*.9,z*.18);ctx.restore();ctx.globalCompositeOperation='lighter';glowDot(X,Y-z*3,z*2.4,'#c0f0ff',.4+.15*Math.sin(t*4))}})}
function skqObjs(sc){const D=S.W.SKQ,O=D.skqo,s=skqS();if(!O)return;if(s.gd!==S.day){s.gd=S.day;s.got=[]}
 sc.objs=sc.objs.filter(o=>!['dun','site','plat','skqg','skqpool','skqh','skqdig','skqfg','skqmir'].includes(o.k));
 sc.objs.push({k:'skqg',x:D.plat.x,y:D.plat.y,r:3,lab:'ประตูน้ำแข็ง · กลับสู่ทะเลดารา',use:skqLeave,draw:skqGateDraw});
 sc.objs.push({k:'skqfg',x:O.forge.x,y:O.forge.y,r:3.2,get lab(){return skqS().fd===S.day?'สายแร่ผลึกน้ำแข็ง · ขุดแล้ววันนี้':'สายแร่ผลึกน้ำแข็ง · ขุดแร่'},use:openSkqForge,draw:skqForgeDraw});
 O.pools.forEach(p=>sc.objs.push({k:'skqpool',x:p.x,y:p.y,r:3.6,lab:'บ่อน้ำแข็งบำเพ็ญ · นั่งสมาธิ',use:()=>skqMed(0),draw:(o,t)=>skqPoolDraw(o,t,0)}));
 O.hid.forEach((h,i)=>sc.objs.push(skqHid(h,i)));(O.mir||[]).forEach((m,i)=>sc.objs.push({k:'skqmir',x:m.x,y:m.y,i,r:2.6,get lab(){return skqS().mir>>i&1?'กระจกแสง · ส่องเข้าใจกลางแล้ว':'กระจกแสง · หมุน'},use:o=>skqMirTurn(o.i),draw:skqMirDraw}));
 for(const d of O.dig)if(!s.got.includes(d.id))sc.objs.push({k:'skqdig',x:d.x,y:d.y,r:1.3,id:d.id,lab:'ขุดประกายใต้หิมะ',use:o=>{const g=skqS().got;if(!g.includes(o.id))g.push(o.id);SC.objs=SC.objs.filter(x=>x!==o);const r=Math.random();if(r<.5){const q=clamp(szMB()+Math.floor(Math.random()*3),1,22),n=ri(1,3);addMat('o',q,n);floatTxt(o.x,o.y-.6,`+${matName('o',q)} ×${n}`,'#70b0ff')}else if(r<.8){const n=Math.round(itVal(10,S.p.r)*.6);S.res.s+=n;floatTxt(o.x,o.y-.6,`+${nf(n)} หินวิญญาณ`,'#8ae0ff')}else{const c=nearWalk(SC,o.x,o.y);SC.items.push({k:'chest',x:c.x,y:c.y});floatTxt(o.x,o.y-.6,'หีบสมบัติใต้หิมะ!','#70d0ff')}sparks(o.x,o.y,'#509aff',14,1,3);save()},draw:skqDigDraw});
 sc.items=sc.items.filter(it=>it.skqw==null);const L=WD.SKQ.L1;for(const r of O.res)if(!s.got.includes(r.id))sc.items.push({k:r.k,x:r.x,y:r.y,L,site:1,skqw:r.id})}
function skqDigDraw(o,t){const z=TZ(),X=sx(o.x),Y=sy(o.y);if(X<-z||X>cw+z||Y<-z||Y>ch+z)return;ctx.save();ctx.globalCompositeOperation='lighter';const a=.35+.35*Math.max(0,Math.sin(t*2.6+o.x));glowDot(X,Y,z*.7,'#509aff',a);ctx.strokeStyle=`rgba(140,200,255,${a})`;ctx.lineWidth=1;const r=z*.5*(1+.3*Math.sin(t*5+o.y));ctx.beginPath();ctx.moveTo(X-r,Y);ctx.lineTo(X+r,Y);ctx.moveTo(X,Y-r);ctx.lineTo(X,Y+r);ctx.stroke();ctx.restore()}
{const _r=refreshWorldObjsOf;refreshWorldObjsOf=function(sc){const r=_r.apply(this,arguments);try{if(sc&&sc.kind==='world'&&sc.w==='SKQ')skqObjs(sc);
 if(sc&&sc.kind==='world'&&sc.w==='SKY'&&S.W.SKY){const D=S.W.SKY;if(!D.skqp){const c=SKI[2],p=nearWalk(sc,c.x-60,c.y-40);D.skqp={x:p.x,y:p.y}}sc.objs=sc.objs.filter(o=>o.k!=='skqgo');sc.objs.push({k:'skqgo',x:D.skqp.x,y:D.skqp.y,r:3,lab:'ทางเข้า'+SKQN,use:openSkqGate,draw:skqGateDraw})}}catch(e){console.error(e)}return r}}
function skqHid(h,i){const s=skqS(),H=SKQH[h.role],x=h.x,y=h.y,seen=()=>(s.sec>>i&1)||hyp(PL.x-x,PL.y-y)<14;
 const o={k:'skqh',x,y,i,r:0,draw:(o,t)=>{if(!seen()){if(hyp(PL.x-x,PL.y-y)<60)skqHint(x,y,t);return}o.r=o.r0;D0(o,t)}};let D0=()=>{};
 if(h.role===0){o.r0=2.2;Object.defineProperty(o,'lab',{get:()=>s.st>>i&1?`${H.n} · ซึมซับแล้ว`:`ซึมซับ${H.n}`});o.use=()=>{if(s.st>>i&1){toast('อักษรเพลิงหลอมเข้าสู่ตัวท่านแล้ว','gold');return}s.st|=1<<i;PS=pst();banner(H.n,'ไฟแห่งดาวแคระแดงหลอมกาย · โจมตี ป้องกัน โลหิต +3% ถาวร',H.c,3,1);sparks(x,y-1,H.c,50,1,5);save()};D0=(o,t)=>skqStele(o,t,!(s.st>>i&1))}
 if(h.role===1){o.r0=2.6;Object.defineProperty(o,'lab',{get:()=>S.day<(s.eg[i]|0)?`${H.n} · จะฟักพลังอีกครั้งวันที่ ${s.eg[i]}`:`ดูดซับ${H.n}`});o.use=()=>{if(S.day<(s.eg[i]|0)){toast(`ไข่ยังสะสมไฟไม่พอ อีกครั้งวันที่ ${s.eg[i]}`,'war');return}s.eg[i]=S.day+3;const q=qiRate()*900;gainQi(q);banner(H.n,`ไฟหงส์ไหลเข้าสู่ร่าง · ปราณ +${nf(q)}`,H.c,3,1);sparks(x,y-2,H.c,60,1,5);save()};D0=(o,t)=>skqEgg(o,t,S.day>=(s.eg[i]|0))}
 if(h.role===2){o.k='skqpool';o.hp=1;o.r0=3.6;o.lab=`${H.n} · นั่งสมาธิ`;o.use=()=>skqMed(1);D0=(o,t)=>skqPoolDraw(o,t,1)}
 if(h.role===3){o.r0=2;o.lab=`คารวะ${H.n}`;o.use=()=>{if(S.day<(s.gr[i]|0)){modal(headH('骸',H.n,'ค้อนที่ไม่เคยวาง',H.c)+'<p>“เตาของข้ายังไม่ดับ ผู้มาทีหลังจงหลอมต่อ” ... มรดกถูกรับไปแล้ว รอจนกว่าเถ้าถ่านจะสะสมใหม่</p>');return}s.gr[i]=S.day+5;for(let k=0;k<3;k++){const c=nearWalk(SC,x+(k-1)*1.8,y+1.5);SC.items.push({k:'chest',x:c.x,y:c.y})}const q=clamp(szMB()+1+Math.floor(Math.random()*3),1,22),n=ri(3,6);addMat('o',q,n);banner(H.n,`มรดกช่างหลอม · ${matName('o',q)} ×${n}`,H.c,3,1);save()};D0=(o,t)=>skqRemains(o,t)}
 if(h.role===4){o.r0=0;D0=(o,t)=>skqLair(o,t)}
 if(h.role===5){o.r0=2;Object.defineProperty(o,'lab',{get:()=>s.sw>>i&1?'น้ำแข็งว่างเปล่า':`ดึง${H.n}`});o.use=()=>{if(s.sw>>i&1){toast('ศาสตราถูกดึงออกไปแล้ว','gold');return}s.sw|=1<<i;const g=clamp(gOf(S.p.r)+1,1,15),it=mkItem(g,'wpn');it.pot=Math.max(it.pot||0,5);S.inv.push(it);banner(H.n,`ได้รับ ${it.n} [${(GRD[g]||{}).n||''}]`,H.c,3.5,1);shake(10);sparks(x,y-1.5,'#d0f0ff',70,1,6);save()};D0=(o,t)=>skqAnvil(o,t,!(s.sw>>i&1))}
 if(!o.use)o.use=()=>{};if(!('lab' in o))o.lab=H.n;return o}
function skqMed(hid){PL.path=null;PL.dest=null;PL.med=true;toast(`${hid?SKQH[2].n:'บ่อน้ำแข็งบำเพ็ญ'} · นั่งสมาธิในไอเย็น ความเร็วบำเพ็ญ ×${hid?14:6}`,'gold')}
{const _p=pst;pst=function(){const o=_p.apply(this,arguments);try{const st=S&&S.skq&&S.skq.st;if(st){let n=0;for(let i=0;i<12;i++)if(st>>i&1)n++;const k=1+.03*n;o.atk*=k;o.def*=k;o.mhp*=k}}catch(e){}return o}}
{const _mm=medMul;medMul=function(){const m=_mm.apply(this,arguments);try{if(skqW())for(const o of SC.objs)if(o.k==='skqpool'&&hyp(PL.x-o.x,PL.y-o.y)<3.6&&(!o.hp||o.r))return m*(o.hp?14:6)}catch(e){}return m}}
{const _sg=siteGather;siteGather=function(it){if(!(skqW()&&it&&it.skqw!=null))return _sg.apply(this,arguments);const s=skqS();SC.items=SC.items.filter(x=>x!==it);s.got.push(it.skqw);
 const r=Math.random(),g=clamp(szMB()+(r<.45?0:r<.75?1:r<.92?2:3),1,22),k=it.k==='ore'?'o':'h',n=ri(2,4)*RMd();addMat(k,g,n);floatTxt(it.x,it.y-.6,`+${matName(k,g)} ×${n}`,GRD[g]?GRD[g].c:'#fff');sparks(it.x,it.y,k==='o'?'#70b0ff':'#8ae0ff',8,1,2)}}
{const _oc=openChest;openChest=function(it){if(!skqW())return _oc.apply(this,arguments);const r0=SC.ref;SC.ref={L:WD.SKQ.L1,kind:'rift',w:'SKQ'};try{return _oc.apply(this,arguments)}finally{SC.ref=r0}}}
{const _kf=killFoe;killFoe=function(e){const r=_kf.apply(this,arguments);try{if(skqW()&&e&&e.T&&e.T.iqk!=null&&!e.boss&&Math.random()<.2){const g=clamp(szMB()+Math.floor(Math.random()*3),1,22),k=Math.random()<.65?'o':'h';addMat(k,g,1);floatTxt(e.x,e.y-1.4,`+${matName(k,g)}`,'#70b0ff')}}catch(x){}return r}}
// ── the crystal vein: mine it once a day for high crystal ore (grade 13-15); the 5 ore of the vein feed the city forge
function openSkqForge(){const s=skqS();if(s.fd===S.day){toast('สายแร่ผลึกยังไม่ก่อตัวใหม่ พรุ่งนี้ค่อยขุด','war');return}s.fd=S.day;const n1=ri(4,7),n2=ri(2,4),n3=Math.random()<.5?ri(1,2):0;addMat('o',szMT()-2,n1);addMat('o',szMT()-1,n2);if(n3)addMat('o',szMT(),n3);
 banner('สายแร่ผลึกน้ำแข็ง',`${matName('o',szMT()-2)} ×${n1} · ${matName('o',szMT()-1)} ×${n2}${n3?` · ${matName('o',szMT())} ×${n3}`:''}`,'#8ad4ff',3,1);sparks(PL.x,PL.y-1,'#c8ecff',40,1,4);shake(4);save()}


function openSkqGate(){modal(headH('冰',SKQN,'แดนพิเศษแห่งป่าผลึกดาวฟ้า','#8ad4ff')+`<p>ประตูน้ำแข็งพ่นไอเย็นจนลมหายใจกลายเป็นเกล็ด ข้างในคือ<b style="color:#a0e0ff">ถ้ำผลึกน้ำแข็ง</b>ทั้งผืน เป็น<b style="color:#c8ecff">เขาวงกต</b> กำแพงน้ำแข็งบางเหาะกระบี่ข้ามได้ แต่<b style="color:#6aa8ff">กำแพงน้ำแข็งลึก</b>ไม่มีสิ่งใดผ่าน <b style="color:#e0f6ff">พื้นน้ำค้างแข็ง</b>กัดกินโลหิต มี<b style="color:#8ad4ff">สายแร่ผลึก</b>ขั้นสูงและบ่อน้ำแข็งบำเพ็ญ</p><p>ใจกลางถ้ำถูก<b style="color:#c8ecff">ผนึกน้ำแข็ง</b>ไว้ ต้องหมุน<b style="color:#ffffff">กระจกแสงทั้ง 4</b> ให้ส่องแสงเข้าใจกลาง ผนึกจึงจะแตก และ<b style="color:#6ac0ff">${SKQBT.n}</b>จะตื่น</p><p style="opacity:.8">ว่ากันว่าในกำแพงน้ำแข็งมีสถานที่ลับซ่อนอยู่ มองหาประกายเกล็ดหิมะลอยวน</p><button class="go" data-a="skqgo">เข้าสู่ถ้ำ</button>`)}
{const _ax=actX;actX=function(k,v,x){if(k==='skqgo'){skqEnter();return true}if(k==='mxd'&&v==='skq'&&!window.MX_MAIN){skqTest();return true}
  if(k==='skqm'){skqMirTurn(+v);return true}


 return _ax.apply(this,arguments)}}
// ── monsters drawn live; u = a tenth of the body, origin at the feet, facing right (shapes from the volcano, recut in ice)
function skqCrack(pts,w){ctx.save();ctx.globalCompositeOperation='lighter';ctx.strokeStyle='#308aff';ctx.lineWidth=w;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)ctx.lineTo(pts[i],pts[i+1]);ctx.stroke();ctx.restore()}
const SKQD=[
 // 0 ice crystal lizard
 (u,t,ph,mv)=>{const w=Math.sin(t*(mv?10:2)+ph),b=-u*2.4;ctx.fillStyle='#10163a';for(const[lx,s]of[[-u*4,1],[-u*1.5,-1],[u*2.5,-1],[u*4.5,1]]){ctx.save();ctx.translate(lx,b+u*1);ctx.rotate(w*s*.5);ctx.fillRect(-u*.5,0,u*1,u*1.8);ctx.restore()}
  ctx.fillStyle='#1a34b8';ctx.beginPath();ctx.moveTo(-u*5,b);ctx.quadraticCurveTo(-u*10,b+w*u*2,-u*13,b-u*1+w*u*3);ctx.quadraticCurveTo(-u*9,b+u*1.6,-u*4,b+u*1.4);ctx.fill();
  ctx.beginPath();ctx.ellipse(0,b,u*6,u*2.1,0,0,6.283);ctx.fill();ctx.fillStyle='#1e50d8';ctx.beginPath();ctx.ellipse(u*6.5,b-u*.6,u*2.4,u*1.5,-.15,0,6.283);ctx.fill();ctx.fillStyle='#101c5a';ctx.beginPath();ctx.ellipse(0,b+u*1,u*5,u*.8,0,0,6.283);ctx.fill();
  ctx.save();ctx.globalCompositeOperation='lighter';for(let i=0;i<7;i++){const x=u*(4-i*1.6),y=b-u*1.8+Math.sin(i+t*4)*u*.2;glowDot(x,y,u*(.9-i*.06),'#40d0ff',.8)}glowDot(u*7.4,b-u*1.1,u*.6,'#a0f0ff',1);ctx.restore()},
 // 1 ice wolf
 (u,t,ph,mv)=>{const run=mv?Math.sin(t*12+ph):Math.sin(t*2+ph)*.2,b=-u*5;ctx.strokeStyle='#26222a';ctx.lineWidth=u*1.2;ctx.lineCap='round';for(const[lx,s]of[[-u*4,1],[-u*2.5,-1],[u*3,-1],[u*4.5,1]]){ctx.beginPath();ctx.moveTo(lx,b+u*1);ctx.lineTo(lx+run*s*u*1.6,-u*.2);ctx.stroke()}
  ctx.fillStyle='#34303a';ctx.beginPath();ctx.ellipse(0,b,u*6,u*2.6,0,0,6.283);ctx.fill();ctx.beginPath();ctx.moveTo(-u*5,b-u);ctx.quadraticCurveTo(-u*9,b-u*3-run*u,-u*10,b-u*1);ctx.quadraticCurveTo(-u*8,b,-u*5,b+u);ctx.fill();
  ctx.fillStyle='#423e4a';ctx.beginPath();ctx.moveTo(u*4,b-u*2);ctx.lineTo(u*9,b-u*1.4);ctx.lineTo(u*9.5,b);ctx.lineTo(u*5,b+u*1.2);ctx.closePath();ctx.fill();ctx.beginPath();ctx.moveTo(u*5,b-u*2);ctx.lineTo(u*5.6,b-u*4);ctx.lineTo(u*6.6,b-u*2);ctx.fill();
  skqCrack([-u*3,b-u*.6,-u*1,b+u*.4,u*1,b-u*.8,u*3,b+u*.2],Math.max(1,u*.35));ctx.save();ctx.globalCompositeOperation='lighter';for(let i=0;i<6;i++){const q=(t*1.4+i/6)%1;glowDot(u*(3-i*1.4),b-u*(2.4+q*3),u*(1-q)*.9+1,'#307aff',.8*(1-q))}glowDot(u*7.6,b-u*1,u*.55,'#60e0ff',1);ctx.restore()},
 // 2 ice crystal golem
 (u,t,ph,mv)=>{const s=Math.sin(t*(mv?6:1.5)+ph)*u*.5,b=0;ctx.fillStyle='#24202a';ctx.fillRect(-u*3.6,b-u*4+Math.abs(s),u*2.6,u*4);ctx.fillRect(u*1,b-u*4+Math.abs(-s),u*2.6,u*4);
  ctx.fillStyle='#36323e';ctx.beginPath();ctx.moveTo(-u*5,b-u*4);ctx.lineTo(-u*5.5,b-u*11);ctx.lineTo(-u*2,b-u*13);ctx.lineTo(u*3,b-u*12.5);ctx.lineTo(u*5.5,b-u*10);ctx.lineTo(u*5,b-u*4);ctx.closePath();ctx.fill();
  ctx.fillStyle='#28242e';ctx.fillRect(-u*8,b-u*11.5+s,u*3,u*7);ctx.fillRect(u*5,b-u*11.5-s,u*3,u*7);ctx.fillStyle='#403c4a';ctx.fillRect(-u*8.4,b-u*5+s,u*3.8,u*2.6);ctx.fillRect(u*4.6,b-u*5-s,u*3.8,u*2.6);
  ctx.fillStyle='#3e3a46';ctx.fillRect(-u*1.8,b-u*16,u*4,u*3.4);skqCrack([-u*4,b-u*10,-u*1.5,b-u*8,u*.5,b-u*9.6,u*3.5,b-u*6.5],Math.max(1,u*.5));skqCrack([-u*7,b-u*9+s,-u*6,b-u*6+s],Math.max(1,u*.4));
  ctx.save();ctx.globalCompositeOperation='lighter';glowDot(0,b-u*8.5,u*2.6,'#2a7aff',.7+.2*Math.sin(t*3+ph));glowDot(-u*.5,b-u*14.6,u*.5,'#60e0ff',1);glowDot(u*1.2,b-u*14.6,u*.5,'#60e0ff',1);ctx.restore()},
 // 3 star snow bird
 (u,t,ph)=>{const b=-u*9-Math.sin(t*2.4+ph)*u*1.5,f=Math.sin(t*9+ph);ctx.save();ctx.globalCompositeOperation='lighter';for(let i=0;i<8;i++){const q=i/8;glowDot(-u*(4+q*9),b+Math.sin(t*5+i)*u*.8,u*(1.8-q*1.4),q<.4?'#40d0ff':'#205aff',.75*(1-q))}
  ctx.fillStyle='rgba(40,140,255,.85)';for(const s of[1,-1]){ctx.beginPath();ctx.moveTo(-u*1,b);ctx.quadraticCurveTo(-u*2,b-u*7*f*s,-u*7,b-u*6*f*s-u*1);ctx.quadraticCurveTo(-u*3,b-u*2*f*s,u*1,b);ctx.fill()}
  ctx.fillStyle='#60d0ff';ctx.beginPath();ctx.ellipse(0,b,u*3.6,u*1.6,0,0,6.283);ctx.fill();ctx.beginPath();ctx.ellipse(u*3.6,b-u*.8,u*1.4,u*1.1,0,0,6.283);ctx.fill();ctx.fillStyle='#d0f6ff';ctx.beginPath();ctx.moveTo(u*4.8,b-u*.9);ctx.lineTo(u*6.4,b-u*.5);ctx.lineTo(u*4.8,b-u*.2);ctx.fill();glowDot(0,b,u*5,'#308aff',.45);ctx.restore()},
 // 4 freezing mist wraith
 (u,t,ph)=>{const b=-u*7-Math.sin(t*1.8+ph)*u;ctx.save();for(let i=0;i<7;i++){const q=i/7;stGlow(Math.sin(t*2+i+ph)*u*1.5*q-u*q*2,b+u*q*6,u*(4.2-q*2.6),'rgba(80,230,200,.8)',.55*(1-q*.6))}
  ctx.globalCompositeOperation='lighter';stGlow(0,b-u*.5,u*3,'rgba(140,255,240,1)',.45);ctx.globalCompositeOperation='source-over';ctx.fillStyle='#08201a';ctx.beginPath();ctx.ellipse(-u*1,b-u*.8,u*.55,u*.9,0,0,6.283);ctx.ellipse(u*1.2,b-u*.8,u*.55,u*.9,0,0,6.283);ctx.fill();ctx.fillStyle='#90ffff';ctx.fillRect(-u*1.15,b-u,u*.3,u*.3);ctx.fillRect(u*1.05,b-u,u*.3,u*.3);ctx.restore()}];
function skqFoeDraw(e,t){const T=e.T,k=T.iqk,z=TZ(),X=sx(e.x),Y=sy(e.y)+.35*z,sc=e.king?2.6:e.lord?1.6:e.chief?1.4:1;if(X<-z*10||X>cw+z*10||Y<-z*4||Y>ch+z*14)return;const u=z*.19*sc,ph=(e.id||e.x*7)%6.283;
 if(k<3){ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(X,Y,u*6,u*1.5,0,0,6.283);ctx.fill()}const lx=e.lunge>0?(PL.x-e.x)*.15*z:0,ly=e.lunge>0?(PL.y-e.y)*.15*z:0;
 ctx.save();ctx.translate(X+lx,Y+ly);if(e.fl)ctx.scale(-1,1);SKQD[k](u,t,ph,!!e.moving);ctx.restore();
 if(e.king){ctx.save();ctx.globalCompositeOperation='lighter';stGlow(X,Y-u*5,u*16,'rgba(60,190,255,1)',.25+.1*Math.sin(t*4));ctx.fillStyle='#8ae0ff';ctx.font=`bold ${u*3}px "Noto Serif TC",serif`;ctx.textAlign='center';ctx.fillText('王',X,Y-u*10);ctx.restore()}
 if(e.flash>0){ctx.save();ctx.globalCompositeOperation='lighter';stGlow(X,Y-u*5,u*9,'rgba(255,255,255,1)',e.flash*4);ctx.restore()}if(e.frozen>0){ctx.save();ctx.globalCompositeOperation='lighter';stGlow(X,Y-u*5,u*9,'rgba(160,224,255,1)',.6);ctx.restore()}}
// ── the boss: a giant of blue ice plates, a frozen star core, a crown of ice; arms move with each skill, rage below 40% freezes the cave
const SKQBP=[{L:2.7,R:-2.7,lean:-.06,T:1.2},{L:.35,R:-1.55,lean:.1,T:1.1},{L:2.2,R:-2.2,lean:.16,T:1.3,slam:1},{L:1.45,R:-1.45,lean:0,T:.9}];
function skqBossPose(e,t){let L=.28+Math.sin(t*1.3)*.08,R=-.28-Math.sin(t*1.3+1)*.08,lean=0,sq=0;const i=e.skA,P=SKQBP[i];if(P&&e.skS){const q=(performance.now()/1000-e.skS)/P.T;if(q>=0&&q<1.5){let k=q<1?Math.min(1,q*2.2):1-(q-1)/.5;k=Math.max(0,k);let pL=P.L,pR=P.R;if(P.slam&&q>=.85&&q<1.2){pL=-.15;pR=.15}L+=(pL-L)*k;R+=(pR-R)*k;lean=P.lean*k;if(P.slam&&q>.85&&q<1.05)sq=.06}}return{L,R,lean,sq}}
function skqArm(x,y,a,u,s,rage){ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.fillStyle='#26222c';ctx.beginPath();ctx.moveTo(-u*1.3,0);ctx.lineTo(u*1.3,0);ctx.lineTo(u*1.1,u*5.2);ctx.lineTo(-u*1.1,u*5.2);ctx.closePath();ctx.fill();ctx.fillStyle='#36323e';ctx.beginPath();ctx.moveTo(-u*1.1,u*5);ctx.lineTo(u*1.1,u*5);ctx.lineTo(u*1,u*9.4);ctx.lineTo(-u*1,u*9.4);ctx.fill();
 ctx.fillStyle='#403c4a';ctx.beginPath();ctx.ellipse(0,u*10.4,u*1.9,u*1.7,0,0,6.283);ctx.fill();ctx.fillStyle='#24202a';ctx.beginPath();ctx.ellipse(-s*u*.4,u*1,u*1.9,u*1.5,0,0,6.283);ctx.fill();
 skqCrack([0,u*1.5,s*u*.4,u*4,-s*u*.3,u*7,0,u*9.6],Math.max(1.5,u*.28));ctx.save();ctx.globalCompositeOperation='lighter';glowDot(0,u*10.4,u*(rage?3:2),rage?'#80e0ff':'#308aff',rage?.8:.5);ctx.restore();ctx.restore()}
function skqBossDraw(e,t){const z=TZ(),X=sx(e.x),Y=sy(e.y)+.35*z;if(X<-z*24||X>cw+z*24||Y<-z*4||Y>ch+z*30)return;const u=z*.62,po=skqBossPose(e,t),rage=!!e.skqRage,br=Math.sin(t*2)*u*.15;
 ctx.save();ctx.fillStyle='rgba(0,0,0,.4)';ctx.beginPath();ctx.ellipse(X,Y,u*9,u*2.4,0,0,6.283);ctx.fill();
 if(e.skS&&performance.now()/1000-e.skS<1.3){const q=(performance.now()/1000-e.skS)/1.3;ctx.save();ctx.translate(X,Y);ctx.scale(1,.42);ctx.globalCompositeOperation='lighter';ctx.strokeStyle=`rgba(70,${rage?220:140},255,${.7*(1-q*.5)})`;ctx.lineWidth=3;for(const r of[11,8.5]){ctx.beginPath();ctx.arc(0,0,u*r,t*.8,t*.8+6.283*Math.min(1,q*1.6));ctx.stroke()}
  ctx.fillStyle=`rgba(120,200,255,${.6*(1-q*.5)})`;ctx.font=`bold ${u*1.8}px "Noto Serif TC",serif`;ctx.textAlign='center';ctx.textBaseline='middle';for(let k=0;k<8;k++){const a=k/8*6.283+t;ctx.fillText('冰凍寒霜星雪封天'[k],Math.cos(a)*u*9.8,Math.sin(a)*u*9.8)}ctx.restore()}
 if(rage){ctx.save();ctx.globalCompositeOperation='lighter';for(let i=0;i<10;i++){const q=(t*1.2+i/10)%1,a=i*.63;glowDot(X+Math.cos(a)*u*6*(1-q*.4),Y-u*(3+q*15),u*(2.6-q*1.8),'#206aff',.55*(1-q))}ctx.restore()}
 ctx.translate(X,Y);if(e.fl)ctx.scale(-1,1);ctx.rotate(po.lean);ctx.scale(1+po.sq,1-po.sq);
 ctx.fillStyle='#1e1a24';ctx.beginPath();ctx.moveTo(-u*5,0);ctx.lineTo(-u*5.6,-u*6);ctx.lineTo(-u*1.2,-u*6.5);ctx.lineTo(-u*1.4,0);ctx.closePath();ctx.fill();ctx.beginPath();ctx.moveTo(u*1.4,0);ctx.lineTo(u*1.2,-u*6.5);ctx.lineTo(u*5.6,-u*6);ctx.lineTo(u*5,0);ctx.closePath();ctx.fill();
 ctx.fillStyle='#322e3a';ctx.fillRect(-u*6.2,-u*1.2,u*5.4,u*1.2);ctx.fillRect(u*.8,-u*1.2,u*5.4,u*1.2);skqCrack([-u*3.4,-u*.8,-u*3,-u*3.4,-u*3.8,-u*5.6],Math.max(1.5,u*.25));skqCrack([u*3.4,-u*.8,u*3,-u*3.4,u*3.8,-u*5.6],Math.max(1.5,u*.25));
 const SY=-u*13.4+br;skqArm(-u*6.2,SY,po.L,u,-1,rage);
 ctx.fillStyle='#28242e';ctx.beginPath();ctx.moveTo(-u*4.4,-u*6);ctx.lineTo(-u*7.2,-u*12+br);ctx.lineTo(-u*5,-u*15.6+br);ctx.lineTo(0,-u*16.6+br);ctx.lineTo(u*5,-u*15.6+br);ctx.lineTo(u*7.2,-u*12+br);ctx.lineTo(u*4.4,-u*6);ctx.closePath();ctx.fill();
 ctx.fillStyle='#3e3a46';ctx.beginPath();ctx.moveTo(-u*6.6,-u*12.2+br);ctx.lineTo(-u*4.6,-u*15.2+br);ctx.lineTo(-u*.6,-u*16.2+br);ctx.lineTo(-u*2,-u*11+br);ctx.closePath();ctx.fill();
 for(const[px,py,r]of[[-u*7,-u*13.6,2.4],[u*7,-u*13.6,2.4]]){ctx.fillStyle='#36323e';ctx.beginPath();ctx.ellipse(px,py+br,u*r,u*r*.8,0,0,6.283);ctx.fill();ctx.fillStyle='#16121a';ctx.beginPath();ctx.moveTo(px-u,py-u*1.4+br);ctx.lineTo(px+(px<0?-u*.6:u*.6),py-u*3.2+br);ctx.lineTo(px+u,py-u*1.4+br);ctx.fill()}
 skqCrack([-u*3.8,-u*7,-u*2.4,-u*9.6,-u*3.6,-u*12.4,-u*2,-u*14.6],Math.max(2,u*.32));skqCrack([u*3.6,-u*7.4,u*2.2,-u*10,u*3.8,-u*12.8,u*1.6,-u*15],Math.max(2,u*.32));
 const cp=.8+.2*Math.sin(t*(rage?9:3));ctx.save();ctx.globalCompositeOperation='lighter';glowDot(0,-u*11.2+br,u*(rage?6.4:5)*cp,rage?'#a0f0ff':'#207aff',.85);glowDot(0,-u*11.2+br,u*2,'#ffffff',.7*cp);
 if(e.skS&&performance.now()/1000-e.skS<1.3){const q=(performance.now()/1000-e.skS)/1.3;for(let k=0;k<10;k++){const a=k/10*6.283+t*2,r=u*12*(1-q);glowDot(Math.cos(a)*r,-u*11+Math.sin(a)*r*.6,u*.7,'#70d0ff',.9)}}ctx.restore();
 ctx.fillStyle='#2e2a35';ctx.beginPath();ctx.moveTo(-u*2.6,-u*16+br);ctx.lineTo(-u*3,-u*19.4+br);ctx.lineTo(0,-u*20.6+br);ctx.lineTo(u*3,-u*19.4+br);ctx.lineTo(u*2.6,-u*16+br);ctx.closePath();ctx.fill();
 ctx.fillStyle='#0f1016';for(const s of[-1,1]){ctx.beginPath();ctx.moveTo(s*u*2.4,-u*19+br);ctx.quadraticCurveTo(s*u*5.4,-u*20.5+br,s*u*5,-u*24+br);ctx.quadraticCurveTo(s*u*4,-u*21+br,s*u*1.8,-u*20+br);ctx.fill()}
 ctx.save();ctx.globalCompositeOperation='lighter';const ec=rage?'#ffffff':'#60e0ff';for(const s of[-1,1]){ctx.fillStyle=ec;ctx.beginPath();ctx.moveTo(s*u*.5,-u*18.4+br);ctx.lineTo(s*u*2,-u*18.9+br);ctx.lineTo(s*u*1.8,-u*18.3+br);ctx.fill();glowDot(s*u*1.2,-u*18.6+br,u*1.1,rage?'#2040ff':'#309aff',.8)}
 for(let i=0;i<9;i++){const q=(t*(rage?2.2:1.4)+i/9)%1,x=(i-4)*u*.55+Math.sin(t*4+i)*u*.3;glowDot(x,-u*(20.4+q*(rage?6:4))+br,u*(1.5-q)*1.1,q<.35?'#a0f0ff':'#206aff',.85*(1-q))}ctx.restore();
 skqArm(u*6.2,SY,po.R,u,1,rage);ctx.restore()}
{const _df=drawFoe;drawFoe=function(e,t){if(!e.T||e.T.iqk==null)return _df(e,t);const tf=ctx.getTransform();try{if(e.T.iqk===9)skqBossDraw(e,t);else skqFoeDraw(e,t)}catch(err){console.error(err)}finally{ctx.setTransform(tf);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';ctx.shadowBlur=0}}}
function skqName(n,rage){fxAdd({layer:'s',T:1.8,draw(f,p){ctx.save();ctx.setTransform(DPR,0,0,DPR,0,0);const a=p<.15?p/.15:p>.7?(1-p)/.3:1;ctx.globalAlpha=a;ctx.font=`bold ${Math.min(46,cw/12)}px "Noto Serif TC",Anuphan,serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.shadowColor=rage?'#2a6aff':'#6ac8ff';ctx.shadowBlur=20;ctx.fillStyle='#f0faff';ctx.fillText(n,cw/2,ch*.2);ctx.restore()}})}
function skqBoom(x,y,R){fxAdd({layer:'a',T:.7,draw(f,p){const z=TZ(),X=sx(x),Y=sy(y);ctx.save();ctx.globalCompositeOperation='lighter';glowDot(X,Y-z*.5,z*R*(1+p),'#308aff',.9*(1-p));glowDot(X,Y-z*.5,z*R*.5*(1+p),'#b0f0ff',1-p);ctx.restore()}});sparks(x,y,'#50b0ff',10,1,4)}
function skqBossCast(e){const i=(e.skI=((e.skI|0)+1)%4),rage=!!e.skqRage;e.skA=i;e.skS=performance.now()/1000;skqName(SKQSK[i],rage);const D=rage?1.25:1;
 if(i===0){const n=rage?15:9,pts=[{x:PL.x,y:PL.y}];for(let k=1;k<n;k++){const a=Math.random()*6.283,r=1.5+Math.random()*10;pts.push({x:PL.x+Math.cos(a)*r,y:PL.y+Math.sin(a)*r})}
  pts.forEach((p,k)=>{const T=1.15+k*.07;fxAdd({layer:'g',T:T+.5,draw(f){const z=TZ(),X=sx(p.x),Y=sy(p.y);ctx.save();if(f.t<T){const q=f.t/T;ctx.strokeStyle='rgba(50,110,255,.85)';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(X,Y,z*2.3,z*1.15,0,0,6.283);ctx.stroke();ctx.fillStyle='rgba(40,90,255,.22)';ctx.beginPath();ctx.ellipse(X,Y,z*2.3*q,z*1.15*q,0,0,6.283);ctx.fill();
    if(q>.55){const h=(1-q)/.45;ctx.globalCompositeOperation='lighter';const mx=X+z*10*h,my=Y-z*26*h;ctx.strokeStyle='rgba(90,180,255,.9)';ctx.lineWidth=z*.6;ctx.beginPath();ctx.moveTo(mx,my);ctx.lineTo(mx+z*3,my-z*7);ctx.stroke();glowDot(mx,my,z*1.4,'#70d0ff',1)}}
    if(f.t>=T&&!f.hit){f.hit=1;shake(5);skqBoom(p.x,p.y,2.6);if(hyp(PL.x-p.x,PL.y-p.y)<2.3)hurtMe(e,2*D)}ctx.restore()}})})}
 else if(i===1){const a0=Math.atan2(PL.y-e.y,PL.x-e.x),W=rage?.62:.45,L=24,T=1.1;
  fxAdd({layer:'g',T:T+.9,draw(f){const z=TZ(),X=sx(e.x),Y=sy(e.y);ctx.save();if(f.t<T){ctx.fillStyle=`rgba(40,80,255,${.16+.1*Math.sin(f.t*18)})`;ctx.beginPath();ctx.moveTo(X,Y);ctx.arc(X,Y,z*L,a0-W,a0+W);ctx.closePath();ctx.fill();ctx.strokeStyle='rgba(80,140,255,.8)';ctx.lineWidth=2;ctx.stroke()}
   else{const q=Math.min(1,(f.t-T)/.6);ctx.globalCompositeOperation='lighter';for(let k=0;k<26;k++){const a=a0-W+2*W*(k/25),r=z*L*q*(.85+.15*Math.sin(k*3+f.t*20));glowDot(X+Math.cos(a)*r,Y+Math.sin(a)*r,z*(1.6+Math.sin(k)*.4),k%3?'#207aff':'#70e0ff',.9*(1-Math.max(0,(f.t-T-.5)/.4)))}}
   if(f.t>=T+.2&&!f.hit){f.hit=1;shake(12);const dx=PL.x-e.x,dy=PL.y-e.y,d=hyp(dx,dy);let da=Math.atan2(dy,dx)-a0;da=Math.atan2(Math.sin(da),Math.cos(da));if(d<L&&Math.abs(da)<W)hurtMe(e,2.5*D)}ctx.restore()}})}
 else if(i===2){const rings=rage?[[4.5,13],[13,22]]:[[4.5,15]];rings.forEach(([R0,R1],k)=>{const T=1.3+k*.7;
  fxAdd({layer:'g',T:T+.7,draw(f){const z=TZ(),X=sx(e.x),Y=sy(e.y);ctx.save();if(f.t<T){ctx.fillStyle=`rgba(30,70,255,${.13+.1*Math.sin(f.t*18)})`;ctx.beginPath();ctx.ellipse(X,Y,z*R1,z*R1*.5,0,0,6.283);ctx.ellipse(X,Y,z*R0,z*R0*.5,0,0,6.283,true);ctx.fill('evenodd');ctx.strokeStyle='rgba(80,140,255,.75)';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(X,Y,z*R1,z*R1*.5,0,0,6.283);ctx.stroke()}
    else{const q=(f.t-T)/.7;ctx.globalCompositeOperation='lighter';for(let j=0;j<22;j++){const a=j/22*6.283,r=R0+(R1-R0)*hash2(j,k+1);const px=e.x+Math.cos(a)*r,py=e.y+Math.sin(a)*r*.5*2;glowDot(sx(px),sy(py)-z*q*6,z*(2.2-q*1.5),j%2?'#206aff':'#70d0ff',1-q)}}
    if(f.t>=T&&!f.hit){f.hit=1;shake(16);const d=hyp(PL.x-e.x,PL.y-e.y);if(d>R0&&d<R1){hurtMe(e,2.6*D);skqFreeze(rage?2.2:1.5)}}ctx.restore()}})})}
 else{const n=rage?9:6;for(let k=0;k<n;k++){const T=.7,dl=k*.38;fxAdd({layer:'g',T:T+.6,delay:dl,p:null,draw(f){if(!f.p)f.p={x:PL.x,y:PL.y};const z=TZ(),X=sx(f.p.x),Y=sy(f.p.y);ctx.save();if(f.t<T){ctx.fillStyle=`rgba(40,90,255,${.25+.15*Math.sin(f.t*30)})`;ctx.beginPath();ctx.ellipse(X,Y,z*1.9,z*.95,0,0,6.283);ctx.fill()}
   else{const q=(f.t-T)/.6;ctx.globalCompositeOperation='lighter';const g=ctx.createLinearGradient(0,Y-z*14,0,Y);g.addColorStop(0,'rgba(30,90,255,0)');g.addColorStop(.5,`rgba(50,140,255,${.85*(1-q)})`);g.addColorStop(1,`rgba(170,240,255,${1-q})`);ctx.fillStyle=g;ctx.fillRect(X-z*1.3*(1-q*.5),Y-z*14,z*2.6*(1-q*.5),z*14)}
   if(f.t>=T&&!f.hit){f.hit=1;shake(4);sparks(f.p.x,f.p.y,'#50b0ff',10,1,3);if(hyp(PL.x-f.p.x,PL.y-f.p.y)<1.8){hurtMe(e,1.8*D);if(rage)skqFreeze(.8)}}ctx.restore()}})}}}
// ── tick: props, frost ground, freeze, the ice seal, hidden places, the king, the boss of the heart
let SKQBT0=0;
function skqTick(dt){if(!skqW()||!S||S.p.hp<=0)return;skqProps();const D=S.W.SKQ,O=D.skqo,s=skqS();if(!O)return;
 const v=tAt(SC.t,PL.x|0,PL.y|0);if(v===4&&!PL.ride&&!S.mxGod){SKQBT0+=dt;if(SKQBT0>1){SKQBT0=0;const d=PS.mhp*.02;S.p.hp=Math.max(1,S.p.hp-d);floatTxt(PL.x,PL.y-1.4,'หนาวเหน็บ! -'+nf(d),'#a0e0ff');if(!s.hw){s.hw=1;toast('พื้นน้ำค้างแข็งกัดกินโลหิต · เหาะกระบี่ (飛) เพื่อไม่ให้เท้าแข็ง','war')}}}else SKQBT0=0;
 skqFzTick(dt);skqSealTick(dt);
 O.hid.forEach((h,i)=>{const d=hyp(PL.x-h.x,PL.y-h.y);if(d<8&&!(s.sec>>i&1)){s.sec|=1<<i;const H=SKQH[h.role];let n=0;for(let k=0;k<O.hid.length;k++)if(s.sec>>k&1)n++;banner('ค้นพบสถานที่ลับ',`${H.n} · ${n}/${O.hid.length}`,H.c,3.2,1);log(`ค้นพบสถานที่ลับในถ้ำผลึกน้ำแข็ง: ${H.n}`,'gold');sparks(PL.x,PL.y,H.c,30,1,4);save()}
  if(h.role===4&&d<30&&S.day>=(s.kg[i]|0)&&!SC.foes.some(e=>e.skqK===i+1&&!e.dead)){const e=mkFoe(clamp(WD.SKQ.L1+1,1,wcap('SKQ')),'SKQ',h.x,h.y+1,{king:1,T:SKQKT,name:SKQKT.n});e.skqK=i+1;SC.foes.push(e)}});
 const H=O.heart,dh=hyp(PL.x-H.x,PL.y-H.y);let b=SC.foes.find(e=>e.skqB&&!e.dead);
 if(!b&&dh<90&&s.mir===15&&S.day>=(s.bu|0)){b=mkFoe(clamp(WD.SKQ.L1+2,1,wcap('SKQ')),'SKQ',H.x,H.y,{boss:1,T:SKQBT,name:SKQBT.n});b.skqB=1;b.stun=1e9;b.skqIn=0;b.hx=H.x;b.hy=H.y;if(b.spd)b.spd*=.5;SC.foes.push(b)}
 if(b){if(dh>150&&!b.skqIn)SC.foes=SC.foes.filter(e=>e!==b);const d=hyp(b.x-PL.x,b.y-PL.y);if(!b.skqIn&&d<24){b.skqIn=1;b.stun=0;b.aggro=true;b.skc=2.4;banner(SKQBT.n,'ผู้ใดกล้าทำลายผนึกน้ำแข็งของข้า','#8ad4ff',3,1,1);shake(16);sparks(b.x,b.y-10,'#50b0ff',90,1,8)}
  if(b.skqIn&&!b.skqRage&&b.hp<b.mhp*.4){b.skqRage=1;if(b.spd)b.spd*=1.35;b.skc=Math.min(b.skc,1);banner(SKQBT.n+'คลั่ง!','ทั่วทั้งถ้ำเยือกแข็ง · สกิลรุนแรงขึ้น และพายุหิมะแช่แข็งทุกสิ่ง','#3a8aff',3,1,1);shake(22);skqBoom(b.x,b.y-6,9)}
  if(b.skqIn&&!(b.stun>0)){b.skc-=dt;if(b.skc<=0&&d<36){b.skc=b.skqRage?3+Math.random()*1.2:4.6+Math.random()*1.6;skqBossCast(b)}}}}
{const _u=update;update=function(dt){const r=_u.apply(this,arguments);try{skqTick(dt)}catch(e){console.error(e)}return r}}
{const _bd=bossDown;bossDown=function(e){if(!(skqW()&&e&&(e.skqB||e.skqK)))return _bd.apply(this,arguments);const s=skqS();
 if(e.skqK){s.kg[e.skqK-1]=S.day+3;const c=nearWalk(SC,e.x,e.y+1.5);SC.items.push({k:'chest',x:c.x,y:c.y});banner('ปราบ'+SKQKT.n,'หีบสมบัติในรังน้ำแข็ง',SKQH[4].c,2.6,1);save();return}
 s.bu=S.day+3;for(let k=0;k<4;k++){const c=nearWalk(SC,e.x+(k-1.5)*1.8,e.y+2);SC.items.push({k:'chest',x:c.x,y:c.y})}const got=[];
 try{const g=clamp(Math.max(gOf(e.r)+1,gOf(S.p.r)),1,22),it=mkItem(g,pick(['wpn','arm','acc']));it.pot=Math.max(it.pot||0,4);S.inv.push(it);got.push(it.n)}catch(x){}try{const n=ri(6,10);addMat('o',szMT(),n);got.push(`${matName('o',szMT())} ×${n}`)}catch(x){}
 banner('ปราบ'+SKQBT.n,'ใจกลางถ้ำสงบลง · ราชันย์จะก่อร่างจากน้ำแข็งอีกครั้งในอีก 3 วัน','#70b0ff',4,1);log(`ปราบ${SKQBT.n} ได้รับ ${got.join(', ')}`,'gold');pillar(e.x,e.y,'#80c0ff',3,2);sparks(e.x,e.y-8,'#80c0ff',120,1,12);shake(22);dirty=1;save()}}
{const _cc=clampCam;clampCam=function(snap){const b=skqW()&&SC.foes.find(e=>e.skqB&&!e.dead&&e.skqIn);if(!b)return _cc.apply(this,arguments);const d=hyp(b.x-PL.x,b.y-PL.y);if(d>42)return _cc.apply(this,arguments);
 const k=clamp((42-d)/12,0,1),z=baseZ()*(1-.45*k);cam.z=z;let tx=(PL.x+(b.x-PL.x)*.45*k)*TS,ty=(PL.y+(b.y-8-PL.y)*.6*k)*TS;if(snap){cam.x=tx;cam.y=ty}else{cam.x+=(tx-cam.x)*.2;cam.y+=(ty-cam.y)*.2}}}
// ── enter from the ice gate on ป่าผลึกดาวฟ้า; leave from the gate inside or the corner button
function skqEnter(){if(!S||!SC)return;closeModal&&closeModal();S.skqOn=1;skqReg();if(SC.kind==='world'&&SC.w!=='SKQ')S.skqBack={w:SC.w,x:PL.x,y:PL.y+2};
 const go=()=>{const D=S.W.SKQ;goWorld('SKQ',{x:D.spawn.x,y:D.spawn.y},SKQN);setTimeout(()=>{banner(SKQN,'แดนพิเศษแห่งป่าผลึกดาวฟ้า · เขาวงกตน้ำแข็ง กำแพงลึกไม่มีสิ่งใดผ่าน','#70b0ff',3.5,1);toast('หมุนกระจกแสงทั้ง 4 ให้ส่องเข้าใจกลางถ้ำ เพื่อทำลายผนึกน้ำแข็ง · มองหาประกายเกล็ดหิมะในกำแพงน้ำแข็ง','gold')},1600)};
 if(!S.W.SKQ||S.W.SKQ.skqv!==SKQV)loading(SKQN,'น้ำแข็งก่อตัวเป็นเขาวงกต...',()=>{delete S.W.SKQ;delete WSC.SKQ;delete TERR.SKQ;for(const k in GEO)if(k.startsWith('SKQ:'))delete GEO[k];SKQTO.clear();genWorld('SKQ');go()});else go()}
function skqLeave(){const b=S.skqBack;if(b&&WD[b.w]&&S.W[b.w])goWorld(b.w,{x:b.x,y:b.y});else if(S.W.SKY){const p=S.W.SKY.skqp||S.W.SKY.spawn;goWorld('SKY',{x:p.x,y:p.y+2})}else{const D=S.W.m;goWorld('m',{x:D.spawn.x,y:D.spawn.y})}}
function skqTest(){S.skyOn=1;skyReg();if(!S.W.SKY||S.W.SKY.skv!==SKV){delete S.W.SKY;delete WSC.SKY;delete TERR.SKY;for(const k in GEO)if(k.startsWith('SKY:'))delete GEO[k];genWorld('SKY')}const D=S.W.SKY;if(!D.skqp)D.skqp={x:SKI[2].x-59.5,y:SKI[2].y-39.5};
 if(SC.w!=='SKQ')S.skqBack=SC.w==='SKY'&&SC.kind==='world'?{w:'SKY',x:PL.x,y:PL.y}:{w:'SKY',x:D.skqp.x,y:D.skqp.y+2};if(SC.w!=='SKY'&&SC.w!=='SKQ'&&SC.kind==='world')S.skyBack={w:SC.w,x:PL.x,y:PL.y};skqEnter()}
{const _i=iwxBtn;iwxBtn=function(){_i.apply(this,arguments);const b=document.getElementById('iwx');if(!b)return;
 if(!b._skqh){b._skqh=1;b.addEventListener('click',e=>{if(b._m==='skq'){e.stopImmediatePropagation();closeModal();skqLeave()}},true)}
 if(skqW()){if(b._m!=='skq'){b._m='skq';b.style.display='block';b.textContent='⟲ ออกจาก'+SKQN}}else if(b._m==='skq'){b._m=null;b.style.display='none'}}}
{const _mp=mxPanel;mxPanel=function(){_mp.apply(this,arguments);try{const el=document.getElementById('mxdemo');if(el&&!el.querySelector('[data-a="mxd:skq"]')){const b=document.createElement('button');b.dataset.a='mxd:skq';b.textContent='冰 เข้าถ้ำผลึกน้ำแข็ง (ทดสอบ)';b.style.cssText='font:600 13px Anuphan,sans-serif;padding:7px 10px;border-radius:8px;border:1px solid #8ad4ff;background:rgba(12,30,60,.88);color:#e0f0ff;text-align:left;cursor:pointer';el.appendChild(b)}}catch(e){}}}
setTimeout(()=>{if(window.__G)Object.assign(window.__G,{skqEnter,skqLeave,skqTest,skqBossCast,skqS,skqMirTurn,walkableX:(sc,x,y)=>walkable(sc,x,y)})},0);

// ── freeze: the player is locked in a block of ice for a moment (ice king skills, rage storm)
let SKQFZ=null;
function skqFreeze(sec){if(S.mxGod)return;if(!SKQFZ)SKQFZ={x:PL.x,y:PL.y,t:0};SKQFZ.t=Math.max(SKQFZ.t,sec);PL.path=null;PL.dest=null;floatTxt(PL.x,PL.y-2,'ถูกแช่แข็ง!','#c8ecff');sparks(PL.x,PL.y-1,'#e0f6ff',24,1,3)}
function skqFzTick(dt){if(!SKQFZ)return;SKQFZ.t-=dt;if(SKQFZ.t<=0||!skqW()){SKQFZ=null;return}PL.x=SKQFZ.x;PL.y=SKQFZ.y;PL.path=null;PL.dest=null}
function skqFzDraw(t){if(!SKQFZ)return;const z=TZ(),X=sx(PL.x),Y=sy(PL.y);ctx.save();ctx.globalAlpha=.55;ctx.fillStyle='#a8dcff';ctx.beginPath();ctx.moveTo(X-z*1.1,Y+z*.2);ctx.lineTo(X-z*1.3,Y-z*2.2);ctx.lineTo(X-z*.3,Y-z*3.1);ctx.lineTo(X+z*1,Y-z*2.6);ctx.lineTo(X+z*1.2,Y);ctx.closePath();ctx.fill();
 ctx.globalAlpha=.9;ctx.strokeStyle='#f0faff';ctx.lineWidth=1.5;ctx.stroke();ctx.beginPath();ctx.moveTo(X-z*.8,Y-z*2);ctx.lineTo(X-z*.2,Y-z*2.8);ctx.stroke();ctx.restore()}
// ── the ice seal on the heart and the 4 light mirrors: each must be turned (8 directions) until its beam points into the heart
const SKQSR=46;
function skqMA(){const s=skqS(),O=S.W.SKQ&&S.W.SKQ.skqo;if(!O||!O.mir)return null;if(!s.ma||s.ma.length!==O.mir.length){s.ma=O.mir.map((m,i)=>(skqMOK(i)+2+((i*3)%5))%8)}return s.ma}
function skqMOK(i){const O=S.W.SKQ.skqo,m=O.mir[i],H=O.heart;return((Math.round(Math.atan2(H.y-m.y,H.x-m.x)/(Math.PI/4))%8)+8)%8}
function skqMirTurn(i){const s=skqS(),ma=skqMA();if(!ma)return;if(s.mir>>i&1){toast('กระจกนี้ส่องแสงเข้าใจกลางถ้ำแล้ว','gold');return}ma[i]=(ma[i]+1)%8;sparks(PL.x,PL.y-1,'#e0f6ff',10,1,2);
 if(ma[i]===skqMOK(i)){s.mir|=1<<i;let n=0;for(let k=0;k<4;k++)if(s.mir>>k&1)n++;shake(8);if(n<4)banner('กระจกแสงส่องเข้าใจกลาง',`ผนึกน้ำแข็งร้าว ${n}/4`,'#c8ecff',3,1);else{banner('ผนึกน้ำแข็งแตกสลาย!',`ใจกลางถ้ำเปิดออก · ${SKQBT.n}กำลังตื่น`,'#8ad4ff',4,1);shake(20)}log(`กระจกแสงในถ้ำผลึกน้ำแข็ง ${n}/4`,'gold')}save()}
function skqMirDraw(o,t){const z=TZ(),X=sx(o.x),Y=sy(o.y),ma=skqMA();if(!ma)return;const s=skqS(),lit=s.mir>>o.i&1,a=ma[o.i]*Math.PI/4;
 if(X>-z*30&&X<cw+z*30&&Y>-z*30&&Y<ch+z*30&&!lit){ctx.save();ctx.globalCompositeOperation='lighter';const L=18;for(let k=0;k<14;k++){const q=k/14;glowDot(X+Math.cos(a)*z*L*q,Y-z*2+Math.sin(a)*z*L*q,z*(.7-q*.4),'#c8ecff',.5*(1-q))}ctx.restore()}
 if(X<-z*6||X>cw+z*6||Y<-z*8||Y>ch+z*3)return;ctx.save();ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(X,Y,z*1.6,z*.5,0,0,6.283);ctx.fill();
 ctx.fillStyle='#2a3a5a';ctx.fillRect(X-z*.25,Y-z*2,z*.5,z*2);ctx.fillStyle='#3a5a8a';ctx.beginPath();ctx.ellipse(X,Y-z*.15,z*1.1,z*.35,0,0,6.283);ctx.fill();
 ctx.translate(X,Y-z*2.4);ctx.scale(Math.cos(a)*.6+(Math.cos(a)>=0?.4:-.4),1);ctx.fillStyle='#5a7aa8';ctx.beginPath();ctx.ellipse(0,0,z*1.05,z*1.35,0,0,6.283);ctx.fill();ctx.fillStyle=lit?'#f0faff':'#a8d8ff';ctx.beginPath();ctx.ellipse(0,0,z*.85,z*1.15,0,0,6.283);ctx.fill();
 ctx.fillStyle='rgba(255,255,255,.7)';ctx.fillRect(-z*.4,-z*.8,z*.15,z*1);ctx.setTransform(ctx.getTransform());ctx.restore();
 ctx.save();ctx.globalCompositeOperation='lighter';glowDot(X,Y-z*2.4,z*(lit?3:1.6),lit?'#e0f6ff':'#6ac8ff',lit?.6+.2*Math.sin(t*3):.35);ctx.restore()}
function skqSealDraw(t){const O=S.W.SKQ&&S.W.SKQ.skqo;if(!O||!O.mir)return;const s=skqS(),H=O.heart,z=TZ(),HX=sx(H.x),HY=sy(H.y);
 ctx.save();ctx.globalCompositeOperation='lighter';O.mir.forEach((m,i)=>{if(!(s.mir>>i&1))return;const MX=sx(m.x),MY=sy(m.y)-z*2.4;const lg=ctx.createLinearGradient(MX,MY,HX,HY-z*3);lg.addColorStop(0,'rgba(220,244,255,.75)');lg.addColorStop(1,'rgba(140,210,255,.35)');ctx.strokeStyle=lg;ctx.lineWidth=z*(.5+.15*Math.sin(t*4+i));ctx.beginPath();ctx.moveTo(MX,MY);ctx.lineTo(HX,HY-z*3);ctx.stroke();ctx.lineWidth=z*.15;ctx.strokeStyle='rgba(255,255,255,.9)';ctx.stroke()});ctx.restore();
 if(s.mir===15)return;if(hyp(PL.x-H.x,PL.y-H.y)>SKQSR+70)return;let n=0;for(let k=0;k<4;k++)if(s.mir>>k&1)n++;
 ctx.save();ctx.translate(HX,HY);const R=SKQSR*z;ctx.globalCompositeOperation='lighter';ctx.strokeStyle=`rgba(160,220,255,${.45+.15*Math.sin(t*2)})`;ctx.lineWidth=z*.6;ctx.beginPath();ctx.arc(0,0,R,0,6.283);ctx.stroke();ctx.lineWidth=z*.2;ctx.beginPath();ctx.arc(0,0,R*.97,0,6.283);ctx.stroke();
 for(let k=0;k<120;k++){const a=k/120*6.283,h=(3+hash2(k,3)*4)*z;ctx.fillStyle=`rgba(200,236,255,${.25+.2*hash2(k,9)})`;ctx.beginPath();ctx.moveTo(Math.cos(a)*R-z*.8,Math.sin(a)*R);ctx.lineTo(Math.cos(a)*R,Math.sin(a)*R-h);ctx.lineTo(Math.cos(a)*R+z*.8,Math.sin(a)*R);ctx.fill()}ctx.restore();
 ctx.save();ctx.globalCompositeOperation='lighter';glowDot(HX,HY-z*3,z*8,'#6ac8ff',.35+.1*Math.sin(t*1.5));ctx.fillStyle='rgba(230,248,255,.85)';ctx.font=`bold ${z*3}px "Noto Serif TC",serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('封',HX,HY-z*3);ctx.font=`600 ${z*1.1}px Anuphan,sans-serif`;ctx.fillText(`ผนึกน้ำแข็ง · กระจกแสง ${n}/4`,HX,HY+z*2);ctx.restore()}
let SKQSW=0;
function skqSealTick(dt){const O=S.W.SKQ.skqo,s=skqS();if(!O||!O.mir||s.mir===15||S.mxGod)return;const H=O.heart,dx=PL.x-H.x,dy=PL.y-H.y,d=hyp(dx,dy);SKQSW-=dt;if(d<SKQSR){const k=(SKQSR+.6)/Math.max(d,.01);PL.x=H.x+dx*k;PL.y=H.y+dy*k;PL.path=null;PL.dest=null;if(SKQSW<=0){SKQSW=4;let n=0;for(let q=0;q<4;q++)if(s.mir>>q&1)n++;toast(`ผนึกน้ำแข็งขวางทาง · หมุนกระจกแสงให้ส่องเข้าใจกลาง (${n}/4)`,'war')}}}
