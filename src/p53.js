// ═════════════ ทะเลดารา (world 'SKY', realms 32-36 later) — v2: the map itself
// the ground is frozen starlight: land tiles are tinted crystal glass you can see the cosmos through; the gaps between star
// continents are a thin starlight sheet that cracks under you and drops you into the depths (the star current carries you back).
const SKV=2,SKI=[
 {k:'silver',n:'ทุ่งดาวเงิน',x:1600,y:470,rx:330,ry:260,tint:[200,214,240,.55],c:['นครดาวเงิน','เมืองประกายจันทร์'],s:['สำนักดาวเงิน']},
 {k:'pink',n:'ทะเลเนบิวลาชมพู',x:2600,y:880,rx:330,ry:270,tint:[255,140,210,.5],c:['นครเนบิวลา','เมืองหมอกชมพู'],s:['สำนักบุปผาดารา']},
 {k:'blue',n:'ป่าผลึกดาวฟ้า',x:2350,y:1900,rx:330,ry:270,tint:[110,190,255,.52],c:['นครผลึกฟ้า','เมืองดาวน้ำแข็ง'],s:['สำนักผลึกดารา']},
 {k:'red',n:'ดินแดนดาวแคระแดง',x:850,y:1900,rx:330,ry:270,tint:[255,110,80,.5],c:['นครดาวแดง','เมืองเถ้าดารา'],s:['สำนักเพลิงดาวแคระ']},
 {k:'green',n:'ทุ่งออโรราเขียว',x:600,y:880,rx:330,ry:270,tint:[110,255,190,.45],c:['นครออโรรา','เมืองม่านแสง'],s:['สำนักม่านฟ้า']},
 {k:'gold',n:'ดาราจักรทองคำ',x:1600,y:1300,rx:330,ry:280,tint:[255,214,120,.55],c:['นครดาราจักรทอง'],s:['ตำหนักดาราจักร']}];
const SKN='ทะเลดารา';
// v117 (Kao): islands get stronger one realm each, starting at หลุดพ้น (32) on the arrival island → 37-38 at the golden centre
const skIA=i=>Lof(32+Math.min(i,5),1),skIB=i=>i>=5?Lof(38,9):Lof(32+i,9);
function skyReg(){const L0=Lof(32,1),L1=Lof(38,9);
 if(!WD.SKY||WD.SKY.src!==S)WD.SKY={src:S,n:SKN,g:'星',L0,L1,nC:0,nS:0,base:'m',sky:SKV,nci:SKI.map(c=>c.c.length),nsi:SKI.map(c=>c.s.length)};
 FOE.SKY=FOE.g||FOE.m;SEAFOE.SKY=FOE.SKY;OPAL.SKY=MXENC;S.unlocked.SKY=1}
{const _r=regStars;regStars=function(){_r.apply(this,arguments);if(S&&S.skyOn)skyReg()}}
// fixed island layout; small islets from the stock generator stay as little floating rocks
{const _g=geo;geo=function(w){if(w!=='SKY')return _g(w);const key=w+':'+S.seed;if(GEO[key]&&GEO[key].sky===SKV)return GEO[key];const G=_g(w);
 let q=(S.seed^0x5a17)>>>0;const rr=()=>(q=(q*1664525+1013904223)>>>0)/4294967296;
 const cont=SKI.map((m,i)=>{const rot=(rr()-.5)*.5,a=skIA(i),b=skIB(i);return{x:m.x,y:m.y,rx:m.rx,ry:m.ry,rot,cont:1,c:Math.cos(rot),s:Math.sin(rot),a,b,i,name:m.n,skk:m.k}});
 const lobes=[];for(const m of cont){for(let i=0;i<2;i++){const a=rr()*6.28,k=.55+rr()*.2,r=Math.min(m.rx,m.ry)*(.3+rr()*.12),x=m.x+Math.cos(a)*m.rx*k,y=m.y+Math.sin(a)*m.ry*k;const L={x,y,rx:r,ry:r*(.8+rr()*.3),rot:rr()*3,cont:1,par:m};L.c=Math.cos(L.rot);L.s=Math.sin(L.rot);lobes.push(L)}}
 const isl=G.isl.filter(I=>cont.concat(lobes).every(m=>G.ell(m,I.x,I.y)>2.1)).slice(0,18).map(I=>({...I,rx:Math.min(I.rx,26),ry:Math.min(I.ry,22)}));
 return GEO[key]={...G,cont,isl,lm:cont.concat(lobes,isl),sky:SKV}}}
{const _gw=genWorld;genWorld=function(w){const r=_gw.apply(this,arguments);if(w==='SKY'){const D=S.W.SKY,cn={},sn={};
  for(const c of D.cities){const L=SKI[c.ci]||SKI[0];cn[c.ci]=(cn[c.ci]||0);c.name=L.c[cn[c.ci]++%L.c.length]}
  for(const c of D.sects){const L=SKI[c.ci]||SKI[0];sn[c.ci]=(sn[c.ci]||0);c.name=L.s[sn[c.ci]++%Math.max(1,L.s.length)]||c.name}D.skv=SKV}return r}}
