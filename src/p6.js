// ═════════════ update
let joyV=[0,0],repathT=0,interT=null;
function update(dt){S.t+=dt;PS=pst();const p=S.p;
 if(S.t-S.lastDay>=DAY){S.lastDay+=DAY;newDay()}nightTick(dt);daoTick(dt);outerTick(dt);
 let mx=0,my=0;if(keys.has('a')||keys.has('arrowleft'))mx--;if(keys.has('d')||keys.has('arrowright'))mx++;if(keys.has('w')||keys.has('arrowup'))my--;if(keys.has('s')||keys.has('arrowdown'))my++;
 mx+=joyV[0];my+=joyV[1];if(typeof bmhAim==='function'&&bmhAim(mx,my,dt)){mx=0;my=0}PL.lock=(PL.lock||0)-dt;if(PL.lock>0){mx=0;my=0}
 medStep(dt);SHAKE*=Math.pow(.015,dt);
 if(TRIB&&(mx||my))PL.med=false;
 if(mx||my){PL.path=null;PL.target=null;PL.pend=null;PL.dest=null;PL.med=false}
 else if(PL.target&&!PL.target.dead){const e=PL.target,d=hyp(e.x-PL.x,e.y-PL.y);if(d<1.5){basicAttack()}else{repathT-=dt;if(repathT<=0||!PL.path){repathT=.4;PL.path=findPath(SC,PL.x,PL.y,e.x,e.y,1500)}}}
 if(PL.target&&PL.target.dead)PL.target=null;
 if(!(mx||my)&&PL.path&&PL.path.length){const n=PL.path[0],dx=n.x-PL.x,dy=n.y-PL.y,d=hyp(dx,dy);if(d<.18+PS.spd*dt*mvMul()*(SC.lz?2.6:1.2)){PL.path.shift();if(!PL.path.length){PL.path=null;contTrip();if(!PL.path&&PL.pend){const o=PL.pend;PL.pend=null;if(hyp(o.x-PL.x,o.y-PL.y)<(o.r||1.3)+1)interact(o)}}}else{mx=dx/d;my=dy/d}}
 const ml=hyp(mx,my);PL.moving=false;PL.vx=0;PL.vy=0;
 if(ml>0&&p.hp>0){const k=Math.min(1,ml)/ml,sp=PS.spd*tileSpd(SC,PL.x,PL.y)*(p.inj>S.t?.85:1)*mvMul()*dt*tribDrag();PL.vx=mx*k*PS.spd;PL.vy=my*k*PS.spd;PL.face=[mx/ml,my/ml];const ns=Math.max(1,Math.ceil(sp/.35));PL.moving=false;for(let i=0;i<ns;i++)if(moveEnt(PL,mx*k*sp/ns,my*k*sp/ns))PL.moving=true;else break;if(PL.moving)PL.anim+=dt*8}
 PL.atkCd-=dt;PL.invul-=dt;PL.swing-=dt;PL.hurtT-=dt;for(const k in PL.cds)PL.cds[k]-=dt;
 // regen & cultivation
 const fight=SC.foes.some(e=>!e.dead&&e.aggro&&hyp(e.x-PL.x,e.y-PL.y)<9);
 p.sp=Math.min(PS.msp,p.sp+(PL.med?16:7)*dt*(1+PS.A.spr));
 if(!TRIB&&(!fight||PL.med))p.hp=Math.min(PS.mhp,p.hp+PS.mhp*(PL.med?.06*(1+PS.A.medheal)*(1+wayLv('life')*.02):.012)*dt);else if(PS.A.regen)p.hp=Math.min(PS.mhp,p.hp+PS.mhp*PS.A.regen*dt);
 if(PL.med)artXp('cult',dt*2*medMul());if(p.shield>0&&S.t>p.shieldT)bellBreak();
 if(PL.med&&fight&&SC.foes.some(e=>!e.dead&&e.aggro&&hyp(e.x-PL.x,e.y-PL.y)<4.5)){PL.med=false;toast('ถูกรบกวนขณะนั่งสมาธิ','war')}
 if(!p.full)gainQi(qiRate()*dt*(PL.med?1:.1));
 if(PL.orbit){const O=PL.orbit;O.t-=dt;O.a+=dt*7;for(let i=0;i<4;i++){const a=O.a+i*1.57,x=PL.x+Math.cos(a)*1.5,y=PL.y+Math.sin(a)*1.5;for(const e of SC.foes){if(e.dead||hyp(e.x-x,e.y-y)>.8)continue;const lt=O.hit.get(e)||0;if(S.t-lt>.45){O.hit.set(e,S.t);hurtFoe(e,O.m,O.el)}}}if(O.t<=0)PL.orbit=null}
 if(TRIB)tribStep(dt);
 // foes
 for(const e of SC.foes)if(!e.dead)foeAI(e,dt);
 SC.foes=SC.foes.filter(e=>!e.dead||false);
 // projectiles
 for(const b of SC.proj){b.life-=dt;const nx=b.x+b.vx*dt,ny=b.y+b.vy*dt;if(!walkable(SC,nx,ny)&&SC.kind!=='world'){b.life=0;continue}b.x=nx;b.y=ny;
  if(b.mine){for(const e of SC.foes){if(e.dead||b.hit.has(e))continue;if(hyp(e.x-b.x,e.y-b.y)<.7){b.hit.add(e);hurtFoe(e,b.m,b.el);if(b.hit.size>=(b.pierce||1))b.life=0}}}
  else if(hyp(PL.x-b.x,PL.y-b.y)<.55){hurtMe(b.src,b.m);b.life=0}}
 SC.proj=SC.proj.filter(b=>b.life>0);
 for(const f of SC.fx.slice()){f.t+=dt;if(f.k==='pt'){f.x+=f.vx*dt;f.y+=f.vy*dt;f.vx*=.9;f.vy*=.9}if(f.k==='petal'){f.x+=f.vx*dt;f.y+=f.vy*dt;f.vx*=.94;f.vy+=4*dt;f.a+=dt*6}
  if(f.t>=0&&f.upd&&f.t<f.T)f.upd(f,dt);if(f.end&&f.t>=f.T&&!f.ended){f.ended=1;f.end(f)}
  if(f.k==='zone'){f.tick-=dt;if(f.tick<=0){f.tick=.5;for(const e of SC.foes)if(!e.dead&&hyp(e.x-f.x,e.y-f.y)<f.r)hurtFoe(e,f.m*.45,f.el)}}
  if((f.k==='tele'||f.k==='slam')&&f.t>=f.T&&!f.done){f.done=1;f.hit()}}
 SC.fx=SC.fx.filter(f=>f.t<f.T);
 if(SC.kind==='world')worldSpawn(dt);
 for(const n of SC.npcs)npcStep(n,dt);
 // auto exits & pickups
 if(SC.kind==='city'||SC.kind==='sect'){if(!TRIB&&SC.t[(PL.y|0)*SC.W+(PL.x|0)]===8&&!SC.foes.some(e=>e.raid&&!e.dead)){if(SC.massacre){SC.ref.rep=0;log(`ท่านหนีออกจาก${SC.ref.name}ทิ้งไว้แต่ซากศพ`,'war')}leaveSettle();return}}
 for(const it of SC.items.slice())if((it.k==='herb'||it.k==='ore')&&hyp(it.x-PL.x,it.y-PL.y)<.8){if(it.site)siteGather(it);else gather(it)}
 interT=nearInter()}
