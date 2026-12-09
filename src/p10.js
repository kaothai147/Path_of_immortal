// ═════════════ แดนนอก · the Outer Realm beyond แดนเทพ: a void of stars (opens when every law and Dao path is at its peak)
const OW=220,OH=160,OGX=16,OGY=80;
const OT=[{n:'ดาวไร้ปราณ',d:'ไม่มีพลังบำเพ็ญ มีเพียงปุถุชน',mul:.3,top:0,fm:.7,bon:.03,need:0,gL:125,zL:128,col:['#8a8a96','#9a8a6a']},
 {n:'ดาวปราณบาง',d:`ผู้ฝึกตนสูงสุด${REALM[6].n}`,mul:1,top:Lof(6,9),fm:.9,bon:.06,need:0,gL:132,zL:134,col:['#6aa8e0','#7fc06a']},
 {n:'ดาวปราณเข้ม',d:`ผู้ฝึกตนสูงสุด${REALM[11].n}`,mul:2,top:Lof(11,9),fm:1.1,bon:.1,need:1,gL:140,zL:138,col:['#c39bff','#5ad0c0']},
 {n:'ดาวเทพ',d:`ผู้ฝึกตนถึง${REALM[16].n}`,mul:3.5,top:Lof(16,9),fm:1.2,bon:.16,need:2,gL:Lof(17,5),zL:Lof(17,1),col:['#ffd27a','#ff9ad6']},
 {n:'ดาวบรรพกาล',d:`ผู้ฝึกตนถึง${REALM[18].n}`,mul:6,top:Lof(18,9),fm:1.4,bon:.25,need:4,gL:Lof(19,5),zL:Lof(19,1),col:['#ff7a5a','#e8d070']},
 {n:'ดาวเหนือแดน',d:`ผู้ฝึกตนถึง${REALM[21].n}`,mul:10,top:Lof(21,9),fm:1.7,bon:.4,need:7,gL:Lof(21,6),zL:Lof(21,2),col:['#7df9ff','#f0f0ff']}];
const POT=[{n:'ศักยภาพต่ำ',m:1.25,c:'#c9d1cb'},{n:'ศักยภาพกลาง',m:1.6,c:'#6cb9ff'},{n:'ศักยภาพสูง',m:2.1,c:'#c39bff'},{n:'ศักยภาพสุดยอด',m:3,c:'#ffc04d'},{n:'กึ่งศักดิ์สิทธิ์',m:4.5,c:'#ff7a6b'},{n:'ศักดิ์สิทธิ์',m:7,c:'#fff7a8'}];
const OREQ=()=>S.p.r>=15&&daoMin()>=DAO_MAX&&WAYS.every(w=>wayLv(w.k)>=DAO_MAX);
const isSW=w=>typeof w==='string'&&(w[0]==='S'||w[0]==='T')&&w.length>1,restOf=id=>/^s\d/.test(id)?id.slice(1):id,swId=s=>(s.inner?'T':'S')+restOf(s.inner?s.id.slice(2):s.id),ISTAR={};
function iStar(s){const c=ISTAR[s.id];if(c&&c.src===s)return c;const v={src:s,id:'in'+s.id,cs:s.cs+7,rad:1.1,sects:[],inner:1};Object.defineProperties(v,{t:{get:()=>typeof szIT==='function'?szIT(s):s.t,enumerable:true},col:{get:()=>s.col,enumerable:true},name:{get:()=>s.name+'ภายใน',enumerable:true},kind:{get:()=>s.kind,enumerable:true}});return ISTAR[s.id]=v}
function swStar(w){if(!isSW(w))return null;const r=w.slice(1),s=findStar(/^\d/.test(r)?'s'+r:r);return s&&w[0]==='T'?iStar(s):s}
const curStar=()=>SC?(SC.star||(isSW(SC.w)?swStar(SC.w):null)):null;
const inOuter=()=>{if(!SC)return false;if(SC.kind==='space'||SC.kind==='galaxy'||SC.kind==='gspace'||SC.orift)return true;const s=curStar();return!!(s&&!s.inner)};
const pR=s=>s.rad*1.5;let OWAR=null;
// ── every star is a full overworld (continents, cities, sects, dungeons) registered as world 'S<n>'
const SWL=[[1,12],[1,54],[30,99],[100,144],[136,162],[150,189]];
function regStar(s){const w=swId(s);if(WD[w]&&WD[w].src===s&&WD[w].t===s.t)return w;if(WD[w]&&WD[w].src===s){delete S.W[w];delete WSC[w];delete TERR[w]}const b=s.t<=1?'m':s.t===2?'i':'g',[L0,L1]=SWL[s.t],c=hexRGB(s.col),k=s.t===0?.32:.24,dem=s.kind==='demon';
 WD[w]={src:s,t:s.t,n:s.name,g:'星',L0,L1,nC:0,nS:0,star:s.id,base:b,demon:dem,nci:dem?[5,4,4,3,3,3]:[7,5,5,5,4,4],nsi:s.t&&!dem?[3,2,2,2,2,2]:[0,0,0,0,0,0]};
 FOE[w]=s.t>=7?FOE.origin:FOE[b];SEAFOE[w]=SEAFOE[b];OPAL[w]=OPAL[b].map(p=>p.map((v,j)=>Math.round(v*(1-k)+c[j]*k)));S.unlocked[w]=1;return w}
function regStars(){if(S&&S.O)for(const s of S.O.stars){regStar(s);regStar(iStar(s))}galReg();iwReg()}
// ── the inner world is a full overworld 'IW' too; its towns and sects grow with each phase and are all the player's own
const inIW=()=>!!(SC&&(SC.kind==='inner'||SC.w==='IW'));
const IWN=[[0,0,0,0,0,0],[0,0,0,0,0,0],[3,1,1,0,0,0],[5,3,3,2,2,2],[7,4,4,4,3,3],[7,5,5,5,4,4],[8,5,5,5,5,5]],IWS=[[0,0,0,0,0,0],[0,0,0,0,0,0],[1,0,0,0,0,0],[2,1,1,1,1,1],[3,2,2,1,1,1],[3,2,2,2,2,2],[3,2,2,2,2,2]];
function iwReg(){if(!S||!S.iw)return;const ph=S.iw.ph,W0=WD.IW;if(W0&&W0.src===S&&W0.ph===ph)return;const keep=S.W.IW&&W0&&W0.src===S;
 for(const k of Object.keys(GEO))if(k.startsWith('IW:'))delete GEO[k];delete TERR.IW;delete WSC.IW;
 if(!keep||(S.W.IW&&S.W.IW.ph!==ph))delete S.W.IW;const cap=Math.max(8,IWP[ph].cap);
 WD.IW={src:S,ph,n:'โลกภายใน',g:'内',L0:1,L1:cap,nC:0,nS:0,iw:1,base:ph>=5?'g':ph>=4?'i':'m',nci:IWN[ph],nsi:IWS[ph]};const b=WD.IW.base,tint=ph===0?[110,130,230]:[150,170,255];
 FOE.IW=FOE[b];SEAFOE.IW=SEAFOE[b];OPAL.IW=OPAL.m.map((p,i)=>p.map((v,j)=>Math.round(v*(i<=1?.45:.8)+tint[j]*(i<=1?.55:.2))));S.unlocked.IW=1;if(!S.W.IW)genWorld('IW')}
