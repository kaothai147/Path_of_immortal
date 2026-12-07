
// ═════════════ fate choice (v64): clan heir · sect disciple · ancient immortal bloodline · ordinary mortal
const FATES=[
 {k:'clan',n:'ลูกหลานตระกูล',g:'家',c:'#f2c14e',d:'เกิดในตระกูลผู้ฝึกตน · รับเคล็ดวิชาตามระดับตระกูลฟรีที่หอคัมภีร์ตระกูล · ได้ส่วนแบ่ง 10% ของผลผลิตตระกูลทุกวัน · โค่นเจ้าตระกูลเพื่อครองทรัพยากรทั้งหมด'},
 {k:'sect',n:'ศิษย์สำนัก',g:'宗',c:'#6cb9ff',d:'เริ่มเป็นศิษย์สำนัก · ได้คัมภีร์บำเพ็ญพื้นฐานตามระดับสำนัก วิชาอื่นแลกด้วยคุณูปการที่หอคัมภีร์ · ได้ค่ายกลรวมปราณพื้นฐาน · คุณูปการ +20%'},
 {k:'blood',n:'สายเลือดเซียนโบราณ',g:'血',c:'#c39bff',d:'คัมภีร์บำเพ็ญระดับล้ำค่า 1 เล่ม · อาวุธระดับล้ำค่า 1 ชิ้น · ความเร็วบำเพ็ญ ×1.1'},
 {k:'mortal',n:'ปุถุชนธรรมดา',g:'凡',c:'#a7b1aa',d:'ไม่มีสิ่งใดติดตัว แม้แต่คัมภีร์บำเพ็ญหรือวิชาต่อสู้ · ต้องแสวงหาเองทุกอย่าง'}];
const CLANT=[null,{n:'ตระกูลเล็ก'},{n:'ตระกูลกลาง'},{n:'ตระกูลใหญ่'}],CLAN_N=['หลี่','หวัง','จาง','หลิว','เฉิน','หยาง','จ้าว','หลิน','ซู','มู่','เย่','ฉิน','เซียว','ลั่ว','ถัง'];
let TFATE='clan';
const fateOf=k=>FATES.find(f=>f.k===k);
function fatePick(){return`<style>#fatep .sbtn.hot b{color:inherit!important}</style><label>ชะตาชีวิต</label><div class="grid2" id="fatep" style="gap:6px">${FATES.map(f=>`<button class="sbtn ${TFATE===f.k?'hot':''}" data-a="tfate:${f.k}" style="padding:8px;text-align:left;line-height:1.35"><b style="color:${f.c}">${f.g} ${f.n}</b></button>`).join('')}</div><div class="card" id="fated" style="font-size:12.5px;line-height:1.55;color:var(--muted)">${fateOf(TFATE).d}</div>`}
{const _ts=titleScreen;titleScreen=function(){_ts();const b=document.querySelector('#ovl [data-a="start"]');if(b)b.insertAdjacentHTML('beforebegin',fatePick())}}

// clan economy: what the clan produces each day; the heir gets 10%, the head (after winning) everything
function clanProd(){const c=S.clan,b=[0,200,600,1800][c.g]||200;return Math.round(c.beaten?Math.max(b,10*V(S.p.r)*c.g)*1.5:b)}
function clanCity(){return S.clan&&findSt(S.clan.cid)}
function mkClan(c0){const r0=R(),g=r0<.4?1:r0<.85?2:3,el=S.p.root.el[0];
 const c={name:'ตระกูล'+pick(CLAN_N),cid:c0.id,g,beaten:0,head:{name:pname(),r:g+1,s:ri(2,8)},arts:[mkArt(g,'cult'),mkArt(g,'body'),mkArt(g,'cmb')],techs:[mkTech(g,'fly',el),mkTech(g,undefined,el)]};
 if(g>=2)c.arts.push(mkArt(g,'cult'));for(const a of c.arts)a.free=1;return c}
function clanArtsH(here){const c=S.clan;if(!c)return'';let h=`<h3>คลังวิชา${esc(c.name)} · ${CLANT[c.g].n} (${GRD[c.g].n})</h3><p class="note">ลูกหลานตระกูลรับได้ฟรีเล่มละครั้ง${here?'':' · ต้องอยู่ใน'+esc((clanCity()||{}).name||'เมืองของตระกูล')}</p><div class="shop">`;
 c.arts.forEach((a,i)=>{const C=ARTC[ART[a.k].c];h+=`<div class="it" style="--gc:${GRD[a.g].c}"><span class="g" style="color:${C.c}">${C.g}</span><div><b style="color:${GRD[a.g].c}">${artName(a)}</b><small>${C.n} · ${gN(a)} · ${artStH(a)}</small></div><div class="bs">${a.got?'<span class="note">รับแล้ว</span>':here?`<button class="sbtn hot" data-a="cla:${i}">รับ</button>`:''}</div></div>`});
 c.techs.forEach((t,i)=>{h+=`<div class="it" style="--gc:${GRD[t.g].c}"><span class="g" style="color:${ELC[t.el]}">${TT[t.t].g}</span><div><b style="color:${GRD[t.g].c}">${techName(t)}</b><small>${gN(t)} · ธาตุ${t.el} · ${TT[t.t].d}</small></div><div class="bs">${t.got?'<span class="note">รับแล้ว</span>':here?`<button class="sbtn hot" data-a="clt:${i}">รับ</button>`:''}</div></div>`});
 return h+'</div>'}
