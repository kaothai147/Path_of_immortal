// ═════════════ แดนต้นกำเนิดเส้นทางสวรรค์ (test build): world 'MX', 5 continents, ancient-god monsters, stone boss pillars
const MXT=[{n:'ตื่นรู้',c:'#d8d8e8',g:'220,220,235'},{n:'ก่อเกิดจิตวิญญาณเทพ',c:'#7ab8ff',g:'120,180,255'},{n:'แปรเปลี่ยน',c:'#b48aff',g:'180,130,255'},{n:'เหนือสรรพสิ่ง',c:'#ffc860',g:'255,200,90'},{n:'มหาจักรพรรดิผู้เหนือเส้นทางสวรรค์',c:'#ff6a6a',g:'255,100,100'}];
const MXC=[
 {k:'jade',n:'ทวีปหยกสวรรค์',x:640,y:620,rx:470,ry:450,r:[24,1,24,9],
  c:['นครหยกขาว','เมืองธารหยก','เมืองสนเขียว','เมืองเมฆหยก','เมืองบัวมรกต','เมืองผาหยกพัน'],s:['สำนักหยกสวรรค์','สำนักกระบี่หยก','หอสมุนไพรหยก','วิหารสิงห์หยก']},
 {k:'spirit',n:'ทวีปป่าวิญญาณ',x:2560,y:1800,rx:470,ry:450,r:[25,1,25,5],
  c:['นครวิญญาณพันโคม','เมืองป่ามรณะ','เมืองหมอกม่วง','เมืองรากวิญญาณ','เมืองโคมนำทาง','เมืองเงาไม้'],s:['สำนักโคมวิญญาณ','สำนักหนามม่วง','หอเก็บวิญญาณ','วิหารต้นไม้แรก']},
 {k:'ice',n:'ทวีปน้ำแข็งดารา',x:640,y:1800,rx:460,ry:440,r:[25,5,25,9],
  c:['นครดาราเหมันต์','เมืองธารน้ำแข็ง','เมืองแสงเหนือ','เมืองผลึกดาว','เมืองจันทร์เย็น','เมืองหิมะพันปี'],s:['สำนักดาราน้ำแข็ง','สำนักจันทร์เงิน','หอพเนจรห้วงดารา','วิหารหิมะ']},
 {k:'fire',n:'ทวีปเพลิงอรุณ',x:2560,y:600,rx:465,ry:445,r:[26,1,26,5],
  c:['นครอรุณเพลิง','เมืองลาวาทอง','เมืองหงส์แดง','เมืองถ่านนิรันดร์','เมืองตะวันรุ่ง','เมืองภูเขาไฟพัน'],s:['สำนักหงส์เพลิง','สำนักเตาสวรรค์','หอกระบี่อรุณ','วิหารพระอาทิตย์']},
 {k:'mid',n:'ทวีปแก่นมิติ',x:1600,y:1200,rx:330,ry:320,r:[26,5,26,9],
  c:['นครแก่นมิติ','เมืองบัลลังก์ทอง','เมืองประตูสวรรค์','เมืองเสาค้ำฟ้า'],s:['ตำหนักมหาจักรพรรดิ']}];
const MXBS=16,MXV2=2,MXCX=1600,MXCY=1200,MXBR=525; // centre barrier radius in tiles
const MXPN=[8,8,8,8,4];
function mxReg(){const L0=Lof(24,1),L1=Lof(26,9);
 if(!WD.MX||WD.MX.src!==S)WD.MX={src:S,n:'แดนต้นกำเนิดเส้นทางสวรรค์',g:'秘',L0,L1,nC:0,nS:0,base:'m',mx:MXV2,nci:MXC.map(c=>c.c.length),nsi:MXC.map(c=>c.s.length)};
 FOE.MX=MXV.MON2.map((m,i)=>({n:m.n,sp:'ape',pal:['#6a3ab0','#120626'],hp:[1.5,1.2,1.7][i],at:[1.4,1.5,1.4][i],df:[1.3,1.1,1.6][i],rng:i===1?1:0,mxd:i}));
 SEAFOE.MX=SEAFOE.g;OPAL.MX=MXENC;S.unlocked.MX=1}
{const _r=regStars;regStars=function(){_r.apply(this,arguments);if(S&&S.mxOn){mxReg();if(mxStale()){mxWipe();genWorld('MX');const D=S.W.MX,wh=S.p.where;if(wh&&wh.w==='MX'){S.p.where={k:'world',w:'MX',x:D.spawn.x,y:D.spawn.y}}}}}}
// fixed five-continent layout for MX (islands from the stock generator are kept where they don't collide)
{const _g=geo;geo=function(w){if(w!=='MX')return _g(w);const key=w+':'+S.seed;if(GEO[key]&&GEO[key].mx===MXV2)return GEO[key];const G=_g(w);
 let q=(S.seed^0x2c1b)>>>0;const rr=()=>(q=(q*1664525+1013904223)>>>0)/4294967296;
 const cont=MXC.map((m,i)=>{const[r0,s0,r1,s1]=m.r,rot=(rr()-.5)*.4;return{x:m.x,y:m.y,rx:m.rx,ry:m.ry,rot,cont:1,c:Math.cos(rot),s:Math.sin(rot),a:Lof(r0,s0),b:Lof(r1,s1),i,name:m.n,mxk:m.k}});
 const lobes=[];for(const m of cont){const n=m.mxk==='mid'?1:2;for(let i=0;i<n;i++){const a=rr()*6.28,k=.62+rr()*.25,r=Math.min(m.rx,m.ry)*(.28+rr()*.14),x=m.x+Math.cos(a)*m.rx*k,y=m.y+Math.sin(a)*m.ry*k;if(x<r+80||y<r+80||x>WW-r-80||y>WH-r-80)continue;const L={x,y,rx:r*(.85+rr()*.4),ry:r*(.85+rr()*.4),rot:rr()*3,cont:1,par:m};L.c=Math.cos(L.rot);L.s=Math.sin(L.rot);lobes.push(L)}}
 const isl=G.isl.filter(I=>cont.concat(lobes).every(m=>G.ell(m,I.x,I.y)>1.7)&&hyp(I.x-MXCX,I.y-MXCY)>MXBR+60);
 return GEO[key]={...G,cont,isl,lm:cont.concat(lobes,isl),mx:MXV2}}}
{const _gw=genWorld;genWorld=function(w){const r=_gw.apply(this,arguments);if(w==='MX'){const D=S.W.MX,cn={},sn={};
  for(const c of D.cities){const L=MXC[c.ci]||MXC[0];cn[c.ci]=(cn[c.ci]||0);c.name=L.c[cn[c.ci]++%L.c.length]}
  for(const c of D.sects){const L=MXC[c.ci]||MXC[0];sn[c.ci]=(sn[c.ci]||0);c.name=L.s[sn[c.ci]++%L.s.length]}D.mxv=MXV2}return r}}