// phase 6: the inner world becomes a vast starfield of its own; each star the player rules has an inner twin to descend to
const IOW=260,IOH=190;
function iSpaceScene(){const sc=mkScene('inner',IOW,IOH);sc.ispace=1;sc.w='IW';sc.name='ห้วงดาวภายใน';sc.walk.fill(1);for(let x=0;x<IOW;x++){sc.walk[x]=0;sc.walk[(IOH-1)*IOW+x]=0}for(let y=0;y<IOH;y++){sc.walk[y*IOW]=0;sc.walk[y*IOW+IOW-1]=0}
 const cx=IOW/2,cy=IOH/2;sc.objs.push({k:'iwcore',x:cx+.5,y:cy-2,r:2.2,mc:'#9fb4ff'});
 const L=iwStarList(),n=L.length,old=seed;seed=(S.seed*13+77)|0;const pts=[];
 L.forEach((s,i)=>{const v=iStar(s),rad=3.2+s.t*.5;let p=null;for(let k=0;k<400&&!p;k++){const a=rand()*6.28,d=18+rand()*Math.min(85,22+n*9),x=cx+Math.cos(a)*d*1.25,y=cy+Math.sin(a)*d*.9;if(x>12&&y>12&&x<IOW-12&&y<IOH-12&&pts.every(q=>hyp(q.x-x,q.y-y)>q.r+rad+8))p={x:Math.round(x),y:Math.round(y),r:rad}}
  if(!p)p={x:cx+20+i*12,y:cy,r:rad};pts.push(p);sc.objs.push({k:'istar',ref:v,x:p.x,y:p.y,rad,r:rad+1.4,mc:v.col,lab:`ลงสู่${v.name}`,use:()=>{S.iwSp={x:p.x,y:p.y+rad+2.5};goStar(v,{inner:1})},draw:drawPlanet})});
 seed=old;iwGalObjs(sc,pts);bakeSpace(sc);const g=sc.cv.getContext('2d'),gr=g.createRadialGradient(cx*TS,cy*TS,0,cx*TS,cy*TS,70*TS);gr.addColorStop(0,'rgba(120,150,255,.35)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,IOW*TS,IOH*TS);return sc}
function iwObjs(sc){const D=S.W.IW;if(D.ph!==S.iw.ph){D.ph=S.iw.ph;for(const q of D.cities.concat(D.sects)){q.own=1;q.rep=100}}
 const P=D.plat;if(S.iw.ph>=6&&S.O)S.O.stars.filter(s=>s.lord).slice(0,6).forEach((s,i)=>{const v=iStar(s),a=i*1.047+.5,p=nearWalk(sc,P.x+Math.cos(a)*16,P.y+Math.sin(a)*12);sc.objs.push({k:'istar',ref:v,x:p.x,y:p.y,r:pR(v)+1,mc:v.col,lab:`เข้าสู่${v.name}`,use:()=>goStar(v,{inner:1}),draw:drawPlanet})})}
const swList=D=>D.sects.length?D.sects:D.cities;
function swObjs(sc){if(sc.w==='IW'){iwObjs(sc);return}const s=swStar(sc.w);if(!s)return;const D=S.W[sc.w];if(!D.swi){D.swi=1;if(s.own||s.inner)for(const q of s.inner?D.cities.concat(D.sects):swList(D)){q.own=1;q.rep=Math.max(q.rep||0,80)}}swX(sc,s,D);if(s.inner)return;
 const P=D.plat,cp={x:P.x+5,y:P.y-1};sc.objs.push({k:'ocore',x:cp.x,y:cp.y,r:1.8,mc:'#fff7a8',lab:s.lord?'แก่นดวงดาว (ดูดซับแล้ว)':'รอยแยกลับ · แก่นดวงดาว',use:()=>openOCore(s),draw:(o2,tt)=>{drawWhirl(o2.x,o2.y,tt);ctx.save();ctx.globalCompositeOperation='lighter';glowDot(sx(o2.x),sy(o2.y),TS*cam.z*2.2,s.lord?'#7fe0a0':'#fff7a8',.3+.1*Math.sin(tt*2));ctx.restore();label(s.lord?'แก่นดวงดาว · ดูดซับแล้ว':'รอยแยกลับ · แก่นดวงดาว',o2.x,o2.y-1.5,'#fff7a8',11,1)}})}
function starChk(st){const s=swStar(st.w);if(!s||s.own||s.inner)return;const D=S.W[st.w];if(swList(D).every(x=>x.own)){s.own=1;banner(`ครอบครอง${s.name}`,`ทุก${D.sects.length?'สำนัก':'เมือง'}ยอมสวามิภักดิ์ · ทำสงครามดวงดาวได้แล้ว`,'#7fe0a0',3,1);log(`ทุก${D.sects.length?'สำนัก':'เมือง'}บน${s.name}ยอมสวามิภักดิ์ ดาวนี้เป็นของท่าน`,'gold')}}
function openStarPlat(){const s=curStar();if(s.inner){modal(headH('門','ประตูโลกภายใน',`${s.name} · ${OT[s.t].n}`,s.col)+`<p>ดาวดวงนี้อยู่ในโลกภายในของท่าน ทุกเมืองและสำนักเป็นของท่าน · บำเพ็ญ ×${OT[s.t].mul}</p><button class="go" data-a="ospace">กลับสู่โลกภายใน</button>`+cstarH(s));return}const T=OT[s.t],D=S.W[swId(s)],L=swList(D),tk=L.filter(x=>x.own).length,nm=D.sects.length?'สำนัก':'เมือง';
 let h=headH('門','ประตูห้วงดาว',`${s.name} · ${T.n}`,s.col)+`<div class="card" style="padding:8px 10px"><div class="row"><span>ความเร็วบำเพ็ญบนดาว</span><span class="k">×${T.mul}</span></div><div class="row"><span>${nm}ที่ยึดแล้ว</span><span class="k">${tk}/${L.length}</span></div><div class="row"><span>สถานะ</span><span class="k">${s.lord?'👑 ท่านคือจ้าวดวงดาว':s.own?'ครอบครองแล้ว':'ยังไม่มีเจ้าของ'}</span></div></div>
 <div class="acts"><button class="act" data-a="ospace"><span class="g">星</span><span><b>กลับสู่ห้วงดาว</b><small>ออกจากดาวนี้</small></span></button><button class="act" data-a="ocinfo:${s.id}"><span class="g">核</span><span><b>รอยแยกลับ · แก่นดวงดาว</b><small>${s.lord?'ดูดซับแล้ว':'ดูดซับเพื่อเป็นจ้าวดวงดาว'}</small></span></button></div>`;
 if(!s.own)h+=`<p class="note">ยึดทุก${nm}บนดาวนี้ (ท้าประลองหรือกวาดล้าง) หรือดูดซับแก่นดวงดาว แล้วดาวนี้จะเป็นของท่าน</p>`;modal(h+galPlatH(s)+(s.gal?'':starWarH(s)))}
function oBon(){if(!S.O)return 0;let b=0;for(const s of S.O.stars)if(s.lord)b+=OT[s.t].bon;return b}
function oCores(){return S.O?S.O.stars.filter(s=>s.lord).length:0}
const findStar=id=>S.O&&S.O.stars.find(s=>s.id===id)||galFind(id);
function oFoe(L,fm,x,y,o){const e=mkFoe(clamp(Math.round(L),1,MAXR*STG),'g',x,y,o);e.hp*=fm;e.mhp*=fm;e.atk*=fm;e.def*=Math.sqrt(fm);e.fm=fm;return e}
function zoneT(x,y){return clamp(Math.floor(hyp(x-OGX,y-OGY)/34),0,5)}
function oRift(kind,x,y){const t=zoneT(x,y),L=OT[t].zL+(kind==='boss'?2:0),fm=OT[t].fm*(kind==='boss'?3.5:kind==='treas'?1.3:1);
 return{id:'r'+uid(),kind,x,y,L,fm,t,cs:ri(1,1e9),until:0,name:kind==='boss'?'รอยแยกจ้าวห้วงดาว':kind==='treas'?'รอยแยกคลังสมบัติ':pick(['รอยแยกเหมืองดารา','รอยแยกสวนดารา'])}}
function genOuter(){if(S.O)return S.O;const pts=[];
 for(let k=0;pts.length<27&&k<5000;k++){const x=30+R()*(OW-40),y=12+R()*(OH-24);if(pts.every(p=>hyp(p.x-x,p.y-y)>13)&&hyp(x-OGX,y-OGY)>14)pts.push({x,y})}
 pts.sort((a,b)=>hyp(a.x-OGX,a.y-OGY)-hyp(b.x-OGX,b.y-OGY));const TL=[0,0,0,0,0,0,1,1,1,1,1,1,2,2,2,2,2,3,3,3,3,4,4,4,5,5,5];
 const stars=pts.map((p,i)=>{const t=TL[Math.min(i,TL.length-1)],T=OT[t],ns=t===0?0:2+(t>2?1:0)+(R()<.5?1:0);
  return{id:'s'+i,name:'ดาว'+nm2(),t,x:Math.round(p.x),y:Math.round(p.y),cs:ri(1,1e9),col:pick(T.col),rad:2+R()*1.5+t*.15,lord:0,own:0,hday:0,
   sects:Array.from({length:ns},()=>({n:'สำนัก'+nm2(),L:clamp(T.top-ri(0,8),1,MAXR*STG),taken:0}))}});
 const rf=[];const free=()=>{for(let k=0;k<400;k++){const x=20+R()*(OW-30),y=8+R()*(OH-16);if(stars.every(s=>hyp(s.x-x,s.y-y)>7)&&hyp(x-OGX,y-OGY)>10&&rf.every(r=>hyp(r.x-x,r.y-y)>8))return{x:Math.round(x),y:Math.round(y)}}return{x:100,y:80}};
 for(let i=0;i<6;i++){const p=free();rf.push(oRift('farm',p.x,p.y))}for(let i=0;i<4;i++){const p=free();rf.push(oRift('treas',p.x,p.y))}for(let i=0;i<2;i++){const p=free();rf.push(oRift('boss',p.x,p.y))}
 S.O={stars,rf};log('ก้าวผ่านขอบแดนเทพ ห้วงดวงดาวอันไร้ที่สิ้นสุดปรากฏต่อหน้า','gold');return S.O}
const hexRGB=h=>{const n=parseInt(h.slice(1),16);return[n>>16,n>>8&255,n&255]};
// ── space scene
function bakeSpace(sc){const c=document.createElement('canvas');c.width=sc.W*TS;c.height=sc.H*TS;const g=c.getContext('2d');g.fillStyle='#04030c';g.fillRect(0,0,c.width,c.height);const old=seed;seed=4242;
 for(let i=0;i<26;i++){const x=rand()*c.width,y=rand()*c.height,r=60+rand()*220,col=['80,40,140','30,60,140','120,30,80','20,100,120'][i%4],gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,`rgba(${col},.32)`);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2)}
 for(let i=0;i<5200;i++){const x=rand()*c.width,y=rand()*c.height,b=rand();g.fillStyle=b>.97?'#ffffff':b>.85?'#c8d4ff':b>.6?'#7a80a8':'#3a3e60';g.fillRect(x|0,y|0,b>.95?2:1,b>.95?2:1)}seed=old;sc.cv=c}
function spaceScene(){const O=genOuter(),sc=mkScene('space',OW,OH);sc.w='g';sc.name='แดนนอก';sc.walk.fill(1);for(let x=0;x<OW;x++){sc.walk[x]=0;sc.walk[(OH-1)*OW+x]=0}for(let y=0;y<OH;y++){sc.walk[y*OW]=0;sc.walk[y*OW+OW-1]=0}sc.spT=1;
 sc.objs.push({k:'ogate',x:OGX,y:OGY,r:2.2,mc:'#ffffff',lab:'ประตูกลับแดนเทพ',use:openOGate,draw:(o,t)=>{drawSpr(portalSpr(),o.x,o.y+.4,1.4+.05*Math.sin(t*4));label('ประตูกลับแดนเทพ',o.x,o.y-1.6,'#ffe8a3',12,1)}});
 for(const s of O.stars)sc.objs.push({k:'ostar',ref:s,x:s.x,y:s.y,r:pR(s)+1.2,mc:s.own?'#7fe0a0':OT[s.t].col[0],lab:`ลงสู่${s.name}`,use:o=>openStarInfo(o.ref),draw:drawPlanet});
 for(const f of O.rf)if(S.day>=f.until)sc.objs.push({k:'orf',ref:f,x:f.x,y:f.y,r:1.8,mc:f.kind==='boss'?'#ff3a3a':f.kind==='treas'?'#ffd27a':'#7fe8d0',lab:f.name,use:o=>openORift(o.ref),draw:drawORift});
 bakeSpace(sc);return sc}