function foeAI(e,dt){e.cd-=dt;e.flash-=dt;e.f+=dt*(e.moving?8:2);e.sk-=dt;const dx=PL.x-e.x,dy=PL.y-e.y,d=hyp(dx,dy),gap=PS.r-e.r;let mx=0,my=0;
 if(e.burn){e.burn.t-=dt;e.burn.acc=(e.burn.acc||0)+e.burn.d*dt;e.hp-=e.burn.d*dt;if(e.burn.acc>e.mhp*.02||e.burn.t<=0){num(e.x,e.y-.6,e.burn.acc,'#ff9a4a');e.burn.acc=0}if(R()<dt*6)sparks(e.x,e.y-.3,'#ff7a3a',1,1,1.5);if(e.burn.t<=0)e.burn=null;if(e.hp<=0){killFoe(e);return}}
 if(e.stun>0){e.stun-=dt;e.frozen=Math.max(0,(e.frozen||0)-dt);e.moving=false;return}
 if(e.dem&&demAI(e,dt))return;
 const scared=e.civ||(gap>=2&&!e.boss&&!e.lord&&!e.raid&&!e.bounty&&!e.king&&!e.dem);
 if(scared&&d<7){mx=-dx/d;my=-dy/d;e.aggro=false;if(!e.yell){e.yell=1;floatTxt(e.x,e.y-1,e.civ?pick(['ช่วยด้วย!','หนีเร็ว!','ไว้ชีวิตข้าเถิด!']):'หวาดกลัว!','#c9a6ff')}}
 else{if(!e.aggro&&d<(e.T.hum?6:5)&&gap<1&&S.p.hp>0&&!(SC.kind==='world'&&nearSafe(e.x,e.y)))e.aggro=true;
  if(e.aggro&&SC.kind==='world'&&hyp(e.x-e.hx,e.y-e.hy)>18){e.aggro=false;e.home=1}
  if(e.aggro&&S.p.hp>0){const rng=e.rng;
   if(e.T.rng||e.lord){if(d>rng-.5){mx=dx/d;my=dy/d}else if(d<rng-2.5){mx=-dx/d;my=-dy/d}
    if(d<rng+1.5&&e.cd<=0){e.cd=e.lord?1.4:1.9;const v=e.lord?9:7.5;SC.proj.push({x:e.x,y:e.y-.3,vx:dx/d*v,vy:dy/d*v,life:1.2,m:e.lord?1.3:1.1,src:e,c:e.lord?rCol(e.r):'#ff7a5a'})}}
   if(!e.T.rng||e.lord){if(d>1.1){mx=dx/d;my=dy/d}if(d<1.35&&e.cd<=0){e.cd=1.15;e.lunge=.15;hurtMe(e,1)}}
   if((e.boss||e.lord||e.chief||e.king)&&e.sk<=0){e.sk=e.lord?5:e.king?4.5:6.5;const x=PL.x,y=PL.y;SC.fx.push({k:'slam',x,y,r:2.2,t:0,T:1,c:'#ff5a3a',hit:()=>{fxRing(x,y,'#ff7a5a',2.2);if(hyp(PL.x-x,PL.y-y)<2.2)hurtMe(e,2.4)}})}}
  else{e.wt-=dt;if(e.home||e.wt<=0){if(e.home&&hyp(e.x-e.hx,e.y-e.hy)<1){e.home=0;e.hp=e.mhp}e.wt=2+R()*3;const a=R()*6.28;e.tx=e.home?e.hx:e.hx+Math.cos(a)*3;e.ty=e.home?e.hy:e.hy+Math.sin(a)*3}
   if(e.tx!==undefined){const ex=e.tx-e.x,ey=e.ty-e.y,ed=hyp(ex,ey);if(ed>.3){mx=ex/ed*.5;my=ey/ed*.5}}}}
 e.lunge=(e.lunge||0)-dt;
 if(mx||my){const sp=e.spd*dt*(e.aggro?1:.6)*(scared?1.2:1);
  if(e.aggro&&e.path&&e.path.length){const n=e.path[0],nx=n.x-e.x,ny=n.y-e.y,nd=hyp(nx,ny);if(nd<.25)e.path.shift();else{mx=nx/nd;my=ny/nd}}
  e.moving=moveEnt(e,mx*sp,my*sp,.3);if(!e.moving&&e.aggro){e.rp=(e.rp||0)-dt;if(e.rp<=0){e.rp=.8;e.path=findPath(SC,e.x,e.y,PL.x,PL.y,700)}}else if(e.path&&!e.path.length)e.path=null;
  if(mx)e.fl=mx<0}else e.moving=false}
function nearSafe(x,y){return SC.objs.some(o=>(o.k==='city'||o.k==='sect')&&hyp(o.x-x,o.y-y)<6)}
// travel speed: the menu setting (S.mvx) and auto-travel on the overworld with no enemies in pursuit
const MVX=[1,1.5,2,3];function mvMul(){return(S.mvx||1)*(PL.ride&&SC.lz&&SC.walk[(PL.y|0)*SC.W+(PL.x|0)]!==2?1.7:1)*(PL.dest&&SC.lz&&!SC.foes.some(e=>e.aggro&&!e.dead)?1.8:1)}
// 御劍 sword riding (from แก่นทอง, overworld only): faster on land and able to cross mountain ranges
function toggleRide(){if(!PL.ride){if(S.p.r<SEA_R){toast(`ต้องถึงขั้น${REALM[SEA_R].n}จึงจะขี่กระบี่เหาะได้`,'war');return}if(!SC||!SC.lz){toast('ขี่กระบี่ได้เฉพาะบนแผนที่โลก','war');return}
  PL.ride=true;PL.med=false;sparks(PL.x,PL.y,rCol(S.p.r),16,1,2.5);toast('御劍 ขี่กระบี่เหาะ · เร็วขึ้นและบินข้ามภูเขาได้','gold')}
 else{const v=SC.lz?SC.walk[(PL.y|0)*SC.W+(PL.x|0)]:1;if(v===3){toast('ลงจอดบนพื้นราบก่อน','war');return}PL.ride=false;if(SC.lz&&v===1&&PL.path){PL.path=null;contTrip()}toast('ลงจากกระบี่','')}updSkbar()}