function clanPanel(){const c=S.clan;if(!c)return'';const cc=clanCity(),here=cc&&SC&&SC.ref===cc&&SC.kind!=='arena',p=clanProd();
 return`<h3>${esc(c.name)} · ${CLANT[c.g].n}</h3><div class="card" style="padding:8px 10px">${c.beaten?`<div class="row"><span>ท่านคือ<b style="color:var(--gold)">ประมุขตระกูล</b></span><span>รายได้ ${nf(p)}/วัน (100%)</span></div>`:`<div class="row"><span>เจ้าตระกูล ${esc(c.head.name)}</span><span style="color:${REALM[c.head.r].c}">${rName(c.head.r,c.head.s)}</span></div><div class="row"><span>ผลผลิตตระกูล ${nf(p)}/วัน</span><span>ส่วนแบ่ง 10% = ${nf(Math.round(p*.1))}</span></div>${here?`<button class="sbtn hot" data-a="clduel" style="width:100%;margin-top:6px">ท้าประลองเจ้าตระกูล</button>`:`<p class="note">กลับ${esc(cc?cc.name:'เมืองตระกูล')}เพื่อท้าประลองเจ้าตระกูล</p>`}`}</div>${clanArtsH(here)}`}
{const _av=avPanel;avPanel=function(){let h='';try{h=clanPanel()}catch(e){console.error(e)}return h+_av()}}
{const _sh=sutraH;sutraH=function(st){const c=S.clan;return(c&&st.id===c.cid?clanArtsH(true):'')+_sh(st)}}

function clanDuel(){const c=S.clan,cc=clanCity();if(!c||c.beaten||!cc)return;
 goArena({id:cc.id,w:cc.w,kind:cc.kind,name:c.name,lord:c.head,clan:1,city:cc})}
{const _dw=duelWin;duelWin=function(){const st=SC&&SC.ref;if(!st||!st.clan)return _dw();const c=S.clan;c.beaten=1;const lump=clanProd()*10;S.res.s+=lump;
 log(`ชนะ${c.head.name}! ท่านขึ้นเป็นประมุข${c.name} ครองทรัพยากรทั้งตระกูล ได้คลังสมบัติ ${nf(lump)} หินวิญญาณ · รายได้ตระกูลเข้าท่านทั้งหมดทุกวัน`,'gold');toast(`ท่านคือประมุข${c.name}!`,'gold');dirty=1;setTimeout(()=>goSettle(st.city),900)}}
{const _dl=duelLose;duelLose=function(){const st=SC&&SC.ref;if(!st||!st.clan)return _dl();PS=pst();S.p.hp=PS.mhp*.3;toast(`พ่ายแพ้ต่อเจ้าตระกูล${st.lord.name}`,'war');log(`พ่ายแพ้ในการประลองกับเจ้าตระกูล${st.lord.name} (${rName(st.lord.r,st.lord.s)})`,'war');goSettle(st.city)}}
{const _nd=newDay;newDay=function(){_nd();const c=S&&S.clan;if(!c)return;const g=Math.round(clanProd()*(c.beaten?1:.1));S.res.s+=g;log(`${c.name}ส่ง${c.beaten?'ผลผลิตทั้งหมด':'ส่วนแบ่ง 10%'} ${nf(g)} หินวิญญาณ`,'gold')}}

// sect disciples earn 20% more contribution
{const _qd=qDone;qDone=function(q){const c0=S.p.contrib;_qd(q);if(S.fate==='sect'&&S.p.contrib>c0)S.p.contrib=c0+Math.round((S.p.contrib-c0)*1.2)}}
// ancient bloodline cultivates 10% faster
{const _ps=pst;pst=function(){const o=_ps();if(S&&S.fate==='blood')o.cult*=1.1;return o}}

