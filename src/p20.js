
// ═════════════ v81: แดนสุสานทมิฬ (world 'DT', one continent) · สำนักมารบรรพกาล · คัมภีร์กายาไร้ที่เปรียบ (body slot, ล้ำค่า→เหนือดาราจักร)
WD.DT={n:'แดนสุสานทมิฬ',g:'冥',L0:Lof(10,1),L1:Lof(11,9),nC:0,nS:0,base:'m',one:1,demon:1,dt:1,nci:[9],nsi:[11]};
FOE.DT=[{n:'ผู้ฝึกตนมารบรรพกาล',sp:'man',pal:['#5a0a1a','#1a0006'],hp:1,at:1.3,df:1,hum:1,rng:1},{n:'องครักษ์มารโลหิต',sp:'man',pal:['#8a1a2a','#2a0008'],hp:1.2,at:1.25,df:1.1,hum:1},
 {n:'วิญญาณอาฆาต',sp:'man',pal:['#cfe8e0','#4a7a70'],hp:.8,at:1.3,df:.8,rng:1,ghost:1},{n:'ผีดิบสุสาน',sp:'man',pal:['#6a7a5a','#2a3020'],hp:1.5,at:1.1,df:1.2,zomb:1},
 {n:'ภูตโครงกระดูก',sp:'man',pal:['#e0dcd0','#5a5040'],hp:1,at:1.2,df:1,zomb:1},{n:'หมาป่าวิญญาณผี',sp:'wolf',pal:['#9ab0a8','#2a3a38'],hp:1,at:1.2,df:.9,ghost:1},
 {n:'อีกาวิญญาณ',sp:'bird',pal:['#3a3a4a','#0a0a14'],hp:.8,at:1.3,df:.8,rng:1},{n:'นางผีชุดแดง',sp:'man',pal:['#c01a2a','#f0e0e0'],hp:.9,at:1.35,df:.8,rng:1,ghost:1}];
SEAFOE.DT=[{n:'ผีพรายน้ำ',sp:'snake',pal:['#5a8a8a','#1a2a2a'],hp:1.2,at:1.2,df:1.1,ghost:1},{n:'หมึกวิญญาณทมิฬ',sp:'squid',pal:['#4a2a5a','#14081a'],hp:1.2,at:1.2,df:1,rng:1}];
OPAL.DT=[[22,14,30],[48,30,58],[96,84,90],[58,70,52],[38,48,38],[84,74,78],[70,64,76],[160,150,170],[150,40,60],[100,86,80]];
const dtS=()=>S.dt||(S.dt={g:0,won:0,iw:0,arr:0});
// ── ghosts float and shimmer, zombies get a sickly aura
{const _df=drawFoe;drawFoe=function(e,t){const T=e.T;if(!T||!(T.ghost||T.zomb))return _df(e,t);const z=TZ();
 if(T.ghost){const y0=e.y,b=.25+.12*Math.sin(t*2.2+e.x);e.y-=b;const ds=drawSpr;drawSpr=(s,x,y,sc,f,a)=>ds(s,x,y,sc,f,(a===undefined?1:a)*(.5+.12*Math.sin(t*3+e.x*2)));
  ctx.save();ctx.globalCompositeOperation='lighter';glowDot(sx(e.x),sy(e.y)-z*.5,z*1.1,T.pal[0],.25);ctx.restore();try{_df(e,t)}finally{drawSpr=ds;e.y=y0}return}
 ctx.save();ctx.globalCompositeOperation='lighter';glowDot(sx(e.x),sy(e.y)-z*.4,z*.9,'#6aff8a',.16+.06*Math.sin(t*4+e.x));ctx.restore();_df(e,t)}}
{const _mk=mkFoe;mkFoe=function(L,w,x,y,o){const e=_mk(L,w,x,y,o);if(e&&e.T&&e.T.zomb)e.spd*=.75;return e}}