function contTrip(){if(PL.dest&&SC.lz&&hyp(PL.dest.x-PL.x,PL.dest.y-PL.y)>2.5){const np=findPath(SC,PL.x,PL.y,PL.dest.x,PL.dest.y,400000);if(np.length>3){PL.path=np;return}}PL.dest=null}
function worldSpawn(dt){SC.spT=(SC.spT||0)-dt;if(SC.spT>0)return;SC.spT=1.1;const w=SC.w;if(w==='IW'&&(!S.iw||S.iw.ph<1))return;
 SC.foes=SC.foes.filter(e=>e.bounty||hyp(e.x-PL.x,e.y-PL.y)<30);
 const n=SC.foes.filter(e=>hyp(e.x-PL.x,e.y-PL.y)<20).length;
 if(n<9)for(let k=0;k<12;k++){const a=R()*6.28,d=11+R()*7,x=PL.x+Math.cos(a)*d,y=PL.y+Math.sin(a)*d;if(!canAt(SC,x,y,.3)||nearSafe(x,y)||hyp(x-S.W[w].plat.x,y-S.W[w].plat.y)<4)continue;const sea=SC.walk[(y|0)*SC.W+(x|0)]===2;if(sea&&R()<.4||SC.walk[(y|0)*SC.W+(x|0)]===3)continue;
  const L=clamp(zoneL(w,x,y)+ri(-2,2),WD[w].L0,wcap(w)),T=pick(sea?SEAFOE[w]:FOE[w]);const cnt=R()<.3?2:1;for(let i=0;i<cnt;i++){const e=mkFoe(L,w,x+i*.8,y,{T});if(sea)e.sea=1;SC.foes.push(e)}break}
 lairStep();SC.items=SC.items.filter(it=>hyp(it.x-PL.x,it.y-PL.y)<30);
 if(SC.items.filter(i=>i.k==='ore').length<4)for(let k=0;k<10;k++){const a=R()*6.28,d=7+R()*14,x=PL.x+Math.cos(a)*d,y=PL.y+Math.sin(a)*d;if(!canAt(SC,x,y,.2)||nearSafe(x,y)||SC.walk[(y|0)*SC.W+(x|0)]!==1)continue;const tv=SC.t[(y|0)*SC.W+(x|0)];if(tv!==5&&tv!==8&&R()<.7)continue;SC.items.push({k:'ore',x,y,L:zoneL(w,x,y)});break}
 if(SC.items.filter(i=>i.k==='herb').length<7)for(let k=0;k<10;k++){const a=R()*6.28,d=6+R()*14,x=PL.x+Math.cos(a)*d,y=PL.y+Math.sin(a)*d;if(!canAt(SC,x,y,.2)||nearSafe(x,y)||SC.walk[(y|0)*SC.W+(x|0)]!==1)continue;SC.items.push({k:'herb',x,y,L:zoneL(w,x,y)});break}
 for(const q of S.q)if(q.k==='bounty'&&q.w===w&&!q.done&&!SC.foes.some(e=>e.bounty===q.id)&&hyp(q.x-PL.x,q.y-PL.y)<22){const p=nearWalk(SC,q.x,q.y);SC.foes.push(mkFoe(q.L,w,p.x,p.y,{chief:1,bounty:q.id,name:q.nm,T:{n:q.nm,sp:'man',hum:1,hp:1.3,at:1.1,df:1.1}}))}}
function gather(it){SC.items=SC.items.filter(x=>x!==it);const[r,s]=rsOf(it.L),g=matTier(it.L);if(it.k==='ore'){const n=(R()<.25?2:1)*RMd();addMat('o',g,n);floatTxt(it.x,it.y-.6,`+${matName('o',g)} ×${n}`,GRD[g].c);sparks(it.x,it.y,'#ffd27a',8,1,2);dirty=1;return}
 const h=Math.round(3*V(r)*(1+s*.1)*RMd());S.res.h+=h;const n=(R()<.3?2:1)*RMd();addMat('h',g,n);floatTxt(it.x,it.y-.6,`+${matName('h',g)} ×${n}`,GRD[g].c);for(const q of S.q)if(q.k==='herb'&&q.w===SC.w)qProg(q,1);dirty=1}
function npcStep(n,dt){n.t+=dt;if(n.guard||!n.walk)return;const dx=n.tx-n.x,dy=n.ty-n.y,d=hyp(dx,dy);
 if(d<.2||n.stuck>1.5){n.stuck=0;if(R()<.02||d>=.2){const p=freeTileR(SC);if(p){n.tx=p.x;n.ty=p.y}}return}
 const sp=1.2*dt;if(!moveEnt(n,dx/d*sp,dy/d*sp,.25))n.stuck=(n.stuck||0)+dt;n.fl=dx<0;n.mv=1}
function freeTileR(sc){for(let k=0;k<60;k++){const x=2+Math.floor(R()*(sc.W-4)),y=2+Math.floor(R()*(sc.H-4));if(walkable(sc,x,y)&&sc.t[y*sc.W+x]!==8)return{x:x+.5,y:y+.5}}return null}
// ═════════════ interaction
function interLabel(o){if(o.lab)return o.lab;const B=o.b&&BLD[o.b];switch(o.k){case'pool':return'บ่อชำระล้างรากวิญญาณ';case'iwcore':return'แก่นโลกภายใน';case'city':return`เข้า${o.ref.name}`;case'sect':return`เข้า${o.ref.name}`;case'site':return`${o.ref.name} (${GRD[matTier(o.ref.L)].n})`;case'dun':return`สำรวจ${o.ref.name} (${rShort(...rsOf(o.ref.L))})`;case'plat':return'แท่นเหินฟ้า';
 case'door':{const st=SC.ref;if(!st||!st.b)return'';const lv=st.b[o.b]||0;return lv?`เข้า${B.n}`:`ที่ดินว่าง · สร้าง${B.n}`}case'array':return'ค่ายกลเคลื่อนย้าย';case'board':return'ป้ายประกาศภารกิจ';case'exit':return o.portal?'ประตูมิติ · ออกไปข้างนอก':'ออกจากเมือง';
 case'chest':return'เปิดหีบสมบัติ';case'npc':return`คุยกับ${o.ref.name}`}return''}
function nearInter(){let b=null,bd=1e9;for(const o of SC.objs){const d=hyp(o.x-PL.x,o.y-PL.y);if(d<o.r&&d<bd){bd=d;b=o}}
 for(const it of SC.items)if(it.k==='chest'){const d=hyp(it.x-PL.x,it.y-PL.y);if(d<1.3&&d<bd){bd=d;b=it}}
 if(!b)for(const n of SC.npcs){const d=hyp(n.x-PL.x,n.y-PL.y);if(d<1.1&&d<bd){bd=d;b={k:'npc',ref:n,x:n.x,y:n.y,r:1.1}}}return b}