// nearest island on an 8-tile grid
let SKG=null;function skyIs(tx,ty){if(!SKG){SKG=new Uint8Array(400*300);for(let y=0;y<300;y++)for(let x=0;x<400;x++){let b=0,bd=1e9;SKI.forEach((c,i)=>{const d=hyp((x*8-c.x)/c.rx,(y*8-c.y)/c.ry);if(d<bd){bd=d;b=i}});SKG[y*400+x]=b}}
 return SKI[SKG[clamp(ty>>3,0,299)*400+clamp(tx>>3,0,399)]]}
// ── recolour: tile id is encoded in G-R (MXENC). Land → tinted star-crystal glass (slightly see-through in the world);
// gaps → thin starlight sheet, almost invisible with faint cracks; a bright rim where land meets a gap.
const SKY_BG=[12,14,38],SKLV=[0,0,.62,.5,.4,.46,.68,.9,.56,.52];let SKV8=null;
function skyRecolor(d,W,H,tile,tr,ppt){const pal=OPAL.m,N=W*H;if(!SKV8||SKV8.length<N)SKV8=new Uint8Array(N);const V=SKV8;
 for(let i=0;i<N;i++){const k=i*4;V[i]=clamp(Math.round((d[k+1]-d[k])/12),0,9)}
 const rim=Math.max(1,Math.round(ppt*.3));
 for(let py=0;py<H;py++){let isl=null,itx=-1;for(let px=0;px<W;px++){const i=py*W+px,k=i*4,v=V[i],sh=d[k]-90;
  const[tx,ty]=tile(px,py),txi=Math.floor(tx);if(!isl||txi>>3!==itx){isl=skyIs(txi,Math.floor(ty));itx=txi>>3}const T=isl.tint;
  if(v>=2){let edge=false;if(px>=rim&&V[i-rim]<2||px<W-rim&&V[i+rim]<2||py>=rim&&V[i-rim*W]<2||py<H-rim&&V[i+rim*W]<2)edge=true;
   const Lv=SKLV[v],sp=hash2(px*7+txi,py*13)>.993?90:0;let r=T[0]*Lv*.72+8,g=T[1]*Lv*.72+10,bb=T[2]*Lv*.72+38;
   if(edge){r=r*.4+T[0]*.6+60;g=g*.4+T[1]*.6+60;bb=bb*.4+T[2]*.6+70}
   d[k]=clamp(r+sh+sp,0,255);d[k+1]=clamp(g+sh+sp,0,255);d[k+2]=clamp(bb+sh+sp,0,255);d[k+3]=tr?(edge?255:178):255;continue}
  const wx=tx*8,wy=ty*8,vein=Math.abs(Math.sin(wx*.11+Math.sin(wy*.05)*3.1)*Math.sin(wy*.09+Math.cos(wx*.04)*2.7));const cr=vein<.035;
  if(tr){d[k]=clamp(T[0]*.5+110,0,255);d[k+1]=clamp(T[1]*.5+120,0,255);d[k+2]=255;d[k+3]=cr?95:26}
  else{const s2=hash2(px,py)>.985?90:0;d[k]=SKY_BG[0]+s2+(cr?30:0);d[k+1]=SKY_BG[1]+s2+(cr?34:0);d[k+2]=SKY_BG[2]+s2+(cr?60:0);d[k+3]=255}}}}
