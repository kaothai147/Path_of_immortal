
// ═════════════ v65: the qi-less world (hard mode, mortal fate only) · gold currency · bandit caves hold 20 spirit stones that power the exit array · the damaged immortal sword
const NQC=[{n:'ถ้ำหมาป่าโจร',st:3},{n:'ถ้ำเหมืองร้าง',st:3},{n:'ถ้ำลมหวน',st:3},{n:'ถ้ำหินดำ',st:3},{n:'ถ้ำธารใต้ดิน',st:3},{n:'ถ้ำโครงกระดูก',st:3,crx:1},{n:'ถ้ำหุบกระบี่หัก',st:2,sword:1}],NQ_NEED=20;
let TDIFF='normal',NQSC=null;
const inNQ=()=>!!(SC&&SC.nq);
function nqInit(){S.hard=1;S.nq={st:0,gold:20,got:{},out:0}}
function nqGold(n){S.nq.gold=Math.max(0,S.nq.gold+n)}

// ── title: difficulty row; hard forces the mortal fate
{const _fp=fatePick;fatePick=function(){return _fp()+`<label>ความยาก</label><div class="grid2" id="diffp"><button class="sbtn ${TDIFF==='normal'?'hot':''}" data-a="tdiff:normal" style="padding:8px">ปกติ</button><button class="sbtn ${TDIFF==='hard'?'hot':''}" data-a="tdiff:hard" style="padding:8px">ยาก · โลกไร้ปราณ</button></div><p class="note" id="diffn" style="margin:4px 0 0">${diffNote()}</p>`}}
function diffNote(){return TDIFF==='hard'?'เริ่มเป็นปุถุชนในโลกไร้ปราณ บำเพ็ญไม่ได้ ใช้ทองแทนหินวิญญาณ ต้องรวบรวมหินวิญญาณ 20 ก้อนจากถ้ำโจรเพื่อเปิดค่ายกลออกสู่โลกมนุษย์ · เล่นได้เฉพาะปุถุชนธรรมดา':'เริ่มในภพมนุษย์ตามปกติ'}
function diffSync(){document.querySelectorAll('[data-a^="tdiff:"]').forEach(b=>b.classList.toggle('hot',b.dataset.a==='tdiff:'+TDIFF));document.querySelectorAll('[data-a^="tfate:"]').forEach(b=>b.classList.toggle('hot',b.dataset.a==='tfate:'+TFATE));const n=$('#diffn');if(n)n.textContent=diffNote();const d=$('#fated');if(d)d.textContent=fateOf(TFATE).d}