const TALK=['ได้ยินว่าทางตะวันออกมีมิติลับเพิ่งเปิด สมบัติล้นหลามเชียว','อย่าไปแหยมกับผู้ที่ขอบเขตสูงกว่าเจ้าสักขั้นเดียว แค่แรงกดดันก็ทำให้ขยับไม่ได้แล้ว','เจ้าเมืองของเราเก่งกาจนัก ไม่มีใครกล้าท้าประลองมาหลายปี','สมุนไพรในป่าลึกมีพลังวิญญาณเข้มข้นกว่า แต่ก็มีอสูรดุร้ายเฝ้าอยู่','ยาทะลวงขอบเขตต้องใช้แก่นอสูรเป็นตัวยาหลัก','ข้าเห็นแสงฟ้าผ่าที่ภูเขาเมื่อคืน คงมีผู้ฝึกตนกำลังฝ่าทัณฑ์สวรรค์','ว่ากันว่าเหนือภพมนุษย์ยังมีแดนเซียน และเหนือแดนเซียนยังมีแดนเทพ','ใครถือครองหลายเมืองจะถูกนิกายมารหมายหัว ต้องคอยกลับไปปกป้อง'];
function interact(o){if(!o)return;if(o.use){o.use(o);return}switch(o.k){
 case'city':case'sect':goSettle(o.ref);break;
 case'dun':openDun(o.ref);break;case'site':openSite(o.ref);break;case'pool':openPool();break;case'iwcore':openIW();break;case'plat':openPlat();break;
 case'door':openBld(o.b);break;case'array':openArray();break;case'board':openBoard();break;
 case'exit':if(SC.kind==='inner')leaveInner();else if(SC.kind==='star')leaveStar();else if(SC.kind==='dun')leaveDun();else if(SC.kind==='arena'){}else leaveSettle();break;
 case'chest':openChest(o);break;
 case'npc':{const n=o.ref;floatTxt(n.x,n.y-1.4,n.guard?(here()&&here().own?'คารวะท่านเจ้าเมือง!':'ระวังตัวนอกกำแพงด้วย'):pick(TALK),'#e7eee4');break}}}

// ═════════════ modal UI
function modal(h,wide){const o=$('#ovl');o.innerHTML=`<div class="ov" style="${wide?'width:min(720px,100%)':''}"><button class="x" data-a="close">✕</button>${h}</div>`;o.hidden=false;ovlOpen=true}
function closeModal(){$('#ovl').hidden=true;$('#ovl').innerHTML='';ovlOpen=false}
const headH=(g,t,sub,c)=>`<div class="tt"><span class="seal" style="${c?'background:'+c:''}">${g}</span><div><h1 style="font-size:24px">${t}<small>${sub||''}</small></h1></div></div>`;
function dangerH(r,s){const L=Lof(r,s),g=r-PS.r;let t,c;if(g>=1){t='อันตรายถึงชีวิต · สูงกว่าท่าน '+g+' ขอบเขต';c='#ff6a55'}else if(g<=-2){t='ต่ำกว่าท่านมาก';c='#8ea69c'}else if(L>PS.L+3){t='แข็งแกร่งกว่าท่าน';c='#ffb35c'}else if(L<PS.L-3){t='อ่อนกว่าท่าน';c='#7fe0a0'}else{t='สูสี';c='#e6bd63'}return`<span style="color:${c}">${t}</span>`}
function openDun(d){const[r,s]=rsOf(d.L+2);modal(headH(d.kind==='rift'?'秘':'洞',d.name,`${d.kind==='rift'?'มิติลับ':'ถ้ำโบราณ'} · จะปิดลงในวันที่ ${d.exp}`,d.kind==='rift'?'#7a4ad0':'#6a5a40')+
 `<p>ผู้พิทักษ์ขอบเขต <b style="color:${rCol(r)}">${rName(r,s)}</b> · ${dangerH(r,s)}</p><p>ด้านในเต็มไปด้วยอสูร ผู้พิทักษ์เฝ้าหีบสมบัติอยู่ส่วนลึกสุด ${d.kind==='rift'?'มิติลับให้ของล้ำค่ากว่าถ้ำ':''} · ออกได้ทุกเมื่อที่ประตูมิติทางเข้า</p><button class="go" data-a="dun:${d.id}">เข้าสำรวจ</button>`)}
function openPlat(){if(isSW(SC.w)){openStarPlat();return}if(SC.w==='IW'){openIW();return}const p=S.p,ready=p.r>=1&&p.s>=STG&&p.full&&needPlat();let h=headH('昇','แท่นเหินฟ้า','สถานที่ที่ฟ้าดินบางที่สุดในโลกนี้','#9a90b0')+`<p>ผู้ที่ทะลวงสู่<b>${REALM[ASC_I].n}</b>หรือ<b>${REALM[ASC_G].n}</b>ต้องฝ่าทัณฑ์ ณ แท่นนี้ แล้วร่างจะเหินขึ้นสู่ภพที่สูงกว่า</p>`;
 if(ready)h+=`<button class="go" data-a="brk">เริ่มทะลวงและเหินฟ้า (โอกาส ${Math.round(brkChance()*100)}%)</button>`;
 const ws=WS.filter(w=>S.unlocked[w]&&WS.indexOf(w)>WS.indexOf(SC.w));if(ws.length)h+=`<h3>เดินทางข้ามภพ</h3><div class="acts">${ws.map(w=>`<button class="act" data-a="gow:${w}"><span class="g">${WD[w].g}</span><span><b>${WD[w].n}</b><small>เดินทางผ่านแท่นเหินฟ้า</small></span></button>`).join('')}</div>`;
 else if(!ready)h+=`<p class="note">ขอบเขตของท่านยังไม่ถึงเวลา กลับมาเมื่อบำเพ็ญถึง${REALM[ASC_I-1].n} ขั้นเก้า และปราณเต็มเปี่ยม</p>`;h+=outerPlatH();modal(h)}