// ── entrance: a demon array somewhere on แดนเซียน, watched by a จักรพรรดิเซียน demon
function dtGatePos(){if(!S.W.i)getTerr('i');const D=S.W.i;if(D.dtg)return D.dtg;const t=getTerr('i');let p=null;for(let k=0;k<20000&&!p;k++){const x=40+Math.floor(R()*(WW-80)),y=40+Math.floor(R()*(WH-80));if(!wWalkT(t,x,y)||!wWalkT(t,x+2,y)||!wWalkT(t,x,y+2)||!wWalkT(t,x-2,y))continue;
  if(D.cities.concat(D.sects).some(c=>hyp(c.x-x,c.y-y)<20)||hyp(D.plat.x-x,D.plat.y-y)<60)continue;p={x:x+.5,y:y+.5}}D.dtg=p||{x:D.plat.x+30,y:D.plat.y};return D.dtg}
function drawDTArr(o,t,big){const X=sx(o.x),Y=sy(o.y),z=TZ(),R0=(big||4.5)*z;ctx.save();ctx.globalCompositeOperation='lighter';
 const c1=o.k==='dttr'?'#b08aff':'#ff3a5a',c2=o.k==='dttr'?'#e0d0ff':'#ffb0c0';ctx.globalAlpha=.7;ctx.strokeStyle=c1;ctx.lineWidth=2;for(const k of[1,.78,.5]){ctx.beginPath();ctx.ellipse(X,Y,R0*k,R0*k*.5,0,0,6.28);ctx.stroke()}
 ctx.beginPath();for(let i=0;i<=6;i++){const an=t*.2+i*2.094*2;const px=X+Math.cos(an)*R0*.78,py=Y+Math.sin(an)*R0*.39;i?ctx.lineTo(px,py):ctx.moveTo(px,py)}ctx.stroke();
 ctx.fillStyle=c2;ctx.font=`700 ${Math.max(9,z*.8)}px serif`;ctx.textAlign='center';ctx.textBaseline='middle';const G='冥魔鬼屍血骨魂葬';for(let i=0;i<8;i++){const an=-t*.3+i*.785;ctx.fillText(G[i],X+Math.cos(an)*R0*.9,Y+Math.sin(an)*R0*.45)}
 glowDot(X,Y-z*.6,R0*.5,c1,.3+.1*Math.sin(t*2.5));for(let i=0;i<5;i++){const q=(t*.5+i*.2)%1;ctx.globalAlpha=.5*(1-q);ctx.fillStyle=c2;ctx.fillRect(X+Math.sin(i*7.3)*R0*.5,Y-q*z*4,z*.12,z*.4)}ctx.restore()}
function openDTGate(o){const s=dtS(),g=SC.foes.find(e=>e.dtg&&!e.dead);if(!s.g){toast(g?`ต้องปราบ${g.name}ที่เฝ้าค่ายกลก่อน`:'ค่ายกลยังถูกผนึกโดยผู้เฝ้า','war');if(g){PL.target=g}return}
 modal(headH('冥','ค่ายกลสู่แดนสุสานทมิฬ','แดนลับของผู้ฝึกตนสายมาร','#5a0a1a')+`<p>แดนที่เหลือเพียงทวีปเดียว ทุกเมืองทุกสำนักล้วนเป็นสาขาของ<b style="color:#ff4a60">สำนักมารบรรพกาล</b> ผู้ฝึกตนสายมารและเผ่าผีเดินกันทั่วแดน อสูรระดับ<b style="color:${rCol(10)}">${REALM[10].n}</b>ถึง<b style="color:${rCol(11)}">${REALM[11].n}</b> ส่วนประมุขสำนักใหญ่อยู่ขอบเขต<b style="color:${rCol(12)}">${REALM[12].n}ขั้นเก้า</b></p>
 <p class="note">ว่ากันว่าประมุขฝึก<b>คัมภีร์กายาไร้ที่เปรียบ</b>ถึงขั้นเทพ หากปราบประมุขได้ สายมารจะไม่กล้าบุกแดนเซียนและภพมนุษย์อีก · ทั่วแดนมีค่ายกลฝึกฝนหลายแห่ง นั่งสมาธิในวงได้ปราณ ×${DTARM}</p>${s.won?'<p class="note" style="color:#7fe0a0">✔ ปราบประมุขมารบรรพกาลแล้ว</p>':''}
 <button class="go" data-a="dtgo">ก้าวเข้าค่ายกล</button>`)}
