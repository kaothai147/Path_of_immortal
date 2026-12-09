// ═════════════ ป่าดารา v4: behind the same tree gate, the forest is a whole world map ('SKF') — open star meadows,
// light woods you can walk through, and dense ancient forest that only a flying sword can cross. No cities, no sects.
const SKFV=1;
const SKFWA=[[1600,1840,0],[2400,1250,1],[2160,1760,2],[2220,640,3],[780,1200,4],[1600,1180,5],[980,620,1],[940,1780,4],[1600,560,3],[2500,900,2]];
const SKFZN=['ป่ามรกตแสงเหนือ','ป่าม่านออโรรา','ป่าหยกเรืองแสง','ป่าแสงม่วงขอบฟ้า','ป่าเฟิร์นดารา','ใจกลางป่าออโรรา'];
// green aurora theme (Kao: the star forest is the special forest of ทุ่งออโรราเขียว)
const SKFAUR=[[90,240,160],[80,225,215],[150,255,190],[165,135,255],[120,255,140],[210,255,170]];
let SKFTG=null;
function skfTG(){if(SKFTG)return SKFTG;const W=400,H=300,c=new Float32Array(W*H*3),z=new Uint8Array(W*H);for(let y=0;y<H;y++)for(let x=0;x<W;x++){let r=0,g=0,b=0,s=0,bi=0,bq=0;const X=x*8+4,Y=y*8+4;
 for(const[ax,ay,i]of SKFWA){const q=1/(Math.pow(hyp(X-ax,Y-ay),2.3)+900),T=SKFAUR[i];r+=T[0]*q;g+=T[1]*q;b+=T[2]*q;s+=q;if(q>bq){bq=q;bi=i}}const k=(y*W+x)*3;c[k]=r/s;c[k+1]=g/s;c[k+2]=b/s;z[y*W+x]=bi}return SKFTG={c,z}}
const skfTW=(x,y)=>{const G=skfTG(),k=(clamp(y>>3,0,299)*400+clamp(x>>3,0,399))*3;return[G.c[k],G.c[k+1],G.c[k+2]]};
const skfZW=(x,y)=>skfTG().z[clamp(y>>3,0,299)*400+clamp(x>>3,0,399)];
const skfW=()=>!!(SC&&SC.w==='SKF'&&SC.kind==='world');
const skfWS=()=>{const s=skfS();return s.w||(s.w={sec:0,st:0,sw:0,fr:{},gr:{},kg:{},got:[],gd:-1,bu:0})};
function skfReg(){const L0=Lof(31,3),L1=Lof(31,9);if(!WD.SKF||WD.SKF.src!==S)WD.SKF={src:S,n:SKFN,g:'林',L0,L1,nC:0,nS:0,one:1,base:'m',nci:[0],nsi:[0],skfw:SKFV};FOE.SKF=SKFT;SEAFOE.SKF=[SKFT[4]];OPAL.SKF=MXENC;S.unlocked.SKF=1}
{const _r=regStars;regStars=function(){_r.apply(this,arguments);if(S&&S.skfOn)skfReg()}}
{const _g=geo;geo=function(w){const G=_g(w);if(w==='SKF'&&!G.skfd){G.skfd=1;G.cont[0].name=SKFN;G.lm=G.lm.filter(m=>!G.isl.includes(m));G.isl=[]}return G}}
// terrain: 3 open star meadow, 4 light wood (walk), 6 dense ancient forest (fly only), 8 qi crystals, 0-1 star lakes
{const _b=baseAt;baseAt=function(w,x,y){const v=_b(w,x,y);if(w!=='SKF'||v<=2)return v;const G=geo(w),d=fbm(G.n2,x/75+3,y/75+5,4)+(fbm(G.n4,x/16,y/16,2)-.5)*.1;if(v>=6||d>.565)return 6;if(d>.47)return 4;return v===8?8:3}}
{const _sd=spawnDun;spawnDun=function(w){if(w==='SKF')return;return _sd.apply(this,arguments)}}
{const _gw=genWorld;genWorld=function(w){const r=_gw.apply(this,arguments);if(w!=='SKF')return r;const D=S.W.SKF,G=geo(w),c=G.cont[0];D.duns=[];
 let sp={x:c.x,y:c.y+c.ry*.6};for(let q=.85;q>.3;q-=.03){const x=c.x,y=c.y+c.ry*q;if(geoAt(w,x,y).e<.8){sp={x:x+.5,y:y+.5};break}}D.spawn=sp;D.plat={x:sp.x,y:sp.y-6};
 let s=(S.seed^0x51f0)>>>0;const rr=()=>(s=(s*1664525+1013904223)>>>0)/4294967296;const inC=(emax)=>{for(let k=0;k<400;k++){const a=rr()*6.283,q=Math.sqrt(rr())*emax,x=c.x+Math.cos(a)*q*c.rx,y=c.y+Math.sin(a)*q*c.ry;if(geoAt(w,x,y).e<.95)return{x:Math.floor(x)+.5,y:Math.floor(y)+.5}}return{x:c.x,y:c.y}};
 const O={heart:{x:Math.floor(c.x)+.5,y:Math.floor(c.y)+.5},pools:[],hid:[],res:[],dig:[]},far=(p,L,d)=>L.every(o=>hyp(o.x-p.x,o.y-p.y)>d);
 for(let k=0;k<300&&O.pools.length<4;k++){const p=inC(.85);if(far(p,O.pools,260)&&hyp(p.x-O.heart.x,p.y-O.heart.y)>200&&hyp(p.x-sp.x,p.y-sp.y)>120)O.pools.push(p)}
 for(let k=0;k<3000&&O.hid.length<12;k++){const p=inC(.92);if(baseAt(w,p.x|0,p.y|0)!==6)continue;if(!far(p,O.hid,150)||!far(p,O.pools,60)||hyp(p.x-O.heart.x,p.y-O.heart.y)<90||hyp(p.x-sp.x,p.y-sp.y)<60)continue;O.hid.push({x:p.x,y:p.y,role:O.hid.length%6})}
 for(let k=0;k<280;k++){const p=inC(.95);O.res.push({id:'r'+k,k:rr()<.6?'herb':'ore',x:p.x,y:p.y})}
 for(let k=0;k<160;k++){const p=inC(.95);O.dig.push({id:'d'+k,x:p.x,y:p.y})}
 D.skfo=O;D.skfv=SKFV;const t=TERR.SKF;if(t&&t.__fin){skfwClear(t);delete WSC.SKF}return r}}