function bOwnRow(st,k){const lv=st.b[k]||0,c=bUpCost(k,lv,sR(st)),B=BLD[k];return`<div class="it"><span class="g">${B.g}</span><div><b>${B.n} <span class="sub">ระดับ ${lv}/${BMAX}</span></b><small>${B.d}</small></div><div class="bs">${lv>=BMAX?'<span class="sub">สูงสุด</span>':`<button class="sbtn ${afford(c)?'hot':'dis'}" data-a="bup:${k}">${lv?'ยกระดับ':'สร้าง'}</button>`}<span style="grid-column:1/-1">${lv>=BMAX?'':costH(c)}</span></div></div>`}
function openBld(k){const st=SC.ref,lv=st.b[k]||0,B=BLD[k],own=st.own,mem=S.p.member===st.id;
 if(!lv){if(own)modal(headH(B.g,B.n,'ที่ดินว่างในสำนักของท่าน')+bOwnRow(st,k));else toast('ที่ดินว่าง','');return}
 let h=headH(B.g,B.n,`${st.name} · ระดับ ${lv}`,B.roof);const r=pr();if(k==='qiarr')h+=arrShopH(isSW(st.w)?(s=>s.t>=7?5:s.t>=6?4:s.t>=3?3:Math.max(1,s.t))(swStar(st.w)):{m:0,i:1,g:2}[st.w]||0);
 switch(k){
 case'mansion':case'hall':{const L=st.lord,t=k==='mansion'?'เจ้าเมือง':'เจ้าสำนัก';
  if(own){const i=stInc(st);h+=`<p>ท่านคือ${t}แห่ง${st.name} · รายได้ต่อวัน ${costH(i)}${st.kind==='sect'?` · ศิษย์ ${st.disc||0}/${discCap(st)} คน`:''}</p>`;
   const rd=(S.raids||[]).find(x=>x.sid===st.id);if(rd)h+=`<p class="warnt">กำลังถูก${rd.name}บุก (${rName(...rsOf(rd.L))}) · กำจัดผู้บุกรุกในเขตนี้ให้หมด</p>`;
   if(st.kind==='sect'){const c=Math.round(30*V(sR(st))),n=Math.min(5,discCap(st)-(st.disc||0));h+=`<div class="acts" style="margin-bottom:8px"><button class="act ${n>0&&S.res.s>=c?'':'dis'}" data-a="recruit:1"><span class="g">徒</span><span><b>รับศิษย์ 1 คน</b><small>${costH({s:c})} · ศิษย์ละ +3% ผลผลิต</small></span></button><button class="act ${n>=5&&S.res.s>=c*5?'':'dis'}" data-a="recruit:5"><span class="g">徒</span><span><b>รับศิษย์ 5 คน</b><small>${costH({s:c*5})}</small></span></button></div>`}
   h+=`<h3>อาคารทั้งหมด</h3><div class="shop">${(st.kind==='city'?CITY_B:SECT_B).map(b=>bOwnRow(st,b)).join('')}</div>`;break}
  h+=`<div class="card"><div class="sub">${t}</div><div class="realm" style="color:${rCol(L.r)}">${esc(L.name)}</div><div>${rName(L.r,L.s)} · ${dangerH(L.r,L.s)}</div><div class="sub">ชื่อเสียงของท่านที่นี่ ${Math.round(st.rep)}/100${mem?' · ท่านเป็นศิษย์สำนักนี้ คุณูปการ '+S.p.contrib:''}</div></div>`;
  const app=st.rep>=80&&PS.L>Lof(L.r,L.s),gc=Math.round(25*V(Math.max(1,L.r)));
  h+=`<div class="acts" style="margin-top:10px"><button class="act hot" data-a="duel"><span class="g">斗</span><span><b>ท้าประลอง</b><small>ชนะแล้วขึ้นเป็น${t}</small></span></button>
   <button class="act ${app?'hot':'dis'}" data-a="appoint"><span class="g">印</span><span><b>ขอรับตำแหน่ง</b><small>ชื่อเสียง 80+ และขอบเขตสูงกว่า${t}</small></span></button>
   <button class="act ${S.res.s>=gc?'':'dis'}" data-a="gift"><span class="g">禮</span><span><b>มอบของกำนัล</b><small>${costH({s:gc})} · ชื่อเสียง +5</small></span></button>
   <button class="act ${S.p.r>=1?'':'dis'}" data-a="askevil" style="border-color:#7a1020"><span class="g" style="color:#ff5a6a">魔</span><span><b>บุกสังหาร (วิถีมาร)</b><small>ฆ่าผู้คนจน${t}ออกมา แล้วยึดด้วยกำลัง</small></span></button>`;
  if(st.kind==='sect'){if(mem)h+=`<button class="act" data-a="leave"><span class="g">離</span><span><b>ออกจากสำนัก</b><small>เสียคุณูปการทั้งหมด</small></span></button>`;
   else h+=`<button class="act ${S.p.r>=1&&!S.p.member&&!myFounded()?'':'dis'}" data-a="join"><span class="g">入</span><span><b>ขอเข้าร่วมสำนัก</b><small>${S.p.member?'ต้องออกจากสำนักเดิมก่อน':myFounded()?'ท่านมีสำนักของตนแล้ว':'ได้คุณูปการแลกวิชา · บำเพ็ญที่นี่เร็วขึ้น'}</small></span></button>`}
  h+=`</div>`;break}
 case'market':{const ph=Math.round(6*V(r)),pq=Math.round(45*V(r)),pw=Math.round(20*V(r));
  h+=`<div class="acts"><button class="act" data-a="buy:heal:1"><span class="g">丹</span><span><b>ยาฟื้นโลหิต ×1</b><small>${costH({s:ph})} · ฟื้น 50%</small></span></button><button class="act" data-a="buy:heal:5"><span class="g">丹</span><span><b>ยาฟื้นโลหิต ×5</b><small>${costH({s:ph*5})}</small></span></button>
  <button class="act" data-a="buy:qi:1"><span class="g">氣</span><span><b>ยารวมปราณ</b><small>${costH({s:pq})} · ปราณ +25% ของขั้น</small></span></button><button class="act" data-a="buy:warp:1"><span class="g">符</span><span><b>ยันต์วาร์ปกลับเมือง</b><small>${costH({s:pw})} · มีอยู่ ${S.pill.warp||0}</small></span></button>
  <button class="act" data-a="qty:buy:heal"><span class="g">丹</span><span><b>ยาฟื้นโลหิต · กำหนดจำนวน</b><small>ใส่จำนวนที่ต้องการ</small></span></button><button class="act" data-a="qty:buy:qi"><span class="g">氣</span><span><b>ยารวมปราณ · กำหนดจำนวน</b><small>ใส่จำนวนที่ต้องการ</small></span></button><button class="act" data-a="qty:buy:warp"><span class="g">符</span><span><b>ยันต์วาร์ป · กำหนดจำนวน</b><small>ใส่จำนวนที่ต้องการ</small></span></button>
  <button class="act ${S.res.c?'':'dis'}" data-a="sell:c"><span class="g">核</span><span><b>ขายแก่นอสูรทั้งหมด</b><small>ได้ ${nf(S.res.c*3)} หินวิญญาณ</small></span></button><button class="act ${S.res.h?'':'dis'}" data-a="sell:h"><span class="g">草</span><span><b>ขายสมุนไพรทั้งหมด</b><small>ได้ ${nf(S.res.h)} หินวิญญาณ</small></span></button></div>`+matShopH(st);break}
 case'alch':h+=alchH(st,lv);if(own)h+=bOwnRow(st,k);break;
 case'sutra':h+=sutraH(st);if(own)h+=bOwnRow(st,k);break;
 case'smith':{const s=stockOf(st,'smith');h+=`<h3>ของวิเศษวางขาย</h3><div class="shop">${s.items.map((it,i)=>it.sold?'':`<div class="it" style="--gc:${GRD[it.g].c}"><span class="g">${SLOT[it.s].g}</span><div><b style="color:${GRD[it.g].c}">${it.n}</b><small>${SLOT[it.s].n} ${gN(it)} · ธาตุ${it.el} · ${itStat(it)}</small></div><div class="bs"><button class="sbtn hot" data-a="bi:${i}">ซื้อ</button>${costH({s:it.val})}</div></div>`).join('')}</div>
  <h3>หลอมเสริมของที่สวมใส่</h3><div class="shop">${eqItems().map(it=>{const c=refCost(it);return`<div class="it"><span class="g">${SLOT[it.s].g}</span><div><b style="color:${GRD[it.g].c}">${it.n} +${it.lv||0}</b><small>${itStat(it)}</small></div><div class="bs">${(it.lv||0)>=10?'<span class="sub">สูงสุด</span>':`<button class="sbtn" data-a="ref:${it.id}">หลอม +1</button><button class="sbtn hot" data-a="refmax:${it.id}">หลอมจนสุด</button>${costH(c)}`}</div></div>`}).join('')||'<p class="sub">ยังไม่ได้สวมของวิเศษ</p>'}</div>`+forgeH(st);if(own)h+=bOwnRow(st,k);break}
 case'inn':{const c=Math.round(4*V(r));h+=`<div class="acts"><button class="act" data-a="rest"><span class="g">床</span><span><b>พักผ่อน</b><small>${costH({s:c})} · ฟื้นเต็ม รักษาอาการบาดเจ็บ</small></span></button><button class="act" data-a="rumor"><span class="g">聞</span><span><b>ฟังข่าวลือ</b><small>ฟรี</small></span></button></div><div id="rumor"></div>`;if(own)h+=bOwnRow(st,k);break}
 case'qiarr':h+=`<p>นั่งสมาธิภายในสำนักนี้ ได้ปราณเร็วขึ้น <b>×${(own?1+.4*lv:mem?1+.2*lv:1).toFixed(1)}</b>${!own&&!mem?' (เฉพาะศิษย์สำนัก)':''}</p><button class="go" data-a="medhere">นั่งบำเพ็ญที่นี่</button>`;if(own)h+=bOwnRow(st,k);break;
 default:h+=`<p>${B.d}</p>${own?`<p>ผลผลิตต่อวันของสำนัก: ${costH(stInc(st))}</p>`+bOwnRow(st,k):''}`}
 modal(h)}