function dtGo(){closeModal();S.unlocked.DT=1;goWorld('DT',null,WD.DT.n)}
// ── inside: rename everything as branches, the main sect sits farthest from the arrival array; training arrays across the land
const DTARM=6;
function dtSetup(sc){const D=S.W.DT;if(D.dtx)return;D.dtx=1;const sp=D.spawn;let hq=null,bd=-1;for(const s of D.sects){const d=hyp(s.x-sp.x,s.y-sp.y);if(d>bd){bd=d;hq=s}}
 for(const c of D.cities){c.demon=1;c.name='นครมาร'+c.name.replace('เมือง','');c.lord.name='เจ้าสาขา'+c.lord.name.split(' ').pop()}
 for(const s of D.sects){s.demon=1;if(s===hq){s.dtHQ=1;s.name='สำนักมารบรรพกาล';s.lord={name:'ประมุขมารบรรพกาล '+s.lord.name.split(' ').pop(),r:12,s:9};s.L=Math.max(s.L,WD.DT.L1)}else{s.name='สำนักมารบรรพกาล สาขา'+nm2();s.lord.name='เจ้าสาขา'+s.lord.name.split(' ').pop()}}
 const t=getTerr('DT'),arr=[];for(let k=0;k<30000&&arr.length<8;k++){const x=40+Math.floor(R()*(WW-80)),y=40+Math.floor(R()*(WH-80));if(!wWalkT(t,x,y)||!wWalkT(t,x+3,y)||!wWalkT(t,x-3,y)||!wWalkT(t,x,y+2)||!wWalkT(t,x,y-2))continue;
  if(D.cities.concat(D.sects).some(c=>hyp(c.x-x,c.y-y)<14)||arr.some(a=>hyp(a.x-x,a.y-y)<120)||hyp(sp.x-x,sp.y-y)<12)continue;arr.push({x:x+.5,y:y+.5})}D.dtarr=arr}
function dtInArr(){if(!SC||SC.w!=='DT')return false;const D=S.W.DT;return(D.dtarr||[]).some(a=>hyp(a.x-PL.x,a.y-PL.y)<4.2)}
{const _mm=medMul;medMul=function(){return _mm()*(dtInArr()?DTARM:1)}}
function openDTPlat(){const s=dtS(),can=S.iw&&S.iw.ph>=6;
 modal(headH('冥','ค่ายกลกลับแดนเซียน','ทางออกจากแดนสุสานทมิฬ','#5a0a1a')+`<div class="acts"><button class="act" data-a="dtback"><span class="g">仙</span><span><b>กลับสู่${WD.i.n}</b><small>ไปโผล่ที่ค่ายกลทมิฬในแดนเซียน</small></span></button></div>
 ${s.iw?'<p class="note" style="color:#b9a0ff">✦ แดนสุสานทมิฬหลอมเป็นส่วนหนึ่งของโลกภายในแล้ว</p>':s.won?`<h3>หลอมแดนเข้าสู่โลกภายใน</h3><p class="note">ประมุขสิ้นแล้ว แดนนี้ไร้เจ้าของ ${can?'โลกภายในของท่านเก็บดวงดาวได้แล้ว หลอมแดนนี้เข้าไปได้ทันที เมืองและสำนักทั้งหมดจะเป็นของท่าน':'ต้องพัฒนาโลกภายในจนเก็บดวงดาวได้ (ระยะห้วงดาวภายใน) ก่อน'}</p><button class="go ${can?'':'dis'}" data-a="dtiw">หลอมแดนสุสานทมิฬ</button>`:''}`)}
