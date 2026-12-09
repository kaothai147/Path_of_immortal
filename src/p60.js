// ═════════════ ภูเขาไฟดาวแดง: the special zone of ดินแดนดาวแคระแดง (SKI[3]) — a whole world map ('SKR').
// ash plains you can walk, scorched ground that burns your feet, lava rivers and volcanic ranges only a flying sword
// crosses, a great crater in the middle where อสูรเพลิงดาวยักษ์ sleeps, an ancient forge, lava pools and hidden places.
const SKRN='ภูเขาไฟดาวแดง',SKRV=1;
const skrW=()=>!!(SC&&SC.w==='SKR'&&SC.kind==='world');
const skrS=()=>S.skr||(S.skr={sec:0,st:0,sw:0,eg:{},gr:{},kg:{},got:[],gd:-1,bu:0,fd:-1,fn:0});
const SKRK=[
 {n:'ซาลาแมนเดอร์ลาวา',c:'#ff7a3a',hp:1.3,at:1.6,df:1.2,sp:'wolf'},
 {n:'หมาป่าเถ้าถ่าน',c:'#ffb070',hp:1.1,at:1.8,df:1,sp:'wolf'},
 {n:'โกเลมหินภูเขาไฟ',c:'#ff5a2a',hp:2.4,at:1.3,df:2,sp:'ape'},
 {n:'นกเพลิงดารา',c:'#ffd04a',hp:.9,at:1.7,df:.9,sp:'bird',rng:1},
 {n:'ภูตควันกำมะถัน',c:'#d8ff6a',hp:.9,at:1.5,df:.8,sp:'ape',rng:1}];
const SKRT=SKRK.map((k,i)=>({n:k.n,sp:k.sp,pal:[k.c,'#140806'],hp:k.hp,at:k.at,df:k.df,rng:k.rng?1:0,rvk:i}));
const SKRBT={n:'อสูรเพลิงดาวยักษ์',sp:'ape',pal:['#ff6a2a','#140806'],hp:10,at:1.8,df:1.7,rvk:9};
const SKRKT={n:'ราชาซาลาแมนเดอร์',sp:'wolf',pal:['#ffcf4a','#140806'],hp:2.6,at:2.1,df:1.5,rvk:0};
const SKRH=[{n:'ศิลาจารึกเพลิง',c:'#ff9a5a'},{n:'ไข่หงส์เพลิง',c:'#ffd04a'},{n:'บ่อลาวาลับ',c:'#ffb050'},{n:'ซากช่างหลอมโบราณ',c:'#e8c8b0'},{n:'รังราชาซาลาแมนเดอร์',c:'#ffcf4a'},{n:'ทั่งศักดิ์สิทธิ์',c:'#fff0c0'}];
const SKRSK=['ฝนอุกกาบาตเพลิงดาว','คลื่นลาวาทะลักฟ้า','ปล่องภูเขาไฟระเบิด','เสาเพลิงไล่ล่า'];
function skrReg(){if(!WD.SKR||WD.SKR.src!==S)WD.SKR={src:S,n:SKRN,g:'炎',L0:Lof(31,4),L1:Lof(31,9),nC:0,nS:0,one:1,base:'m',nci:[0],nsi:[0]};FOE.SKR=SKRT;SEAFOE.SKR=[SKRT[3],SKRT[4]];OPAL.SKR=MXENC;S.unlocked.SKR=1}
{const _r=regStars;regStars=function(){_r.apply(this,arguments);if(S&&S.skrOn)skrReg()}}
{const _g=geo;geo=function(w){const G=_g(w);if(w==='SKR'&&!G.skrd){G.skrd=1;G.cont[0].name=SKRN;G.lm=G.lm.filter(m=>!G.isl.includes(m));G.isl=[]}return G}}
// terrain: 3 ash plain, 4 scorched (burns), 5 rocky hills, 6/7 volcanic range (fly), 1 lava (fly), 8 fire crystal
{const _b=baseAt;baseAt=function(w,x,y){const v=_b(w,x,y);if(w!=='SKR'||v<=2)return v;const G=geo(w),c=G.cont[0],r=hyp(x-c.x,y-c.y);
 if(r<26)return 3;if(r<34)return 1;if(r<70)return r<54?7:6;
 if(r>90&&Math.abs(fbm(G.n4,x/150+9,y/150+3,3)-.5)<.016)return 1;
 const d=fbm(G.n2,x/85+3,y/85+5,4)+(fbm(G.n4,x/18,y/18,2)-.5)*.08;if(d>.6)return 6;if(d>.55)return 5;
 if(fbm(G.n4,x/45+2,y/45+7,2)>.57)return 4;return v===8?8:3}}
{const _sd=spawnDun;spawnDun=function(w){if(w==='SKR')return;return _sd.apply(this,arguments)}}
{const _gw=genWorld;genWorld=function(w){const r=_gw.apply(this,arguments);if(w!=='SKR')return r;const D=S.W.SKR,G=geo(w),c=G.cont[0];D.duns=[];
 let sp={x:c.x,y:c.y+c.ry*.6};for(let q=.86;q>.3;q-=.02){const x=c.x,y=c.y+c.ry*q;if(geoAt(w,x,y).e<.8&&baseAt(w,x|0,y|0)===3){sp={x:(x|0)+.5,y:(y|0)+.5};break}}D.spawn=sp;D.plat={x:sp.x,y:sp.y-6};
 let s=(S.seed^0x7e11)>>>0;const rr=()=>(s=(s*1664525+1013904223)>>>0)/4294967296;const inC=(emax)=>{for(let k=0;k<400;k++){const a=rr()*6.283,q=Math.sqrt(rr())*emax,x=c.x+Math.cos(a)*q*c.rx,y=c.y+Math.sin(a)*q*c.ry;if(geoAt(w,x,y).e<.95)return{x:Math.floor(x)+.5,y:Math.floor(y)+.5}}return{x:c.x,y:c.y}};
 const O={heart:{x:Math.floor(c.x)+.5,y:Math.floor(c.y)+.5},pools:[],hid:[],res:[],dig:[],forge:null},far=(p,L,d)=>L.every(o=>hyp(o.x-p.x,o.y-p.y)>d),dH=p=>hyp(p.x-O.heart.x,p.y-O.heart.y),dS=p=>hyp(p.x-sp.x,p.y-sp.y);
 for(let k=0;k<600&&!O.forge;k++){const p=inC(.6);if(dH(p)>120&&dS(p)>90&&dS(p)<380&&baseAt(w,p.x|0,p.y|0)===3)O.forge=p}if(!O.forge)O.forge={x:sp.x+16,y:sp.y-26};
 for(let k=0;k<400&&O.pools.length<4;k++){const p=inC(.85);if(far(p,O.pools,260)&&dH(p)>170&&dS(p)>120&&far(p,[O.forge],90))O.pools.push(p)}
 for(let k=0;k<4000&&O.hid.length<12;k++){const p=inC(.92);const v=baseAt(w,p.x|0,p.y|0);if(v!==6&&v!==7)continue;if(dH(p)<95||!far(p,O.hid,150)||!far(p,O.pools,60)||dS(p)<60)continue;O.hid.push({x:p.x,y:p.y,role:O.hid.length%6})}
 for(let k=0;k<260;k++){const p=inC(.95);O.res.push({id:'r'+k,k:rr()<.65?'ore':'herb',x:p.x,y:p.y})}
 for(let k=0;k<150;k++){const p=inC(.95);O.dig.push({id:'d'+k,x:p.x,y:p.y})}
 D.skro=O;D.skrv=SKRV;const t=TERR.SKR;if(t&&t.__fin){skrClear(t);delete WSC.SKR}return r}}
function skrClear(t){const D=S.W.SKR,O=D&&D.skro;if(!D)return;if(O){for(const p of O.pools)clearAt(t,p.x|0,p.y|0,9);for(const h of O.hid)clearAt(t,h.x|0,h.y|0,6);if(O.forge)clearAt(t,O.forge.x|0,O.forge.y|0,8)}clearAt(t,D.spawn.x|0,D.spawn.y|0,9)}
{const _ft=finishTerrain;finishTerrain=function(w,t){if(w==='SKR')skrClear(t);return _ft.apply(this,arguments)}}
// ── ground: molten lava with cooling crust, black ash, glowing cracks in scorched ground, basalt ranges
let SKR8=null;
function skrRecolor(d,W,H,tile,ppt){const N=W*H;if(!SKR8||SKR8.length<N)SKR8=new Uint8Array(N);const V=SKR8;for(let i=0;i<N;i++){const k=i*4;V[i]=clamp(Math.round((d[k+1]-d[k])/12),0,9)}const rim=Math.max(1,Math.round(ppt*.35));
 for(let py=0;py<H;py++)for(let px=0;px<W;px++){const i=py*W+px,k=i*4,v=V[i],T=tile(px,py),wx=T[0]*8,wy=T[1]*8,sh=(d[k]-90)*.35,n=hash2(px*7+(T[0]|0),py*13+(T[1]|0));let r,g,b;
  if(v<=1){const q=Math.sin(wx*.045+Math.sin(wy*.031)*2.2)+Math.sin(wy*.052+Math.sin(wx*.027)*2.4)+(n-.5)*.35;if(q>1.15){r=255;g=228;b=120}else if(q>.45){r=255;g=150+q*30;b=44}else if(q>-.55){r=226;g=74;b=26}else{r=74;g=24;b=18}}
  else{const lv=(px>=rim&&V[i-rim]<=1)||(px<W-rim&&V[i+rim]<=1)||(py>=rim&&V[i-rim*W]<=1)||(py<H-rim&&V[i+rim*W]<=1);
   if(v===2){r=74;g=34;b=26}else if(v===3){r=60;g=50;b=50}else if(v===4){r=42;g=30;b=30;const cr=Math.abs(Math.sin(wx*.11+Math.sin(wy*.07)*3)*Math.sin(wy*.09+Math.sin(wx*.05)*2));if(cr<.05){r=255;g=112;b=40}else if(cr<.11){r=150;g=50;b=26}}
   else if(v===5){r=86;g=68;b=62}else if(v===6){r=40;g=32;b=36}else if(v===7){r=58;g=46;b=52}else if(v===8){r=n>.9?255:120;g=n>.9?150:44;b=n>.9?90:34}else{r=96;g=76;b=64}
   const sp=n>.985?22:n<.02?-14:0;r+=sh+sp;g+=sh+sp;b+=sh+sp;if(lv){r=r*.3+200;g=g*.3+70;b=b*.3+30}}
  d[k]=clamp(r,0,255);d[k+1]=clamp(g,0,255);d[k+2]=clamp(b,0,255);d[k+3]=255}}