function goSpace(pos){closeModal();loading('แดนนอก','ห้วงดวงดาวอันตรายยิ่งนัก',()=>{const sc=spaceScene();const p=pos&&pos.x?nearWalk(sc,pos.x,pos.y):{x:OGX+3,y:OGY+1};setScene(sc,p.x,p.y);S.p.where={k:'space',x:p.x,y:p.y};save()})}
function openOGate(){modal(headH('門','ประตูแดนนอก','ทางเชื่อมกลับสู่แดนเทพ','#6a5aa0')+`<p>กลับไปยังแท่นเหินฟ้าแห่งแดนเทพ ท่านกลับมาแดนนอกได้ทุกเมื่อจากแท่นเหินฟ้า</p><button class="go" data-a="oback">กลับแดนเทพ</button>`+galGateH())}
// ── planets: a procedural surface per star (by tier) projected onto a rotating sphere, with clouds, atmosphere, rings and moons
const PTX={},PFN=48,PSZ=96;
function planetTex(s){const key=s.id+s.col;if(PTX[key])return PTX[key];const W=256,H=128,old=seed;seed=(s.cs|0)||7;const n1=mkNoise(),n2=mkNoise(),n3=mkNoise(),c=hexRGB(s.col),T=s.t,d=new Uint8ClampedArray(W*H*4),cl=new Float32Array(W*H);
 const mix=(a,b,k)=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,a[2]+(b[2]-a[2])*k];const cr=[];if(T===0||T===4)for(let k=0;k<40;k++)cr.push([rand()*W,rand()*H,2+rand()*rand()*12]);
 for(let y=0;y<H;y++){const lat=y/H;for(let x=0;x<W;x++){const ax=Math.cos(x/W*6.2832),ay=Math.sin(x/W*6.2832),fx=ax*3+9,fy=ay*3+9,f=(nn,sc,o)=>fbm(nn,fx*sc+lat*sc*6.6,fy*sc-lat*sc*6.6,o);
  const e=f(n1,1.3,5),q=f(n2,2.2,4);let col;
  if(T===0){col=mix([70,66,64],[150,140,128],e);col=mix(col,c,.18)}
  else if(T===1){if(e<.5)col=mix([18,46,110],[40,110,190],e*1.9);else if(e<.53)col=[214,200,150];else col=mix(mix([70,140,60],[120,100,60],q),[160,160,150],Math.max(0,e-.68)*3);if(lat<.08||lat>.92)col=mix(col,[240,248,255],.85)}
  else if(T===2){col=mix(mix([40,24,80],c,.5),mix(c,[220,240,255],.4),e);const v=Math.abs(q-.5);if(v<.025)col=mix(col,[140,255,240],1-v/.025)}
  else if(T===3){const b=Math.sin(lat*28+f(n1,1,3)*7);col=mix(mix(c,[255,240,200],.35),mix(c,[90,40,30],.45),b*.5+.5);col=mix(col,[255,255,240],Math.max(0,q-.62)*1.5)}
  else if(T===4){col=mix([40,18,14],[96,50,36],e);const v=Math.abs(q-.5);if(v<.04)col=mix(col,[255,150,40],1-v/.04);if(v<.012)col=[255,236,150]}
  else{const sw=Math.sin(lat*14+f(n1,1,4)*9+x/W*6.28);col=mix(mix(c,[20,40,90],.45),mix(c,[250,255,255],.55),sw*.5+.5);const v=Math.abs(q-.5);if(v<.02)col=mix(col,[255,255,255],1-v/.02)}
  for(const[a,b,r]of cr){const dx=Math.min(Math.abs(x-a),W-Math.abs(x-a)),dd=Math.hypot(dx,(y-b)*1.6);if(dd<r)col=mix(col,T===4?[20,10,8]:[40,38,36],.4*(1-dd/r));else if(dd<r+1.2)col=mix(col,[200,190,180],.25)}
  const i=(y*W+x)*4;d[i]=col[0];d[i+1]=col[1];d[i+2]=col[2];d[i+3]=255;
  if(T===1||T===2||T===5){const k=fbm(n3,fx*1.6+lat*10.6,fy*1.6-lat*10.6,4);cl[y*W+x]=Math.max(0,(k-.55)*3.2)}}}
 seed=old;return PTX[key]={W,H,d,cl,fr:[]}}
function planetFrame(s,k){const P=planetTex(s);if(P.fr[k])return P.fr[k];const N=PSZ,cv=document.createElement('canvas');cv.width=cv.height=N;const g=cv.getContext('2d'),im=g.createImageData(N,N),o=im.data,rot=k/PFN,R=N/2-.5,cloud=s.t===1?[255,255,255]:s.t===2?[220,200,255]:[200,255,255],emit=s.t===4||s.t===5;
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const nx=(x-R)/R,ny=(y-R)/R,r2=nx*nx+ny*ny;if(r2>1)continue;const nz=Math.sqrt(1-r2),lon=Math.atan2(nx,nz)/6.2832+.5,lat=Math.asin(ny)/3.1416+.5;
  const u=((lon+rot)%1+1)%1,v=Math.min(.999,lat),ti=((v*P.H|0)*P.W+(u*P.W|0)),si=ti*4;let r=P.d[si],gg=P.d[si+1],b=P.d[si+2];
  if(P.cl[0]!==undefined){const u2=((lon+rot*2)%1+1)%1,ca=Math.min(.9,P.cl[(v*P.H|0)*P.W+(u2*P.W|0)]);if(ca>0){r+=(cloud[0]-r)*ca;gg+=(cloud[1]-gg)*ca;b+=(cloud[2]-b)*ca}}
  const L=Math.max(0,-nx*.55-ny*.5+nz*.67),lit=.12+.95*L,glow=emit?Math.max(0,(r+gg-260)/255)*.6:0,m=Math.min(1.35,lit+glow),rim=Math.pow(1-nz,3)*.6;
  const i=(y*N+x)*4;o[i]=Math.min(255,r*m+rim*120);o[i+1]=Math.min(255,gg*m+rim*150);o[i+2]=Math.min(255,b*m+rim*220);o[i+3]=255}
 g.putImageData(im,0,0);return P.fr[k]=cv}
function ringPath(X,Y,R0,a0,a1,s,c){for(let k=0;k<5;k++){const rr=R0*(1.45+k*.11);ctx.strokeStyle=`rgba(${c.map(v=>Math.min(255,v+40+k*15)).join(',')},${[.35,.6,.25,.5,.2][k]})`;ctx.lineWidth=Math.max(1.5,R0*.06);ctx.beginPath();ctx.ellipse(X,Y,rr,rr*.28,-.32,a0,a1);ctx.stroke()}}
function drawPlanet(o,t){const s=o.ref,X=sx(o.x),Y=sy(o.y),z=TS*cam.z,R0=(o.rad||pR(s))*z,c=hexRGB(s.col);
 if(X+R0*3<0||Y+R0*3<0||X-R0*3>cv.width||Y-R0*3>cv.height)return;
 ctx.save();ctx.globalCompositeOperation='lighter';glowDot(X,Y,R0*2.1,s.t===1?'#7fb8ff':s.col,.22+.05*Math.sin(t+o.x));ctx.restore();
 const ring=s.t>=3||s.t===2&&s.cs%2===0,moons=s.t===0?0:1+(s.cs>>3)%Math.min(3,s.t+1);
 const moon=(front)=>{for(let k=0;k<moons;k++){const sp=.25+k*.13,a=t*sp+k*2.1+s.cs%7,dx=Math.cos(a)*R0*(1.7+k*.45),dy=Math.sin(a)*R0*(.42+k*.12);if((Math.sin(a)>0)!==front)continue;const mr=Math.max(2,R0*(.11+.04*((s.cs>>k)%3))),mx=X+dx,my=Y+dy;const g=ctx.createRadialGradient(mx-mr*.4,my-mr*.4,mr*.1,mx,my,mr);g.addColorStop(0,'#f4f0e8');g.addColorStop(1,'#3a3640');ctx.fillStyle=g;ctx.beginPath();ctx.arc(mx,my,mr,0,6.28);ctx.fill()}};
 moon(false);if(ring)ringPath(X,Y,R0,Math.PI,2*Math.PI,s,c);
 const fr=planetFrame(s,Math.floor(t*PFN/40+(s.cs%PFN))%PFN);const sm=ctx.imageSmoothingEnabled;ctx.imageSmoothingEnabled=false;ctx.drawImage(fr,X-R0,Y-R0,R0*2,R0*2);ctx.imageSmoothingEnabled=sm;
 ctx.save();ctx.globalCompositeOperation='lighter';const ag=ctx.createRadialGradient(X,Y,R0*.86,X,Y,R0*1.14);ag.addColorStop(0,'rgba(0,0,0,0)');ag.addColorStop(.5,s.t===1?'rgba(110,170,255,.55)':`rgba(${c.join(',')},.45)`);ag.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=ag;ctx.beginPath();ctx.arc(X,Y,R0*1.14,0,6.28);ctx.fill();ctx.restore();
 if(ring)ringPath(X,Y,R0,0,Math.PI,s,c);moon(true);
 if(s.own){ctx.strokeStyle='#7fe0a0';ctx.lineWidth=2;ctx.setLineDash([4,4]);ctx.beginPath();ctx.arc(X,Y,R0*(ring?1.95:1.25)+4,0,6.28);ctx.stroke();ctx.setLineDash([])}
 label(`${s.lord?'👑 ':''}${s.name} · ${OT[s.t].n}`,o.x,o.y-(o.rad||pR(s))*(ring?1.05:1)-1.2,s.own?'#7fe0a0':OT[s.t].col[0],12,1)}
function drawORift(o,t){const f=o.ref;drawWhirl(o.x,o.y,t);if(f.kind==='boss'){ctx.save();ctx.globalCompositeOperation='lighter';glowDot(sx(o.x),sy(o.y),TS*cam.z*3,'#ff3a2a',.35+.15*Math.sin(t*3));ctx.restore()}
 label(`${f.name} · ${rShort(...rsOf(f.L))}`,o.x,o.y-1.4,f.kind==='boss'?'#ff6a55':f.kind==='treas'?'#ffd27a':'#7fe8d0',11,1)}
function openStarInfo(s){const T=OT[s.t],D=S.W[swId(s)],LL=D?swList(D):s.sects,tk=D?LL.filter(x=>x.own).length:s.sects.filter(x=>x.taken).length;modal(headH('星',s.name,`${T.n} · ${T.d}`,s.col)+`<div class="card" style="padding:8px 10px">
 <div class="row"><span>ความเร็วบำเพ็ญบนดาว</span><span class="k">×${T.mul}</span></div><div class="row"><span>จ้าวดวงดาวได้พลัง</span><span class="k">ทุกด้าน +${Math.round(T.bon*100)}%</span></div>
 <div class="row"><span>${D&&!D.sects.length?'เมือง':'สำนัก'}</span><span class="k">${LL.length?`ยึดแล้ว ${tk}/${LL.length}`:(D?'ไม่มี':'ยังไม่ได้สำรวจ')}</span></div><div class="row"><span>ผืนดาว</span><span class="k">หกทวีป · เมืองและสำนักมากมาย</span></div><div class="row"><span>สถานะ</span><span class="k">${s.lord?'👑 ท่านคือจ้าวดวงดาว':s.own?'ครอบครองแล้ว':'ยังไม่มีเจ้าของ'}</span></div></div>
 <button class="go" data-a="ostar:${s.id}">ลงสู่ดาว</button>`)}