// ── the world: a small grey island, one village, seven bandit caves and a dead teleport array
function nqScene(){const W=140,H=100,cx=70,cy=50,sc=mkScene('nqw',W,H),t=sc.t;sc.w='m';sc.name='โลกไร้ปราณ';sc.nq=1;
 sc.pal={5:[46,54,66],1:[122,116,96],6:[86,92,72],11:[152,142,118],0:[110,104,90]};const old=seed;seed=(S.seed^0x3c6ef372)|0;const R0=40;
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const a=Math.atan2(y-cy,x-cx),r=R0*(1+.15*Math.sin(a*3+1.3)+.08*Math.sin(a*5+.4)),d=hyp((x-cx)*.75,y-cy);t[y*W+x]=d>r?5:d>r-1.3?11:(rand()<.1&&hyp(x-cx,y-cy)>10?6:1)}
 for(let i=0;i<W*H;i++)sc.walk[i]=t[i]===1||t[i]===11?1:0;
 sc.huts=[];for(let k=0;k<6;k++){const a=k*1.047+.5,x=Math.round(cx+Math.cos(a)*9)-2,y=Math.round(cy+Math.sin(a)*6)-2;sc.huts.push({x,y,big:k===0});for(let yy=y;yy<y+3;yy++)for(let xx=x;xx<x+4;xx++)sc.walk[yy*W+xx]=0}
 for(let yy=cy-3;yy<=cy+4;yy++)for(let xx=cx-6;xx<=cx+6;xx++)if(t[yy*W+xx]===6){t[yy*W+xx]=1;sc.walk[yy*W+xx]=1}
 const lab=(s,c)=>(o)=>{drawSpr(deco('board'),o.x,o.y+.3,1);label(s,o.x,o.y-1.1,c||'#ffe08a',11,1)};
 sc.objs.push({k:'nqshop',x:cx-3.5,y:cy+1.5,r:1.6,lab:'ร้านค้าหมู่บ้าน',use:openNQShop,draw:lab('ร้านค้า · ใช้ทอง')});
 sc.objs.push({k:'nqinn',x:cx+3.5,y:cy+1.5,r:1.6,lab:'โรงเตี๊ยม · ฟังข่าวลือ',use:nqRumor,draw:lab('โรงเตี๊ยม')});
 const ap=nearWalk(sc,cx,cy-16);sc.objs.push({k:'nqarr',x:ap.x,y:ap.y,r:2.2,lab:'ค่ายกลเคลื่อนย้ายโบราณ',use:openNQArr,draw:drawNQArr});
 sc.caves=NQC.map((q,i)=>{const a=i*.9+.35,d=R0*(i===6?.86:.5+.05*i),p=nearWalk(sc,cx+Math.cos(a)*d/.75,cy+Math.sin(a)*d);const o={k:'nqcave',i,x:p.x,y:p.y,r:1.4,lab:'เข้า'+q.n,use:()=>goNQCave(i),draw:(o2)=>{drawSpr(caveIcon('cave'),o2.x,o2.y+.5,1);const left=nqLeft(i);label(`${q.n}${left?` · หินวิญญาณ ${left}`:' · เก็บหมดแล้ว'}`,o2.x,o2.y-.9,left?'#9fe0ff':'#a09070',11,1)}};sc.objs.push(o);return o});
 for(const o of sc.objs)for(let yy=Math.floor(o.y-3);yy<=o.y+3;yy++)for(let xx=Math.floor(o.x-3);xx<=o.x+3;xx++){if(xx<1||yy<1||xx>=W-1||yy>=H-1)continue;const j=yy*W+xx;if(t[j]===6&&hyp(xx+.5-o.x,yy+.5-o.y)<3){t[j]=1;sc.walk[j]=1}}
 for(let i=0;i<10;i++){const p=nearWalk(sc,cx+(rand()-.5)*18,cy+(rand()-.5)*12);sc.npcs.push({x:p.x,y:p.y,tx:p.x,ty:p.y,robe:pick(['#6a5a48','#5a5e66','#6a4a40','#4e5a4a']),trim:'#b8a888',hair:pick(['#1a1414','#3a2a1a','#888']),name:pname(),t:rand()*3,walk:1,sty:pick(['m','f','old'])})}
 seed=old;bakeInterior(sc);const g=sc.cv.getContext('2d');for(const h of sc.huts)drawHut(g,h.x*TS,h.y*TS,h.big);nqDrab(sc,.75);return sc}
function nqDrab(sc,a){const g=sc.cv.getContext('2d');g.save();g.globalCompositeOperation='saturation';g.fillStyle=`rgba(128,128,128,${a})`;g.fillRect(0,0,sc.cv.width,sc.cv.height);g.restore()}
function nqLeft(i){let n=0;for(let j=0;j<NQC[i].st;j++)if(!S.nq.got[`s${i}_${j}`])n++;return n}
function drawNQArr(o,t){const X=sx(o.x),Y=sy(o.y),z=cam.z,f=Math.min(1,S.nq.st/NQ_NEED);ctx.save();ctx.strokeStyle=`rgba(${f>=1?'127,232,208':'150,150,140'},.9)`;ctx.lineWidth=2;
 for(let i=0;i<3;i++){ctx.beginPath();ctx.ellipse(X,Y,(2.2-i*.6)*TS*z,(2.2-i*.6)*TS*z*.45,f>0?t*(i%2?-1:1)*f:0,0,6.283);ctx.setLineDash(i===1?[6,5]:[]);ctx.stroke()}ctx.setLineDash([]);
 for(let k=0;k<NQ_NEED;k++){const a=k/NQ_NEED*6.283,px=X+Math.cos(a)*2*TS*z,py=Y+Math.sin(a)*2*TS*z*.45;ctx.fillStyle=k<S.nq.st?'#9fe0ff':'#3a3a40';ctx.beginPath();ctx.arc(px,py,2.2*z,0,6.283);ctx.fill()}
 if(f>0){ctx.globalCompositeOperation='lighter';glowDot(X,Y,TS*z*2.4*f,'#7fe8d0',.25+.15*Math.sin(t*3))}ctx.restore();label(`ค่ายกลโบราณ · หินวิญญาณ ${S.nq.st}/${NQ_NEED}`,o.x,o.y-1.8,f>=1?'#7fe8d0':'#c8c0a8',12,1)}