function skfwClear(t){const D=S.W.SKF,O=D&&D.skfo;if(!D)return;if(O){clearAt(t,O.heart.x|0,O.heart.y|0,28);for(const p of O.pools)clearAt(t,p.x|0,p.y|0,11);for(const h of O.hid)clearAt(t,h.x|0,h.y|0,6)}clearAt(t,D.spawn.x|0,D.spawn.y|0,9)}
{const _ft=finishTerrain;finishTerrain=function(w,t){if(w==='SKF')skfwClear(t);return _ft.apply(this,arguments)}}
// ── ground: starlight glass over the cosmos (same look as the star sea); dense forest floor darker, meadows lighter
const SKFLV={2:.95,3:.55,4:.4,5:.5,6:.26,7:.7,8:1,9:.95},SKFAL={2:235,3:175,4:195,5:200,6:225,7:230,8:235,9:230};
function skfwRecolor(d,W,H,tile,tr,ppt){const N=W*H;if(!SKV8||SKV8.length<N)SKV8=new Uint8Array(N);const V=SKV8;for(let i=0;i<N;i++){const k=i*4;V[i]=clamp(Math.round((d[k+1]-d[k])/12),0,9)}const rim=Math.max(1,Math.round(ppt*.3));
 for(let py=0;py<H;py++)for(let px=0;px<W;px++){const i=py*W+px,k=i*4,v=V[i],sh=d[k]-90,[tx,ty]=tile(px,py),T=skfTW(tx|0,ty|0);
  if(v>=2){const edge=px>=rim&&V[i-rim]<2||px<W-rim&&V[i+rim]<2||py>=rim&&V[i-rim*W]<2||py<H-rim&&V[i+rim*W]<2,dense=v===6,lv=SKFLV[v]??.5,sp=hash2(px*7+(tx|0),py*13)>(dense?.997:.993)?90:0;
   let r=T[0]*lv*.75+8,g=T[1]*lv*.75+10,b=T[2]*lv*.75+34;if(edge){r=r*.4+T[0]*.6+60;g=g*.4+T[1]*.6+60;b=b*.4+T[2]*.6+70}
   d[k]=clamp(r+sh+sp,0,255);d[k+1]=clamp(g+sh+sp,0,255);d[k+2]=clamp(b+sh+sp,0,255);d[k+3]=tr?(edge?255:SKFAL[v]??210):255;continue}
  if(tr){d[k]=T[0]*.3;d[k+1]=T[1]*.3;d[k+2]=T[2]*.4+30;d[k+3]=hash2(px,py)>.996?160:20}else{const s2=hash2(px,py)>.985?90:0;d[k]=SKY_BG[0]+s2;d[k+1]=SKY_BG[1]+s2;d[k+2]=SKY_BG[2]+s2+20;d[k+3]=255}}}