// ── stone boss pillars
SITE.mxp={n:['แท่งหินบอส'],g:'碑',c:'#6af0ff',d:'เทพโบราณที่ถูกผนึก'};
function mxPillars(w){const D=S.W[w];if(!D||!D.sites||D.sites.some(s=>s.kind==='mxp'))return;mxSeals(w);const t=getTerr(w),G=geo(w),all=D.cities.concat(D.sects);
 G.cont.forEach((c,ci)=>{const n=MXPN[ci]||4,got=[];for(let k=0;k<20000&&got.length<n;k++){const a=Math.random()*6.28,qq=Math.sqrt(Math.random())*.92,x=Math.floor(c.x+(Math.cos(a)*qq*c.rx)*c.c-(Math.sin(a)*qq*c.ry)*c.s),y=Math.floor(c.y+(Math.cos(a)*qq*c.rx)*c.s+(Math.sin(a)*qq*c.ry)*c.c);
   if(x<20||y<20||x>WW-20||y>WH-20)continue;if(!wWalkT(t,x,y)||!wWalkT(t,x+1,y)||!wWalkT(t,x-1,y)||!wWalkT(t,x,y+1)||!wWalkT(t,x,y-1))continue;if(contAt(w,x,y)!==c)continue;
   if(all.some(o=>hyp(o.x-x,o.y-y)<22)||D.sites.some(o=>o.kind==='mxs'&&hyp(o.x-x,o.y-y)<30)||got.some(o=>hyp(o.x-x,o.y-y)<60)||hyp(D.plat.x-x,D.plat.y-y)<20)continue;got.push({x:x+.5,y:y+.5})}
  got.forEach((p,i)=>{const L=clamp(Math.round(c.a+(c.b-c.a)*(n>1?i/(n-1):0)),WD[w].L0,wcap(w));const id=uid();D.sites.push({id,w,x:p.x,y:p.y,L,kind:'mxp',tier:ci,site:1,name:'แท่งหินบอส'+MXT[ci].n,until:0,cs:(Math.random()*1e9)|0});if(typeof knInit==='function')knInit()[w+':'+id]=1})})}
{const _gs=genSites;genSites=function(w){const r=_gs.apply(this,arguments);if(w==='MX')mxPillars(w);return r}}
{const _rw=refreshWorldObjsOf;refreshWorldObjsOf=function(sc){if(sc&&sc.w==='MX'){const D=S.W.MX;if(D&&D.sites&&!D.sites.some(s=>s.kind==='mxp'))mxPillars('MX');if(D&&D.sites)mxSeals('MX')}return _rw.apply(this,arguments)}}
const mxBoss=s=>MXV.BOSS[clamp(s.tier|0,0,4)];
function mxFight(s,bl,hp,msg){const B=mxBoss(s);loading(s.name,`มิติแท่นหิน · ${B.n} · ${rName(...rsOf(bl))}`,()=>{const sc=mxArena(s);sc.site=s;sc.mxp=1;
  MXFT=s.tier|0;const sp=sc.spawnAt||[];for(const p of sp)sc.foes.push(mkFoe(clamp(s.L+ri(-2,1),1,wcap(s.w)),s.w,p.x,p.y));
  const e=mkFoe(bl,s.w,sc.bossAt.x,sc.bossAt.y,{boss:1,T:{n:B.n,sp:'man',hum:1,pal:['#2a2036','#e8e0ff'],hp,at:1.7,df:1.6,mxb:s.tier|0},name:s.kind==='mxs'?'ผู้พิทักษ์ผนึก '+B.n:B.n});e.mxIn=0;e.stun=1e9;if(e.spd)e.spd*=.6;sc.foes.push(e);MXFT=null;
  setScene(sc,sc.start.x+1,sc.start.y);S.p.where={k:'dun',id:s.id,w:s.w};toast(msg,'war')})}
{const _os=openSite,_go=goSite,_sc=siteClear,_ds=drawSite;
 openSite=function(s){if(s.kind!=='mxp')return _os(s);const B=mxBoss(s),T=MXT[s.tier],[r,ss]=rsOf(clamp(s.L+3,1,wcap(s.w)));
  if(S.day<s.until){modal(headH('碑',s.name,'แท่งหินว่างเปล่า',T.c)+`<p>เทพโบราณในแท่งหินนี้ถูกปราบแล้ว รอยร้าวกำลังประสานกลับ จะมีเทพตนใหม่ถูกผนึกอีกครั้งในวันที่ <b>${s.until}</b></p>`);return}
  modal(headH('碑',s.name,`ขั้น${T.n} · ${B.n}`,T.c)+`<p>แท่งหินสลักอักษรโบราณเรืองแสง ภายในมี<b style="color:${T.c}">${B.n}</b> ถูกผนึกอยู่ ระดับ <b style="color:${rCol(r)}">${rName(r,ss)}</b> · ${dangerH(r,ss)}</p>`+
   `<p>${s.tier>=1?'<b style="color:#9fe8ff">มีจิตวิญญาณเทพ</b> ปราบแล้วจะได้รับจิตวิญญาณ':'<span style="color:#9a9aa8">แท่งหินขั้นตื่นรู้ไม่มีจิตวิญญาณ</span>'}</p>`+
   `<p class="note">ลิงก์ทดสอบ: ระบบจิตวิญญาณและขอบเขตใหม่ยังไม่เปิด บอสใช้ท่าโจมตีแบบเดิมของเกม</p><button class="go" style="background:#4a3a80;color:#fff" data-a="site:${s.id}">ทุบผนึกแท่งหิน</button>`)};
 goSite=function(s){if(s.kind!=='mxp')return _go(s);if(S.day<s.until)return;mxFight(s,clamp(s.L+3,1,wcap(s.w)),3.2,`ข้ามเกาะหินลอยขึ้นไปยังลานเทพทางเหนือ แล้ว${mxBoss(s).n}จะตื่นขึ้น`)};
 siteClear=function(e){const s=SC.site;if(!s||s.kind!=='mxp')return _sc(e);const B=mxBoss(s);s.until=S.day+3;SC.objs.push({k:'exit',...nearWalk(SC,e.x+1.5,e.y),r:1.3,portal:1});
  for(let i=0;i<2;i++){const c=nearWalk(SC,e.x+(i?-1.2:1.2),e.y+.8);SC.items.push({k:'chest',x:c.x,y:c.y})}
  if(s.tier>=1){S.mxSoul=(S.mxSoul||0)+1;setTimeout(()=>toast(`ได้รับจิตวิญญาณเทพขั้น${MXT[s.tier].n} (มี ${S.mxSoul}) · ระบบวิญญาณยังไม่เปิดในลิงก์ทดสอบ`,'gold'),1800)}
  banner(`ปราบ${B.n}`,`แท่งหินขั้น${MXT[s.tier].n} แตกสลาย`,MXT[s.tier].c,3,1);log(`ปราบ${B.n} ณ ${s.name}`,'gold');sparks(e.x,e.y,MXT[s.tier].c,40,1,5);shake(.8);dirty=1;save()};
 drawSite=function(o,t){const s=o.ref;if(s.kind!=='mxp')return _ds(o,t);const tf=ctx.getTransform();try{mxDrawP(o,t,s)}catch(err){mxErr(err)}finally{ctx.setTransform(tf);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'}};
 function mxDrawP(o,t,s){const z=TZ(),dead=S.day<s.until,T=MXT[s.tier];MXV.set(ctx);MXV.setGA(1);ctx.save();
  MXV.pillar(sx(o.x),sy(o.y)+.3*z,z*1.05,z*(3.4+s.tier*.25),T.g,t,dead?.12:1);ctx.restore();ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
  label(dead?`${s.name} · ว่างถึงวันที่ ${s.until}`:`碑 ${s.name}`,o.x,o.y-(3.9+s.tier*.25),dead?'#8a8a9a':T.c,11,1)}}
// ── drawing the new monsters / gods with the preview art
{const _df=drawFoe;drawFoe=function(e,t){const T=e.T;if(!T||(T.mxd==null&&T.mxb==null))return _df(e,t);const tf=ctx.getTransform();try{return mxDrawFoe(e,t,T)}catch(err){mxErr(err)}finally{ctx.setTransform(tf);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';MXV.setGA(1)}}}
function mxDrawFoe(e,t,T){
 const z=TZ(),X0=sx(e.x),Y0=sy(e.y)+.35*z,boss=T.mxb!=null;
 if(X0<-z*14||X0>cw+z*14||Y0<-z*2||Y0>ch+z*(boss?MXBS+4:16))return;
 if(boss&&e.mxIn<2){const d=hyp(PL.x-e.x,PL.y-e.y);if(!e.mxIn&&d<(SC.mxa?15:9)){e.mxIn=1;e.mxT=t;shake(.4)}
  const B=MXV.BOSS[T.mxb],acc=MXT[T.mxb].g;MXV.set(ctx);MXV.setGA(1);
  if(!e.mxIn){ctx.save();MXV.pillar(X0,Y0,z*3,z*MXBS*.8,acc,t,.55);ctx.restore();label(`碑 ${e.name}`,e.x,e.y-MXBS*.8-.6,MXT[T.mxb].c,11,1);return}
  const q=t-e.mxT;if(q<1.1){ctx.save();ctx.translate(q>.75?(Math.random()-.5)*z*.4:0,0);MXV.pillar(X0,Y0,z*3,z*MXBS*.8,acc,t,1);ctx.globalCompositeOperation='lighter';ctx.strokeStyle='rgba(255,255,240,'+Math.min(1,q)+')';ctx.lineWidth=2;ctx.beginPath();for(let i=0;i<10*q;i++){let x=X0+(Math.sin(i*7.3)*.4)*z*3,y=Y0-((i*.37)%1)*z*MXBS*.8;ctx.moveTo(x,y);for(let j=0;j<4;j++){x+=Math.sin(i*3+j*5)*z*.35;y+=Math.cos(i*2+j*7)*z*.5;ctx.lineTo(x,y)}}ctx.stroke();ctx.restore();ctx.globalCompositeOperation='source-over';return}
  if(!e.mxBurst){e.mxBurst=1;shake(1);sparks(e.x,e.y-4,MXT[T.mxb].c,90,1,8);sparks(e.x,e.y-8,'#5c4a68',30,0,7);banner(e.name,`แท่งหินขั้น${MXT[T.mxb].n} แตกสลาย`,MXT[T.mxb].c,2.4,1)}
  if(q>1.9){e.mxIn=2;e.stun=0;e.aggro=true}}
 ctx.save();ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(X0,Y0,z*(boss?MXBS*.28:1.1),z*(boss?MXBS*.09:.4),0,0,6.28);ctx.fill();
 MXV.set(ctx);const showA=boss&&e.mxIn===1?clamp((t-e.mxT-1.1)/.7,0,1):1;MXV.setGA(showA);ctx.globalAlpha=showA;
 const face=PL.x>e.x?-1:1;let top;
 if(boss){const B=MXV.BOSS[T.mxb],k=z*MXBS/600;ctx.save();ctx.globalCompositeOperation='lighter';MXV.runeRing(X0,Y0,z*MXBS*.5,48,z*.45,t*.25,MXT[T.mxb].g,.55*showA,.3);MXV.runeRing(X0,Y0,z*MXBS*.32,30,z*.36,-t*.4,'255,240,210',.35*showA,.3);MXV.G(X0,Y0,z*MXBS*.6,MXT[T.mxb].g,.22*showA);ctx.restore();if(B.atk==null){B.atk=0;B.atkPose=0}const bob=Math.sin(t*.8)*8*k;ctx.translate(X0,Y0-215*k+bob+(1-showA)*z);ctx.scale(k*face,k);MXV.drawBoss(B,t);top=e.y-MXBS-.4}
 else{const M=MXV.MON2[T.mxd],k=z*3.1/300,sc=e.king?1.5:e.lord||e.chief?1.2:1;ctx.translate(X0+(e.lunge>0?(PL.x-e.x)*.15*z:0),Y0);ctx.scale(k*sc*face,k*sc);M.draw(M,t);top=e.y-3.4*sc}
 ctx.restore();MXV.setGA(1);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
 if(e.flash>0){ctx.save();ctx.globalCompositeOperation='lighter';glowDot(X0,Y0-z*(boss?MXBS*.4:1.5),z*(boss?MXBS*.4:1.6),'#ffffff',e.flash*3);ctx.restore()}
 if(e.stun>0&&e.stun<1e8){ctx.fillStyle='#ffe08a';ctx.font=`${Math.round(4*cam.z)}px serif`;ctx.textAlign='center';ctx.fillText('✦',X0,sy(top)-2*cam.z)}
 const gap=e.r-PS.r,col=gap>=1?'#ff4a3a':Lof(e.r,e.s)>PS.L+3?'#ffb35c':Lof(e.r,e.s)<PS.L-3?'#9ab0a6':'#ffe08a';
 hpBar(e.x,top-.05,e.hp/e.mhp,boss||e.lord||e.king?'#ff6a55':'#ff8a5a',boss?64:30);
 label(`${gap>=1?'☠ ':''}${e.king?'👑 ':''}${e.name} · ${rShort(e.r,e.s)}${e.gg?' · '+GRD[e.gg].n+(e.holy?'ศักดิ์สิทธิ์':''):''}${e.oroot?' · 源':''}${e.mxtg?' · วิชา'+MXGN[e.mxtg-11]:''}`,e.x,top-.12,col,boss?12:10)}
// ── v2: per-continent ground colours like the map preview. OPAL.MX encodes the tile id in G-R (×12) and shading in R,
// every MX ground render goes through mxRecolor which repaints from the continent's own palette.
const MXENC=[...Array(10)].map((_,v)=>[90,90+v*12,90]);
const MXSEA=[[16,9,40],[46,30,96]];
const MXCP={jade:[,,[196,226,190],[96,170,120],[44,110,78],[70,140,100],[118,150,138],[215,240,225],[140,255,200],[170,200,160]],
 spirit:[,,[150,140,210],[84,72,160],[46,40,104],[70,60,140],[110,100,170],[190,175,245],[120,255,230],[130,120,190]],
 ice:[,,[210,224,246],[150,180,226],[96,124,180],[130,160,210],[150,165,200],[250,252,255],[170,230,255],[190,205,235]],
 fire:[,,[200,140,80],[168,74,34],[106,38,22],[140,60,30],[72,38,32],[255,140,50],[255,200,80],[180,110,60]],
 mid:[,,[245,234,206],[222,198,146],[180,150,96],[200,175,120],[170,150,120],[255,250,235],[255,230,150],[235,215,170]]};
const MXTINT={spirit:['#7a5aff',.42],ice:['#d8ecff',.5],fire:['#ff5a18',.5],mid:['#ffd890',.38]};
let MXCG=null;function mxContK(tx,ty){if(!MXCG){MXCG=new Uint8Array(400*300);for(let y=0;y<300;y++)for(let x=0;x<400;x++){let b=0,bd=1e9;MXC.forEach((c,i)=>{const d=hyp((x*8-c.x)/c.rx,(y*8-c.y)/c.ry);if(d<bd){bd=d;b=i}});MXCG[y*400+x]=b}}
 return MXC[MXCG[clamp(ty>>3,0,299)*400+clamp(tx>>3,0,399)]].k}
function mxRecolor(d,W,H,tile){for(let py=0;py<H;py++)for(let px=0;px<W;px++){const k=(py*W+px)*4,R=d[k],v=clamp(Math.round((d[k+1]-R)/12),0,9),sh=R-90;let c;
  if(v<=1)c=MXSEA[v];else{const[tx,ty]=tile(px,py);c=MXCP[mxContK(tx,ty)][v]}
  d[k]=clamp(c[0]+sh,0,255);d[k+1]=clamp(c[1]+sh,0,255);d[k+2]=clamp(c[2]+sh,0,255)}}
let MXPUT=null;{const P=CanvasRenderingContext2D.prototype,_p=P.putImageData;P.putImageData=function(img){if(MXPUT){const f=MXPUT;MXPUT=null;mxRecolor(img.data,img.width,img.height,f)}return _p.apply(this,arguments)}}
const mxPost=(c,f)=>{const g=c.getContext('2d'),im=g.getImageData(0,0,c.width,c.height);mxRecolor(im.data,c.width,c.height,f);MXPUT=null;CanvasRenderingContext2D.prototype.putImageData.call(g,im,0,0)};
{const _b=bakeWorld;bakeWorld=function(sc){if(sc.w==='MX')MXPUT=(x,y)=>[x*OVS,y*OVS];try{return _b.apply(this,arguments)}finally{MXPUT=null}}}
let MXDK=null;const MXDECO={};
{const DI=CanvasRenderingContext2D.prototype.drawImage;
 const _wc=worldChunk;worldChunk=function(sc,cx,cy){if(sc.w!=='MX'||sc.ck.has(cy*1000+cx))return _wc.apply(this,arguments);const X0=cx*CK,Y0=cy*CK;MXPUT=(x,y)=>[X0+x/TS,Y0+y/TS];
  const ck=mxContK(X0+16,Y0+16),tn=MXTINT[ck];let P=null;if(tn){P=CanvasRenderingContext2D.prototype;P.drawImage=function(s){if(s&&s.width<=64&&s.height<=96&&s.tagName==='CANVAS'&&arguments.length===3){const key=ck+'|'+(s.__mxid||(s.__mxid=Math.random()));let t=MXDECO[key];if(!t){t=document.createElement('canvas');t.width=s.width;t.height=s.height;const g=t.getContext('2d');DI.call(g,s,0,0);g.globalCompositeOperation='source-atop';g.globalAlpha=tn[1];g.fillStyle=tn[0];g.fillRect(0,0,t.width,t.height);MXDECO[key]=t}arguments[0]=t}return DI.apply(this,arguments)}}
  try{return _wc.apply(this,arguments)}finally{MXPUT=null;if(P)P.drawImage=DI}}}
const MXPD=new WeakSet();
{const _m=mapDetail;mapDetail=function(sc){const m=_m.apply(this,arguments);if(sc.w==='MX'&&m&&!MXPD.has(m)){MXPD.add(m);mxPost(m.c,(x,y)=>[m.x+x,m.y+y])}return m}}
{const _m=miniLocal;miniLocal=function(sc){const m=_m.apply(this,arguments);if(sc.w==='MX'&&m&&!MXPD.has(m)){MXPD.add(m);mxPost(m.c,(x,y)=>[m.x+x,m.y+y])}return m}}
function mxStale(){const D=S.W&&S.W.MX;return !!D&&D.mxv!==MXV2}
function mxWipe(){delete S.W.MX;delete WSC.MX;delete TERR.MX;for(const k in GEO)if(k.startsWith('MX:'))delete GEO[k];if(S.known)for(const k in S.known)if(k.startsWith('MX:'))delete S.known[k];S.mxSeal=0;S.mxOpen=0}
// ── centre barrier: nobody walks inside until the four seal altars are broken
const mxSealN=()=>{let n=0;for(let i=0;i<4;i++)if((S.mxSeal||0)&1<<i)n++;return n};
let MXBUMP=-1;
{const _w=walkable;walkable=function(sc,x,y){if(sc&&sc.w==='MX'&&sc.kind==='world'&&!S.mxOpen&&hyp(x-MXCX,y-MXCY)<MXBR){if(!WALKM)MXBUMP=S.t;return false}return _w.apply(this,arguments)}}
setInterval(()=>{if(S&&SC&&SC.w==='MX'&&MXBUMP>=0&&S.t-MXBUMP<.6&&hyp(PL.x-MXCX,PL.y-MXCY)<MXBR+4){MXBUMP=-1;if(!(S.mxBT>S.t)){S.mxBT=S.t+4;toast(`ม่านผนึกโบราณกั้นเกาะกลางไว้ · ต้องทำลายแท่นผนึกบนอีก 4 เกาะก่อน (${mxSealN()}/4)`,'war')}}},300);
function mxBarrier(t){if(!SC||SC.w!=='MX'||SC.kind!=='world')return;const z=TZ(),cx=sx(MXCX),cy=sy(MXCY),R=MXBR*z;
 ctx.save();ctx.globalCompositeOperation='lighter';
 // light bridges from each outer continent to the centre
 for(let i=0;i<4;i++){const c=MXC[i],dx=MXCX-c.x,dy=MXCY-c.y,L=hyp(dx,dy),ux=dx/L,uy=dy/L,on=((S.mxSeal||0)&1<<i)||S.mxOpen,a0=hyp(c.rx*ux,c.ry*uy)*.92,a1=L-(S.mxOpen?MXC[4].rx*.8:MXBR);
  const x0=sx(c.x+ux*a0),y0=sy(c.y+uy*a0),x1=sx(c.x+ux*a1),y1=sy(c.y+uy*a1),col=MXT[i].g;
  const g=ctx.createLinearGradient(x0,y0,x1,y1);g.addColorStop(0,`rgba(${col},${on?.55:.12})`);g.addColorStop(1,`rgba(255,245,220,${on?.7:.1})`);ctx.strokeStyle=g;ctx.lineCap='round';
  ctx.lineWidth=z*(on?3.2:1.6);ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);ctx.stroke();ctx.lineWidth=z*(on?1:.5);ctx.strokeStyle=`rgba(255,255,240,${on?.8:.18})`;ctx.stroke();
  if(on){const n=18;for(let k=0;k<n;k++){const q=((t*.08+k/n)%1);glowDot(x0+(x1-x0)*q,y0+(y1-y0)*q,z*1.2,'#fff2d0',.5)}}}
 if(!S.mxOpen){const pu=.5+.5*Math.sin(t*1.5);
  if(cx+R>-50&&cx-R<cw+50&&cy+R>-50&&cy-R<ch+50){const g=ctx.createRadialGradient(cx,cy,R*.2,cx,cy,R);g.addColorStop(0,'rgba(255,90,90,.05)');g.addColorStop(.85,'rgba(255,120,110,.10)');g.addColorStop(1,'rgba(255,200,170,.28)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(cx,cy,R,0,6.283);ctx.fill();
   ctx.strokeStyle=`rgba(255,150,130,${.55+.3*pu})`;ctx.lineWidth=z*.7;ctx.stroke();ctx.strokeStyle='rgba(255,240,220,.8)';ctx.lineWidth=Math.max(1,z*.15);ctx.stroke();
   ctx.strokeStyle=`rgba(255,200,170,${.4+.3*pu})`;ctx.lineWidth=Math.max(1,z*.09);const sp=3.2,n=Math.floor(MXBR*6.283/sp);ctx.beginPath();
   for(let i=0;i<n;i++){const a=i/n*6.283+t*.01,px=cx+Math.cos(a)*R,py=cy+Math.sin(a)*R;if(px<-20||px>cw+20||py<-20||py>ch+20)continue;const r1=z*.7,r2=z*.35;ctx.moveTo(px+Math.cos(a)*r1,py+Math.sin(a)*r1);ctx.lineTo(px+Math.cos(a+1.57)*r2,py+Math.sin(a+1.57)*r2);ctx.lineTo(px-Math.cos(a)*r1,py-Math.sin(a)*r1);ctx.lineTo(px-Math.cos(a+1.57)*r2,py-Math.sin(a+1.57)*r2);ctx.closePath()}ctx.stroke()}}
 ctx.restore();ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1}
{const _bg=drawBG;drawBG=function(){ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';const r=_bg.apply(this,arguments);const tf=ctx.getTransform();try{mxBarrier(performance.now()/1000)}catch(e){mxErr(e)}finally{ctx.setTransform(tf);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'}return r}}
// ── four seal altars, one per outer continent, on the coast facing the centre
SITE.mxs={n:['แท่นผนึก'],g:'封',c:'#ff8a7a',d:'แท่นผนึกม่านเกาะกลาง'};
function mxSeals(w){const D=S.W[w];if(!D||!D.sites||D.sites.some(s=>s.kind==='mxs'))return;const t=getTerr(w),G=geo(w),all=D.cities.concat(D.sects);
 for(let ci=0;ci<4;ci++){const c=G.cont[ci];let best=null,bd=1e9;for(let k=0;k<9000;k++){const a=Math.random()*6.28,qq=Math.sqrt(Math.random())*.95,x=Math.floor(c.x+(Math.cos(a)*qq*c.rx)*c.c-(Math.sin(a)*qq*c.ry)*c.s),y=Math.floor(c.y+(Math.cos(a)*qq*c.rx)*c.s+(Math.sin(a)*qq*c.ry)*c.c);
   if(!wWalkT(t,x,y)||!wWalkT(t,x+1,y)||!wWalkT(t,x-1,y)||!wWalkT(t,x,y+1)||!wWalkT(t,x,y-1)||contAt(w,x,y)!==c)continue;if(all.some(o=>hyp(o.x-x,o.y-y)<16))continue;const d=hyp(x-MXCX,y-MXCY);if(d<bd){bd=d;best={x:x+.5,y:y+.5}}}
  if(!best)best={x:c.x,y:c.y};const id=uid();D.sites.push({id,w,x:best.x,y:best.y,L:clamp(c.b+2,WD[w].L0,wcap(w)),kind:'mxs',tier:ci,site:1,name:'แท่นผนึก'+MXC[ci].n,until:0,cs:(Math.random()*1e9)|0});if(typeof knInit==='function')knInit()[w+':'+id]=1}}
{const _os=openSite,_go=goSite,_sc=siteClear,_ds=drawSite;
 openSite=function(s){if(s.kind!=='mxs')return _os(s);const B=mxBoss(s),T=MXT[s.tier],bl=clamp(s.L+3,1,wcap(s.w)),[r,ss]=rsOf(bl),n=mxSealN();
  if(s.done){modal(headH('封',s.name,'ผนึกถูกทำลายแล้ว',T.c)+`<p>แท่นผนึกแตกสลาย สะพานแสงจากเกาะนี้ทอดไปยังเกาะกลางแล้ว · ทำลายแล้ว <b>${n}/4</b>${S.mxOpen?' · ม่านผนึกเกาะกลางสลายแล้ว':''}</p>`);return}
  modal(headH('封',s.name,`แท่นผนึกม่านเกาะกลาง · ${MXC[s.tier].n}`,'#ff8a7a')+`<p>แท่นหินโบราณหนึ่งในสี่ที่ค้ำม่านผนึกรอบ<b>ทวีปแก่นมิติ</b> มี<b style="color:${T.c}">ผู้พิทักษ์ผนึก ${B.n}</b> ระดับ <b style="color:${rCol(r)}">${rName(r,ss)}</b> เฝ้าอยู่ · ${dangerH(r,ss)}</p><p>ทำลายแล้ว <b>${n}/4</b> · ครบทั้งสี่แท่น ม่านจะสลายและเข้าเกาะกลางได้</p><button class="go" style="background:#8a2a3a;color:#fff" data-a="site:${s.id}">ท้าผู้พิทักษ์ผนึก</button>`)};
 goSite=function(s){if(s.kind!=='mxs')return _go(s);if(s.done)return;mxFight(s,clamp(s.L+3,1,wcap(s.w)),4.5,'ปราบผู้พิทักษ์ผนึกเพื่อทำลายแท่นผนึก')};
 siteClear=function(e){const s=SC.site;if(!s||s.kind!=='mxs')return _sc(e);s.done=1;s.until=1e12;S.mxSeal=(S.mxSeal||0)|1<<s.tier;const n=mxSealN();SC.objs.push({k:'exit',...nearWalk(SC,e.x+1.5,e.y),r:1.3,portal:1});
  for(let i=0;i<3;i++){const c=nearWalk(SC,e.x+(i-1)*1.3,e.y+.9);SC.items.push({k:'chest',x:c.x,y:c.y})}sparks(e.x,e.y,MXT[s.tier].c,50,1,6);shake(1);
  if(n>=4){S.mxOpen=1;banner('ม่านผนึกเกาะกลางสลาย','สะพานแสงทั้งสี่ทอดสู่ทวีปแก่นมิติ','#ffe0a0',4,1);log('ทำลายแท่นผนึกครบสี่แท่น ม่านผนึกเกาะกลางสลายแล้ว','gold')}
  else{banner('แท่นผนึกแตกสลาย',`${MXC[s.tier].n} · ทำลายแล้ว ${n}/4`,'#ff8a7a',3,1);log(`ทำลาย${s.name} (${n}/4)`,'gold')}dirty=1;save()};
 drawSite=function(o,t){const s=o.ref;if(s.kind!=='mxs')return _ds(o,t);const tf=ctx.getTransform();try{mxDrawS(o,t,s)}catch(err){mxErr(err)}finally{ctx.setTransform(tf);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'}};
 function mxDrawS(o,t,s){const z=TZ(),X=sx(o.x),Y=sy(o.y)+.3*z,T=MXT[s.tier];MXV.set(ctx);MXV.setGA(1);ctx.save();
  if(s.done){MXV.pillar(X,Y,z*1.6,z*1.4,T.g,t,.1)}
  else{ctx.globalCompositeOperation='lighter';MXV.runeRing(X,Y,z*3,30,z*.3,t*.3,'255,140,120',.6,.32);MXV.runeRing(X,Y,z*1.9,20,z*.24,-t*.5,T.g,.5,.32);
   const g=ctx.createLinearGradient(0,Y-z*40,0,Y);g.addColorStop(0,'rgba(255,140,120,0)');g.addColorStop(1,'rgba(255,170,150,.35)');ctx.fillStyle=g;ctx.fillRect(X-z*.5,Y-z*40,z,z*40);ctx.globalCompositeOperation='source-over';
   MXV.pillar(X-z*1.5,Y,z*.9,z*4.2,'255,140,120',t,1);MXV.pillar(X+z*1.5,Y,z*.9,z*4.2,'255,140,120',t,1);MXV.pillar(X,Y+z*.2,z*1.6,z*6.5,T.g,t,1)}
  ctx.restore();ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
  label(s.done?`${s.name} · ทำลายแล้ว`:`封 ${s.name}`,o.x,o.y-(s.done?2:7.2),s.done?'#8a8a9a':'#ff9a8a',12,1)}}
// ── safety for Safari: a canvas call that throws must not leave the context in 'lighter'/low alpha (white-out bug on iPad)
let MXE=0;function mxErr(e){MXE++;window.__mxErr=(e&&e.stack||String(e)).slice(0,300);if(MXE===1||MXE===50)toast('debug: '+String(e&&e.message||e).slice(0,80),'war')}
{const P=CanvasRenderingContext2D.prototype,fin=v=>Number.isFinite(v);for(const k of['arc','ellipse']){const f=P[k];P[k]=function(){try{return f.apply(this,arguments)}catch(e){const a=[...arguments].map(v=>typeof v==='number'?(fin(v)?v:0):v);if(k==='arc')a[2]=Math.abs(a[2]);else{a[2]=Math.abs(a[2]);a[3]=Math.abs(a[3])}try{return f.apply(this,a)}catch(e2){}}}}
 const G=CanvasGradient.prototype,ac=G.addColorStop;G.addColorStop=function(o,c){try{return ac.call(this,o,c)}catch(e){o=fin(o)?clamp(o,0,1):0;c=String(c).replace(/-?\d*\.?\d+e[-+]?\d+/gi,m=>(+m).toFixed(4)).replace(/NaN|Infinity/g,'0');try{return ac.call(this,o,c)}catch(e2){}}};
 for(const k of['createRadialGradient','createLinearGradient']){const f=P[k];P[k]=function(){try{return f.apply(this,arguments)}catch(e){const a=[...arguments].map(v=>fin(v)?v:0);if(k==='createRadialGradient'){a[2]=Math.abs(a[2]);a[5]=Math.abs(a[5])}return f.apply(this,a)}}}}
// ── test-only access: enter / leave, god mode
function mxEnter(){if(!S||!SC)return;if(SC.w==='MX'&&SC.kind==='world')return;S.mxOn=1;mxReg();
 S.mxBack=SC.kind==='world'&&SC.w!=='MX'?{w:SC.w,x:PL.x,y:PL.y}:(S.mxBack||null);
 const go=()=>{const D=S.W.MX;goWorld('MX',{x:D.spawn.x,y:D.spawn.y},'แดนต้นกำเนิดเส้นทางสวรรค์');setTimeout(()=>banner('แดนต้นกำเนิดเส้นทางสวรรค์','ห้าทวีปแห่งเทพโบราณ · ทำลายแท่นผนึกสี่เกาะเพื่อเปิดทางสู่เกาะกลาง','#d8c8ff',3.5,1),1600)};
 if(!S.W.MX||mxStale())loading('แดนต้นกำเนิดเส้นทางสวรรค์','กำลังเปิดผนึกมิติ...',()=>{mxWipe();genWorld('MX');go()});else go()}
function mxLeave(){const b=S.mxBack;if(b&&WD[b.w]&&S.W[b.w])goWorld(b.w,{x:b.x,y:b.y});else{const D=S.W.m;goWorld('m',{x:D.spawn.x,y:D.spawn.y})}}
{const _hm=hurtMe;hurtMe=function(e,m){if(S&&S.mxGod)return;return _hm.apply(this,arguments)}}
{const _hf=hurtFoe;hurtFoe=function(e,m,el,np){const h0=e.hp;const r=_hf.apply(this,arguments);if(S&&S.mxGod&&!e.dead&&e.hp>0){const big=e.boss||e.lord||e.king||e.chief,need=e.mhp*(big?.035:.25)*Math.min(1,m||1);if(h0-e.hp<need)e.hp=h0-need}return r}}
setInterval(()=>{if(S&&S.pill&&S.pill.brk)for(const k in S.pill.brk)if(!REALM[k])delete S.pill.brk[k];if(S&&S.mxGod&&PS&&S.p.hp<PS.mhp)S.p.hp=PS.mhp;mxPanel()},400);
function mxPanel(){if(window.MX_MAIN)return;let el=document.getElementById('mxdemo');if(!S||!SC){if(el)el.style.display='none';return}
 if(!el){el=document.createElement('div');el.id='mxdemo';el.style.cssText='position:fixed;left:8px;top:150px;z-index:40;display:flex;flex-direction:column;gap:5px;max-width:210px';document.body.appendChild(el)}
 el.style.display=ovlOpen?'none':'flex';const inMX=SC.w==='MX',k=(inMX?1:0)+'|'+(S.mxGod?1:0)+'|'+(S.mxKey|0)+'|'+(S.dst?S.dst.g:0);if(el.dataset.k===k)return;el.dataset.k=k;
 const b=(a,t)=>`<button data-a="${a}" style="font:600 13px Anuphan,sans-serif;padding:7px 10px;border-radius:8px;border:1px solid #6a5ab0;background:rgba(20,10,44,.88);color:#efe8ff;text-align:left;cursor:pointer">${t}</button>`;
 el.innerHTML='<div style="font:600 12px Anuphan,sans-serif;color:#c8b8ff;text-shadow:0 1px 3px #000">ทดสอบแดนมิติลับ</div>'+(inMX?b('mxd:out','↩ ออกจากแดนมิติลับ'):b('mxd:in','秘 เข้าแดนต้นกำเนิดเส้นทางสวรรค์'))+b('mxd:god',S.mxGod?'🛡 โหมดอมตะ: เปิด':'🛡 โหมดอมตะ: ปิด')+b('mxd:trib','⚡ ทดสอบทัณฑ์ใหม่')+b('mxd:gate','🚪 ประตูแห่งความเงียบ')+b('mxd:arts','📜 รับเคล็ดวิชา+สกิลขั้นใหม่')+b('mxd:dst',S.dst?'🌌 ดาราทมิฬ: ขั้น'+dsGN(S.dst.g)+' (กดเลื่อนขั้น)':'🌌 รับคัมภีร์ดาราทมิฬ')+b('mxd:dsa','🗿 ไปแท่นหินดาราทมิฬ')+b('mxd:key',S.mxKey===2?'🗝 กุญแจ: ตื่นแล้ว':'🗝 กุญแจ: ไร้พลัง')}
{const _ts=titleScreen;titleScreen=function(){_ts.apply(this,arguments);const box=$('#ovl .ov');if(box&&!window.MX_MAIN&&!$('#mxbtn')){const d=document.createElement('button');d.id='mxbtn';d.className='go';d.dataset.a='mxd:start';d.style.cssText='background:#3a2a70;color:#efe8ff;margin-top:8px';d.textContent='秘 ทดลองแดนมิติลับ (ตัวละครใหม่ สรรสร้าง 9)';const go=box.querySelector('[data-a=start]');(go&&go.parentNode?go.parentNode:box).insertBefore(d,go?go.nextSibling:null)}}}
{const _ax=actX;actX=function(k,v,x){if(k!=='mxd'||window.MX_MAIN)return _ax.apply(this,arguments);
 if(v==='start'){startGame();let n=0;const iv=setInterval(()=>{n++;if(S&&SC&&SC.kind){clearInterval(iv);S.p.r=MAXR;S.p.s=STG;S.unlocked.i=1;S.unlocked.g=1;S.mxGod=1;S.mxKey=2;PS=pst();S.p.hp=PS.mhp;mxEnter()}else if(n>300)clearInterval(iv)},100);return true}
 if(v==='in'){closeModal&&closeModal();mxEnter();return true}if(v==='out'){mxLeave();return true}
 if(v==='trib'){mxTribTest();return true}if(v==='arts'){mxGiveArts();return true}if(v==='dst'){dsTest();mxPanel();return true}if(v==='dsa'){dsaGo();return true}if(v==='gate'){mxgGo();return true}if(v==='key'){S.mxKey=S.mxKey===2?1:2;toast(S.mxKey===2?'กุญแจสรรสร้างตื่นแล้ว (ทดสอบ)':'กุญแจกลับเป็นไร้พลัง (ทดสอบ)','gold');mxPanel();return true}if(v==='god'){S.mxGod=!S.mxGod;toast(S.mxGod?'โหมดอมตะเปิด: ไม่โดนดาเมจ และตีแรงขึ้นเพื่อทดสอบ':'โหมดอมตะปิด','gold');mxPanel();return true}return true}}
setTimeout(()=>{if(window.__G)Object.assign(window.__G,{Lof,FOE,mxEnter,mxLeave,MXV,closeModal,mxPS:()=>(PS=pst()),qiRate,qiNeed,PLr:()=>PL,mxTribTest,TRIBr:()=>TRIB,mxgGo,dfH:()=>dfH(),odkApply,odkGive,goOrigin:()=>{if(!S.GX)genGX();goStar(S.GX.ostar)}})},0);
{const _x=xMapDots;xMapDots=function(D){const r=_x.apply(this,arguments);try{if(SC&&SC.w==='MX'&&MAPV){const c=document.getElementById('bigmap');if(!c)return r;const g=c.getContext('2d'),V=MAPV,sw=SC.W/V.z,x0=V.cx-sw/2,y0=V.cy-SC.H/V.z/2,s=c.width/sw,P=(x,y)=>[(x-x0)*s,(y-y0)*s],t=performance.now()/1000;
 g.save();g.globalCompositeOperation='lighter';g.lineCap='round';
 for(let i=0;i<4;i++){const m=MXC[i],dx=MXCX-m.x,dy=MXCY-m.y,L=hyp(dx,dy),ux=dx/L,uy=dy/L,on=((S.mxSeal||0)&1<<i)||S.mxOpen,a0=hyp(m.rx*ux,m.ry*uy)*.92,a1=L-(S.mxOpen?MXC[4].rx*.8:MXBR);const[X0,Y0]=P(m.x+ux*a0,m.y+uy*a0),[X1,Y1]=P(m.x+ux*a1,m.y+uy*a1);
  g.strokeStyle=`rgba(${MXT[i].g},${on?.7:.25})`;g.lineWidth=Math.max(2,s*(on?16:8));g.beginPath();g.moveTo(X0,Y0);g.lineTo(X1,Y1);g.stroke();g.strokeStyle=`rgba(255,250,235,${on?.9:.3})`;g.lineWidth=Math.max(1,s*4);g.stroke()}
 if(!S.mxOpen){const[cx,cy]=P(MXCX,MXCY),R=MXBR*s;g.fillStyle='rgba(255,90,80,.12)';g.beginPath();g.arc(cx,cy,R,0,6.283);g.fill();g.strokeStyle=`rgba(255,150,130,${.7+.2*Math.sin(t*2)})`;g.lineWidth=Math.max(2,s*6);g.setLineDash([Math.max(4,s*30),Math.max(3,s*14)]);g.stroke();g.setLineDash([])}
 g.restore();if(!S.mxOpen){const[cx,cy]=P(MXCX,MXCY+MXBR*.78);g.font=`700 ${Math.round(11*Math.max(1,DPR))}px Anuphan,sans-serif`;g.textAlign='center';g.lineWidth=3;g.strokeStyle='rgba(0,0,0,.85)';const tx=`ม่านผนึก · ทำลายแท่นผนึกแล้ว ${mxSealN()}/4`;g.strokeText(tx,cx,cy);g.fillStyle='#ffb0a0';g.fillText(tx,cx,cy)}}}catch(e){}return r}}
// ── v3: qi multiplier per island (higher tier island = more qi)
const MXQ=[150,250,400,650,1000];
function mxIsle(){if(!SC||SC.w!=='MX')return -1;if(SC.kind==='world'){mxContK(PL.x|0,PL.y|0);return MXCG[clamp((PL.y|0)>>3,0,299)*400+clamp((PL.x|0)>>3,0,399)]}
 if(SC.site&&SC.site.tier!=null)return SC.site.tier;const st=typeof here==='function'?here():null;if(st&&st.ci!=null)return st.ci;const r=SC.ref;return r&&r.ci!=null?r.ci:0}
{const _mm=medMul;medMul=function(){const m=_mm.apply(this,arguments),i=mxIsle();return i>=0?m*MXQ[i]:m}}
let MXLI=-1;setInterval(()=>{const i=S&&SC?mxIsle():-1;if(i!==MXLI){if(i>=0&&SC.kind==='world')toast(`${MXC[i].n} · ปราณฟ้าดินเข้มข้น ×${MXQ[i]}`,'gold');MXLI=i}},700);
{const _ph=panelHTML;panelHTML=function(){if(S&&S.pill&&S.pill.brk)for(const k in S.pill.brk)if(!REALM[k])delete S.pill.brk[k];return _ph.apply(this,arguments)}}
// ── v5: stone pillars open a special dimension (floating stone isles in a starry void, no seals) instead of a cave
const MXA={W:110,H:150,C:{x:55.5,y:48.5},R:24,ST:{x:55.5,y:140.5}};
const MXAP=[[44,62,96],[30,46,96],[56,40,110],[86,40,30],[96,80,40]]; // tier floor tints
function mxArena(s){const{W,H,C,R:AR,ST}=MXA,sc=mkScene('dun',W,H),T=MXT[s.tier|0],tg=T.g.split(',').map(Number),fl=MXAP[s.tier|0];
 sc.ref={w:s.w,x:s.x,y:s.y,L:s.L,kind:'rift',name:s.name,cs:s.cs,id:s.id};sc.w=s.w;sc.mxa=s;
 const old=seed;seed=s.cs;const t=sc.t,I=(x,y)=>y*W+x,inb=(x,y)=>x>1&&y>1&&x<W-2&&y<H-3;t.fill(7);
 const blob=(cx,cy,r,v,nz)=>{for(let y=Math.floor(cy-r-2);y<=cy+r+2;y++)for(let x=Math.floor(cx-r-2);x<=cx+r+2;x++){if(!inb(x,y))continue;if(hyp(x+.5-cx,y+.5-cy)+(rand()-.5)*(nz||0)<r&&((v!==11&&v!==9)||t[I(x,y)]===7))t[I(x,y)]=v}};
 const bridge=(x0,y0,x1,y1,w)=>{const L=hyp(x1-x0,y1-y0),n=Math.ceil(L*2);for(let k=0;k<=n;k++){const q=k/n;blob(x0+(x1-x0)*q,y0+(y1-y0)*q,w,2,0)}};
 // the stepping isles from the entry to the arena
 const isl=[{x:ST.x,y:ST.y,r:6}];let px=ST.x,py=ST.y;for(let k=0;k<5;k++){py-=13+rand()*2;px=55+(rand()-.5)*26;isl.push({x:px,y:py,r:4.5+rand()*2.5})}
 const side=[];for(let k=1;k<isl.length;k++){const a=isl[k],sd=k%2?1:-1;side.push({x:clamp(a.x+sd*(16+rand()*8),10,W-10),y:a.y+(rand()-.5)*6,r:4+rand()*2.5,from:a})}
 for(const a of isl.concat(side))blob(a.x,a.y,a.r,9,2.2);blob(C.x,C.y,AR,11,1.4);
 for(let k=1;k<isl.length;k++)bridge(isl[k-1].x,isl[k-1].y,isl[k].x,isl[k].y,1.3);bridge(isl[isl.length-1].x,isl[isl.length-1].y,C.x,C.y+AR-1,1.6);for(const s2 of side)bridge(s2.from.x,s2.from.y,s2.x,s2.y,1.1);
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const d=hyp(x+.5-C.x,y+.5-C.y);if(d<AR+.5&&d>AR-1.1&&t[I(x,y)]!==7)t[I(x,y)]=0}
 for(let i=0;i<W*H;i++)sc.walk[i]=IWALK[t[i]];
 sc.pal={7:[6,5,16],9:[Math.round(fl[0]*.85+20),Math.round(fl[1]*.85+18),Math.round(fl[2]*.85+24)],10:[20,16,34],11:[Math.round(fl[0]*.7+tg[0]*.12),Math.round(fl[1]*.7+tg[1]*.12),Math.round(fl[2]*.7+tg[2]*.12)],2:[118,110,132],0:[Math.round(tg[0]*.7),Math.round(tg[1]*.7),Math.round(tg[2]*.7)],12:fl};
 sc.spawnAt=side.map(a=>({x:a.x,y:a.y})).concat(isl.slice(2).map(a=>({x:a.x+1,y:a.y})));sc.bossAt={x:C.x,y:C.y};sc.start={x:ST.x,y:ST.y};
 seed=old;sc.name=s.name;bakeInterior(sc);
 {const c=sc.cv.getContext('2d'),S8=TS;c.save();
  // starfield in the void + hanging rock under every isle edge
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const v=t[I(x,y)];if(v!==7)continue;const h=hash2(x*7+3,y*13+1);if(h<.09){c.fillStyle=h<.02?'#ffffff':h<.05?`rgb(${tg})`:'#8a86c0';c.globalAlpha=.4+h*6;c.fillRect(x*S8+hash2(x,y)*S8,y*S8+hash2(y,x)*S8,h<.02?2:1,h<.02?2:1)}
   if(y>0&&t[I(x,y-1)]!==7){c.globalAlpha=1;const g=c.createLinearGradient(0,y*S8,0,(y+1.6)*S8);g.addColorStop(0,'#2a2434');g.addColorStop(1,'rgba(10,8,20,0)');c.fillStyle=g;const dp=S8*(1+hash2(x,y)*.9);c.beginPath();c.moveTo(x*S8,y*S8);c.lineTo((x+1)*S8,y*S8);c.lineTo((x+.5+(hash2(y,x)-.5)*.6)*S8,y*S8+dp);c.fill()}}
  c.globalAlpha=1;const neb=(X,Y,r,col,a)=>{const g=c.createRadialGradient(X,Y,0,X,Y,r);g.addColorStop(0,`rgba(${col},${a})`);g.addColorStop(1,`rgba(${col},0)`);c.fillStyle=g;c.fillRect(X-r,Y-r,r*2,r*2)};
  c.globalCompositeOperation='lighter';for(let k=0;k<7;k++)neb(hash2(k,3)*W*S8,hash2(3,k)*H*S8,S8*(14+hash2(k,k)*16),k%2?T.g:'140,110,230',.07);c.globalCompositeOperation='source-over';
  // arena rune circle
  const X=C.x*S8,Y=C.y*S8;c.strokeStyle=`rgb(${T.g})`;for(const[r,w,a]of[[AR*.9,3,.45],[AR*.75,2,.35],[AR*.6,2,.3],[AR*.32,2,.4]]){c.globalAlpha=a;c.lineWidth=w;c.beginPath();c.arc(X,Y,r*S8,0,6.283);c.stroke()}
  c.globalAlpha=.55;c.fillStyle=`rgb(${T.g})`;c.font=`bold ${S8*1.4}px "Noto Serif TC",serif`;c.textAlign='center';c.textBaseline='middle';for(let k=0;k<16;k++){const a=k/16*6.283;c.fillText('神古碑鎮天道魂界'[k%8],X+Math.cos(a)*AR*.83*S8,Y+Math.sin(a)*AR*.83*S8)}
  c.globalAlpha=.35;c.font=`bold ${S8*4}px "Noto Serif TC",serif`;c.fillText('神',X,Y);c.restore()}
 sc.objs.push({k:'exit',x:ST.x,y:ST.y+3,r:1.3,portal:1});
 for(let k=0;k<8;k++){const a=k/8*6.283+.39,o={k:'mxcol',x:C.x+Math.cos(a)*(AR-2.4),y:C.y+Math.sin(a)*(AR-2.4),r:0,i:k,draw:(o,tt)=>{const z=TZ();MXV.set(ctx);MXV.setGA(1);const tf=ctx.getTransform();try{MXV.pillar(sx(o.x),sy(o.y)+.3*z,z*1.1,z*(4.2+(o.i%2)*1.4),T.g,tt,.9)}catch(e){mxErr(e)}finally{ctx.setTransform(tf);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'}}};sc.objs.push(o)}
 return sc}
// floating dust and a faint galaxy over the void
function mxSky(t){const s=SC.mxa,T=MXT[s.tier|0],z=TZ();ctx.save();ctx.globalCompositeOperation='lighter';
 const st=SC.mxsk||(SC.mxsk=[...Array(70)].map(()=>({x:Math.random(),y:Math.random(),v:.01+Math.random()*.03,r:.5+Math.random()*1.5,p:Math.random()*9})));
 for(const m of st){m.y-=m.v*.016;if(m.y<0)m.y=1;glowDot(m.x*cw,m.y*ch,z*m.r*.6,`rgb(${T.g})`,.25+.2*Math.sin(t*2+m.p))}
 const g=ctx.createRadialGradient(cw/2,ch/2,Math.min(cw,ch)*.35,cw/2,ch/2,Math.max(cw,ch)*.75);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,`rgba(${T.g},.10)`);ctx.fillStyle=g;ctx.fillRect(0,0,cw,ch);ctx.restore()}
{const _n=nightFx;nightFx=function(t){_n(t);if(SC&&SC.mxa){const tf=ctx.getTransform();try{mxSky(t)}catch(e){mxErr(e)}finally{ctx.setTransform(tf);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'}}}}
{const _cc=clampCam;clampCam=function(snap){const b=SC&&SC.mxa&&SC.foes&&SC.foes.find(e=>e.T&&e.T.mxb!=null&&!e.dead&&e.mxIn);if(!b)return _cc.apply(this,arguments);
 const d=hyp(b.x-PL.x,b.y-PL.y);if(d>34)return _cc.apply(this,arguments);const k=clamp((34-d)/10,0,1),z=baseZ()*(1-.38*k);cam.z=z;
 const vw=cw/z,vh=ch/z,W=SC.W*TS,H=SC.H*TS;let tx=(PL.x+(b.x-PL.x)*.5*k)*TS,ty=(PL.y+(b.y-MXBS*.45-PL.y)*.65*k)*TS;
 tx=W<=vw?W/2:clamp(tx,vw/2,W-vw/2);ty=H<=vh?H/2:clamp(ty,vh/2,H-vh/2);if(snap){cam.x=tx;cam.y=ty}else{cam.x+=(tx-cam.x)*.2;cam.y+=(ty-cam.y)*.2}}}
// ── v7: bosses and monsters use the preview skills for real (telegraphed, hit where they land, dodgeable)
let MXLT=performance.now(),MXHIT=0,MXPC=-1e9;
const mxAnchor=(e,m)=>({x:cam.x,y:cam.y,z:cam.z,e,m});
function mxEnv(e){const z=TZ(),Y0=sy(e.y)+.35*z,X0=sx(e.x),o={W:cw,H:ch,gy:Y0,Lo:{bx:X0,px:sx(PL.x),py:sy(PL.y)-z*.4,port:cw<ch}};
 if(e.T.mxb!=null){const k=z*MXBS/600;Object.assign(o.Lo,{ss:k,swy:Y0-215*k,s:k*1.22,wy:Y0-112*k*1.22-6,ms:k})}
 else{const k=z*3.1/300;Object.assign(o.Lo,{ms:k,s:k*1.6,ss:k*.5,swy:Y0-215*k*.5,wy:Y0-112*k*1.6-6});o.cur=e.T.mxd}return o}
MXV.ON.boom=(x,y,sz,a)=>{if(a&&a.pl){mxPBoom(x,y,sz,a);return}if(!SC||!a||!a.e||a.e.dead)return;const wx=((x-cw/2)/a.z+a.x)/TS,wy=((y-ch/2)/a.z+a.y)/TS;
 if(hyp(PL.x-wx,PL.y-wy)<1.4+1.5*Math.min(2.4,sz)&&S.t-MXHIT>.3){MXHIT=S.t;hurtMe(a.e,a.m*Math.min(2.4,sz))}};
function mxSkillAI(dt){if(!SC||!SC.foes)return;let nm=0;const cands=[];
 for(const e of SC.foes){const T=e.T;if(!T||(T.mxb==null&&T.mxd==null)||e.dead||e.hp<=0)continue;e.fsk=9;
  if(T.mxb!=null&&e.mxIn!==2)continue;const d=hyp(PL.x-e.x,PL.y-e.y),boss=T.mxb!=null;if(d>(boss?30:(e.aggro?11:8)))continue;
  if(e.stun>0&&e.stun<1e8)continue;e.mxk=(e.mxk==null?(boss?2:2+Math.random()*4):e.mxk)-dt;if(e.mxk>0)continue;cands.push([e,d,boss])}
 cands.sort((a,b)=>a[1]-b[1]);for(const[e,d,boss]of cands){if(!boss&&(nm>=2||MXV.nFX>60)){e.mxk=1+Math.random()*2;continue}if(!boss)nm++;
  const B=boss?MXV.BOSS[e.T.mxb]:MXV.MON2[e.T.mxd],sk=B.sk[Math.floor(Math.random()*B.sk.length)];e.mxk=boss?3.6+Math.random()*2.2:6+Math.random()*4;
  try{MXV.gCast(B,!boss,sk[1],mxEnv(e),mxAnchor(e,boss?1.3:.9))}catch(er){mxErr(er)}
  floatTxt(e.x,e.y-(boss?MXBS*.75:3.6),'✦ '+sk[0],boss?MXT[e.T.mxb].c:'#d8b8ff');if(boss)toast(`${e.name.replace(/ ·.*$/,'')} · ${sk[0]}`,'war')}}
{const _n=nightFx;nightFx=function(t){_n(t);const now=performance.now(),dt=Math.min(.05,(now-MXLT)/1000);MXLT=now;if(!SC||(SC.w!=='MX'&&!SC.mxa&&now-MXPC>9000))return;
 if(!paused&&!ovlOpen&&(SC.w==='MX'||SC.mxa))mxSkillAI(dt);const tf=ctx.getTransform();try{const pe=SC.foes&&SC.foes.find(e=>e.T&&e.T.mxb!=null&&!e.dead)||PL;const s=MXV.gTick(ctx,paused?0:dt,cam,tf,{W:cw,H:ch,gy:sy(PL.y),Lo:{px:sx(PL.x),py:sy(PL.y)-TZ()*.4}});if(s>1)shake(Math.min(1,s/30))}catch(e){mxErr(e)}finally{ctx.setTransform(tf);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'}}}
{const _ss=setScene;setScene=function(){try{MXV.gClear()}catch(e){}return _ss.apply(this,arguments)}}
// ── v8 ทัณฑ์ค่ายกลโลหิต (Kao's reference art): realms 27-31 tribulation — a vast crimson rune array in the sky, blue lightning, floating rune monoliths, rune circles on the ground, and a pillar of red light for every strike
TFORM.mx={n:'ทัณฑ์ค่ายกลโลหิตสวรรค์',base:'purple',tele:2.2};
TSTY.mx=Object.assign({},TSTY.purple,{n:'ทัณฑ์ค่ายกลโลหิตสวรรค์',form:'mx',vortex:0,pillar:0,rain:0,seal:0,cl:[[78,70,128],[14,10,34]],dark:'10,2,16',sky:'8,2,14',b:[['90,140,255',12,.16],['140,185,255',6,.32],['200,225,255',3,.6],['240,248,255',1.5,.95],['255,255,255',.6,1]],fl:'255,60,100',hit:'#ffd0dc',ring:'#ff3a60',sp:'#ff8aa8'});
const mxH=(i,k)=>Math.abs(Math.sin(i*k+k*.37)*43758.5453%1),MXGL='天劫雷罰誅仙滅道九霄震界崩星墜創世乾坤陰陽五行八卦封魔鎮神獄';
let MXTT=0,MXAUTO=0;const MXARR=[];
// three cached layers of the sky array (outer / middle / inner), glow baked in
function mxArrLayer(k){if(MXARR[k])return MXARR[k];const S=1024,C=S/2,cv=document.createElement('canvas');cv.width=cv.height=S;const c=cv.getContext('2d');c.translate(C,C);c.shadowColor='#ff2050';c.shadowBlur=16;c.lineCap='round';
 const ring=(r,w,col,dash)=>{c.strokeStyle=col;c.lineWidth=w;c.setLineDash(dash||[]);c.beginPath();c.arc(0,0,r,0,6.283);c.stroke();c.setLineDash([])};
 const glyphs=(r,sz,n,off)=>{c.fillStyle='#ff6a88';c.font=`700 ${sz}px serif`;c.textAlign='center';c.textBaseline='middle';for(let i=0;i<n;i++){const a=i/n*6.283;c.save();c.rotate(a);c.translate(0,-r);c.fillText(MXGL[(i+off)%MXGL.length],0,0);c.restore()}};
 const ticks=(r0,r1,n,w)=>{c.strokeStyle='#ff4a70';c.lineWidth=w;for(let i=0;i<n;i++){const a=i/n*6.283;c.beginPath();c.moveTo(Math.cos(a)*r0,Math.sin(a)*r0);c.lineTo(Math.cos(a)*r1,Math.sin(a)*r1);c.stroke()}};
 if(k===0){ring(505,3,'#ff3a60');ring(492,1.5,'#ff8aa0');glyphs(468,30,44,0);ring(445,2.5,'#ff3a60');ticks(432,445,120,1.5);
  c.strokeStyle='#ff2a50';c.lineWidth=6;for(let i=0;i<7;i++){const a=i*.9+.3;c.beginPath();c.arc(0,0,512-2,a,a+.5);c.stroke()}}
 if(k===1){ring(410,4,'#ff3050');ring(398,1.5,'#ffb0c0');glyphs(372,26,34,9);ring(350,2,'#ff3a60',[14,8]);
  c.strokeStyle='#ff5a7a';c.lineWidth=2;c.beginPath();for(let i=0;i<=6;i++){const a=i/6*6.283*2;c.lineTo(Math.cos(a)*335,Math.sin(a)*335)}c.stroke();c.beginPath();for(let i=0;i<=6;i++){const a=i/6*6.283*2+.5236;c.lineTo(Math.cos(a)*335,Math.sin(a)*335)}c.stroke();
  for(let i=0;i<12;i++){const a=i/12*6.283;c.save();c.translate(Math.cos(a)*350,Math.sin(a)*350);ring(16,2,'#ff7090');c.fillStyle='#ffd0da';c.beginPath();c.arc(0,0,4,0,6.283);c.fill();c.restore()}}
 if(k===2){ring(270,4,'#ff3050');glyphs(245,24,24,17);ring(222,2,'#ff8aa0');ring(185,3,'#ff3a60',[30,10,6,10]);ticks(150,185,48,2);ring(140,2.5,'#ff5070');ring(100,4,'#ff2a50',[50,14]);ring(66,2,'#ffb0c0');ring(40,5,'#ff3a60');
  const g=c.createRadialGradient(0,0,0,0,0,60);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.4,'rgba(255,120,160,.8)');g.addColorStop(1,'rgba(255,40,80,0)');c.shadowBlur=0;c.fillStyle=g;c.beginPath();c.arc(0,0,60,0,6.283);c.fill()}
 return MXARR[k]=cv}
const mxArrC=band=>[sx(PL.x),band*.3],mxArrR=()=>Math.min(cw*.62,TZ()*34);
function mxSkyArray(o,t,band,tele){const[cx,cy]=mxArrC(band),R0=mxArrR(),sp=1+2.5*tele;ctx.save();
 // dark halo behind so the array reads against the clouds
 {const g=ctx.createRadialGradient(cx,cy,0,cx,cy,R0*1.1);g.addColorStop(0,`rgba(20,0,10,${.55*o})`);g.addColorStop(1,'rgba(20,0,10,0)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(cx,cy,R0*1.1,R0*.7,0,0,6.283);ctx.fill()}
 ctx.globalCompositeOperation='lighter';ctx.translate(cx,cy);ctx.scale(1,.6);
 const rot=[t*.05*sp,-t*.09*sp,t*.16*sp],sc=[1,.8,.54];
 for(let k=0;k<3;k++){const L=mxArrLayer(k),r=R0*sc[k]*(k?1:(.92+.08*o));ctx.save();ctx.rotate(rot[k]);ctx.globalAlpha=o*(k===2?.95:.85);ctx.drawImage(L,-r,-r,r*2,r*2);ctx.restore()}
 ctx.globalAlpha=1;glowDot(0,0,R0*(.12+.1*tele+.02*Math.sin(t*6)),'#ff3a6a',.6*o+.4*tele);glowDot(0,0,R0*.05*(1+tele),'#ffffff',.8*o);
 ctx.restore()}
let MXBOLT=[];
function mxSkyBolts(t,band,tele,o){const[cx,cy]=mxArrC(band),R0=mxArrR(),now=performance.now()/1000;if(o>.5&&R()<(.05+.22*tele)){const a=R()*6.283,x0=cx+Math.cos(a)*R0*(.7+.3*R()),y0=cy+Math.sin(a)*R0*.6*(.7+.3*R()),L=120+R()*280,b=a+(R()-.5)*.8,s=[];boltPath(0,0,Math.cos(b)*L,Math.abs(Math.sin(b))*L*.8+40,L*.3,5,s,1.3);MXBOLT.push({t:now,x:x0,y:y0,s})}
 MXBOLT=MXBOLT.filter(b=>now-b.t<.25);for(const b of MXBOLT)drawBoltSegs(b.s,b.x,b.y,(1-(now-b.t)/.25)*(R()<.75?1:.4),1)}
// ground array + floating rune monoliths, drawn on the ground layer so the cultivator stands on top
function mxGroundFx(){fxAdd({layer:'g',T:1e9,x:PL.x,y:PL.y,draw(f){const T=TRIB;if(!T||!T.mxg){f.t=f.T;return}const z=TZ(),t=performance.now()/1000,o=ez(Math.min(1,T.t/1.8)),tl=SC.fx.find(q=>q.k==='tele'&&q.trib),tele=tl?Math.min(1,tl.t/tl.T):0,X=sx(PL.x),Y=sy(PL.y);ctx.save();ctx.fillStyle=`rgba(12,2,18,${.55*o})`;ctx.fillRect(-10,-10,cw+20,ch+20);
  {const g=ctx.createRadialGradient(X,Y,0,X,Y,z*12);g.addColorStop(0,`rgba(255,40,80,${.35*o+.25*tele})`);g.addColorStop(1,'rgba(120,0,30,0)');ctx.globalCompositeOperation='lighter';ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(X,Y,z*12,z*5,0,0,6.283);ctx.fill()}
  ctx.save();ctx.translate(X,Y);ctx.scale(1,.42);const sc=z*10/1024*2*o;for(const[k,s,r]of[[0,1,t*.08],[1,.62,-t*.14],[2,.34,t*.25*(1+2*tele)]]){ctx.save();ctx.rotate(r);ctx.globalAlpha=.75;const L=mxArrLayer(k),w=512*sc*s;ctx.drawImage(L,-w,-w,w*2,w*2);ctx.restore()}ctx.restore();
  // ripples running outward
  ctx.strokeStyle=`rgba(255,120,150,${.5*o})`;ctx.lineWidth=1.5;for(let i=0;i<3;i++){const q=(t*.5+i/3)%1,rr=z*(3+12*q);ctx.globalAlpha=1-q;ctx.beginPath();ctx.ellipse(X,Y,rr,rr*.42,0,0,6.283);ctx.stroke()}ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
  // monoliths around the cultivator, rising from the ground and hovering
  const cx=T.mxg.x,cy=T.mxg.y,M=[];for(let i=0;i<11;i++){const a=i*.571+mxH(i,3.7)*.4,d=8+6*mxH(i,5.1);M.push([i,cx+Math.cos(a)*d,cy+Math.sin(a)*d*.55])}M.sort((a,b)=>a[2]-b[2]);
  for(const[i,wx,wy]of M){const h=z*(3.5+5*mxH(i,2.9)),w=z*(.9+.7*mxH(i,8.3)),tilt=(mxH(i,6.2)-.5)*.35,bx=sx(wx),by=sy(wy),lift=(1-o)*h+z*(.6+.4*Math.sin(t*1.2+i))*o;
   ctx.save();ctx.globalAlpha=.5*o;ctx.fillStyle='#000';ctx.beginPath();ctx.ellipse(bx,by,w*.9,w*.3,0,0,6.283);ctx.fill();ctx.restore();
   ctx.save();ctx.translate(bx,by-lift);ctx.rotate(tilt);ctx.globalAlpha=Math.min(1,o*1.5);const g=ctx.createLinearGradient(-w/2,0,w/2,0);g.addColorStop(0,'#3a3040');g.addColorStop(.5,'#1c1622');g.addColorStop(1,'#0c0910');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(-w/2,0);ctx.lineTo(w/2,0);ctx.lineTo(w*.42,-h);ctx.lineTo(w*(mxH(i,1.1)-.5)*.5,-h-w*.6);ctx.lineTo(-w*.45,-h*.95);ctx.closePath();ctx.fill();ctx.strokeStyle='rgba(120,100,140,.6)';ctx.lineWidth=1;ctx.stroke();
   ctx.globalCompositeOperation='lighter';ctx.fillStyle=`rgba(255,60,90,${.55+.35*Math.sin(t*2+i)+.3*tele})`;ctx.shadowColor='#ff2050';ctx.shadowBlur=10;ctx.font=`700 ${Math.max(8,w*.5)}px serif`;ctx.textAlign='center';ctx.textBaseline='middle';const nG=Math.floor(h/(w*.6));for(let j=0;j<nG;j++)ctx.fillText(MXGL[(i*5+j)%MXGL.length],0,-w*.45-j*w*.6);ctx.restore()}
  ctx.restore()}})}
function mxDebris(t,band,o){const X=sx(PL.x),Y=sy(PL.y),z=TZ();ctx.save();for(let i=0;i<28;i++){const q=(t*(.05+.05*mxH(i,4.2))+mxH(i,1.7))%1,x=X+(mxH(i,2.6)-.5)*cw*.9,y=Y+z*2-q*(Y+z*2-band*.4),s=z*(.12+.3*mxH(i,9.3));ctx.globalAlpha=o*Math.min(1,(1-q)*3)*Math.min(1,q*6);ctx.save();ctx.translate(x,y);ctx.rotate(t*(mxH(i,5.5)-.5)*3+i);ctx.fillStyle='#1e1620';ctx.beginPath();ctx.moveTo(-s,-s*.3);ctx.lineTo(-s*.2,-s*.85);ctx.lineTo(s*.9,-s*.15);ctx.lineTo(s*.35,s*.7);ctx.closePath();ctx.fill();ctx.strokeStyle='#ff3a60';ctx.lineWidth=1;ctx.stroke();ctx.restore()}ctx.restore()}
{const _v=drawTribVortex;drawTribVortex=function(t,band,st,tele){if(!st||st.form!=='mx')return _v.apply(this,arguments);try{_v.apply(this,arguments);const T=TRIB,o=ez(Math.min(1,(T?T.t:1)/1.8));
  if(T&&!T.mxg){T.mxg={x:PL.x,y:PL.y};mxGroundFx()}
  ctx.save();ctx.fillStyle=`rgba(60,0,24,${.22*o})`;ctx.fillRect(0,0,cw,band*1.1);ctx.restore();
  mxSkyArray(o,t,band,tele);mxSkyBolts(t,band,tele,o);mxDebris(t,band,o)}catch(e){mxErr(e)}}}
// warning: the array gathers light, motes stream into its heart, a thin aiming ray flickers down
function mxTribDraw(p,t,st,band){const[cx,cy]=mxArrC(band),X=sx(PL.x),Y=sy(PL.y),z=TZ(),R0=mxArrR(),big=TRIB&&TRIB.n>=9;ctx.save();ctx.globalCompositeOperation='lighter';
 for(let i=0;i<18;i++){const a=i*.349+t*.8,q=(t*.9+i*.055)%1,r=R0*(1-q)*(big?1.2:1);glowDot(cx+Math.cos(a)*r,cy+Math.sin(a)*r*.6,z*(.3+.4*p),'#ff4a7a',.8*p)}
 if(p>.35){const q=(p-.35)/.65,fl=R()<.8?1:.3;ctx.strokeStyle=`rgba(255,80,120,${(.25+.5*q)*fl})`;ctx.lineWidth=1+q*(big?5:3);ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(X,Y);ctx.stroke();ctx.strokeStyle=`rgba(255,255,255,${.6*q*fl})`;ctx.lineWidth=1;ctx.stroke()}
 // lock-on rune ring around the cultivator
 const rr=z*(big?7:4.5)*(1.5-.5*ez(p));ctx.translate(X,Y);ctx.scale(1,.42);ctx.rotate(-t*2);ctx.strokeStyle=`rgba(255,90,130,${.4+.5*p})`;ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(0,0,rr,0,6.283);ctx.stroke();ctx.setLineDash([z*.6,z*.4]);ctx.beginPath();ctx.arc(0,0,rr*.8,0,6.283);ctx.stroke();ctx.setLineDash([]);
 if(big){ctx.fillStyle=`rgba(255,200,215,${.6*p})`;ctx.font=`700 ${Math.max(10,z*.9)}px serif`;ctx.textAlign='center';ctx.textBaseline='middle';for(let i=0;i<12;i++){ctx.save();ctx.rotate(i*.5236);ctx.fillText(MXGL[i],0,-rr*1.12);ctx.restore()}}
 ctx.restore()}
// the strike: a pillar of crimson light from the heart of the array, red lightning coiling round it, blue arcs, and the ground array bursting
function mxTribHit(x,y,big,st){const z=TZ(),K=big?1.7:1;
 fxAdd({layer:'tb',T:big?1.6:1.05,x,y,draw(f,p){const band=ch*.42,[cx,cy]=mxArrC(band),X=sx(f.x),Y=sy(f.y),on=p<.05?p/.05:p<.6?1:(1-p)/.4,w=z*1.9*K*on*(1+.12*Math.sin(p*80));
  ctx.save();ctx.globalCompositeOperation='lighter';const col=(lw,c)=>{ctx.strokeStyle=c;ctx.lineWidth=lw;ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(X,Y);ctx.stroke()};ctx.lineCap='round';
  col(w*6,`rgba(255,30,80,${.1*on})`);col(w*3.4,`rgba(255,40,90,${.28*on})`);col(w*2,`rgba(255,60,110,${.6*on})`);col(w*1.1,`rgba(255,170,200,${.85*on})`);col(w*.45,`rgba(255,255,255,${on})`);
  if(!f.cr||R()<.3){f.cr=[];for(let k=0;k<(big?4:3);k++){const s=[];boltPath(cx,cy,X,Y,w*3,6,s,1);f.cr.push(s)}f.bl=[];for(let k=0;k<(big?6:3);k++){const u=.3+R()*.65,px=lerp(cx,X,u),py=lerp(cy,Y,u),a=(R()<.5?-1:1)*(.3+R()),s=[];boltPath(0,0,Math.cos(a)*160*(R()+.5)*(a>0?1:-1),Math.sin(Math.abs(a))*100,60,4,s,1);f.bl.push([s,px,py])}}
  for(const s of f.cr){for(const[lw,c]of[[4,`rgba(255,40,80,${.8*on})`],[1.5,`rgba(255,220,230,${on})`]]){ctx.strokeStyle=c;ctx.lineWidth=lw;ctx.beginPath();for(const q of s){ctx.moveTo(q.a[0],q.a[1]);ctx.lineTo(q.b[0],q.b[1])}ctx.stroke()}}
  for(const[s,px,py]of f.bl)drawBoltSegs(s,px,py,on*(R()<.7?1:.4),1);
  glowDot(cx,cy,w*5,'#ff3a6a',.9*on);glowDot(cx,cy,w*2,'#ffffff',on);
  const r=z*8*K*(.6+.4*on),g=ctx.createRadialGradient(X,Y,0,X,Y,r);g.addColorStop(0,`rgba(255,240,245,${on})`);g.addColorStop(.25,`rgba(255,60,100,${.8*on})`);g.addColorStop(1,'rgba(255,0,50,0)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(X,Y,r,r*.45,0,0,6.283);ctx.fill();
  // splash of light rising from the impact
  for(let k=0;k<10;k++){const a=-Math.PI/2+(k-4.5)*.12,L=z*(4+6*mxH(k,3.3))*K*on;ctx.strokeStyle=`rgba(255,150,180,${.5*on})`;ctx.lineWidth=z*.25;ctx.beginPath();ctx.moveTo(X,Y);ctx.lineTo(X+Math.cos(a)*L,Y+Math.sin(a)*L);ctx.stroke()}
  ctx.restore()}});
 for(let i=0;i<Math.round(16*K*K);i++){const a=-Math.PI/2+(R()-.5)*2.6,v=(4+R()*9)*K,sz=(.18+R()*.45)*(big?1.4:1),ro=R()*6;fxAdd({layer:'tb',T:1.3+R()*.8,x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v*1.4,upd(f,dt){f.x+=f.vx*dt;f.y+=f.vy*dt;f.vy+=12*dt},draw(f,p){const X=sx(f.x),Y=sy(f.y),s=z*sz;ctx.save();ctx.globalAlpha=1-p;ctx.translate(X,Y);ctx.rotate(ro+f.t*3);ctx.fillStyle='#221a26';ctx.beginPath();ctx.moveTo(-s,-s*.3);ctx.lineTo(-s*.2,-s*.85);ctx.lineTo(s*.9,-s*.15);ctx.lineTo(s*.35,s*.7);ctx.closePath();ctx.fill();ctx.globalCompositeOperation='lighter';ctx.strokeStyle='#ff4a70';ctx.lineWidth=1.4;ctx.stroke();ctx.restore()}})}
 fxAdd({layer:'g',T:big?6:3.5,x,y,draw(f,p){const X=sx(f.x),Y=sy(f.y),R0=z*3.2*K;ctx.save();ctx.globalAlpha=1-p;const g=ctx.createRadialGradient(X,Y,0,X,Y,R0);g.addColorStop(0,'rgba(20,0,8,.9)');g.addColorStop(.6,'rgba(90,0,30,.6)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(X,Y,R0,R0*.5,0,0,6.283);ctx.fill();ctx.globalCompositeOperation='lighter';ctx.strokeStyle=`rgba(255,60,100,${.8*(1-p)})`;ctx.lineWidth=1.6;for(let i=0;i<10;i++){let a=i*.628+mxH(i,2.3),xx=X,yy=Y;ctx.beginPath();ctx.moveTo(xx,yy);for(let k=0;k<4;k++){a+=(mxH(i*5+k,7.7)-.5)*.8;xx+=Math.cos(a)*R0*.35;yy+=Math.sin(a)*R0*.17;ctx.lineTo(xx,yy)}ctx.stroke()}ctx.restore()}});
 shock(x,y,'#ffffff',5*K,.4,0,8);shock(x,y,'#ff3a60',12*K,1,.04,14);shock(x,y,'#ff9ab0',16*K,1.4,.12,9);if(big)shock(x,y,'#8fb0ff',22,1.6,.25,8);sparks(x,y,'#ff8aa8',Math.round(40*K),1,6*K);shake(big?24:9)}
{const _d=drawTribForm;drawTribForm=function(form){if(form!=='mx')return _d.apply(this,arguments);try{mxTribDraw(arguments[1],arguments[2],arguments[3],arguments[4])}catch(e){mxErr(e)}}}
{const _h=tribFormHit;tribFormHit=function(form,x,y,big,st){if(form!=='mx')return _h.apply(this,arguments);try{mxTribHit(x,y,big,st)}catch(e){mxErr(e)}}}
{const _ts=tribStep;tribStep=function(dt){const T=TRIB;if(T&&T.r>=27&&!TRIBSTY){TRIBSTY='mx';MXAUTO=1}const r=_ts.apply(this,arguments);if(!TRIB&&MXAUTO){MXAUTO=0;TRIBSTY=null}return r}}
{const _bd=breakDone;breakDone=function(){if(MXTT){MXTT=0;TRIBSTY=null;S.p.hp=PS.mhp;banner('ผ่านทัณฑ์ค่ายกลโลหิตสวรรค์','(ทดสอบ · ไม่ทะลวงขอบเขต)','#ff9ab0',3,1);return}return _bd.apply(this,arguments)}}
{const _tf=tribFail;tribFail=function(){if(MXTT){MXTT=0;TRIBSTY=null}return _tf.apply(this,arguments)}}
function mxTribTest(){if(TRIB||!SC)return;closeModal&&closeModal();MXTT=1;TRIBSTY='mx';TRIB={t:0,next:1.6,n:0,r:S.p.r,eye:0};banner('ทัณฑ์ค่ายกลโลหิตสวรรค์','ค่ายกลสวรรค์เปิดออกเหนือศีรษะ · รับลำแสงให้รอดครบ 9 ครั้ง','#ff8aa8',3,1,1)}
// ── v9 ประตูแห่งความเงียบ (Kao's reference "Silent Gate"): inside the creation-tier secret world, a sunken ring of terraces and broken pillars, black banners, candles, chains, a violet whirlpool at the bottom and a bound ancient god with one violet eye hovering over it. Awakened key (S.mxKey=2) opens the way into แดนต้นกำเนิดเส้นทางสวรรค์.
const MXG={W:96,H:124,C:{x:48.5,y:46.5},R:31,ST:{x:48.5,y:116.5},POOL:8};
function mxgScene(from){const{W,H,C,R:RR,ST,POOL}=MXG,sc=mkScene('dun',W,H);sc.ref={w:from.w,x:from.x,y:from.y,L:Lof(26,9),kind:'rift',name:'ประตูแห่งความเงียบ',cs:4242,id:'mxg'};sc.w=from.w;sc.mxg=1;
 const old=seed;seed=4242;const t=sc.t,I=(x,y)=>y*W+x;t.fill(7);
 for(let y=2;y<H-2;y++)for(let x=2;x<W-2;x++){const d=hyp(x+.5-C.x,y+.5-C.y);if(d<RR+(rand()-.5)*1.2)t[I(x,y)]=d<POOL?11:9}
 for(let y=Math.floor(C.y+RR-3);y<H-3;y++)for(let x=Math.floor(C.x-4);x<=C.x+3;x++)t[I(x,y)]=2;
 for(let y=H-10;y<H-2;y++)for(let x=Math.floor(C.x-7);x<=C.x+6;x++)if(hyp(x+.5-ST.x,y+.5-ST.y)<6.5)t[I(x,y)]=9;
 // a few broken outer ledges floating off the rim
 const led=[];for(let k=0;k<7;k++){const a=-Math.PI*.95+k*.32+(rand()-.5)*.15,d=RR+5+rand()*4,lx=C.x+Math.cos(a)*d,ly=C.y+Math.sin(a)*d;led.push({x:lx,y:ly,a});for(let y=Math.floor(ly-3);y<ly+3;y++)for(let x=Math.floor(lx-3);x<lx+3;x++)if(x>1&&y>1&&x<W-2&&y<H-2&&hyp(x+.5-lx,y+.5-ly)<2.4+rand()*.6)t[I(x,y)]=10}
 for(let i=0;i<W*H;i++)sc.walk[i]=IWALK[t[i]];
 sc.pal={7:[4,3,8],9:[38,34,44],10:[30,27,36],11:[22,14,34],2:[52,48,58],0:[40,36,48]};
 sc.start={x:ST.x,y:ST.y};sc.bossAt={x:C.x,y:C.y};seed=old;sc.name='ประตูแห่งความเงียบ';bakeInterior(sc);
 {const c=sc.cv.getContext('2d'),S8=TS,X=C.x*S8,Y=C.y*S8;c.save();
  // cobbles
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const v=t[I(x,y)];if(v===7){const h=hash2(x*5+1,y*11+7);if(h<.02){c.fillStyle='#6a4aa0';c.globalAlpha=.4;c.fillRect(x*S8+h*400%S8,y*S8,1,1)}continue}c.globalAlpha=.35;for(let k=0;k<3;k++){const h=hash2(x*3+k,y*7+k*5);c.fillStyle=h<.5?'#4a4452':'#1c1822';c.fillRect(x*S8+h*S8*.7,y*S8+hash2(y+k,x)*S8*.7,S8*.35,S8*.22)}}
  c.globalAlpha=1;
  // sunken terraces: each ring steps down, darker toward the pool
  const g=c.createRadialGradient(X,Y,POOL*S8,X,Y,RR*S8);g.addColorStop(0,'rgba(0,0,0,.55)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.beginPath();c.arc(X,Y,RR*S8,0,6.283);c.fill();
  for(const r of[27,22.5,18,13.5,POOL+.4]){c.strokeStyle='rgba(0,0,0,.75)';c.lineWidth=S8*.9;c.beginPath();c.arc(X,Y+S8*.35,r*S8,0,6.283);c.stroke();c.strokeStyle='rgba(150,140,170,.45)';c.lineWidth=2;c.beginPath();c.arc(X,Y,r*S8,0,6.283);c.stroke();
   for(let k=0;k<Math.round(r*3);k++){const a=k/(r*3)*6.283;c.strokeStyle='rgba(0,0,0,.5)';c.lineWidth=1;c.beginPath();c.moveTo(X+Math.cos(a)*(r-.1)*S8,Y+Math.sin(a)*(r-.1)*S8);c.lineTo(X+Math.cos(a)*(r+.45)*S8,Y+Math.sin(a)*(r+.45)*S8);c.stroke()}}
  // stairs down from the south
  for(let y=Math.floor(C.y+RR-3);y<H-9;y++)for(let s=0;s<2;s++){c.fillStyle='rgba(0,0,0,.5)';c.fillRect((C.x-4)*S8,(y+s*.5)*S8,8*S8,2);c.fillStyle='rgba(170,160,190,.25)';c.fillRect((C.x-4)*S8,(y+s*.5)*S8+2,8*S8,1)}
  // glowing violet cracks
  c.globalCompositeOperation='lighter';c.lineWidth=1.5;for(let k=0;k<40;k++){const a=hash2(k,9)*6.283,r0=POOL+hash2(9,k)*(RR-POOL);let x=X+Math.cos(a)*r0*S8,y=Y+Math.sin(a)*r0*S8,an=hash2(k,k)*6.283;c.strokeStyle=`rgba(170,90,255,${.25+hash2(k,3)*.35})`;c.beginPath();c.moveTo(x,y);for(let j=0;j<5;j++){an+=(hash2(k*5+j,2)-.5)*1.2;x+=Math.cos(an)*S8*.9;y+=Math.sin(an)*S8*.9;c.lineTo(x,y)}c.stroke()}
  c.restore()}
 sc.objs.push({k:'exit',x:ST.x,y:ST.y+4,r:1.3,portal:1});
 // pillars on every terrace (gap at the stairs), banners and chains on some
 const P=[];for(const[r,n]of[[29.5,22],[25,18],[20.5,15],[16,12],[11.5,9]])for(let k=0;k<n;k++){const a=k/n*6.283+r*.37;if(Math.abs(((a%6.283)+6.283)%6.283-Math.PI/2)<.2)continue;const o={k:'mxgp',x:C.x+Math.cos(a)*r,y:C.y+Math.sin(a)*r,r:.6,i:P.length,h:3+hash2(k,r*3)*4+(r>25?2:0),br:hash2(r,k)<.35,ban:hash2(k*3,r)<.22,can:hash2(r*2,k)<.3,draw:mxgPillar};P.push(o);sc.objs.push(o)}
 for(const o of P){const nx=P.find(q=>q!==o&&q.i===o.i+1&&hyp(q.x-o.x,q.y-o.y)<9);if(nx&&hash2(o.i,5)<.3)o.ch=nx}
 for(let y=C.y+RR;y<H-10;y+=3)for(const sd of[-1,1])sc.objs.push({k:'mxgc',x:C.x+sd*4.6,y,r:0,draw:mxgCandle});
 for(const l of led)sc.objs.push({k:'mxgp',x:l.x,y:l.y,r:.6,i:900+led.indexOf(l),h:6+hash2(l.x,l.y)*5,br:1,ban:1,draw:mxgPillar});
 sc.objs.push({k:'mxgod',x:C.x,y:C.y+.6,r:0,draw:mxgGod});
 sc.objs.push({k:'mxgpool',x:C.x,y:C.y-POOL-1,r:0,draw:mxgPool});
 return sc}
function mxgPillar(o,t){const z=TZ(),X=sx(o.x),Y=sy(o.y),w=z*1.05,h=z*o.h;ctx.save();
 ctx.fillStyle='rgba(0,0,0,.5)';ctx.beginPath();ctx.ellipse(X,Y,w*.9,w*.35,0,0,6.283);ctx.fill();
 const g=ctx.createLinearGradient(X-w/2,0,X+w/2,0);g.addColorStop(0,'#4a4456');g.addColorStop(.45,'#2a2632');g.addColorStop(1,'#120f18');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(X-w/2,Y);ctx.lineTo(X+w/2,Y);
 if(o.br){ctx.lineTo(X+w/2,Y-h*.8);ctx.lineTo(X+w*.15,Y-h*.92);ctx.lineTo(X-w*.1,Y-h*.78);ctx.lineTo(X-w/2,Y-h)}else{ctx.lineTo(X+w/2,Y-h);ctx.lineTo(X+w*.65,Y-h);ctx.lineTo(X+w*.65,Y-h-z*.35);ctx.lineTo(X-w*.65,Y-h-z*.35);ctx.lineTo(X-w*.65,Y-h);ctx.lineTo(X-w/2,Y-h)}ctx.closePath();ctx.fill();
 ctx.strokeStyle='rgba(0,0,0,.6)';ctx.lineWidth=1;for(let k=1;k<o.h;k++){ctx.beginPath();ctx.moveTo(X-w/2,Y-k*z);ctx.lineTo(X+w/2,Y-k*z);ctx.stroke()}
 // violet glow from cracks
 ctx.globalCompositeOperation='lighter';ctx.strokeStyle=`rgba(170,90,255,${.35+.25*Math.sin(t*1.5+o.i)})`;ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(X-w*.1,Y-h*.15);ctx.lineTo(X+w*.12,Y-h*.35);ctx.lineTo(X-w*.05,Y-h*.55);ctx.stroke();ctx.globalCompositeOperation='source-over';
 if(o.ban){const bx=X-w*.35,by=Y-h*.9,bw=w*.95,bh=z*Math.min(3.2,o.h*.5),sw=Math.sin(t*1.1+o.i)*z*.12;ctx.fillStyle='#08060c';ctx.beginPath();ctx.moveTo(bx,by);ctx.lineTo(bx+bw,by);ctx.lineTo(bx+bw+sw,by+bh);ctx.lineTo(bx+bw/2+sw,by+bh*.85);ctx.lineTo(bx+sw,by+bh);ctx.closePath();ctx.fill();ctx.strokeStyle='#3a3046';ctx.stroke();
  ctx.strokeStyle='rgba(190,170,210,.55)';ctx.lineWidth=Math.max(1,z*.08);const cx=bx+bw/2+sw*.5,cy=by+bh*.42;ctx.beginPath();ctx.moveTo(cx,cy-bh*.25);ctx.lineTo(cx,cy+bh*.25);ctx.moveTo(cx-bw*.25,cy-bh*.08);ctx.lineTo(cx+bw*.25,cy-bh*.08);ctx.moveTo(cx-bw*.18,cy-bh*.25);ctx.lineTo(cx-bw*.18,cy+bh*.1);ctx.moveTo(cx+bw*.18,cy-bh*.25);ctx.lineTo(cx+bw*.18,cy+bh*.1);ctx.stroke()}
 if(o.ch){const X2=sx(o.ch.x),Y2=sy(o.ch.y)-z*o.ch.h*.75,X1=X,Y1=Y-h*.75,mx=(X1+X2)/2,my=Math.max(Y1,Y2)+z*1.6;ctx.strokeStyle='#1a1620';ctx.lineWidth=Math.max(2,z*.22);ctx.setLineDash([z*.3,z*.12]);ctx.beginPath();ctx.moveTo(X1,Y1);ctx.quadraticCurveTo(mx,my,X2,Y2);ctx.stroke();ctx.setLineDash([])}
 if(o.can)mxgFlame(X+w*.2,Y-h*(o.br?.8:1)-z*(o.br?0:.35),z,t,o.i);
 ctx.restore()}
function mxgFlame(X,Y,z,t,i){ctx.fillStyle='#e8e0d0';ctx.fillRect(X-z*.12,Y-z*.4,z*.24,z*.4);const f=.8+.2*Math.sin(t*13+i*3)+.1*Math.sin(t*29+i);ctx.globalCompositeOperation='lighter';glowDot(X,Y-z*.55,z*1.2*f,'#ffb860',.35);ctx.fillStyle='#fff2c0';ctx.beginPath();ctx.ellipse(X,Y-z*.55,z*.08,z*.18*f,0,0,6.283);ctx.fill();ctx.globalCompositeOperation='source-over'}
function mxgCandle(o,t){const z=TZ();ctx.save();for(let k=0;k<3;k++)mxgFlame(sx(o.x)+(k-1)*z*.35,sy(o.y)+(k%2)*z*.15,z*.9,t,o.x*3+o.y+k);ctx.restore()}
const mxgOpen=()=>S&&S.mxKey===2;
function mxgPool(o,t){const z=TZ(),{C,POOL}=MXG,X=sx(C.x),Y=sy(C.y),Rp=POOL*z,on=mxgOpen()?1:.35,pw=SC.mxgw||0;ctx.save();
 const g=ctx.createRadialGradient(X,Y,0,X,Y,Rp);g.addColorStop(0,`rgba(${Math.round(120*on)},40,200,1)`);g.addColorStop(.35,'rgba(40,10,70,1)');g.addColorStop(1,'rgba(10,4,20,1)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(X,Y,Rp,0,6.283);ctx.fill();
 ctx.globalCompositeOperation='lighter';ctx.lineCap='round';
 for(let a=0;a<4;a++){ctx.beginPath();for(let k=0;k<=60;k++){const u=k/60,r=Rp*(1-u)*.98,an=a*1.5708+u*8-t*(.6+1.6*pw)*(on>.5?1.4:.6);ctx.lineTo(X+Math.cos(an)*r,Y+Math.sin(an)*r)}ctx.strokeStyle=`rgba(180,110,255,${.28*on+.2*pw})`;ctx.lineWidth=z*.5;ctx.stroke();ctx.strokeStyle=`rgba(230,200,255,${.3*on})`;ctx.lineWidth=1;ctx.stroke()}
 for(let k=0;k<4;k++){const q=(t*.35+k/4)%1,r=Rp*(1-q);ctx.strokeStyle=`rgba(190,130,255,${.35*q*on})`;ctx.lineWidth=2;ctx.beginPath();ctx.arc(X,Y,r,0,6.283);ctx.stroke()}
 glowDot(X,Y,Rp*(.35+.25*pw),'#a050ff',.5*on+.4*pw);
 ctx.strokeStyle=`rgba(200,150,255,${.5*on})`;ctx.lineWidth=2;ctx.beginPath();ctx.arc(X,Y,Rp,0,6.283);ctx.stroke();ctx.restore()}
function mxgGod(o,t){const z=TZ(),{C}=MXG,X=sx(C.x),Yp=sy(C.y),d=hyp(PL.x-C.x,PL.y-C.y),aw=mxgOpen()?ez(Math.max(0,Math.min(1,(22-d)/8))):0,pw=SC.mxgw||0,bob=Math.sin(t*.8)*z*.4,H=z*15,Yb=Yp-z*3+bob,Yt=Yb-H;ctx.save();
 // tendrils hanging into the pool
 for(let pass=0;pass<2;pass++)for(let i=0;i<30;i++){const h=mxH(i,4.7),sx0=X+(h-.5)*z*4.2,sy0=Yb-H*(.15+.35*mxH(i,2.1)),ex=X+(mxH(i,8.3)-.5)*z*13,ey=Yp+(mxH(i,6.6)-.5)*z*5,sw=Math.sin(t*(.7+h)+i)*z*1.2;ctx.beginPath();ctx.moveTo(sx0,sy0);ctx.bezierCurveTo(sx0+sw,sy0+H*.25,ex-sw,ey-z*4,ex,ey);
  if(!pass){ctx.strokeStyle='#07050c';ctx.lineWidth=z*(.22+.25*h)}else{ctx.globalCompositeOperation='lighter';ctx.strokeStyle=`rgba(160,80,255,${.18+.25*aw+.3*pw})`;ctx.lineWidth=1}ctx.stroke();ctx.globalCompositeOperation='source-over'}
 // the bound body: ragged robes of shadow
 ctx.fillStyle='#09070e';ctx.beginPath();const N=28;for(let k=0;k<=N;k++){const u=k/N,yy=Yt+H*u,wd=z*(1.2+2.4*Math.sin(Math.PI*Math.min(1,u*1.3))*(1-.25*u))*(1+.12*Math.sin(t*2+k)),j=(mxH(k,3.3)-.5)*z*.5;ctx.lineTo(X-wd+j,yy)}for(let k=N;k>=0;k--){const u=k/N,yy=Yt+H*u,wd=z*(1.2+2.4*Math.sin(Math.PI*Math.min(1,u*1.3))*(1-.25*u))*(1+.12*Math.sin(t*2+k+1)),j=(mxH(k,7.7)-.5)*z*.5;ctx.lineTo(X+wd+j,yy)}ctx.closePath();ctx.fill();
 ctx.globalCompositeOperation='lighter';ctx.strokeStyle=`rgba(150,80,255,${.3+.3*aw+.3*pw})`;ctx.lineWidth=1.5;ctx.stroke();
 // chains binding it to the terraces
 ctx.globalCompositeOperation='source-over';ctx.strokeStyle='#2a2434';ctx.lineWidth=Math.max(2,z*.25);ctx.setLineDash([z*.35,z*.15]);for(const a of[-2.6,-.55,2.2,.9]){const ex=X+Math.cos(a)*z*24,ey=Yp+Math.sin(a)*z*16;ctx.beginPath();ctx.moveTo(X,Yt+H*.35);ctx.quadraticCurveTo((X+ex)/2,Math.max(Yt+H*.35,ey)+z*3,ex,ey);ctx.stroke()}ctx.setLineDash([]);
 // the single eye with its halo of thorns
 const ey=Yt+H*.22,er=z*(1.4+.4*aw);ctx.globalCompositeOperation='lighter';glowDot(X,ey,er*(3+2*aw+3*pw),'#9a40ff',.35+.4*aw+.3*pw);
 ctx.strokeStyle=`rgba(190,120,255,${.5+.4*aw})`;ctx.lineWidth=1.4;for(let i=0;i<22;i++){const a=i/22*6.283+t*.1,L=er*(1.5+.8*mxH(i,5.1));ctx.beginPath();ctx.moveTo(X+Math.cos(a)*er*1.1,ey+Math.sin(a)*er*1.1);ctx.lineTo(X+Math.cos(a+.15)*L,ey+Math.sin(a+.15)*L);ctx.stroke()}
 ctx.globalCompositeOperation='source-over';const op=.08+.92*aw;ctx.fillStyle='#000';ctx.beginPath();ctx.arc(X,ey,er,0,6.283);ctx.fill();
 if(op>.1){ctx.save();ctx.beginPath();ctx.ellipse(X,ey,er,er*op,0,0,6.283);ctx.clip();const g=ctx.createRadialGradient(X,ey,er*.2,X,ey,er);g.addColorStop(0,'#000');g.addColorStop(.5,'#1a0030');g.addColorStop(.8,'#b060ff');g.addColorStop(1,'#e8d0ff');ctx.fillStyle=g;ctx.fillRect(X-er,ey-er,er*2,er*2);ctx.fillStyle='#000';ctx.beginPath();ctx.arc(X+(sx(PL.x)-X)/cw*er*.4,ey+er*.1,er*.42,0,6.283);ctx.fill();ctx.restore()}
 ctx.strokeStyle='#c890ff';ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(X,ey,er,er*Math.max(.06,op),0,0,6.283);ctx.stroke();
 ctx.restore()}
function mxgSky(t){const z=TZ();ctx.save();
 {const g=ctx.createRadialGradient(cw/2,ch/2,Math.min(cw,ch)*.25,cw/2,ch/2,Math.max(cw,ch)*.7);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(6,2,12,.7)');ctx.fillStyle=g;ctx.fillRect(0,0,cw,ch)}
 ctx.globalCompositeOperation='lighter';for(let i=0;i<5;i++){const x=cw*(.1+.2*i)+Math.sin(t*.1+i)*40;const g=ctx.createLinearGradient(x,0,x+cw*.15,ch);g.addColorStop(0,'rgba(150,110,220,.10)');g.addColorStop(1,'rgba(150,110,220,0)');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(x-20,0);ctx.lineTo(x+30,0);ctx.lineTo(x+cw*.15+60,ch);ctx.lineTo(x+cw*.15-40,ch);ctx.fill()}
 const P=SC.mxgP||(SC.mxgP=[...Array(60)].map(()=>({x:Math.random(),y:Math.random(),v:.02+Math.random()*.04,s:.5+Math.random(),p:Math.random()*9})));
 for(const m of P){m.y+=m.v*.016;m.x+=Math.sin(t+m.p)*.0006;if(m.y>1)m.y=0;ctx.save();ctx.translate(m.x*cw,m.y*ch);ctx.rotate(t+m.p);ctx.fillStyle='rgba(170,110,255,.55)';ctx.beginPath();ctx.ellipse(0,0,z*.22*m.s,z*.1*m.s,0,0,6.283);ctx.fill();ctx.restore()}
 ctx.restore()}
let MXGGO=0;
function mxgTick(){if(!SC||!SC.mxg)return;const{C,POOL}=MXG,d=hyp(PL.x-C.x,PL.y-C.y);SC.mxgw=Math.max(0,(SC.mxgw||0)-.01);
 if(!SC.mxgS&&d<24){SC.mxgS=1;if(mxgOpen()){banner('ประตูแห่งความเงียบ','เทพผู้ถูกจองจำลืมตา · กุญแจสรรสร้างในมือสั่นไหว','#c890ff',3.5,1)}else banner('ประตูแห่งความเงียบ','เทพผู้ถูกจองจำหลับใหล · กุญแจยังไร้พลัง ประตูไม่ตอบสนอง','#8a7aa0',3.5,1)}
 if(d<POOL-1.5&&!MXGGO){if(!mxgOpen()){if(!SC.mxgT||S.t-SC.mxgT>3){SC.mxgT=S.t;toast('วังวนนิ่งสนิท · ต้องปลุกกุญแจสรรสร้างก่อน','war')}return}
  MXGGO=1;PL.lock=2.5;SC.mxgw=1;shake(10);banner('ประตูแห่งความเงียบเปิดออก','บางประตูไม่ได้พาออกไป · แต่พาลึกลงไป','#d8b0ff',2.6,1,1);fxAdd({layer:'s',T:2.4,draw(f,p){ctx.save();ctx.fillStyle=`rgba(${Math.round(60+140*p)},${Math.round(20+80*p)},${Math.round(120+120*p)},${Math.min(1,p*1.3)})`;ctx.fillRect(0,0,cw,ch);ctx.restore()},end(){MXGGO=0;S.mxGate=1;mxEnter()}})}}
{const _n=nightFx;nightFx=function(t){_n(t);if(SC&&SC.mxg){const tf=ctx.getTransform();try{mxgSky(t);mxgTick()}catch(e){mxErr(e)}finally{ctx.setTransform(tf);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'}}}}
function mxgGo(){const from=SC&&SC.kind==='world'&&SC.w!=='MX'?{w:SC.w,x:PL.x,y:PL.y}:{w:'m',x:S.W.m.spawn.x,y:S.W.m.spawn.y};closeModal&&closeModal();loading('ประตูแห่งความเงียบ','ลึกลงไปใต้โลกลับแห่งสรรสร้าง...',()=>{const sc=mxgScene(from);setScene(sc,sc.start.x,sc.start.y);S.p.where={k:'dun',id:'mxg',w:from.w}})}
{const _cc=clampCam;clampCam=function(snap){if(!(SC&&SC.mxg))return _cc.apply(this,arguments);const{C}=MXG,d=hyp(C.x-PL.x,C.y-PL.y);if(d>30)return _cc.apply(this,arguments);const k=clamp((30-d)/12,0,1),z=baseZ()*(1-.42*k);cam.z=z;
 const vw=cw/z,vh=ch/z,W=SC.W*TS,H=SC.H*TS;let tx=(PL.x+(C.x-PL.x)*.45*k)*TS,ty=(PL.y+(C.y-9-PL.y)*.6*k)*TS;tx=W<=vw?W/2:clamp(tx,vw/2,W-vw/2);ty=H<=vh?H/2:clamp(ty,vh/2,H-vh/2);if(snap){cam.x=tx;cam.y=ty}else{cam.x+=(tx-cam.x)*.15;cam.y+=(ty-cam.y)*.15}}}
// ── v10: the Silent Gate lives on ดาวต้นกำเนิด (the creation-tier world behind the hidden rift found through tavern rumours) — reachable before สรรสร้าง; only stepping through needs the awakened key
const mxOnOrigin=()=>{const cs=typeof curStar==='function'&&curStar();return!!(cs&&cs.kind==='origin')};
function mxgPlace(sc){const D=S.W[sc.w];if(D.mxgp&&D.mxgv===2)return D.mxgp;const sp=D.spawn||{x:sc.W/2,y:sc.H/2},cs=(D.cities||[]).slice().sort((a,b)=>hyp(b.x-sp.x,b.y-sp.y)-hyp(a.x-sp.x,a.y-sp.y));const c=cs[0]||sp,a=Math.atan2(c.y-sp.y,c.x-sp.x);let p=null;
 for(const d of[30,24,18,36,12]){const x=c.x+Math.cos(a)*d,y=c.y+Math.sin(a)*d*.7;if(x>10&&y>10&&x<sc.W-10&&y<sc.H-10&&walkable(sc,x|0,y|0)){p={x,y};break}}
 p=nearWalk(sc,(p||c).x,(p||c).y);D.mxgv=2;return D.mxgp={x:p.x,y:p.y}}
function drawMxgW(o,t){const z=TZ(),X=sx(o.x),Y=sy(o.y),R0=z*3.2;ctx.save();
 ctx.fillStyle='rgba(0,0,0,.55)';ctx.beginPath();ctx.ellipse(X,Y,R0*1.5,R0*.75,0,0,6.283);ctx.fill();
 const g=ctx.createRadialGradient(X,Y,0,X,Y,R0);g.addColorStop(0,'#05020a');g.addColorStop(.7,'#140a22');g.addColorStop(1,'#2a2236');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(X,Y,R0,R0*.5,0,0,6.283);ctx.fill();
 ctx.strokeStyle='rgba(120,110,140,.6)';ctx.lineWidth=1;for(let k=1;k<5;k++){ctx.beginPath();ctx.ellipse(X,Y+k*z*.12,R0*(1-k*.17),R0*.5*(1-k*.17),0,Math.PI,6.283);ctx.stroke()}
 ctx.globalCompositeOperation='lighter';glowDot(X,Y+z*.3,R0*.7,'#9040ff',.35+.15*Math.sin(t*1.5));for(let i=0;i<6;i++){const q=(t*.3+i/6)%1;glowDot(X+(mxH(i,3.1)-.5)*R0,Y-q*z*4,z*.25,'#b080ff',(1-q)*.7)}
 ctx.globalCompositeOperation='source-over';for(let i=0;i<6;i++){const a=Math.PI+i/5*Math.PI;mxgPillar({x:o.x+Math.cos(a)*4.3,y:o.y+Math.sin(a)*2.2,h:2+mxH(i,5.5)*2.5,i,br:mxH(i,2.2)<.5,ban:i===1||i===4,can:i%2===0},t)}
 ctx.restore()}
function openMxgW(){modal(headH('默','ประตูแห่งความเงียบ','บันไดดิ่งลงใต้ดาวต้นกำเนิด','#6a4aa0')+`<p>บันไดหินเก่าแก่ทอดลึกลงไปในความมืด ได้ยินเสียงโซ่ลากอยู่เบื้องล่าง ว่ากันว่าเทพโบราณองค์หนึ่งถูกจองจำไว้ที่ก้นบึ้ง เฝ้าประตูสู่แดนที่อยู่เหนือการสรรสร้าง</p><p class="note">${S.mxKey===2?'กุญแจสรรสร้างในมือสั่นไหว ราวกับได้ยินเสียงเรียก':S.mxKey===1?'กุญแจสรรสร้างยังไร้พลัง · ต้องถึงขั้นสรรสร้างและวิถีสวรรค์ 9 ชั้นจึงจะตื่น':'ประตูนี้ต้องใช้กุญแจ · ไม่มีใครรู้ว่าอยู่ที่ใด'}</p><button class="go" data-a="mxd:gate">ลงบันได</button>`)}
{const _r=refreshWorldObjsOf;refreshWorldObjsOf=function(sc){const r=_r(sc);try{if(sc&&sc.kind==='world'&&mxOnOrigin()&&S.W[sc.w]){const p=mxgPlace(sc);sc.objs.push({k:'mxgw',x:p.x,y:p.y,r:3,mc:'#b080ff',lab:'ประตูแห่งความเงียบ',use:openMxgW,draw:drawMxgW})}}catch(e){mxErr(e)}return r}}
{const _gr=galRumor;galRumor=function(st){try{if(mxOnOrigin()&&st&&S.W[SC.w]&&S.W[SC.w].mxgp&&R()<.45){const p=S.W[SC.w].mxgp;return`ลึกลงไปใต้ดาวนี้มีบันไดดิ่งลงสู่ประตูที่ไม่มีใครเดินกลับออกมา ทาง${dirTH(p.x-st.x,p.y-st.y)} ห่างไปราว ${Math.round(hyp(p.x-st.x,p.y-st.y))} ลี้ · ว่ากันว่าต้องมีกุญแจแห่งการสรรสร้าง`}}catch(e){}return _gr.apply(this,arguments)}}
// ── v11 ทมิฬต้นกำเนิด (Kao): pillar bosses drop ผลึกทมิฬต้นกำเนิด; at the เตาหลอมทมิฬ it gives a piece +100% to all its stats, replacing ทมิฬ (+50%). Every foe in แดนต้นกำเนิดเส้นทางสวรรค์ wears ทมิฬต้นกำเนิด gear, arts of ตื่นรู้ grade and above, and Heavenly Way 9 layers.
let MXFT=null;const ODKM=2,MXGN=['ตื่นรู้','ก่อเกิดจิตวิญญาณเทพ','แปรเปลี่ยน','เหนือสรรพสิ่ง','มหาจักรพรรดิผู้เหนือเส้นทางสวรรค์'],MXGC=['#ffd9a0','#9fe8ff','#c8a0ff','#ffffff','#ffd36a'];
const mxGe=g=>10*Math.pow(1.5,g-10); // effective strength of the new grades (×1.5 per grade above สรรสร้าง)
function odkApply(it){if(it.dark===2)return;const f=it.dark?ODKM/DKM:ODKM;for(const k of dkKeys)if(it[k])it[k]=+(it[k]*f).toFixed(4);if(it.val)it.val=Math.round(it.val*f);it.dark=2}
{const _is=itStat;itStat=function(it){const s=_is.apply(this,arguments);return it&&it.dark===2?s.replace('【ทมิฬ】','【ทมิฬต้นกำเนิด】'):s}}
{const _pf=pfMax;pfMax=function(it){const o=_pf.apply(this,arguments);if(it&&it.dark===2)for(const k in o)o[k]=+(o[k]*ODKM/DKM).toFixed(4);return o}}
function odkGive(n,why){const D=dkS();D.osh=(D.osh||0)+n;setTimeout(()=>banner('ผลึกทมิฬต้นกำเนิด',`×${n} · ${why} · นำไปที่เตาหลอมทมิฬ ของที่ติดจะได้สเตตัส +100%`,'#ff6ad0',4),3800);log(`ได้รับผลึกทมิฬต้นกำเนิด ×${n} (${why})`,'gold')}
{const _sc=siteClear;siteClear=function(e){const s=SC&&SC.site,k=s&&s.kind;const r=_sc.apply(this,arguments);try{if(k==='mxp')odkGive(1+(s.tier>=4?1:0),'ปราบบอสแท่นหิน');else if(k==='mxs')odkGive(2,'ทำลายแท่นผนึก')}catch(x){mxErr(x)}save();return r}}
// smith panel: a second button on every piece
{const _h=dfH;dfH=function(){let h=_h.apply(this,arguments);try{const D=dkS();h=h.replace('</p></div>',`</p><p class="note" style="margin:4px 0 0"><b style="color:#ff6ad0">◆ ผลึกทมิฬต้นกำเนิด ×${D.osh|0}</b> · ติดแล้วสเตตัสของชิ้นนั้น +100% แทนทมิฬเดิม · ได้จากบอสแท่นหินในแดนต้นกำเนิดเส้นทางสวรรค์</p></div>`);
  h=h.replace(/(<button class="sbtn [^"]*" data-a="dfdk:(\d+)">[^<]*<\/button>)/g,(m,btn,id)=>{const it=S.inv.find(i=>i.id===+id);if(!it)return m;return btn+`<button class="sbtn ${it.dark!==2&&(D.osh|0)>0?'hot':'dis'}" data-a="mxdk:${id}" style="color:#ff8ae0">${it.dark===2?'ทมิฬต้นกำเนิดแล้ว':'ติดทมิฬต้นกำเนิด'}</button>`})}catch(x){mxErr(x)}return h}}
{const _ax=actX;actX=function(k,v){if(k!=='mxdk')return _ax.apply(this,arguments);const it=S.inv.find(i=>i.id===+v),D=dkS();if(!it||it.dark===2)return true;if((D.osh|0)<1){toast('ไม่มีผลึกทมิฬต้นกำเนิด','war');return true}D.osh--;odkApply(it);PS=pst();sparks(PL.x,PL.y,'#ff6ad0',70,1,5);shock(PL.x,PL.y,'#ff6ad0',4,.7,0,8);banner('ทมิฬต้นกำเนิด',`${it.n} · สเตตัส +100%`,'#ff6ad0',3);dirty=1;save();dfDraw();return true}}
// foes of the new realm
{const _mk=mkFoe;mkFoe=function(L,w,x,y,o){const e=_mk.apply(this,arguments);try{if(e&&!e.civ&&w==='MX'&&!e.odk){o=o||{};const big=o.boss||o.lord||o.king||o.chief;
  const gm=e.dark===1?ODKM/DKM:ODKM;e.atk*=gm;e.def*=gm;e.hp*=gm;e.mhp*=gm;e.dark=2;e.odk=1;
  const ti=(o.T&&o.T.mxb!=null)?o.T.mxb:MXFT!=null?MXFT:(mxContK(0,0),MXCG[clamp((y|0)>>3,0,299)*400+clamp((x|0)>>3,0,399)]),ng=clamp(11+(ti|0)+(big&&Math.random()<.4?1:0),11,15),ge=mxGe(ng),ot=e.tg||10;
  e.atk*=(1+.12*ge)/(1+.12*ot);e.hp*=(1+.09*ge)/(1+.09*ot);e.mhp*=(1+.09*ge)/(1+.09*ot);e.mxtg=ng;
  const fh=e.fhw||0;if(fh<9){const m=(1+.35*9)/(1+.35*fh),hb=big?(2.5+.25*9)/(fh?2.5+.25*fh:1):1;e.atk*=m*hb;e.def*=m*hb;e.hp*=m*hb;e.mhp*=m*hb;e.fhw=9}
  if(e.name)e.name=e.name.replace(/ ·ทมิฬ$/,'')+' ·ทมิฬต้นกำเนิด'}}catch(x){mxErr(x)}return e}}
// ── v12 new grades for arts and skills (Kao): ตื่นรู้ → มหาจักรพรรดิผู้เหนือเส้นทางสวรรค์ (grades 11-15). Strength = grade 10·1.5^(g-10) in the art/skill formulas.
for(let i=0;i<5;i++)GRD[11+i]={n:MXGN[i],c:MXGC[i]};
Object.assign(ART,{
 mxc:{c:'cult',n:'คัมภีร์ตื่นรู้เส้นทางสวรรค์',g0:11,st:{cult:.9,hp:.2,atk:.15},sp:[[3,'cultx',.4,'จิตตื่นรู้ บำเพ็ญ +40%'],[6,'spr',.6,'ปราณไหลเวียนดั่งสวรรค์ ฟื้นพลังปราณ +60%'],[9,'tribres',.4,'จิตเหนือทัณฑ์ ความเสียหายจากทัณฑ์สวรรค์ -40%']]},
 mxb:{c:'body',n:'กายาเทพต้นกำเนิด',g0:11,st:{def:.5,hp:.55,atk:.12},sp:[[3,'regen',.015,'โลหิตต้นกำเนิด ฟื้นโลหิต 1.5%/วิ'],[6,'dr',.15,'ผิวกายเทพ ลดความเสียหาย 15%'],[9,'pres',.4,'กายาเหนือขอบเขต ต้านแรงกดดัน 40%']]},
 mxa:{c:'cmb',n:'เคล็ดมหาจักรพรรดิทลายสวรรค์',g0:11,st:{atk:.42,skm:.3,cr:.08},sp:[[3,'crd',.6,'คมจักรพรรดิ ความเสียหายคริติคอล +60%'],[6,'cdr',.15,'คูลดาวน์วิชา -15%'],[9,'crush',.4,'ทลายสวรรค์ ความเสียหาย +40% ต่อศัตรูที่แข็งกว่า']]}});
const mxAM=(g,lv)=>(1+.45*(mxGe(g)-1))*(1+.14*(lv-1)),mxAM10=lv=>(1+.45*9)*(1+.14*(lv-1));
{const _ag=artAgg;artAgg=function(){if(!S)return _ag.apply(this,arguments);const sv=[];for(const c of ARTCK){const a=artOf(S.p.as[c]);if(a&&a.g>10){sv.push([a,a.g]);a.g=10}}
 let o;try{o=_ag.apply(this,arguments)}finally{for(const[a,g]of sv)a.g=g}
 for(const[a,g]of sv){const T=ART[a.k],d=mxAM(g,a.lv)-mxAM10(a.lv);for(const k in T.st)o[k]=(o[k]||0)+(k==='cr'||k==='bk'?.02*(g-10):T.st[k]*d)}return o}}
{const _sh=artStH;artStH=function(a){if(!a||a.g<=10)return _sh.apply(this,arguments);const m=mxAM(a.g,a.lv);return Object.entries(ART[a.k].st).map(([k,v])=>`${STN[k]} +${Math.round((k==='cr'||k==='bk'?v*mxAM10(a.lv)+.02*(a.g-10):v*m)*100)}%`).join(' · ')}}
{const _tm=techM;techM=function(t){if(!t||t.g<=10)return _tm.apply(this,arguments);const g=t.g;t.g=mxGe(g);try{return _tm.apply(this,arguments)}finally{t.g=g}}}
// five signature skills, one per new grade, cast with the ancient gods' techniques from the preview
const MXSK=[['mx11','覺','ประทีปตื่นรู้ส่องสวรรค์','sunray',11,6,9,45,'ลำแสงตื่นรู้สาดลงจากฟ้า แผดเผาศัตรูทั้งแนว'],['mx12','魂','มังกรวิญญาณเทพคู่','dragons',12,8,10,60,'เรียกมังกรวิญญาณเทพพุ่งพันศัตรู'],['mx13','變','ดาราจักรแปรเปลี่ยน','domain',13,10,12,75,'กางอาณาเขตดาราจักร ทุกสิ่งในวงถูกบดขยี้'],['mx14','超','ฝนดาราเหนือสรรพสิ่ง','meteor',14,13,13,95,'ดาราจักรร่วงลงมาเป็นฝน'],['mx15','帝','สวรรค์แยก หมื่นกระบี่จักรพรรดิ','judge',15,18,16,120,'ฟ้าแยกออก หมื่นกระบี่แห่งมหาจักรพรรดิร่วงลงพิพากษา']];
for(const[k,g,n,key,gr,m,cd,sp,d]of MXSK)TT[k]={n,g,ty:'mxn',m,cd,sp,mxk:key,mxg:gr,g0:gr,d:d+` (วิชาขั้น${MXGN[gr-11]})`};
const mxCol=g=>({11:'255,217,160',12:'159,232,255',13:'200,160,255',14:'255,255,255',15:'255,211,106'})[g]||'255,220,150';
function mxPBoom(x,y,sz,a){if(!SC)return;const wx=((x-cw/2)/a.z+a.x)/TS,wy=((y-ch/2)/a.z+a.y)/TS,R0=1.6+1.6*Math.min(2.4,sz),now=performance.now();
 for(const e of SC.foes){if(e.dead||e.civ||e.hp<=0)continue;if(hyp(e.x-wx,e.y-wy)>R0+(e.boss?2:0))continue;const h=a.hit.get(e)||{t:0,n:0};if(now-h.t<280||h.n>=8)continue;h.t=now;h.n++;a.hit.set(e,h);hurtFoe(e,a.m*(.6+.25*Math.min(2.4,sz)),a.el)}}
function mxPCast(t,m,el,col,tg,dx,dy){const T=TT[t.t];if(!tg)tg=nearestFoe(14);const z=TZ(),tx=tg?tg.x:PL.x+dx*6,ty=tg?tg.y:PL.y+dy*6;
 const env={W:cw,H:ch,gy:sy(PL.y)+.35*z,Lo:{bx:sx(PL.x),px:sx(tx),py:sy(ty)-z*.4,port:cw<ch}};const k=z*3.1/300;Object.assign(env.Lo,{ms:k,s:k*1.6,ss:k*.5,swy:env.gy-215*k*.5,wy:env.gy-112*k*1.6-6});
 const B=Object.assign({},MXV.MON2[0],{acc:mxCol(T.mxg),n:T.n});const a={x:cam.x,y:cam.y,z:cam.z,pl:1,m,el,hit:new Map()};
 MXPC=performance.now();try{MXV.gCast(B,true,T.mxk,env,a)}catch(e){mxErr(e)}
 floatTxt(PL.x,PL.y-2.2,'✦ '+T.n,`rgb(${mxCol(T.mxg)})`);if(T.mxg>=14)banner(T.n,`วิชาขั้น${MXGN[T.mxg-11]}`,`rgb(${mxCol(T.mxg)})`,1.6,1)}
{const _cn=castNew;castNew=function(ty,t,m,el,col,tg,dx,dy){if(ty==='mxn'){mxPCast(t,m,el,col,tg,dx,dy);return}return _cn.apply(this,arguments)}}
function mxGiveArts(){const g=S.mxAG=S.mxAG>=11&&S.mxAG<15?S.mxAG+1:11;for(const[k,c]of[['mxc'+g,'cult'],['mxb'+g,'body'],['mxa'+g,'cmb']]){const a=learnArt(mkArt(g,c,k));delete a.tr;a.lv=9;S.p.as[c]=a.id}
 if(S.bm)S.bm.on=0;if(S.crx)S.crx.on=0;if(S.ws)S.ws.on=0;
 for(const[k]of MXSK)if(!S.p.techs.some(t=>t.t===k))S.p.techs.push({id:uid(),t:k,el:'ทอง',g:TT[k].mxg,lv:10});
 const ids=MXSK.slice(-S.p.on.length).map(([k])=>S.p.techs.find(t=>t.t===k).id);for(let i=0;i<ids.length;i++)S.p.on[i]=ids[i];PS=pst();buildSkbar();dirty=1;
 toast(`ได้รับเคล็ดวิชาขั้น${MXGN[g-11]} 3 สาย (ชั้น 9) + สกิลขั้นใหม่ 5 ท่า (บนปุ่มสกิล ${S.p.on.length} ท่าสูงสุด ที่เหลือสลับได้ในแท็บวิชา) · กดอีกครั้งเพื่อเลื่อนขั้นเคล็ดวิชา`,'gold')}
{const _gn=gN;gN=function(o){if(o&&o.g>10&&o.g<=15)return'ขั้น'+MXGN[o.g-11];return _gn.apply(this,arguments)}}
// old test saves: new-grade arts/techs must not carry a realm tier from the old bands
setTimeout(()=>{if(S&&S.p){for(const a of S.p.arts||[])if(a.g>10)delete a.tr;for(const t of S.p.techs||[])if(t.g>10)delete t.tr}},1500);
// ── v13 (Kao): every new grade has its own three arts (15 in all)
const MXAN=[['คัมภีร์ตื่นรู้เส้นทางสวรรค์','กายาตื่นรู้ทองคำเทพ','เคล็ดกระบี่ตื่นรู้ผ่าสวรรค์'],['คัมภีร์หลอมจิตวิญญาณเทพ','กายามังกรวิญญาณเทพ','เคล็ดฝ่ามือวิญญาณเทพสะท้านภพ'],['คัมภีร์แปรเปลี่ยนหมื่นดารา','กายาแปรธาตุอมตะ','เคล็ดดาราจักรแปรเปลี่ยนพิฆาต'],['คัมภีร์เหนือสรรพสิ่งไร้ขอบเขต','กายาเหนือสรรพสิ่งไร้ดับสูญ','เคล็ดหมื่นกระบี่เหนือสรรพสิ่ง'],['มหาคัมภีร์จักรพรรดิเส้นทางสวรรค์','กายามหาจักรพรรดิต้นกำเนิด','เคล็ดมหาจักรพรรดิทลายสวรรค์']];
const P2=x=>Math.round(x*100);
for(let i=0;i<5;i++){const g=11+i,[cn,bn,an]=MXAN[i];
 ART['mxc'+g]={c:'cult',n:cn,g0:g,st:{cult:.9+.06*i,hp:.2+.03*i,atk:.15+.02*i},sp:[[3,'cultx',.4+.1*i,`จิตตื่นรู้ บำเพ็ญ +${P2(.4+.1*i)}%`],[6,'spr',.6+.1*i,`ปราณไหลเวียนดั่งสวรรค์ ฟื้นพลังปราณ +${P2(.6+.1*i)}%`],[9,'tribres',Math.min(.7,.4+.06*i),`จิตเหนือทัณฑ์ ความเสียหายจากทัณฑ์สวรรค์ -${P2(Math.min(.7,.4+.06*i))}%`]]};
 ART['mxb'+g]={c:'body',n:bn,g0:g,st:{def:.5+.04*i,hp:.55+.05*i,atk:.12+.02*i},sp:[[3,'regen',.015+.003*i,`โลหิตต้นกำเนิด ฟื้นโลหิต ${((.015+.003*i)*100).toFixed(1)}%/วิ`],[6,'dr',.15+.03*i,`ผิวกายเทพ ลดความเสียหาย ${P2(.15+.03*i)}%`],[9,'pres',Math.min(.6,.4+.05*i),`กายาเหนือขอบเขต ต้านแรงกดดัน ${P2(Math.min(.6,.4+.05*i))}%`]]};
 ART['mxa'+g]={c:'cmb',n:an,g0:g,st:{atk:.42+.04*i,skm:.3+.04*i,cr:.08},sp:[[3,'crd',.6+.15*i,`คมจักรพรรดิ ความเสียหายคริติคอล +${P2(.6+.15*i)}%`],[6,'cdr',Math.min(.3,.15+.03*i),`คูลดาวน์วิชา -${P2(Math.min(.3,.15+.03*i))}%`],[9,'crush',.4+.1*i,`ทลายสวรรค์ ความเสียหาย +${P2(.4+.1*i)}% ต่อศัตรูที่แข็งกว่า`]]}}
setTimeout(()=>{if(S&&S.p)for(const a of S.p.arts||[])if(['mxc','mxb','mxa'].includes(a.k))a.k=a.k+Math.min(15,Math.max(11,a.g))},1500);
// ── v14 (Kao): choose which weapon kind to forge instead of a random one (S.fwk: -1 = random)
let MXFW=0;
{const _df=doForge;doForge=function(){MXFW=1;try{return _df.apply(this,arguments)}finally{MXFW=0}}}
{const _mi=mkItem;mkItem=function(g,slot){const it=_mi.apply(this,arguments);try{if(MXFW&&it&&it.s==='wpn'&&S.fwk>=0&&S.fwk<WTN.length){const k=S.fwk,o=WTN.findIndex(b=>it.n.startsWith(b));it.n=WTN[k]+(o>=0?it.n.slice(WTN[o].length):it.n);it.wt=k}}catch(e){mxErr(e)}return it}}
{const _fh=forgeH;forgeH=function(st){const h=_fh.apply(this,arguments),k=S.fwk==null?-1:S.fwk;
 const sel=`<div style="margin:6px 0 8px"><b>ชนิดอาวุธที่จะหลอม</b> <span class="sub">มีผลกับการหลอมอาวุธ ทั้งหลอมทีละชิ้นและหลอมรวด</span><div class="tsel" style="margin-top:4px"><button class="sbtn ${k<0?'hot':''}" data-a="fwk:-1">🎲 สุ่ม</button>${WTN.map((n,i)=>`<button class="sbtn ${k===i?'hot':''}" data-a="fwk:${i}" title="${WTD[i]||''}">${k===i?'✓ ':''}${n}</button>`).join('')}</div>${k>=0&&WTD[k]?`<p class="note" style="margin:3px 0 0">${WTN[k]}: ${WTD[k]}</p>`:''}</div>`;
 return h.includes('<h3>หลอมศาสตราด้วยตนเอง</h3>')?h.replace('<h3>หลอมศาสตราด้วยตนเอง</h3>','<h3>หลอมศาสตราด้วยตนเอง</h3>'+sel):sel+h}}
{const _ax=actX;actX=function(k,v){if(k!=='fwk')return _ax.apply(this,arguments);S.fwk=+v;openBld('smith');return true}}
// names like "สุดยอดทวน…" were read as กระบี่ (the kind is taken from the start of the name)
{const _w=wtOf;wtOf=function(it){if(it&&it.wt===undefined&&it.n&&it.n.startsWith('สุดยอด')){const i=WTN.findIndex(b=>it.n.slice(6).startsWith(b));return i<0?0:i}return _w.apply(this,arguments)}}
// ── v15 คัมภีร์ดาราทมิฬ (Kao): a growing cultivation scripture from ผสานเต๋า (grade บรรพกาล) up to มหาจักรพรรดิผู้เหนือเส้นทางสวรรค์ (15), takes the cultivation slot; skill "ดาราทมิฬสลายสวรรค์" in five phases after Kao's reference (charge/orbit → launch → impact sigils → disintegration beam → cataclysmic fallout)
const DS_R0=22,DS_G0=8,DS_MAX=15,DSR={8:22,9:23,10:26,11:26,12:26,13:26,14:26,15:26};
const dsGN=g=>g<=10?GRD[g].n:MXGN[g-11],dsGC=g=>g<=10?GRD[g].c:MXGC[g-11],dsNeed=g=>Math.round(600*Math.pow(3,g-DS_G0)),dsOn=()=>!!(S&&S.dst&&S.dst.on),dsGe=g=>g<=10?g:mxGe(g);
const dsM=()=>S&&S.dst?(1+.45*(dsGe(S.dst.g)-1))*2.12*1.25:0;
TT.dst1={n:'ดาราทมิฬสลายสวรรค์',g:'星',ty:'dstn',m:9,cd:14,sp:90,dst:1,d:'รวมดาราเป็นแกน ยิงดั่งดาวตก ผนึกเทพผลิบาน ลำแสงสลายทุกสิ่ง แล้วเสาแสงดาราร่วงลงทำลายพื้นพิภพ (คัมภีร์ดาราทมิฬ)'};
function dsSync(){if(!S||!S.dst)return;for(const k in DSU){if(S.dst.g<DSU[k]||S.p.techs.some(t=>t.t===k))continue;const t={id:uid(),t:k,el:'ทอง',g:S.dst.g,lv:1};S.p.techs.push(t);const j=S.p.on.indexOf(0);if(j>=0)S.p.on[j]=t.id;if(k!=='dst1')log('คัมภีร์ดาราทมิฬปลดสกิลใหม่: '+TT[k].n,'gold')}for(const t of S.p.techs)if(DSU[t.t]){t.g=S.dst.g;delete t.tr}}
function dsGive(){if(S.dst)return;S.dst={g:DS_G0,xp:0,on:1,prev:S.p.as.cult||null};S.p.as.cult=null;if(S.bm)S.bm.on=0;dsSync();PS=pst();buildSkbar();banner('คัมภีร์ดาราทมิฬ','วิชาบำเพ็ญที่เติบโตได้ · เริ่มขั้น'+dsGN(DS_G0),'#b48cff',3.4,1);log('ได้รับคัมภีร์ดาราทมิฬ ฟื้นคืนด้วยการนั่งสมาธิและสังหารศัตรู (ดูที่แท็บวิชา)','gold');dirty=1}
function dsToggle(){const D=S.dst;if(!D)return;D.on=D.on?0:1;if(D.on){if(S.bm&&S.bm.on)bmToggle();if(S.p.as.cult)D.prev=S.p.as.cult;S.p.as.cult=null}else if(!S.p.as.cult&&D.prev&&artOf(D.prev))S.p.as.cult=D.prev;PS=pst();toast(D.on?'สวมคัมภีร์ดาราทมิฬ':'ถอดคัมภีร์ดาราทมิฬ',D.on?'gold':'');dirty=1}
function dsXp(n){const D=S.dst;if(!D||!D.on||D.g>=DS_MAX)return;D.xp+=n*(typeof RMx==='function'?RMx():1);
 while(D.g<DS_MAX&&D.xp>=dsNeed(D.g)){if(S.p.r<DSR[D.g+1]){D.xp=Math.min(D.xp,dsNeed(D.g));break}D.xp-=dsNeed(D.g);D.g++;dsSync();PS=pst();banner('คัมภีร์ดาราทมิฬ',`พัฒนาสู่ขั้น${dsGN(D.g)}`,dsGC(D.g),3,1);log(`คัมภีร์ดาราทมิฬพัฒนาสู่ขั้น${dsGN(D.g)}`,'gold');if(SC)pillar(PL.x,PL.y,'#b48cff',1.4,.8)}dirty=1}
{const _ot=outerTick;outerTick=function(dt){_ot(dt);if(S&&S.dst){if(S.dst.on&&S.p.as.cult){S.dst.prev=S.p.as.cult;S.p.as.cult=null;PS=pst();dirty=1}if(S.dst.on&&S.bm&&S.bm.on)S.bm.on=0;if(dsOn()&&PL.med)dsXp(dt*3*Math.pow(1+S.p.r,2))}}}
{const _kf=killFoe;killFoe=function(e){_kf.apply(this,arguments);if(dsOn())dsXp((e.boss||e.king||e.lord?40:3)*(1+(e.L||1)*.1))}}
{const _ag=artAgg;artAgg=function(){const o=_ag.apply(this,arguments);if(dsOn()){const M=dsM(),g=S.dst.g;o.cult+=M;o.atk+=.2*M;o.hp+=.25*M;o.def+=.15*M;o.cultx+=.06*(g-DS_G0+1)}return o}}
function dsCard(eq){const D=S.dst,f=D.g>=DS_MAX?1:D.xp/dsNeed(D.g),nx=D.g+1,gate=D.g<DS_MAX&&S.p.r<DSR[nx],gc=dsGC(D.g),M=dsM();
 return`<div class="it art ${eq?'on':''}" style="--gc:${gc}"><span class="g" style="color:#b48cff">星</span><div><b style="color:${gc}">คัมภีร์ดาราทมิฬ <span class="sub">ขั้น${dsGN(D.g)}${D.g<DS_MAX?` · พัฒนาได้ถึงขั้น${dsGN(DS_MAX)}`:' · สมบูรณ์'}</span></b><small>บำเพ็ญ +${nf(Math.round(M*100))}% · โจมตี +${nf(Math.round(M*20))}% · โลหิต +${nf(Math.round(M*25))}% · ป้องกัน +${nf(Math.round(M*15))}% · บำเพ็ญเพิ่มอีก +${Math.round(6*(D.g-DS_G0+1))}% · พัฒนาด้วยการนั่งสมาธิและสังหารศัตรู</small>
 <div class="bar" style="grid-template-columns:1fr auto"><div class="t"><i style="width:${Math.round(f*100)}%;background:${gc}"></i></div><b>${D.g>=DS_MAX?'สมบูรณ์':`${nf(D.xp)}/${nf(dsNeed(D.g))}`}</b></div>${gate?`<small style="color:#ff8a78">ขั้นถัดไปต้องถึงขอบเขต${REALM[DSR[nx]].n}</small>`:''}
 ${Object.keys(DSU).map(k=>`<div class="spx ${D.g>=DSU[k]?'on':''}"><i>${TT[k].g}</i>${TT[k].n} <span class="sub">· ${D.g>=DSU[k]?'แรงขึ้นตามขั้นคัมภีร์':'ปลดที่ขั้น'+dsGN(DSU[k])}</span></div>`).join('')}</div>
 <div class="bs">${eq?'<button class="sbtn" data-a="dson">ถอด</button>':'<button class="sbtn hot" data-a="dson">ใช้</button>'}</div></div>`}
{const _ap=artsPanel;artsPanel=function(){let h=_ap.apply(this,arguments);if(!S.dst)return h;
 if(dsOn()){const empty=`<div class="it"><span class="g" style="color:${ARTC.cult.c}">${ARTC.cult.g}</span><div><b>${ARTC.cult.n} · ว่าง</b>`;const i=h.indexOf(empty);if(i>=0){const j=h.indexOf('</div></div>',i)+12;h=h.slice(0,i)+dsCard(1)+h.slice(j)}else h=dsCard(1)+h}
 else{const k=h.indexOf('<h3>เคล็ดวิชาที่มี');const card=dsCard(0);if(k>=0){const e=h.indexOf('</h3>',k)+5;h=h.slice(0,e)+card+h.slice(e)}else h+=`<h3>เคล็ดวิชาที่มี</h3>`+card}return h}}
{const _ax=actX;actX=function(k,v){if(k==='dson'){dsToggle();return true}return _ax.apply(this,arguments)}}
{const _c=cast;cast=function(slot){const t=techOf(S.p.on[slot]);if(t&&TT[t.t]&&TT[t.t].dst&&!dsOn()){toast('ต้องสวมคัมภีร์ดาราทมิฬก่อน','war');return}return _c.apply(this,arguments)}}
{const _cn=castNew;castNew=function(ty,t,m,el,col,tg,dx,dy){if(ty==='dstn'){try{(DSF[t&&t.t]||dsCast)(t,m,el,tg,dx,dy)}catch(e){mxErr(e)}return}return _cn.apply(this,arguments)}}
// ---- the skill
const DSV='180,130,255',DSL='225,210,255',DSD='90,40,200';
function dsStar(X,Y,r,a,rot){ctx.save();ctx.translate(X,Y);ctx.rotate(rot||0);ctx.fillStyle=`rgba(255,255,255,${a})`;ctx.beginPath();for(let i=0;i<8;i++){const an=i*Math.PI/4,rr=i%2?r*.18:r;ctx.lineTo(Math.cos(an)*rr,Math.sin(an)*rr)}ctx.closePath();ctx.fill();ctx.restore()}
function dsSigil(X,Y,R,t,a,sq,ns){ctx.save();ctx.translate(X,Y);ctx.scale(1,sq||1);ctx.rotate(t*.6);ctx.strokeStyle=`rgba(${DSL},${a})`;ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,0,R,0,6.283);ctx.stroke();ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(0,0,R*.78,0,6.283);ctx.stroke();
 for(let i=0;i<24;i++){const an=i/24*6.283;ctx.beginPath();ctx.moveTo(Math.cos(an)*R*.8,Math.sin(an)*R*.8);ctx.lineTo(Math.cos(an)*R*(i%3?.88:.98),Math.sin(an)*R*(i%3?.88:.98));ctx.stroke()}
 ctx.rotate(-t*1.2);ctx.strokeStyle=`rgba(255,255,255,${a})`;for(let i=0;i<4;i++){ctx.rotate(Math.PI/2);ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(R*1.35,0);ctx.stroke()}ctx.restore();if(!ns)dsStar(X,Y,R*.45,a,0)}
function dsCast(t,m,el,tg,dx,dy){if(!tg)tg=nearestFoe(14);const px=PL.x,py=PL.y,tx=tg?tg.x:PL.x+dx*8,ty=tg?tg.y:PL.y+dy*8,big=S.dst?(S.dst.g-DS_G0)/(DS_MAX-DS_G0):0,K=1+.5*big;
 const crk=[...Array(14)].map((_,i)=>{const s=[];let a=i/14*6.283+R()*.3,x=0,y=0;s.push([0,0]);for(let k=0;k<5;k++){a+=(R()-.5)*.9;x+=Math.cos(a)*(.6+R()*.8);y+=Math.sin(a)*(.6+R()*.8)*.5;s.push([x,y])}return s});
 dsTitle('dst1');dsStage(tx,ty,3.9,6*K,.7);floatTxt(PL.x,PL.y-2.4,'✦ '+TT.dst1.n,'#d8c0ff');
 if(0)fxAdd({layer:'g',T:3.9,x:px,y:py,draw(f){const T=f.t,e=T<.35?T/.35:T>3.2?Math.max(0,(3.9-T)/.7):1;ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle=`rgba(12,5,32,${.62*e})`;ctx.fillRect(0,0,ctx.canvas.width,ctx.canvas.height);const X=sx(PL.x),Y=sy(PL.y),z=TZ(),g=ctx.createRadialGradient(X,Y,0,X,Y,z*8);g.addColorStop(0,`rgba(60,30,130,${.35*e})`);g.addColorStop(1,'rgba(60,30,130,0)');ctx.fillStyle=g;ctx.fillRect(0,0,ctx.canvas.width,ctx.canvas.height);ctx.restore()}});
 const f=fxAdd({layer:'s',T:3.7,x:px,y:py,tx,ty,tg,hit:[0,0,0,0,0,0,0,0],crk,
  upd(f,dt){if(f.t<1.75&&f.tg&&!f.tg.dead){f.tx=f.tg.x;f.ty=f.tg.y}const T=f.t;
   const aoe=(x,y,r,w)=>{for(const e of SC.foes)if(!e.dead&&!(e.civ&&!e.aggro)&&hyp(e.x-x,e.y-.4-y)<r)hurtFoe(e,m*w,el)};
   if(T>=1.3&&!f.hit[0]){f.hit[0]=1;aoe(f.tx,f.ty,4*K,.9);shock(f.tx,f.ty,'#d8c0ff',5*K,.6,0,8);shake(6)}
   for(let k=0;k<5;k++)if(T>=1.8+k*.15&&!f.hit[1+k]){f.hit[1+k]=1;const ux=f.tx-PL.x,uy=f.ty-PL.y,ul=hyp(ux,uy)||1,ex=PL.x+ux/ul*16,ey=PL.y+uy/ul*16;for(const e of SC.foes)if(!e.dead&&!(e.civ&&!e.aggro)&&segD(e.x,e.y-.4,PL.x,PL.y,ex,ey)<1.7*K)hurtFoe(e,m*.28,el)}
   if(T>=2.7&&!f.hit[6]){f.hit[6]=1;aoe(f.tx,f.ty,7*K,1.8);shock(f.tx,f.ty,'#ffffff',6*K,.4,0,8);shock(f.tx,f.ty,'#b48cff',13*K,1.1,.05,14);shock(f.tx,f.ty,'#7a50ff',18*K,1.5,.15,10);sparks(f.tx,f.ty,'#d8c0ff',70,1,8);shake(20);dsFlash(.6,.7);dsFallGround(f.tx,f.ty,K,f.crk)}},
  draw(f){try{dsDraw(f,K)}catch(e){mxErr(e)}}})}
function dsDraw(f,K){const T=f.t,z=TZ(),X0=sx(PL.x),Y0=sy(PL.y),TX=sx(f.tx),TY=sy(f.ty),now=performance.now()/1000;const CX=X0,CY=Y0-z*2.2;ctx.save();ctx.globalCompositeOperation='lighter';ctx.lineCap='round';
 // 1 charge / orbit
 if(T<1.15){const q=Math.min(1,T/.9),fo=T>1?1-(T-1)/.15:1;
  ctx.save();ctx.translate(X0,Y0);ctx.scale(1,.4);ctx.rotate(now*1.2);ctx.strokeStyle=`rgba(${DSL},${.6*q*fo})`;ctx.lineWidth=2;for(const r of[2.6,2.0])ctx.beginPath(),ctx.arc(0,0,z*r,0,6.283),ctx.stroke();for(let i=0;i<16;i++){const a=i/16*6.283;ctx.beginPath();ctx.moveTo(Math.cos(a)*z*2,Math.sin(a)*z*2);ctx.lineTo(Math.cos(a)*z*2.6,Math.sin(a)*z*2.6);ctx.stroke()}ctx.restore();
  for(let k=0;k<3;k++){const pts=[];for(let i=0;i<=40;i++){const u=i/40,a=u*12.6+now*4+k*2.09,r=z*(2.8-1.6*u)*(.6+.4*q);pts.push([X0+Math.cos(a)*r,Y0-u*z*2.6+Math.sin(a)*r*.35])}
   for(const[lw,c]of[[z*.7,`rgba(${DSD},${.22*fo})`],[z*.3,`rgba(${DSV},${.35*fo})`],[1.2,`rgba(${DSL},${.8*fo})`]]){ctx.strokeStyle=c;ctx.lineWidth=lw;ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.stroke()}
   for(let i=4;i<pts.length;i+=6)glowDot(pts[i][0],pts[i][1],z*.25,'#ffffff',.8*fo)}
  for(let i=0;i<26;i++){const a=i*2.4+now,d=z*6*(1-((T*1.3+i*.04)%1));glowDot(CX+Math.cos(a)*d,CY+Math.sin(a)*d*.6,z*.18,'#d8c0ff',.8*fo)}
  glowDot(CX,CY,z*(.8+1.4*q),'#9a70ff',.8*fo);dsStar(CX,CY,z*(.9+.8*q),.95*fo,now*.5);
  ctx.save();ctx.translate(CX,CY);ctx.strokeStyle=`rgba(${DSL},${.7*fo})`;ctx.lineWidth=1.2;for(const r of[1.1,1.5]){ctx.save();ctx.rotate(now*(r>1.2?-1:1));ctx.scale(1,.35);ctx.beginPath();ctx.arc(0,0,z*r*(.5+.5*q),0,6.283);ctx.stroke();ctx.restore()}ctx.restore()}
 // 2 launch
 if(T>=1&&T<1.4){const q=ez(Math.min(1,(T-1)/.3)),x=lerp(CX,TX,q),y=lerp(CY,TY-z*.6,q),a=Math.atan2(TY-CY,TX-CX),fo=T>1.3?1-(T-1.3)/.1:1;
  const g=ctx.createLinearGradient(CX,CY,x,y);g.addColorStop(0,`rgba(${DSD},0)`);g.addColorStop(1,`rgba(${DSL},${.9*fo})`);ctx.strokeStyle=g;ctx.lineWidth=z*1.1;ctx.beginPath();ctx.moveTo(lerp(CX,x,.3),lerp(CY,y,.3));ctx.lineTo(x,y);ctx.stroke();
  ctx.strokeStyle=`rgba(${DSL},${.7*fo})`;ctx.lineWidth=1;ctx.beginPath();for(let i=0;i<=8;i++){const u=i/8*q,px=lerp(CX,TX,u)+Math.sin(i*2.3)*z*.8,py=lerp(CY,TY,u)+Math.cos(i*1.7)*z*.6;i?ctx.lineTo(px,py):ctx.moveTo(px,py);glowDot(px,py,z*.2,'#ffffff',.9*fo)}ctx.stroke();
  ctx.save();ctx.translate(x,y);ctx.rotate(a);const sg=ctx.createRadialGradient(0,0,0,0,0,z*2.2);sg.addColorStop(0,`rgba(255,255,255,${fo})`);sg.addColorStop(.3,`rgba(${DSV},${.8*fo})`);sg.addColorStop(1,`rgba(${DSD},0)`);ctx.fillStyle=sg;ctx.beginPath();ctx.ellipse(-z*.6,0,z*2.2,z*.8,0,0,6.283);ctx.fill();ctx.restore();dsStar(x,y,z*1.1,fo,a)}
 // 3 impact sigils
 if(T>=1.28&&T<2.4){const q=ez(Math.min(1,(T-1.28)/.3)),fo=T>2.1?1-(T-2.1)/.3:1,R0=z*3.3*K*q;
  dsSigil(TX,TY-z*1.2,R0,now,.9*fo);glowDot(TX,TY-z*1.2,R0*.6,'#8a60ff',.5*fo);
  for(let i=0;i<4;i++){const a=i*Math.PI/2+Math.PI/4,d=R0*1.45;const x=TX+Math.cos(a)*d,y=TY-z*1.2+Math.sin(a)*d*.8;ctx.strokeStyle=`rgba(${DSL},${.85*fo})`;ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(x,y,z*.75*q,0,6.283);ctx.stroke();glowDot(x,y,z*.9,'#a080ff',.5*fo);dsStar(x,y,z*.6*q,fo,0)}
  ctx.globalCompositeOperation='source-over';ctx.strokeStyle=`rgba(10,4,20,${.85*fo})`;ctx.lineWidth=2.4;for(const s of f.crk){ctx.beginPath();s.forEach((p,i)=>{const x=TX+p[0]*z*K*q,y=TY-z*1.2+p[1]*z*K*q;i?ctx.lineTo(x,y):ctx.moveTo(x,y)});ctx.stroke()}ctx.globalCompositeOperation='lighter';
  if(R()<.6){const s=[],a=R()*6.283;boltPath(0,0,Math.cos(a)*R0*1.8,Math.sin(a)*R0*1.2,R0*.4,4,s,1.1);drawBoltSegs(s,TX,TY-z*1.2,.9*fo,1)}}
 // 4 disintegration beam
 if(T>=1.7&&T<2.7){const on=T<1.82?(T-1.7)/.12:T>2.5?1-(T-2.5)/.2:1,a=Math.atan2(TY-z*.6-(Y0-z*.9),TX-X0),L=z*16,w=z*1.3*K*on;
  ctx.save();ctx.translate(X0,Y0-z*.9);ctx.rotate(a);
  ctx.save();ctx.scale(.35,1);ctx.strokeStyle=`rgba(${DSL},${on})`;ctx.lineWidth=2/.35;ctx.beginPath();ctx.arc(0,0,w*2.4,0,6.283);ctx.stroke();ctx.lineWidth=1/.35;ctx.beginPath();ctx.arc(0,0,w*1.9,0,6.283);ctx.stroke();ctx.restore();dsStar(0,0,w*2,on,0);
  for(const[lw,c]of[[w*4,`rgba(${DSD},${.25*on})`],[w*2.4,`rgba(${DSV},${.45*on})`]]){ctx.strokeStyle=c;ctx.lineWidth=lw;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(L,0);ctx.stroke()}
  for(let k=0;k<4;k++){ctx.beginPath();for(let i=0;i<=50;i++){const u=i/50,x=u*L,y=Math.sin(u*14-now*22+k*1.57)*w*(.35+.5*Math.min(1,u*3))*(1-u*.4);i?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.strokeStyle=`rgba(${k%2?DSL:'200,150,255'},${.75*on})`;ctx.lineWidth=w*.35;ctx.stroke();ctx.strokeStyle=`rgba(255,255,255,${.6*on})`;ctx.lineWidth=1.2;ctx.stroke()}
  ctx.strokeStyle=`rgba(255,255,255,${on})`;ctx.lineWidth=w*.35;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(L,0);ctx.stroke();
  if(!f.bl||R()<.35){f.bl=[];for(let k=0;k<5;k++){const s=[],x0=R()*L*.9,an=(R()<.5?-1:1)*(.3+R()*.9);boltPath(x0,0,x0+Math.cos(an)*L*.25,Math.sin(an)*L*.18,L*.05,4,s,1.1);f.bl.push(s)}}for(const s of f.bl)drawBoltSegs(s,0,0,on*(R()<.7?1:.4),1);
  for(let i=0;i<16;i++){const u=((now*1.5+i/16)%1);glowDot(u*L,Math.sin(i*7.1)*w*1.6,z*.2,'#ffffff',on*.8)}
  ctx.restore()}
 // 5 cataclysmic fallout
 if(T>=2.45){const q=ez(Math.min(1,(T-2.45)/.25)),fo=T>3.2?1-(T-3.2)/.5:1,top=lerp(-20,TY,Math.min(1,(T-2.45)/.25)),w=z*2.4*K*(1+.2*Math.sin(now*30));
  const g=ctx.createLinearGradient(TX-w,0,TX+w,0);g.addColorStop(0,`rgba(${DSV},0)`);g.addColorStop(.5,`rgba(255,255,255,${.95*fo})`);g.addColorStop(1,`rgba(${DSV},0)`);ctx.fillStyle=g;ctx.fillRect(TX-w,-20,w*2,top+20);
  ctx.fillStyle=`rgba(${DSV},${.25*fo})`;ctx.fillRect(TX-w*2.2,-20,w*4.4,top+20);
  if(T>=2.65){const r=ez(Math.min(1,(T-2.65)/.5));for(const[hh,rr]of[[3.2,5],[1,8.5]]){ctx.strokeStyle=`rgba(${DSL},${.85*fo})`;ctx.lineWidth=2.5;ctx.beginPath();ctx.ellipse(TX,TY-z*hh*(1+.3*r),z*rr*K*r,z*rr*K*r*.22,0,0,6.283);ctx.stroke();glowDot(TX,TY-z*hh,z*rr*K*r*.3,'#b48cff',.25*fo)}
   const gg=ctx.createRadialGradient(TX,TY,0,TX,TY,z*9*K);gg.addColorStop(0,`rgba(255,255,255,${.9*fo})`);gg.addColorStop(.3,`rgba(${DSV},${.6*fo})`);gg.addColorStop(1,`rgba(${DSD},0)`);ctx.fillStyle=gg;ctx.beginPath();ctx.ellipse(TX,TY,z*9*K,z*3.6*K,0,0,6.283);ctx.fill()}}
 ctx.restore()}
function dsFallGround(x,y,K,crk){fxAdd({layer:'g',T:6,x,y,draw(f,p){const z=TZ(),X=sx(f.x),Y=sy(f.y),a=1-p;ctx.save();ctx.globalAlpha=a;const g=ctx.createRadialGradient(X,Y,0,X,Y,z*7*K);g.addColorStop(0,'rgba(10,4,24,.95)');g.addColorStop(.6,'rgba(40,20,80,.5)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(X,Y,z*7*K,z*3.2*K,0,0,6.283);ctx.fill();
  ctx.globalCompositeOperation='lighter';ctx.lineCap='round';for(const s of crk)for(const[lw,c]of[[4,'rgba(140,90,255,.5)'],[1.5,'rgba(230,215,255,.9)']]){ctx.strokeStyle=c;ctx.lineWidth=lw;ctx.beginPath();s.forEach((q,i)=>{const xx=X+q[0]*z*K*1.6,yy=Y+q[1]*z*K*1.6;i?ctx.lineTo(xx,yy):ctx.moveTo(xx,yy)});ctx.stroke()}ctx.restore()}});
 for(let i=0;i<36;i++){const a=-Math.PI/2+(R()-.5)*3,v=(5+R()*10)*K,sz=.2+R()*.5,ro=R()*6;fxAdd({layer:'a',T:1.3+R()*.7,x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v*1.4,upd(f,dt){f.x+=f.vx*dt;f.y+=f.vy*dt;f.vy+=13*dt},draw(f,p){const z=TZ(),X=sx(f.x),Y=sy(f.y),s=z*sz;ctx.save();ctx.globalAlpha=1-p;ctx.translate(X,Y);ctx.rotate(ro+f.t*4);ctx.fillStyle='#1a1230';ctx.beginPath();ctx.moveTo(-s,-s*.3);ctx.lineTo(-s*.2,-s*.85);ctx.lineTo(s*.9,-s*.15);ctx.lineTo(s*.35,s*.7);ctx.closePath();ctx.fill();ctx.globalCompositeOperation='lighter';ctx.strokeStyle='#b48cff';ctx.lineWidth=1.3;ctx.stroke();ctx.restore()}})}}
function dsTest(){if(!S.dst){dsGive();return}const D=S.dst;if(!D.on)dsToggle();if(D.g<DS_MAX){D.g++;D.xp=0}else D.g=DS_G0;dsSync();PS=pst();buildSkbar();toast(`คัมภีร์ดาราทมิฬ ขั้น${dsGN(D.g)} (ทดสอบ)`,'gold');dirty=1}
// ---- v17: ดาราทมิฬ 7 skills + grand stage
const DSU={dst1:8,dst2:9,dst3:10,dst4:11,dst5:12,dst6:13,dst7:15};
Object.assign(TT,{
 dst2:{n:'ฝนดาวตกทมิฬ',g:'隕',ty:'dstn',m:7,cd:12,sp:80,dst:1,d:'เปิดค่ายกลดาราบนฟ้า เรียกดาวตกทมิฬนับสิบถล่มลงพื้นที่ ปิดท้ายด้วยดาวตกยักษ์ (คัมภีร์ดาราทมิฬ)'},
 dst3:{n:'วงโคจรดาวมรณะ',g:'軌',ty:'dstn',m:6,cd:13,sp:85,dst:1,d:'ดวงดาวสามวงโคจรรอบกาย บดขยี้ทุกสิ่งที่เข้าใกล้ แล้วระเบิดออกเป็นคลื่นดารา (คัมภีร์ดาราทมิฬ)'},
 dst4:{n:'หลุมดำกลืนดารา',g:'淵',ty:'dstn',m:10,cd:16,sp:100,dst:1,d:'ฉีกฟ้าเปิดหลุมดำ ดูดศัตรูเข้าหาแกนกลาง แล้วยุบตัวระเบิดเป็นดาวแตก (คัมภีร์ดาราทมิฬ)'},
 dst5:{n:'กลุ่มดาวผนึกฟ้า',g:'宿',ty:'dstn',m:9,cd:15,sp:100,dst:1,d:'ผนึกศัตรูรอบกายเป็นกลุ่มดาว ร้อยด้วยเส้นแสง แล้วเสาดาราผ่าลงทีละดวง (คัมภีร์ดาราทมิฬ)'},
 dst6:{n:'หอกดาราพันเล่ม',g:'槍',ty:'dstn',m:9,cd:14,sp:95,dst:1,d:'หอกดาราสามระลอกพุ่งเป็นพัด ตามด้วยหอกดารายักษ์ทะลวงสวรรค์ (คัมภีร์ดาราทมิฬ)'},
 dst7:{n:'ดาราจักรทมิฬกลืนสวรรค์',g:'銀',ty:'dstn',m:16,cd:30,sp:160,dst:1,d:'เรียกดาราจักรทมิฬหมุนครอบผืนพิภพ ดูดกลืนทุกสิ่ง แล้วยุบตัวเป็นซูเปอร์โนวา (คัมภีร์ดาราทมิฬ ขั้นสูงสุด)'}});
function dsK(){return 1+.5*(S.dst?(S.dst.g-DS_G0)/(DS_MAX-DS_G0):0)}
const DSSF=[...Array(220)].map(()=>[Math.random(),Math.random(),Math.random()*6.28,.5+Math.random()*1.5]);
function dsAoe(x,y,r,m,el){for(const e of SC.foes)if(!e.dead&&!(e.civ&&!e.aggro)&&hyp(e.x-x,e.y-.4-y)<r)hurtFoe(e,m,el)}
function dsLineHit(x0,y0,x1,y1,w,m,el,set){for(const e of SC.foes)if(!e.dead&&!(e.civ&&!e.aggro)&&!set.has(e)&&segD(e.x,e.y-.4,x0,y0,x1,y1)<w){hurtFoe(e,m,el);set.add(e)}}
function dsPull(x,y,r,v,dt){for(const e of SC.foes)if(!e.dead&&!(e.civ&&!e.aggro)){const d=hyp(e.x-x,e.y-y);if(d<r&&d>1){const s=Math.min(d-1,(e.boss?v*.35:v)*dt),nx=e.x+(x-e.x)/d*s,ny=e.y+(y-e.y)/d*s;if(walkable(SC,nx,ny)){e.x=nx;e.y=ny}}}}
function dsCrk(){return[...Array(14)].map((_,i)=>{const s=[[0,0]];let a=i/14*6.283+R()*.3,x=0,y=0;for(let k=0;k<5;k++){a+=(R()-.5)*.9;x+=Math.cos(a)*(.6+R()*.8);y+=Math.sin(a)*(.6+R()*.8)*.5;s.push([x,y])}return s})}
function dsFull(fn){ctx.save();ctx.setTransform(1,0,0,1,0,0);fn(ctx.canvas.width,ctx.canvas.height);ctx.restore()}
function dsFlash(T,a,c){fxAdd({layer:'s',T,x:PL.x,y:PL.y,draw(f,p){dsFull((W,H)=>{ctx.globalCompositeOperation='lighter';ctx.fillStyle=`rgba(${c||'230,215,255'},${a*(1-p)*(1-p)})`;ctx.fillRect(0,0,W,H)})}})}
function dsTitle(k){fxAdd({layer:'s',T:2.4,x:PL.x,y:PL.y,draw(f,p){const e=p<.12?p/.12:p>.7?(1-p)/.3:1;dsFull((W,H)=>{const fs=Math.round(Math.min(W*.06,H*.075)),y=H*.2,tw=W*.32*(.7+.3*Math.min(1,p*4));ctx.globalAlpha=Math.max(0,e);ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=`bold ${fs}px serif`;
 const g=ctx.createLinearGradient(W/2-tw,0,W/2+tw,0);g.addColorStop(0,'rgba(180,130,255,0)');g.addColorStop(.5,'rgba(225,210,255,.9)');g.addColorStop(1,'rgba(180,130,255,0)');ctx.fillStyle=g;ctx.fillRect(W/2-tw,y+fs*.75,tw*2,2);ctx.fillRect(W/2-tw,y-fs*.75,tw*2,1);
 ctx.shadowColor='#8a50ff';ctx.shadowBlur=fs*.6;ctx.fillStyle='#efe6ff';ctx.fillText(TT[k].n,W/2,y);ctx.shadowBlur=0;ctx.font=`${Math.round(fs*.36)}px serif`;ctx.fillStyle='#c8b0ff';ctx.fillText('— คัมภีร์ดาราทมิฬ · ขั้น'+dsGN(S.dst?S.dst.g:DS_G0)+' —',W/2,y+fs*1.15)})}})}
function dsName(k){floatTxt(PL.x,PL.y-2.4,'✦ '+TT[k].n,'#d8c0ff');dsTitle(k)}
function dsStage(x,y,T,S0,dk){fxAdd({layer:'g',T,x,y,draw(f){const t=f.t,e=t<.35?t/.35:t>T-.7?Math.max(0,(T-t)/.7):1,now=performance.now()/1000,z=TZ();
 dsFull((W,H)=>{ctx.fillStyle=`rgba(8,3,24,${(dk||.7)*e})`;ctx.fillRect(0,0,W,H);ctx.globalCompositeOperation='lighter';
  for(const[cx,cy,rr,c]of[[.3+.05*Math.sin(now*.2),.35,.55,'90,40,200'],[.72,.6+.04*Math.cos(now*.25),.5,'40,60,200'],[.5,.45,.35,'160,80,255']]){const g=ctx.createRadialGradient(cx*W,cy*H,0,cx*W,cy*H,rr*W);g.addColorStop(0,`rgba(${c},${.22*e})`);g.addColorStop(1,`rgba(${c},0)`);ctx.fillStyle=g;ctx.fillRect(0,0,W,H)}
  for(const s of DSSF){ctx.fillStyle=`rgba(230,220,255,${e*(.3+.7*Math.abs(Math.sin(now*s[3]+s[2])))})`;ctx.fillRect(s[0]*W,s[1]*H,s[3]*1.2,s[3]*1.2)}});
 ctx.save();ctx.globalCompositeOperation='lighter';const X=sx(f.x),Y=sy(f.y),q=ez(Math.min(1,t/.6));dsSigil(X,Y,z*S0*q,now*.4,.5*e,.42,1);dsSigil(X,Y,z*S0*.62*q,-now*.7,.35*e,.42,1);
 const g=ctx.createRadialGradient(X,Y,0,X,Y,z*S0*1.2);g.addColorStop(0,`rgba(140,90,255,${.35*e})`);g.addColorStop(1,'rgba(60,20,160,0)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(X,Y,z*S0*1.2,z*S0*.5,0,0,6.283);ctx.fill();ctx.restore()}})}
function dsBoom(x,y,s,big){shock(x,y,'#ffffff',2.2*s,.4,0,6);shock(x,y,'#d8c0ff',3.4*s,.6,0,6);shock(x,y,'#7a50ff',5.5*s,.9,.06,4);sparks(x,y,'#d8c0ff',big?70:14,1,big?9:5);pillar(x,y,'#b48cff',big?.9:.5,s*(big?1.2:.7),0);
 fxAdd({layer:'g',T:big?4:2.2,x,y,draw(f,p){const z=TZ(),X=sx(f.x),Y=sy(f.y),r=z*1.6*s;ctx.save();ctx.globalAlpha=1-p;const g=ctx.createRadialGradient(X,Y,0,X,Y,r);g.addColorStop(0,'rgba(20,6,40,.9)');g.addColorStop(.5,'rgba(120,70,255,.45)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(X,Y,r,r*.45,0,0,6.283);ctx.fill();ctx.restore()}})}
function dsSpear(X,Y,a,L,w,al,trail){ctx.save();ctx.translate(X,Y);ctx.rotate(a);const g=ctx.createLinearGradient(-L*(trail||2),0,0,0);g.addColorStop(0,`rgba(${DSD},0)`);g.addColorStop(.7,`rgba(${DSV},${.5*al})`);g.addColorStop(1,`rgba(255,255,255,${al})`);ctx.strokeStyle=g;ctx.lineWidth=w*1.4;ctx.beginPath();ctx.moveTo(-L*(trail||2),0);ctx.lineTo(0,0);ctx.stroke();
 ctx.fillStyle=`rgba(${DSL},${al})`;ctx.beginPath();ctx.moveTo(w*4,0);ctx.lineTo(0,-w*1.1);ctx.lineTo(-L*.35,0);ctx.lineTo(0,w*1.1);ctx.closePath();ctx.fill();ctx.fillStyle=`rgba(255,255,255,${al})`;ctx.beginPath();ctx.moveTo(w*3,0);ctx.lineTo(0,-w*.4);ctx.lineTo(-L*.25,0);ctx.lineTo(0,w*.4);ctx.closePath();ctx.fill();ctx.restore();glowDot(X,Y,w*4,'#b48cff',.8*al)}
// 2 meteor rain
function ds2(t,m,el,tg,dx,dy){tg=tg||nearestFoe(16);const K=dsK(),tx=tg?tg.x:PL.x+dx*7,ty=tg?tg.y:PL.y+dy*7;dsName('dst2');dsStage(tx,ty,3.8,7*K);
 const met=[...Array(22)].map((_,i)=>{const a=R()*6.283,d=Math.sqrt(R())*6.5*K;return{t0:.55+i*.08+R()*.05,x:tx+Math.cos(a)*d,y:ty+Math.sin(a)*d*.7,s:.7+R()*.6,h:0}});met.push({t0:2.5,x:tx,y:ty,s:2.6*K,h:0,big:1});
 fxAdd({layer:'s',T:3.8,x:tx,y:ty,met,upd(f){for(const o of f.met)if(!o.h&&f.t>=o.t0+.38){o.h=1;if(o.big){dsAoe(o.x,o.y,6.5*K,m*1.6,el);dsBoom(o.x,o.y,1.8*K,1);dsFallGround(o.x,o.y,K,dsCrk());shake(18);dsFlash(.5,.6)}else{dsAoe(o.x,o.y,2.3*o.s*K,m*.28,el);dsBoom(o.x,o.y,.7*o.s,0);shake(4)}}},
 draw(f){try{const z=TZ(),now=performance.now()/1000,T=f.t,X=sx(f.x),Y=sy(f.y),e=T>3.3?(3.8-T)/.5:Math.min(1,T/.4);ctx.save();ctx.globalCompositeOperation='lighter';ctx.lineCap='round';
  const SY=Y-z*11;glowDot(X,SY,z*7*K,'#6a40ff',.5*e);dsSigil(X,SY,z*6*K,now,.8*e,.38);dsSigil(X,SY,z*3.6*K,-now*1.5,.6*e,.38);
  for(const o of f.met){const u=(T-o.t0)/.38,ex=sx(o.x),ey=sy(o.y);if(u>-.4&&u<0){ctx.strokeStyle=`rgba(${DSL},${.5*(1+u/.4)})`;ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(ex,ey,z*1.2*o.s*K,z*.5*o.s*K,0,0,6.283);ctx.stroke()}if(u<0||u>1)continue;
   const s0x=ex-z*7,s0y=SY,hx=lerp(s0x,ex,u*u),hy=lerp(s0y,ey,u*u),w=z*.55*o.s;
   const g=ctx.createLinearGradient(s0x,s0y,hx,hy);g.addColorStop(0,`rgba(${DSD},0)`);g.addColorStop(.7,`rgba(${DSV},.6)`);g.addColorStop(1,'rgba(255,255,255,.95)');ctx.strokeStyle=g;ctx.lineWidth=w*1.8;ctx.beginPath();ctx.moveTo(lerp(s0x,hx,.15),lerp(s0y,hy,.15));ctx.lineTo(hx,hy);ctx.stroke();ctx.lineWidth=w*.5;ctx.strokeStyle='rgba(255,255,255,.85)';ctx.beginPath();ctx.moveTo(lerp(s0x,hx,.6),lerp(s0y,hy,.6));ctx.lineTo(hx,hy);ctx.stroke();
   glowDot(hx,hy,w*3,'#b48cff',.95);dsStar(hx,hy,w*1.7,1,now*3)}
  ctx.restore()}catch(e){mxErr(e)}}})}
// 3 orbit
function dsOR(t){return 2.5+4*ez(Math.min(1,t/1.2))}
function ds3(t,m,el){const K=dsK();dsName('dst3');dsStage(PL.x,PL.y,5.2,7*K,.55);
 fxAdd({layer:'s',T:5.2,x:PL.x,y:PL.y,nt:0,b:0,upd(f){f.x=PL.x;f.y=PL.y;const r=dsOR(f.t)*K;if(f.t<4.4&&f.t>=f.nt){f.nt=f.t+.22;dsAoe(PL.x,PL.y,r+1,m*.09,el)}if(f.t>=4.4&&!f.b){f.b=1;dsAoe(PL.x,PL.y,10*K,m*1.8,el);dsBoom(PL.x,PL.y,2.4*K,1);dsFlash(.6,.6);shake(16)}},
 draw(f){try{const z=TZ(),now=performance.now()/1000,T=f.t,X=sx(PL.x),Y=sy(PL.y)-z*.8,r=dsOR(T)*K*z,e=T<4.4?Math.min(1,T/.3):Math.max(0,1-(T-4.4)/.4);ctx.save();ctx.globalCompositeOperation='lighter';ctx.lineCap='round';
  const g=ctx.createLinearGradient(0,Y-z*16,0,Y);g.addColorStop(0,'rgba(180,130,255,0)');g.addColorStop(1,`rgba(180,130,255,${.4*e})`);ctx.fillStyle=g;ctx.fillRect(X-z*.9,Y-z*16,z*1.8,z*16);
  glowDot(X,Y-z*2.4,z*2,'#9a70ff',.85*e);dsStar(X,Y-z*2.4,z*1.3,e,now);
  for(let k=0;k<3;k++){const tilt=[-.5,.15,.75][k],rr=r*(1-k*.18),sq=.32+k*.08,sp=(k%2?-1:1)*(2.2+k*.6),c=Math.cos(tilt),s=Math.sin(tilt);
   ctx.save();ctx.translate(X,Y);ctx.rotate(tilt);ctx.scale(1,sq);ctx.strokeStyle=`rgba(${DSV},${.3*e})`;ctx.lineWidth=z*.5;ctx.beginPath();ctx.arc(0,0,rr,0,6.283);ctx.stroke();ctx.strokeStyle=`rgba(${DSL},${.75*e})`;ctx.lineWidth=1.4/sq;ctx.beginPath();ctx.arc(0,0,rr,0,6.283);ctx.stroke();
   ctx.strokeStyle=`rgba(${DSL},${.6*e})`;ctx.lineWidth=z*.3;for(let i=0;i<7;i++){const a=now*sp+i/7*6.283;ctx.beginPath();if(sp>0)ctx.arc(0,0,rr,a-.7,a);else ctx.arc(0,0,rr,a,a+.7);ctx.stroke()}ctx.restore();
   for(let i=0;i<7;i++){const a=now*sp+i/7*6.283,px=Math.cos(a)*rr,py=Math.sin(a)*rr*sq,qx=X+px*c-py*s,qy=Y+px*s+py*c;glowDot(qx,qy,z*1.1,'#b48cff',.9*e);dsStar(qx,qy,z*.7,e,now*4)}}
  if(R()<.3*e){const a=R()*6.283,seg=[];boltPath(0,0,Math.cos(a)*r,Math.sin(a)*r*.5,r*.25,4,seg,1);drawBoltSegs(seg,X,Y,.8*e,1)}
  if(T>=4.4){const q=ez(Math.min(1,(T-4.4)/.6));ctx.strokeStyle=`rgba(255,255,255,${1-q})`;ctx.lineWidth=z*.8*(1-q)+1;ctx.beginPath();ctx.ellipse(X,Y,z*11*K*q,z*4.5*K*q,0,0,6.283);ctx.stroke();ctx.strokeStyle=`rgba(${DSV},${1-q})`;ctx.lineWidth=z*2*(1-q)+1;ctx.beginPath();ctx.ellipse(X,Y,z*9*K*q,z*3.7*K*q,0,0,6.283);ctx.stroke()}
  ctx.restore()}catch(e){mxErr(e)}}})}
// 4 black hole
function ds4(t,m,el,tg,dx,dy){tg=tg||nearestFoe(15);const K=dsK(),tx=tg?tg.x:PL.x+dx*7,ty=tg?tg.y:PL.y+dy*7;dsName('dst4');dsStage(tx,ty,4.6,9*K,.8);
 const P=[...Array(160)].map(()=>({a:R()*6.283,d:R(),s:.5+R()*1.2}));
 fxAdd({layer:'s',T:4.6,x:tx,y:ty,P,nt:.6,b:0,upd(f,dt){const T=f.t;if(T>=.5&&T<3.4){dsPull(f.x,f.y,13*K,3.2,dt);if(T>=f.nt){f.nt=T+.25;dsAoe(f.x,f.y,6*K,m*.11,el)}}
  if(T>=3.6&&!f.b){f.b=1;dsAoe(f.x,f.y,10*K,m*2.4,el);dsBoom(f.x,f.y,2.8*K,1);dsFallGround(f.x,f.y,K*1.3,dsCrk());dsFlash(.8,.85);shake(26)}},
 draw(f){try{const z=TZ(),now=performance.now()/1000,T=f.t,X=sx(f.x),Y=sy(f.y)-z*1.5;ctx.save();ctx.globalCompositeOperation='lighter';ctx.lineCap='round';
  if(T<.7){const q=T/.7;ctx.fillStyle=`rgba(${DSL},${.9})`;ctx.beginPath();ctx.ellipse(X,Y,z*.5*K*q*(1-q)*4+1,z*4*K*q,0,0,6.283);ctx.fill();glowDot(X,Y,z*4*K*q,'#9a70ff',.9);for(let i=0;i<3;i++){const s=[];boltPath(0,-z*4*K*q,(R()-.5)*z*6,z*4*K*q,z*2,4,s,1);drawBoltSegs(s,X,Y,.8,1)}}
  if(T>=.5&&T<3.8){const s=T<1?ez((T-.5)/.5):T>3.35?Math.max(0,1-(T-3.35)/.25):1;dsGarg(X,Y,z*2.6*K*s,s,now,f)}
  if(T>=3.55){const q=ez(Math.min(1,(T-3.55)/.9)),R1=z*11*K*q,g=ctx.createRadialGradient(X,Y,0,X,Y,R1);g.addColorStop(0,`rgba(255,255,255,${.9*(1-q)})`);g.addColorStop(.4,`rgba(${DSV},${.6*(1-q)})`);g.addColorStop(1,`rgba(${DSD},0)`);ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(X,Y,R1,R1*.6,0,0,6.283);ctx.fill()}
  ctx.restore()}catch(e){mxErr(e)}}})}
// 5 constellation seal
const DSCON=[[-9,1],[-6.5,-1.5],[-4,-.5],[-2,-3],[0,-1.8],[2,-3.6],[4,-1],[6.5,-2.2],[9,.2],[6,1.5],[3,.8],[0,2.2],[-3,1.2],[-6,2]];
function ds5(t,m,el){const K=dsK();dsName('dst5');const fs=SC.foes.filter(e=>!e.dead&&!(e.civ&&!e.aggro)&&hyp(e.x-PL.x,e.y-PL.y)<16*K).sort((a,b)=>hyp(a.x-PL.x,a.y-PL.y)-hyp(b.x-PL.x,b.y-PL.y)).slice(0,12);
 const pts=fs.map(e=>({e,x:e.x,y:e.y,h:0}));while(pts.length<7){const a=R()*6.283,d=4+R()*8;pts.push({x:PL.x+Math.cos(a)*d,y:PL.y+Math.sin(a)*d*.7,h:0})}
 pts.sort((a,b)=>Math.atan2(a.y-PL.y,a.x-PL.x)-Math.atan2(b.y-PL.y,b.x-PL.x));pts.forEach((p,i)=>p.t0=1.55+i*.11);const tEnd=1.55+pts.length*.11+.3;
 dsStage(PL.x,PL.y,tEnd+1.4,10*K,.75);
 fxAdd({layer:'s',T:tEnd+1.4,x:PL.x,y:PL.y,pts,b:0,upd(f){for(const p of f.pts){if(p.e&&!p.e.dead&&f.t<p.t0){p.x=p.e.x;p.y=p.e.y}if(!p.h&&f.t>=p.t0){p.h=1;dsAoe(p.x,p.y,2.8*K,m*1.3,el);dsBoom(p.x,p.y,1.1*K,0);shake(7)}}if(f.t>=tEnd&&!f.b){f.b=1;dsAoe(f.x,f.y,15*K,m*.8,el);dsBoom(f.x,f.y,2.5*K,1);dsFlash(.6,.6);shake(14)}},
 draw(f){try{const z=TZ(),now=performance.now()/1000,T=f.t,X=sx(f.x),Y=sy(f.y),n=f.pts.length,e=T>tEnd+.6?Math.max(0,(tEnd+1.4-T)/.8):1;ctx.save();ctx.globalCompositeOperation='lighter';ctx.lineCap='round';
  const cq=Math.min(1,T/1.2),CY=Y-z*9;ctx.strokeStyle=`rgba(${DSL},${.7*e})`;ctx.lineWidth=2;ctx.beginPath();DSCON.forEach((c,i)=>{if(i/DSCON.length>cq)return;const x=X+c[0]*z*1.4*K,y=CY+c[1]*z*1.4*K;i?ctx.lineTo(x,y):ctx.moveTo(x,y)});ctx.stroke();
  DSCON.forEach((c,i)=>{if(i/DSCON.length>cq)return;const x=X+c[0]*z*1.4*K,y=CY+c[1]*z*1.4*K;glowDot(x,y,z*1.3,'#b48cff',.9*e);dsStar(x,y,z*(i%3?.6:1.1),e,now)});
  const L=Math.min(1,Math.max(0,(T-.3)/1.1))*n;ctx.lineWidth=z*.25;for(let i=0;i<n;i++){if(i>=L)break;const a=f.pts[i],b=f.pts[(i+1)%n],u=Math.min(1,L-i),ax=sx(a.x),ay=sy(a.y)-z*.6,bx=lerp(ax,sx(b.x),u),by=lerp(ay,sy(b.y)-z*.6,u);ctx.strokeStyle=`rgba(${DSV},${.5*e})`;ctx.lineWidth=z*.5;ctx.beginPath();ctx.moveTo(ax,ay);ctx.lineTo(bx,by);ctx.stroke();ctx.strokeStyle=`rgba(255,255,255,${.85*e})`;ctx.lineWidth=1.5;ctx.stroke();const k=(now*1.5+i*.3)%1;glowDot(lerp(ax,bx,k),lerp(ay,by,k),z*.5,'#ffffff',e)}
  for(const p of f.pts){const PX=sx(p.x),PY=sy(p.y)-z*.6;if(T>.4&&!p.h){dsSigil(PX,PY+z*.6,z*1.4*K,now,.85,.45);dsStar(PX,PY-z*1.5,z*.9,1,now*2)}
   const v=T-p.t0;if(v>-.3&&v<.55){const w=z*(v<0?.2:1.6*(1-v/.55))*K,a=v<0?.6:1;const g=ctx.createLinearGradient(PX-w,0,PX+w,0);g.addColorStop(0,`rgba(${DSV},0)`);g.addColorStop(.5,`rgba(255,255,255,${a})`);g.addColorStop(1,`rgba(${DSV},0)`);ctx.fillStyle=g;ctx.fillRect(PX-w,CY-z*3,w*2,PY-CY+z*3+z*.6)}}
  ctx.restore()}catch(e){mxErr(e)}}})}
// 6 star spears
function ds6(t,m,el,tg,dx,dy){tg=tg||nearestFoe(18);const K=dsK(),ang=tg?Math.atan2(tg.y-PL.y,tg.x-PL.x):Math.atan2(dy||0,dx||1);dsName('dst6');dsStage(PL.x,PL.y,3.6,7*K,.65);
 const sp=[];for(let w=0;w<3;w++)for(let i=0;i<9;i++)sp.push({t0:.35+w*.32+i*.02,o:(i-4)/4*.6*(w%2?.75:1),L:18*K,set:new Set()});
 fxAdd({layer:'s',T:3.6,x:PL.x,y:PL.y,sp,ang,tg,bset:new Set(),upd(f){if(f.tg&&!f.tg.dead&&f.t<2.2)f.ang=Math.atan2(f.tg.y-f.y,f.tg.x-f.x);
   for(const s of f.sp){const u=(f.t-s.t0)/.45;if(u<=0||u>1.3)continue;if(s.a==null)s.a=f.ang+s.o;const d=Math.min(1,u)*s.L;dsLineHit(f.x,f.y,f.x+Math.cos(s.a)*d,f.y+Math.sin(s.a)*d,1.1,m*.2,el,s.set)}
   const u=(f.t-2.25)/.35;if(u>0&&u<1.5){if(f.ba==null)f.ba=f.ang;const d=Math.min(1,u)*26*K;dsLineHit(f.x,f.y,f.x+Math.cos(f.ba)*d,f.y+Math.sin(f.ba)*d,2.6*K,m*2,el,f.bset);if(u>=1&&!f.bd){f.bd=1;dsBoom(f.x+Math.cos(f.ba)*26*K,f.y+Math.sin(f.ba)*26*K,1.8*K,1);shake(16);dsFlash(.4,.5)}}},
 draw(f){try{const z=TZ(),now=performance.now()/1000,T=f.t,X=sx(f.x),Y=sy(f.y)-z*.9;ctx.save();ctx.globalCompositeOperation='lighter';ctx.lineCap='round';
  for(const s of f.sp){const a=s.a!=null?s.a:f.ang+s.o,u=(T-s.t0)/.45;if(u<-.35)continue;if(u<0){const q=1+u/.35,px=X-Math.cos(a)*z*2.2,py=Y-Math.sin(a)*z*2.2-z*1.2;dsSigil(px,py,z*.9*q,now*3,.8*q,.8);dsSpear(px,py,a,z*1.6,z*.25,q,.4);continue}if(u>1.3)continue;
   const d=Math.min(1,u)*s.L*z,al=u>1?(1.3-u)/.3:1,hx=X+Math.cos(a)*d,hy=Y+Math.sin(a)*d;dsSpear(hx,hy,a,z*2.2,z*.3,al,Math.min(3,1+u*3))}
  if(T>1.3&&T<2.3){const q=ez(Math.min(1,(T-1.3)/.7)),px=X,py=Y-z*3,a=f.ang;glowDot(px,py,z*5*K*q,'#7a50ff',.6);dsSigil(px,py,z*4*K*q,now*2,.85,.5);for(let i=0;i<10;i++){const b=now*3+i*.628,dd=z*6*(1-q*.9);glowDot(px+Math.cos(b)*dd,py+Math.sin(b)*dd*.5,z*.4,'#ffffff',.8)}dsSpear(px,py,a,z*7*K*q,z*.9*K*q,1,.3)}
  const u=(T-2.25)/.35;if(u>0&&f.ba!=null){const d=Math.min(1,u)*26*K*z,al=u>1?Math.max(0,1-(u-1)/2.5):1,hx=X+Math.cos(f.ba)*d,hy=Y+Math.sin(f.ba)*d;
   ctx.strokeStyle=`rgba(${DSV},${.45*al})`;ctx.lineWidth=z*3.2*K*al;ctx.beginPath();ctx.moveTo(X,Y);ctx.lineTo(hx,hy);ctx.stroke();ctx.strokeStyle=`rgba(255,255,255,${.9*al})`;ctx.lineWidth=z*.7*K*al;ctx.stroke();
   for(let i=0;i<3;i++){ctx.beginPath();for(let j=0;j<=30;j++){const v=j/30,x=lerp(X,hx,v),y=lerp(Y,hy,v),o=Math.sin(v*18-now*25+i*2.1)*z*1.3*K*al;i?0:0;const nx=-Math.sin(f.ba),ny=Math.cos(f.ba);j?ctx.lineTo(x+nx*o,y+ny*o):ctx.moveTo(x+nx*o,y+ny*o)}ctx.strokeStyle=`rgba(${DSL},${.6*al})`;ctx.lineWidth=2;ctx.stroke()}
   if(u<=1.2)dsSpear(hx,hy,f.ba,z*7*K,z*.9*K,1,1)}
  ctx.restore()}catch(e){mxErr(e)}}})}
// 7 galaxy
function ds7(t,m,el,tg,dx,dy){tg=tg||nearestFoe(18);const K=dsK(),tx=tg?tg.x:PL.x+dx*8,ty=tg?tg.y:PL.y+dy*8;dsName('dst7');dsStage(tx,ty,6.2,17*K,.88);
 const P=[...Array(600)].map((_,i)=>({arm:i%4,u:Math.pow(R(),.75),j:(R()-.5)*.55,c:R()}));
 fxAdd({layer:'s',T:6.2,x:tx,y:ty,P,nt:.8,b:0,upd(f,dt){const T=f.t;if(T>.6&&T<4.5){dsPull(f.x,f.y,15*K,1.5,dt);if(T>=f.nt){f.nt=T+.3;dsAoe(f.x,f.y,13*K,m*.16,el)}}
  if(T>=4.8&&!f.b){f.b=1;dsAoe(f.x,f.y,17*K,m*3.2,el);dsBoom(f.x,f.y,3.8*K,1);dsBoom(f.x,f.y,2*K,1);dsFallGround(f.x,f.y,K*1.8,dsCrk());dsFlash(1.2,1);shake(34)}},
 draw(f){try{const z=TZ(),now=performance.now()/1000,T=f.t,X=sx(f.x),Y=sy(f.y)-z*1.2;ctx.save();ctx.globalCompositeOperation='lighter';ctx.lineCap='round';
  if(T<4.8){const s=T<1.1?ez(T/1.1):T>4.3?Math.max(.03,1-(T-4.3)/.5):1,Rg=z*14*K*s,rot=now*.7+(T>4.2?(T-4.2)*(T-4.2)*25:0);
   const g=ctx.createRadialGradient(X,Y,0,X,Y,Rg*1.2);g.addColorStop(0,'rgba(255,240,255,.95)');g.addColorStop(.08,'rgba(220,170,255,.8)');g.addColorStop(.3,'rgba(120,60,230,.35)');g.addColorStop(1,'rgba(40,10,120,0)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(X,Y,Rg*1.2,Rg*.55,0,0,6.283);ctx.fill();
   ctx.save();ctx.translate(X,Y);ctx.scale(1,.45);ctx.rotate(rot);
   for(let k=0;k<4;k++){ctx.beginPath();for(let i=0;i<=50;i++){const u=i/50,a=k*1.5708+u*4.2,r=u*Rg;i?ctx.lineTo(Math.cos(a)*r,Math.sin(a)*r):ctx.moveTo(0,0)}ctx.strokeStyle=`rgba(${k%2?'150,90,255':'200,120,255'},.22)`;ctx.lineWidth=Rg*.22;ctx.stroke();ctx.strokeStyle='rgba(230,210,255,.35)';ctx.lineWidth=Rg*.05;ctx.stroke()}
   for(const p of f.P){const a=p.arm*1.5708+p.u*4.2+p.j,r=p.u*Rg;ctx.fillStyle=p.c<.55?'rgba(235,225,255,.9)':p.c<.8?'rgba(180,130,255,.9)':'rgba(255,150,230,.9)';const sz=p.c>.97?4:2;ctx.fillRect(Math.cos(a)*r,Math.sin(a)*r,sz,sz/.45)}
   ctx.restore();
   dsSigil(X,Y,Rg*1.08,now*.3,.6,.45,1);dsSigil(X,Y-z*10*K*s,z*4*K*s,-now,.7,.4);
   ctx.fillStyle=`rgba(255,255,255,.9)`;glowDot(X,Y,z*2.6*K*s+4,'#c8a0ff',1);dsStar(X,Y,z*1.6*K*s+3,1,now);
   if(R()<.6){const a=R()*6.283,sg=[];boltPath(0,0,Math.cos(a)*Rg,Math.sin(a)*Rg*.45,Rg*.2,5,sg,1.2);drawBoltSegs(sg,X,Y,.9,1)}
   for(let i=0;i<5;i++){const v=((now*.6+i/5)%1),a=i*1.256+now,r=Rg*(1.6-v*1.5);glowDot(X+Math.cos(a)*r,Y+Math.sin(a)*r*.45,z*.6,'#ffffff',.8*v)}}
  if(T>=4.8){const q=ez(Math.min(1,(T-4.8)/1.3)),R1=z*20*K*q;const g=ctx.createRadialGradient(X,Y,0,X,Y,R1);g.addColorStop(0,`rgba(255,255,255,${1-q})`);g.addColorStop(.35,`rgba(200,150,255,${.8*(1-q)})`);g.addColorStop(1,`rgba(${DSD},0)`);ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(X,Y,R1,R1*.6,0,0,6.283);ctx.fill();
   for(const[k,c]of[[1,'255,255,255'],[.75,DSV],[.5,DSL]]){ctx.strokeStyle=`rgba(${c},${1-q})`;ctx.lineWidth=z*.8*(1-q)+1;ctx.beginPath();ctx.ellipse(X,Y,R1*k,R1*k*.42,0,0,6.283);ctx.stroke()}
   const w=z*4*K*(1-q);const gg=ctx.createLinearGradient(X-w,0,X+w,0);gg.addColorStop(0,`rgba(${DSV},0)`);gg.addColorStop(.5,`rgba(255,255,255,${1-q})`);gg.addColorStop(1,`rgba(${DSV},0)`);ctx.fillStyle=gg;ctx.fillRect(X-w,-20,w*2,Y+20)}
  ctx.restore()}catch(e){mxErr(e)}}})}
const DSF={dst2:ds2,dst3:ds3,dst4:ds4,dst5:ds5,dst6:ds6,dst7:ds7};
{const _cg=castGlory;castGlory=function(t){if(t&&TT[t.t]&&TT[t.t].dst)return;return _cg.apply(this,arguments)}}

// Gargantua-style black hole
function dsGarg(X,Y,Rh,s,now,f){if(Rh<1)return;
 if(!f.gs)f.gs=[...Array(150)].map(()=>({r:1.55+Math.pow(R(),.8)*3.3,a:R()*6.283,l:.25+R()*.7,w:.4+R()*1.2,b:.5+R()*.5}));
 const DOP=a=>.35+.65*(.5+.5*Math.cos(a+Math.PI));const col=(r,al)=>{const u=Math.min(1,(r-1.5)/3.3);return`rgba(255,${Math.round(250-u*120)},${Math.round(225-u*170)},${al})`};
 ctx.save();ctx.globalCompositeOperation='lighter';
 // outer glow
 let g=ctx.createRadialGradient(X,Y,Rh,X,Y,Rh*6);g.addColorStop(0,`rgba(255,190,120,${.35*s})`);g.addColorStop(.35,`rgba(200,110,70,${.14*s})`);g.addColorStop(1,'rgba(120,60,160,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(X,Y,Rh*6,0,6.283);ctx.fill();
 // lensed far side of the disk: bright arch over the top, thin arch under the bottom
 ctx.save();ctx.translate(X,Y);
 for(const[ry,lw,al,a0,a1]of[[1.36,.38,.6,Math.PI,2*Math.PI],[1.2,.13,.5,0,Math.PI]]){g=ctx.createLinearGradient(-Rh*1.6,0,Rh*1.6,0);g.addColorStop(0,col(1.6,al*s));g.addColorStop(.5,col(2.4,al*.75*s));g.addColorStop(1,col(3.5,al*.35*s));
  for(const[k,m]of[[2.2,.25],[1,.6],[.35,1]]){ctx.strokeStyle=g;ctx.globalAlpha=m;ctx.lineWidth=Rh*lw*k;ctx.beginPath();ctx.ellipse(0,0,Rh*1.42,Rh*ry,0,a0,a1);ctx.stroke()}}
 ctx.globalAlpha=1;ctx.lineWidth=1.2;for(let i=0;i<26;i++){const a=Math.PI+((now*.35+i/26)%1)*Math.PI,rr=1.3+((i*.37)%1)*.3;ctx.strokeStyle=`rgba(255,240,220,${.5*s*DOP(a)})`;ctx.beginPath();ctx.ellipse(0,0,Rh*1.5*rr/1.4,Rh*1.42*rr/1.4,0,a,a+.25);ctx.stroke()}
 ctx.restore();
 // disk (flattened); back half first
 const SQ=.085,disk=front=>{const B=front?2:1;ctx.save();ctx.translate(X,Y);ctx.rotate(-.06);ctx.scale(1,SQ);ctx.beginPath();front?ctx.rect(-Rh*6,0,Rh*12,Rh*30):ctx.rect(-Rh*6,-Rh*30,Rh*12,Rh*30);ctx.clip();
  g=ctx.createRadialGradient(0,0,Rh*1.45,0,0,Rh*5);g.addColorStop(0,col(1.5,.95*s));g.addColorStop(.25,col(2.3,Math.min(1,.7*s*B)));g.addColorStop(.6,col(3.6,.3*s));g.addColorStop(1,col(4.8,0));ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,Rh*5,0,6.283);ctx.arc(0,0,Rh*1.45,0,6.283,true);ctx.fill();
  for(const p of f.gs){const a=p.a+now*2.4/Math.pow(p.r,1.5);ctx.strokeStyle=col(p.r,Math.min(1,p.b*s*DOP(a)*B));ctx.lineWidth=p.w/SQ*.9;ctx.beginPath();ctx.arc(0,0,Rh*p.r,a,a+p.l);ctx.stroke()}
  ctx.strokeStyle=`rgba(255,250,235,${.9*s})`;ctx.lineWidth=2/SQ;ctx.beginPath();ctx.arc(0,0,Rh*1.5,0,6.283);ctx.stroke();if(front){ctx.strokeStyle=`rgba(255,245,225,${.55*s})`;ctx.lineWidth=Rh*.9;ctx.beginPath();ctx.arc(0,0,Rh*2,0,6.283);ctx.stroke()}ctx.restore()};
 disk(0);
 // shadow + photon ring
 ctx.globalCompositeOperation='source-over';ctx.fillStyle='#000';ctx.beginPath();ctx.arc(X,Y,Rh*1.02,0,6.283);ctx.fill();
 g=ctx.createRadialGradient(X,Y,Rh*.6,X,Y,Rh*1.04);g.addColorStop(0,'rgba(0,0,0,1)');g.addColorStop(1,'rgba(0,0,0,1)');ctx.globalCompositeOperation='lighter';
 for(const[lw,al]of[[Rh*.14,.35],[Rh*.05,.8],[1.4,1]]){ctx.strokeStyle=`rgba(255,235,205,${al*s})`;ctx.lineWidth=lw;ctx.beginPath();ctx.arc(X,Y,Rh*1.04,0,6.283);ctx.stroke()}
 // front half crosses in front of the shadow
 disk(1);
 // tiny bright Doppler hotspot on the approaching side
 glowDot(X-Rh*1.55,Y+Rh*.02,Rh*.9,'#ffe6c0',.55*s);
 ctx.restore()}
// ---- v19: where คัมภีร์ดาราทมิฬ is found: a stone altar on one random star of a top-tier (โกลาหล) galaxy, guarded by a dark god
function dsaSpot(){if(!S.GX)return null;const A=S.GX.dsa;if(A&&galFind(A.star))return A;const top=Math.max(...S.GX.gals.map(g=>g.t||0)),gs=S.GX.gals.filter(g=>(g.t||0)===top&&g.stars&&g.stars.length&&!g.our);if(!gs.length)return null;
 const g=gs[Math.floor(Math.random()*gs.length)],ss=g.stars.filter(s=>s.kind==='norm'),s=(ss.length?ss:g.stars)[Math.floor(Math.random()*(ss.length||g.stars.length))];return S.GX.dsa={gal:g.id,star:s.id,done:0}}
function dsaHere(){const A=S.GX&&dsaSpot(),cs=curStar();return A&&cs&&!cs.inner&&cs.id===A.star&&SC&&SC.kind==='world'}
function dsaPlace(sc){const D=S.W[sc.w];if(D.dsap)return D.dsap;const cs=(D.cities||[]).slice(),c=cs.length?cs[Math.floor(Math.random()*cs.length)]:(D.spawn||{x:sc.W/2,y:sc.H/2});let p=null;
 for(let k=0;k<40&&!p;k++){const a=Math.random()*6.283,d=22+Math.random()*16,x=c.x+Math.cos(a)*d,y=c.y+Math.sin(a)*d*.7;if(x>10&&y>10&&x<sc.W-10&&y<sc.H-10&&walkable(sc,x|0,y|0))p={x,y}}
 p=nearWalk(sc,(p||c).x,(p||c).y);return D.dsap={x:p.x,y:p.y}}
const DSB_N='เทพมารดาราทมิฬ';
function drawDsAlt(o,t){const z=TZ(),X=sx(o.x),Y=sy(o.y),A=S.GX.dsa,lit=A.done?.25:1;ctx.save();
 ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(X,Y+z*.3,z*3,z*1.1,0,0,6.283);ctx.fill();
 ctx.globalCompositeOperation='lighter';dsSigil(X,Y,z*3.4,t*.3,.45*lit,.38,1);glowDot(X,Y-z*1.6,z*3,'#6a3cff',.35*lit);ctx.globalCompositeOperation='source-over';
 for(const[w,h,y,c]of[[5.2,.7,0,'#2a2238'],[4.2,.6,-.7,'#352b46'],[3,1.6,-1.3,'#3e3352']]){ctx.fillStyle=c;ctx.fillRect(X-z*w/2,Y-z*(y+h)+z*y*0+z*0-z*0,z*w,z*h);ctx.fillRect(X-z*w/2,Y+z*y-z*h,z*w,z*h)}
 ctx.fillStyle='#1a1426';ctx.fillRect(X-z*1.5,Y-z*2.9,z*3,z*.25);ctx.globalCompositeOperation='lighter';ctx.fillStyle=`rgba(200,150,255,${.8*lit})`;ctx.font=`bold ${Math.round(z*1.1)}px serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('星',X,Y-z*2.05);
 if(!A.done){const b=Math.sin(t*2)*z*.15;glowDot(X,Y-z*3.6+b,z*1.4,'#b48cff',.9);dsStar(X,Y-z*3.6+b,z*.8,1,t)}ctx.restore()}
function openDsAlt(){const A=S.GX.dsa,boss=SC.foes.find(e=>!e.dead&&e.T&&e.T.dsb);
 modal(headH('星','แท่นหินดาราทมิฬ','แท่นบูชาโบราณกลางดาราจักรโกลาหล','#b48cff')+(A.done?`<p>แท่นหินเงียบสงัด รอยสลักดาวบนผิวหินดับแสงลงแล้ว</p>`:
  `<p>บนแท่นหินมีคัมภีร์เล่มหนึ่งเปล่งแสงสีม่วงดำ รอบแท่นมีรอยสลักกลุ่มดาวนับพัน เมื่อเข้าใกล้ ท้องฟ้าก็มืดลงราวกับมีบางสิ่งลืมตาขึ้น</p><p class="note">ผู้พิทักษ์: ${DSB_N} · ${rName(...rsOf(dsbL()))}</p>`+(boss?'<p class="note">ผู้พิทักษ์ตื่นแล้ว ปราบให้ได้ก่อนจึงจะหยิบคัมภีร์ได้</p>':'<div class="bs"><button class="sbtn hot" data-a="dsawake">หยิบคัมภีร์</button></div>')));}
function dsbL(){return clamp(Lof(26,6),1,wcap(SC.w))}
function dsbWake(){closeModal();const p=S.W[SC.w].dsap,B=nearWalk(SC,p.x,p.y-6);const e=mkFoe(dsbL(),SC.w,B.x,B.y,{boss:1,T:{n:DSB_N,sp:'man',hum:1,pal:['#0a0614','#b48cff'],hp:3.2,at:1.8,df:1.6,dsb:1},name:DSB_N});e.dark=2;e.mxtg=13;e.aggro=true;e.dsbT=performance.now()/1000;e.dsbS=3;SC.foes.push(e);
 banner(DSB_N,'ผู้พิทักษ์แท่นหินดาราทมิฬตื่นขึ้น','#ff5ad8',3,1);shake(14);dsFlash(.6,.7,'255,90,216');dsStage(B.x,B.y,3,8,.75);sparks(B.x,B.y-3,'#ff5ad8',80,1,8)}
{const _ax=actX;actX=function(k,v){if(k==='dsawake'){dsbWake();return true}return _ax.apply(this,arguments)}}
{const _r=refreshWorldObjsOf;refreshWorldObjsOf=function(sc){const r=_r(sc);try{const cs=sc&&(sc.star||(isSW(sc.w)?swStar(sc.w):null)),A=S.GX&&dsaSpot();if(sc&&sc.kind==='world'&&A&&cs&&!cs.inner&&cs.id===A.star&&S.W[sc.w]){const p=dsaPlace(sc);sc.objs=sc.objs.filter(o=>o.k!=='dsalt');sc.objs.push({k:'dsalt',x:p.x,y:p.y,r:3,mc:'#b48cff',lab:'แท่นหินดาราทมิฬ',use:openDsAlt,draw:drawDsAlt})}}catch(e){mxErr(e)}return r}}
{const _kf=killFoe;killFoe=function(e){const b=e&&e.T&&e.T.dsb;_kf.apply(this,arguments);if(b&&S.GX&&S.GX.dsa&&!S.GX.dsa.done){S.GX.dsa.done=1;dsFlash(1,.9);dsDrop(e.x,e.y)}}}
// boss skill: violet star-flames fall on the player
{const _ai=foeAI;foeAI=function(e,dt){const r=_ai.apply(this,arguments);try{if(e.T&&e.T.dsb&&!e.dead&&e.aggro){e.dsbS-=dt;if(e.dsbS<=0&&hyp(PL.x-e.x,PL.y-e.y)<20){e.dsbS=4.5+Math.random()*2;dsbCast(e)}}}catch(err){mxErr(err)}return r}}
function dsbCast(e){const n=3+Math.floor(Math.random()*3);for(let i=0;i<n;i++){const x=PL.x+(i?(Math.random()-.5)*7:0),y=PL.y+(i?(Math.random()-.5)*5:0),d=.15*i;
 fxAdd({layer:'g',T:1.1+d,x,y,draw(f){const z=TZ(),p=Math.max(0,f.t-d)/1.1,X=sx(f.x),Y=sy(f.y);ctx.save();ctx.globalCompositeOperation='lighter';ctx.strokeStyle=`rgba(255,90,216,${.4+.5*p})`;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(X,Y,z*2.6,z*1.1,0,0,6.283);ctx.stroke();ctx.fillStyle=`rgba(255,60,200,${.18*p})`;ctx.beginPath();ctx.ellipse(X,Y,z*2.6*p,z*1.1*p,0,0,6.283);ctx.fill();ctx.restore()}});
 setTimeout(()=>{if(!SC||e.dead)return;dsBoom(x,y,1,0);pillar(x,y,'#ff5ad8',.5,1.2,0);if(hyp(PL.x-x,PL.y-y)<2.6)hurtMe(e,1.6)},(1.1+d)*1000)}
 floatTxt(e.x,e.y-9,'ดาราเพลิงทมิฬ!','#ff7ae0')}
// boss look (from Kao's reference): dark giant, flame crown, arc of curved blades behind, flame in each hand, cracked violet chest
{const _df=drawFoe;drawFoe=function(e,t){if(!e.T||!e.T.dsb)return _df(e,t);const tf=ctx.getTransform();try{dsbDraw(e,t)}catch(err){mxErr(err)}finally{ctx.setTransform(tf);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';ctx.shadowBlur=0}}}
function dsbFlame(x,y,s,t,seed){ctx.save();ctx.globalCompositeOperation='lighter';glowDot(x,y,s*2.2,'#c030ff',.55);
 for(let i=0;i<7;i++){const ph=t*5+i*1.7+seed,h=s*(1.6+.6*Math.sin(ph)),w=s*(.45+.15*Math.sin(ph*1.3)),dx=(i-3)*s*.2+Math.sin(ph*.7)*s*.2;const g=ctx.createLinearGradient(0,y+s*.4,0,y-h);g.addColorStop(0,'rgba(120,60,255,.7)');g.addColorStop(.4,'rgba(255,60,220,.8)');g.addColorStop(1,'rgba(255,120,240,0)');ctx.fillStyle=g;
  ctx.beginPath();ctx.moveTo(x+dx-w,y+s*.4);ctx.quadraticCurveTo(x+dx-w*1.2,y-h*.4,x+dx+Math.sin(ph)*s*.3,y-h);ctx.quadraticCurveTo(x+dx+w*1.2,y-h*.4,x+dx+w,y+s*.4);ctx.closePath();ctx.fill()}
 glowDot(x,y,s*.9,'#ffd0ff',.9);ctx.restore()}
function dsbDraw(e,t){const z=TZ(),X=sx(e.x),Y=sy(e.y),H=z*11,u=H/100,face=PL.x>e.x?1:-1,bob=Math.sin(t*1.3)*u*1.2;
 if(X<-H||X>cw+H||Y<-z*2||Y>ch+H*1.2)return;
 ctx.save();ctx.fillStyle='rgba(0,0,0,.45)';ctx.beginPath();ctx.ellipse(X,Y,u*30,u*8,0,0,6.283);ctx.fill();
 ctx.globalCompositeOperation='lighter';let g=ctx.createRadialGradient(X,Y-u*55,0,X,Y-u*55,u*85);g.addColorStop(0,'rgba(60,40,255,.45)');g.addColorStop(.5,'rgba(90,30,200,.2)');g.addColorStop(1,'rgba(40,10,120,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(X,Y-u*55,u*85,0,6.283);ctx.fill();dsSigil(X,Y,u*34,t*.3,.35,.35,1);ctx.globalCompositeOperation='source-over';
 ctx.translate(X,Y+bob);const cx=0,sh=-72*u,hd=-86*u;
 // blade arc behind
 for(let i=0;i<13;i++){const a=Math.PI*(1.08+i*.84/12),r=u*40,bx=Math.cos(a)*r,by=hd+u*6+Math.sin(a)*r*.95,len=u*(13+5*Math.sin(i*1.7)),an=a+1.9;
  ctx.save();ctx.translate(bx,by);ctx.rotate(an);ctx.beginPath();ctx.moveTo(0,-u*2);ctx.quadraticCurveTo(len*.6,-u*4,len,u*1.5);ctx.quadraticCurveTo(len*.5,u*.5,0,u*2);ctx.closePath();ctx.fillStyle='#07040e';ctx.fill();
  ctx.shadowColor='#ff2a6a';ctx.shadowBlur=u*3;ctx.strokeStyle=i%2?'#ff3a8a':'#ff5ad8';ctx.lineWidth=u*.9;ctx.beginPath();ctx.moveTo(0,-u*2);ctx.quadraticCurveTo(len*.6,-u*4,len,u*1.5);ctx.stroke();ctx.strokeStyle='#5a6aff';ctx.lineWidth=u*.4;ctx.beginPath();ctx.moveTo(0,u*2);ctx.quadraticCurveTo(len*.5,u*.5,len,u*1.5);ctx.stroke();ctx.restore()}
 // silhouette
 const sil=()=>{ctx.beginPath();
  ctx.moveTo(-u*6,-u*40);ctx.lineTo(-u*30,-u*2);ctx.lineTo(-u*22,0);ctx.lineTo(-u*4,-u*30);ctx.lineTo(u*4,-u*30);ctx.lineTo(u*22,0);ctx.lineTo(u*30,-u*2);ctx.lineTo(u*6,-u*40);
  ctx.lineTo(u*12,-u*50);ctx.lineTo(u*18,-u*70);ctx.lineTo(u*30,-u*62);ctx.lineTo(u*40,-u*58);ctx.lineTo(u*44,-u*64);ctx.lineTo(u*36,-u*70);ctx.lineTo(u*22,-u*78);ctx.lineTo(u*7,-u*80);
  ctx.lineTo(u*6,-u*88);ctx.lineTo(0,-u*92);ctx.lineTo(-u*6,-u*88);ctx.lineTo(-u*7,-u*80);ctx.lineTo(-u*22,-u*78);ctx.lineTo(-u*36,-u*70);ctx.lineTo(-u*44,-u*64);ctx.lineTo(-u*40,-u*58);ctx.lineTo(-u*30,-u*62);ctx.lineTo(-u*18,-u*70);ctx.lineTo(-u*12,-u*50);ctx.closePath()};
 sil();g=ctx.createLinearGradient(0,-u*92,0,0);g.addColorStop(0,'#0a0618');g.addColorStop(.5,'#120a30');g.addColorStop(1,'#1a1060');ctx.fillStyle=g;ctx.fill();
 ctx.shadowColor='#ff3ad0';ctx.shadowBlur=u*4;ctx.strokeStyle='rgba(255,70,210,.85)';ctx.lineWidth=u*.8;ctx.stroke();ctx.shadowColor='#3a4aff';ctx.strokeStyle='rgba(80,90,255,.6)';ctx.lineWidth=u*.4;ctx.stroke();ctx.shadowBlur=0;
 // chest cracks + core
 ctx.globalCompositeOperation='lighter';g=ctx.createRadialGradient(0,-u*58,0,0,-u*58,u*16);g.addColorStop(0,`rgba(190,120,255,${.6+.2*Math.sin(t*3)})`);g.addColorStop(1,'rgba(90,40,255,0)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(0,-u*58,u*15,u*13,0,0,6.283);ctx.fill();
 ctx.strokeStyle='rgba(225,190,255,.85)';ctx.lineWidth=u*.6;for(let i=0;i<7;i++){ctx.beginPath();let x=0,y=-u*58,a=i*.9;ctx.moveTo(x,y);for(let k=0;k<4;k++){a+=Math.sin(i*3+k)*.6;x+=Math.cos(a)*u*3.5;y+=Math.sin(a)*u*3.5;ctx.lineTo(x,y)}ctx.stroke()}
 // eyes
 ctx.fillStyle='#ffffff';ctx.shadowColor='#ffffff';ctx.shadowBlur=u*2;ctx.fillRect(-u*4.5,-u*85,u*3.2,u*.8);ctx.fillRect(u*1.3,-u*85,u*3.2,u*.8);ctx.shadowBlur=0;
 // flames: crown and both hands
 dsbFlame(0,-u*93,u*6,t,0);dsbFlame(-u*44,-u*66,u*7,t,2);dsbFlame(u*44,-u*66,u*7,t,4);
 ctx.restore();
 if(e.flash>0){ctx.save();ctx.globalCompositeOperation='lighter';glowDot(X,Y-u*55,u*40,'#ffffff',e.flash*2);ctx.restore()}
 const top=e.y-11.5;hpBar(e.x,top-.05,e.hp/e.mhp,'#ff6a55',64);label(`☠ ${e.name} · ${rShort(e.r,e.s)} · วิชา${MXGN[e.mxtg-11]}`,e.x,top-.12,'#ff7ae0',12)}
// tavern rumours
{const _gr=galRumor;galRumor=function(st){try{const A=0;if(A){const cs=curStar();
 if(cs&&cs.id===A.star&&!cs.inner&&st&&S.W[SC.w]&&R()<.5){const p=dsaPlace(SC);return pick([`ทาง${dirTH(p.x-st.x,p.y-st.y)} ห่างไปราว ${Math.round(hyp(p.x-st.x,p.y-st.y))} ลี้ มีแท่นหินโบราณสลักกลุ่มดาว คืนเดือนมืดจะเห็นแสงม่วงลอยอยู่เหนือมัน`,`ชาวบ้านไม่กล้าเข้าใกล้แท่นหินทาง${dirTH(p.x-st.x,p.y-st.y)} ว่ากันว่ามีเทพมารถือเปลวไฟสีม่วงเฝ้าอยู่`])}
 if(R()<.3){const g=galById(A.gal),s=galFind(A.star);if(g&&s)return pick([`ตำนานเล่าว่าใน${g.name}มีดาวชื่อ${s.name} บนนั้นมีแท่นหินที่เก็บคัมภีร์ดาราทมิฬไว้`,`นักพเนจรจาก${g.name}เล่าว่าบน${s.name} มีเทพมารดาราทมิฬเฝ้าคัมภีร์บำเพ็ญที่เติบโตได้ไม่สิ้นสุด`,`ผู้อาวุโสที่โรงเตี๊ยมกระซิบว่า ใครได้คัมภีร์จากแท่นหินบน${s.name}แห่ง${g.name} จะบำเพ็ญได้ถึงขั้นเหนือเส้นทางสวรรค์`])}}}catch(e){mxErr(e)}return _gr.apply(this,arguments)}}
function dsaGo(){genGX();const A=dsaSpot();const s=galFind(A.star);goStar(s);setTimeout(()=>{try{const p=dsaPlace(SC);PL.x=p.x+3;PL.y=p.y+4}catch(e){mxErr(e)}},300)}
setTimeout(()=>{if(window.__G)Object.assign(window.__G,{dsaGo,dsaSpot,dsbWake,goStar,genGX,galFind})},0);
{const _bd=bossDown;bossDown=function(e){if(e&&e.T&&e.T.dsb){const c=nearWalk(SC,e.x,e.y);SC.items.push({k:'chest',x:c.x,y:c.y});return}return _bd.apply(this,arguments)}}
// ---- v20: grander เทพมารดาราทมิฬ model
function dsbLimb(x0,y0,x1,y1,w0,w1){const a=Math.atan2(y1-y0,x1-x0),nx=-Math.sin(a),ny=Math.cos(a);ctx.beginPath();ctx.moveTo(x0+nx*w0,y0+ny*w0);ctx.quadraticCurveTo((x0+x1)/2+nx*(w0+w1)*.75,(y0+y1)/2+ny*(w0+w1)*.75,x1+nx*w1,y1+ny*w1);ctx.arc(x1,y1,w1,a+Math.PI/2,a-Math.PI/2,true);ctx.quadraticCurveTo((x0+x1)/2-nx*(w0+w1)*.75,(y0+y1)/2-ny*(w0+w1)*.75,x0-nx*w0,y0-ny*w0);ctx.arc(x0,y0,w0,a-Math.PI/2,a+Math.PI/2,true);ctx.closePath()}
function dsbFire(x,y,s,t,sd){ctx.save();ctx.globalCompositeOperation='lighter';glowDot(x,y,s*3.2,'#7a2cff',.5);glowDot(x,y,s*2,'#ff3ad0',.45);
 for(let L=0;L<2;L++)for(let i=0;i<9;i++){const ph=t*(6+L*2)+i*1.37+sd,h=s*(2.2-L*.7+.7*Math.sin(ph)),w=s*(.55-L*.15+.15*Math.sin(ph*1.3)),dx=(i-4)*s*.22+Math.sin(ph*.7)*s*.25;
  const g=ctx.createLinearGradient(0,y+s*.5,0,y-h);if(L){g.addColorStop(0,'rgba(255,200,250,.55)');g.addColorStop(1,'rgba(255,150,250,0)')}else{g.addColorStop(0,'rgba(110,60,255,.75)');g.addColorStop(.35,'rgba(255,50,210,.85)');g.addColorStop(1,'rgba(255,90,200,0)')}ctx.fillStyle=g;
  ctx.beginPath();ctx.moveTo(x+dx-w,y+s*.5);ctx.bezierCurveTo(x+dx-w*1.4,y-h*.3,x+dx+Math.sin(ph)*s*.6,y-h*.6,x+dx+Math.sin(ph*1.1)*s*.4,y-h);ctx.bezierCurveTo(x+dx+w*.6,y-h*.55,x+dx+w*1.4,y-h*.3,x+dx+w,y+s*.5);ctx.closePath();ctx.fill()}
 for(let i=0;i<10;i++){const q=((t*.8+i*.137+sd)%1),a=i*2.4+sd;glowDot(x+Math.sin(a+t)*s*(.4+q),y-q*s*4.5,s*.22*(1-q),'#ffb0f0',1-q)}
 glowDot(x,y,s*.8,'#ffe0ff',.7);ctx.restore()}
dsbDraw=function(e,t){const z=TZ(),X=sx(e.x),Y=sy(e.y),H=z*15,u=H/100,br=Math.sin(t*1.4),bob=br*u*1.2,K=(e.dsbS!=null&&e.dsbS<.9)?1-e.dsbS/.9:0;
 if(X<-H*1.2||X>cw+H*1.2||Y<-z*2||Y>ch+H*1.3)return;
 ctx.save();{const dg=ctx.createRadialGradient(X,Y-u*55,u*10,X,Y-u*55,u*130);dg.addColorStop(0,'rgba(6,3,20,.82)');dg.addColorStop(.6,'rgba(8,4,26,.55)');dg.addColorStop(1,'rgba(8,4,26,0)');ctx.fillStyle=dg;ctx.fillRect(X-u*130,Y-u*185,u*260,u*260)}
 // ground: crater, glowing cracks, rune circle
 ctx.fillStyle='rgba(5,2,15,.6)';ctx.beginPath();ctx.ellipse(X,Y,u*48,u*13,0,0,6.283);ctx.fill();
 ctx.globalCompositeOperation='lighter';dsSigil(X,Y,u*46,t*.25,.5,.28,1);dsSigil(X,Y,u*30,-t*.4,.35,.28,1);
 if(!e.dsbC)e.dsbC=[...Array(16)].map((_,i)=>{const s=[[0,0]];let a=i/16*6.283,x=0,y=0;for(let k=0;k<6;k++){a+=(Math.random()-.5)*.8;x+=Math.cos(a)*(5+Math.random()*4);y+=Math.sin(a)*(2+Math.random()*2);s.push([x,y])}return s});
 for(const s of e.dsbC)for(const[lw,c]of[[u*1.6,`rgba(255,60,200,${.25+.15*Math.sin(t*3)})`],[u*.5,'rgba(255,200,250,.8)']]){ctx.strokeStyle=c;ctx.lineWidth=lw;ctx.beginPath();s.forEach((p,i)=>i?ctx.lineTo(X+p[0]*u,Y+p[1]*u):ctx.moveTo(X+p[0]*u,Y+p[1]*u));ctx.stroke()}
 // aura + rising motes
 let g=ctx.createRadialGradient(X,Y-u*60,0,X,Y-u*60,u*95);g.addColorStop(0,`rgba(70,40,255,${.5+.2*K})`);g.addColorStop(.45,'rgba(110,30,220,.22)');g.addColorStop(1,'rgba(30,10,120,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(X,Y-u*60,u*95,0,6.283);ctx.fill();
 for(let i=0;i<40;i++){const q=((t*.25+i*.0731)%1),xx=X+Math.sin(i*12.9)*u*55+Math.sin(t+i)*u*3,yy=Y-q*u*120;glowDot(xx,yy,u*(.6+.6*(i%3)),i%4?'#7a6aff':'#ff5ad8',.8*Math.sin(q*Math.PI))}
 ctx.globalCompositeOperation='source-over';
 ctx.translate(X,Y);const s=PL.x>e.x?1:-1;
 // blade halo (behind)
 const hy=-92*u+bob;for(let i=0;i<13;i++){const a=Math.PI*(1.0+i/12),r=u*(40+2*Math.sin(t*2+i)),bx=Math.cos(a)*r,by=hy+u*20+Math.sin(a)*r*.95,len=u*(30+10*Math.sin(i*1.9)*Math.sin(i*1.9)),an=a+.35+.07*Math.sin(t*1.5+i);
  ctx.save();ctx.translate(bx,by);ctx.rotate(an);const bl=()=>{ctx.beginPath();ctx.moveTo(-u*2,-u*3);ctx.bezierCurveTo(len*.3,-u*7,len*.75,-u*5,len,u*2.2);ctx.bezierCurveTo(len*.6,u*.2,len*.25,u*2.5,-u*2,u*3);ctx.closePath()};
  bl();const bg=ctx.createLinearGradient(0,0,len,0);bg.addColorStop(0,'#0c0718');bg.addColorStop(1,'#1c0d2e');ctx.fillStyle=bg;ctx.fill();
  ctx.globalCompositeOperation='lighter';ctx.strokeStyle='rgba(255,40,120,.35)';ctx.lineWidth=u*3;ctx.beginPath();ctx.moveTo(-u*2,-u*3);ctx.bezierCurveTo(len*.3,-u*7,len*.75,-u*5,len,u*2.2);ctx.stroke();ctx.strokeStyle=i%2?'#ff4a9a':'#ff6ae0';ctx.lineWidth=u*1;ctx.stroke();ctx.strokeStyle='rgba(255,230,250,.9)';ctx.lineWidth=u*.35;ctx.stroke();
  ctx.strokeStyle='rgba(90,110,255,.8)';ctx.lineWidth=u*.6;ctx.beginPath();ctx.moveTo(len,u*2.2);ctx.bezierCurveTo(len*.6,u*.2,len*.25,u*2.5,-u*2,u*3);ctx.stroke();glowDot(len,u*2.2,u*2.2,'#ff6ae0',.8);ctx.restore()}
 // energy ring linking the blades
 ctx.save();ctx.globalCompositeOperation='lighter';ctx.strokeStyle='rgba(255,90,216,.3)';ctx.lineWidth=u*1;ctx.beginPath();ctx.ellipse(0,hy+u*20,u*40,u*38,0,Math.PI,2*Math.PI);ctx.stroke();ctx.restore();
 // back flame
 dsbFire(0,-104*u+bob,u*9,t,0);
 // body pose (hunched wide stance); every part is drawn as one silhouette: glow pass, then dark fill pass, then inner edge light
 const P={fl:[-40,0],kl:[-31,-25],hl:[-13,-40],fr:[40,0],kr:[31,-25],hr:[13,-40],sl:[-27,-73],sr:[27,-73],el:[-47,-62],er:[47,-62],wl:[-60,-78],wr:[60,-78]};for(const k in P){P[k]=[P[k][0]*u,P[k][1]*u+(k[0]==='f'?0:k[0]==='k'?bob*.3:bob)]}
 P.wl[1]+=Math.sin(t*2.1)*u*2;P.wr[1]+=Math.sin(t*2.1+1.5)*u*2;
 const SH=[],L=(a,b,w0,w1)=>SH.push(()=>dsbLimb(a[0],a[1],b[0],b[1],w0*u,w1*u));
 L(P.hl,P.kl,8,6);L(P.kl,P.fl,6,3.5);L(P.hr,P.kr,8,6);L(P.kr,P.fr,6,3.5);
 for(const f of[P.fl,P.fr])SH.push(()=>{ctx.beginPath();ctx.moveTo(f[0]-u*7,f[1]);ctx.lineTo(f[0]+u*7,f[1]);ctx.lineTo(f[0]+(f[0]<0?-u*9:u*9),f[1]-u*1.5);ctx.lineTo(f[0],f[1]-u*4);ctx.closePath()});
 SH.push(()=>{ctx.beginPath();ctx.moveTo(-u*15,P.hl[1]-u*4);ctx.lineTo(u*15,P.hr[1]-u*4);ctx.lineTo(u*9,P.hr[1]+u*14);ctx.lineTo(u*3,P.hr[1]+u*24);ctx.lineTo(-u*3,P.hl[1]+u*24);ctx.lineTo(-u*9,P.hl[1]+u*14);ctx.closePath()});
 SH.push(()=>{ctx.beginPath();ctx.moveTo(-u*12,-u*40+bob);ctx.bezierCurveTo(-u*20,-u*50+bob,-u*34,-u*62+bob,P.sl[0]-u*4,P.sl[1]-u*2);ctx.quadraticCurveTo(-u*24,-u*86+bob,-u*7,-u*82+bob);ctx.lineTo(u*7,-u*82+bob);ctx.quadraticCurveTo(u*24,-u*86+bob,P.sr[0]+u*4,P.sr[1]-u*2);ctx.bezierCurveTo(u*34,-u*62+bob,u*20,-u*50+bob,u*12,-u*40+bob);ctx.closePath()});
 L(P.sl,P.el,8,5.5);L(P.el,P.wl,5.5,3.2);L(P.sr,P.er,8,5.5);L(P.er,P.wr,5.5,3.2);
 for(const p of[P.sl,P.sr])SH.push(()=>{const d=p[0]<0?-1:1;ctx.beginPath();ctx.moveTo(p[0]-d*u*8,p[1]+u*4);ctx.quadraticCurveTo(p[0],p[1]-u*12,p[0]+d*u*11,p[1]-u*3);ctx.lineTo(p[0]+d*u*20,p[1]-u*14);ctx.lineTo(p[0]+d*u*12,p[1]+u*3);ctx.quadraticCurveTo(p[0],p[1]+u*8,p[0]-d*u*8,p[1]+u*4);ctx.closePath()});
 for(const[w,sg]of[[P.wl,-1],[P.wr,1]])for(let k=0;k<4;k++)SH.push(()=>{ctx.save();ctx.translate(w[0],w[1]);ctx.rotate(-Math.PI/2+sg*(k-1.5)*.38);ctx.beginPath();ctx.moveTo(-u*1.1,0);ctx.quadraticCurveTo(u*3,-u*2.6,u*7.5,-u*1.6);ctx.lineTo(-u*1.1,u*1.1);ctx.closePath();ctx.restore()});
 const hx=0,hY=-84*u+bob;SH.push(()=>{ctx.beginPath();ctx.moveTo(hx-u*6,hY+u*3);ctx.lineTo(hx-u*7,hY-u*5);ctx.lineTo(hx-u*17,hY-u*16);ctx.lineTo(hx-u*5,hY-u*9);ctx.lineTo(hx,hY-u*13);ctx.lineTo(hx+u*5,hY-u*9);ctx.lineTo(hx+u*17,hY-u*16);ctx.lineTo(hx+u*7,hY-u*5);ctx.lineTo(hx+u*6,hY+u*3);ctx.lineTo(hx,hY+u*6);ctx.closePath()});
 ctx.save();ctx.globalCompositeOperation='lighter';ctx.lineJoin='round';for(const[lw,c]of[[u*5,'rgba(255,40,190,.22)'],[u*2.6,'rgba(255,80,210,.55)'],[u*1.2,'rgba(255,170,240,.95)']]){ctx.strokeStyle=c;ctx.lineWidth=lw;for(const f of SH){f();ctx.stroke()}}ctx.restore();
 const bodyG=ctx.createLinearGradient(-u*40,-u*90,u*40,0);bodyG.addColorStop(0,'#0d0620');bodyG.addColorStop(.5,'#070313');bodyG.addColorStop(1,'#16104a');ctx.fillStyle=bodyG;for(const f of SH){f();ctx.fill()}
 // muscle shading + cool blue rim on the far side
 ctx.save();ctx.globalCompositeOperation='lighter';ctx.strokeStyle='rgba(70,90,255,.5)';ctx.lineWidth=u*.6;for(const[a,b]of[[P.sr,P.er],[P.er,P.wr],[P.hr,P.kr],[P.kr,P.fr]]){ctx.beginPath();ctx.moveTo(a[0]+u*4,a[1]+u*2);ctx.quadraticCurveTo((a[0]+b[0])/2+u*6,(a[1]+b[1])/2+u*3,b[0]+u*2,b[1]+u*1);ctx.stroke()}
 ctx.strokeStyle='rgba(150,90,255,.35)';ctx.lineWidth=u*.5;for(const d of[-1,1]){ctx.beginPath();ctx.moveTo(d*u*4,-u*78+bob);ctx.quadraticCurveTo(d*u*20,-u*74+bob,d*u*24,-u*62+bob);ctx.stroke();ctx.beginPath();ctx.moveTo(d*u*3,-u*52+bob);ctx.quadraticCurveTo(d*u*10,-u*48+bob,d*u*11,-u*42+bob);ctx.stroke()}ctx.restore();
 // chest: cracked core + rune lines
 ctx.save();ctx.globalCompositeOperation='lighter';const cy=-62*u+bob,pu=.7+.3*Math.sin(t*3)+K*.6;
 g=ctx.createRadialGradient(0,cy,0,0,cy,u*20);g.addColorStop(0,`rgba(230,200,255,${.9*pu})`);g.addColorStop(.3,`rgba(170,100,255,${.6*pu})`);g.addColorStop(1,'rgba(80,30,255,0)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(0,cy,u*20,u*17,0,0,6.283);ctx.fill();
 if(!e.dsbK)e.dsbK=[...Array(11)].map((_,i)=>{const s=[[0,0]];let a=i/11*6.283,x=0,y=0;for(let k=0;k<5;k++){a+=(Math.random()-.5)*.9;x+=Math.cos(a)*3.4;y+=Math.sin(a)*3;s.push([x,y])}return s});
 for(const s of e.dsbK)for(const[lw,c]of[[u*1.6,`rgba(180,110,255,${.5*pu})`],[u*.45,'rgba(255,245,255,.95)']]){ctx.strokeStyle=c;ctx.lineWidth=lw;ctx.beginPath();s.forEach((p,i)=>i?ctx.lineTo(p[0]*u,cy+p[1]*u):ctx.moveTo(p[0]*u,cy+p[1]*u));ctx.stroke()}
 dsStar(0,cy,u*5*pu,1,t);ctx.strokeStyle='rgba(120,110,255,.6)';ctx.lineWidth=u*.5;for(let k=0;k<3;k++){ctx.beginPath();ctx.moveTo(-u*8,-u*46-k*u*3.5+bob);ctx.quadraticCurveTo(0,-u*44-k*u*3.5+bob,u*8,-u*46-k*u*3.5+bob);ctx.stroke()}ctx.restore();
 // head: hunched, horned helm, glowing slit eyes
 
 ctx.save();ctx.globalCompositeOperation='lighter';for(const d of[-1,1]){const ex=hx+d*u*3.3,ey=hY-u*2;g=ctx.createLinearGradient(ex-u*3,0,ex+u*3,0);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.5,'#ffffff');g.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(ex-d*u*3,ey-u*.6);ctx.lineTo(ex+d*u*3,ey-u*1.2);ctx.lineTo(ex+d*u*2.6,ey+u*.6);ctx.closePath();ctx.fill();glowDot(ex,ey,u*3.5,'#d0c0ff',.8);
  ctx.strokeStyle='rgba(220,200,255,.35)';ctx.lineWidth=u*.8;ctx.beginPath();ctx.moveTo(ex,ey);ctx.quadraticCurveTo(ex+d*u*6-s*u*4,ey+u*2,ex+d*u*12-s*u*10,ey+u*1+Math.sin(t*4)*u);ctx.stroke()}ctx.restore();
 // hand flames + orbiting chains of light
 dsbFire(P.wl[0],P.wl[1]-u*4,u*(8+K*4),t,2);dsbFire(P.wr[0],P.wr[1]-u*4,u*(8+K*4),t,4);
 ctx.save();ctx.globalCompositeOperation='lighter';for(const w of[P.wl,P.wr]){for(let k=0;k<2;k++){ctx.save();ctx.translate(w[0],w[1]-u*6);ctx.rotate(t*(k?1.6:-1.2)+k);ctx.scale(1,.35);ctx.strokeStyle=k?'rgba(255,120,230,.7)':'rgba(120,120,255,.7)';ctx.lineWidth=u*.7;ctx.setLineDash([u*3,u*2]);ctx.beginPath();ctx.arc(0,0,u*(13+k*4),0,6.283);ctx.stroke();ctx.restore()}}
 // floating rune shards
 for(let i=0;i<8;i++){const a=t*.5+i*.785,rx=Math.cos(a)*u*62,ry=-u*60+Math.sin(a)*u*16+Math.sin(t*2+i)*u*3;ctx.save();ctx.translate(rx,ry);ctx.rotate(t+i);ctx.fillStyle='rgba(30,16,60,.9)';ctx.globalCompositeOperation='source-over';ctx.beginPath();ctx.moveTo(0,-u*3);ctx.lineTo(u*1.8,0);ctx.lineTo(0,u*3);ctx.lineTo(-u*1.8,0);ctx.closePath();ctx.fill();ctx.globalCompositeOperation='lighter';ctx.strokeStyle='#ff6ae0';ctx.lineWidth=u*.4;ctx.stroke();glowDot(0,0,u*2,'#b48cff',.6);ctx.restore()}
 // charge-up before a cast: beams from hands to the sky
 if(K>0){for(const w of[P.wl,P.wr]){ctx.strokeStyle=`rgba(255,120,230,${.7*K})`;ctx.lineWidth=u*2*K;ctx.beginPath();ctx.moveTo(w[0],w[1]-u*6);ctx.lineTo(w[0]*.3,-u*150);ctx.stroke()}glowDot(0,-u*150,u*14*K,'#ff5ad8',.8*K)}
 ctx.restore();ctx.restore();
 if(e.flash>0){ctx.save();ctx.globalCompositeOperation='lighter';glowDot(X,Y-u*60,u*45,'#ffffff',e.flash*2);ctx.restore()}
 const top=e.y-21;hpBar(e.x,top-.05,e.hp/e.mhp,'#ff6a55',80);label(`☠ ${e.name} · ${rShort(e.r,e.s)} · วิชา${MXGN[e.mxtg-11]}`,e.x,top-.12,'#ff7ae0',13)};
{const _cc=clampCam;clampCam=function(snap){const b=SC&&SC.foes&&SC.foes.find(e=>e.T&&e.T.dsb&&!e.dead);if(!b)return _cc.apply(this,arguments);const d=hyp(b.x-PL.x,b.y-PL.y);if(d>36)return _cc.apply(this,arguments);
 const k=clamp((36-d)/10,0,1),z=baseZ()*(1-.5*k);cam.z=z;const vw=cw/z,vh=ch/z,W=SC.W*TS,H=SC.H*TS;let tx=(PL.x+(b.x-PL.x)*.5*k)*TS,ty=(PL.y+(b.y-7-PL.y)*.6*k)*TS;
 tx=W<=vw?W/2:clamp(tx,vw/2,W-vw/2);ty=H<=vh?H/2:clamp(ty,vh/2,H-vh/2);if(snap){cam.x=tx;cam.y=ty}else{cam.x+=(tx-cam.x)*.2;cam.y+=(ty-cam.y)*.2}}}
// ---- v21: เทพมารดาราทมิฬ rebuilt as a pre-rendered neon sprite (closer to Kao's reference), animated parts on top
let DSBSPR=null;
function dsbSprite(){if(DSBSPR)return DSBSPR;const W=1120,H=1020,U=7.5,OX=560,OY=960;const mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c};
 const P=(x,y)=>[OX+x*U,OY+y*U];
 // ---- silhouette shapes (units: feet centre origin, y up negative)
 const shapes=[];const S=f=>shapes.push(f);
 const poly=(c,pts)=>{c.beginPath();pts.forEach((p,i)=>{const[q,r]=P(p[0],p[1]);i?c.lineTo(q,r):c.moveTo(q,r)});c.closePath()};
 const curve=(c,seq)=>{c.beginPath();let[x,y]=P(seq[0][0],seq[0][1]);c.moveTo(x,y);for(let i=1;i<seq.length;i++){const s=seq[i];if(s.length===4){const[a,b]=P(s[0],s[1]),[d,e]=P(s[2],s[3]);c.quadraticCurveTo(a,b,d,e)}else{const[a,b]=P(s[0],s[1]);c.lineTo(a,b)}}c.closePath()};
 // halo: ring of hooked sickle blades around the upper body (gap at the top for the flame crown)
 const sick=(R,a0,a1,th,hook)=>S(c=>{const cx=OX,cy=OY-74*U,r=R*U,t=th*U,dir=a1>a0?1:-1;c.beginPath();c.arc(cx,cy,r,a0,a1,dir<0);const ha=a1+dir*.07;c.lineTo(cx+Math.cos(ha)*(r+hook*U),cy+Math.sin(ha)*(r+hook*U));c.arc(cx,cy,r-t,a1,a0,dir>0);c.closePath()});
 for(const d of[-1,1]){for(let i=0;i<5;i++){const st=-Math.PI/2+d*(.32+i*.43);sick(47+i*1.5,st,st+d*.34,5.5-i*.4,4.5)}
  for(let i=0;i<4;i++){const st=-Math.PI/2+d*(.55+i*.5);sick(60+i,st,st+d*.22,3.2,3.5)}}
 for(const d of[-1,1])S(c=>curve(c,[[d*16,-86],[d*22,-104,d*36,-110],[d*28,-100,d*24,-88]]));
 // legs: deep wide squat
 for(const d of[-1,1]){S(c=>curve(c,[[d*2,-44],[d*14,-47,d*13,-30],[d*11.5,-14,d*11,0],[d*3,0],[d*3.5,-14,d*2.5,-28],[d*2,-38,d*2,-42]]));
  S(c=>poly(c,[[d*2.5,0],[d*15,0],[d*16,-2],[d*11,-4]]))}
 // hips / loincloth
 S(c=>curve(c,[[-16,-46],[16,-46],[10,-36],[0,-33],[-10,-36]]));
 // torso: huge hunched shoulders, narrow waist
 S(c=>curve(c,[[-13,-44],[-18,-56,-30,-64],[-40,-72,-30,-82],[-18,-88,-6,-84],[0,-82],[6,-84],[18,-88,30,-82],[40,-72,30,-64],[18,-56,13,-44]]));
 // arms reaching out, forearms down to the flames
 for(const d of[-1,1]){S(c=>curve(c,[[d*28,-80],[d*46,-84,d*56,-72],[d*60,-64],[d*52,-62],[d*46,-70,d*30,-66]]));
  S(c=>curve(c,[[d*54,-70],[d*64,-60,d*66,-50],[d*61,-48],[d*58,-56,d*51,-62]]));
  for(let k=0;k<4;k++)S(c=>{const bx=d*(60+k*1.6),by=-50+k*.6;curve(c,[[bx-1,by],[bx+d*4,by+3,bx+d*(2+k),by+6+k*.5],[bx+d*.5,by+1]])})}
 // head sunk between shoulders, two swept horns
 S(c=>curve(c,[[-6,-82],[-8,-90],[-16,-100],[-6,-95],[0,-98],[6,-95],[16,-100],[8,-90],[6,-82],[0,-79]]));
 // ---- mask
 const M=mk(),m=M.getContext('2d');m.fillStyle='#fff';m.lineJoin='round';for(const f of shapes){f(m);m.fill()}
 const tint=(src,col,dx,dy)=>{const c=mk(),x=c.getContext('2d');x.drawImage(src,dx||0,dy||0);x.globalCompositeOperation='source-in';x.fillStyle=col;x.fillRect(0,0,W,H);return c};
 // edge band = mask minus eroded mask
 const E=mk(),e=E.getContext('2d');e.drawImage(M,0,0);e.globalCompositeOperation='destination-in';for(const[dx,dy]of[[4,0],[-4,0],[0,4],[0,-4],[3,3],[-3,-3],[3,-3],[-3,3]])e.drawImage(M,dx,dy);
 const EDGE=mk(),ed=EDGE.getContext('2d');ed.drawImage(M,0,0);ed.globalCompositeOperation='destination-out';ed.drawImage(E,0,0);
 // ---- compose
 const C=mk(),g=C.getContext('2d');
 // outer neon glow, chromatic: red to the left/top, blue to the right/bottom
 g.save();g.globalCompositeOperation='lighter';for(const[col,dx,dy,bl,al]of[['#ff1a50',-6,-3,26,.9],['#3a3aff',7,4,26,.9],['#ff40d0',0,0,40,.7]]){g.shadowColor=col;g.shadowBlur=bl;g.globalAlpha=al;g.drawImage(tint(M,col),dx,dy)}g.restore();
 // body: deep navy-black with grain
 const B=tint(M,'#06030f'),b=B.getContext('2d');b.globalCompositeOperation='source-atop';
 let gr=b.createLinearGradient(0,OY-100*U,0,OY);gr.addColorStop(0,'rgba(10,6,30,1)');gr.addColorStop(.55,'rgba(14,8,46,1)');gr.addColorStop(1,'rgba(30,16,110,1)');b.fillStyle=gr;b.fillRect(0,0,W,H);
 for(let i=0;i<14000;i++){const x=Math.random()*W,y=Math.random()*H;b.fillStyle=Math.random()<.5?'rgba(0,0,0,.55)':`rgba(${60+Math.random()*60|0},${40+Math.random()*40|0},${180+Math.random()*75|0},.22)`;b.fillRect(x,y,2,2)}
 // inner violet light pooled on the belly/thighs like the reference, darker head and shoulders
 for(const[x,y,r,c]of[[0,-40,26,'120,60,255,.85'],[-26,-22,14,'110,60,255,.55'],[26,-22,14,'110,60,255,.55'],[0,-58,16,'150,80,255,.6'],[-50,-66,10,'90,60,255,.45'],[50,-66,10,'90,60,255,.45']]){const[q,w]=P(x,y),rg=b.createRadialGradient(q,w,0,q,w,r*U);rg.addColorStop(0,`rgba(${c})`);rg.addColorStop(1,'rgba(40,20,140,0)');b.fillStyle=rg;b.fillRect(0,0,W,H)}
 // muscle/plate lines
 b.strokeStyle='rgba(5,2,12,.9)';b.lineWidth=5;b.lineCap='round';for(const s of[[[-10,-62],[0,-56],[10,-62]],[[-8,-52],[0,-48],[8,-52]],[[0,-56],[0,-36]],[[-24,-38],[-30,-24]],[[24,-38],[30,-24]],[[-36,-72],[-28,-66]],[[36,-72],[28,-66]]]){b.beginPath();s.forEach((p,i)=>{const[q,w]=P(p[0],p[1]);i?b.lineTo(q,w):b.moveTo(q,w)});b.stroke()}
 g.drawImage(B,0,0);
 // neon edge, chromatic split
 g.save();g.globalCompositeOperation='lighter';g.drawImage(tint(EDGE,'rgba(255,40,90,.95)'),-3,-1);g.drawImage(tint(EDGE,'rgba(70,80,255,.9)'),3,2);g.drawImage(tint(EDGE,'rgba(255,120,235,.9)'),0,0);g.restore();
 return DSBSPR={c:C,W,H,U,OX,OY}}
dsbDraw=function(e,t){const z=TZ(),X=sx(e.x),Y=sy(e.y),HT=z*16,u=HT/100,br=Math.sin(t*1.4),bob=br*u*1,K=(e.dsbS!=null&&e.dsbS<.9)?1-e.dsbS/.9:0;
 if(X<-HT*1.3||X>cw+HT*1.3||Y<-z*2||Y>ch+HT*1.4)return;const SP=dsbSprite(),k=u/SP.U;
 ctx.save();
 {const dg=ctx.createRadialGradient(X,Y-u*55,u*10,X,Y-u*55,u*140);dg.addColorStop(0,'rgba(4,2,14,.88)');dg.addColorStop(.6,'rgba(6,3,20,.6)');dg.addColorStop(1,'rgba(6,3,20,0)');ctx.fillStyle=dg;ctx.fillRect(X-u*140,Y-u*195,u*280,u*280)}
 ctx.fillStyle='rgba(2,1,8,.7)';ctx.beginPath();ctx.ellipse(X,Y,u*58,u*14,0,0,6.283);ctx.fill();
 ctx.globalCompositeOperation='lighter';dsSigil(X,Y,u*54,t*.25,.45,.26,1);dsSigil(X,Y,u*34,-t*.4,.3,.26,1);
 if(!e.dsbC)e.dsbC=[...Array(18)].map((_,i)=>{const s=[[0,0]];let a=i/18*6.283,x=0,y=0;for(let q=0;q<6;q++){a+=(Math.random()-.5)*.8;x+=Math.cos(a)*(5+Math.random()*5);y+=Math.sin(a)*(2+Math.random()*2);s.push([x,y])}return s});
 for(const s of e.dsbC)for(const[lw,c]of[[u*1.8,`rgba(255,40,180,${.25+.15*Math.sin(t*3)})`],[u*.5,'rgba(255,190,250,.8)']]){ctx.strokeStyle=c;ctx.lineWidth=lw;ctx.beginPath();s.forEach((p,i)=>i?ctx.lineTo(X+p[0]*u,Y+p[1]*u):ctx.moveTo(X+p[0]*u,Y+p[1]*u));ctx.stroke()}
 let g=ctx.createRadialGradient(X,Y-u*60,0,X,Y-u*60,u*100);g.addColorStop(0,`rgba(60,30,255,${.4+.25*K})`);g.addColorStop(.5,'rgba(120,20,200,.18)');g.addColorStop(1,'rgba(30,10,120,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(X,Y-u*60,u*100,0,6.283);ctx.fill();
 for(let i=0;i<46;i++){const q=((t*.22+i*.0637)%1),xx=X+Math.sin(i*12.9)*u*70+Math.sin(t+i)*u*3,yy=Y-q*u*130;glowDot(xx,yy,u*(.6+.5*(i%3)),i%3?'#5a5aff':'#ff3ad0',.8*Math.sin(q*Math.PI))}
 ctx.globalCompositeOperation='source-over';
 // sprite (gentle breathing; slight chromatic jitter when charging)
 const sw=SP.W*k,sh=SP.H*k*(1+.008*br),dx=X-SP.OX*k,dy=Y-SP.OY*k*(1+.008*br)+bob;ctx.drawImage(SP.c,dx,dy,sw,sh);
 if(K>.2||Math.random()<.03){ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.25+.3*K;const j=u*(.6+K*1.5);ctx.drawImage(SP.c,dx-j,dy,sw,sh);ctx.drawImage(SP.c,dx+j,dy,sw,sh);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'}
 ctx.translate(X,Y+bob);ctx.globalCompositeOperation='lighter';
 // chest core and cracks pulsing
 const pu=.65+.3*Math.sin(t*3)+K*.6;g=ctx.createRadialGradient(0,-u*50,0,0,-u*50,u*18);g.addColorStop(0,`rgba(220,190,255,${.6*pu})`);g.addColorStop(.35,`rgba(150,80,255,${.45*pu})`);g.addColorStop(1,'rgba(80,30,255,0)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(0,-u*50,u*18,u*16,0,0,6.283);ctx.fill();
 if(!e.dsbK)e.dsbK=[...Array(12)].map((_,i)=>{const s=[[0,0]];let a=i/12*6.283,x=0,y=0;for(let q=0;q<5;q++){a+=(Math.random()-.5)*.9;x+=Math.cos(a)*3.2;y+=Math.sin(a)*2.8;s.push([x,y])}return s});
 for(const s of e.dsbK)for(const[lw,c]of[[u*1.4,`rgba(170,100,255,${.5*pu})`],[u*.4,'rgba(255,240,255,.9)']]){ctx.strokeStyle=c;ctx.lineWidth=lw;ctx.beginPath();s.forEach((p,i)=>i?ctx.lineTo(p[0]*u,-u*50+p[1]*u):ctx.moveTo(p[0]*u,-u*50+p[1]*u));ctx.stroke()}
 // eyes
 for(const d of[-1,1]){const ex=d*u*3,ey=-u*88;glowDot(ex,ey,u*3,'#ffffff',.9);ctx.fillStyle='#fff';ctx.fillRect(ex-u*1.6,ey-u*.35,u*3.2,u*.7)}
 // flame crown + hand flames
 dsbFire(0,-u*100,u*(9+K*3),t,0);dsbFire(-u*62,-u*52,u*(9+K*5),t,2);dsbFire(u*62,-u*52,u*(9+K*5),t,4);
 // charge beams before a cast
 if(K>0){for(const d of[-1,1]){ctx.strokeStyle=`rgba(255,100,230,${.7*K})`;ctx.lineWidth=u*2.2*K;ctx.beginPath();ctx.moveTo(d*u*62,-u*56);ctx.lineTo(d*u*20,-u*160);ctx.stroke()}glowDot(0,-u*160,u*16*K,'#ff5ad8',.8*K)}
 ctx.restore();
 if(e.flash>0){ctx.save();ctx.globalCompositeOperation='lighter';glowDot(X,Y-u*55,u*45,'#ffffff',e.flash*2);ctx.restore()}
 const top=e.y-19;hpBar(e.x,top-.05,e.hp/e.mhp,'#ff6a55',80);label(`☠ ${e.name} · ${rShort(e.r,e.s)} · วิชา${MXGN[e.mxtg-11]}`,e.x,top-.12,'#ff7ae0',13)};
// ---- v25: boss skill set (rotates): star-flame meteors, sickle waves, twin hand beams, abyss ring
const DSBK=['ดาราเพลิงทมิฬ','คลื่นเคียวทมิฬ','เพลิงคู่สลายดารา','วงแหวนนรกดารา'];
dsbCast=function(e){const k=(e.dsbI=(e.dsbI||0)+1)%4;dsbName(e,DSBK[k]);[dsbMeteor,dsbSickle,dsbBeams,dsbRing][k](e)};
function dsbName(e,n){floatTxt(e.x,e.y-17,n+'!','#ff7ae0');fxAdd({layer:'s',T:1.8,x:e.x,y:e.y,draw(f,p){const a=p<.15?p/.15:p>.7?(1-p)/.3:1;dsFull((W,H)=>{const fs=Math.round(Math.min(W*.045,H*.06));ctx.globalAlpha=Math.max(0,a);ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=`bold ${fs}px serif`;ctx.shadowColor='#ff2a9a';ctx.shadowBlur=fs*.6;ctx.fillStyle='#ffd8f4';ctx.fillText(n,W/2,H*.16);ctx.shadowBlur=0;ctx.font=`${Math.round(fs*.38)}px serif`;ctx.fillStyle='#ff9ae0';ctx.fillText('— '+DSB_N+' —',W/2,H*.16+fs*.95)})}})}
const dsbHand=(e,d)=>({x:e.x+d*4.6,y:e.y-4});
function dsbMeteor(e){const n=7+Math.floor(Math.random()*4);for(let i=0;i<n;i++){const x=PL.x+(i?(Math.random()-.5)*10:0),y=PL.y+(i?(Math.random()-.5)*7:0),d=.12*i,T=1.2;
 fxAdd({layer:'g',T:T+d,x,y,draw(f){const z=TZ(),p=Math.max(0,f.t-d)/T,X=sx(f.x),Y=sy(f.y);if(f.t<d)return;ctx.save();ctx.globalCompositeOperation='lighter';ctx.strokeStyle=`rgba(255,70,200,${.4+.5*p})`;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(X,Y,z*2.6,z*1.1,0,0,6.283);ctx.stroke();ctx.fillStyle=`rgba(255,50,190,${.2*p})`;ctx.beginPath();ctx.ellipse(X,Y,z*2.6*p,z*1.1*p,0,0,6.283);ctx.fill();ctx.restore()}});
 fxAdd({layer:'s',T:T+d,x,y,draw(f){if(f.t<d)return;const z=TZ(),p=(f.t-d)/T,q=p*p,X=sx(f.x),Y=sy(f.y),sx0=X+z*9,sy0=Y-z*22,hx=lerp(sx0,X,q),hy=lerp(sy0,Y,q);ctx.save();ctx.globalCompositeOperation='lighter';ctx.lineCap='round';const g=ctx.createLinearGradient(sx0,sy0,hx,hy);g.addColorStop(0,'rgba(120,40,255,0)');g.addColorStop(1,'rgba(255,120,230,.95)');ctx.strokeStyle=g;ctx.lineWidth=z*1.1;ctx.beginPath();ctx.moveTo(lerp(sx0,hx,.2),lerp(sy0,hy,.2));ctx.lineTo(hx,hy);ctx.stroke();glowDot(hx,hy,z*2,'#ff4ad8',1);dsbFire(hx,hy,z*.9,performance.now()/1000,i);ctx.restore()}});
 setTimeout(()=>{if(!SC||e.dead)return;dsBoom(x,y,1.2,0);pillar(x,y,'#ff5ad8',.5,1.3,0);shake(5);if(hyp(PL.x-x,PL.y-y)<2.6)hurtMe(e,1.6)},(T+d)*1000)}}
function dsbSickle(e){const a0=Math.atan2(PL.y-e.y,PL.x-e.x);for(let w=0;w<3;w++)for(let i=-2;i<=2;i++){const a=a0+i*.28+(w%2?.14:0),d0=.25+w*.45;
 fxAdd({layer:'s',T:d0+2.2,x:e.x,y:e.y-3,a,hit:0,draw(f){const t=f.t-d0;if(t<0)return;const z=TZ(),r=t*14,x=f.x+Math.cos(f.a)*r,y=f.y+Math.sin(f.a)*r*.8,X=sx(x),Y=sy(y),al=t>1.7?Math.max(0,(2.2-t)/.5):1;
   if(!f.hit&&hyp(PL.x-x,PL.y-(y+1))<1.8){f.hit=1;hurtMe(e,.9)}
   ctx.save();ctx.translate(X,Y);ctx.rotate(f.a);ctx.globalCompositeOperation='lighter';const R0=z*2.8;for(const[lw,c]of[[z*1.4,`rgba(255,40,140,${.35*al})`],[z*.6,`rgba(255,110,230,${.9*al})`],[z*.18,`rgba(255,240,255,${al})`]]){ctx.strokeStyle=c;ctx.lineWidth=lw;ctx.beginPath();ctx.arc(-R0*.6,0,R0,-1.1,1.1);ctx.stroke()}
   ctx.strokeStyle=`rgba(80,90,255,${.6*al})`;ctx.lineWidth=z*.3;ctx.beginPath();ctx.arc(-R0*.75,0,R0*.95,-1,1);ctx.stroke();for(let k=0;k<3;k++)glowDot(-z*(1+k*1.2),Math.sin(t*20+k)*z*.6,z*.5,'#ff8ae0',.6*al*(1-k/3));ctx.restore()}})}
 shake(6)}
function dsbBeams(e){const tx=PL.x,ty=PL.y;let hits=0;
 fxAdd({layer:'s',T:2.4,x:tx,y:ty,draw(f){const z=TZ(),t=f.t,X=sx(f.x),Y=sy(f.y);ctx.save();ctx.globalCompositeOperation='lighter';ctx.lineCap='round';
  for(const d of[-1,1]){const h=dsbHand(e,d),HX=sx(h.x),HY=sy(h.y)-z*2;
   if(t<1.1){ctx.strokeStyle=`rgba(255,90,200,${.25+.4*t})`;ctx.lineWidth=1.5;ctx.setLineDash([z*.6,z*.4]);ctx.beginPath();ctx.moveTo(HX,HY);ctx.lineTo(X,Y);ctx.stroke();ctx.setLineDash([]);glowDot(HX,HY,z*(1+2.5*t),'#ff4ad8',.8)}
   else if(t<2){const on=t<1.2?(t-1.1)/.1:t>1.8?(2-t)/.2:1;for(const[lw,c]of[[z*2.6,`rgba(255,40,180,${.35*on})`],[z*1.2,`rgba(255,120,235,${.8*on})`],[z*.4,`rgba(255,255,255,${on})`]]){ctx.strokeStyle=c;ctx.lineWidth=lw;ctx.beginPath();ctx.moveTo(HX,HY);ctx.lineTo(X,Y);ctx.stroke()}
    const s=[];boltPath(HX,HY,X,Y,z*2,4,s,1);drawBoltSegs(s,0,0,.7*on,1)}}
  if(t>=1.1&&t<2){glowDot(X,Y,z*4,'#ff5ad8',.9);dsSigil(X,Y,z*3.4,t*3,.8,.4)}
  if(t>=1.1&&!f.b){f.b=1;dsBoom(f.x,f.y,1.8,1);shake(10)}
  if(t>=1.1&&t<2&&hits<4&&t>1.1+hits*.22){hits++;if(hyp(PL.x-f.x,PL.y-f.y)<3)hurtMe(e,.9)}
  if(t<1.1){ctx.strokeStyle='rgba(255,60,190,.7)';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(X,Y,z*3,z*1.3,0,0,6.283);ctx.stroke()}ctx.restore()}})}
function dsbRing(e){const R1=16;
 fxAdd({layer:'g',T:3,x:e.x,y:e.y,hit:0,draw(f){const z=TZ(),t=f.t,X=sx(f.x),Y=sy(f.y);ctx.save();ctx.globalCompositeOperation='lighter';
  if(t<1.2){const p=t/1.2;ctx.strokeStyle=`rgba(255,60,190,${.3+.5*p})`;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(X,Y,z*R1,z*R1*.42,0,0,6.283);ctx.stroke();ctx.fillStyle=`rgba(255,40,170,${.12*p})`;ctx.beginPath();ctx.ellipse(X,Y,z*R1*p,z*R1*.42*p,0,0,6.283);ctx.fill();dsSigil(X,Y,z*R1*.9,t*2,.5*p,.42,1)}
  else{const q=ez(Math.min(1,(t-1.2)/.6)),r=z*R1*q,al=t>2.2?Math.max(0,(3-t)/.8):1;if(!f.hit&&hyp(PL.x-f.x,(PL.y-f.y)/.42*.42)<R1*q+1&&hyp(PL.x-f.x,PL.y-f.y)<R1){f.hit=1;hurtMe(e,2.2)}
   for(const[lw,c]of[[z*3,`rgba(255,40,170,${.4*al})`],[z*1.2,`rgba(255,130,235,${.9*al})`],[z*.3,`rgba(255,255,255,${al})`]]){ctx.strokeStyle=c;ctx.lineWidth=lw;ctx.beginPath();ctx.ellipse(X,Y,r,r*.42,0,0,6.283);ctx.stroke()}
   for(let i=0;i<24;i++){const a=i/24*6.283,px=X+Math.cos(a)*r,py=Y+Math.sin(a)*r*.42,h=z*(2+3*Math.abs(Math.sin(i*1.7+t*8)))*al;const g=ctx.createLinearGradient(0,py-h,0,py);g.addColorStop(0,'rgba(255,90,220,0)');g.addColorStop(1,`rgba(255,120,235,${.8*al})`);ctx.fillStyle=g;ctx.fillRect(px-z*.25,py-h,z*.5,h)}}
  ctx.restore()}});
 setTimeout(()=>{if(SC&&!e.dead){shake(16);dsFlash(.4,.5,'255,90,216')}},1200)}

// boss drops the scripture as a glowing book on the ground; walk up and pick it up
function dsDrop(x,y){const p=nearWalk(SC,x,y+1);S.GX.dsa.book={x:p.x,y:p.y,w:SC.w};dsBookObj(SC);banner('คัมภีร์ดาราทมิฬ','ตกลงสู่พื้นพิภพ','#b48cff',2.6,1);pillar(p.x,p.y,'#b48cff',1.6,1.6,0)}
function dsBookObj(sc){const B=S.GX&&S.GX.dsa&&S.GX.dsa.book;if(!B||B.w!==sc.w)return;sc.objs=sc.objs.filter(o=>o.k!=='dsbook');sc.objs.push({k:'dsbook',x:B.x,y:B.y,r:2.2,mc:'#b48cff',lab:'คัมภีร์ดาราทมิฬ',use:dsTake,draw:drawDsBook})}
function dsTake(){const A=S.GX.dsa;if(!A.book)return;A.book=null;SC.objs=SC.objs.filter(o=>o.k!=='dsbook');if(!S.dst)dsGive();else{dsXp(dsNeed(S.dst.g));log('คัมภีร์ดาราทมิฬสั่นพ้องกัน พลังคัมภีร์เพิ่มพูน','gold')}dsFlash(.6,.6);sparks(PL.x,PL.y-1,'#d8c0ff',50,1,6)}
function drawDsBook(o,t){const z=TZ(),X=sx(o.x),b=Math.sin(t*2)*z*.25,Y=sy(o.y)-z*1.6+b;ctx.save();ctx.globalCompositeOperation='lighter';
 const g=ctx.createLinearGradient(0,Y-z*12,0,sy(o.y));g.addColorStop(0,'rgba(180,130,255,0)');g.addColorStop(1,'rgba(180,130,255,.45)');ctx.fillStyle=g;ctx.fillRect(X-z*.9,Y-z*12,z*1.8,sy(o.y)-Y+z*12);
 dsSigil(X,sy(o.y),z*2.2,t*.8,.7,.4,1);glowDot(X,Y,z*2.6,'#9a70ff',.8);for(let i=0;i<8;i++){const a=t*1.5+i*.785;glowDot(X+Math.cos(a)*z*1.6,Y+Math.sin(a)*z*.6,z*.3,'#ffffff',.8)}ctx.restore();
 ctx.save();ctx.translate(X,Y);ctx.fillStyle='#1a0f33';ctx.strokeStyle='#d8c0ff';ctx.lineWidth=1.5;ctx.fillRect(-z*.8,-z*.55,z*1.6,z*1.1);ctx.strokeRect(-z*.8,-z*.55,z*1.6,z*1.1);ctx.beginPath();ctx.moveTo(0,-z*.55);ctx.lineTo(0,z*.55);ctx.stroke();
 ctx.fillStyle='#e8d8ff';ctx.font=`bold ${Math.round(z*.6)}px serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('星',-z*.4,0);ctx.fillText('冥',z*.4,0);ctx.restore()}
{const _r=refreshWorldObjsOf;refreshWorldObjsOf=function(sc){const r=_r(sc);try{if(sc&&sc.kind==='world')dsBookObj(sc)}catch(e){mxErr(e)}return r}}
// ---- v26: altar redrawn: round stepped dais, broken rune obelisks, central monolith, floating constellation and book
drawDsAlt=function(o,t){const z=TZ(),X=sx(o.x),Y=sy(o.y),A=S.GX.dsa,L=A.done?.3:1;ctx.save();
 ctx.fillStyle='rgba(0,0,0,.4)';ctx.beginPath();ctx.ellipse(X,Y+z*.6,z*6.4,z*2.4,0,0,6.283);ctx.fill();
 for(const[rx,ry,y,c,e]of[[6,2.3,0,'#241c33','#3a2f50'],[4.6,1.75,-.7,'#2c2340','#46395f'],[3.2,1.2,-1.35,'#342a4b','#54456f']]){ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(X,Y+z*y+z*.45,z*rx,z*ry,0,0,Math.PI);ctx.lineTo(X-z*rx,Y+z*y);ctx.ellipse(X,Y+z*y,z*rx,z*ry,0,Math.PI,0);ctx.fill();ctx.fillStyle=e;ctx.beginPath();ctx.ellipse(X,Y+z*y,z*rx,z*ry,0,0,6.283);ctx.fill()}
 ctx.save();ctx.globalCompositeOperation='lighter';dsSigil(X,Y-z*1.35,z*3,t*.3,.55*L,.38,1);dsSigil(X,Y,z*5.6,-t*.15,.35*L,.38,1);ctx.restore();
 // broken obelisks around
 for(let i=0;i<6;i++){const a=i/6*6.283+.3,px=X+Math.cos(a)*z*5.2,py=Y+Math.sin(a)*z*1.95,h=z*(2.6+((i*7)%4)*.6),w=z*.75;if(Math.sin(a)<0){}
  ctx.fillStyle='#1c1528';ctx.beginPath();ctx.moveTo(px-w,py);ctx.lineTo(px-w*.8,py-h);ctx.lineTo(px+w*.2,py-h-z*.4*((i%2)+.3));ctx.lineTo(px+w*.8,py-h*.92);ctx.lineTo(px+w,py);ctx.closePath();ctx.fill();ctx.strokeStyle='#3e3158';ctx.lineWidth=1;ctx.stroke();
  ctx.save();ctx.globalCompositeOperation='lighter';ctx.fillStyle=`rgba(255,110,230,${(.45+.35*Math.sin(t*2+i))*L})`;ctx.font=`${Math.round(z*.55)}px serif`;ctx.textAlign='center';ctx.fillText('辰宿列張'[i%4],px,py-h*.55);ctx.restore()}
 // central monolith
 const mh=z*4.2,mw=z*1.15,my=Y-z*1.35;const g=ctx.createLinearGradient(X-mw,0,X+mw,0);g.addColorStop(0,'#2a2140');g.addColorStop(.5,'#3c3058');g.addColorStop(1,'#1d162c');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(X-mw,my);ctx.lineTo(X-mw*.85,my-mh);ctx.lineTo(X,my-mh-z*.6);ctx.lineTo(X+mw*.85,my-mh);ctx.lineTo(X+mw,my);ctx.closePath();ctx.fill();ctx.strokeStyle='#5a4a80';ctx.lineWidth=1.2;ctx.stroke();
 ctx.save();ctx.globalCompositeOperation='lighter';ctx.shadowColor='#b48cff';ctx.shadowBlur=z*.8;ctx.fillStyle=`rgba(210,170,255,${(.75+.25*Math.sin(t*3))*L})`;ctx.font=`bold ${Math.round(z*1.2)}px serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('星',X,my-mh*.55);ctx.shadowBlur=0;
 ctx.strokeStyle=`rgba(200,150,255,${.6*L})`;ctx.lineWidth=1;for(let k=0;k<4;k++){ctx.beginPath();ctx.moveTo(X-mw*.6,my-z*.4-k*z*.35);ctx.lineTo(X+mw*.6,my-z*.4-k*z*.35);ctx.stroke()}
 if(!A.done){// constellation + book hovering above
  const cy=my-mh-z*3.2+Math.sin(t*1.6)*z*.25,pts=[[-3,.6],[-2,-.6],[-.8,-.2],[0,-1.2],[.9,-.3],[2.1,-.8],[3,.5]];ctx.strokeStyle='rgba(220,200,255,.55)';ctx.lineWidth=1.2;ctx.beginPath();pts.forEach((p,i)=>{const x=X+p[0]*z,y=cy-z*1.6+p[1]*z;i?ctx.lineTo(x,y):ctx.moveTo(x,y)});ctx.stroke();pts.forEach((p,i)=>{glowDot(X+p[0]*z,cy-z*1.6+p[1]*z,z*.5,'#c8a8ff',.9);dsStar(X+p[0]*z,cy-z*1.6+p[1]*z,z*.32,1,t)});
  const lg=ctx.createLinearGradient(0,cy,0,my-mh);lg.addColorStop(0,'rgba(180,130,255,.6)');lg.addColorStop(1,'rgba(180,130,255,0)');ctx.fillStyle=lg;ctx.fillRect(X-z*.7,cy,z*1.4,my-mh-cy);
  glowDot(X,cy,z*2.4,'#9a70ff',.85);ctx.restore();ctx.save();ctx.translate(X,cy);ctx.fillStyle='#1a0f33';ctx.strokeStyle='#d8c0ff';ctx.lineWidth=1.5;ctx.fillRect(-z*.8,-z*.55,z*1.6,z*1.1);ctx.strokeRect(-z*.8,-z*.55,z*1.6,z*1.1);ctx.beginPath();ctx.moveTo(0,-z*.55);ctx.lineTo(0,z*.55);ctx.stroke();ctx.fillStyle='#e8d8ff';ctx.font=`bold ${Math.round(z*.6)}px serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('星',-z*.4,0);ctx.fillText('冥',z*.4,0)}
 ctx.restore();ctx.restore()};

// v27: altar rumours are their own tavern topic (Kao): on the altar's star always (direction), elsewhere in the galaxy realm 35% per day
function dsaRumor(st){if(!S.GX||S.p.r<GAL_R)return null;const A=dsaSpot();if(!A)return null;const cs=SC&&(SC.star||(isSW(SC.w)?swStar(SC.w):null))||curStar(),g=galById(A.gal),s=galFind(A.star);if(!g||!s)return null;
 if(A.done)return cs&&cs.id===A.star?'แท่นหินดาราทมิฬดับแสงไปแล้ว มีผู้ปราบเทพมารที่เฝ้าอยู่และนำคัมภีร์ไป':null;
 if(cs&&cs.id===A.star&&!cs.inner&&st){const p=dsaPlace(SC),w=`ทาง${dirTH(p.x-st.x,p.y-st.y)} ห่างไปราว ${Math.round(hyp(p.x-st.x,p.y-st.y))} ลี้`;return pick([`${w} มีแท่นหินโบราณสลักกลุ่มดาว คืนเดือนมืดจะเห็นแสงม่วงลอยอยู่เหนือมัน ว่ากันว่ามีเทพมารถือเปลวไฟเฝ้าคัมภีร์อยู่`,`ชาวบ้านไม่กล้าเข้าใกล้แท่นหิน${w} ใครแตะคัมภีร์บนนั้น เทพมารดาราทมิฬจะตื่นขึ้น`])}
 if(!cs||Math.random()>.35)return null;
 return pick([`ตำนานเล่าว่าใน${g.name} (${GT[g.t||0].n}) มีดาวชื่อ${s.name} บนนั้นมีแท่นหินที่เก็บคัมภีร์ดาราทมิฬไว้`,`นักพเนจรจาก${g.name}เล่าว่าบน${s.name} มีเทพมารดาราทมิฬเฝ้าคัมภีร์บำเพ็ญที่เติบโตได้ไม่สิ้นสุด`,`ผู้อาวุโสกระซิบว่า ใครได้คัมภีร์จากแท่นหินบน${s.name}แห่ง${g.name} จะบำเพ็ญได้ถึงขั้นเหนือเส้นทางสวรรค์`])}
{const _it=innTopics;innTopics=function(st){const o=_it.apply(this,arguments);try{const r=dsaRumor(st);if(r)o.push({q:'แท่นหินดาราทมิฬ',a:r,rare:1})}catch(e){mxErr(e)}return o}}
