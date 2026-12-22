// ═════════════ scenes: enter / leave
let dirty=1;const WSC={};
function allSt(){const o=[];for(const w of Object.keys(S.W))if(S.W[w]&&S.W[w].cities)o.push(...S.W[w].cities,...S.W[w].sects);return o}
function findSt(id){return allSt().find(s=>s.id===id)}
function here(){return SC&&(SC.kind==='city'||SC.kind==='sect')?SC.ref:null}
const TIPS=['ยิ่งขอบเขตต่างกัน พลังยิ่งห่างกันลิบลับ ผู้ที่ต่ำกว่าหนึ่งขอบเขตทำความเสียหายได้เพียงเสี้ยวเดียว','นั่งสมาธิบนเส้นชีพจรวิญญาณ (พื้นสีฟ้าเรือง) ได้ปราณเร็วขึ้น 2.5 เท่า','ยาทะลวงขอบเขตเพิ่มโอกาสทะลวงสำเร็จ 30%','ตั้งแต่แก่นทองขึ้นไป การทะลวงต้องฝ่าทัณฑ์สวรรค์ ต้องรับสายฟ้าให้รอดครบ 9 ครั้ง วงแดงพุ่งหลบได้ วงม่วงกดกันให้ตรงจังหวะ','อสูรที่อ่อนกว่าท่านสองขอบเขตจะหวาดกลัวและหนีไป','รากวิญญาณที่ตรงกับธาตุของวิชาและของวิเศษ เพิ่มพลังอีกมาก','เป็นเจ้าเมืองได้ด้วยการท้าประลองเจ้าเมือง หรือสร้างชื่อเสียงจนได้รับการแต่งตั้ง','ขอบเขตสร้างรากฐานขึ้นไปสามารถสถาปนาสำนักของตนเองบนแผนที่โลก'];
let loadT=null;
function loading(title,sub,fn){const L=$('#load');$('#ld-t').textContent=title;$('#ld-p').textContent=sub||pick(TIPS);$('#ld-b').style.width='0';L.classList.remove('hide');PL.path=null;PL.target=null;
 paused=true;requestAnimationFrame(()=>{$('#ld-b').style.width='45%';setTimeout(()=>{try{fn()}catch(e){console.error(e)}$('#ld-b').style.width='100%';clearTimeout(loadT);loadT=setTimeout(()=>{L.classList.add('hide');paused=false;lastT=performance.now()},420)},140)})}
function setScene(sc,x,y){SC=sc;if(!sc.lz)PL.ride=false;interT=null;PL.x=x;PL.y=y;PL.vx=0;PL.vy=0;PL.med=false;PL.orbit=null;PL.path=null;PL.dest=null;PL.target=null;dirty=1;clampCam(true)}
function goWorld(w,pos,title){loading(title||WD[w].n,null,()=>{if(!WSC[w])WSC[w]=worldScene(w);const sc=WSC[w];sc.foes=[];sc.items=[];sc.proj=[];sc.fx=[];sc.spT=0;refreshWorldObjsOf(sc);
 const D=S.W[w];let p=pos;if(!p){const c=D.cities[0];p=isSW(w)||w==='IW'?{x:D.plat.x,y:D.plat.y+3}:{x:c.x,y:c.y+3.4}}p=nearWalk(sc,p.x,p.y);S.p.w=w;setScene(sc,p.x,p.y);S.p.where={k:'world',w};save()})}
function refreshWorldObjsOf(sc){const D=S.W[sc.w];if(!D.duns)D.duns=[];if(D.dunsP){D.dunsP=0;for(let g=0;D.duns.length<NDUN&&g<NDUN*2;g++)spawnDun(sc.w)}sc.objs=[];for(const c of D.cities)sc.objs.push({k:'city',ref:c,x:c.x,y:c.y,r:2.6});for(const c of D.sects)sc.objs.push({k:'sect',ref:c,x:c.x,y:c.y,r:2.2});for(const d of D.duns)sc.objs.push({k:'dun',ref:d,x:d.x,y:d.y,r:1.4});sc.objs.push({k:'plat',ref:D.plat,x:D.plat.x,y:D.plat.y,r:1.6});if(!D.lairs)genLairs(sc.w);for(const l of D.lairs)sc.objs.push({k:'lair',ref:l,x:l.x,y:l.y,r:0});if(!D.sites)genSites(sc.w);ensureOrigin(sc.w);if(typeof ensureEyeRift==='function')ensureEyeRift(sc.w);for(const s of D.sites)sc.objs.push({k:'site',ref:s,x:s.x,y:s.y,r:1.6});swObjs(sc)}
function nearWalk(sc,x,y){x=clamp(x,1.5,sc.W-1.5);y=clamp(y,1.5,sc.H-1.5);for(let r=0;r<40;r+=.5)for(let a=0;a<6.28;a+=.4){const X=x+Math.cos(a)*r,Y=y+Math.sin(a)*r;if(canAt(sc,X,Y,.3))return{x:X,y:Y}}return{x,y}}
function goSettle(st,title){loading(title||st.name,null,()=>{const sc=settleScene(st);S.p.w=st.w;setScene(sc,sc.W/2,sc.H-4);if(st.demon&&!st.own)demonCity(sc,st);S.p.where={k:st.kind,id:st.id,w:st.w};S.p.last=st.id;if(!S.visited.includes(st.id)){S.visited.push(st.id);log(`เดินทางถึง${st.name}เป็นครั้งแรก · ค่ายกลเคลื่อนย้ายบันทึกที่นี่แล้ว`,'')}
 const rd=(S.raids||[]).find(r=>r.sid===st.id);if(rd)spawnRaid(sc,rd);save()})}