function dtAbsorb(){const s=dtS();if(!s.won||s.iw||!(S.iw&&S.iw.ph>=6))return;s.iw=1;const D=S.W.DT;for(const q of D.cities.concat(D.sects)){q.own=1;q.rep=Math.max(q.rep||0,80)}S.raids=(S.raids||[]).filter(r=>{const st=findSt(r.sid);return!(st&&st.w==='DT')});
 banner('หลอมแดนสุสานทมิฬ','แดนทั้งแดนกลายเป็นส่วนหนึ่งของโลกภายใน','#b9a0ff',3.4);log('หลอมแดนสุสานทมิฬเข้าสู่โลกภายใน เมืองและสำนักทั้งหมดในแดนเป็นของท่าน เข้าได้จากห้วงดาวภายใน','gold');closeModal();if(WSC.DT)refreshWorldObjsOf(WSC.DT);dirty=1;save()}
{const _r=refreshWorldObjsOf;refreshWorldObjsOf=function(sc){const r=_r(sc);try{
 if(sc.w==='i'&&S.W.i){const p=dtGatePos(),s=dtS();sc.objs.push({k:'dtgate',x:p.x,y:p.y,r:3.4,mc:'#ff3a5a',lab:s.g?'ค่ายกลสู่แดนสุสานทมิฬ':'ค่ายกลทมิฬ · มีผู้เฝ้า',use:openDTGate,draw:(o,t)=>{drawDTArr(o,t,4.5);label(`冥 ค่ายกลสู่แดนสุสานทมิฬ${s.g?'':' · มีผู้เฝ้า'}`,o.x,o.y-3.4,'#ff6a80',12,1)}});
}
 if(sc.w==='DT'&&S.W.DT){dtSetup(sc);const D=S.W.DT;for(const o of sc.objs)if(o.k==='plat'){o.lab='ค่ายกลกลับแดนเซียน';o.use=openDTPlat;o.draw=(q,t)=>{drawDTArr(q,t,3.2);label('冥 ค่ายกลกลับแดนเซียน',q.x,q.y-2.6,'#ff6a80',12,1)}}
  (D.dtarr||[]).forEach((a,i)=>sc.objs.push({k:'dttr',x:a.x,y:a.y,r:4.2,mc:'#b08aff',lab:`ค่ายกลฝึกฝนทมิฬ · นั่งสมาธิในวง ปราณ ×${DTARM}`,use:()=>{if(!PL.med)toggleMed();toast(`นั่งสมาธิในค่ายกลฝึกฝน · ปราณ ×${DTARM}`,'gold')},draw:(o,t)=>{drawDTArr(o,t,4.2);label(`ค่ายกลฝึกฝนทมิฬ ×${DTARM}`,o.x,o.y-3.2,'#c8a8ff',11,1)}}))}
 }catch(x){console.error(x)}return r}}

function dtGuard(sc,p){const s=dtS();if(!s.g&&!sc.foes.some(e=>e.dtg)){const T={n:'จักรพรรดิมารเฝ้าค่ายกล',sp:'man',pal:['#3a0010','#ff2a4a'],hp:2.2,at:1.4,df:1.3,hum:1},e=mkFoe(Lof(11,ri(4,7)),'i',p.x+1.5,p.y+1.2,{chief:1,T,name:'จักรพรรดิมารเฝ้าค่ายกล',robe:'#3a0010'});e.dtg=1;e.hp*=3;e.mhp*=3;
   e.okill=()=>{dtS().g=1;banner('ผนึกค่ายกลทมิฬสลาย','ทางสู่แดนสุสานทมิฬเปิดออก','#ff4a60',3);log('ปราบจักรพรรดิมารผู้เฝ้าค่ายกล ทางสู่แดนสุสานทมิฬเปิดแล้ว','gold');save()};sc.foes.push(e)}}
{const _u=update;update=function(dt){_u(dt);if(SC&&SC.w==='i'&&S.W.i&&S.W.i.dtg&&!dtS().g){const p=S.W.i.dtg;if(hyp(PL.x-p.x,PL.y-p.y)<45)dtGuard(SC,p)}}}
// ── the main sect: the master is a เทพแท้ who has trained กายาไร้ที่เปรียบ to เทพ
{const _dc=demonCity;demonCity=function(sc,st){if(!st.dtHQ)return _dc(sc,st);const L=Lof(st.lord.r,st.lord.s);sc.npcs=[];
 for(let i=0;i<14;i++){const p=nearWalk(sc,sc.W/2+(R()-.5)*18,sc.H/2+(R()-.5)*12),T=pick(FOE.DT),e=mkFoe(Lof(11,ri(3,9)),'DT',p.x,p.y,{aggro:1,T,name:T.n+'สำนักใหญ่'});SC.foes.push(e)}
 const p=nearWalk(sc,sc.W/2,sc.H/2-4),K={n:st.lord.name,sp:'man',pal:['#1a0008','#ff2a4a'],hp:2.5,at:1.5,df:1.4,hum:1},b=mkFoe(L,'DT',p.x,p.y,{lord:1,aggro:1,T:K,name:st.lord.name,robe:'#1a0008'});
 const M=bdMul(6);b.hp*=M.hp;b.mhp*=M.hp;b.def*=M.def;b.atk*=M.atk;b.bdg=6;b.okill=()=>dtWin(st);SC.foes.push(b);
 banner('สำนักมารบรรพกาล',`${st.lord.name} · กายาไร้ที่เปรียบขั้นเทพ`,'#ff2a4a',3,1,1);shake(8)}}