// ── star surface
function starScene(s,o){o=o||{};const T=OT[s.t],W=112,H=84,cx=W/2,cy=H/2,sc=mkScene('star',W,H),t=sc.t,c=hexRGB(s.col);sc.w='g';sc.ref=s;sc.star=s;sc.name=s.name;const old=seed;seed=s.cs;
 const land=s.t===0?[128,118,100]:[clamp(c[0]*.45+60,0,255)|0,clamp(c[1]*.55+70,0,255)|0,clamp(c[2]*.4+40,0,255)|0];
 sc.pal={5:[12,12,34],1:land,6:land.map(v=>v*.8|0),11:land.map(v=>Math.min(255,v+40))};const R0=36;
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const a=Math.atan2(y-cy,x-cx),r=R0*(1+.12*Math.sin(a*4+s.cs%7)+.08*Math.sin(a*7)),d=hyp((x-cx)*.8,(y-cy)*1.05);t[y*W+x]=d>r?5:d>r-1.5?11:(rand()<(s.t===0?.02:.06)&&d>4?6:1)}
 for(let i=0;i<W*H;i++)sc.walk[i]=t[i]===1||t[i]===11?1:0;
 sc.objs.push({k:'exit',x:cx+.5,y:cy+7.5,r:1.2,portal:1});const huts=[];
 const spot=(a,d)=>nearWalk(sc,cx+Math.cos(a)*d/.8,cy+Math.sin(a)*d/1.05);
 if(!o.inner){sc.objs.push({k:'ocmd',x:cx-7,y:cy+3,r:1.6,lab:'แท่นบัญชาการดวงดาว',use:openStarCmd,draw:(o2,tt)=>{drawSpr(platIcon(),o2.x,o2.y+.5,1);label(s.own?'แท่นบัญชาการ · สงครามดวงดาว':'แท่นบัญชาการดวงดาว',o2.x,o2.y-1.5,s.own?'#7fe0a0':'#ffe8a3',11,1)}});
  s.sects.forEach((q,i)=>{const p=spot(i*2.2+.4,15);huts.push({x:Math.round(p.x)-2,y:Math.round(p.y)-4,big:1});sc.objs.push({k:'osect',x:p.x,y:p.y,r:2,i,lab:`${q.n}${q.taken?' (ยึดแล้ว)':''}`,use:()=>openOSect(i),draw:(o2)=>label(`${q.n} · ${q.taken?'ของท่าน':rShort(...rsOf(q.L))}`,o2.x,o2.y-4.6,q.taken?'#7fe0a0':'#ffb0a0',11,1)})});
  const cp=spot(-1.2,19);sc.objs.push({k:'ocore',x:cp.x,y:cp.y,r:1.8,lab:s.lord?'แก่นดวงดาว (ดูดซับแล้ว)':'รอยแยกลับ · แก่นดวงดาว',use:()=>openOCore(s),draw:(o2,tt)=>{drawWhirl(o2.x,o2.y,tt);ctx.save();ctx.globalCompositeOperation='lighter';glowDot(sx(o2.x),sy(o2.y),TS*cam.z*2.2,s.lord?'#7fe0a0':'#fff7a8',.3+.1*Math.sin(tt*2));ctx.restore();label(s.lord?'แก่นดวงดาว · ดูดซับแล้ว':'รอยแยกลับ · แก่นดวงดาว',o2.x,o2.y-1.5,'#fff7a8',11,1)}})}
 const hk=o.inner?'ih'+s.id:'h';const hd=o.inner?((S.iw.hd||(S.iw.hd={}))[s.id]):s.hday;
 if(hd!==S.day){if(o.inner)S.iw.hd[s.id]=S.day;else s.hday=S.day;const L=[95,110,125,135,135,135][s.t];for(let k=0;k<(o.inner?24:22);k++){const p=freeTile(sc);if(p&&hyp(p.x-cx,p.y-cy)>3)sc.items.push({k:R()<.5?'ore':'herb',x:p.x,y:p.y,L})}}
 for(let i=0;i<14;i++){const p=freeTile(sc);if(p)sc.npcs.push({x:p.x,y:p.y,tx:p.x,ty:p.y,robe:pick(['#8a5a3a','#5a6a8a','#7a3a4a','#4a7a5a']),trim:'#e6d2a0',hair:pick(['#1a1414','#3a2a1a','#ddd']),name:pname(),t:rand()*3,walk:1,sty:pick(['m','f','old'])})}
 sc.crit=[];if(s.t>0)for(let i=0;i<6;i++){const p=freeTile(sc);if(!p)continue;const L=Math.max(1,T.top-ri(0,30)),[r,ss]=rsOf(L);sc.crit.push({T:{n:'ผู้ฝึกตน',sp:'man'},name:pname(),robe:rCol(r),sty:R()<.4?'f':'m',x:p.x,y:p.y,r,s:ss,f:R()*9,wt:R()*2})}
 seed=old;bakeInterior(sc);sc.huts=huts;const g=sc.cv.getContext('2d');for(const h of huts){drawHut(g,h.x*TS,h.y*TS,1);drawHut(g,(h.x-3)*TS,(h.y+2)*TS,0);drawHut(g,(h.x+3)*TS,(h.y+2)*TS,0)}
 for(const h of huts)for(let yy=h.y;yy<h.y+5;yy++)for(let xx=h.x-3;xx<h.x+7;xx++)if(xx>0&&yy>0&&xx<W&&yy<H&&yy<h.y+3)sc.walk[yy*W+xx]=0;return sc}
function goStar(s,o){o=o||{};closeModal();if(o.inner)s=iStar(findStar(s.id.slice(2))||s);if(!o.legacy){const w=regStar(s);for(const k of Object.keys(WSC))if(isSW(k)&&k!==w)delete WSC[k];for(const k of Object.keys(TERR))if(isSW(k)&&k!==w)delete TERR[k];for(const k of Object.keys(GEO))if((k[0]==='S'||k[0]==='T')&&!k.startsWith(w+':'))delete GEO[k];
  if(o.war)OWAR=s;const D=S.W[w];goWorld(w,D?{x:D.plat.x,y:D.plat.y+3}:null,s.inner?`${s.name} · ดาวในโลกภายใน`:`${s.name} · ${OT[s.t].n} · บำเพ็ญ ×${OT[s.t].mul}`);return}loading(s.name,`${OT[s.t].n} · บำเพ็ญ ×${OT[s.t].mul}`,()=>{const sc=starScene(s,o);setScene(sc,sc.W/2+.5,sc.H/2+4);if(!o.inner)S.p.where={k:'star',id:s.id};if(o.war)startWar(s);save()})}
function leaveStar(){const s=curStar();if(!s)return;if(s.inner){goInner(1);return}if(s.gal){goGal(galById(s.gal),{x:s.x,y:s.y+pR(s)+2.5});return}if(s.kind==='origin'){goGal(galById(S.GX.oh.gal),null);return}goSpace({x:s.x,y:s.y+pR(s)+2.5})}
function openOSect(i){const s=SC.star,q=s.sects[i];if(q.taken){modal(headH('宗',q.n,'สำนักของท่าน','#3a9a6a')+'<p>ศิษย์สำนักยอมสวามิภักดิ์ต่อท่านแล้ว</p>'+arrShopH(3));return}
 modal(headH('宗',q.n,`สำนักแห่ง${s.name}`,'#8a3a3a')+`<p>เจ้าสำนัก <b style="color:${rCol(rsOf(q.L)[0])}">${rName(...rsOf(q.L))}</b> ${OT[s.t].fm>1?`· พลังแดนนอก ×${OT[s.t].fm}`:''}</p><p class="note">บุกยึด: เจ้าสำนักกับศิษย์จะออกมาสู้ ยึดครบทุกสำนักแล้วดาวนี้จะเป็นของท่าน และใช้แท่นบัญชาการทำสงครามดวงดาวได้</p><button class="go" style="background:#7a1020" data-a="osect:${i}">บุกยึดสำนัก</button>`+(s.t>=3?arrShopH(3):''))}
function fightOSect(i){closeModal();const s=SC.star,q=s.sects[i],T=OT[s.t],o=SC.objs.find(o=>o.k==='osect'&&o.i===i);if(!o||q.taken||SC.foes.some(e=>e.osect===i+1&&!e.dead))return;
 const m=oFoe(q.L,T.fm*1.3,o.x,o.y+1,{chief:1,aggro:1,name:'เจ้าสำนัก'+q.n.replace('สำนัก',''),robe:rCol(rsOf(q.L)[0]),T:{n:'เจ้าสำนัก',sp:'man',hum:1,hp:1.2,at:1.1,df:1.1,rng:1}});m.osect=i+1;m.okill=()=>sectWon(s,i);SC.foes.push(m);
 for(let k=0;k<4;k++){const p=nearWalk(SC,o.x+(R()-.5)*5,o.y+2+R()*2),e=oFoe(Math.max(1,q.L-ri(3,9)),T.fm,p.x,p.y,{aggro:1,name:'ศิษย์'+q.n,robe:rCol(rsOf(q.L)[0]),T:{n:'ศิษย์',sp:'man',hum:1,hp:1,at:1,df:1,rng:k%2}});e.osect=i+1;SC.foes.push(e)}
 banner(`บุก${q.n}`,`สังหารเจ้าสำนักเพื่อยึดครอง`,'#ff6a4a',2.2,1,1)}
function sectWon(s,i){const q=s.sects[i];q.taken=1;for(const e of SC.foes)if(e.osect===i+1)e.dead=true;log(`ยึด${q.n}แห่ง${s.name}สำเร็จ`,'gold');toast(`ยึด${q.n}แล้ว`,'gold');
 if(s.sects.every(x=>x.taken)&&!s.own){s.own=1;banner(`ครอบครอง${s.name}`,'ทุกสำนักยอมสวามิภักดิ์ · ทำสงครามดวงดาวได้แล้ว','#7fe0a0',3,1);log(`ทุกสำนักบน${s.name}ยอมสวามิภักดิ์ ดาวนี้เป็นของท่าน`,'gold')}save()}
function openOCore(s){const T=OT[s.t];if(s.lord){modal(headH('核','แก่นดวงดาว',s.name,'#b09040')+`<p>ท่านดูดซับแก่นของ${s.name}แล้ว · พลังทุกด้าน +${Math.round(T.bon*100)}%</p>`);return}const ok=oCores()>=T.need;
 modal(headH('核','รอยแยกลับ · แก่นดวงดาว',s.name,'#b09040')+`<p>ส่วนลึกของรอยแยกมีแก่นดวงดาวและผู้เฝ้า <b style="color:${rCol(rsOf(T.gL)[0])}">${rName(...rsOf(T.gL))}</b> · พลังแดนนอก ×${(T.fm*1.6).toFixed(1)}</p><p>สังหารผู้เฝ้าแล้วดูดซับแก่น ท่านจะเป็น<b>จ้าวดวงดาว</b> ได้พลังทุกด้าน +${Math.round(T.bon*100)}% และบำเพ็ญเร็วขึ้น</p>
 ${ok?`<button class="go" data-a="ocore:${s.id}">เข้ารอยแยกลับ</button>`:`<p class="warnt">แก่นดวงดาวของท่านยังน้อยเกินไป ต้องเป็นจ้าวดวงดาวอย่างน้อย ${T.need} ดวงก่อน (ตอนนี้ ${oCores()})</p>`}`)}
// ── rifts (star core, resource farm, guarded treasure, boss)
function openORift(f){const K={farm:['รอยแยกทรัพยากร','แร่และสมุนไพรระดับบรรพกาล มีผู้เฝ้าคุ้มกัน'],treas:['รอยแยกสมบัติ','อสูรเฝ้าคลังสมบัติ หีบมีอาวุธบรรพกาลพร้อมขั้นศักยภาพ'],boss:['รอยแยกจ้าวห้วงดาว','จ้าวอสูรแห่งห้วงดาว แข็งแกร่งมาก ชนะได้ของมากมาย']}[f.kind];
 modal(headH('裂',f.name,K[0],f.kind==='boss'?'#a02020':'#5a4ab0')+`<p>${K[1]}</p><p>ผู้เฝ้า <b style="color:${rCol(rsOf(f.L)[0])}">${rName(...rsOf(f.L))}</b> · พลังแดนนอก ×${f.fm.toFixed(1)}</p><button class="go" data-a="orf:${f.id}">เข้ารอยแยก</button>`)}