const refCost=it=>({s:Math.round(15*V(pr())*Math.pow((it.lv||0)+1,1.6)*it.g)});
function myFounded(){return allSt().find(s=>s.founded)}
function openArray(){const cur=here(),r=pr(),c=Math.round(4*V(r));const ds=S.visited.map(findSt).filter(s=>s&&s!==cur&&S.unlocked[s.w]);
 modal(headH('陣','ค่ายกลเคลื่อนย้าย','เคลื่อนย้ายไปยังเมืองและสำนักที่เคยไปเยือน','#2a8a8a')+`<p>ค่าเคลื่อนย้าย ${costH({s:c})}</p><div class="shop">${ds.map(s=>`<div class="it"><span class="g">${s.kind==='city'?'城':'宗'}</span><div><b>${s.name}${s.own?' <span class="tag" style="color:#7fe0a0">ของท่าน</span>':''}</b><small>${WD[s.w].n} · ${s.kind==='city'?'เจ้าเมือง':'เจ้าสำนัก'} ${s.own?S.name:esc(s.lord.name)}</small></div><div class="bs"><button class="sbtn hot" data-a="tp:${s.id}">ไป</button></div></div>`).join('')||'<p class="sub">ยังไม่เคยไปที่อื่น</p>'}</div>`)}
function openBoard(){const st=here();const qs=boardOf(st).filter(q=>!S.q.some(x=>x.id===q.id)&&!(S.qdone||[]).includes(q.id));
 const dq=S.q.filter(q=>q.k==='deliv'&&!q.done);
 modal(headH('榜','ป้ายประกาศภารกิจ',`${st.name} · ภารกิจเปลี่ยนทุกวัน · สำเร็จแล้วรับหินวิญญาณ`,'#6a4a2a')+`${dq.length?`<h3>ส่งมอบวัตถุดิบ</h3><div class="shop">${dq.map(q=>`<div class="it"><span class="g">納</span><div><b>${q.t}</b><small>มีอยู่ ${nf(S.mat[q.mk][q.g]||0)} · รางวัล ${costH({s:q.rs})}</small></div><div class="bs"><button class="sbtn ${hasMat(q.mk,q.g,q.n)?'hot':'dis'}" data-a="qdel:${q.id}">ส่งมอบ</button></div></div>`).join('')}</div>`:''}<p>ภารกิจที่รับอยู่ ${S.q.length}/5</p><div class="shop">${qs.map(q=>`<div class="it"><span class="g">${QG[q.k]}</span><div><b>${q.t}</b><small>รางวัล ${costH({s:q.rs})} · ปราณ · ชื่อเสียง +${q.rep}${st.kind==='sect'?` · คุณูปการ +${q.ct}`:''}</small></div><div class="bs"><button class="sbtn ${S.q.length<5?'hot':'dis'}" data-a="qa:${q.id}">รับ</button></div></div>`).join('')||'<p class="sub">วันนี้รับภารกิจครบแล้ว</p>'}</div>`)}