let SKFPUT=null;{const P=CanvasRenderingContext2D.prototype,_p=P.putImageData;P.putImageData=function(img){if(SKFPUT){const f=SKFPUT;SKFPUT=null;try{skfwRecolor(img.data,img.width,img.height,f.tile,f.tr,f.ppt)}catch(e){console.error(e)}}return _p.apply(this,arguments)}}
{const _b=bakeWorld;bakeWorld=function(sc){if(sc.w==='SKF')SKFPUT={tile:(x,y)=>[x*OVS,y*OVS],tr:0,ppt:.25};try{return _b.apply(this,arguments)}finally{SKFPUT=null}}}
{const DI=CanvasRenderingContext2D.prototype.drawImage;const _wc=worldChunk;worldChunk=function(sc,cx,cy){if(sc.w!=='SKF'||sc.ck.has(cy*1000+cx))return _wc.apply(this,arguments);const X0=cx*CK,Y0=cy*CK;SKFPUT={tile:(x,y)=>[X0+x/TS,Y0+y/TS],tr:1,ppt:TS};const P=CanvasRenderingContext2D.prototype;
 P.drawImage=function(s){if(s&&s.tagName==='CANVAS'&&s.width<=64&&s.height<=96&&arguments.length===3)return;return DI.apply(this,arguments)};try{return _wc.apply(this,arguments)}finally{SKFPUT=null;P.drawImage=DI}}}
{const SP=new WeakSet(),post=m=>{const g=m.c.getContext('2d'),im=g.getImageData(0,0,m.c.width,m.c.height);skfwRecolor(im.data,m.c.width,m.c.height,(x,y)=>[m.x+x,m.y+y],0,1);CanvasRenderingContext2D.prototype.putImageData.call(g,im,0,0)};
 const _m=mapDetail;mapDetail=function(sc){const m=_m.apply(this,arguments);if(sc.w==='SKF'&&m&&!SP.has(m)){SP.add(m);SKFPUT=null;post(m)}return m};
 const _n=miniLocal;miniLocal=function(sc){const m=_n.apply(this,arguments);if(sc.w==='SKF'&&m&&!SP.has(m)){SP.add(m);SKFPUT=null;post(m)}return m}}
{const _d=drawBG;drawBG=function(x0,y0,vw,vh,z){if(SC&&SC.w==='SKF'&&SC.kind==='world'&&!SC.cv)try{skyBack(x0,y0,vw,vh,z)}catch(e){}return _d.apply(this,arguments)}}
// ── trees: big crystal pixel trees, dense in the ancient forest, scattered in the light woods
const SKFZV=[[7,7,8,11,7,9],[9,10,9,11,7,8],[8,8,9,11,1,7],[10,10,6,11,9,7],[7,8,11,11,9,7],[7,10,9,8,11,10]],SKFTO=new Map();
function skfwTrees(){const sc=SC,z=cam.z,vw=cw/z/TS,vh=ch/z/TS,cx=cam.x/TS,cy=cam.y/TS,key=`${Math.round(cx/3)},${Math.round(cy/3)},${Math.round(vw/4)}`;if(sc.skfK===key)return;sc.skfK=key;
 const Sx=1.75,Sy=1.7,x0=cx-vw/2-5,x1=cx+vw/2+5,y0=cy-vh/2-2,y1=cy+vh/2+11,out=[];
 for(let j=Math.floor(y0/Sy);j<=y1/Sy;j++)for(let i=Math.floor(x0/Sx);i<=x1/Sx;i++){const h=hash2(i*3+1,j*7+2),x=(i+hash2(i,j)*.8)*Sx,y=(j+hash2(j,i)*.8)*Sy;if(x<2||y<2||x>WW-2||y>WH-2)continue;const v=tAt(sc.t,x|0,y|0);
  if(!(v===6||(v===4&&h<.42)||(v===3&&h<.025)))continue;const k=j*4000+i;let o=SKFTO.get(k);if(!o){const L=SKFZV[skfZW(x|0,y|0)],g=hash2(j*5,i*11),tv=v===6&&g<.045?12:L[Math.floor(hash2(i*13,j*3)*L.length)];o={k:'skft',x,y,r:0,tr:{x,y,v:tv,s:Math.floor(h*4)},draw:skfTreeDraw};SKFTO.set(k,o);if(SKFTO.size>9000)SKFTO.delete(SKFTO.keys().next().value)}out.push(o)}
 sc.objs=sc.objs.filter(o=>o.k!=='skft').concat(out)}
{const _dm=drawMedGround;drawMedGround=function(t){_dm.apply(this,arguments);if(!skfW())return;const z=cam.z,vw=cw/z/TS,vh=ch/z/TS,x0=cam.x/TS-vw/2-1,y0=cam.y/TS-vh/2-1,S2=1.4;
 for(let j=Math.floor(y0/S2);j<=(y0+vh+2)/S2;j++)for(let i=Math.floor(x0/S2);i<=(x0+vw+2)/S2;i++){const h=hash2(i*5+3,j*9+1);if(h>.11)continue;const x=(i+hash2(j,i))*S2,y=(j+hash2(i,j))*S2,v=tAt(SC.t,x|0,y|0);if(v!==3&&v!==4)continue;skfPxDraw(skfPxD(Math.floor(h*36)%4),x,y)}
 const H=S.W.SKF&&S.W.SKF.skfo&&S.W.SKF.skfo.heart;if(H&&hyp(PL.x-H.x,PL.y-H.y)<70){const X=sx(H.x),Y=sy(H.y),R=24*TZ();ctx.save();ctx.translate(X,Y);ctx.scale(1,.55);ctx.globalCompositeOperation='lighter';ctx.strokeStyle='rgba(255,230,150,.35)';for(const[r,w]of[[1,3],[.82,2],[.5,2]]){ctx.lineWidth=w;ctx.beginPath();ctx.arc(0,0,R*r,0,6.283);ctx.stroke()}
  ctx.fillStyle='rgba(255,230,160,.45)';ctx.font=`bold ${TZ()*1.6}px "Noto Serif TC",serif`;ctx.textAlign='center';ctx.textBaseline='middle';for(let k=0;k<16;k++){const a=k/16*6.283+t*.03;ctx.fillText('林木森古靈星根葉'[k%8],Math.cos(a)*R*.91,Math.sin(a)*R*.91)}ctx.restore()}}}
{const _n=nightFx;nightFx=function(t){_n(t);if(skfW()){const tf=ctx.getTransform();try{skfAmb(t)}catch(e){}finally{ctx.setTransform(tf);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'}}}}
// ── objects: the gate home, cultivation pools, hidden places (only seen up close), glints to dig, resources
function skfwObjs(sc){const D=S.W.SKF,O=D.skfo,s=skfWS();if(!O)return;if(s.gd!==S.day){s.gd=S.day;s.got=[]}
 sc.objs=sc.objs.filter(o=>!['dun','site','plat','skfg','skfpool','skfh','skfdig','skfhint'].includes(o.k));
 sc.objs.push({k:'skfg',x:D.plat.x,y:D.plat.y,r:3,lab:'ประตูต้นไม้คู่ · กลับสู่ทะเลดารา',use:skfwLeave,draw:skfGateDraw,lab0:0});
 O.pools.forEach((p,i)=>sc.objs.push({k:'skfpool',x:p.x,y:p.y,r:3.6,lab:'บ่อฝึกฝนดารา · นั่งสมาธิ',use:()=>skfMed(0),draw:(o,t)=>skfPoolDraw(o,t,0)}));
 O.hid.forEach((h,i)=>sc.objs.push(skfwHid(h,i)));
 for(const d of O.dig)if(!s.got.includes(d.id))sc.objs.push({k:'skfdig',x:d.x,y:d.y,r:1.3,id:d.id,lab:'ขุดประกายแสงใต้ดิน',use:o=>{const g=skfWS().got;if(!g.includes(o.id))g.push(o.id);skfS().got=skfS().got||[];skfDig(o)},draw:skfDigDraw});
 sc.items=sc.items.filter(it=>it.skfw==null);const L=WD.SKF.L1;for(const r of O.res)if(!s.got.includes(r.id))sc.items.push({k:r.k,x:r.x,y:r.y,L,site:1,skfw:r.id})}
{const _r=refreshWorldObjsOf;refreshWorldObjsOf=function(sc){const r=_r.apply(this,arguments);try{if(sc&&sc.kind==='world'&&sc.w==='SKF')skfwObjs(sc)}catch(e){console.error(e)}return r}}
function skfwHid(h,i){const s=skfWS(),H=SKFH[h.role],x=h.x,y=h.y,seen=()=>(s.sec>>i&1)||hyp(PL.x-x,PL.y-y)<14;
 const hint=(o,t)=>{if(seen())return false;if(hyp(PL.x-x,PL.y-y)<60)skfHintDraw({x,y:y+1,h:{role:99}},t);return true};
 const o={k:'skfh',x,y,i,r:0,draw:(o,t)=>{if(hint(o,t))return;o.r=o.r0;D0(o,t)}};let D0=()=>{};
 if(h.role===0){o.r0=2.2;Object.defineProperty(o,'lab',{get:()=>s.st>>i&1?`${H.n} · ซึมซับแล้ว`:`ซึมซับ${H.n}`});o.use=()=>{if(s.st>>i&1){toast('อักษรบนศิลาหลอมเข้าสู่ตัวท่านแล้ว','gold');return}s.st|=1<<i;PS=pst();banner(H.n,'พลังพฤกษาบรรพกาลซึมสู่กาย · โจมตี ป้องกัน โลหิต +3% ถาวร',H.c,3,1);sparks(x,y-1,H.c,50,1,5);save()};D0=(o,t)=>skfStele(o,t,!(s.st>>i&1))}
 if(h.role===1){o.r0=2.6;Object.defineProperty(o,'lab',{get:()=>S.day<(s.fr[i]|0)?`${H.n} · ผลจะสุกวันที่ ${s.fr[i]}`:`เก็บ${H.n}`});o.use=()=>{if(S.day<(s.fr[i]|0)){toast(`ผลดารายังไม่สุก จะสุกอีกครั้งวันที่ ${s.fr[i]}`,'war');return}s.fr[i]=S.day+3;const q=qiRate()*900;gainQi(q);banner(H.n,`กลืนผลดารา · ปราณ +${nf(q)}`,H.c,3,1);sparks(x,y-2,H.c,60,1,5);save()};D0=(o,t)=>skfFruit(o,t,S.day>=(s.fr[i]|0))}
 if(h.role===2){o.k='skfpool';o.hp=1;o.r0=3.6;o.lab=`${H.n} · นั่งสมาธิ`;o.use=()=>skfMed(1);D0=(o,t)=>skfPoolDraw(o,t,1)}
 if(h.role===3){o.r0=2;o.lab=`คารวะ${H.n}`;o.use=()=>{if(S.day<(s.gr[i]|0)){modal(headH(H.g,H.n,'ป้ายหลุมศพไร้ชื่อ',H.c)+'<p>“ผู้ใดมาถึงที่นี่ จงรับมรดกของข้าไป แล้วเดินต่อไปให้ไกลกว่าข้า” ... มรดกถูกรับไปแล้ว รอจนกว่าวิญญาณผู้บำเพ็ญจะทิ้งมรดกไว้อีกครั้ง</p>');return}s.gr[i]=S.day+5;for(let k=0;k<3;k++){const c=nearWalk(SC,x+(k-1)*1.8,y+1.5);SC.items.push({k:'chest',x:c.x,y:c.y})}banner(H.n,'วิญญาณผู้บำเพ็ญทิ้งมรดกไว้ให้ท่าน','#d8c8ff',3,1);save()};D0=(o,t)=>skfGrave(o,t)}
 if(h.role===4){o.r0=0;D0=(o,t)=>skfLair(o,t)}
 if(h.role===5){o.r0=2;Object.defineProperty(o,'lab',{get:()=>s.sw>>i&1?'ศิลาว่างเปล่า':`ดึง${H.n}`});o.use=()=>{if(s.sw>>i&1){toast('กระบี่ถูกดึงออกไปแล้ว','gold');return}s.sw|=1<<i;const g=clamp(gOf(S.p.r)+1,1,15),it=mkItem(g,'wpn');it.pot=Math.max(it.pot||0,5);S.inv.push(it);banner(H.n,`ได้รับ ${it.n} [${(GRD[g]||{}).n||''}]`,H.c,3.5,1);shake(10);sparks(x,y-1.5,'#fff0d0',70,1,6);save()};D0=(o,t)=>skfSword(o,t,!(s.sw>>i&1))}
 if(!o.use)o.use=()=>{};if(!('lab' in o))o.lab=H.n;return o}
{const _p=pst;pst=function(){const o=_p.apply(this,arguments);try{const w=S&&S.skf&&S.skf.w;if(w&&w.st){let n=0;for(let i=0;i<12;i++)if(w.st>>i&1)n++;const k=1+.03*n;o.atk*=k;o.def*=k;o.mhp*=k}}catch(e){}return o}}
{const _mm=medMul;medMul=function(){const m=_mm.apply(this,arguments);try{if(skfW())for(const o of SC.objs)if(o.k==='skfpool'&&hyp(PL.x-o.x,PL.y-o.y)<3.6&&(!o.hp||o.r))return m*(o.hp?12:5)}catch(e){}return m}}
{const _sg=siteGather;siteGather=function(it){if(!(skfW()&&it&&it.skfw!=null))return _sg.apply(this,arguments);const s=skfWS();SC.items=SC.items.filter(x=>x!==it);s.got.push(it.skfw);
 const r=Math.random(),g=clamp(szMB()+(r<.45?0:r<.75?1:r<.92?2:3),1,22),k=it.k==='ore'?'o':'h',n=ri(2,4)*RMd();addMat(k,g,n);floatTxt(it.x,it.y-.6,`+${matName(k,g)} ×${n}`,GRD[g]?GRD[g].c:'#fff');sparks(it.x,it.y,k==='o'?'#ffd27a':'#9fffd0',8,1,2)}}
{const _oc=openChest;openChest=function(it){if(!skfW())return _oc.apply(this,arguments);const r0=SC.ref;SC.ref={L:WD.SKF.L1,kind:'rift',w:'SKF'};try{return _oc.apply(this,arguments)}finally{SC.ref=r0}}}
{const _kf=killFoe;killFoe=function(e){const r=_kf.apply(this,arguments);try{if(skfW()&&e&&e.T&&e.T.skf!=null&&!e.boss&&Math.random()<.18){const g=clamp(szMB()+Math.floor(Math.random()*3),1,22),k=Math.random()<.6?'h':'o';addMat(k,g,1);floatTxt(e.x,e.y-1.4,`+${matName(k,g)}`,'#9fffd0')}}catch(x){}return r}}
// ── tick: trees near the camera, zone names, hidden places, the king, the boss of the heart
let SKFZ=-1,SKFWT=0;
function skfwTick(dt){if(!skfW()||!S||S.p.hp<=0)return;skfwTrees();const D=S.W.SKF,O=D.skfo,s=skfWS();if(!O)return;
 const z=skfZW(PL.x|0,PL.y|0);if(z!==SKFZ){if(SKFZ>=0)toast(`${SKFZN[z]}`,'gold');SKFZ=z}
 O.hid.forEach((h,i)=>{const d=hyp(PL.x-h.x,PL.y-h.y);if(d<8&&!(s.sec>>i&1)){s.sec|=1<<i;const H=SKFH[h.role];let n=0;for(let k=0;k<O.hid.length;k++)if(s.sec>>k&1)n++;banner('ค้นพบสถานที่ลับ',`${H.n} · ${n}/${O.hid.length}`,H.c,3.2,1);log(`ค้นพบสถานที่ลับในป่าดารา: ${H.n}`,'gold');sparks(PL.x,PL.y,H.c,30,1,4);save()}
  if(h.role===4&&d<30&&S.day>=(s.kg[i]|0)&&!SC.foes.some(e=>e.skfK===i+1&&!e.dead)){const e=mkFoe(clamp(WD.SKF.L1+1,1,wcap('SKF')),'SKF',h.x,h.y,{king:1,T:SKFKT,name:SKFKT.n});e.skfK=i+1;SC.foes.push(e)}});
 const H=O.heart,dh=hyp(PL.x-H.x,PL.y-H.y);let b=SC.foes.find(e=>e.skfB&&!e.dead);
 if(!b&&dh<90&&S.day>=(s.bu|0)){b=mkFoe(clamp(WD.SKF.L1+2,1,wcap('SKF')),'SKF',H.x,H.y,{boss:1,T:SKFBT,name:SKFBT.n});b.skfB=1;b.stun=1e9;b.skfIn=0;b.hx=H.x;b.hy=H.y;if(b.spd)b.spd*=.55;SC.foes.push(b)}
 if(b){if(dh>150&&!b.skfIn)SC.foes=SC.foes.filter(e=>e!==b);const d=hyp(b.x-PL.x,b.y-PL.y);if(!b.skfIn&&d<28){b.skfIn=1;b.stun=0;b.aggro=true;b.skc=2.5;banner(SKFBT.n,'ผู้ใดบังอาจรบกวนการหลับใหลของป่า','#7affc8',3,1,1);shake(14);sparks(b.x,b.y-8,'#9fffd8',80,1,8)}
  if(b.skfIn&&!(b.stun>0)){b.skc-=dt;if(b.skc<=0&&d<36){b.skc=4.8+Math.random()*1.8;skfBossCast(b)}}}}
{const _u=update;update=function(dt){const r=_u.apply(this,arguments);try{skfwTick(dt)}catch(e){console.error(e)}return r}}
{const _bd=bossDown;bossDown=function(e){if(!(skfW()&&e&&(e.skfB||e.skfK)))return _bd.apply(this,arguments);const s=skfWS();
 if(e.skfK){s.kg[e.skfK-1]=S.day+3;const c=nearWalk(SC,e.x,e.y+1.5);SC.items.push({k:'chest',x:c.x,y:c.y});banner('ปราบ'+SKFKT.n,'หีบสมบัติในรัง',SKFH[4].c,2.6,1);save();return}
 s.bu=S.day+3;for(let k=0;k<4;k++){const c=nearWalk(SC,e.x+(k-1.5)*1.8,e.y+2);SC.items.push({k:'chest',x:c.x,y:c.y})}const got=[];
 try{const g=clamp(Math.max(gOf(e.r)+1,gOf(S.p.r)),1,22),it=mkItem(g,pick(['wpn','arm','acc']));it.pot=Math.max(it.pot||0,4);S.inv.push(it);got.push(it.n)}catch(x){}try{const n=ri(6,10);addMat('h',szMT(),n);got.push(`${matName('h',szMT())} ×${n}`)}catch(x){}
 banner('ปราบ'+SKFBT.n,'ป่าดาราสงบลง · จะตื่นอีกครั้งในอีก 3 วัน','#7affc8',4,1);log(`ปราบ${SKFBT.n} ได้รับ ${got.join(', ')}`,'gold');pillar(e.x,e.y,'#b8ffd8',3,2);sparks(e.x,e.y-8,'#b8ffd8',120,1,12);shake(22);dirty=1;save()}}
{const _cc=clampCam;clampCam=function(snap){const b=skfW()&&SC.foes.find(e=>e.skfB&&!e.dead&&e.skfIn);if(!b)return _cc.apply(this,arguments);const d=hyp(b.x-PL.x,b.y-PL.y);if(d>40)return _cc.apply(this,arguments);
 const k=clamp((40-d)/12,0,1),z=baseZ()*(1-.42*k);cam.z=z;let tx=(PL.x+(b.x-PL.x)*.45*k)*TS,ty=(PL.y+(b.y-7-PL.y)*.55*k)*TS;if(snap){cam.x=tx;cam.y=ty}else{cam.x+=(tx-cam.x)*.2;cam.y+=(ty-cam.y)*.2}}}
// ── entering through the same tree gate on the star sea; leaving from the gate inside or the corner button
function skfwEnter(){if(!S||!SC)return;closeModal&&closeModal();S.skfOn=1;skfReg();const back=SC.kind==='world'&&SC.w!=='SKF'?{w:SC.w,x:PL.x,y:PL.y+2}:(S.skfBack||null);S.skfBack=back;
 const go=()=>{const D=S.W.SKF;goWorld('SKF',{x:D.spawn.x,y:D.spawn.y},SKFN);setTimeout(()=>{banner(SKFN,'ป่าบรรพกาลกลางทะเลดารา · ป่าทึบต้องเหาะกระบี่ข้าม','#b8ffd8',3.5,1);toast('ใจกลางป่าคือที่หลับใหลของเทพพฤกษาบรรพกาล · สถานที่ลับซ่อนอยู่กลางป่าทึบ มองหาหิ่งห้อยสีทอง','gold')},1600)};
 if(!S.W.SKF||S.W.SKF.skfv!==SKFV)loading(SKFN,'ต้นไม้ดาราเติบโตขึ้นจากแสงดาว...',()=>{delete S.W.SKF;delete WSC.SKF;delete TERR.SKF;for(const k in GEO)if(k.startsWith('SKF:'))delete GEO[k];SKFTO.clear();genWorld('SKF');go()});else go()}
function skfwLeave(){const b=S.skfBack;if(b&&WD[b.w]&&S.W[b.w])goWorld(b.w,{x:b.x,y:b.y});else if(S.W.SKY)goWorld('SKY',{x:S.W.SKY.skfp?S.W.SKY.skfp.x:S.W.SKY.spawn.x,y:(S.W.SKY.skfp?S.W.SKY.skfp.y:S.W.SKY.spawn.y)+2});else{const D=S.W.m;goWorld('m',{x:D.spawn.x,y:D.spawn.y})}}
skfEnter=skfwEnter;
skfTest=function(){S.skyOn=1;skyReg();if(!S.W.SKY||S.W.SKY.skv!==SKV){delete S.W.SKY;delete WSC.SKY;delete TERR.SKY;for(const k in GEO)if(k.startsWith('SKY:'))delete GEO[k];genWorld('SKY')}const D=S.W.SKY;if(!D.skfp)D.skfp={x:SKI[4].x+.5,y:SKI[4].y+.5};
 if(SC.w!=='SKF')S.skfBack=SC.w==='SKY'&&SC.kind==='world'?{w:'SKY',x:PL.x,y:PL.y}:{w:'SKY',x:D.skfp.x,y:D.skfp.y+2};if(SC.w!=='SKY'&&SC.w!=='SKF'&&SC.kind==='world')S.skyBack={w:SC.w,x:PL.x,y:PL.y};skfwEnter()};
{const _i=iwxBtn;iwxBtn=function(){_i.apply(this,arguments);const b=document.getElementById('iwx');if(!b)return;
 if(!b._skfh){b._skfh=1;b.addEventListener('click',e=>{if(b._m==='skf'){e.stopImmediatePropagation();closeModal();skfwLeave()}},true)}
 if(skfW()){if(b._m!=='skf'){b._m='skf';b.style.display='block';b.textContent='⟲ ออกจาก'+SKFN}}else if(b._m==='skf'){b._m=null;b.style.display='none'}}}
setTimeout(()=>{if(window.__G)Object.assign(window.__G,{skfwEnter,skfwLeave,skfTW,skfZW,skfwTrees})},0);
// speed: keep each pixel sprite pre-scaled to the current zoom so the dense forest draws 1:1 copies
{const SKZC=new WeakMap();skfPxDraw=function(c,x,y,al){const z=cam.z,W=Math.round(c.width*z),H=Math.round(c.height*z),X=Math.round(sx(x)-c.ax*z),Y=Math.round(sy(y)-c.ay*z);if(X>cw||Y>ch||X+W<0||Y+H<0)return;
 let e=SKZC.get(c);if(!e||e.W!==W||e.H!==H){const cv=e&&e.cv||document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d');g.imageSmoothingEnabled=false;g.clearRect(0,0,W,H);g.drawImage(c,0,0,W,H);e={W,H,cv};SKZC.set(c,e)}
 if(al!=null)ctx.globalAlpha=al;ctx.drawImage(e.cv,X,Y);ctx.globalAlpha=1}}
// speed: glow dots come from cached sprites instead of a new radial gradient every dot every frame
{const GD=new Map();glowDot=function(X,Y,r,c,a){if(!(r>0)||!isFinite(X)||!isFinite(Y))return;let s=GD.get(c);if(!s){if(GD.size>160)GD.clear();s=document.createElement('canvas');s.width=s.height=64;const g=s.getContext('2d'),q=g.createRadialGradient(32,32,0,32,32,32);try{q.addColorStop(0,'#ffffff');q.addColorStop(.25,c);q.addColorStop(1,'rgba(0,0,0,0)')}catch(e){return}g.fillStyle=q;g.fillRect(0,0,64,64);GD.set(c,s)}
 ctx.globalAlpha=a;ctx.drawImage(s,X-r,Y-r,r*2,r*2);ctx.globalAlpha=1}}

// green aurora tree palettes 7..12 (11 = aurora pine, 12 = ancient aurora giant)
SKPX.length=7;SKPX.push(
 {L:'rgba(70,214,140,.92)',l:'#d4ffe6',D:'rgba(36,150,104,.95)',d:'#1c6a52',o:'#082a22',S:'#ffffff'},
 {L:'rgba(140,240,190,.9)',l:'#f0fff6',D:'rgba(80,190,150,.95)',d:'#2e7e68',o:'#0c2e28',S:'#fffbe0',w:'#ffffff'},
 {L:'rgba(64,206,200,.9)',l:'#d0fffa',D:'rgba(36,146,160,.95)',d:'#1a6478',o:'#08242e',S:'#ffffff'},
 {L:'rgba(150,120,240,.9)',l:'#e6dcff',D:'rgba(96,176,150,.95)',d:'#2f6e66',o:'#14123a',S:'#d8ffe8',w:'#b8ffd8'},
 {L:'rgba(110,230,170,.9)',l:'#e0fff0',D:'rgba(50,160,130,.95)',d:'#22705e',o:'#0a2a24',S:'#ffffff'},
 {L:'rgba(120,244,170,.9)',l:'#f2fff6',D:'rgba(56,180,130,.95)',d:'#1e7058',o:'#082a20',S:'#ffffff',Y:'#c8b8ff',y:'#ffffff'});
// aurora curtains over the forest + motes tinted by the forest zone
{const STR=[];const strip=(k)=>{if(STR[k])return STR[k];const c=document.createElement('canvas');c.width=4;c.height=160;const g=c.getContext('2d'),q=g.createLinearGradient(0,0,0,160);
  const top=k?'rgba(190,120,255,':'rgba(120,255,200,',mid=k?'rgba(90,240,200,':'rgba(70,255,150,';q.addColorStop(0,top+'0)');q.addColorStop(.25,top+'.55)');q.addColorStop(.55,mid+'.9)');q.addColorStop(.8,mid+'.35)');q.addColorStop(1,mid+'0)');g.fillStyle=q;g.fillRect(0,0,4,160);return STR[k]=c};
 function skfAurora(t){const W=cw,N=56,bw=W/N*1.6;ctx.save();ctx.globalCompositeOperation='lighter';
  for(let b=0;b<2;b++){const base=ch*(b?.02:.08),Hh=ch*(b?.24:.3),ph=b*2.1,sp=b?.22:.15;
   for(let i=0;i<N;i++){const u=i/N,x=u*W+Math.sin(t*sp+u*7+ph)*W*.04,y=base+Math.sin(u*9.4+t*.5+ph)*ch*.05+Math.sin(u*3.1-t*.3)*ch*.04,a=(.18+.14*Math.sin(u*23+t*1.3+ph)+.08*Math.sin(u*61-t*2.1))*(b?.55:.8)*Math.min(1,Math.sin(u*Math.PI)*2.2);if(a<=0)continue;ctx.globalAlpha=a;ctx.drawImage(strip(b),x-bw/2,y,bw,Hh*(.8+.25*Math.sin(u*13+t*.7)))}}
  ctx.restore()}
 const _a=skfAmb;skfAmb=function(t){if(!skfW())return _a.apply(this,arguments);const z=TZ(),T=skfTW(PL.x|0,PL.y|0),col=`${T[0]|0},${T[1]|0},${T[2]|0}`;ctx.save();
  const v=ctx.createRadialGradient(cw/2,ch/2,Math.min(cw,ch)*.3,cw/2,ch/2,Math.max(cw,ch)*.78);v.addColorStop(0,'rgba(4,16,20,0)');v.addColorStop(1,'rgba(4,20,24,.5)');ctx.fillStyle=v;ctx.fillRect(0,0,cw,ch);ctx.restore();
  try{skfAurora(t)}catch(e){}
  ctx.save();ctx.globalCompositeOperation='lighter';const F=SC.skfF||(SC.skfF=[...Array(70)].map(()=>({x:Math.random(),y:Math.random(),p:Math.random()*9,v:.3+Math.random()*.7})));
  const vw=cw/z,vh=ch/z,X0=cam.x/TS-vw/2,Y0=cam.y/TS-vh/2;for(const f of F){const wx=X0+((f.x*vw+Math.sin(t*.3*f.v+f.p)*3)%vw+vw)%vw,wy=Y0+((f.y*vh-t*.4*f.v)%vh+vh)%vh,a=.5+.5*Math.sin(t*2.2*f.v+f.p);glowDot(sx(wx),sy(wy),z*.28,f.p<3?'#ffffff':f.p<6?`rgb(${col})`:'#b8ffd8',a*.8)}
  ctx.restore()}}