function goORift(rf){closeModal();const ret=SC.kind==='galaxy'?{k:'galaxy',x:PL.x,y:PL.y+2}:SC.kind==='gspace'?{k:'gspace',g:SC.gal.id,x:PL.x,y:PL.y+2}:SC.kind==='world'&&isSW(SC.w)?{k:'sw',w:SC.w,x:PL.x,y:PL.y+2}:SC.kind==='star'?{k:'star',id:SC.star.id}:{k:'space',x:PL.x,y:PL.y+2};
 loading(rf.name,`ผู้เฝ้า ${rName(...rsOf(rf.L))}`,()=>{const d={w:'g',cs:rf.cs,L:rf.L,kind:'rift',name:rf.name,id:rf.id,x:0,y:0};const sc=dunScene(d);sc.orift=rf;sc.oret=ret;
  for(const p of sc.spawnAt||[])sc.foes.push(oFoe(rf.L-ri(1,4),rf.fm*.7,p.x,p.y));
  const bn=rf.kind==='core'?'ผู้เฝ้าแก่น'+rf.star.name:rf.kind==='boss'?'จ้าวห้วงดาว'+nm2():'ผู้เฝ้า'+rf.name.replace('รอยแยก','');
  sc.foes.push(oFoe(rf.L,rf.fm*(rf.kind==='boss'?1:1.6),sc.bossAt.x,sc.bossAt.y,{boss:1,name:bn,T:{n:bn,sp:rf.kind==='boss'?'snake':'ape',pal:rf.kind==='boss'?['#7df9ff','#2a1a6a']:['#fff0a0','#6a3aa0'],hp:1.6,at:1.25,df:1.3}}));
  if(rf.kind==='farm'){const fl=[];for(let i=0;i<sc.W*sc.H;i++)if(sc.walk[i]&&hyp(i%sc.W-sc.start.x,((i/sc.W)|0)-sc.start.y)>4)fl.push(i);for(let k=0;k<36&&fl.length;k++){const i=fl.splice(Math.floor(R()*fl.length),1)[0];sc.items.push({k:R()<.5?'ore':'herb',x:i%sc.W+.5,y:((i/sc.W)|0)+.5,L:135,site:1,locked:1,stone:R()<.3})}}
  setScene(sc,sc.start.x+1,sc.start.y);toast(rf.kind==='core'?'สังหารผู้เฝ้าแก่นดวงดาวที่ส่วนลึกสุด':'สังหารผู้เฝ้าที่ส่วนลึกสุด','war')})}
function oriftClear(e){const rf=SC.orift;if(rf.kind==='gfuse'||rf.kind==='ofuse'){galRiftClear(e,rf);return}SC.objs.push({k:'exit',...nearWalk(SC,e.x+1.5,e.y),r:1.3,portal:1});const got=[];
 const loot=(n,b)=>{for(let i=0;i<n;i++){const it=mkPot(b);got.push(`${it.n} [${POT[it.pot].n}]`)}};
 if(rf.kind==='core'){const s=rf.star;s.lord=1;s.own=1;PS=pst();S.p.hp=PS.mhp;for(let i=0;i<5;i++)setTimeout(()=>{if(SC)sparks(PL.x,PL.y,s.col,30,1,4)},i*250);SHAKE=1;banner('จ้าวดวงดาว',`ดูดซับแก่น${s.name} · พลังทุกด้าน +${Math.round(OT[s.t].bon*100)}%`,'#fff7a8',3.2,1);log(`ดูดซับแก่นดวงดาวของ${s.name} ท่านคือจ้าวดวงดาวแห่ง${s.name}`,'gold');loot(1,Math.max(0,s.t-2))}
 else if(rf.kind==='farm'){for(const it of SC.items)it.locked=0;rf.until=S.day+3;banner('ปราบผู้เฝ้า','เก็บทรัพยากรบรรพกาลได้แล้ว','#7fe8d0',2.2,1)}
 else if(rf.kind==='treas'){for(let k=0;k<3;k++){const c=nearWalk(SC,e.x+(k-1)*1.8,e.y+1.5);SC.items.push({k:'chest',x:c.x,y:c.y})}loot(1,Math.min(3,rf.t));rf.until=S.day+4;banner('คลังสมบัติเปิดออก','หีบสมบัติสามใบ','#ffd27a',2.2,1)}
 else if(rf.kind==='boss'){loot(3,Math.min(4,1+rf.t));const v=Math.round(400*V(rsOf(rf.L)[0])*rf.fm);S.res.s+=v;got.push(`หินวิญญาณ ${nf(v)}`);addMat('o',8,ri(8,14));addMat('h',8,ri(8,14));got.push('แร่และสมุนไพรบรรพกาล');
  for(let k=0;k<2;k++){const c=nearWalk(SC,e.x+(k?1.8:-1.8),e.y+1.5);SC.items.push({k:'chest',x:c.x,y:c.y})}rf.until=S.day+2;const O=S.O;for(let k=0;k<200;k++){const x=30+R()*(OW-40),y=10+R()*(OH-20);if(O.stars.every(s=>hyp(s.x-x,s.y-y)>7)){rf.x=Math.round(x);rf.y=Math.round(y);const t=zoneT(x,y);rf.t=t;rf.L=OT[t].zL+2;rf.fm=OT[t].fm*3.5;break}}
  banner('พิชิตจ้าวห้วงดาว','ของล้ำค่ามากมายร่วงหล่น','#ff6a55',3,1)}
 if(got.length)log(`${rf.name}: ได้ ${got.join(', ')}`,'gold');save()}
function leaveORift(){const r=SC.oret||{k:'space'};if(galBoot(r))return;if(r.k==='sw'&&WD[r.w]){goWorld(r.w,{x:r.x,y:r.y});return}if(r.k==='star'){const s=findStar(r.id);if(s){goStar(s);return}}goSpace(r)}
function mkPot(b){const it=mkItem(8,R()<.65?'wpn':undefined);let p=clamp(b||0,0,5);while(p<5&&R()<.3)p++;it.pot=p;it.val=Math.round((typeof itVal==='function'?itVal(8,15):1e9)*POT[p].m);S.inv.push(it);return it}
// ── star command: owned stars, bonuses and star wars
function openStarCmd(){const s=curStar();let h=headH('令','แท่นบัญชาการดวงดาว',s.name,'#6a5a30');
 if(!s.own)h+=`<p class="note">ยึดทุกสำนักบนดาวนี้ หรือดูดซับแก่นดวงดาวในรอยแยกลับ แล้วดาวนี้จะเป็นของท่าน</p>`;modal(h+starWarH(s))}
function starWarH(s){const mine=S.O.stars.filter(x=>x.own),top=Math.max(-1,...mine.map(x=>x.t));let h=`<p>ดาวที่ครอบครอง ${mine.length} ดวง · จ้าวดวงดาว ${oCores()} ดวง · พลังทุกด้าน +${Math.round(oBon()*100)}%</p>`;
 if(mine.length){const tg=S.O.stars.filter(x=>!x.own&&x.t<=top+1).sort((a,b)=>hyp(a.x-s.x,a.y-s.y)-hyp(b.x-s.x,b.y-s.y)).slice(0,8);
  h+=`<h3>สงครามดวงดาว</h3><p class="note">ยกทัพบุกดาวอื่น ชนะสามระลอกแล้วทุกสำนักบนดาวนั้นจะเป็นของท่าน (บุกได้ถึงดาวที่สูงกว่าดาวของท่านหนึ่งระดับ)</p><div class="acts">${tg.map(x=>`<button class="act" data-a="owar:${x.id}"><span class="g" style="color:${x.col}">星</span><span><b>${x.name}</b><small>${OT[x.t].n} · สำนัก ${x.sects.length}</small></span></button>`).join('')||'<p class="sub">ไม่มีเป้าหมาย</p>'}</div>`}
 return h}
function startWar(s){SC.war={s,wave:0,T:2};banner('สงครามดวงดาว',`บุก${s.name} · ต้านทานสามระลอก`,'#ff6a4a',2.6,1,1)}
function warWave(){const W=SC.war,s=W.s,T=OT[s.t],L=Math.max(60,T.top||60);W.wave++;const n=W.wave===3?5:6+W.wave*2;
 for(let i=0;i<n;i++){const p=nearWalk(SC,PL.x+(R()-.5)*20,PL.y-6+(R()-.5)*8);const boss=W.wave===3&&i===0;const e=oFoe(boss?L:Math.max(1,L-ri(2,10)),T.fm*(boss?1.8:1),p.x,p.y,{aggro:1,chief:boss,name:boss?'แม่ทัพใหญ่แห่ง'+s.name:'ทัพ'+s.name,robe:s.col,T:{n:'ทหารดวงดาว',sp:'man',hum:1,hp:1,at:1,df:1,rng:i%3===0?1:0}});e.war=1;SC.foes.push(e)}
 toast(`ระลอกที่ ${W.wave}/3 · ${n} คน`,'war')}
function warWon(){const s=SC.war.s;SC.war=null;for(const q of s.sects)q.taken=1;s.own=1;const D=S.W[swId(s)];if(D)for(const q of swList(D)){q.own=1;q.rep=Math.max(q.rep||0,80)}const v=Math.round(150*V(rsOf(Math.max(130,OT[s.t].top))[0]));S.res.s+=v;banner(`พิชิต${s.name}`,'ทุกสำนักยอมสวามิภักดิ์','#7fe0a0',3,1);log(`ชนะสงครามดวงดาว ยึด${s.name}ได้ทั้งดวง · ได้หินวิญญาณ ${nf(v)}`,'gold');save()}
// ── per-frame: space spawns and war waves
function iwxBtn(){let b=document.getElementById('iwx');if(!b){const st=document.getElementById('stage');if(!st)return;b=document.createElement('button');b.id='iwx';b.onclick=e=>{e.stopPropagation();const m=b._m;if(!m||!SC||SC.orift)return;closeModal();if(m==='iw')leaveInner();else if(m==='ig')goInner(1);else if(m==='gs')goGalMap({x:SC.gal.x,y:SC.gal.y+6});else leaveStar()};st.appendChild(b)}
 let m=null;if(SC&&!SC.orift){const cs=curStar();if(cs)m=cs.inner?'is':'s';else if(inIW())m=SC.igal?'ig':'iw';else if(SC.kind==='gspace')m='gs'}if(b._m!==m){b._m=m;b.style.display=m?'block':'none';if(m)b.textContent=m==='s'?'⟲ กลับสู่ห้วงดาว':m==='is'||m==='ig'?'⟲ กลับสู่ห้วงดาวภายใน':m==='gs'?'⟲ กลับสู่แดนดาราจักร':'⟲ ออกจากโลกภายใน'}}