function dtWin(st){const s=dtS();if(s.won)return;s.won=1;S.raids=(S.raids||[]).filter(r=>{const q=findSt(r.sid);return!(q&&(q.w==='m'||q.w==='i'))});
 setTimeout(()=>{bdGive();banner('ประมุขมารบรรพกาลสิ้นชีพ','สายมารจะไม่กล้าบุกแดนเซียนและภพมนุษย์อีก','#ff4a60',4)},1200);log('ปราบประมุขมารบรรพกาล! ได้รับคัมภีร์กายาไร้ที่เปรียบ · นับจากนี้สายมารจะไม่บุกแดนเซียนและภพมนุษย์อีก','gold');save()}

// ── กายาไร้ที่เปรียบ: occupies the body-art slot, grows ล้ำค่า(3)→เหนือดาราจักร(11) from kills while worn
const BDR=BMR,BD_MAX=11,bdNeed=g=>Math.round(60*cxPer(BDR[g+1]||26));
const bdMul=g=>{const k=g-2;return{hp:(1+.9*k)*(1+.12*k),def:(1+.6*k)*(1+.1*k),atk:1+.25*k}};
const bdOn=()=>!!(S&&S.bd&&S.bd.on);
const bdM=()=>S&&S.bd?(1+.45*(S.bd.g-1))*2.12*1.3:0;
const BDP=[[3,'dr',.1,'ผิวกายไร้เทียม ลดความเสียหายที่ได้รับ 10%'],[4,'regen',.01,'โลหิตไม่สิ้น ฟื้นโลหิต 1%/วิ แม้ขณะต่อสู้'],[5,'refl',.3,'กายาสะท้อน สะท้อนความเสียหาย 30%'],[6,'pres',.25,'กายาต้านฟ้า ผลของขอบเขตที่ต่างกันลดลง 25%'],[7,'undying',1,'กายาไม่ดับ รอดตายเมื่อโลหิตหมด'],[8,'hpx',.5,'กระดูกเทพ โลหิต ×1.5'],[9,'tribres',.3,'กายาฝ่าทัณฑ์ ต้านทัณฑ์สวรรค์ 30% · ลดความเสียหายอีก 15%'],[10,'atk',.5,'พลังกายาล้นเหลือ โจมตี +50% · หลบหลีก 10%'],[11,'hpx',.5,'กายาไร้ที่เปรียบ โลหิต ×1.5 อีกชั้น · ดูดโลหิต 8%']];
{const _ag=artAgg;artAgg=function(){const o=_ag();if(bdOn()){const M=bdM(),g=S.bd.g;o.hp+=.9*M;o.def+=.7*M;o.atk+=.15*M;for(const[q,k,v]of BDP)if(g>=q)o[k]+=v;if(g>=9)o.dr+=.15;if(g>=10)o.dodge+=.1;if(g>=11)o.ls+=.08;xCap(o)}return o}}
{const _ps=pst;pst=function(){const o=_ps();if(bdOn()){const g=S.bd.g,k=g-2;o.mhp*=1+.1*k;o.def*=1+.08*k}return o}}
function bdGive(){if(S.bd)return;S.bd={g:3,xp:0,on:1,prev:S.p.as.body||null};S.p.as.body=null;PS=pst();banner('คัมภีร์กายาไร้ที่เปรียบ','ร่างกายที่ไม่มีสิ่งใดเทียบได้ · ขั้นล้ำค่า','#ff6a80',4);log('ได้รับคัมภีร์กายาไร้ที่เปรียบจากประมุขมารบรรพกาล · สวมในช่องเคล็ดวิชากายา ฟื้นขั้นด้วยการสังหารศัตรู (ดูที่แท็บวิชา)','gold');dirty=1}
function bdXp(e){const C=S.bd;if(!C||!C.on||C.g>=BD_MAX)return;C.xp+=cxPer(e.r)*(e.boss||e.king||e.lord?8:e.chief?2:1);if(S.p.r<BDR[C.g+1]){C.xp=Math.min(C.xp,bdNeed(C.g));return}
 while(C.g<BD_MAX&&C.xp>=bdNeed(C.g)&&S.p.r>=BDR[C.g+1]){C.xp-=bdNeed(C.g);C.g++;PS=pst();banner('กายาไร้ที่เปรียบ',`ฟื้นคืนสู่ขั้น${bmGN(C.g)}`,bmGC(C.g),3,1);log(`คัมภีร์กายาไร้ที่เปรียบขึ้นสู่ขั้น${bmGN(C.g)}`,'gold');if(SC)pillar(PL.x,PL.y,'#ff6a80',1.4,.8)}dirty=1}