function mkNQFoe(x,y,o){o=o||{};const e=mkFoe(1,'m',x,y,Object.assign({T:{n:'โจรภูเขา',sp:'man',hum:1,hp:o.chief?.6:.3,at:o.chief?.36:.24,df:.4},robe:o.chief?'#6a2a24':'#5a4636',name:o.chief?undefined:pick(['โจรภูเขา','โจรป่า','สมุนโจร','โจรถือมีด'])},o));e.r=0;e.s=o.chief?9:ri(2,8);e.nq=1;return e}
function goNQ(pos){closeModal();loading('โลกไร้ปราณ','ดินแดนที่ปราณเหือดแห้ง ไม่มีผู้ใดบำเพ็ญได้',()=>{const sc=nqScene();NQSC=sc;
 for(let k=0;k<7;k++){const p=freeTileR(sc);if(p&&hyp(p.x-70,p.y-50)>16)sc.foes.push(mkNQFoe(p.x,p.y))}
 const p=nearWalk(sc,pos?pos.x:70,pos?pos.y:55);setScene(sc,p.x,p.y);S.p.where={k:'nq',w:'m'};S.p.w='m';dirty=1})}
function goNQCave(i){const q=NQC[i];closeModal();loading(q.n,'ถ้ำโจรระดับปุถุชน',()=>{const d={cs:(S.seed*7+i*7919+13)|0,kind:'cave',name:q.n,w:'m',L:1},sc=dunScene(d);sc.kind='nqc';sc.nq=1;sc.nqi=i;sc.ref=null;sc.deco=[];bakeInterior(sc);nqDrab(sc,.5);
  const back=NQSC&&NQSC.caves?{x:NQSC.caves[i].x,y:NQSC.caves[i].y+1.4}:null;
  sc.objs=sc.objs.filter(o=>o.k!=='exit');sc.objs.push({k:'exit',portal:1,x:sc.start.x,y:sc.start.y-.2,r:1,lab:'ออกจากถ้ำ',use:()=>goNQ(back)});
  const sp=(sc.spawnAt||[]).slice();for(const p of sp.slice(0,5+i))sc.foes.push(mkNQFoe(p.x,p.y,{aggro:0}));
  const chief=mkNQFoe(sc.bossAt.x,sc.bossAt.y,{chief:1,name:'หัวหน้าโจร'+q.n.replace('ถ้ำ','')});sc.foes.push(chief);sc.chief=chief;
  const spots=sp.slice(5+i).concat(sp.slice(0,5+i).reverse());
  for(let j=0;j<q.st;j++){const key=`s${i}_${j}`;if(S.nq.got[key])continue;const p=j===0?{x:sc.bossAt.x+1.2,y:sc.bossAt.y}:spots[j]||sc.bossAt;
   sc.objs.push({k:'nqst',x:p.x,y:p.y,r:1.2,lab:'เก็บหินวิญญาณ',key,use:nqTake,draw:drawNQStone})}
  if(!S.nq.got['g'+i]&&spots[q.st+1]){const p=spots[q.st+1];sc.objs.push({k:'nqgold',x:p.x,y:p.y,r:1.2,lab:'เปิดหีบของโจร',use:o=>{if(S.nq.got['g'+i])return;S.nq.got['g'+i]=1;const g=ri(15,40);nqGold(g);toast(`พบทอง ${g} ตำลึง`,'gold');sc.objs=sc.objs.filter(x=>x!==o);dirty=1},draw:(o2)=>{drawSpr(deco('chest'),o2.x,o2.y+.3,1.1);label('หีบโจร',o2.x,o2.y-.9,'#ffd84a',11,1)}})}
  if(q.crx&&!S.nq.got.crx){const p={x:sc.bossAt.x,y:sc.bossAt.y-1.4};sc.objs.push({k:'nqcrx',x:p.x,y:p.y,r:1.4,lab:'เปิดหีบศิลาโบราณ',use:o=>{if(SC.chief&&!SC.chief.dead){toast('หัวหน้าโจรนั่งทับหีบศิลาอยู่ จงกำจัดมันก่อน','war');return}S.nq.got.crx=1;SC.objs=SC.objs.filter(x=>x!==o);crxGive()},draw:drawCrxAltar})}
  if(q.sword&&!S.nq.got.sword){const p={x:sc.bossAt.x-1.2,y:sc.bossAt.y};sc.objs.push({k:'nqsw',x:p.x,y:p.y,r:1.3,lab:'ดึงกระบี่ที่ปักอยู่ในหิน',use:nqSwordTake,draw:drawStuckSword})}
  setScene(sc,sc.start.x+1,sc.start.y);S.p.where={k:'nq',w:'m'}})}