function outerTick(dt){if(!SC)return;iwxBtn();galTick(dt);if(OWAR&&SC.kind==='world'&&SC.w===swId(OWAR)){startWar(OWAR);OWAR=null}
 if(SC.kind==='space'){S.p.where={k:'space',x:PL.x,y:PL.y};SC.spT-=dt;if(SC.spT<=0){SC.spT=2.2;for(const e of SC.foes)if(hyp(e.x-PL.x,e.y-PL.y)>45)e.dead=true;
   if(SC.foes.filter(e=>!e.dead).length<9&&hyp(PL.x-OGX,PL.y-OGY)>12){const a=R()*6.28,d=13+R()*4,x=clamp(PL.x+Math.cos(a)*d,2,OW-2),y=clamp(PL.y+Math.sin(a)*d,2,OH-2),t=zoneT(x,y),T0=pick(FOE.g.filter(f=>!f.hum));
    const e=oFoe(OT[t].zL+ri(-2,0),OT[t].fm*(.8+R()*.4),x,y,{name:T0.n+'ห้วงดาว',T:T0});e.okill=oLoot;SC.foes.push(e)}}}
 if(SC.war){const W=SC.war;if(!SC.foes.some(e=>e.war&&!e.dead)){W.T-=dt;if(W.T<=0){if(W.wave>=3)warWon();else{warWave();W.T=2}}}}}
function oLoot(e){const v=Math.round(4*V(e.r)*(e.fm||1));S.res.s+=v;if(R()<.06)addMat(R()<.5?'o':'h',8,1);if(R()<.012){const it=mkPot(0);toast(`ได้ ${it.n} [${POT[it.pot].n}]`,'gold')}}
// ── daily yields from owned stars
function oDay(){if(!S.O)return;let st=0,n=0;for(const s of S.O.stars)if(s.own){st+=Math.round(25*V(rsOf(Math.max(130,OT[s.t].top))[0])*[.3,1,1,1,1.5,2][s.t]);const k=ri(1,2)*(s.t+1);addMat(R()<.5?'o':'h',8,k);n+=k}
 if(st){S.res.s+=st;log(`ดาวที่ครอบครองส่งบรรณาการ: หินวิญญาณ ${nf(st)} · วัตถุดิบบรรพกาล ×${n}`,'gold')}}
// ── UI
function outerPanel(){if(S.p.r<12)return'';if(!S.O){const ok=OREQ();return`<h3>แดนนอก</h3><p class="sub">ห้วงดวงดาวนอกแดนเทพ ไปได้เมื่อถึง${REALM[15].n} กฎธาตุทุกอันและเต๋าทุกสายถึงขั้น ${DAO_MAX} (ตอนนี้กฎต่ำสุด ${daoMin()} · เต๋าต่ำสุด ${Math.min(...WAYS.map(w=>wayLv(w.k)))}) แล้วไปที่แท่นเหินฟ้าแห่งแดนเทพ</p>${ok?'<p class="note" style="color:#7fe0a0">พร้อมข้ามสู่แดนนอกแล้ว</p>':''}`}
 return`<h3>แดนนอก</h3><div class="card" style="padding:8px 10px"><div class="row"><span>ดาวที่ครอบครอง</span><span class="k">${S.O.stars.filter(s=>s.own).length}/${S.O.stars.length}</span></div><div class="row"><span>จ้าวดวงดาว</span><span class="k">${oCores()} ดวง · พลังทุกด้าน +${Math.round(oBon()*100)}%</span></div></div>`}
function outerPlatH(){if(SC.w!=='g')return'';if(S.O||OREQ())return`<h3>แดนนอก</h3><button class="go" data-a="ogo" style="background:#2a1a6a;color:#fff">${S.O?'เดินทางสู่แดนนอก':'ทะลวงขอบฟ้า ก้าวออกจากแดนเทพ'}</button>`;
 return`<p class="note">นอกแดนเทพยังมีแดนนอก ห้วงแห่งดวงดาว ต้องหยั่งรู้กฎธาตุทุกอันและเต๋าทุกสายจนถึงขั้น ${DAO_MAX} จึงจะก้าวออกไปได้</p>`}
// ═════════════ ค่ายกลฝึกฝน · training arrays: bought at a sect's array hall, placed anywhere, multiply what you gain while meditating inside
const ARRK={qi:{n:'ค่ายกลรวมปราณ',d:'บำเพ็ญลมปราณ',c:'#7fe8d0',g:'氣'},law:{n:'ค่ายกลหยั่งรู้กฎเกณฑ์',d:'ความเข้าใจกฎธาตุ',c:'#ffd27a',g:'法'},dao:{n:'ค่ายกลหยั่งรู้เต๋า',d:'ความเข้าใจเต๋าแห่งวิถี',c:'#c39bff',g:'道'}};
const ARRT=['มนุษย์','เซียน','เทพ','เหนือเทพ'],ARRG=[2,3,5,6,8,10,12,16,20,25,35,50].map((m,i)=>({m,t:Math.floor(i/3),n:`${ARRT[Math.floor(i/3)]} ${['ขั้นต้น','ขั้นกลาง','ขั้นสูง'][i%3]}`}));
const arrPrice=i=>Math.round(120*V([3,8,13,17,22,26][ARRG[i].t])*(1+(i%3)*1.5));
function arrKey(){if(!SC||SC.orift||SC.kind==='dun'||SC.kind==='arena')return null;if(SC.kind==='world')return'w:'+SC.w;if(SC.kind==='city'||SC.kind==='sect')return'st:'+SC.ref.id;if(SC.kind==='inner')return'inner';if(SC.kind==='star')return'star:'+SC.star.id;if(SC.kind==='space')return'space';return null}
function arrHere(){const k=arrKey();return k?(S.arr||[]).filter(a=>a.at&&a.at.key===k):[]}
// v96: arrays of the same kind but different tiers (มนุษย์/เซียน/เทพ/เหนือเทพ) stack: the best of each tier in range multiplies together
function arrMul(k){if(!PL.med)return 1;const best=[1,1,1,1];for(const a of arrHere())if(a.k===k&&hyp(PL.x-a.at.x,PL.y-a.at.y)<3.2){const G=ARRG[a.i];best[G.t]=Math.max(best[G.t],G.m)}return best.reduce((x,y)=>x*y,1)*garrMul()}
function arrShopH(tier){let h=`<h3>ร้านแบบค่ายกลฝึกฝน · ระดับ${ARRT[tier]}</h3><p class="note">ซื้อแล้ววางได้ทุกที่ (ยกเว้นในถ้ำและรอยแยก) นั่งสมาธิในวงค่ายกลเพื่อคูณผล · วางหลายชนิดซ้อนกันได้</p><div class="shop">`;
 for(const k in ARRK){const K=ARRK[k];for(let i=tier*3;i<tier*3+3;i++){const c={s:arrPrice(i)},own=(S.arr||[]).some(a=>a.k===k&&a.i===i);h+=`<div class="it"><span class="g" style="color:${K.c}">${K.g}</span><div><b>${K.n} · ${ARRG[i].n}</b><small>${K.d} ×${ARRG[i].m}${own?' · มีแล้ว':''}</small></div><div class="bs"><button class="sbtn ${afford(c)?'hot':'dis'}" data-a="arrb:${k}:${i}">ซื้อ</button><span style="grid-column:1/-1">${costH(c)}</span></div></div>`}}
 return h+'</div>'}
function arrBuy(k,i){i=+i;if(!ARRK[k]||!ARRG[i]||!pay({s:arrPrice(i)}))return;(S.arr||(S.arr=[])).push({id:uid(),k,i,at:null});toast(`ได้แบบ${ARRK[k].n} ${ARRG[i].n} · วางได้ที่แท็บถุงเก็บ`,'gold');log(`ซื้อแบบ${ARRK[k].n} ${ARRG[i].n} (×${ARRG[i].m})`,'gold');dirty=1;save();
 const st=here();if(st&&SC.kind==='sect')openBld('qiarr');else closeModal()}
function arrPanel(){const L=S.arr||[];if(!L.length)return`<h3>ค่ายกลฝึกฝน</h3><p class="sub">ซื้อแบบค่ายกลได้ที่อาคารค่ายกลรวมปราณในสำนัก (สำนักภพมนุษย์ขายระดับมนุษย์ แดนเซียนขายระดับเซียน แดนเทพขายระดับเทพ สำนักบนดวงดาวในแดนนอกขายระดับเหนือเทพ)</p>`;const key=arrKey();
 return`<h3>ค่ายกลฝึกฝน</h3>`+L.map(a=>{const K=ARRK[a.k],here=a.at&&a.at.key===key;return`<div class="it"><span class="g" style="color:${K.c}">${K.g}</span><div><b>${K.n} · ${ARRG[a.i].n}</b><small>${K.d} ×${ARRG[a.i].m} · ${a.at?(here?'วางอยู่ที่นี่':'วางไว้ที่อื่น'):'ยังไม่ได้วาง'}</small></div><div class="bs">${key?`<button class="sbtn hot" data-a="arrp:${a.id}">${a.at?'ย้ายมาที่นี่':'วางที่นี่'}</button>`:''}${a.at?`<button class="sbtn" data-a="arrt:${a.id}">เก็บ</button>`:''}<button class="sbtn" data-a="arrsell:${a.id}">ขาย ${nf(Math.round(arrPrice(a.i)*.4))}</button></div></div>`}).join('')}