let SKRPUT=null;{const P=CanvasRenderingContext2D.prototype,_p=P.putImageData;P.putImageData=function(img){if(SKRPUT){const f=SKRPUT;SKRPUT=null;try{skrRecolor(img.data,img.width,img.height,f.tile,f.ppt)}catch(e){console.error(e)}}return _p.apply(this,arguments)}}
{const _b=bakeWorld;bakeWorld=function(sc){if(sc.w==='SKR')SKRPUT={tile:(x,y)=>[x*OVS,y*OVS],ppt:.25};try{return _b.apply(this,arguments)}finally{SKRPUT=null}}}
{const DI=CanvasRenderingContext2D.prototype.drawImage;const _wc=worldChunk;worldChunk=function(sc,cx,cy){if(sc.w!=='SKR'||sc.ck.has(cy*1000+cx))return _wc.apply(this,arguments);const X0=cx*CK,Y0=cy*CK;SKRPUT={tile:(x,y)=>[X0+x/TS,Y0+y/TS],ppt:TS};const P=CanvasRenderingContext2D.prototype;
 P.drawImage=function(s){if(s&&s.tagName==='CANVAS'&&s.width<=64&&s.height<=96&&arguments.length===3)return;return DI.apply(this,arguments)};try{return _wc.apply(this,arguments)}finally{SKRPUT=null;P.drawImage=DI}}}
{const SP=new WeakSet(),post=m=>{const g=m.c.getContext('2d'),im=g.getImageData(0,0,m.c.width,m.c.height);skrRecolor(im.data,m.c.width,m.c.height,(x,y)=>[m.x+x,m.y+y],1);CanvasRenderingContext2D.prototype.putImageData.call(g,im,0,0)};
 const _m=mapDetail;mapDetail=function(sc){const m=_m.apply(this,arguments);if(sc.w==='SKR'&&m&&!SP.has(m)){SP.add(m);SKRPUT=null;post(m)}return m};
 const _n=miniLocal;miniLocal=function(sc){const m=_n.apply(this,arguments);if(sc.w==='SKR'&&m&&!SP.has(m)){SP.add(m);SKRPUT=null;post(m)}return m}}
// ── props: obsidian spikes and basalt columns on the ranges, charred trees, boulders, fire crystals
function skrProp(k,s){return spr('skrp'+k+'_'+s,()=>{const c=document.createElement('canvas'),R=a=>hash2(k*31+s*7+3,a*1.7+1);const WH=[[22,32],[24,32],[22,14],[14,18],[18,28]][k],W=WH[0],H=WH[1];c.width=W;c.height=H;const g=c.getContext('2d');
 const tri=(x,w,h,c1,c2)=>{const tx=x+(R(x)-.5)*2;g.fillStyle=c1;g.beginPath();g.moveTo(x-w/2,H-1);g.lineTo(tx,H-1-h);g.lineTo(x+w/2,H-1);g.closePath();g.fill();g.fillStyle=c2;g.beginPath();g.moveTo(x-w/2+1,H-1);g.lineTo(tx,H-1-h);g.lineTo(x-w/6,H-1);g.closePath();g.fill()};
 if(k===0){for(let i=0;i<4;i++){const x=4+i*4.3+R(i)*3,h=12+R(i+9)*18;tri(x,5+R(i+3)*3,h,'#1a1020','#5a4070')}g.fillStyle='rgba(255,100,40,.85)';g.fillRect(2,H-2,W-4,1);g.fillStyle='#ff9a50';g.fillRect(6+(R(20)*8|0),H-6,1,2)}
 if(k===1){g.strokeStyle='#1c1210';g.lineCap='round';g.lineWidth=3;g.beginPath();g.moveTo(12,H-1);g.lineTo(12,H-15);g.stroke();g.lineWidth=2;for(let i=0;i<5;i++){const y=H-12-i*3.5,a=(i%2?1:-1)*(.6+R(i)*.5);g.beginPath();g.moveTo(12,y+2);g.lineTo(12+Math.sin(a)*8,y-5-R(i+4)*3);g.stroke()}g.lineWidth=1.5;g.beginPath();g.moveTo(12,H-15);g.lineTo(12+(R(7)-.5)*4,2);g.stroke();g.fillStyle='#ff7a30';for(let i=0;i<6;i++)g.fillRect(9+R(i+20)*6|0,(H-4-R(i+30)*20)|0,1,1)}
 if(k===2){g.fillStyle='#2a2024';g.beginPath();g.ellipse(11,9,10,5,0,0,6.283);g.fill();g.fillStyle='#4a3a3a';g.beginPath();g.ellipse(9,7,7,3.5,0,0,6.283);g.fill();g.fillStyle='#ff6a28';g.fillRect(6,10,5,1);g.fillRect(13,8,1,3)}
 if(k===3){for(let i=0;i<3;i++){const x=4+i*3+R(i)*2,h=8+R(i+5)*8;tri(x,4,h,'#c8341c','#ffb070')}g.fillStyle='#fff0c0';g.fillRect(6,H-8,1,2)}
 if(k===4){for(let i=0;i<4;i++){const x=1+i*4,h=12+R(i+2)*15;g.fillStyle='#262022';g.fillRect(x,H-1-h,4,h);g.fillStyle='#544650';g.fillRect(x,H-1-h,4,2);g.fillStyle='#16101a';g.fillRect(x+3,H-1-h,1,h)}g.fillStyle='rgba(255,90,40,.8)';g.fillRect(1,H-1,16,1)}
 c.ax=W/2;c.ay=H-1;return c})}
const SKRTO=new Map();
function skrProps(){const sc=SC,z=cam.z,vw=cw/z/TS,vh=ch/z/TS,cx=cam.x/TS,cy=cam.y/TS,key=`${Math.round(cx/3)},${Math.round(cy/3)},${Math.round(vw/4)}`;if(sc.skrK===key)return;sc.skrK=key;
 const Sx=2.1,Sy=2,x0=cx-vw/2-4,x1=cx+vw/2+4,y0=cy-vh/2-2,y1=cy+vh/2+6,out=[];
 for(let j=Math.floor(y0/Sy);j<=y1/Sy;j++)for(let i=Math.floor(x0/Sx);i<=x1/Sx;i++){const h=hash2(i*3+5,j*7+1),x=(i+hash2(i,j)*.8)*Sx,y=(j+hash2(j,i)*.8)*Sy;if(x<2||y<2||x>WW-2||y>WH-2)continue;const v=tAt(sc.t,x|0,y|0);
  let k=-1;if(v===6||v===7){if(h<.6)k=h<.33?0:4}else if(v===5){if(h<.22)k=h<.1?2:4}else if(v===4){if(h<.12)k=1;else if(h<.16)k=3}else if(v===3){if(h<.025)k=1;else if(h<.05)k=2}else if(v===8&&h<.35)k=3;if(k<0)continue;
  const key2=j*4000+i;let o=SKRTO.get(key2);if(!o){const c=skrProp(k,Math.floor(hash2(j*5,i*11)*4));o={k:'skrt',x,y,r:0,c,draw:o=>skfPxDraw(o.c,o.x,o.y)};SKRTO.set(key2,o);if(SKRTO.size>9000)SKRTO.delete(SKRTO.keys().next().value)}out.push(o)}
 sc.objs=sc.objs.filter(o=>o.k!=='skrt').concat(out)}
// ── live ground: lava bubbles, the crater rune ring
{const _dm=drawMedGround;drawMedGround=function(t){_dm.apply(this,arguments);if(!skrW())return;const z=cam.z,Z=TZ(),vw=cw/z/TS,vh=ch/z/TS,x0=cam.x/TS-vw/2-1,y0=cam.y/TS-vh/2-1,S2=2.6;ctx.save();ctx.globalCompositeOperation='lighter';
 for(let j=Math.floor(y0/S2);j<=(y0+vh+2)/S2;j++)for(let i=Math.floor(x0/S2);i<=(x0+vw+2)/S2;i++){const h=hash2(i*5+3,j*9+1);if(h>.4)continue;const x=(i+hash2(j,i))*S2,y=(j+hash2(i,j))*S2,v=tAt(SC.t,x|0,y|0);if(v>1)continue;const q=(t*.45+h*9)%1;
  glowDot(sx(x),sy(y),Z*(.5+q*1.1),'#ffb040',.5*(1-q));if(q>.85)glowDot(sx(x),sy(y)-Z*(q-.85)*6,Z*.25,'#fff0b0',.9)}
 ctx.restore();
 const H=S.W.SKR&&S.W.SKR.skro&&S.W.SKR.skro.heart;if(H&&hyp(PL.x-H.x,PL.y-H.y)<80){const X=sx(H.x),Y=sy(H.y),R=20*Z;ctx.save();ctx.translate(X,Y);ctx.scale(1,.55);ctx.globalCompositeOperation='lighter';ctx.strokeStyle='rgba(255,140,70,.4)';for(const[r,w]of[[1,3],[.84,2],[.5,2]]){ctx.lineWidth=w;ctx.beginPath();ctx.arc(0,0,R*r,0,6.283);ctx.stroke()}
  ctx.fillStyle='rgba(255,170,100,.5)';ctx.font=`bold ${Z*1.6}px "Noto Serif TC",serif`;ctx.textAlign='center';ctx.textBaseline='middle';for(let k=0;k<16;k++){const a=k/16*6.283-t*.04;ctx.fillText('炎火焰灼熔煉星爆'[k%8],Math.cos(a)*R*.92,Math.sin(a)*R*.92)}ctx.restore()}}}