// ═════════════ actions
function act(a){const[k,v,x,n4]=a.split(':');if(actX(k,v,x,n4))return;const st=here();
 switch(k){
 case'close':closeModal();break;
 case'tab':tab=v;document.querySelectorAll('#tabs button').forEach(b=>b.classList.toggle('on',b.dataset.tab===v));dirty=1;break;
 case'dun':{const d=S.W[SC.w].duns.find(d=>d.id===+v);closeModal();if(d)goDun(d);break}
 case'gow':closeModal();goWorld(v,{x:S.W[v].plat.x,y:S.W[v].plat.y+2.5},`ข้ามสู่${WD[v].n}`);break;
 case'brk':closeModal();tryBreak();break;
 case'med':toggleMed();break;
 case'medhere':closeModal();PL.med=true;break;
 case'pill':usePill(v);break;
 case'warp':{if(!(S.pill.warp>0)){toast('ไม่มียันต์วาร์ป','war');break}const l=findSt(S.p.last);if(!l)break;S.pill.warp--;goSettle(l,'ยันต์วาร์ปทำงาน');break}
 case'buy':{const r=pr(),n=+x,c={heal:6,qi:45,warp:20}[v]*V(r)*n;if(!pay({s:Math.round(c)}))break;if(v==='warp')S.pill.warp=(S.pill.warp||0)+n;else S.pill[v]+=n;toast('ซื้อสำเร็จ','');openBld('market');break}
 case'sell':{const n=S.res[v];if(!n)break;const g=v==='c'?n*3:n;S.res[v]=0;S.res.s+=g;toast(`ได้ ${nf(g)} หินวิญญาณ`,'gold');openBld('market');break}
 case'craft':{const r=pr();if(v==='heal'){if(!pay({h:Math.round(6*V(r))}))break;S.pill.heal+=5}else if(v==='qi'){if(!pay({h:Math.round(10*V(r)),c:Math.round(4*V(r))}))break;S.pill.qi++}
  else{const R1=Math.min(MAXR,S.p.r+1),need=Math.ceil(R1/2);if((st.b.alch||0)<need&&!st.own){toast('ฝีมือนักปรุงยาที่นี่ไม่ถึง','war');break}if(!pay({h:Math.round(30*V(r)),c:Math.round(15*V(r)),s:Math.round(40*V(r))}))break;S.pill.brk[R1]=(S.pill.brk[R1]||0)+1;log(`ปรุงยาทะลวง${REALM[R1].n}สำเร็จ`,'gold')}
  toast('ปรุงยาสำเร็จ','gold');openBld('alch');break}
 case'bt':case'bm':{const s=stockOf(st,'sutra'),it=k==='bt'?s.techs[+v]:s.man;if(!it||it.sold)break;const cc=st.kind==='sect'&&!st.own;
  if(cc){const c=k==='bt'?15*it.g:50*it.g;if(S.p.contrib<c){toast('คุณูปการไม่พอ','war');break}S.p.contrib-=c}else if(!pay({s:Math.round(it.val*(st.own?.5:1))}))break;
  it.sold=1;const cp=Object.assign({},it,{id:uid()});delete cp.val;delete cp.sold;if(k==='bt'){learnTech(cp);log(`เรียนวิชา${techName(cp)} [${gN(cp)}]`,'gold')}else{S.p.mans.push(cp);log(`ได้${cp.n} [${gN(cp)}]`,'gold')}openBld('sutra');break}
 case'bi':{const s=stockOf(st,'smith'),it=s.items[+v];if(!it||it.sold||!pay({s:it.val}))break;it.sold=1;const cp=Object.assign({},it,{id:uid()});delete cp.sold;S.inv.push(cp);if(!S.p.eq[cp.s])S.p.eq[cp.s]=cp.id;log(`ซื้อ${cp.n}`,'');openBld('smith');break}
 case'ref':{const it=S.inv.find(i=>i.id===+v);if(!it||(it.lv||0)>=10||!pay(refCost(it)))break;it.lv=(it.lv||0)+1;toast(`${it.n} +${it.lv}`,'gold');openBld('smith');break}
 case'rest':{if(!pay({s:Math.round(4*V(pr()))}))break;S.p.hp=PS.mhp;S.p.sp=PS.msp;S.p.inj=0;toast('พักผ่อนเต็มที่ ร่างกายฟื้นฟูสมบูรณ์','gold');closeModal();break}
 case'rumor':{const el=$('#rumor');if(!el)break;const D=S.W[SC.w],ds=D.duns.slice().sort((a,b)=>hyp(a.x-st.x,a.y-st.y)-hyp(b.x-st.x,b.y-st.y)),o=[];{const gr=galRumor(st);if(gr)o.push(gr)}{const er=(D.sites||[]).find(x=>x.kind==='eyer');if(er){const dd=Math.round(hyp(er.x-st.x,er.y-st.y));o.push(er.done?`รอยแยกเนตรโลหิตแห่ง${WD[SC.w]?WD[SC.w].n:'ดินแดนนี้'}ทาง${dirTH(er.x-st.x,er.y-st.y)} ถูกปิดผนึกไปแล้ว ต้องไปหาที่ดินแดนอื่น`:`ลือกันว่ามีรอยแยกสีเลือดเปิดอยู่ทาง${dirTH(er.x-st.x,er.y-st.y)} ห่างไปราว ${dd} ลี้ ข้างในมีอสูรระดับ${rName(...rsOf(er.L+3))}เฝ้าตราบรรพชนผู้หลุดพ้นไว้`)}}{const xr=xRumor(st,SC.w);if(xr)o.unshift(xr)}if(ds[0])o.push(`มีคนเห็น${ds[0].name}ทาง${dirTH(ds[0].x-st.x,ds[0].y-st.y)} ห่างไปราว ${Math.round(hyp(ds[0].x-st.x,ds[0].y-st.y))} ลี้ · ผู้พิทักษ์ระดับ${rName(...rsOf(ds[0].L))}`);
  const oc=pick(D.cities.concat(D.sects).filter(c=>c!==st&&!c.own));if(oc)o.push(`${oc.name}ทาง${dirTH(oc.x-st.x,oc.y-st.y)} มี${oc.kind==='city'?'เจ้าเมือง':'เจ้าสำนัก'}คือ${oc.lord.name} ขอบเขต${rName(oc.lord.r,oc.lord.s)}`);
  o.push(`แท่นเหินฟ้าอยู่ทาง${dirTH(D.plat.x-st.x,D.plat.y-st.y)}ของ${WD[SC.w].n}`);el.innerHTML=o.map(s=>`<p>“${s}”</p>`).join('');break}
 case'bup':{const lv=st.b[v]||0;if(lv>=BMAX||!pay(bUpCost(v,lv,sR(st))))break;st.b[v]=lv+1;log(`${BLD[v].n}แห่ง${st.name}${lv?'ยกระดับเป็น '+(lv+1):'สร้างเสร็จ'}`,'gold');toast(`${BLD[v].n} ระดับ ${lv+1}`,'gold');
  if(!lv){const px=PL.x,py=PL.y,sc=settleScene(st);sc.foes=SC.foes;SC=sc;PL.x=px;PL.y=py}const sc0=SC.blds.find(b=>b.k===v);if(sc0)sc0.lv=st.b[v];openBld(v);save();break}
 case'recruit':{const n=Math.min(+v,discCap(st)-(st.disc||0)),c=Math.round(30*V(sR(st)))*n;if(n<1){toast('เรือนศิษย์เต็ม ยกระดับเรือนศิษย์ก่อน','war');break}if(!pay({s:c}))break;st.disc=(st.disc||0)+n;const nm=[];for(let i=0;i<n;i++)nm.push(pname());log(`รับศิษย์ใหม่ ${nm.join(', ')} เข้าสู่${st.name}`,'gold');openBld('hall');break}
 case'duel':closeModal();goArena(st);break;
 case'appoint':{if(st.rep<80||PS.L<=Lof(st.lord.r,st.lord.s))break;closeModal();log(`${st.lord.name}ยอมรับในบารมีของท่าน ยกตำแหน่งให้โดยไม่ต้องประลอง`,'gold');takeOver(st);goSettle(st,`รับตำแหน่ง ณ ${st.name}`);break}
 case'gift':{const c=Math.round(25*V(Math.max(1,st.lord.r)));if(!pay({s:c}))break;st.rep=Math.min(100,st.rep+5);toast(`ชื่อเสียงที่${st.name} +5`,'gold');openBld(st.kind==='city'?'mansion':'hall');break}
 case'join':{if(S.p.r<1||S.p.member||myFounded())break;S.p.member=st.id;S.p.contrib=10;log(`เข้าร่วม${st.name}เป็นศิษย์ · ได้คุณูปการแรกเข้า 10`,'gold');toast(`ท่านเป็นศิษย์${st.name}แล้ว`,'gold');openBld('hall');break}
 case'leave':S.p.member=0;S.p.contrib=0;log(`ออกจาก${st.name}`,'');openBld('hall');break;
 case'tp':{const d=findSt(+v),c=Math.round(4*V(pr()));if(!d||!pay({s:c}))break;closeModal();goSettle(d,`ค่ายกลเคลื่อนย้าย → ${d.name}`);break}
 case'qa':{if(S.q.length>=5)break;const q=boardOf(st).find(q=>q.id===+v);if(!q)break;S.q.push(q);S.qdone=S.qdone||[];S.qdone.push(q.id);if(S.qdone.length>60)S.qdone.shift();log(`รับภารกิจ: ${q.t}`,'');openBoard();break}
 case'qx':S.q=S.q.filter(q=>q.id!==+v);dirty=1;break;
 case'eq':{const it=S.inv.find(i=>i.id===+v);if(it){S.p.eq[it.s]=S.p.eq[it.s]===it.id?0:it.id;PS=pst();S.p.hp=Math.min(S.p.hp,PS.mhp)}dirty=1;break}
 case'sellit':{const it=S.inv.find(i=>i.id===+v);if(!it)break;if(Object.values(S.p.eq).includes(it.id)){toast('ถอดออกก่อนขาย','war');break}const g=Math.round((it.val||itVal(it.g,pr()))*.35);S.inv=S.inv.filter(i=>i!==it);S.res.s+=g;toast(`ขายได้ ${nf(g)} หินวิญญาณ`,'');dirty=1;break}
 case'son':{const slot=+x,id=+v;const i=S.p.on.indexOf(id);if(i>=0)S.p.on[i]=0;S.p.on[slot]=id;buildSkbar();dirty=1;break}
 case'soff':{const i=S.p.on.indexOf(+v);if(i>=0)S.p.on[i]=0;buildSkbar();dirty=1;break}
 case'tup':{const t=techOf(+v);if(!t||t.lv>=tCap())break;if(!pay(tUpCost(t)))break;t.lv++;const st=tStage(t);if(t.lv===st[0]-9&&t.lv>1){banner(`${techName(t)} · ${st[1]}`,`วิชาก้าวสู่ขั้น${st[1]} (ระดับ ${t.lv})`,st[2],2.4,1);log(`${techName(t)} ก้าวสู่ขั้น${st[1]}`,'gold')}toast(`${techName(t)} ระดับ ${t.lv}`,'gold');dirty=1;break}
 case'tforget':{S.p.techs=S.p.techs.filter(t=>t.id!==+v);const i=S.p.on.indexOf(+v);if(i>=0)S.p.on[i]=0;buildSkbar();dirty=1;break}
 case'man':S.p.man=+v;PS=pst();log(`เปลี่ยนมาฝึก${curMan().n}`,'');dirty=1;break;
 case'fruit':{if(S.p.fruit<1)break;if(isOrig()){toast('รากวิญญาณต้นกำเนิดสมบูรณ์แล้ว ผลชำระไม่มีผลอีก','war');break}S.p.fruit--;const old=S.p.root.t;S.p.root=mkRoot();const t=S.p.root.t;PS=pst();log(`กินผลชำระรากวิญญาณ รากวิญญาณสุ่มใหม่เป็น${ROOTS[t].n} (${S.p.root.el.join(' ')})`,'gold');toast(`รากวิญญาณกลายเป็น${ROOTS[t].n}${t<old?' ดีขึ้น!':t>old?' แย่ลง…':''}`,t<=old?'gold':'war');dirty=1;break}
 case'found':openFound();break;
 case'dofound':doFound();break;
 case'goto':{const s=findSt(+v);if(s&&SC.kind==='world'&&SC.w===s.w){PL.dest={x:s.x,y:s.y+2};PL.path=findPath(SC,PL.x,PL.y,s.x,s.y+2,400000);PL.pend=SC.objs.find(o=>o.ref===s)}break}
 case'save':save(true);break;case'export':openExport();break;case'import':doImport();break;case'newgame':if(confirmNew()){}break;case'reallynew':backupLocal();try{localStorage.removeItem(SKEY)}catch(e){}closeModal();titleScreen();break;
 case'roll':rollRoot();break;case'start':startGame();break;case'cont':loadGame();break;
 case'help':openHelp();break;case'menu':openMenu();break;
 case'askevil':closeModal();askMassacre();break;
 default:act9(k,v,x,st,n4)
 }}