function arrPlace(id){const a=(S.arr||[]).find(a=>a.id===+id||a.id===id),key=arrKey();if(!a||!key){toast('วางค่ายกลที่นี่ไม่ได้','war');return}a.at={key,x:PL.x,y:PL.y};sparks(PL.x,PL.y,ARRK[a.k].c,24,1,3);toast(`วาง${ARRK[a.k].n}แล้ว · นั่งสมาธิในวงเพื่อรับผล ×${ARRG[a.i].m}`,'gold');dirty=1;save()}
function arrTake(id){const a=(S.arr||[]).find(a=>a.id===+id||a.id===id);if(!a)return;a.at=null;toast(`เก็บ${ARRK[a.k].n}แล้ว`,'');dirty=1;save()}
function drawArrays(t){const L=arrHere();if(!L.length)return;const z=TS*cam.z;ctx.save();
 for(const a of L){const K=ARRK[a.k],X=sx(a.at.x),Y=sy(a.at.y),R0=3.2*z,on=PL.med&&hyp(PL.x-a.at.x,PL.y-a.at.y)<3.2;ctx.globalCompositeOperation='lighter';ctx.globalAlpha=on?.9:.55;ctx.strokeStyle=K.c;ctx.lineWidth=2;
  ctx.beginPath();ctx.ellipse(X,Y,R0,R0*.5,0,0,6.28);ctx.stroke();ctx.setLineDash([5,6]);ctx.lineDashOffset=-t*15*(a.k==='law'?-1:1);ctx.beginPath();ctx.ellipse(X,Y,R0*.75,R0*.375,0,0,6.28);ctx.stroke();ctx.setLineDash([]);
  ctx.font=`${Math.round(z*.6)}px serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=K.c;for(let i=0;i<8;i++){const an=i*.785+t*.4;ctx.fillText(BAGUA[i],X+Math.cos(an)*R0*.88,Y+Math.sin(an)*R0*.44)}
  ctx.globalAlpha=.18+(on?.12:0);const g=ctx.createRadialGradient(X,Y,0,X,Y,R0);g.addColorStop(0,K.c);g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(X,Y,R0,R0*.5,0,0,6.28);ctx.fill();ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
  label(`${K.n} ×${ARRG[a.i].m}`,a.at.x,a.at.y+1.9,K.c,10)}ctx.restore()}
// ── skill grandeur: the higher the art's grade, its mastery tier and the caster's realm, the grander each cast looks
function gloryOf(t){return(t.g-1)*1.2+Math.floor((t.lv-1)/10)*1.6+Math.max(0,S.p.r-8)*.45}
function runeSeal(x,y,c,r,T,glyph,layer){fxAdd({layer:layer||'g',T,x,y,draw(f,p){const X=sx(f.x),Y=sy(f.y),z=TZ(),a=p<.15?p/.15:p>.7?(1-p)/.3:1,R0=r*z*(.6+.4*Math.min(1,p*4)),rot=p*2.2;ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=a*.85;ctx.strokeStyle=c;ctx.lineWidth=2;
 for(const k of[1,.78,.5]){ctx.beginPath();ctx.ellipse(X,Y,R0*k,R0*k*.5,0,0,6.28);ctx.stroke()}ctx.lineWidth=1.5;ctx.beginPath();for(let i=0;i<=6;i++){const an=rot+i*2.094*2,px=X+Math.cos(an)*R0*.78,py=Y+Math.sin(an)*R0*.39;i?ctx.lineTo(px,py):ctx.moveTo(px,py)}ctx.stroke();
 ctx.fillStyle=c;ctx.font=`700 ${Math.max(9,R0*.16)}px serif`;ctx.textAlign='center';ctx.textBaseline='middle';const G='天地玄黃宇宙洪荒日月星辰';for(let i=0;i<12;i++){const an=-rot+i*.5236;ctx.fillText(G[i],X+Math.cos(an)*R0*.89,Y+Math.sin(an)*R0*.445)}
 if(glyph){ctx.globalAlpha=a*.5;ctx.font=`700 ${R0*.5}px serif`;ctx.fillText(glyph,X,Y)}ctx.restore()}})}
function skyfall(x,y,c,n,spread,m,el){for(let i=0;i<n;i++){const tx=x+(R()-.5)*spread,ty=y+(R()-.5)*spread*.6,d=i*.06+R()*.08;fxAdd({layer:'a',T:.42,delay:d,x:tx,y:ty,draw(f,p){const X=sx(f.x),Y=sy(f.y),z=TZ(),h=ch*.9*(1-p),Yt=Y-h;ctx.save();ctx.globalCompositeOperation='lighter';
  if(p<.8){const g=ctx.createLinearGradient(X,Yt-z*5,X,Yt);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,c);ctx.strokeStyle=g;ctx.lineWidth=z*.45;ctx.beginPath();ctx.moveTo(X-z*1.2,Yt-z*5);ctx.lineTo(X,Yt);ctx.stroke();ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(X,Yt+z*.6);ctx.lineTo(X-z*.25,Yt-z*.8);ctx.lineTo(X+z*.25,Yt-z*.8);ctx.fill()}
  else glowDot(X,Y,z*2.2*(1-(p-.8)/.2+.3),c,.9);ctx.restore()}});
  setTimeout(()=>{if(!SC)return;shock(tx,ty,c,1.6,.35,0,4);sparks(tx,ty,c,5,1,3);if(m)aoe(tx,ty,1.4,m,el)},(d+.36)*1000)}}
function avatarFx(x,y,c,glyph,big){fxAdd({layer:'a',T:big?1.8:1.4,x,y,draw(f,p){const X=sx(f.x),z=TZ(),a=p<.2?p/.2:p>.6?(1-p)/.4:1,H=(big?11:8)*z*(.85+.15*Math.min(1,p*3)),Y=sy(f.y)-H*.15;ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=a*.55;
 const g=ctx.createRadialGradient(X,Y-H*.45,0,X,Y-H*.45,H*.7);g.addColorStop(0,'#ffffff');g.addColorStop(.25,c);g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(X,Y-H*.45,H*.42,H*.62,0,0,6.28);ctx.fill();
 ctx.globalAlpha=a*.8;ctx.fillStyle=c;ctx.shadowColor=c;ctx.shadowBlur=30;ctx.font=`700 ${H*.62}px serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(glyph,X,Y-H*.48);ctx.shadowBlur=0;
 ctx.globalAlpha=a*.7;ctx.strokeStyle='#ffffff';ctx.lineWidth=2;for(let i=0;i<8;i++){const an=i*.785+p*2;ctx.beginPath();ctx.moveTo(X+Math.cos(an)*H*.3,Y-H*.45+Math.sin(an)*H*.3);ctx.lineTo(X+Math.cos(an)*H*.62,Y-H*.45+Math.sin(an)*H*.62);ctx.stroke()}ctx.restore()}})}
function tintFx(c,a,T){fxAdd({layer:'s',T,draw(f,p){ctx.save();ctx.globalAlpha=(1-p)*a;ctx.fillStyle=c;ctx.fillRect(0,0,cw,ch);ctx.restore()}})}
function domainFx(x,y,c,r){fxAdd({layer:'g',T:1.6,x,y,draw(f,p){const X=sx(f.x),Y=sy(f.y),z=TZ(),a=p<.1?p/.1:p>.65?(1-p)/.35:1,R0=r*z;ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=a*.6;
 for(let arm=0;arm<5;arm++){ctx.strokeStyle=arm%2?'#ffffff':c;ctx.lineWidth=2;ctx.beginPath();for(let k=0;k<40;k++){const q=k/40,an=arm*1.2566+q*4+p*3,rr=R0*q;const px=X+Math.cos(an)*rr,py=Y+Math.sin(an)*rr*.5;k?ctx.lineTo(px,py):ctx.moveTo(px,py)}ctx.stroke()}
 ctx.globalAlpha=a*.25;const g=ctx.createRadialGradient(X,Y,0,X,Y,R0);g.addColorStop(0,c);g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(X,Y,R0,R0*.5,0,0,6.28);ctx.fill();ctx.restore()}})}
function slashFx(c){const a=-.5+R()*.3;fxAdd({layer:'s',T:.7,draw(f,p){ctx.save();ctx.globalCompositeOperation='lighter';const L=Math.hypot(cw,ch),e=Math.min(1,p*5),cx=cw/2,cy=ch/2,dx=Math.cos(a)*L/2,dy=Math.sin(a)*L/2;ctx.globalAlpha=1-p;ctx.strokeStyle=c;ctx.lineWidth=14*(1-p)+2;ctx.shadowColor=c;ctx.shadowBlur=30;
 ctx.beginPath();ctx.moveTo(cx-dx,cy-dy);ctx.lineTo(cx-dx+dx*2*e,cy-dy+dy*2*e);ctx.stroke();ctx.strokeStyle='#fff';ctx.lineWidth=3;ctx.stroke();ctx.restore()}})}
let GLT=0,GLB=0;
function castGlory(t,T,tg,dx,dy,m,el,col){if(!SC||!S)return;const G=gloryOf(t),now=performance.now()/1000,big=now-GLT>1.1,x=tg?tg.x:PL.x+dx*3.5,y=tg?tg.y:PL.y+dy*3.5,gl=TT[t.t].g;
 if(G>=2){runeSeal(PL.x,PL.y+.2,col,1.6+Math.min(3,G*.15),.9,null);sparks(PL.x,PL.y,col,Math.min(30,4+G*2),1,3+G*.15)}
 if(G>=5){pillar(x,y,col,.7,.35+Math.min(.5,G*.02));shock(x,y,col,2.4+G*.1,.5,0,6)}
 if(G>=8){skyfall(x,y,col,Math.min(14,3+Math.floor((G-8)*1.2)),3+G*.12,m*.12,el)}
 if(!big)return;GLT=now;
 if(G>=11){avatarFx(PL.x,PL.y,col,gl,G>=15);tintFx(col,.12,.5);shake(4)}
 if(G>=14){domainFx(x,y,col,5+Math.min(4,(G-14)*.6));runeSeal(x,y,col,4+Math.min(3,(G-14)*.4),1.4,gl,'a');for(let i=0;i<3;i++)shock(x,y,i?col:'#ffffff',4+i*2,.9,.1+i*.18,8);shake(8);
  if(now-GLB>6){GLB=now;banner(techName(t),`${gN(t)} · ${tStage(t)[1]} ระดับ ${t.lv}`,col,1.6,1)}}
 if(G>=17){slashFx(col);tintFx('#ffffff',.35,.35);aoe(x,y,4.5,m*.4,el);shake(12)}}