let SKYPUT=null;{const P=CanvasRenderingContext2D.prototype,_p=P.putImageData;P.putImageData=function(img){if(SKYPUT){const f=SKYPUT;SKYPUT=null;try{skyRecolor(img.data,img.width,img.height,f.tile,f.tr,f.ppt)}catch(e){console.error(e)}}return _p.apply(this,arguments)}}
{const _b=bakeWorld;bakeWorld=function(sc){if(sc.w==='SKY')SKYPUT={tile:(x,y)=>[x*OVS,y*OVS],tr:0,ppt:.25};try{return _b.apply(this,arguments)}finally{SKYPUT=null}}}
const SKDECO={};
{const DI=CanvasRenderingContext2D.prototype.drawImage;
 const _wc=worldChunk;worldChunk=function(sc,cx,cy){if(sc.w!=='SKY'||sc.ck.has(cy*1000+cx))return _wc.apply(this,arguments);const X0=cx*CK,Y0=cy*CK;
  SKYPUT={tile:(x,y)=>[X0+x/TS,Y0+y/TS],tr:1,ppt:TS};const I=skyIs(X0+16,Y0+16),T=I.tint,P=CanvasRenderingContext2D.prototype;
  P.drawImage=function(s){if(s&&s.width<=64&&s.height<=96&&s.tagName==='CANVAS'&&arguments.length===3){const key=I.k+'|'+(s.__skid||(s.__skid=Math.random()));let t=SKDECO[key];
    if(!t){t=document.createElement('canvas');t.width=s.width;t.height=s.height;const g=t.getContext('2d');DI.call(g,s,0,0);g.globalCompositeOperation='source-atop';g.globalAlpha=.62;g.fillStyle=`rgb(${T[0]},${T[1]},${T[2]})`;g.fillRect(0,0,t.width,t.height);
     g.globalAlpha=.35;g.fillStyle='#ffffff';for(let i=0;i<4;i++)g.fillRect((Math.random()*t.width)|0,(Math.random()*t.height)|0,1,1);SKDECO[key]=t}arguments[0]=t}return DI.apply(this,arguments)};
  try{return _wc.apply(this,arguments)}finally{SKYPUT=null;P.drawImage=DI}}}
const SKPD=new WeakSet(),skPost=(m)=>{const g=m.c.getContext('2d'),im=g.getImageData(0,0,m.c.width,m.c.height);skyRecolor(im.data,m.c.width,m.c.height,(x,y)=>[m.x+x,m.y+y],0,1);CanvasRenderingContext2D.prototype.putImageData.call(g,im,0,0)};
{const _m=mapDetail;mapDetail=function(sc){const m=_m.apply(this,arguments);if(sc.w==='SKY'&&m&&!SKPD.has(m)){SKPD.add(m);SKYPUT=null;skPost(m)}return m}}
{const _m=miniLocal;miniLocal=function(sc){const m=_m.apply(this,arguments);if(sc.w==='SKY'&&m&&!SKPD.has(m)){SKPD.add(m);SKYPUT=null;skPost(m)}return m}}
// ── the cosmos under the glass: deep space, parallax star fields, nebula clouds, slowly turning galaxies
const SKST=[0,1,2].map(L=>{const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d');let s=31+L*17;const r=()=>(s=(s*16807)%2147483647)/2147483647;
 for(let i=0;i<[260,140,60][L];i++){const x=r()*512,y=r()*512,R=[.6,1,1.6][L]*(.6+r()*.8),hue=r();g.fillStyle=hue<.15?'#ffd8a8':hue<.3?'#a8c8ff':'#ffffff';g.globalAlpha=.4+r()*.6;g.beginPath();g.arc(x,y,R,0,6.283);g.fill();
  if(L===2&&r()<.3){g.globalAlpha=.35;g.fillRect(x-R*4,y-.4,R*8,.8);g.fillRect(x-.4,y-R*4,.8,R*8)}}return c});