const tUpCost=t=>({s:Math.round(30*V(pr())*Math.pow(t.lv,1.7)*t.g)});
function dirTH(dx,dy){const a=Math.atan2(dy,dx)*180/Math.PI;return a<-157.5||a>157.5?'ทิศตะวันตก':a<-112.5?'ทิศตะวันตกเฉียงเหนือ':a<-67.5?'ทิศเหนือ':a<-22.5?'ทิศตะวันออกเฉียงเหนือ':a<22.5?'ทิศตะวันออก':a<67.5?'ทิศตะวันออกเฉียงใต้':a<112.5?'ทิศใต้':'ทิศตะวันตกเฉียงใต้'}
function foundOk(){if(SC.kind!=='world')return'ต้องอยู่บนแผนที่โลก';if(S.p.r<2)return'ต้องถึงขอบเขตสร้างรากฐาน';if(myFounded())return'ท่านมีสำนักของตนแล้ว';const D=S.W[SC.w];
 if(D.cities.concat(D.sects).some(c=>hyp(c.x-PL.x,c.y-PL.y)<12))return'ใกล้เมืองหรือสำนักอื่นเกินไป (ต้องห่าง 12 ลี้)';if(hyp(D.plat.x-PL.x,D.plat.y-PL.y)<6)return'ใกล้แท่นเหินฟ้าเกินไป';
 for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)if(!walkable(SC,PL.x+dx,PL.y+dy))return'พื้นที่ไม่ราบเรียบพอ ต้องมีพื้นดินโล่ง';return''}
const foundCost=()=>({s:Math.round(250*V(2)),h:Math.round(60*V(2))});
function openFound(){const why=foundOk(),c=foundCost();modal(headH('宗','สถาปนาสำนัก','ก่อตั้งสำนักของท่าน ณ ตำแหน่งที่ยืนอยู่')+`<p>สำนักของท่านจะเริ่มจากตำหนักใหญ่หลังเดียว ท่านสร้างค่ายกลรวมปราณ เหมือง ไร่สมุนไพร หอโอสถ และรับศิษย์ได้ภายหลัง · พลังของสำนักเติบโตตามขอบเขตของท่าน</p>
 ${why?`<p class="warnt">${why}</p>`:''}<label>ชื่อสำนัก</label><input id="fname" maxlength="18" value="สำนัก${esc(S.name.split(' ')[0]||'')}${spick(['เมฆา','กระบี่','หยก','ดารา','สวรรค์'])}"><p>ค่าก่อตั้ง ${costH(c)}</p><button class="go" data-a="dofound" ${why?'disabled style="opacity:.5"':''}>สถาปนาสำนัก</button>`)}
function doFound(){if(foundOk())return;const c=foundCost();if(!pay(c))return;const nm=($('#fname').value||'').trim()||'สำนักไร้นาม';const w=SC.w,D=S.W[w];
 const b={};for(const k of SECT_B)b[k]=0;b.hall=1;const st={id:uid(),w,kind:'sect',name:nm,x:(PL.x|0)+.5,y:(PL.y|0)-1.5,L:PS.L,lord:{name:S.name,r:S.p.r,s:S.p.s},own:1,founded:1,rep:100,b,disc:0,cs:(Math.random()*1e9)|0,el:S.p.root.el[0]};
 D.sects.push(st);S.p.member=0;S.visited.push(st.id);delete TERR[w];delete WSC[w];closeModal();log(`สถาปนา${nm}ขึ้น ณ ${WD[w].n} ท่านคือเจ้าสำนักผู้ก่อตั้ง!`,'gold');toast(`สถาปนา${nm}สำเร็จ!`,'gold');goSettle(st,`สถาปนา${nm}`)}