// ── high-grade techniques (เซียน and above): each one a set piece
const isBigFoe=e=>e.boss||e.lord||e.king||e.chief;
function castNew3(ty,t,m,el,col,tg,dx,dy){const x=tg?tg.x:PL.x+dx*3.5,y=tg?tg.y:PL.y+dy*3.5,z0=TZ;
 if(ty==='blackhole'){fxAdd({layer:'a',T:2.9,x,y,acc:0,upd(f,dt){if(f.t>2.5)return;f.acc+=dt;for(const e of SC.foes){if(e.dead)continue;const d=hyp(e.x-f.x,e.y-f.y);if(d<5&&d>.3){const k=(isBigFoe(e)?1.2:3.2)*dt;moveEnt(e,(f.x-e.x)/d*k,(f.y-e.y)/d*k)}}if(f.acc>.35){f.acc-=.35;aoe(f.x,f.y,2.2,m*.12,el)}},
   draw(f,p){const X=sx(f.x),Y=sy(f.y)-TZ()*.6,z=TZ(),grow=Math.min(1,p*5),col2=p>.86?1-(p-.86)/.14:1,R0=z*1.5*grow*col2;ctx.save();ctx.globalCompositeOperation='lighter';
    for(let i=0;i<4;i++){ctx.globalAlpha=.55*col2;ctx.strokeStyle=i%2?'#ffffff':col;ctx.lineWidth=2.5;ctx.beginPath();const rr=R0*(2.2+i*.55);ctx.ellipse(X,Y,rr,rr*.38,f.t*(1.5+i*.4)%6.28*.1+.25,f.t*(3+i)+i,f.t*(3+i)+i+4);ctx.stroke()}
    for(let i=0;i<14;i++){const a=i*.449+f.t*2.5,d=(1-((f.t*1.3+i*.07)%1))*z*5;glowDot(X+Math.cos(a)*d,Y+Math.sin(a)*d*.5,z*.35,col,.8*col2)}ctx.restore();
    ctx.globalAlpha=1;ctx.fillStyle='#000';ctx.beginPath();ctx.arc(X,Y,R0,0,6.28);ctx.fill();ctx.strokeStyle=col;ctx.lineWidth=3;ctx.shadowColor=col;ctx.shadowBlur=20;ctx.stroke();ctx.shadowBlur=0},
   end(f){aoe(f.x,f.y,4,m,el);for(let i=0;i<3;i++)shock(f.x,f.y,i?col:'#ffffff',5+i*2,.7,i*.12,10);sparks(f.x,f.y,col,50,0,7);tintFx('#000000',.35,.4);shake(14)}});shake(3)}
 else if(ty==='starfall'){runeSeal(x,y,col,5.2,2.3,'星');for(let i=0;i<14;i++){const d=.25+i*.12,a=R()*6.28,r=Math.sqrt(R())*4.6,X=x+Math.cos(a)*r,Y=y+Math.sin(a)*r*.6;
   fxAdd({layer:'a',T:.75,delay:d,x:X,y:Y,draw(f,p){const z=TZ(),e=p*p,X0=sx(f.x)-cw*.35*(1-e),Y0=sy(f.y)-ch*.95*(1-e),r0=(.5+e*.5)*z;ctx.save();ctx.globalCompositeOperation='lighter';const g=ctx.createLinearGradient(X0+cw*.12,Y0-ch*.3,X0,Y0);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,col);ctx.strokeStyle=g;ctx.lineWidth=r0*1.4;ctx.beginPath();ctx.moveTo(X0+cw*.12,Y0-ch*.3);ctx.lineTo(X0,Y0);ctx.stroke();glowDot(X0,Y0,r0*3,col,1);glowDot(X0,Y0,r0*1.2,'#ffffff',1);ctx.restore()},
    end(f){aoe(f.x,f.y,1.9,m,el);shock(f.x,f.y,col,2.6,.45,0,7);sparks(f.x,f.y,'#ffffff',8,1,4);shake(4)}})}}
 else if(ty==='heavensword'){const L=11,ex=PL.x+dx*L,ey=PL.y+dy*L;fxAdd({layer:'a',T:1.25,x:PL.x,y:PL.y,draw(f,p){const z=TZ(),X1=sx(f.x+dx*1.5),Y1=sy(f.y+dy*1.5),X2=sx(ex),Y2=sy(ey),ang=Math.atan2(Y2-Y1,X2-X1),len=Math.hypot(X2-X1,Y2-Y1);ctx.save();ctx.globalCompositeOperation='lighter';
    const drop=p<.45?1-p/.45:0,a=p>.75?(1-p)/.25:1;ctx.translate(X1,Y1-drop*ch*.8);ctx.rotate(ang);ctx.globalAlpha=a;const w=z*1.1;const g=ctx.createLinearGradient(0,-w,0,w);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.35,col);g.addColorStop(.5,'#ffffff');g.addColorStop(.65,col);g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;
    ctx.beginPath();ctx.moveTo(0,-w*.6);ctx.lineTo(len,-w*.15);ctx.lineTo(len+w*2,0);ctx.lineTo(len,w*.15);ctx.lineTo(0,w*.6);ctx.fill();ctx.fillStyle='#ffe8a3';ctx.fillRect(-w*.3,-w*1.4,w*.6,w*2.8);ctx.fillRect(-w*2.2,-w*.35,w*1.9,w*.7);ctx.restore()}});
  setTimeout(()=>{if(!SC)return;const hit=new Set();for(let i=1;i<=L*2;i++){const px=PL.x+dx*i*.5,py=PL.y+dy*i*.5;for(const e of SC.foes)if(!e.dead&&!hit.has(e)&&hyp(e.x-px,e.y-py)<1.5){hit.add(e);hurtFoe(e,m,el)}if(i%3===0){shock(px,py,col,1.8,.4,i*.01,5);sparks(px,py,'#ffffff',4,1,3)}}slashFx(col);shake(12)},560)}
 else if(ty==='phoenix'){fxAdd({layer:'a',T:3.4,x:PL.x,y:PL.y,tr:[],acc:0,tgt:tg,upd(f,dt){f.acc+=dt;const p=f.t/f.T;let X,Y;if(p<.78){const a=f.t*5.6;X=PL.x+Math.cos(a)*3.2;Y=PL.y+Math.sin(a)*2-.8}else{const T2=f.tgt&&!f.tgt.dead?f.tgt:{x:PL.x+dx*6,y:PL.y+dy*6},q=(p-.78)/.22;X=f.px+(T2.x-f.px)*q;Y=f.py+(T2.y-.6-f.py)*q;if(!f.dove&&q>.9){f.dove=1;aoe(T2.x,T2.y,3.2,m*3,el);shock(T2.x,T2.y,'#ffb04a',4.5,.6,0,10);sparks(T2.x,T2.y,'#ffd27a',40,1,6);shake(10)}}
    if(p<.78){f.px=X;f.py=Y}f.x=X;f.y=Y;f.tr.unshift([X,Y]);if(f.tr.length>22)f.tr.pop();if(f.acc>.3&&p<.78){f.acc=0;aoe(PL.x,PL.y,4,m,el)}},
   draw(f,p){const z=TZ();ctx.save();ctx.globalCompositeOperation='lighter';f.tr.forEach(([a,b],i)=>{glowDot(sx(a),sy(b),z*(1.3-i*.05),i%3?'#ff7a2a':'#ffd27a',.7*(1-i/22))});const X=sx(f.x),Y=sy(f.y),fl=Math.sin(f.t*18)*.6;ctx.fillStyle='#fff0c0';
    for(const s of[-1,1]){ctx.beginPath();ctx.moveTo(X,Y);ctx.quadraticCurveTo(X+s*z*1.6,Y-z*(1.2+fl),X+s*z*2.6,Y-z*(.2+fl));ctx.quadraticCurveTo(X+s*z*1.4,Y+z*.2,X,Y+z*.3);ctx.fill()}glowDot(X,Y,z*1.6,'#ffb04a',1);ctx.restore()}})}
 else if(ty==='timestop'){const fr=[];for(const e of SC.foes)if(!e.dead&&hyp(e.x-PL.x,e.y-PL.y)<8){const s=isBigFoe(e)?1.2:3;e.stun=Math.max(e.stun||0,s);e.frozen=e.stun;fr.push(e)}tintFx('#c8d4ff',.3,1.2);
  fxAdd({layer:'a',T:3,x:PL.x,y:PL.y,draw(f,p){const X=sx(f.x),Y=sy(f.y)-TZ()*2,z=TZ(),R0=z*3.4,a=p<.1?p/.1:p>.85?(1-p)/.15:1;ctx.save();ctx.globalAlpha=a*.85;ctx.strokeStyle=col;ctx.lineWidth=3;ctx.beginPath();ctx.arc(X,Y,R0,0,6.28);ctx.stroke();ctx.lineWidth=1.5;ctx.font=`700 ${z*.7}px serif`;ctx.fillStyle=col;ctx.textAlign='center';ctx.textBaseline='middle';
    for(let i=0;i<12;i++){const an=i*.5236-1.5708;ctx.fillText('ⅠⅡⅢⅣⅤⅥⅦⅧⅨⅩⅪⅫ'[i],X+Math.cos(an)*R0*.82,Y+Math.sin(an)*R0*.82)}ctx.strokeStyle='#ffffff';ctx.lineWidth=4;const h=-1.5708+p*.3,mn=-1.5708+p*1.2;ctx.beginPath();ctx.moveTo(X,Y);ctx.lineTo(X+Math.cos(h)*R0*.5,Y+Math.sin(h)*R0*.5);ctx.stroke();ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(X,Y);ctx.lineTo(X+Math.cos(mn)*R0*.75,Y+Math.sin(mn)*R0*.75);ctx.stroke();ctx.restore()},
   end(){for(const e of fr)if(!e.dead){hurtFoe(e,m,el);shock(e.x,e.y,col,1.8,.4,0,5);sparks(e.x,e.y,'#ffffff',6,0,3)}slashFx('#ffffff');shake(9)}});shock(PL.x,PL.y,col,8,.8,0,6)}
 else if(ty==='chaos'){domainFx(PL.x,PL.y,col,7);for(let w=0;w<5;w++){setTimeout(()=>{if(!SC)return;const n=4+w*2;for(let i=0;i<n;i++){const a=R()*6.28,r=1+Math.sqrt(R())*6,X=PL.x+Math.cos(a)*r,Y=PL.y+Math.sin(a)*r*.65;fxAdd({layer:'a',T:.45,delay:i*.03,x:X,y:Y,draw(f,p){glowDot(sx(f.x),sy(f.y),TZ()*(1+2*p),i%2?'#c39bff':col,1-p)},end(f){aoe(f.x,f.y,1.7,m*(.6+w*.2),el)}})}
    shock(PL.x,PL.y,w%2?'#c39bff':col,3+w*1.2,.5,0,8);shake(4+w*2);if(w===4){tintFx(col,.3,.5);slashFx('#c39bff');aoe(PL.x,PL.y,7,m*1.5,el)}},w*380)}}
 else if(ty==='dharma'){avatarFx(PL.x,PL.y,'#ffd27a','佛',1);fxAdd({layer:'a',T:4,x:PL.x,y:PL.y,draw(f,p){const X=sx(PL.x),Y=sy(PL.y),z=TZ(),a=p<.1?p/.1:p>.85?(1-p)/.15:1;ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=a*.35;ctx.strokeStyle='#ffd27a';ctx.lineWidth=3;
    for(let i=0;i<12;i++){const an=i*.5236+f.t*.6;ctx.beginPath();ctx.moveTo(X,Y-z*4);ctx.quadraticCurveTo(X+Math.cos(an)*z*4,Y-z*4+Math.sin(an)*z*2.4,X+Math.cos(an)*z*6.5,Y-z*4+Math.sin(an)*z*3.6);ctx.stroke()}ctx.restore()}});
  for(let i=0;i<10;i++)setTimeout(()=>{if(!SC)return;let b=null,bd=7;for(const e of SC.foes){if(e.dead)continue;const d=hyp(e.x-PL.x,e.y-PL.y);if(d<bd&&R()<.7){bd=d;b=e}}const X=b?b.x:PL.x+(R()-.5)*8,Y=b?b.y:PL.y+(R()-.5)*6;
   fxAdd({layer:'a',T:.5,x:X,y:Y,draw(f,p){drawPalm(f.x,f.y,p,'#ffd27a')},end(f){aoe(f.x,f.y,2.2,m,el);shock(f.x,f.y,'#ffe8a3',2.8,.4,0,8);sparks(f.x,f.y,'#ffd27a',12,1,4);shake(6)}})},300+i*360)}}