function bdToggle(){if(!S.bd)return;S.bd.on=S.bd.on?0:1;if(S.bd.on){if(S.p.as.body)S.bd.prev=S.p.as.body;S.p.as.body=null}else if(!S.p.as.body&&S.bd.prev&&artOf(S.bd.prev))S.p.as.body=S.bd.prev;PS=pst();toast(S.bd.on?'สวมคัมภีร์กายาไร้ที่เปรียบ':'ถอดคัมภีร์กายาไร้ที่เปรียบ',S.bd.on?'gold':'');dirty=1}
{const _kf=killFoe;killFoe=function(e){_kf(e);try{if(bdOn())bdXp(e)}catch(x){console.error(x)}}}
{const _ot=outerTick;outerTick=function(dt){_ot(dt);if(S&&S.bd&&S.bd.on&&S.p.as.body){S.bd.on=0;S.bd.prev=null;PS=pst();dirty=1}}}
function bdCard(eq){const C=S.bd,f=C.g>=BD_MAX?1:C.xp/bdNeed(C.g),nx=C.g+1,gate=C.g<BD_MAX&&S.p.r<BDR[nx],gc=bmGC(C.g),M=bdM(),k=C.g-2;
 return`<div class="it art ${eq?'on':''}" style="--gc:${gc}"><span class="g" style="color:#ff6a80">軀</span><div><b style="color:${gc}">คัมภีร์กายาไร้ที่เปรียบ <span class="sub">ขั้น${bmGN(C.g)}${C.g<BD_MAX?` · ${C.g-2}/9`:' · สมบูรณ์'}</span></b><small>โลหิต +${Math.round(.9*M*100)}% · ป้องกัน +${Math.round(.7*M*100)}% · โจมตี +${Math.round(.15*M*100)}% · แล้วคูณเพิ่ม โลหิต ×${(1+.1*k).toFixed(1)} ป้องกัน ×${(1+.08*k).toFixed(2)} · ฟื้นคืนด้วยการสังหารศัตรู</small>
 <div class="bar" style="grid-template-columns:1fr auto"><div class="t"><i style="width:${Math.round(f*100)}%;background:${gc}"></i></div><b>${C.g>=BD_MAX?'สมบูรณ์':`${nf(C.xp)}/${nf(bdNeed(C.g))}`}</b></div>${gate?`<small style="color:#ff8a78">ขั้นถัดไปต้องถึงขอบเขต${REALM[BDR[nx]].n}</small>`:''}
 <div class="note" style="margin-top:4px"><b>พลังพิเศษรายขั้น</b></div>${spxH(BDP,C.g)}</div>
 <div class="bs">${eq?'<button class="sbtn warn" data-a="bdon">ถอด</button>':'<button class="sbtn" data-a="bdon">สวม</button>'}</div></div>`}
{const _ap=artsPanel;artsPanel=function(){let h=_ap();if(!S.bd)return h;
 if(bdOn()){const empty=`<div class="it"><span class="g" style="color:${ARTC.body.c}">${ARTC.body.g}</span><div><b>${ARTC.body.n} · ว่าง</b>`;const i=h.indexOf(empty);if(i>=0){const j=h.indexOf('</div></div>',i)+12;h=h.slice(0,i)+bdCard(1)+h.slice(j)}else h=bdCard(1)+h}
 else{const k=h.indexOf('<h3>เคล็ดวิชาที่มี');const card=bdCard(0);if(k>=0){const e=h.indexOf('</h3>',k)+5;h=h.slice(0,e)+card+h.slice(e)}else h+=`<h3>เคล็ดวิชาที่มี</h3>`+card}return h}}
{const _ax=actX;actX=function(k,v,x){if(k==='dtgo'){dtGo();return true}if(k==='dtback'){closeModal();const p=dtGatePos();goWorld('i',{x:p.x,y:p.y+4},WD.i.n);return true}if(k==='dtiw'){dtAbsorb();return true}if(k==='bdon'){bdToggle();return true}
 if(k==='aeq'&&S&&S.bd&&S.bd.on){const a=artOf(+v);if(a&&ART[a.k].c==='body'){S.bd.on=0;S.bd.prev=null}}return _ax(k,v,x)}}