function drawNQStone(o,t){const X=sx(o.x),Y=sy(o.y),z=cam.z;drawSpr(deco('crystal'),o.x,o.y+.2,1);ctx.save();ctx.globalCompositeOperation='lighter';glowDot(X,Y-3*z,6*z,'#9fe0ff',.5+.3*Math.sin(t*4+o.x));ctx.restore();label('หินวิญญาณ',o.x,o.y-.9,'#9fe0ff',11,1)}
function drawCrxAltar(o,t){const X=sx(o.x),Y=sy(o.y),z=cam.z;ctx.save();ctx.fillStyle='#4a4640';ctx.fillRect(X-8*z,Y-7*z,16*z,8*z);ctx.fillStyle='#6a645a';ctx.fillRect(X-9*z,Y-9*z,18*z,3*z);ctx.font=`900 ${6*z}px serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.globalCompositeOperation='lighter';ctx.fillStyle=`rgba(255,215,130,${.55+.3*Math.sin(t*2)})`;ctx.fillText('創',X,Y-3*z);glowDot(X,Y-4*z,10*z,'#ffd27a',.18+.1*Math.sin(t*2));ctx.restore();label('หีบศิลาโบราณ',o.x,o.y-1.8,'#ffd27a',11,1)}
function drawStuckSword(o,t){const X=sx(o.x),Y=sy(o.y),z=cam.z;ctx.save();ctx.fillStyle='#55504a';ctx.beginPath();ctx.ellipse(X,Y,9*z,4*z,0,0,6.283);ctx.fill();ctx.translate(X,Y-2*z);ctx.rotate(.12);
 ctx.fillStyle='#b8b8c0';ctx.fillRect(-1.3*z,-16*z,2.6*z,16*z);ctx.fillStyle='#6a5a3a';ctx.fillRect(-4*z,-17*z,8*z,1.6*z);ctx.fillStyle='#3a2a1a';ctx.fillRect(-1*z,-22*z,2*z,5*z);ctx.strokeStyle='#2a2a30';ctx.lineWidth=z*.5;ctx.beginPath();ctx.moveTo(-1*z,-9*z);ctx.lineTo(1*z,-7*z);ctx.lineTo(-.5*z,-4*z);ctx.stroke();
 ctx.globalCompositeOperation='lighter';glowDot(0,-10*z,7*z,'#fff3b0',.15+.12*Math.sin(t*2));ctx.restore();label('กระบี่หักปักหิน',o.x,o.y-2,'#fff3b0',11,1)}
function nqTake(o){if(S.nq.got[o.key])return;S.nq.got[o.key]=1;S.nq.st++;SC.objs=SC.objs.filter(x=>x!==o);fxBurst(o.x,o.y,'#9fe0ff');banner('หินวิญญาณ',`${S.nq.st}/${NQ_NEED}`,'#9fe0ff',2,1);log(`เก็บหินวิญญาณได้ (${S.nq.st}/${NQ_NEED})`,'gold');dirty=1}
function nqSwordTake(o){if(SC.chief&&!SC.chief.dead){toast('หัวหน้าโจรเฝ้ากระบี่อยู่ จงกำจัดมันก่อน','war');return}S.nq.got.sword=1;SC.objs=SC.objs.filter(x=>x!==o);const it=mkISword();S.inv.push(it);if(!S.p.eq.wpn)S.p.eq.wpn=it.id;PS=pst();
 banner('กระบี่เซียนชำรุด','กระบี่ของเซียนที่ร่วงหล่นสู่โลกนี้ พลังถูกกดลงเหลือระดับปุถุชน','#fff3b0',4);log('ได้รับกระบี่เซียนชำรุด · ฟื้นฟูได้ด้วยการต่อสู้ แต่ต้องออกสู่โลกมนุษย์ก่อนพลังจึงจะเริ่มฟื้นคืน','gold');dirty=1}

// ── the damaged immortal sword: mortal grade, high potential, restores with battle experience up to เซียน once you reach the human world
const ISW_MAX=5,iswNeed=g=>Math.round(25*Math.pow(3,g)),iswGate=g=>2*g-3;
function mkISword(){const it={id:uid(),s:'wpn',g:1,el:'ทอง',n:'กระบี่เซียนชำรุด',pw:0,gd:0,hp:0,sp:0,bk:0,cr:0,lv:0,pot:2,isw:1,sxp:0,val:1};iswStat(it);return it}
function iswStat(it){it.pw=+(.19*it.g).toFixed(2);it.cr=+(.015*it.g).toFixed(3);it.n=it.g>=ISW_MAX?'กระบี่เซียนคืนชีพ':'กระบี่เซียนชำรุด'}
function iswGain(e){const it=eqWpn();if(!it||!it.isw||it.g>=ISW_MAX)return;if(!S.nq||!S.nq.out)return;it.sxp+=(1+e.r)*(e.boss||e.king?6:e.chief?2:1);
 while(it.g<ISW_MAX&&it.sxp>=iswNeed(it.g)&&S.p.r>=iswGate(it.g+1)){it.sxp-=iswNeed(it.g);it.g++;iswStat(it);PS=pst();banner(it.n,`ฟื้นคืนสู่ระดับ${gN(it)}`,GRD[it.g].c,3,1);log(`${it.n}ฟื้นคืนสู่ระดับ${gN(it)}`,'gold')}dirty=1}
{const _is=itStat;itStat=function(it){let h=_is(it);if(it&&it.isw){h+=it.g>=ISW_MAX?' · ฟื้นคืนสมบูรณ์':!(S.nq&&S.nq.out)?' · ผนึกแน่น ต้องออกสู่โลกมนุษย์ก่อนจึงจะฟื้นฟูได้':` · ฟื้นฟู ${nf(it.sxp)}/${nf(iswNeed(it.g))}${S.p.r<iswGate(it.g+1)?` (ต้องถึงขอบเขต${REALM[iswGate(it.g+1)].n})`:''}`}return h}}

// ── village services
function openNQShop(){const d=S.day;if(!S.nq.shop||S.nq.shop.d!==d){S.nq.shop={d,it:[mkItem(1,'wpn'),mkItem(1,'arm'),mkItem(1,'wpn')].map(it=>{it.gp=it.s==='wpn'?60:50;return it})}}
 const sh=S.nq.shop;modal(`<h2>ร้านค้าหมู่บ้าน</h2><p>ทองของท่าน: <b style="color:#ffd84a">${nf(S.nq.gold)}</b> ตำลึง · โลกนี้ไม่รู้จักหินวิญญาณ</p><div class="shop">
 <div class="it"><span class="g">藥</span><div><b>ยาสมุนไพรห้ามเลือด</b><small>ฟื้นโลหิต (ใช้ปุ่มยา)</small></div><div class="bs"><button class="sbtn hot" data-a="nqb:heal">ซื้อ</button><span class="cost">12 ทอง</span></div></div>
 ${sh.it.map((it,i)=>it.sold?'':`<div class="it" style="--gc:${GRD[it.g].c}"><span class="g">${it.s==='wpn'?'劍':'甲'}</span><div><b>${it.n}</b><small>${itStat(it)}</small></div><div class="bs"><button class="sbtn hot" data-a="nqb:${i}">ซื้อ</button><span class="cost">${it.gp} ทอง</span></div></div>`).join('')}</div>
 <p class="note">ปล้นโจรและเปิดหีบในถ้ำเพื่อหาทองเพิ่ม · สินค้าเปลี่ยนทุกวัน</p>`)}
function nqRumor(){const L=['ค่ายกลหินทางเหนือของหมู่บ้านเคยพาผู้คนไปสู่โลกที่มีปราณ แต่หินวิญญาณที่ป้อนพลังถูกโจรขนไปซ่อนในถ้ำหมดแล้ว ต้องใช้ถึงยี่สิบก้อน',
 'โจรพวกนี้เป็นแค่ปุถุชนเหมือนเรา แต่หัวหน้าโจรแต่ละถ้ำร้ายกาจนัก เตรียมยาไปให้พร้อม',
 'ไกลสุดขอบเกาะมีถ้ำหุบกระบี่หัก เล่ากันว่ามีกระบี่ของเซียนตกลงมาจากฟ้าปักอยู่ในหิน แต่หัวหน้าโจรยึดถ้ำนั้นไว้',
 'คนแก่ในหมู่บ้านเล่าว่าหัวหน้าโจรถ้ำโครงกระดูกนั่งทับหีบศิลาโบราณที่สลักอักษร「創」ไว้ ไม่มีใครเปิดออก',
 'ในโลกนี้ไม่มีปราณ ต่อให้นั่งสมาธิทั้งชีวิตก็ไม่มีวันเปิดเส้นลมปราณได้ ทางเดียวคือออกไปจากที่นี่'];
 modal(`<h2>โรงเตี๊ยม</h2>${L.map(s=>`<p>“${s}”</p>`).join('')}`)}
function openNQArr(){const ok=S.nq.st>=NQ_NEED;modal(`<h2>ค่ายกลเคลื่อนย้ายโบราณ</h2><p>อักษรค่ายกลซีดจางเพราะขาดพลังงาน ต้องวางหินวิญญาณครบ ${NQ_NEED} ก้อนจึงจะเปิดทางสู่โลกมนุษย์ได้</p><p>หินวิญญาณที่รวบรวมได้: <b style="color:#9fe0ff">${S.nq.st}/${NQ_NEED}</b></p>
 ${ok?`<p class="note">เมื่อออกไปแล้วจะกลับมาไม่ได้อีก ทองทั้งหมด ${nf(S.nq.gold)} ตำลึงจะแลกเป็นหินวิญญาณ</p><button class="go" data-a="nqgo">ป้อนหินวิญญาณ · ออกสู่โลกมนุษย์</button>`:`<p class="note">ยังขาดอีก ${NQ_NEED-S.nq.st} ก้อน · ตามหาในถ้ำโจรทั้งเจ็ด</p>`}`)}
function nqLeave(){if(S.nq.st<NQ_NEED)return;closeModal();S.nq.st-=NQ_NEED;S.nq.out=1;const g=S.nq.gold;S.res.s+=g;S.nq.gold=0;const c0=S.W.m.cities[0];S.p.last=c0.id;
 log(`ค่ายกลโบราณสว่างวาบ ท่านหลุดพ้นจากโลกไร้ปราณสู่ภพมนุษย์ · ทอง ${nf(g)} ตำลึงแลกเป็นหินวิญญาณ ${nf(g)}`,'gold');
 goSettle(c0,'ภพมนุษย์');setTimeout(()=>{banner('สู่ภพมนุษย์','ลมปราณไหลเวียนรอบกาย · บัดนี้ท่านบำเพ็ญได้แล้ว','#7fe8d0',4);toast('กด C เพื่อนั่งสมาธิ · ไปหาคัมภีร์บำเพ็ญที่หอคัมภีร์','gold')},1200)}

// ── rules of the qi-less world
{const _gq=gainQi;gainQi=function(q){if(inNQ())return;return _gq(q)}}
{const _tm=toggleMed;toggleMed=function(){if(inNQ()){toast('โลกนี้ไร้ปราณ นั่งสมาธิไปก็ไม่มีปราณให้ดูดซับ','war');return}return _tm()}}
{const _md=meDown;meDown=function(e){if(!inNQ())return _md(e);const p=S.p;p.deaths++;const lost=Math.floor(S.nq.gold*.2);nqGold(-lost);p.inj=S.t+DAY;PL.med=false;PS=pst();p.hp=PS.mhp*.5;
 toast(`ถูก${e?e.name:'ศัตรู'}ทำร้ายจนสลบ ชาวบ้านช่วยพากลับหมู่บ้าน · เสียทอง ${lost}`,'war');log(`พ่ายแพ้ต่อ${e?e.name:'ศัตรู'} · เสียทอง ${lost} และบาดเจ็บ 1 วัน`,'war');goNQ()}}
{const _kf=killFoe;killFoe=function(e){if(!inNQ()){_kf(e);try{iswGain(e)}catch(x){console.error(x)}return}
 const r0={s:S.res.s,c:S.res.c,h:S.res.h},m0=JSON.stringify(S.mat),n0=SC.fx.length;_kf(e);S.res.s=r0.s;S.res.c=r0.c;S.res.h=r0.h;S.mat=JSON.parse(m0);
 const g=e.chief?ri(25,45):ri(2,7);nqGold(g);for(let i=SC.fx.length-1;i>=n0;i--){const f=SC.fx[i];if(f&&f.txt&&typeof f.s==='string'&&f.s.includes('หินวิญญาณ')){f.s=`+${g} ทอง`;f.c='#ffd84a';break}}
 if(e.chief)log(`โค่น${e.name}ได้ · ได้ทอง ${g} ตำลึง`,'gold')}}
{const _ut=updTop;updTop=function(){_ut();if(inNQ()){const el=$('#loc');if(el)el.innerHTML=`<b>${SC.kind==='nqc'?SC.name:'โลกไร้ปราณ'}</b><br><span style="color:#ffd84a">ทอง ${nf(S.nq.gold)}</span> · <span style="color:#9fe0ff">หินวิญญาณ ${S.nq.st}/${NQ_NEED}</span>${SC.kind==='nqc'?` · โจรเหลือ ${SC.foes.filter(e=>!e.dead).length}`:''}`}}}
{const _gb=galBoot;galBoot=function(wh){if(wh&&wh.k==='nq'&&S.nq&&!S.nq.out){goNQ();return true}return _gb(wh)}}
{const _ax=actX;actX=function(k,v,x){switch(k){
 case'tdiff':TDIFF=v==='hard'?'hard':'normal';if(TDIFF==='hard')TFATE='mortal';diffSync();return true;
 case'tfate':{const r=_ax(k,v,x);if(v!=='mortal'&&TDIFF==='hard'){TDIFF='normal'}diffSync();return r}
 case'warp':if(inNQ()){toast('ยันต์ไร้ผลในโลกที่ไร้ปราณ','war');return true}break;
 case'nqgo':nqLeave();return true;
 case'nqb':{if(!S.nq)return true;if(v==='heal'){if(S.nq.gold<12){toast('ทองไม่พอ','war');return true}nqGold(-12);S.pill.heal++;toast('ซื้อยาสมุนไพร','');openNQShop();return true}
  const it=S.nq.shop&&S.nq.shop.it[+v];if(!it||it.sold)return true;if(S.nq.gold<it.gp){toast('ทองไม่พอ','war');return true}nqGold(-it.gp);it.sold=1;const cp=Object.assign({},it,{id:uid()});delete cp.gp;delete cp.sold;cp.val=Math.round(itVal(1,1)*.5);S.inv.push(cp);if(!S.p.eq[cp.s])S.p.eq[cp.s]=cp.id;PS=pst();toast(`ซื้อ${cp.n}`,'');openNQShop();dirty=1;return true}}
 return _ax(k,v,x)}}
setTimeout(()=>{if(window.__G)Object.assign(window.__G,{goNQ,goNQCave,nqLeave,mkISword,iswGain,nqsc:()=>NQSC})},0);