function leaveSettle(){const st=SC.ref;goWorld(st.w,{x:st.x,y:st.y+3.4},WD[st.w].n)}
function goDun(d){loading(d.name,`แนะนำขอบเขต ${rName(...rsOf(d.L))} ขึ้นไป`,()=>{const sc=dunScene(d);for(const p of sc.spawnAt||[])sc.foes.push(mkFoe(clamp(d.L+ri(-2,1),1,wcap(d.w)),d.w,p.x,p.y));
 sc.foes.push(mkFoe(clamp(d.L+2,1,wcap(d.w)),d.w,sc.bossAt.x,sc.bossAt.y,{boss:1,name:'ผู้พิทักษ์'+d.name.replace(/^(ถ้ำ|มิติลับ)/,'')}));setScene(sc,sc.start.x+1,sc.start.y);S.p.where={k:'dun',id:d.id,w:d.w}})}
function leaveDun(){if(SC.orift){leaveORift();return}const d=SC.site||SC.ref;goWorld(d.w,{x:d.x,y:d.y+1.8},WD[d.w].n)}
function bossDown(e){if(e.garr)return;if(SC.orift){oriftClear(e);return}if(SC.site){siteClear(e);return}const c=nearWalk(SC,e.x,e.y);SC.items.push({k:'chest',x:c.x,y:c.y});let ex=null;for(const a of[0,1.57,3.14,4.71,.78,2.36,3.93,5.5]){const x=c.x+Math.cos(a)*1.8,y=c.y+Math.sin(a)*1.8;if(canAt(SC,x,y,.35)){const pt=findPath(SC,PL.x,PL.y,x,y,6000),l=pt[pt.length-1];if(l&&(l.x|0)===(x|0)&&(l.y|0)===(y|0)){ex={x,y};break}}}if(!ex)ex=nearWalk(SC,PL.x+.8,PL.y);SC.objs.push({k:'exit',x:ex.x,y:ex.y,r:1.3,portal:1});const d=SC.ref,D=S.W[d.w];D.duns=D.duns.filter(x=>x.id!==d.id);if(WSC[d.w])refreshWorldObjsOf(WSC[d.w]);
 for(const q of S.q)if(q.k==='dun'&&q.w===d.w)qProg(q,1);toast(`พิชิต${d.name}! เปิดหีบสมบัติได้เลย`,'gold');log(`พิชิตผู้พิทักษ์${d.name}`,'gold')}
function openChest(it){const d=SC.ref,[r]=rsOf(d.L),rift=d.kind==='rift'||d.kind==='origin',DM=RMd();SC.items=SC.items.filter(x=>x!==it);const got=[];
 const st=Math.round(60*V(r)*(rift?1.6:1)*(.8+R()*.4)*DM);S.res.s+=st;got.push(`หินวิญญาณ ${nf(st)}`);const h=Math.round(8*V(r)*DM);S.res.h+=h;got.push(`สมุนไพร ${nf(h)}`);
 const g=clamp(gOf(r)+(rift?1:0)+(R()<.15?1:0),1,10);const i1=mkItem(g);i1.val=itVal(g,r);S.inv.push(i1);got.push(`${i1.n} [${GRD[g].n}]`);
 if(R()<(rift?.75:.45)){const t=mkTech(clamp(g-1+(R()<.4?1:0),1,10));learnTech(t);got.push(`วิชา${techName(t)}`)}
 if(R()<(rift?.4:.2)){const a=learnArt(mkArt(clamp(g-1+(rift&&R()<.4?1:0),1,10),pick(ARTCK)));got.push(artName(a))}
 {const mg=matTier(d.L),n1=(ri(1,3)+(rift?2:0))*DM,n2=(ri(1,3)+(rift?2:0))*DM;addMat('o',mg,n1);addMat('h',mg,n2);got.push(`${matName('o',mg)} ×${n1}`,`${matName('h',mg)} ×${n2}`)}
 if(R()<(rift?.18:.08)*DM){S.p.fruit++;got.push('ผลชำระรากวิญญาณ')}
 if(R()<.35){S.pill.brk[r+1]=(S.pill.brk[r+1]||0)+1;got.push(`ยาทะลวง${REALM[Math.min(MAXR,r+1)].n}`)}
 fxBurst(it.x,it.y,'#ffd84a');log(`เปิดหีบสมบัติ: ${got.join(', ')}`,'gold');toast('ได้รับ '+got.slice(2).join(', '),'gold');dirty=1;save()}