const SKNB=(()=>{const c=document.createElement('canvas');c.width=256;c.height=256;const g=c.getContext('2d');let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647;
 for(let i=0;i<22;i++){const x=128+(r()-.5)*150,y=128+(r()-.5)*150,R=30+r()*60;const gr=g.createRadialGradient(x,y,0,x,y,R);gr.addColorStop(0,'rgba(255,255,255,.35)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,R,0,6.283);g.fill()}return c})();
const SKNC={};function skNeb(col){if(SKNC[col])return SKNC[col];const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.drawImage(SKNB,0,0);g.globalCompositeOperation='source-in';g.fillStyle=col;g.fillRect(0,0,256,256);return SKNC[col]=c}
const SKGX=(()=>{const N=384,C=N/2,c=document.createElement('canvas');c.width=c.height=N;const g=c.getContext('2d');g.globalCompositeOperation='lighter';let s=99;const r=()=>(s=(s*16807)%2147483647)/2147483647;
 for(let i=0;i<2600;i++){const arm=i%3,t=r()*4.2,a=t+arm*2.094+(r()-.5)*.5,R=t/4.2*C*.92;const x=C+Math.cos(a)*R,y=C+Math.sin(a)*R;const f=1-t/4.2;g.fillStyle=`rgba(${200+55*f|0},${190+40*f|0},255,${.25+.4*f})`;g.fillRect(x,y,1.4,1.4)}
 const gr=g.createRadialGradient(C,C,0,C,C,C*.35);gr.addColorStop(0,'rgba(255,240,200,.9)');gr.addColorStop(1,'rgba(255,200,150,0)');g.fillStyle=gr;g.beginPath();g.arc(C,C,C*.35,0,6.283);g.fill();return c})();
function skStars(L,x0,y0,z,par){const img=SKST[L],sp=512,ox=((x0*par*z)%sp+sp)%sp,oy=((y0*par*z)%sp+sp)%sp;for(let y=-oy;y<ch;y+=sp)for(let x=-ox;x<cw;x+=sp)ctx.drawImage(img,x,y)}
function skyBack(x0,y0,vw,vh,z){const t=performance.now()/1000;
 const g=ctx.createLinearGradient(0,0,cw,ch);g.addColorStop(0,'#05061a');g.addColorStop(.5,'#0d0a2e');g.addColorStop(1,'#1a0a30');ctx.fillStyle=g;ctx.fillRect(0,0,cw,ch);
 skStars(0,x0,y0,z,.12);
 // galaxies far below
 {const par=.22,sp=900,ox=x0*par*z,oy=y0*par*z,i0=Math.floor(ox/sp)-1,j0=Math.floor(oy/sp)-1;for(let j=0;j<Math.ceil(ch/sp)+3;j++)for(let i=0;i<Math.ceil(cw/sp)+3;i++){const ci=i0+i,cj=j0+j,h=hash2(ci*5+1,cj*3+2);if(h<.45)continue;
   const X=ci*sp-ox+hash2(ci,cj)*sp*.6,Y=cj*sp-oy+hash2(cj,ci)*sp*.6,S=(160+h*260)*Math.max(.6,z/2.5),tilt=.35+hash2(ci+9,cj)*.5;ctx.save();ctx.translate(X,Y);ctx.scale(1,tilt);ctx.rotate(t*.02*(h>.7?1:-1)+h*6);ctx.globalAlpha=.55;ctx.drawImage(SKGX,-S/2,-S/2,S,S);ctx.restore()}}
 // nebulae, coloured by the star continent under the camera
 {const par=.4,sp=420,ox=x0*par*z,oy=y0*par*z,i0=Math.floor(ox/sp)-1,j0=Math.floor(oy/sp)-1;ctx.globalCompositeOperation='lighter';for(let j=0;j<Math.ceil(ch/sp)+3;j++)for(let i=0;i<Math.ceil(cw/sp)+3;i++){const ci=i0+i,cj=j0+j,h=hash2(ci*7,cj*11+3);if(h<.35)continue;
   const X=ci*sp-ox+(hash2(ci,cj+5)-.5)*sp,Y=cj*sp-oy+(hash2(ci+5,cj)-.5)*sp,wx=(X/z+x0)/TS,wy=(Y/z+y0)/TS,I=skyIs(clamp(wx|0,0,WW-1),clamp(wy|0,0,WH-1)),T=I.tint,S=sp*(1.2+h);
   ctx.globalAlpha=.32;ctx.drawImage(skNeb(`rgb(${T[0]},${T[1]},${T[2]})`),X-S/2,Y-S/2,S,S)}ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1}
 skStars(1,x0,y0,z,.35);skStars(2,x0,y0,z,.6)}
function skyFront(x0,y0,z){}
{const _d=drawBG;drawBG=function(x0,y0,vw,vh,z){const on=SC&&SC.w==='SKY'&&SC.kind==='world'&&!SC.cv;if(on)skyBack(x0,y0,vw,vh,z);const r=_d.apply(this,arguments);if(on)try{skyFront(x0,y0,z)}catch(e){}return r}}
// ── clouds: you may step onto them (and fall); paths, spawns and riding limits treat them as open sky
let SKNOS=0;
{const _w=walkable;walkable=function(sc,x,y){if(sc&&sc.w==='SKY'&&sc.kind==='world'&&!WALKM&&sc.lz){x|=0;y|=0;if(x<1||y<1||x>=sc.W-1||y>=sc.H-1)return false;const t=sc.t;if(!t.__m[(y>>5)*CW+(x>>5)])matChunk(t,x>>5,y>>5);const v=sc.walk[y*sc.W+x];
  if(v===2){if(SKNOS&&!PL.ride)return false;return true}}return _w.apply(this,arguments)}}
{const _f=findPath;findPath=function(){SKNOS=1;try{return _f.apply(this,arguments)}finally{SKNOS=0}}}
{const _s=worldSpawn;worldSpawn=function(){SKNOS=1;try{return _s.apply(this,arguments)}finally{SKNOS=0}}}
const SKY_AIR=24,SKY_CRK=1.1;
function skyFallFx(x,y){fxAdd({layer:'a',T:1.2,x,y,draw(f,p){const z=TZ(),X=sx(f.x),Y=sy(f.y),s=1-p*.85;ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=1-p;ctx.strokeStyle='#bfe0ff';ctx.lineWidth=Math.max(1,z*.08);
 for(let i=0;i<9;i++){const a=i*.7+f.x;ctx.beginPath();ctx.moveTo(X,Y);ctx.lineTo(X+Math.cos(a)*z*(1+p*2.5),Y+Math.sin(a)*z*.6*(1+p*2.5));ctx.stroke()}ctx.globalCompositeOperation='source-over';
 ctx.fillStyle='#1a1a30';ctx.globalAlpha=(1-p);ctx.beginPath();ctx.ellipse(X,Y-z*.5*s+p*z*1.5,z*.3*s,z*.7*s,p*5,0,6.283);ctx.fill();ctx.restore()}})}
function skyCrackFx(x,y,p){fxAdd({layer:'g',T:.12,x,y,draw(f){const z=TZ(),X=sx(f.x),Y=sy(f.y);ctx.save();ctx.strokeStyle=`rgba(200,230,255,${.4+.5*p})`;ctx.lineWidth=Math.max(1,z*.06);for(let i=0;i<7;i++){const a=i*.9+f.x*3;let px=X,py=Y;ctx.beginPath();ctx.moveTo(px,py);for(let k=0;k<3;k++){px+=Math.cos(a+k*.4)*z*(.3+p*.8);py+=Math.sin(a+k*.4)*z*.5*(.3+p*.8);ctx.lineTo(px,py)}ctx.stroke()}ctx.restore()}})}
let SKCT=0;
function skyTick(dt){if(!S||!SC||SC.w!=='SKY'||SC.kind!=='world'||!PL||S.p.hp<=0)return;const x=PL.x|0,y=PL.y|0,v=SC.walk[y*SC.W+x];
 if(v!==2){SKCT=0;if(v===1||v===3){S.skySafe={x:PL.x,y:PL.y};const I=skyIs(x,y);if(I&&SC.skyI!==I.k){SC.skyI=I.k;banner(I.n,SKN,`rgb(${I.tint[0]},${I.tint[1]},${I.tint[2]})`,2,1)}}return}
 const s=S.skySafe||S.W.SKY.spawn;if(PL.ride){SKCT=0;if(hyp(PL.x-s.x,PL.y-s.y)<SKY_AIR)return;PL.ride=false;toast('แรงดึงจากห้วงลึกใต้ทะเลดารารุนแรงเกินไป กระบี่เสียการทรงตัว!','war')}
 if(SKCT===0&&!(SC.skyCT>S.t)){SC.skyCT=S.t+4;floatTxt(PL.x,PL.y-1.6,'พื้นแสงดาวบาง · กำลังร้าว!','#bfe0ff')}
 SKCT+=dt;skyCrackFx(PL.x,PL.y,Math.min(1,SKCT/SKY_CRK));if(SKCT<SKY_CRK)return;SKCT=0;
 skyFallFx(PL.x,PL.y);PL.path=null;PL.dest=null;const dmg=Math.round((PS.mhp||1)*.1);S.p.hp=Math.max(1,S.p.hp-dmg);PL.x=s.x;PL.y=s.y;PL.invul=Math.max(PL.invul||0,1);
 setTimeout(()=>{try{sparks(PL.x,PL.y,'#bfe0ff',24,1,3);floatTxt(PL.x,PL.y-1.6,'ดาราพัดกลับขึ้นมา −10%','#bfe0ff')}catch(e){}},50);
 if(!(SC.skyFT>S.t)){SC.skyFT=S.t+3;toast('พื้นแสงดาวแตก ร่วงสู่ห้วงลึก · กระแสดาราพัดท่านกลับขึ้นมา (โลหิต −10%)','war')}}
{const _u=update;update=function(dt){const r=_u.apply(this,arguments);try{skyTick(dt)}catch(e){}return r}}
// ── enter / leave (test button for now; the real gate comes with realms 32-36)
function skyEnter(){if(!S||!SC)return;if(SC.w==='SKY'&&SC.kind==='world')return;S.skyOn=1;skyReg();
 S.skyBack=SC.kind==='world'&&SC.w!=='SKY'?{w:SC.w,x:PL.x,y:PL.y}:(S.skyBack||null);
 const go=()=>{const D=S.W.SKY;goWorld('SKY',{x:D.spawn.x,y:D.spawn.y},SKN);setTimeout(()=>banner(SKN,'แสงดาวแข็งตัวเป็นแผ่นดิน · ใต้เท้าคือจักรวาลทั้งใบ','#d8e8ff',3.5,1),1600)};
 if(!S.W.SKY||S.W.SKY.skv!==SKV)loading(SKN,'แสงดาวกำลังก่อตัวเป็นแผ่นดิน...',()=>{delete S.W.SKY;delete WSC.SKY;delete TERR.SKY;for(const k in GEO)if(k.startsWith('SKY:'))delete GEO[k];genWorld('SKY');go()});else go()}
function skyLeave(){const b=S.skyBack;if(b&&WD[b.w]&&S.W[b.w])goWorld(b.w,{x:b.x,y:b.y});else{const D=S.W.m;goWorld('m',{x:D.spawn.x,y:D.spawn.y})}}
{const _i=iwxBtn;iwxBtn=function(){_i.apply(this,arguments);const b=document.getElementById('iwx');if(!b)return;
 if(!b._skh){b._skh=1;b.addEventListener('click',e=>{if(b._m==='sky'){e.stopImmediatePropagation();closeModal();skyLeave()}},true)}
 if(SC&&SC.w==='SKY'&&SC.kind==='world'){if(b._m!=='sky'){b._m='sky';b.style.display='block';b.textContent='⟲ ออกจาก'+SKN}}else if(b._m==='sky'){b._m=null;b.style.display='none'}}}
{const _ax=actX;actX=function(k,v,x){if(k==='mxd'&&v==='sky'&&!window.MX_MAIN){skyEnter();return true}return _ax.apply(this,arguments)}}
{const _mp=mxPanel;mxPanel=function(){_mp.apply(this,arguments);try{const el=document.getElementById('mxdemo');if(el&&!el.querySelector('[data-a="mxd:sky"]')){const b=document.createElement('button');b.dataset.a='mxd:sky';b.textContent='星 เข้าทะเลดารา (แมพใหม่)';b.style.cssText='font:600 13px Anuphan,sans-serif;padding:7px 10px;border-radius:8px;border:1px solid #9fd8ff;background:rgba(20,50,90,.88);color:#e8f6ff;text-align:left;cursor:pointer';el.appendChild(b)}}catch(e){}}}
setTimeout(()=>{if(window.__G)Object.assign(window.__G,{skyEnter,skyLeave,skyIs,SKI})},0);