// ── once absorbed, the realm hangs in the inner starfield as a dark planet
{const _is=iSpaceScene;iSpaceScene=function(){const sc=_is();try{if(S.dt&&S.dt.iw){const cx=IOW/2,cy=IOH/2,p=nearWalk(sc,cx-34,cy+30);sc.objs.push({k:'dtpl',x:p.x,y:p.y,r:5,lab:'ลงสู่แดนสุสานทมิฬ',use:()=>{S.iwSp={x:p.x,y:p.y+6};S.unlocked.DT=1;goWorld('DT',null,WD.DT.n)},
 draw:(o,t)=>{const X=sx(o.x),Y=sy(o.y),z=TZ(),R0=3.4*z;ctx.save();const g=ctx.createRadialGradient(X-R0*.35,Y-R0*.35,R0*.1,X,Y,R0);g.addColorStop(0,'#7a2a4a');g.addColorStop(.6,'#2a0a1a');g.addColorStop(1,'#08020a');ctx.fillStyle=g;ctx.beginPath();ctx.arc(X,Y,R0,0,6.28);ctx.fill();
  ctx.globalCompositeOperation='lighter';ctx.strokeStyle='rgba(255,60,90,.5)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(X,Y,R0*1.04,0,6.28);ctx.stroke();glowDot(X,Y,R0*1.5,'#ff2a4a',.18+.05*Math.sin(t*2));ctx.restore();label('冥 แดนสุสานทมิฬ',o.x,o.y-4.6,'#ff8a9a',12,1)}})}}catch(x){console.error(x)}return sc}}
setTimeout(()=>{if(window.__G)Object.assign(window.__G,{dtS,dtGo,dtGatePos,dtWin,bdGive,bdToggle,dtAbsorb,demonCity,refreshWorldObjsOf})},0);
// ── v81 fix: fusing a galaxy makes every star in it the player's own (lord), their lands owned, for old saves too
function galStarsFuse(g){if(!g)return 0;const L=g.our?(S.O?S.O.stars:[]):g.stars||[];let n=0;for(const s of L){if(!s.lord)n++;s.lord=1;s.own=1;for(const v of[s,typeof iStar==='function'?iStar(s):null]){if(!v)continue;const w=swId(v),D=S.W[w];if(D&&D.cities)for(const q of D.cities.concat(D.sects)){q.own=1;q.rep=Math.max(q.rep||0,80)}}}return n}
function galFuseFix(){if(!S||!S.GX)return;for(const g of S.GX.gals)if(g.our?S.GX.ourFused:g.fused)galStarsFuse(g)}
{const _gc=galRiftClear;galRiftClear=function(e,rf){_gc(e,rf);try{if(rf&&rf.kind==='gfuse'){const n=galStarsFuse(galById(rf.gal));PS=pst();if(n)log(`ดวงดาว ${n} ดวงในดาราจักรหลอมเป็นของท่าน ท่านเป็นจ้าวดวงดาวทุกดวง`,'gold');save()}}catch(x){console.error(x)}}}
{const _b=boot;boot=function(st){const r=_b(st);try{galFuseFix()}catch(x){console.error(x)}return r}}
{const _bi=bakeInterior;bakeInterior=function(sc){if(sc&&sc.w==='DT'&&!sc.pal&&sc.kind!=='dun')sc.pal={0:[70,62,72],1:[48,58,46],2:[92,80,84],3:[44,34,48],4:[34,22,30],5:[40,20,40],6:[40,52,40],11:[90,70,70],12:[70,54,58]};return _bi(sc)}}
setTimeout(()=>{if(window.__G)Object.assign(window.__G,{galStarsFuse,galFuseFix})},0);
// ── v83: everything hostile from แดนเซียน upward is ×10 (hp, attack, defence). Worlds whose top level stays in the mortal band (ภพมนุษย์, low stars) are unchanged
const FOE_UP=10,foeUpW=w=>w!=='m'&&!!WD[w]&&(WD[w].L1||0)>WD.m.L1;
{const _mk=mkFoe;mkFoe=function(L,w,x,y,o){const e=_mk(L,w,x,y,o);if(e&&!e.civ&&foeUpW(w)){e.hp*=FOE_UP;e.mhp*=FOE_UP;e.atk*=FOE_UP;e.def*=FOE_UP;e.up10=1}return e}}

// ── tavern rumours point the way (direction + distance from the town); once heard, the spot is marked on the world map
function xRumor(st,w){const R0=S.rum||(S.rum={}),f=(x,y)=>`ทาง${dirTH(x-st.x,y-st.y)} ห่างไปราว ${Math.round(hyp(x-st.x,y-st.y))} ลี้`;
 if(w==='m'){const d=wspPlace(),s=wspS();R0.wsp=1;return s.book&&s.boss?`วังลับโบราณกลางทะเล${f(d.x,d.y)} ถูกผู้กล้าบุกทะลวงไปแล้ว แต่ยังมีแร่และสมุนไพรให้เก็บ`:`ชาวประมงเล่าว่าเห็นวังโบราณลอยอยู่กลางทะเลลึก${f(d.x,d.y)} ต้องบินข้ามทะเลไป (แก่นทองขึ้นไป) ว่ากันว่าข้างในซ่อนคัมภีร์กระบี่ทลายพิภพ`}
 if(w==='i'){const p=dtGatePos(),s=dtS();R0.dt=1;return s.won?`ค่ายกลทมิฬ${f(p.x,p.y)} ยังเปิดอยู่ แต่ประมุขมารบรรพกาลสิ้นแล้ว สายมารไม่กล้าออกมาอีก`:`ระวังตัวด้วย มีค่ายกลทมิฬ${f(p.x,p.y)} ${s.g?'ผนึกถูกทำลายแล้ว ทางสู่แดนสุสานทมิฬเปิดอยู่':`มีจักรพรรดิมาร (${REALM[11].n}) เฝ้าอยู่`} สายมารที่บุกเมืองต่างๆ ล้วนมาจากแดนนั้น`}
 if(w==='DT'){const D=S.W.DT,a=(D.dtarr||[]).slice().sort((p,q)=>hyp(p.x-st.x,p.y-st.y)-hyp(q.x-st.x,q.y-st.y))[0],hq=D.sects.find(s=>s.dtHQ);R0.dta=1;return(a?`ค่ายกลฝึกฝนทมิฬที่ใกล้สุดอยู่${f(a.x,a.y)} นั่งสมาธิในวงได้ปราณ ×${DTARM} · `:'')+(hq?`สำนักใหญ่มารบรรพกาลอยู่${f(hq.x,hq.y)}`:'')}
 return null}
function xMapDots(D,dot,k2){const R0=S.rum||{};if(D.wsp&&R0.wsp)dot(D.wsp.x,D.wsp.y,'#cfe6ff',4*k2);if(D.dtg&&R0.dt)dot(D.dtg.x,D.dtg.y,'#ff3a5a',4*k2);if(D.dtarr&&R0.dta)for(const a of D.dtarr)dot(a.x,a.y,'#b08aff',3*k2)}
setTimeout(()=>{if(window.__G)Object.assign(window.__G,{xRumor})},0);