function learnTech(t){S.p.techs.push(t);const i=S.p.on.indexOf(0);if(i>=0)S.p.on[i]=t.id;buildSkbar()}
const itVal=(g,r)=>Math.round(25*V(Math.max(1,r))*Math.pow(2.2,g));
// duel with a city lord or sect master
function goArena(st){loading('ลานประลอง',`${st.lord.name} · ${rName(st.lord.r,st.lord.s)}`,()=>{const sc=arenaScene(st);const L=Lof(st.lord.r,st.lord.s);
 const f=mkFoe(L,st.w,20,9,{lord:1,name:st.lord.name,aggro:1,T:{n:st.lord.name,sp:'man',hum:1,hp:1,at:1.1,df:1.1},robe:rCol(st.lord.r)});sc.foes.push(f);setScene(sc,5.5,9);S.p.where={k:st.kind,id:st.id,w:st.w};toast('การประลองเริ่มขึ้น!','war')})}
function duelWin(){const st=SC.ref;const title=st.kind==='city'?'เจ้าเมือง':'เจ้าสำนัก';log(`ชนะ${st.lord.name}ในการประลอง! ท่านขึ้นเป็น${title}แห่ง${st.name}`,'gold');toast(`ท่านคือ${title}แห่ง${st.name}!`,'gold');
 takeOver(st);setTimeout(()=>goSettle(st,`${title}${st.name}`),900)}
function takeOver(st){st.own=1;st.rep=Math.max(st.rep,60);if(S.p.member===st.id)S.p.member=0;S.raids=(S.raids||[]).filter(r=>r.sid!==st.id);dirty=1;starChk(st)}
function duelLose(){const st=SC.ref;PS=pst();S.p.hp=PS.mhp*.3;toast(`พ่ายแพ้ต่อ${st.lord.name}`,'war');log(`พ่ายแพ้ในการประลองกับ${st.lord.name} (${rName(st.lord.r,st.lord.s)})`,'war');goSettle(st)}
// raids on owned settlements
function spawnRaid(sc,rd){const n=6;for(let i=0;i<n;i++){const p=nearWalk(sc,sc.W/2+(R()-.5)*14,18+(R()-.5)*8);sc.foes.push(mkFoe(rd.L,sc.w,p.x,p.y,{raid:1,aggro:1,T:{n:'ทัพ'+rd.name,sp:'man',hum:1,hp:1,at:1,df:1,rng:i%3===0?1:0}}))}
 sc.foes.push(mkFoe(rd.L+2,sc.w,sc.W/2,12,{raid:1,chief:1,aggro:1,name:'แม่ทัพ'+rd.name,T:{n:'แม่ทัพ',sp:'man',hum:1,hp:1.2,at:1.1,df:1.1}}));toast(`${rd.name}กำลังบุกที่นี่! กำจัดให้หมด`,'war')}
function raidWon(){const st=here();if(!st)return;const rd=(S.raids||[]).find(r=>r.sid===st.id);if(!rd)return;S.raids=S.raids.filter(r=>r!==rd);const g=Math.round(50*V(rsOf(rd.L)[0]));S.res.s+=g;st.rep=Math.min(100,st.rep+10);
 log(`ขับไล่${rd.name}ออกจาก${st.name}สำเร็จ · ได้ของที่ยึดมา ${nf(g)} หินวิญญาณ`,'gold');toast(`ปกป้อง${st.name}สำเร็จ!`,'gold')}