// ── ambience: red haze, rising embers, ash, smoke from the great crater
function skrAmb(t){const z=TZ();ctx.save();const v=ctx.createRadialGradient(cw/2,ch/2,Math.min(cw,ch)*.32,cw/2,ch/2,Math.max(cw,ch)*.78);v.addColorStop(0,'rgba(40,6,0,0)');v.addColorStop(1,'rgba(50,8,2,.5)');ctx.fillStyle=v;ctx.fillRect(0,0,cw,ch);ctx.restore();
 ctx.save();ctx.globalCompositeOperation='lighter';const F=SC.skrF||(SC.skrF=[...Array(80)].map(()=>({x:Math.random(),y:Math.random(),p:Math.random()*9,v:.4+Math.random()*.8})));
 const vw=cw/z,vh=ch/z,X0=cam.x/TS-vw/2,Y0=cam.y/TS-vh/2;for(const f of F){const wx=X0+((f.x*vw+Math.sin(t*.5*f.v+f.p)*2)%vw+vw)%vw,wy=Y0+((f.y*vh-t*1.1*f.v)%vh+vh)%vh,a=.5+.5*Math.sin(t*3*f.v+f.p);glowDot(sx(wx),sy(wy),z*(f.p<2?.32:.2),f.p<4?'#ff8a3a':f.p<7?'#ffc860':'#ff5a2a',a*.85)}ctx.restore();
 const H=S.W.SKR&&S.W.SKR.skro&&S.W.SKR.skro.heart;if(H&&hyp(PL.x-H.x,PL.y-H.y)<160){const X=sx(H.x),Y=sy(H.y);ctx.save();for(let i=0;i<9;i++){const q=(t*.08+i/9)%1;stGlow(X+Math.sin(t*.3+i)*z*4*q,Y-z*(6+q*60),z*(5+q*14),'rgba(70,52,52,.7)',.5*(1-q))}
  ctx.globalCompositeOperation='lighter';glowDot(X,Y-z*2,z*22,'#ff6a20',.18+.06*Math.sin(t*1.7));ctx.restore()}}
{const _n=nightFx;nightFx=function(t){_n(t);if(skrW()){const tf=ctx.getTransform();try{skrAmb(t)}catch(e){}finally{ctx.setTransform(tf);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'}}}}
// ── gate (obsidian arch with a lava portal), pools, forge, hidden places
function skrGateSpr(){return spr('skrgate',()=>{const c=document.createElement('canvas');c.width=56;c.height=48;const g=c.getContext('2d');
 g.fillStyle='#1a1216';g.beginPath();g.moveTo(4,47);g.lineTo(10,12);g.quadraticCurveTo(28,-6,46,12);g.lineTo(52,47);g.lineTo(39,47);g.lineTo(38,22);g.quadraticCurveTo(28,12,18,22);g.lineTo(17,47);g.closePath();g.fill();
 g.fillStyle='#4a3440';g.beginPath();g.moveTo(7,47);g.lineTo(12,13);g.quadraticCurveTo(20,4,27,3);g.lineTo(26,7);g.quadraticCurveTo(17,9,15,17);g.lineTo(11,47);g.closePath();g.fill();
 const sp=(x,y,h)=>{g.fillStyle='#120c10';g.beginPath();g.moveTo(x-2,y);g.lineTo(x,y-h);g.lineTo(x+2,y);g.fill()};sp(10,14,8);sp(18,6,9);sp(28,2,10);sp(38,6,9);sp(46,14,8);sp(3,47,10);sp(53,47,11);
 g.strokeStyle='#ff6a28';g.lineWidth=1;g.beginPath();g.moveTo(9,40);g.lineTo(12,33);g.lineTo(10,26);g.moveTo(46,42);g.lineTo(44,34);g.lineTo(47,27);g.moveTo(24,6);g.lineTo(30,8);g.stroke();
 g.fillStyle='#ffb060';g.fillRect(27,9,2,2);g.fillRect(12,30,1,1);g.fillRect(45,31,1,1);c.ax=28;c.ay=47;return c})}
function skrGateDraw(o,t){const z=TZ(),X=sx(o.x),Y=sy(o.y);if(X<-z*10||X>cw+z*10||Y<-z*10||Y>ch+z*3)return;const p=.75+.25*Math.sin(t*3);ctx.save();ctx.globalCompositeOperation='lighter';glowDot(X,Y-z*2.2,z*4,'#ff6a20',.5*p);ctx.restore();
 ctx.save();ctx.fillStyle=`rgba(255,${110+40*Math.sin(t*4)|0},36,.92)`;ctx.beginPath();ctx.ellipse(X,Y-z*1.75,z*1.3,z*1.75,0,0,6.283);ctx.fill();ctx.fillStyle='rgba(255,226,140,.85)';ctx.beginPath();ctx.ellipse(X,Y-z*1.75,z*.6*(1+.2*Math.sin(t*5)),z*1.15,0,0,6.283);ctx.fill();
 ctx.strokeStyle='rgba(255,250,210,.7)';ctx.lineWidth=1.5;for(let i=0;i<3;i++){ctx.beginPath();ctx.ellipse(X,Y-z*1.75,z*(.4+i*.32),z*(.6+i*.4),0,t*(1+i*.4),t*(1+i*.4)+3.4);ctx.stroke()}ctx.restore();skfPxDraw(skrGateSpr(),o.x,o.y)}
function skrPoolDraw(o,t,h){const z=TZ(),X=sx(o.x),Y=sy(o.y);if(X<-z*6||X>cw+z*6||Y<-z*6||Y>ch+z*6)return;const R=z*3;ctx.save();
 ctx.fillStyle='#241a1c';ctx.beginPath();ctx.ellipse(X,Y,R*1.15,R*.62,0,0,6.283);ctx.fill();ctx.fillStyle=h?'#ffd070':'#ff6a24';ctx.beginPath();ctx.ellipse(X,Y,R,R*.52,0,0,6.283);ctx.fill();ctx.fillStyle=h?'#fff4d0':'#ffb048';ctx.beginPath();ctx.ellipse(X,Y,R*.62,R*.3,0,0,6.283);ctx.fill();
 ctx.globalCompositeOperation='lighter';glowDot(X,Y,R*1.4,h?'#ffe8a0':'#ff8a3a',.35+.1*Math.sin(t*2));for(let i=0;i<6;i++){const q=(t*.6+i/6)%1,a=i*1.05+o.x;glowDot(X+Math.cos(a)*R*.6,Y+Math.sin(a)*R*.3-q*z*3,z*.35*(1-q)+1,'#ffd080',1-q)}
 ctx.strokeStyle=h?'rgba(255,240,180,.6)':'rgba(255,160,90,.5)';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(X,Y,R*1.35,R*.72,0,0,6.283);ctx.stroke();ctx.fillStyle='rgba(255,210,150,.6)';ctx.font=`bold ${z*.9}px "Noto Serif TC",serif`;ctx.textAlign='center';ctx.textBaseline='middle';
 for(let k=0;k<8;k++){const a=k/8*6.283+t*.15;ctx.fillText('炎火焰灼熔煉丹氣'[k],X+Math.cos(a)*R*1.35,Y+Math.sin(a)*R*.72)}ctx.restore()}
function skrForgeSpr(){return spr('skrforge',()=>{const c=document.createElement('canvas');c.width=48;c.height=50;const g=c.getContext('2d');
 g.fillStyle='#2a2024';g.beginPath();g.moveTo(6,49);g.lineTo(8,22);g.quadraticCurveTo(24,6,40,22);g.lineTo(42,49);g.closePath();g.fill();g.fillStyle='#4a3a3c';g.beginPath();g.moveTo(9,49);g.lineTo(11,23);g.quadraticCurveTo(20,13,24,12);g.lineTo(22,49);g.fill();
 g.fillStyle='#221a1e';g.fillRect(28,1,7,17);g.fillStyle='#4a3a3c';g.fillRect(28,1,2,17);g.fillStyle='#16101a';for(let y=26;y<48;y+=5)g.fillRect(8,y,34,1);
 g.fillStyle='#120a0a';g.beginPath();g.moveTo(17,49);g.lineTo(17,36);g.quadraticCurveTo(24,29,31,36);g.lineTo(31,49);g.fill();g.fillStyle='#ff8a3a';g.fillRect(11,28,2,2);g.fillRect(36,30,2,2);g.fillRect(23,17,2,2);c.ax=24;c.ay=49;return c})}
function skrForgeDraw(o,t){const z=TZ(),X=sx(o.x),Y=sy(o.y);if(X<-z*8||X>cw+z*8||Y<-z*12||Y>ch+z*3)return;skfPxDraw(skrForgeSpr(),o.x,o.y);const f=.7+.3*Math.sin(t*7)*Math.sin(t*3.1);
 ctx.save();for(let i=0;i<5;i++){const q=(t*.3+i/5)%1;stGlow(X+z*.8+Math.sin(t+i)*z*.4*q,Y-z*(6+q*6),z*(.6+q*1.4),'rgba(90,76,76,.8)',.45*(1-q))}
 ctx.globalCompositeOperation='lighter';ctx.fillStyle=`rgba(255,${140+60*f|0},50,.9)`;ctx.beginPath();ctx.ellipse(X,Y-z*.75,z*.75,z*.7,0,0,6.283);ctx.fill();glowDot(X,Y-z*.9,z*3,'#ff8a3a',.5*f);ctx.restore();
 const ax=X+z*3.8,ay=Y-z*.1;ctx.fillStyle='#2e262c';ctx.fillRect(ax-z*.35,ay-z*.55,z*.7,z*.55);ctx.fillStyle='#4a4048';ctx.fillRect(ax-z*1,ay-z*1,z*2,z*.45);ctx.fillStyle='#8a8090';ctx.fillRect(ax-z*1,ay-z*1,z*2,z*.1)}
function skrHint(x,y,t){const z=TZ(),X=sx(x),Y=sy(y)-z*(1.5+.4*Math.sin(t*2+x));ctx.save();ctx.globalCompositeOperation='lighter';glowDot(X,Y,z*.9,'#ffb040',.7+.3*Math.sin(t*5));for(let i=0;i<3;i++){const a=t*2+i*2.1;glowDot(X+Math.cos(a)*z*1.2,Y+Math.sin(a)*z*.5,z*.3,'#ffe0a0',.8)}ctx.restore()}
function skrMark(o,t,draw){const z=TZ(),X=sx(o.x),Y=sy(o.y);if(X<-z*6||X>cw+z*6||Y<-z*8||Y>ch+z*3)return;ctx.save();ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(X,Y,z*1.6,z*.5,0,0,6.283);ctx.fill();draw(X,Y,z);ctx.restore()}
function skrStele(o,t,lit){skrMark(o,t,(X,Y,z)=>{ctx.fillStyle='#1a1218';ctx.beginPath();ctx.moveTo(X-z*.9,Y);ctx.lineTo(X-z*.7,Y-z*4);ctx.lineTo(X,Y-z*4.6);ctx.lineTo(X+z*.7,Y-z*4);ctx.lineTo(X+z*.9,Y);ctx.fill();ctx.fillStyle='#4a3644';ctx.fillRect(X-z*.7,Y-z*4,z*.25,z*3.9);
 ctx.font=`bold ${z*1.3}px "Noto Serif TC",serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=lit?`rgba(255,${150+60*Math.sin(t*3)|0},60,1)`:'#5a4048';ctx.fillText('炎',X,Y-z*2.4);if(lit){ctx.globalCompositeOperation='lighter';glowDot(X,Y-z*2.4,z*2,'#ff8a3a',.5)}})}
function skrEgg(o,t,rp){skrMark(o,t,(X,Y,z)=>{ctx.fillStyle='#2a2024';for(let i=0;i<7;i++){const a=i/7*6.283;ctx.beginPath();ctx.ellipse(X+Math.cos(a)*z*1.1,Y+Math.sin(a)*z*.35-z*.2,z*.5,z*.35,0,0,6.283);ctx.fill()}
 const g=ctx.createRadialGradient(X-z*.25,Y-z*1.5,z*.1,X,Y-z*1.1,z*1.2);g.addColorStop(0,rp?'#fff8d0':'#8a6a50');g.addColorStop(.5,rp?'#ffc040':'#5a4030');g.addColorStop(1,rp?'#e0501c':'#2a1a14');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(X,Y-z*1.1,z*.85,z*1.15,0,0,6.283);ctx.fill();
 if(rp){ctx.globalCompositeOperation='lighter';glowDot(X,Y-z*1.2,z*2.6,'#ffb040',.4+.15*Math.sin(t*3));for(let i=0;i<4;i++){const q=(t*.7+i/4)%1;glowDot(X+Math.sin(i*2+t)*z*.6,Y-z*(2+q*2.5),z*.3,'#ffd070',1-q)}}})}
function skrRemains(o,t){skrMark(o,t,(X,Y,z)=>{ctx.fillStyle='#3a3036';ctx.fillRect(X-z*1.6,Y-z*.7,z*3.2,z*.7);ctx.fillStyle='#5a5058';ctx.fillRect(X-z*1.6,Y-z*.7,z*3.2,z*.15);ctx.fillStyle='#d8c8b8';ctx.beginPath();ctx.arc(X-z*.6,Y-z*1.1,z*.42,0,6.283);ctx.fill();ctx.fillStyle='#1a1214';ctx.fillRect(X-z*.78,Y-z*1.2,z*.12,z*.12);ctx.fillRect(X-z*.5,Y-z*1.2,z*.12,z*.12);
 ctx.save();ctx.translate(X+z*.7,Y-z*.9);ctx.rotate(-.5);ctx.fillStyle='#5a3a24';ctx.fillRect(-z*.08,-z*1.2,z*.16,z*1.6);ctx.fillStyle='#6a6070';ctx.fillRect(-z*.4,-z*1.45,z*.8,z*.4);ctx.restore();ctx.globalCompositeOperation='lighter';glowDot(X,Y-z*.8,z*1.6,'#d8a8ff',.18+.08*Math.sin(t*2))})}
function skrLair(o,t){skrMark(o,t,(X,Y,z)=>{ctx.fillStyle='#24181a';ctx.beginPath();ctx.ellipse(X,Y-z*.6,z*2.6,z*1.6,0,Math.PI,0);ctx.fill();ctx.fillStyle='#0c0606';ctx.beginPath();ctx.ellipse(X,Y-z*.1,z*1.2,z*1,0,Math.PI,0);ctx.fill();
 const b=Math.sin(t*1.3)>.92?.1:1;ctx.globalCompositeOperation='lighter';glowDot(X-z*.4,Y-z*.6,z*.35*b,'#ffd040',.9);glowDot(X+z*.4,Y-z*.6,z*.35*b,'#ffd040',.9)})}
function skrAnvil(o,t,full){skrMark(o,t,(X,Y,z)=>{ctx.fillStyle='#2e262c';ctx.fillRect(X-z*.5,Y-z*.9,z*1,z*.9);ctx.fillStyle='#4a4048';ctx.beginPath();ctx.moveTo(X-z*1.6,Y-z*1.6);ctx.lineTo(X+z*1.3,Y-z*1.6);ctx.lineTo(X+z*1.8,Y-z*1.3);ctx.lineTo(X-z*1.2,Y-z*.9);ctx.closePath();ctx.fill();ctx.fillStyle='#9a90a0';ctx.fillRect(X-z*1.6,Y-z*1.6,z*2.9,z*.12);
 if(full){ctx.save();ctx.translate(X+z*.1,Y-z*1.7);ctx.rotate(.2);ctx.fillStyle='#fff0d0';ctx.fillRect(-z*.1,-z*3,z*.2,z*3);ctx.fillStyle='#ffb040';ctx.fillRect(-z*.45,-z*.3,z*.9,z*.18);ctx.restore();ctx.globalCompositeOperation='lighter';glowDot(X,Y-z*3,z*2.4,'#fff0c0',.4+.15*Math.sin(t*4))}})}
function skrObjs(sc){const D=S.W.SKR,O=D.skro,s=skrS();if(!O)return;if(s.gd!==S.day){s.gd=S.day;s.got=[]}
 sc.objs=sc.objs.filter(o=>!['dun','site','plat','skrg','skrpool','skrh','skrdig','skrfg'].includes(o.k));
 sc.objs.push({k:'skrg',x:D.plat.x,y:D.plat.y,r:3,lab:'ประตูหินออบซิเดียน · กลับสู่ทะเลดารา',use:skrLeave,draw:skrGateDraw});
 sc.objs.push({k:'skrfg',x:O.forge.x,y:O.forge.y,r:3.2,lab:'เตาหลอมโบราณ · หลอมศาสตรา',use:openSkrForge,draw:skrForgeDraw});
 O.pools.forEach(p=>sc.objs.push({k:'skrpool',x:p.x,y:p.y,r:3.6,lab:'บ่อลาวาบำเพ็ญ · นั่งสมาธิ',use:()=>skrMed(0),draw:(o,t)=>skrPoolDraw(o,t,0)}));
 O.hid.forEach((h,i)=>sc.objs.push(skrHid(h,i)));
 for(const d of O.dig)if(!s.got.includes(d.id))sc.objs.push({k:'skrdig',x:d.x,y:d.y,r:1.3,id:d.id,lab:'ขุดประกายไฟใต้เถ้า',use:o=>{const g=skrS().got;if(!g.includes(o.id))g.push(o.id);SC.objs=SC.objs.filter(x=>x!==o);const r=Math.random();if(r<.5){const q=clamp(szMB()+Math.floor(Math.random()*3),1,22),n=ri(1,3);addMat('o',q,n);floatTxt(o.x,o.y-.6,`+${matName('o',q)} ×${n}`,'#ffb070')}else if(r<.8){const n=Math.round(itVal(10,S.p.r)*.6);S.res.s+=n;floatTxt(o.x,o.y-.6,`+${nf(n)} หินวิญญาณ`,'#ffe08a')}else{const c=nearWalk(SC,o.x,o.y);SC.items.push({k:'chest',x:c.x,y:c.y});floatTxt(o.x,o.y-.6,'หีบสมบัติใต้เถ้า!','#ffd070')}sparks(o.x,o.y,'#ff9a50',14,1,3);save()},draw:skrDigDraw});
 sc.items=sc.items.filter(it=>it.skrw==null);const L=WD.SKR.L1;for(const r of O.res)if(!s.got.includes(r.id))sc.items.push({k:r.k,x:r.x,y:r.y,L,site:1,skrw:r.id})}
function skrDigDraw(o,t){const z=TZ(),X=sx(o.x),Y=sy(o.y);if(X<-z||X>cw+z||Y<-z||Y>ch+z)return;ctx.save();ctx.globalCompositeOperation='lighter';const a=.35+.35*Math.max(0,Math.sin(t*2.6+o.x));glowDot(X,Y,z*.7,'#ff9a50',a);ctx.strokeStyle=`rgba(255,200,140,${a})`;ctx.lineWidth=1;const r=z*.5*(1+.3*Math.sin(t*5+o.y));ctx.beginPath();ctx.moveTo(X-r,Y);ctx.lineTo(X+r,Y);ctx.moveTo(X,Y-r);ctx.lineTo(X,Y+r);ctx.stroke();ctx.restore()}
{const _r=refreshWorldObjsOf;refreshWorldObjsOf=function(sc){const r=_r.apply(this,arguments);try{if(sc&&sc.kind==='world'&&sc.w==='SKR')skrObjs(sc);
 if(sc&&sc.kind==='world'&&sc.w==='SKY'&&S.W.SKY){const D=S.W.SKY;if(!D.skrp){const c=SKI[3],p=nearWalk(sc,c.x+60,c.y-40);D.skrp={x:p.x,y:p.y}}sc.objs=sc.objs.filter(o=>o.k!=='skrgo');sc.objs.push({k:'skrgo',x:D.skrp.x,y:D.skrp.y,r:3,lab:'ทางเข้า'+SKRN,use:openSkrGate,draw:skrGateDraw})}}catch(e){console.error(e)}return r}}
function skrHid(h,i){const s=skrS(),H=SKRH[h.role],x=h.x,y=h.y,seen=()=>(s.sec>>i&1)||hyp(PL.x-x,PL.y-y)<14;
 const o={k:'skrh',x,y,i,r:0,draw:(o,t)=>{if(!seen()){if(hyp(PL.x-x,PL.y-y)<60)skrHint(x,y,t);return}o.r=o.r0;D0(o,t)}};let D0=()=>{};
 if(h.role===0){o.r0=2.2;Object.defineProperty(o,'lab',{get:()=>s.st>>i&1?`${H.n} · ซึมซับแล้ว`:`ซึมซับ${H.n}`});o.use=()=>{if(s.st>>i&1){toast('อักษรเพลิงหลอมเข้าสู่ตัวท่านแล้ว','gold');return}s.st|=1<<i;PS=pst();banner(H.n,'ไฟแห่งดาวแคระแดงหลอมกาย · โจมตี ป้องกัน โลหิต +3% ถาวร',H.c,3,1);sparks(x,y-1,H.c,50,1,5);save()};D0=(o,t)=>skrStele(o,t,!(s.st>>i&1))}
 if(h.role===1){o.r0=2.6;Object.defineProperty(o,'lab',{get:()=>S.day<(s.eg[i]|0)?`${H.n} · จะฟักพลังอีกครั้งวันที่ ${s.eg[i]}`:`ดูดซับ${H.n}`});o.use=()=>{if(S.day<(s.eg[i]|0)){toast(`ไข่ยังสะสมไฟไม่พอ อีกครั้งวันที่ ${s.eg[i]}`,'war');return}s.eg[i]=S.day+3;const q=qiRate()*900;gainQi(q);banner(H.n,`ไฟหงส์ไหลเข้าสู่ร่าง · ปราณ +${nf(q)}`,H.c,3,1);sparks(x,y-2,H.c,60,1,5);save()};D0=(o,t)=>skrEgg(o,t,S.day>=(s.eg[i]|0))}
 if(h.role===2){o.k='skrpool';o.hp=1;o.r0=3.6;o.lab=`${H.n} · นั่งสมาธิ`;o.use=()=>skrMed(1);D0=(o,t)=>skrPoolDraw(o,t,1)}
 if(h.role===3){o.r0=2;o.lab=`คารวะ${H.n}`;o.use=()=>{if(S.day<(s.gr[i]|0)){modal(headH('骸',H.n,'ค้อนที่ไม่เคยวาง',H.c)+'<p>“เตาของข้ายังไม่ดับ ผู้มาทีหลังจงหลอมต่อ” ... มรดกถูกรับไปแล้ว รอจนกว่าเถ้าถ่านจะสะสมใหม่</p>');return}s.gr[i]=S.day+5;for(let k=0;k<3;k++){const c=nearWalk(SC,x+(k-1)*1.8,y+1.5);SC.items.push({k:'chest',x:c.x,y:c.y})}const q=clamp(szMB()+1+Math.floor(Math.random()*3),1,22),n=ri(3,6);addMat('o',q,n);banner(H.n,`มรดกช่างหลอม · ${matName('o',q)} ×${n}`,H.c,3,1);save()};D0=(o,t)=>skrRemains(o,t)}
 if(h.role===4){o.r0=0;D0=(o,t)=>skrLair(o,t)}
 if(h.role===5){o.r0=2;Object.defineProperty(o,'lab',{get:()=>s.sw>>i&1?'ทั่งว่างเปล่า':`ดึงศาสตราจาก${H.n}`});o.use=()=>{if(s.sw>>i&1){toast('ศาสตราถูกดึงออกไปแล้ว','gold');return}s.sw|=1<<i;const g=clamp(gOf(S.p.r)+1,1,15),it=mkItem(g,'wpn');it.pot=Math.max(it.pot||0,5);S.inv.push(it);banner(H.n,`ได้รับ ${it.n} [${(GRD[g]||{}).n||''}]`,H.c,3.5,1);shake(10);sparks(x,y-1.5,'#fff0d0',70,1,6);save()};D0=(o,t)=>skrAnvil(o,t,!(s.sw>>i&1))}
 if(!o.use)o.use=()=>{};if(!('lab' in o))o.lab=H.n;return o}
function skrMed(hid){PL.path=null;PL.dest=null;PL.med=true;toast(`${hid?SKRH[2].n:'บ่อลาวาบำเพ็ญ'} · นั่งสมาธิในไอร้อน ความเร็วบำเพ็ญ ×${hid?14:6}`,'gold')}
{const _p=pst;pst=function(){const o=_p.apply(this,arguments);try{const st=S&&S.skr&&S.skr.st;if(st){let n=0;for(let i=0;i<12;i++)if(st>>i&1)n++;const k=1+.03*n;o.atk*=k;o.def*=k;o.mhp*=k}}catch(e){}return o}}
{const _mm=medMul;medMul=function(){const m=_mm.apply(this,arguments);try{if(skrW())for(const o of SC.objs)if(o.k==='skrpool'&&hyp(PL.x-o.x,PL.y-o.y)<3.6&&(!o.hp||o.r))return m*(o.hp?14:6)}catch(e){}return m}}
{const _sg=siteGather;siteGather=function(it){if(!(skrW()&&it&&it.skrw!=null))return _sg.apply(this,arguments);const s=skrS();SC.items=SC.items.filter(x=>x!==it);s.got.push(it.skrw);
 const r=Math.random(),g=clamp(szMB()+(r<.45?0:r<.75?1:r<.92?2:3),1,22),k=it.k==='ore'?'o':'h',n=ri(2,4)*RMd();addMat(k,g,n);floatTxt(it.x,it.y-.6,`+${matName(k,g)} ×${n}`,GRD[g]?GRD[g].c:'#fff');sparks(it.x,it.y,k==='o'?'#ffb070':'#ffe08a',8,1,2)}}
{const _oc=openChest;openChest=function(it){if(!skrW())return _oc.apply(this,arguments);const r0=SC.ref;SC.ref={L:WD.SKR.L1,kind:'rift',w:'SKR'};try{return _oc.apply(this,arguments)}finally{SC.ref=r0}}}
{const _kf=killFoe;killFoe=function(e){const r=_kf.apply(this,arguments);try{if(skrW()&&e&&e.T&&e.T.rvk!=null&&!e.boss&&Math.random()<.2){const g=clamp(szMB()+Math.floor(Math.random()*3),1,22),k=Math.random()<.65?'o':'h';addMat(k,g,1);floatTxt(e.x,e.y-1.4,`+${matName(k,g)}`,'#ffb070')}}catch(x){}return r}}
// ── the ancient forge: high-potential gear of your grade, and ore refining 3 → 1 of the next grade
function openSkrForge(){const g=clamp(gOf(S.p.r),1,22),s=skrS();if(s.fd!==S.day){s.fd=S.day;s.fn=0}const ore=S.mat.o||[],G=GRD[g]||{n:'',c:'#fff'};
 let h=headH('爐','เตาหลอมโบราณ','เปลวไฟจากแกนดาวแคระแดงลุกโชนไม่เคยดับ','#ff8a3a')+`<p>หลอมศาสตราขั้น <b style="color:${G.c}">${G.n}</b> ศักยภาพสูงกว่าเตาในเมือง (กึ่งศักดิ์สิทธิ์ขึ้นไปมีโอกาสสูง)<br>ใช้ ${matName('o',g)} ×5 ต่อครั้ง · มี ${ore[g]|0} · วันนี้หลอมได้อีก ${Math.max(0,3-s.fn)} ครั้ง</p><div style="display:flex;gap:8px;flex-wrap:wrap">`
 +[['wpn','อาวุธ'],['arm','เกราะ'],['acc','เครื่องประดับ']].map(([k,n])=>`<button class="go" data-a="skrfg:${k}">หลอม${n}</button>`).join('')+`</div><p style="margin-top:14px">หลอมแร่ยกขั้น · แร่ 3 ก้อน → แร่ขั้นถัดไป 1 ก้อน</p><div style="display:flex;gap:6px;flex-wrap:wrap">`;
 for(let q=10;q<Math.min(22,Math.max(15,gOf(S.p.r)));q++)h+=`<button data-a="skrfu:${q}" ${(ore[q]|0)<3?'disabled':''} style="font:600 12px Anuphan,sans-serif;padding:6px 9px;border-radius:8px;border:1px solid #6a4030;background:#2a1612;color:#ffe0c8">${matName('o',q)} ${ore[q]|0} → ${(GRD[q+1]||{}).n||''}</button>`;modal(h+'</div>')}
function openSkrGate(){modal(headH('炎',SKRN,'แดนพิเศษแห่งดินแดนดาวแคระแดง','#ff8a3a')+`<p>ประตูหินออบซิเดียนเปล่งไอร้อนจนอากาศบิดเบี้ยว ข้างในคือ<b style="color:#ffb070">ภูเขาไฟดาวแดง</b>ทั้งผืน ลาวาไหลเป็นสาย <b style="color:#ff7a4a">พื้นร้อนระอุแผดเผาเท้า</b> แนวภูเขาไฟต้องเหาะกระบี่ข้าม มีอสูรเพลิง แร่ขั้นสูง <b style="color:#ffd070">เตาหลอมโบราณ</b> และบ่อลาวาบำเพ็ญ</p><p>กลางปล่องภูเขาไฟยักษ์คือที่หลับใหลของ<b style="color:#ff6a2a">${SKRBT.n}</b></p><p style="opacity:.8">ว่ากันว่าในแนวภูเขาไฟมีสถานที่ลับซ่อนอยู่ มองหาประกายไฟลอยวน</p><button class="go" data-a="skrgo">เข้าสู่ภูเขาไฟ</button>`)}
{const _ax=actX;actX=function(k,v,x){if(k==='skrgo'){skrEnter();return true}if(k==='mxd'&&v==='skr'&&!window.MX_MAIN){skrTest();return true}
 if(k==='skrfg'){const g=clamp(gOf(S.p.r),1,22),s=skrS();if(s.fd!==S.day){s.fd=S.day;s.fn=0}if(s.fn>=3){toast('เตาต้องพักไฟ พรุ่งนี้ค่อยหลอมใหม่','war');return true}if(((S.mat.o||[])[g]|0)<5){toast(`${matName('o',g)} ไม่พอ`,'war');return true}
  addMat('o',g,-5);s.fn++;const it=mkItem(g,v);it.pot=Math.max(it.pot||0,ri(3,5));S.inv.push(it);banner('เตาหลอมโบราณ',`${it.n} [${(GRD[g]||{}).n||''}] · ${(POT[it.pot]||{}).n||''}`,'#ffb070',3,1);sparks(PL.x,PL.y-1,'#ffb070',40,1,4);save();openSkrForge();return true}
 if(k==='skrfu'){const q=+v;if(((S.mat.o||[])[q]|0)<3)return true;addMat('o',q,-3);addMat('o',q+1,1);toast(`ได้ ${matName('o',q+1)} ×1`,'gold');save();openSkrForge();return true}
 return _ax.apply(this,arguments)}}
// ── monsters drawn live; u = a tenth of the body, origin at the feet, facing right
function skrCrack(pts,w){ctx.save();ctx.globalCompositeOperation='lighter';ctx.strokeStyle='#ff8a30';ctx.lineWidth=w;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)ctx.lineTo(pts[i],pts[i+1]);ctx.stroke();ctx.restore()}
const SKRD=[
 // 0 lava salamander
 (u,t,ph,mv)=>{const w=Math.sin(t*(mv?10:2)+ph),b=-u*2.4;ctx.fillStyle='#3a1610';for(const[lx,s]of[[-u*4,1],[-u*1.5,-1],[u*2.5,-1],[u*4.5,1]]){ctx.save();ctx.translate(lx,b+u*1);ctx.rotate(w*s*.5);ctx.fillRect(-u*.5,0,u*1,u*1.8);ctx.restore()}
  ctx.fillStyle='#b8341a';ctx.beginPath();ctx.moveTo(-u*5,b);ctx.quadraticCurveTo(-u*10,b+w*u*2,-u*13,b-u*1+w*u*3);ctx.quadraticCurveTo(-u*9,b+u*1.6,-u*4,b+u*1.4);ctx.fill();
  ctx.beginPath();ctx.ellipse(0,b,u*6,u*2.1,0,0,6.283);ctx.fill();ctx.fillStyle='#d8501e';ctx.beginPath();ctx.ellipse(u*6.5,b-u*.6,u*2.4,u*1.5,-.15,0,6.283);ctx.fill();ctx.fillStyle='#5a1c10';ctx.beginPath();ctx.ellipse(0,b+u*1,u*5,u*.8,0,0,6.283);ctx.fill();
  ctx.save();ctx.globalCompositeOperation='lighter';for(let i=0;i<7;i++){const x=u*(4-i*1.6),y=b-u*1.8+Math.sin(i+t*4)*u*.2;glowDot(x,y,u*(.9-i*.06),'#ffd040',.8)}glowDot(u*7.4,b-u*1.1,u*.6,'#fff0a0',1);ctx.restore()},
 // 1 ash wolf
 (u,t,ph,mv)=>{const run=mv?Math.sin(t*12+ph):Math.sin(t*2+ph)*.2,b=-u*5;ctx.strokeStyle='#2a2226';ctx.lineWidth=u*1.2;ctx.lineCap='round';for(const[lx,s]of[[-u*4,1],[-u*2.5,-1],[u*3,-1],[u*4.5,1]]){ctx.beginPath();ctx.moveTo(lx,b+u*1);ctx.lineTo(lx+run*s*u*1.6,-u*.2);ctx.stroke()}
  ctx.fillStyle='#3a3034';ctx.beginPath();ctx.ellipse(0,b,u*6,u*2.6,0,0,6.283);ctx.fill();ctx.beginPath();ctx.moveTo(-u*5,b-u);ctx.quadraticCurveTo(-u*9,b-u*3-run*u,-u*10,b-u*1);ctx.quadraticCurveTo(-u*8,b,-u*5,b+u);ctx.fill();
  ctx.fillStyle='#4a3e42';ctx.beginPath();ctx.moveTo(u*4,b-u*2);ctx.lineTo(u*9,b-u*1.4);ctx.lineTo(u*9.5,b);ctx.lineTo(u*5,b+u*1.2);ctx.closePath();ctx.fill();ctx.beginPath();ctx.moveTo(u*5,b-u*2);ctx.lineTo(u*5.6,b-u*4);ctx.lineTo(u*6.6,b-u*2);ctx.fill();
  skrCrack([-u*3,b-u*.6,-u*1,b+u*.4,u*1,b-u*.8,u*3,b+u*.2],Math.max(1,u*.35));ctx.save();ctx.globalCompositeOperation='lighter';for(let i=0;i<6;i++){const q=(t*1.4+i/6)%1;glowDot(u*(3-i*1.4),b-u*(2.4+q*3),u*(1-q)*.9+1,'#ff7a30',.8*(1-q))}glowDot(u*7.6,b-u*1,u*.55,'#ffe060',1);ctx.restore()},
 // 2 volcanic golem
 (u,t,ph,mv)=>{const s=Math.sin(t*(mv?6:1.5)+ph)*u*.5,b=0;ctx.fillStyle='#2a2024';ctx.fillRect(-u*3.6,b-u*4+Math.abs(s),u*2.6,u*4);ctx.fillRect(u*1,b-u*4+Math.abs(-s),u*2.6,u*4);
  ctx.fillStyle='#3e3236';ctx.beginPath();ctx.moveTo(-u*5,b-u*4);ctx.lineTo(-u*5.5,b-u*11);ctx.lineTo(-u*2,b-u*13);ctx.lineTo(u*3,b-u*12.5);ctx.lineTo(u*5.5,b-u*10);ctx.lineTo(u*5,b-u*4);ctx.closePath();ctx.fill();
  ctx.fillStyle='#2e2428';ctx.fillRect(-u*8,b-u*11.5+s,u*3,u*7);ctx.fillRect(u*5,b-u*11.5-s,u*3,u*7);ctx.fillStyle='#4a3c40';ctx.fillRect(-u*8.4,b-u*5+s,u*3.8,u*2.6);ctx.fillRect(u*4.6,b-u*5-s,u*3.8,u*2.6);
  ctx.fillStyle='#463a3e';ctx.fillRect(-u*1.8,b-u*16,u*4,u*3.4);skrCrack([-u*4,b-u*10,-u*1.5,b-u*8,u*.5,b-u*9.6,u*3.5,b-u*6.5],Math.max(1,u*.5));skrCrack([-u*7,b-u*9+s,-u*6,b-u*6+s],Math.max(1,u*.4));
  ctx.save();ctx.globalCompositeOperation='lighter';glowDot(0,b-u*8.5,u*2.6,'#ff7a2a',.7+.2*Math.sin(t*3+ph));glowDot(-u*.5,b-u*14.6,u*.5,'#ffe060',1);glowDot(u*1.2,b-u*14.6,u*.5,'#ffe060',1);ctx.restore()},
 // 3 star fire bird
 (u,t,ph)=>{const b=-u*9-Math.sin(t*2.4+ph)*u*1.5,f=Math.sin(t*9+ph);ctx.save();ctx.globalCompositeOperation='lighter';for(let i=0;i<8;i++){const q=i/8;glowDot(-u*(4+q*9),b+Math.sin(t*5+i)*u*.8,u*(1.8-q*1.4),q<.4?'#ffd040':'#ff5a20',.75*(1-q))}
  ctx.fillStyle='rgba(255,140,40,.85)';for(const s of[1,-1]){ctx.beginPath();ctx.moveTo(-u*1,b);ctx.quadraticCurveTo(-u*2,b-u*7*f*s,-u*7,b-u*6*f*s-u*1);ctx.quadraticCurveTo(-u*3,b-u*2*f*s,u*1,b);ctx.fill()}
  ctx.fillStyle='#ffd060';ctx.beginPath();ctx.ellipse(0,b,u*3.6,u*1.6,0,0,6.283);ctx.fill();ctx.beginPath();ctx.ellipse(u*3.6,b-u*.8,u*1.4,u*1.1,0,0,6.283);ctx.fill();ctx.fillStyle='#fff6d0';ctx.beginPath();ctx.moveTo(u*4.8,b-u*.9);ctx.lineTo(u*6.4,b-u*.5);ctx.lineTo(u*4.8,b-u*.2);ctx.fill();glowDot(0,b,u*5,'#ff8a30',.45);ctx.restore()},
 // 4 sulphur wraith
 (u,t,ph)=>{const b=-u*7-Math.sin(t*1.8+ph)*u;ctx.save();for(let i=0;i<7;i++){const q=i/7;stGlow(Math.sin(t*2+i+ph)*u*1.5*q-u*q*2,b+u*q*6,u*(4.2-q*2.6),'rgba(200,230,80,.8)',.55*(1-q*.6))}
  ctx.globalCompositeOperation='lighter';stGlow(0,b-u*.5,u*3,'rgba(240,255,140,1)',.45);ctx.globalCompositeOperation='source-over';ctx.fillStyle='#1a2008';ctx.beginPath();ctx.ellipse(-u*1,b-u*.8,u*.55,u*.9,0,0,6.283);ctx.ellipse(u*1.2,b-u*.8,u*.55,u*.9,0,0,6.283);ctx.fill();ctx.fillStyle='#ffff90';ctx.fillRect(-u*1.15,b-u,u*.3,u*.3);ctx.fillRect(u*1.05,b-u,u*.3,u*.3);ctx.restore()}];
function skrFoeDraw(e,t){const T=e.T,k=T.rvk,z=TZ(),X=sx(e.x),Y=sy(e.y)+.35*z,sc=e.king?2.6:e.lord?1.6:e.chief?1.4:1;if(X<-z*10||X>cw+z*10||Y<-z*4||Y>ch+z*14)return;const u=z*.19*sc,ph=(e.id||e.x*7)%6.283;
 if(k<3){ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(X,Y,u*6,u*1.5,0,0,6.283);ctx.fill()}const lx=e.lunge>0?(PL.x-e.x)*.15*z:0,ly=e.lunge>0?(PL.y-e.y)*.15*z:0;
 ctx.save();ctx.translate(X+lx,Y+ly);if(e.fl)ctx.scale(-1,1);SKRD[k](u,t,ph,!!e.moving);ctx.restore();
 if(e.king){ctx.save();ctx.globalCompositeOperation='lighter';stGlow(X,Y-u*5,u*16,'rgba(255,190,60,1)',.25+.1*Math.sin(t*4));ctx.fillStyle='#ffe08a';ctx.font=`bold ${u*3}px "Noto Serif TC",serif`;ctx.textAlign='center';ctx.fillText('王',X,Y-u*10);ctx.restore()}
 if(e.flash>0){ctx.save();ctx.globalCompositeOperation='lighter';stGlow(X,Y-u*5,u*9,'rgba(255,255,255,1)',e.flash*4);ctx.restore()}if(e.frozen>0){ctx.save();ctx.globalCompositeOperation='lighter';stGlow(X,Y-u*5,u*9,'rgba(160,224,255,1)',.6);ctx.restore()}}
// ── the boss: a magma giant of black rock plates, molten core, burning crown; arms move with each skill, rage below 40%
const SKRBP=[{L:2.7,R:-2.7,lean:-.06,T:1.2},{L:.35,R:-1.55,lean:.1,T:1.1},{L:2.2,R:-2.2,lean:.16,T:1.3,slam:1},{L:1.45,R:-1.45,lean:0,T:.9}];
function skrBossPose(e,t){let L=.28+Math.sin(t*1.3)*.08,R=-.28-Math.sin(t*1.3+1)*.08,lean=0,sq=0;const i=e.skA,P=SKRBP[i];if(P&&e.skS){const q=(performance.now()/1000-e.skS)/P.T;if(q>=0&&q<1.5){let k=q<1?Math.min(1,q*2.2):1-(q-1)/.5;k=Math.max(0,k);let pL=P.L,pR=P.R;if(P.slam&&q>=.85&&q<1.2){pL=-.15;pR=.15}L+=(pL-L)*k;R+=(pR-R)*k;lean=P.lean*k;if(P.slam&&q>.85&&q<1.05)sq=.06}}return{L,R,lean,sq}}
function skrArm(x,y,a,u,s,rage){ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.fillStyle='#2c2226';ctx.beginPath();ctx.moveTo(-u*1.3,0);ctx.lineTo(u*1.3,0);ctx.lineTo(u*1.1,u*5.2);ctx.lineTo(-u*1.1,u*5.2);ctx.closePath();ctx.fill();ctx.fillStyle='#3e3236';ctx.beginPath();ctx.moveTo(-u*1.1,u*5);ctx.lineTo(u*1.1,u*5);ctx.lineTo(u*1,u*9.4);ctx.lineTo(-u*1,u*9.4);ctx.fill();
 ctx.fillStyle='#4a3c40';ctx.beginPath();ctx.ellipse(0,u*10.4,u*1.9,u*1.7,0,0,6.283);ctx.fill();ctx.fillStyle='#2a2024';ctx.beginPath();ctx.ellipse(-s*u*.4,u*1,u*1.9,u*1.5,0,0,6.283);ctx.fill();
 skrCrack([0,u*1.5,s*u*.4,u*4,-s*u*.3,u*7,0,u*9.6],Math.max(1.5,u*.28));ctx.save();ctx.globalCompositeOperation='lighter';glowDot(0,u*10.4,u*(rage?3:2),rage?'#ffe080':'#ff8a30',rage?.8:.5);ctx.restore();ctx.restore()}
function skrBossDraw(e,t){const z=TZ(),X=sx(e.x),Y=sy(e.y)+.35*z;if(X<-z*24||X>cw+z*24||Y<-z*4||Y>ch+z*30)return;const u=z*.62,po=skrBossPose(e,t),rage=!!e.skrRage,br=Math.sin(t*2)*u*.15;
 ctx.save();ctx.fillStyle='rgba(0,0,0,.4)';ctx.beginPath();ctx.ellipse(X,Y,u*9,u*2.4,0,0,6.283);ctx.fill();
 if(e.skS&&performance.now()/1000-e.skS<1.3){const q=(performance.now()/1000-e.skS)/1.3;ctx.save();ctx.translate(X,Y);ctx.scale(1,.42);ctx.globalCompositeOperation='lighter';ctx.strokeStyle=`rgba(255,${rage?220:140},70,${.7*(1-q*.5)})`;ctx.lineWidth=3;for(const r of[11,8.5]){ctx.beginPath();ctx.arc(0,0,u*r,t*.8,t*.8+6.283*Math.min(1,q*1.6));ctx.stroke()}
  ctx.fillStyle=`rgba(255,200,120,${.6*(1-q*.5)})`;ctx.font=`bold ${u*1.8}px "Noto Serif TC",serif`;ctx.textAlign='center';ctx.textBaseline='middle';for(let k=0;k<8;k++){const a=k/8*6.283+t;ctx.fillText('炎爆焚熔星火滅天'[k],Math.cos(a)*u*9.8,Math.sin(a)*u*9.8)}ctx.restore()}
 if(rage){ctx.save();ctx.globalCompositeOperation='lighter';for(let i=0;i<10;i++){const q=(t*1.2+i/10)%1,a=i*.63;glowDot(X+Math.cos(a)*u*6*(1-q*.4),Y-u*(3+q*15),u*(2.6-q*1.8),'#ff6a20',.55*(1-q))}ctx.restore()}
 ctx.translate(X,Y);if(e.fl)ctx.scale(-1,1);ctx.rotate(po.lean);ctx.scale(1+po.sq,1-po.sq);
 ctx.fillStyle='#241a1e';ctx.beginPath();ctx.moveTo(-u*5,0);ctx.lineTo(-u*5.6,-u*6);ctx.lineTo(-u*1.2,-u*6.5);ctx.lineTo(-u*1.4,0);ctx.closePath();ctx.fill();ctx.beginPath();ctx.moveTo(u*1.4,0);ctx.lineTo(u*1.2,-u*6.5);ctx.lineTo(u*5.6,-u*6);ctx.lineTo(u*5,0);ctx.closePath();ctx.fill();
 ctx.fillStyle='#3a2e32';ctx.fillRect(-u*6.2,-u*1.2,u*5.4,u*1.2);ctx.fillRect(u*.8,-u*1.2,u*5.4,u*1.2);skrCrack([-u*3.4,-u*.8,-u*3,-u*3.4,-u*3.8,-u*5.6],Math.max(1.5,u*.25));skrCrack([u*3.4,-u*.8,u*3,-u*3.4,u*3.8,-u*5.6],Math.max(1.5,u*.25));
 const SY=-u*13.4+br;skrArm(-u*6.2,SY,po.L,u,-1,rage);
 ctx.fillStyle='#2e2428';ctx.beginPath();ctx.moveTo(-u*4.4,-u*6);ctx.lineTo(-u*7.2,-u*12+br);ctx.lineTo(-u*5,-u*15.6+br);ctx.lineTo(0,-u*16.6+br);ctx.lineTo(u*5,-u*15.6+br);ctx.lineTo(u*7.2,-u*12+br);ctx.lineTo(u*4.4,-u*6);ctx.closePath();ctx.fill();
 ctx.fillStyle='#463a3e';ctx.beginPath();ctx.moveTo(-u*6.6,-u*12.2+br);ctx.lineTo(-u*4.6,-u*15.2+br);ctx.lineTo(-u*.6,-u*16.2+br);ctx.lineTo(-u*2,-u*11+br);ctx.closePath();ctx.fill();
 for(const[px,py,r]of[[-u*7,-u*13.6,2.4],[u*7,-u*13.6,2.4]]){ctx.fillStyle='#3e3236';ctx.beginPath();ctx.ellipse(px,py+br,u*r,u*r*.8,0,0,6.283);ctx.fill();ctx.fillStyle='#1a1216';ctx.beginPath();ctx.moveTo(px-u,py-u*1.4+br);ctx.lineTo(px+(px<0?-u*.6:u*.6),py-u*3.2+br);ctx.lineTo(px+u,py-u*1.4+br);ctx.fill()}
 skrCrack([-u*3.8,-u*7,-u*2.4,-u*9.6,-u*3.6,-u*12.4,-u*2,-u*14.6],Math.max(2,u*.32));skrCrack([u*3.6,-u*7.4,u*2.2,-u*10,u*3.8,-u*12.8,u*1.6,-u*15],Math.max(2,u*.32));
 const cp=.8+.2*Math.sin(t*(rage?9:3));ctx.save();ctx.globalCompositeOperation='lighter';glowDot(0,-u*11.2+br,u*(rage?6.4:5)*cp,rage?'#fff0a0':'#ff7a20',.85);glowDot(0,-u*11.2+br,u*2,'#ffffff',.7*cp);
 if(e.skS&&performance.now()/1000-e.skS<1.3){const q=(performance.now()/1000-e.skS)/1.3;for(let k=0;k<10;k++){const a=k/10*6.283+t*2,r=u*12*(1-q);glowDot(Math.cos(a)*r,-u*11+Math.sin(a)*r*.6,u*.7,'#ffd070',.9)}}ctx.restore();
 ctx.fillStyle='#352a2e';ctx.beginPath();ctx.moveTo(-u*2.6,-u*16+br);ctx.lineTo(-u*3,-u*19.4+br);ctx.lineTo(0,-u*20.6+br);ctx.lineTo(u*3,-u*19.4+br);ctx.lineTo(u*2.6,-u*16+br);ctx.closePath();ctx.fill();
 ctx.fillStyle='#16100f';for(const s of[-1,1]){ctx.beginPath();ctx.moveTo(s*u*2.4,-u*19+br);ctx.quadraticCurveTo(s*u*5.4,-u*20.5+br,s*u*5,-u*24+br);ctx.quadraticCurveTo(s*u*4,-u*21+br,s*u*1.8,-u*20+br);ctx.fill()}
 ctx.save();ctx.globalCompositeOperation='lighter';const ec=rage?'#ffffff':'#ffe060';for(const s of[-1,1]){ctx.fillStyle=ec;ctx.beginPath();ctx.moveTo(s*u*.5,-u*18.4+br);ctx.lineTo(s*u*2,-u*18.9+br);ctx.lineTo(s*u*1.8,-u*18.3+br);ctx.fill();glowDot(s*u*1.2,-u*18.6+br,u*1.1,rage?'#ff4020':'#ff9a30',.8)}
 for(let i=0;i<9;i++){const q=(t*(rage?2.2:1.4)+i/9)%1,x=(i-4)*u*.55+Math.sin(t*4+i)*u*.3;glowDot(x,-u*(20.4+q*(rage?6:4))+br,u*(1.5-q)*1.1,q<.35?'#fff0a0':'#ff6a20',.85*(1-q))}ctx.restore();
 skrArm(u*6.2,SY,po.R,u,1,rage);ctx.restore()}
{const _df=drawFoe;drawFoe=function(e,t){if(!e.T||e.T.rvk==null)return _df(e,t);const tf=ctx.getTransform();try{if(e.T.rvk===9)skrBossDraw(e,t);else skrFoeDraw(e,t)}catch(err){console.error(err)}finally{ctx.setTransform(tf);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';ctx.shadowBlur=0}}}
function skrName(n,rage){fxAdd({layer:'s',T:1.8,draw(f,p){ctx.save();ctx.setTransform(DPR,0,0,DPR,0,0);const a=p<.15?p/.15:p>.7?(1-p)/.3:1;ctx.globalAlpha=a;ctx.font=`bold ${Math.min(46,cw/12)}px "Noto Serif TC",Anuphan,serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.shadowColor=rage?'#ff2a10':'#ff8a30';ctx.shadowBlur=20;ctx.fillStyle='#fff0e0';ctx.fillText(n,cw/2,ch*.2);ctx.restore()}})}
function skrBoom(x,y,R){fxAdd({layer:'a',T:.7,draw(f,p){const z=TZ(),X=sx(x),Y=sy(y);ctx.save();ctx.globalCompositeOperation='lighter';glowDot(X,Y-z*.5,z*R*(1+p),'#ff8a30',.9*(1-p));glowDot(X,Y-z*.5,z*R*.5*(1+p),'#fff0b0',1-p);ctx.restore()}});sparks(x,y,'#ffb050',10,1,4)}
function skrBossCast(e){const i=(e.skI=((e.skI|0)+1)%4),rage=!!e.skrRage;e.skA=i;e.skS=performance.now()/1000;skrName(SKRSK[i],rage);const D=rage?1.25:1;
 if(i===0){const n=rage?15:9,pts=[{x:PL.x,y:PL.y}];for(let k=1;k<n;k++){const a=Math.random()*6.283,r=1.5+Math.random()*10;pts.push({x:PL.x+Math.cos(a)*r,y:PL.y+Math.sin(a)*r})}
  pts.forEach((p,k)=>{const T=1.15+k*.07;fxAdd({layer:'g',T:T+.5,draw(f){const z=TZ(),X=sx(p.x),Y=sy(p.y);ctx.save();if(f.t<T){const q=f.t/T;ctx.strokeStyle='rgba(255,110,50,.85)';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(X,Y,z*2.3,z*1.15,0,0,6.283);ctx.stroke();ctx.fillStyle='rgba(255,90,40,.22)';ctx.beginPath();ctx.ellipse(X,Y,z*2.3*q,z*1.15*q,0,0,6.283);ctx.fill();
    if(q>.55){const h=(1-q)/.45;ctx.globalCompositeOperation='lighter';const mx=X+z*10*h,my=Y-z*26*h;ctx.strokeStyle='rgba(255,180,90,.9)';ctx.lineWidth=z*.6;ctx.beginPath();ctx.moveTo(mx,my);ctx.lineTo(mx+z*3,my-z*7);ctx.stroke();glowDot(mx,my,z*1.4,'#ffd070',1)}}
    if(f.t>=T&&!f.hit){f.hit=1;shake(5);skrBoom(p.x,p.y,2.6);if(hyp(PL.x-p.x,PL.y-p.y)<2.3)hurtMe(e,2*D)}ctx.restore()}})})}
 else if(i===1){const a0=Math.atan2(PL.y-e.y,PL.x-e.x),W=rage?.62:.45,L=24,T=1.1;
  fxAdd({layer:'g',T:T+.9,draw(f){const z=TZ(),X=sx(e.x),Y=sy(e.y);ctx.save();if(f.t<T){ctx.fillStyle=`rgba(255,80,40,${.16+.1*Math.sin(f.t*18)})`;ctx.beginPath();ctx.moveTo(X,Y);ctx.arc(X,Y,z*L,a0-W,a0+W);ctx.closePath();ctx.fill();ctx.strokeStyle='rgba(255,140,80,.8)';ctx.lineWidth=2;ctx.stroke()}
   else{const q=Math.min(1,(f.t-T)/.6);ctx.globalCompositeOperation='lighter';for(let k=0;k<26;k++){const a=a0-W+2*W*(k/25),r=z*L*q*(.85+.15*Math.sin(k*3+f.t*20));glowDot(X+Math.cos(a)*r,Y+Math.sin(a)*r,z*(1.6+Math.sin(k)*.4),k%3?'#ff7a20':'#ffe070',.9*(1-Math.max(0,(f.t-T-.5)/.4)))}}
   if(f.t>=T+.2&&!f.hit){f.hit=1;shake(12);const dx=PL.x-e.x,dy=PL.y-e.y,d=hyp(dx,dy);let da=Math.atan2(dy,dx)-a0;da=Math.atan2(Math.sin(da),Math.cos(da));if(d<L&&Math.abs(da)<W)hurtMe(e,2.5*D)}ctx.restore()}})}
 else if(i===2){const rings=rage?[[4.5,13],[13,22]]:[[4.5,15]];rings.forEach(([R0,R1],k)=>{const T=1.3+k*.7;
  fxAdd({layer:'g',T:T+.7,draw(f){const z=TZ(),X=sx(e.x),Y=sy(e.y);ctx.save();if(f.t<T){ctx.fillStyle=`rgba(255,70,30,${.13+.1*Math.sin(f.t*18)})`;ctx.beginPath();ctx.ellipse(X,Y,z*R1,z*R1*.5,0,0,6.283);ctx.ellipse(X,Y,z*R0,z*R0*.5,0,0,6.283,true);ctx.fill('evenodd');ctx.strokeStyle='rgba(255,140,80,.75)';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(X,Y,z*R1,z*R1*.5,0,0,6.283);ctx.stroke()}
    else{const q=(f.t-T)/.7;ctx.globalCompositeOperation='lighter';for(let j=0;j<22;j++){const a=j/22*6.283,r=R0+(R1-R0)*hash2(j,k+1);const px=e.x+Math.cos(a)*r,py=e.y+Math.sin(a)*r*.5*2;glowDot(sx(px),sy(py)-z*q*6,z*(2.2-q*1.5),j%2?'#ff6a20':'#ffd070',1-q)}}
    if(f.t>=T&&!f.hit){f.hit=1;shake(16);const d=hyp(PL.x-e.x,PL.y-e.y);if(d>R0&&d<R1)hurtMe(e,2.6*D)}ctx.restore()}})})}
 else{const n=rage?9:6;for(let k=0;k<n;k++){const T=.7,dl=k*.38;fxAdd({layer:'g',T:T+.6,delay:dl,p:null,draw(f){if(!f.p)f.p={x:PL.x,y:PL.y};const z=TZ(),X=sx(f.p.x),Y=sy(f.p.y);ctx.save();if(f.t<T){ctx.fillStyle=`rgba(255,90,40,${.25+.15*Math.sin(f.t*30)})`;ctx.beginPath();ctx.ellipse(X,Y,z*1.9,z*.95,0,0,6.283);ctx.fill()}
   else{const q=(f.t-T)/.6;ctx.globalCompositeOperation='lighter';const g=ctx.createLinearGradient(0,Y-z*14,0,Y);g.addColorStop(0,'rgba(255,90,30,0)');g.addColorStop(.5,`rgba(255,140,50,${.85*(1-q)})`);g.addColorStop(1,`rgba(255,240,170,${1-q})`);ctx.fillStyle=g;ctx.fillRect(X-z*1.3*(1-q*.5),Y-z*14,z*2.6*(1-q*.5),z*14)}
   if(f.t>=T&&!f.hit){f.hit=1;shake(4);sparks(f.p.x,f.p.y,'#ffb050',10,1,3);if(hyp(PL.x-f.p.x,PL.y-f.p.y)<1.8)hurtMe(e,1.8*D)}ctx.restore()}})}}}
// ── tick: props, burning ground, hidden places, the king, the boss of the crater
let SKRBT0=0;
function skrTick(dt){if(!skrW()||!S||S.p.hp<=0)return;skrProps();const D=S.W.SKR,O=D.skro,s=skrS();if(!O)return;
 const v=tAt(SC.t,PL.x|0,PL.y|0);if(v===4&&!PL.ride&&!S.mxGod){SKRBT0+=dt;if(SKRBT0>1){SKRBT0=0;const d=PS.mhp*.02;S.p.hp=Math.max(1,S.p.hp-d);floatTxt(PL.x,PL.y-1.4,'ร้อน! -'+nf(d),'#ff7a3a');if(!s.hw){s.hw=1;toast('พื้นร้อนระอุแผดเผาเท้า · เหาะกระบี่ (飛) เพื่อไม่ให้ไหม้','war')}}}else SKRBT0=0;
 O.hid.forEach((h,i)=>{const d=hyp(PL.x-h.x,PL.y-h.y);if(d<8&&!(s.sec>>i&1)){s.sec|=1<<i;const H=SKRH[h.role];let n=0;for(let k=0;k<O.hid.length;k++)if(s.sec>>k&1)n++;banner('ค้นพบสถานที่ลับ',`${H.n} · ${n}/${O.hid.length}`,H.c,3.2,1);log(`ค้นพบสถานที่ลับในภูเขาไฟดาวแดง: ${H.n}`,'gold');sparks(PL.x,PL.y,H.c,30,1,4);save()}
  if(h.role===4&&d<30&&S.day>=(s.kg[i]|0)&&!SC.foes.some(e=>e.skrK===i+1&&!e.dead)){const e=mkFoe(clamp(WD.SKR.L1+1,1,wcap('SKR')),'SKR',h.x,h.y+1,{king:1,T:SKRKT,name:SKRKT.n});e.skrK=i+1;SC.foes.push(e)}});
 const H=O.heart,dh=hyp(PL.x-H.x,PL.y-H.y);let b=SC.foes.find(e=>e.skrB&&!e.dead);
 if(!b&&dh<90&&S.day>=(s.bu|0)){b=mkFoe(clamp(WD.SKR.L1+2,1,wcap('SKR')),'SKR',H.x,H.y,{boss:1,T:SKRBT,name:SKRBT.n});b.skrB=1;b.stun=1e9;b.skrIn=0;b.hx=H.x;b.hy=H.y;if(b.spd)b.spd*=.5;SC.foes.push(b)}
 if(b){if(dh>150&&!b.skrIn)SC.foes=SC.foes.filter(e=>e!==b);const d=hyp(b.x-PL.x,b.y-PL.y);if(!b.skrIn&&d<24){b.skrIn=1;b.stun=0;b.aggro=true;b.skc=2.4;banner(SKRBT.n,'ผู้ใดกล้าย่างเข้าปล่องไฟของข้า','#ff8a3a',3,1,1);shake(16);sparks(b.x,b.y-10,'#ffb050',90,1,8)}
  if(b.skrIn&&!b.skrRage&&b.hp<b.mhp*.4){b.skrRage=1;if(b.spd)b.spd*=1.35;b.skc=Math.min(b.skc,1);banner(SKRBT.n+'คลั่ง!','เปลวไฟแห่งดาวแคระแดงลุกท่วมร่าง · สกิลรุนแรงขึ้น','#ff3a1a',3,1,1);shake(22);skrBoom(b.x,b.y-6,9)}
  if(b.skrIn&&!(b.stun>0)){b.skc-=dt;if(b.skc<=0&&d<36){b.skc=b.skrRage?3+Math.random()*1.2:4.6+Math.random()*1.6;skrBossCast(b)}}}}
{const _u=update;update=function(dt){const r=_u.apply(this,arguments);try{skrTick(dt)}catch(e){console.error(e)}return r}}
{const _bd=bossDown;bossDown=function(e){if(!(skrW()&&e&&(e.skrB||e.skrK)))return _bd.apply(this,arguments);const s=skrS();
 if(e.skrK){s.kg[e.skrK-1]=S.day+3;const c=nearWalk(SC,e.x,e.y+1.5);SC.items.push({k:'chest',x:c.x,y:c.y});banner('ปราบ'+SKRKT.n,'หีบสมบัติในรัง',SKRH[4].c,2.6,1);save();return}
 s.bu=S.day+3;for(let k=0;k<4;k++){const c=nearWalk(SC,e.x+(k-1.5)*1.8,e.y+2);SC.items.push({k:'chest',x:c.x,y:c.y})}const got=[];
 try{const g=clamp(Math.max(gOf(e.r)+1,gOf(S.p.r)),1,22),it=mkItem(g,pick(['wpn','arm','acc']));it.pot=Math.max(it.pot||0,4);S.inv.push(it);got.push(it.n)}catch(x){}try{const n=ri(6,10);addMat('o',szMT(),n);got.push(`${matName('o',szMT())} ×${n}`)}catch(x){}
 banner('ปราบ'+SKRBT.n,'ปล่องภูเขาไฟสงบลง · จะลุกโชนอีกครั้งในอีก 3 วัน','#ffb070',4,1);log(`ปราบ${SKRBT.n} ได้รับ ${got.join(', ')}`,'gold');pillar(e.x,e.y,'#ffc080',3,2);sparks(e.x,e.y-8,'#ffc080',120,1,12);shake(22);dirty=1;save()}}
{const _cc=clampCam;clampCam=function(snap){const b=skrW()&&SC.foes.find(e=>e.skrB&&!e.dead&&e.skrIn);if(!b)return _cc.apply(this,arguments);const d=hyp(b.x-PL.x,b.y-PL.y);if(d>42)return _cc.apply(this,arguments);
 const k=clamp((42-d)/12,0,1),z=baseZ()*(1-.45*k);cam.z=z;let tx=(PL.x+(b.x-PL.x)*.45*k)*TS,ty=(PL.y+(b.y-8-PL.y)*.6*k)*TS;if(snap){cam.x=tx;cam.y=ty}else{cam.x+=(tx-cam.x)*.2;cam.y+=(ty-cam.y)*.2}}}
// ── enter from the obsidian gate on ดินแดนดาวแคระแดง; leave from the gate inside or the corner button
function skrEnter(){if(!S||!SC)return;closeModal&&closeModal();S.skrOn=1;skrReg();if(SC.kind==='world'&&SC.w!=='SKR')S.skrBack={w:SC.w,x:PL.x,y:PL.y+2};
 const go=()=>{const D=S.W.SKR;goWorld('SKR',{x:D.spawn.x,y:D.spawn.y},SKRN);setTimeout(()=>{banner(SKRN,'แดนพิเศษแห่งดินแดนดาวแคระแดง · ลาวาและแนวภูเขาไฟต้องเหาะกระบี่ข้าม','#ffb070',3.5,1);toast('กลางปล่องภูเขาไฟยักษ์คือที่หลับใหลของอสูรเพลิงดาวยักษ์ · มองหาประกายไฟลอยวนในแนวภูเขาไฟ','gold')},1600)};
 if(!S.W.SKR||S.W.SKR.skrv!==SKRV)loading(SKRN,'ลาวาไหลบ่าออกจากแกนดาว...',()=>{delete S.W.SKR;delete WSC.SKR;delete TERR.SKR;for(const k in GEO)if(k.startsWith('SKR:'))delete GEO[k];SKRTO.clear();genWorld('SKR');go()});else go()}
function skrLeave(){const b=S.skrBack;if(b&&WD[b.w]&&S.W[b.w])goWorld(b.w,{x:b.x,y:b.y});else if(S.W.SKY){const p=S.W.SKY.skrp||S.W.SKY.spawn;goWorld('SKY',{x:p.x,y:p.y+2})}else{const D=S.W.m;goWorld('m',{x:D.spawn.x,y:D.spawn.y})}}
function skrTest(){S.skyOn=1;skyReg();if(!S.W.SKY||S.W.SKY.skv!==SKV){delete S.W.SKY;delete WSC.SKY;delete TERR.SKY;for(const k in GEO)if(k.startsWith('SKY:'))delete GEO[k];genWorld('SKY')}const D=S.W.SKY;if(!D.skrp)D.skrp={x:SKI[3].x+60.5,y:SKI[3].y-39.5};
 if(SC.w!=='SKR')S.skrBack=SC.w==='SKY'&&SC.kind==='world'?{w:'SKY',x:PL.x,y:PL.y}:{w:'SKY',x:D.skrp.x,y:D.skrp.y+2};if(SC.w!=='SKY'&&SC.w!=='SKR'&&SC.kind==='world')S.skyBack={w:SC.w,x:PL.x,y:PL.y};skrEnter()}
{const _i=iwxBtn;iwxBtn=function(){_i.apply(this,arguments);const b=document.getElementById('iwx');if(!b)return;
 if(!b._skrh){b._skrh=1;b.addEventListener('click',e=>{if(b._m==='skr'){e.stopImmediatePropagation();closeModal();skrLeave()}},true)}
 if(skrW()){if(b._m!=='skr'){b._m='skr';b.style.display='block';b.textContent='⟲ ออกจาก'+SKRN}}else if(b._m==='skr'){b._m=null;b.style.display='none'}}}
{const _mp=mxPanel;mxPanel=function(){_mp.apply(this,arguments);try{const el=document.getElementById('mxdemo');if(el&&!el.querySelector('[data-a="mxd:skr"]')){const b=document.createElement('button');b.dataset.a='mxd:skr';b.textContent='炎 เข้าภูเขาไฟดาวแดง (ทดสอบ)';b.style.cssText='font:600 13px Anuphan,sans-serif;padding:7px 10px;border-radius:8px;border:1px solid #ff9a5a;background:rgba(70,24,12,.88);color:#fff0e0;text-align:left;cursor:pointer';el.appendChild(b)}}catch(e){}}}
setTimeout(()=>{if(window.__G)Object.assign(window.__G,{skrEnter,skrLeave,skrTest,skrBossCast,skrS})},0);