{const _ax=actX;actX=function(k,v,x){switch(k){
 case'tfate':if(!fateOf(v))return true;TFATE=v;document.querySelectorAll('[data-a^="tfate:"]').forEach(b=>b.classList.toggle('hot',b.dataset.a==='tfate:'+v));{const d=$('#fated');if(d)d.textContent=fateOf(v).d}return true;
 case'cla':case'clt':{const c=S&&S.clan,cc=clanCity();if(!c||!cc||SC.ref!==cc)return true;const it=(k==='cla'?c.arts:c.techs)[+v];if(!it||it.got)return true;it.got=1;
  if(k==='cla')learnArt(it);else{const t=Object.assign({},it,{id:uid()});delete t.got;delete t.free;S.p.techs.push(t);const j=S.p.on.indexOf(0);if(j>=0)S.p.on[j]=t.id;log(`ได้รับวิชา${techName(t)} [${gN(t)}] จาก${c.name}`,'gold')}
  PS=pst();dirty=1;if(document.querySelector('#ovl [data-a^="cla:"],#ovl [data-a^="clt:"]'))openBld('sutra');return true}
 case'clduel':closeModal&&closeModal();clanDuel();return true}
 return _ax(k,v,x)}}

startGame=function(){backupLocal();const nm=($('#pname').value||'').trim()||pname(),fate=TFATE;const st=newState(nm,tmpRoot,TSEX);st.fate=fate;S=st;UID=1000;for(const k in TERR)delete TERR[k];for(const k in WSC)delete WSC[k];loading('กำลังสร้างโลก','ภพมนุษย์กว้างใหญ่ไพศาล...',()=>{genWorld('m');
 const c0=S.W.m.cities[0],el=tmpRoot.el[0];let home=c0,msg='';
 const giveArt=a=>{S.p.arts.push(a);S.p.as[ART[a.k].c]=a.id};
 const giveFly=()=>{const t0=mkTech(1,'fly',el);S.p.techs.push(t0);S.p.on[0]=t0.id};
 if(fate==='clan'){giveArt({id:uid(),k:'basic',g:1,lv:1,xp:0});giveFly();S.clan=mkClan(c0);msg=`ลูกหลาน${S.clan.name} (${CLANT[S.clan.g].n}) แห่ง${c0.name}`}
 else if(fate==='sect'){const ss=S.W.m.sects.slice().sort((a,b)=>hyp(a.x-c0.x,a.y-c0.y)-hyp(b.x-c0.x,b.y-c0.y)),sc=ss[0];
  if(sc){home=sc;S.p.member=sc.id;S.p.contrib=10;const g=cityTier(sc);giveArt(mkArt(g,'cult'));msg=`ศิษย์${sc.name} (สำนักระดับ${GRD[g].n})`}else giveArt({id:uid(),k:'basic',g:1,lv:1,xp:0});
  giveFly();(S.arr||(S.arr=[])).push({id:uid(),k:'qi',i:0,at:null})}
 else if(fate==='blood'){giveArt(mkArt(3,'cult'));giveFly();const w=mkItem(3,'wpn');w.val=itVal(3,1);S.inv.push(w);S.p.eq.wpn=w.id;msg='ผู้สืบสายเลือดเซียนโบราณ'}
 else{msg='ปุถุชนธรรมดาผู้ไร้สิ่งติดตัว';if(typeof TDIFF!=='undefined'&&TDIFF==='hard'){nqInit();msg+=' ในโลกไร้ปราณ'}}
 S.p.last=home.id;S.p.where=S.nq?{k:'nq',w:'m'}:{k:home.kind,id:home.id,w:'m'};PS=pst();S.p.hp=PS.mhp;
 log(`${nm}ผู้มี${ROOTS[tmpRoot.t].n} · ${msg} · เริ่มต้นเส้นทางบำเพ็ญ ณ ${home.name}`,'gold');save();boot(S);
 setTimeout(()=>{if(fate==='clan')toast(`รับเคล็ดวิชาตระกูลได้ฟรีที่แท็บตัวละคร หรือหอคัมภีร์ของ${c0.name}`,'gold');else if(fate==='sect')toast('ท่านมีแบบค่ายกลรวมปราณ · วางได้ที่แท็บถุงเก็บ','gold');else if(S.nq)toast('โลกนี้ไร้ปราณ · รวบรวมหินวิญญาณ 20 ก้อนจากถ้ำโจรเพื่อเปิดค่ายกลทางเหนือของหมู่บ้าน','gold');else if(fate==='mortal')toast('ท่านไม่มีคัมภีร์บำเพ็ญ · ไปหาซื้อที่หอคัมภีร์หรือล่าจากอสูร','');
  if(!S.nq){toast('กด C หรือปุ่ม 坐 เพื่อนั่งสมาธิเปิดเส้นลมปราณ','gold');toast('เดินออกประตูใต้เพื่อออกสู่โลกกว้าง · กด M ดูแผนที่โลก','')}},1600)})};
setTimeout(()=>{if(window.__G)Object.assign(window.__G,{clanProd,clanDuel})},0);