// ═════════════ quests
function qProg(q,n){if(q.done)return;q.c=Math.min(q.n,q.c+n);if(q.c>=q.n)qDone(q);dirty=1}
function qDone(q){q.done=1;const st=findSt(q.sid);S.res.s+=q.rs;const pr=Math.max(1,S.p.r),f=Math.min(1,QF(q.r)/QF(pr));const qi=S.p.r>0?qiNeed(S.p.r,S.p.s)*q.qf*f:20;gainQi(qi);
 if(st){st.rep=Math.min(100,st.rep+q.rep);if(st.kind==='sect'&&(S.p.member===st.id||st.own))S.p.contrib+=q.ct}
 toast(`ภารกิจสำเร็จ: ${q.t}`,'gold');log(`ภารกิจ "${q.t}" สำเร็จ · หินวิญญาณ ${nf(q.rs)} · ปราณ ${nf(qi)}${st?` · ชื่อเสียง${st.name} +${q.rep}`:''}${st&&st.kind==='sect'&&(S.p.member===st.id||st.own)?` · คุณูปการ +${q.ct}`:''}`,'gold');
 S.q=S.q.filter(x=>x!==q);save()}
function boardOf(st){const old=seed;seed=(st.id*7919+S.day*104729)|0;const [r]=rsOf(st.L),out=[],L=st.L;
 const kinds=['hunt','herb','dun','bounty','deliv','king'];const k0=Math.floor(rand()*6);for(let i=0;i<4;i++){const k=kinds[(k0+i)%6];const id=st.id*1000+S.day*10+i;let q;
  if(k==='hunt'){const n=4+Math.floor(rand()*6),mL=Math.max(WD[st.w].L0,L-3);q={k,n,minL:mL,t:`ล่าอสูร${rName(...rsOf(mL))}ขึ้นไป ${n} ตัว`}}
  else if(k==='herb'){const n=3+Math.floor(rand()*4);q={k,n,t:`เก็บสมุนไพรวิญญาณในป่า ${n} ต้น`}}
  else if(k==='dun'){q={k,n:1,t:`พิชิตถ้ำหรือมิติลับใน${WD[st.w].n} 1 แห่ง`}}
  else if(k==='deliv'){const g=clamp(cityTier(st)-(rand()<.5?1:0),1,10),mk=rand()<.5?'o':'h',n=2+Math.floor(rand()*4);q={k,n,mk,g,t:`ส่งมอบ${matName(mk,g)} ${n} ชิ้น`}}
  else if(k==='king'){q={k,n:1,t:`ปราบราชันอสูรใน${WD[st.w].n} 1 ตัว (ดูจุดแดงบนแผนที่โลก)`}}
  else{const t=getTerr(st.w);let p=null;for(let j=0;j<200&&!p;j++){const a=rand()*6.28,d=12+rand()*14,x=st.x+Math.cos(a)*d,y=st.y+Math.sin(a)*d;if(wWalkT(t,x,y))p={x:(x|0)+.5,y:(y|0)+.5}}if(!p)p={x:st.x+10,y:st.y};
   const nm=spick(['หัวหน้าโจร','มารร้าย','ผู้ทรยศ','จอมโจร'])+' '+pname();q={k,n:1,x:p.x,y:p.y,L:clamp(L+3,1,wcap(SC&&SC.w)),nm,t:`กำจัด${nm} (${rName(...rsOf(clamp(L+3,1,wcap(SC&&SC.w))))})`}}
  const mul=k==='king'?9:k==='bounty'?5:k==='dun'?4:k==='hunt'?1+q.n*.25:1+q.n*.2;Object.assign(q,{id,sid:st.id,w:st.w,c:0,r,rs:k==='deliv'?Math.round(matPrice(q.g)*q.n*1.9):Math.round(30*V(r)*mul),rep:k==='king'?15:k==='bounty'?12:6,ct:Math.round(8*(k==='deliv'?3:mul)),qf:k==='king'?.6:k==='bounty'?.45:k==='dun'?.4:k==='deliv'?.15:.2});out.push(q)}
 seed=old;return out}

// ═════════════ economy helpers
const pr=()=>Math.max(1,S.p.r);
const sR=st=>st.founded?pr():Math.max(1,rsOf(st.L)[0]);
function afford(c){for(const k in c)if((S.res[k]||0)<c[k])return false;return true}
function pay(c){if(!afford(c)){toast('ทรัพยากรไม่พอ','war');return false}for(const k in c)S.res[k]-=c[k];dirty=1;return true}
const RG={s:'石',h:'草',c:'核'},RN={s:'หินวิญญาณ',h:'สมุนไพร',c:'แก่นอสูร'};
function costH(c){return'<span class="cost">'+Object.entries(c).filter(([,v])=>v>0).map(([k,v])=>`<span class="${(S.res[k]||0)<v?'no':''}" title="${RN[k]}"><i style="font-family:var(--f-seal);font-style:normal">${RG[k]}</i>${nf(v)}</span>`).join(' ')+'</span>'}
function stInc(st){const r=sR(st),b=st.b;if(st.kind==='city')return{s:Math.round(25*V(r)*(b.mansion+.6*b.market)*(1+.1*b.inn)),h:0};const d=1+.03*(st.disc||0);return{s:Math.round(20*V(r)*(b.mine+.3*b.hall)*d),h:Math.round(12*V(r)*b.herb*d)}}
function discCap(st){return 5+6*(st.b.dorm||0)+3*(st.b.hall||0)}

// ═════════════ day tick
function newDay(){S.day++;avDay();iwDay();oDay();const inc={s:0,h:0},mine=allSt().filter(s=>s.own);
 for(const st of mine){const i=stInc(st);inc.s+=i.s;inc.h+=i.h}S.res.s+=inc.s;S.res.h+=inc.h;
 if(mine.length)log(`วันใหม่ · อาณาเขต ${mine.length} แห่งส่งรายได้ หินวิญญาณ ${nf(inc.s)}${inc.h?` สมุนไพร ${nf(inc.h)}`:''}`,'gold');
 S.raids=S.raids||[];
 for(const rd of S.raids.slice())if(S.day>rd.until){const st=findSt(rd.sid);S.raids=S.raids.filter(x=>x!==rd);if(!st||!st.own)continue;const ch=clamp(.35+.08*(st.b.wall||0)+.01*(st.disc||0)-.05*Math.max(0,rd.L-st.L)/STG,.1,.92);
  if(R()<ch){log(`${st.name}ต้านทัพ${rd.name}ได้ด้วยตนเอง`,'gold')}else if(st.founded){const lost=Math.floor(S.res.s*.2);S.res.s-=lost;const ks=Object.keys(st.b).filter(k=>st.b[k]>1);if(ks.length)st.b[pick(ks)]--;log(`${rd.name}ตี${st.name}แตก! ปล้นหินวิญญาณ ${nf(lost)} และทำลายอาคาร`,'war');toast(`${st.name}ถูกปล้น!`,'war')}
  else{st.own=0;st.lord={name:rd.name.replace(/^นิกาย|^สำนัก/,'')+' '+spick(GIV),...(()=>{const[r,s]=rsOf(rd.L+2);return{r,s}})()};st.rep=10;log(`${st.name}ถูก${rd.name}ยึดไป! ท่านเสียตำแหน่ง`,'war');toast(`เสีย${st.name}ให้${rd.name}`,'war')}}
 for(const st of mine)if(S.day>4&&!S.raids.some(r=>r.sid===st.id)&&!(S.dt&&S.dt.won&&(st.w==='m'||st.w==='i'))&&R()<.06){const L=clamp(Math.max(st.L+ri(0,4),PS.L-ri(3,9)),1,wcap(st.w));const rd={sid:st.id,L,until:S.day+2,name:'นิกายมาร'+nm2()};S.raids.push(rd);
  log(`${rd.name} (${rName(...rsOf(L))}) ยกทัพบุก${st.name}! กลับไปป้องกันภายใน 2 วัน มิฉะนั้นอาจเสียดินแดน`,'war');toast(`${st.name}ถูกบุก! รีบกลับไปป้องกัน`,'war')}
 for(const st of allSt())if(!st.own&&R()<.12){const L=Lof(st.lord.r,st.lord.s);if(L<st.L+14){const[r,s]=rsOf(L+1);st.lord.r=r;st.lord.s=s}}
 for(const w of WS.concat(SC&&(isSW(SC.w)||SC.w==='IW')&&S.W[SC.w]?[SC.w]:[])){const D=S.W[w];if(!D||!S.unlocked[w])continue;D.duns=D.duns.filter(d=>d.exp>=S.day||(SC&&SC.ref===d));for(let g=0;D.duns.length<NDUN&&g<NDUN*2;g++)spawnDun(w);if(WSC[w])refreshWorldObjsOf(WSC[w])}
 for(const k in STOCK)delete STOCK[k];dirty=1;save()}
const STOCK={};
function stockOf(st,k){const key=st.id+k;if(STOCK[key])return STOCK[key];const r=sR(st),g0=gOf(r),o={};
 if(k==='sutra')Object.assign(o,sutraStock(st));
 if(k==='smith'){o.items=[0,1,2,3].map(i=>{const it=mkItem(clamp(g0+ri(-1,1),1,gCap(st)),['wpn','arm','acc','wpn'][i]);it.val=itVal(it.g,r);return it})}
 return STOCK[key]=o}
