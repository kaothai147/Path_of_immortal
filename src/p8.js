// ═════════════ HUD & panel
function updTop(){const p=S.p;$('#h-realm').innerHTML=`<span style="color:${rCol(p.r)}">${rName(p.r,p.s)}</span>${p.inj>S.t?' <small style="color:#ff8a78;font:11px var(--f-body)">บาดเจ็บ</small>':''}`;
 $('#h-hp').style.width=clamp(p.hp/PS.mhp*100,0,100)+'%';$('#h-hpt').textContent=`${nf(Math.max(0,p.hp))}/${nf(PS.mhp)}`;
 $('#h-sp').style.width=clamp(p.sp/PS.msp*100,0,100)+'%';$('#h-spt').textContent=`${Math.floor(p.sp)}/${PS.msp}`;
 const need=qiNeed(p.r,p.s);$('#h-qi').style.width=clamp(p.qi/need*100,0,100)+'%';$('#h-qit').textContent=p.full?'เต็ม · ทะลวงได้':`${nf(p.qi)}/${nf(need)}`;
 $('#r-s').textContent=nf(S.res.s);$('#r-h').textContent=nf(S.res.h);$('#r-c').textContent=nf(S.res.c);$('#r-p').textContent=S.pill.heal;
 $('#day').textContent=dayTxt();
 const st=here();let loc='';if(SC){if(SC.kind==='world'){const L=zoneL(SC.w,PL.x,PL.y);loc=`<b>${WD[SC.w].n} · ${regionAt(SC.w,PL.x,PL.y)}</b><br>เขตอสูรระดับ ${rName(...rsOf(L))}${SC.t[(PL.y|0)*SC.W+(PL.x|0)]===8?' · <span style="color:#7fe8d0">เส้นชีพจรวิญญาณ ×2.5</span>':''}`}
  else if(st)loc=`<b>${st.name}</b><br>${st.own?`<span style="color:#7fe0a0">อาณาเขตของท่าน</span>`:`${st.kind==='city'?'เจ้าเมือง':'เจ้าสำนัก'} ${esc(st.lord.name)} · ${rShort(st.lord.r,st.lord.s)}`}${S.p.member===st.id?' · ศิษย์สำนัก':''}`;
  else if(SC.kind==='dun')loc=`<b>${SC.name}</b><br>ศัตรูเหลือ ${SC.foes.filter(e=>!e.dead).length}`;else loc=`<b>${SC.name}</b>`}
 if(PL.med)loc+=`<br><span style="color:var(--gold)">กำลังนั่งสมาธิ · ปราณ +${nf(qiRate())}/วิ</span>`;$('#loc').innerHTML=loc;
 const pm=$('#prompt');if(interT&&!ovlOpen){pm.hidden=false;pm.innerHTML=`<kbd>E</kbd>${interLabel(interT)}`}else pm.hidden=true;
 $('#b-pause').textContent=paused&&!ovlOpen?'▶':'❚❚'}
function buildSkbar(){const b=$('#skbar');let h=`<button class="sk big" data-k="atk" title="โจมตี (J / Space)"><kbd>J</kbd>剑</button>`;
 S.p.on.forEach((id,i)=>{const t=techOf(id);h+=t?`<button class="sk" data-k="s${i}" title="${techName(t)} · ${TT[t.t].d}" style="color:${ELC[t.el]}"><kbd>${i+1}</kbd>${TT[t.t].g}<small>${TT[t.t].sp}</small><i class="cd" id="cd${i}"></i></button>`:`<button class="sk empty" data-k="s${i}" title="ว่าง · ตั้งวิชาได้ที่แท็บวิชา"><kbd>${i+1}</kbd>·</button>`});
 h+=`<button class="sk" data-k="med" id="sk-med" title="นั่งสมาธิ (C)"><kbd>C</kbd>坐</button><button class="sk" data-k="heal" title="ยาฟื้นโลหิต (Q)" style="color:#ff8fab"><kbd>Q</kbd>丹<small id="sk-hp">${S.pill.heal}</small></button><button class="sk" data-k="ride" id="sk-ride" title="ขี่กระบี่เหาะ (F) · ตั้งแต่แก่นทอง" style="color:#9fd8ff"><kbd>F</kbd>飛</button>${S.p.r>=25?'<button class="sk" data-k="hbody" id="sk-hb" title="ร่างสวรรค์ (G)" style="color:#ffe27a"><kbd>G</kbd>天<i class="cd" id="cdhb"></i></button>':''}<button class="sk" data-k="use" id="sk-use" title="โต้ตอบ (E)"><kbd>E</kbd>入</button>`;b.innerHTML=h}
function updSkbar(){S.p.on.forEach((id,i)=>{const t=techOf(id),el=$('#cd'+i);if(t&&el){const c=Math.max(0,PL.cds[t.id]||0);el.style.height=(c/techCd(t)*100)+'%'}});const m=$('#sk-med');if(m)m.classList.toggle('on',PL.med);const rd=$('#sk-ride');if(rd){rd.classList.toggle('on',!!PL.ride);rd.classList.toggle('empty',S.p.r<SEA_R)}const hp=$('#sk-hp');if(hp)hp.textContent=S.pill.heal}
const pc=(n,v,c)=>`<div><span>${n}</span><b ${c?`style="color:${c}"`:''}>${v}</b></div>`;
function panelHTML(){const p=S.p;let h='';
 if(tab==='me'){const need=qiNeed(p.r,p.s),pct=clamp(p.qi/need,0,1),RT=ROOTS[p.root.t],titles=allSt().filter(s=>s.own).map(s=>(s.kind==='city'?'เจ้าเมือง':'เจ้าสำนัก')+s.name);
  h+=`<div class="card"><div class="sub">${esc(S.name)}${titles.length?' · '+titles.slice(0,2).join(', ')+(titles.length>2?` และอีก ${titles.length-2}`:''):''}</div><div class="realm" style="color:${rCol(p.r)}">${p.r?REALM[p.r].n:REALM[0].n}</div>`;
  if(p.r)h+=`<div class="stages" style="--rc:${rCol(p.r)}">${[1,2,3,4,5,6,7,8,9].map(i=>`<i class="${i<=p.s?'on':''}"></i>`).join('')}</div><div class="sub">ขั้นย่อยที่ ${p.s}/9 · ${p.r<MAXR?'ขอบเขตถัดไป: '+REALM[p.r+1].n:'สุดยอดแห่งวิถี'}</div>`;
  h+=`<div class="bar"><span>ปราณ</span><div class="t"><i style="width:${pct*100}%;background:var(--gold)"></i></div><b>${p.full?'เต็ม':Math.floor(pct*100)+'%'}</b></div>
   <div class="sub" style="margin-top:4px">รากวิญญาณ: ${rootHTML(p.root)} · <span title="${RT.d}">${RT.d}</span>${S.eyeSeal?` · <b style="color:#ff4a60">ตราบรรพชนผู้หลุดพ้น ×${S.eyeSeal}</b>`:''}</div></div>
   <div class="stats">${pc('โจมตี',nf(PS.atk))}${pc('ป้องกัน',nf(PS.def))}${pc('โลหิต',nf(PS.mhp))}${pc('ความเร็วบำเพ็ญ','×'+(PS.cult*medMul()).toFixed(2))}${pc('ติดคริ',Math.round(PS.cr*100)+'%')}${pc('ล่าแล้ว',nf(p.kills))}${essB()?pc('แก่นที่ดูดซับ',S.p.ess.n+' · บำเพ็ญ +'+Math.round(essB()*100)+'%','#ff6a8a'):''}</div>
   <div class="stats">${pc('นักปรุงยา','ขั้น '+S.prof.alch.lv,'#7fe8a0')}${pc('ช่างหลอม','ขั้น '+S.prof.forge.lv,'#ffb04a')}${pc('บาปกรรม',nf(p.karma||0),p.karma>=40?'#ff5a6a':'')}</div>
   <div class="sub" style="margin:4px 0">${ARTCK.map(c=>{const a=artOf(p.as[c]);return`<span style="color:${ARTC[c].c}">${ARTC[c].g}</span> ${a?`${artName(a)} ชั้น${a.lv}`:c==='cult'&&typeof bmOn==='function'&&bmOn()?'คัมภีร์เนตรโลหิตหลุดพ้น':'ว่าง'}`}).join(' · ')}</div>
   <h3>การบำเพ็ญ</h3><div class="acts">
   <button class="act ${PL.med?'hot':''}" data-a="med"><span class="g">坐</span><span><b>${PL.med?'หยุดนั่งสมาธิ':'นั่งสมาธิ'}</b><small>ปราณ +${nf(qiRate())}/วิ (ปกติได้ 10%)</small></span></button>`;
  if(p.r>=1&&p.s>=STG){const pl=needPlat();h+=`<button class="act ${p.full?'hot':'dis'}" data-a="brk"><span class="g">破</span><span><b>ทะลวงสู่${REALM[Math.min(MAXR,p.r+1)].n}</b><small>${p.full?`โอกาส ${Math.round(brkChance()*100)}%${p.r+1>=3?' · มีทัณฑ์สวรรค์':''}${pl?' · ต้องอยู่ที่แท่นเหินฟ้า':''}`:'รอปราณเต็ม'}</small></span></button>`}
  else h+=`<div class="act dis"><span class="g">破</span><span><b>ทะลวงขั้นย่อยอัตโนมัติ</b><small>เมื่อปราณเต็มจะขึ้นขั้นเอง</small></span></div>`;
  h+=`<button class="act ${S.pill.heal?'':'dis'}" data-a="pill:heal"><span class="g">丹</span><span><b>ยาฟื้นโลหิต ×${S.pill.heal}</b><small>ฟื้น 50% (Q)</small></span></button>
   <button class="act ${S.pill.qi?'':'dis'}" data-a="pill:qi"><span class="g">氣</span><span><b>ยารวมปราณ ×${S.pill.qi}</b><small>ปราณ +25% ของขั้น</small></span></button>
   <button class="act ${S.pill.warp?'':'dis'}" data-a="warp"><span class="g">符</span><span><b>ยันต์วาร์ป ×${S.pill.warp||0}</b><small>กลับเมืองล่าสุด</small></span></button>`;
  if(p.fruit)h+=`<button class="act hot" data-a="fruit"><span class="g">果</span><span><b>ผลชำระรากวิญญาณ ×${p.fruit}</b><small>สุ่มรากวิญญาณใหม่ทั้งหมด (อาจดีขึ้นหรือแย่ลง)</small></span></button>`;
  const bk=Object.entries(S.pill.brk).filter(([,v])=>v>0);h+=`</div>${bk.length?`<p class="note">ยาทะลวงที่มี: ${bk.map(([k,v])=>`${REALM[k].n} ×${v}`).join(', ')}</p>`:''}
   ${typeof bmPanel==='function'?bmPanel():''}${avPanel()}${daoPanel()}<h3>เส้นทางขอบเขต</h3><div class="card" style="padding:6px 10px">${REALM.slice(1).map((R0,i)=>{const r=i+1;return`<div class="row"><span style="color:${r<=p.r?R0.c:'var(--muted)'}">${r===p.r?'▶ ':''}${R0.n}</span><span class="k">${r===ASC_I?'เหินสู่แดนเซียน':r===ASC_G?'เหินสู่แดนเทพ':r>=3?'มีทัณฑ์สวรรค์':''} · พลัง ×${nf(POW(r,1))}</span></div>`}).join('')}</div>`}
 else if(tab==='sk'){h+=`<h3>ช่องวิชาต่อสู้ (กด 1-4)</h3><div class="stats" style="grid-template-columns:repeat(4,1fr)">${p.on.map((id,i)=>{const t=techOf(id);return`<div style="text-align:center">${i+1}<b style="color:${t?ELC[t.el]:'var(--muted)'};font-family:var(--f-seal);font-size:18px">${t?TT[t.t].g:'·'}</b></div>`}).join('')}</div>`;
  h=artsPanel()+h;
  h+=`<h3>วิชาต่อสู้ที่เรียนแล้ว</h3>`;if(!p.techs.length)h+=`<p class="sub">ยังไม่มีวิชา ซื้อได้ที่หอคัมภีร์ในเมือง หรือหาได้จากหีบในถ้ำและมิติลับ</p>`;
  for(const t of p.techs){const sl=p.on.indexOf(t.id),c=tUpCost(t);h+=`<div class="it ${sl>=0?'on':''}" style="--gc:${GRD[t.g].c}"><span class="g" style="color:${ELC[t.el]}">${TT[t.t].g}</span><div><b style="color:${GRD[t.g].c}">${techName(t)} <span class="sub">ระดับ ${t.lv}/${tCap()} · <span style="color:${tStage(t)[2]}">${tStage(t)[1]}</span></span></b><small>${gN(t)} · ธาตุ${t.el}${matchEl(t.el)?' ตรงราก':''} · ${TT[t.t].d} · พลัง ×${techM(t).toFixed(1)} · คูลดาวน์ ${techCd(t).toFixed(1)}วิ · ใช้พลัง ${TT[t.t].sp}${t.lv>=tCap()&&t.lv<60?` · ระดับถัดไปเปิดที่${REALM[TLV.find(x=>x[0]>t.lv)[3]].n}`:''}</small></div>
   <div class="bs">${[0,1,2,3].map(i=>`<button class="sbtn ${sl===i?'hot':''}" data-a="son:${t.id}:${i}">${i+1}</button>`).join('')}${t.lv<tCap()?`<button class="sbtn" data-a="tup:${t.id}" title="ฝึกวิชาให้ชำนาญขึ้น">ฝึก ${costH(c)}</button>`:''}<button class="sbtn warn" data-a="tforget:${t.id}" title="ลืมวิชานี้">✕</button></div></div>`}}
 else if(tab==='inv'){h+=arrPanel();const ms=[];for(const k of["o","h"])for(let g=1;g<=22;g++)if(S.mat[k][g]>0)ms.push(matH(k,g,S.mat[k][g]));h+=`<h3>วัตถุดิบ</h3><div class="card mats">${ms.join('')||'<span class="sub">ยังไม่มีแร่หรือสมุนไพร · เก็บได้บนแผนที่ (ผลึกเรืองแสง/สมุนไพร) ซื้อได้ที่ตลาด หรือได้จากศัตรู</span>'}</div>`;h+=`<h3>ที่สวมใส่</h3>`;for(const s in SLOT){const it=S.inv.find(i=>i.id===p.eq[s]);h+=`<div class="row"><span class="k">${SLOT[s].n}</span><span>${it?`<span style="color:${GRD[it.g].c}">${it.n}${it.lv?' +'+it.lv:''}</span>`:'—'}</span></div>`}
  h+=`<h3 style="display:flex;justify-content:space-between;align-items:center">ของวิเศษในถุง (${S.inv.length})${S.inv.length?'<button class="sbtn hot" data-a="bulk">ขายรวม</button>':''}</h3>`;if(!S.inv.length)h+=`<p class="sub">ถุงว่างเปล่า ของวิเศษได้จากหีบสมบัติ ศัตรู และหอศาสตรา</p>`;
  if(S.inv.length>150)h+=`<p class="note">แสดง 150 ชิ้นที่ดีที่สุดจาก ${S.inv.length} ชิ้น · ใช้ปุ่มขายรวมเพื่อล้างถุง</p>`;for(const it of S.inv.slice().sort((a,b)=>b.g-a.g||(b.pot||0)-(a.pot||0)||(b.val||0)-(a.val||0)).slice(0,150)){const on=Object.values(p.eq).includes(it.id);h+=`<div class="it ${on?'on':''}" style="--gc:${GRD[it.g].c}"><span class="g" style="color:${ELC[it.el]}">${SLOT[it.s].g}</span><div><b style="color:${GRD[it.g].c}">${it.n}${it.lv?' +'+it.lv:''}</b><small>${SLOT[it.s].n} ${gN(it)} · ธาตุ${it.el}${matchEl(it.el)?' (ตรงราก ×1.5)':''} · ${itStat(it)}</small></div><div class="bs"><button class="sbtn ${on?'hot':''}" data-a="eq:${it.id}">${on?'ถอด':'สวม'}</button>${on?'':`<button class="sbtn" data-a="sellit:${it.id}">ขาย</button>`}</div></div>`}}
 else if(tab==='dom'){const mine=allSt().filter(s=>s.own);const mem=findSt(p.member);
  h+=`<h3>อาณาเขตของท่าน</h3>`;if(!mine.length)h+=`<p class="sub">ยังไม่มีอาณาเขต · ท้าประลองเจ้าเมืองหรือเจ้าสำนักที่จวน/ตำหนักใหญ่ หรือสถาปนาสำนักของท่านเองเมื่อถึงขอบเขตสร้างรากฐาน</p>`;
  for(const s of mine){const i=stInc(s),rd=(S.raids||[]).find(r=>r.sid===s.id);h+=`<div class="it ${rd?'':'on'}"><span class="g">${s.kind==='city'?'城':'宗'}</span><div><b>${s.name}${s.founded?' <span class="tag" style="color:var(--gold)">ผู้ก่อตั้ง</span>':''}</b><small>${WD[s.w].n} · รายได้/วัน ${costH(i)}${s.kind==='sect'?` · ศิษย์ ${s.disc||0}`:''}${rd?`<br><span class="warnt">ถูก${rd.name}บุก! เหลือเวลาถึงวันที่ ${rd.until}</span>`:''}</small></div><div class="bs">${SC.kind==='world'&&SC.w===s.w?`<button class="sbtn" data-a="goto:${s.id}">เดินไป</button>`:''}</div></div>`}
  h+=`<h3>สำนักที่สังกัด</h3><p class="sub">${mem?`ศิษย์แห่ง${mem.name} · คุณูปการ ${p.contrib}`:'ไม่ได้สังกัดสำนักใด'}</p>`;
  h+=`<h3>สถาปนาสำนัก</h3>`;const f=myFounded();if(f)h+=`<p class="sub">ท่านคือผู้ก่อตั้ง${f.name}</p>`;else{const why=foundOk();h+=`<button class="act wide ${why?'dis':'hot'}" data-a="found" style="width:100%"><span class="g">宗</span><span><b>สถาปนาสำนัก ณ ที่นี่</b><small>${why||'ค่าก่อตั้ง '+costH(foundCost())}</small></span></button>`}
  const D=S.W[SC.w||'m'];if(D){h+=`<h3>เมืองและสำนักใน${WD[SC.w].n}</h3>`;for(const s of D.cities.concat(D.sects))h+=`<div class="row"><span>${s.kind==='city'?'城':'宗'} ${s.name}${s.own?' <span style="color:#7fe0a0">✓</span>':''}</span><span class="k">${s.own?'ของท่าน':`${rShort(s.lord.r,s.lord.s)} · ชื่อเสียง ${Math.round(s.rep)}`}</span></div>`}}
 else if(tab==='q'){h+=`<h3>ภารกิจที่รับ (${S.q.length}/5)</h3>`;if(!S.q.length)h+=`<p class="sub">รับภารกิจได้ที่ป้ายประกาศกลางเมืองหรือในสำนัก</p>`;
  for(const q of S.q){const st=findSt(q.sid);h+=`<div class="it"><span class="g">${QG[q.k]}</span><div><b>${q.t}</b><small>${q.k==='deliv'?`มีอยู่ ${nf(S.mat[q.mk][q.g]||0)}/${q.n} · ส่งมอบได้ทุกที่`:`${q.c}/${q.n}`} · ${WD[q.w].n}${st?' · จาก'+st.name:''}${q.k==='bounty'?' · ดูวงแดงบนแผนที่ย่อ':''} · รางวัล ${costH({s:q.rs})}</small><div class="bar" style="grid-template-columns:1fr"><div class="t"><i style="width:${q.c/q.n*100}%"></i></div></div></div><div class="bs">${q.k==='deliv'?`<button class="sbtn ${hasMat(q.mk,q.g,q.n)?'hot':'dis'}" data-a="qdel:${q.id}">ส่งมอบ</button>`:''}<button class="sbtn warn" data-a="qx:${q.id}">ยกเลิก</button></div></div>`}
  h+=`<h3>เป้าหมายแห่งวิถี</h3>`;const G=[[p.r>=1,'เปิดเส้นลมปราณ (นั่งสมาธิ)'],[p.techs.length>0,'เรียนเคล็ดวิชาแรก'],[p.r>=2,'ทะลวงสู่สร้างรากฐาน'],[allSt().some(s=>s.own),'ครองเมืองหรือสำนักแห่งแรก'],[!!myFounded(),'สถาปนาสำนักของตนเอง'],[p.r>=3,'ฝ่าทัณฑ์สวรรค์สู่แก่นทอง'],[!!S.unlocked.i,'เหินสู่แดนเซียน'],[!!S.unlocked.g,'เหินสู่แดนเทพ'],[p.r>=15,'บรรลุเทพบรรพกาล'],[p.r>=16,'บรรลุผู้ข้ามแดน'],[p.r>=21,'บรรลุผู้อยู่เหนือนิรันดร์']];
  h+=G.map(([ok,t])=>`<div class="row"><span style="color:${ok?'var(--jade)':'var(--muted)'}">${ok?'✓':'○'} ${t}</span></div>`).join('')}
 else if(tab==='log'){h+=S.logs.map(l=>`<div class="log ${l.cls}"><time>ว.${l.d}</time>${l.s}</div>`).join('')||'<p class="sub">ยังไม่มีบันทึก</p>'}
 return h}
let lastPanel='',panelHold=0;$('#panel').addEventListener('pointerdown',()=>panelHold=1);addEventListener('pointerup',()=>setTimeout(()=>panelHold=0,60));
function updPanel(){if(panelHold||(document.body.classList.contains('mob')&&!drawerOpen))return;const h=panelHTML();if(h!==lastPanel){const b=$('#pbody'),st=b.scrollTop;b.innerHTML=h;b.scrollTop=st;lastPanel=h}}

// ═════════════ input
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b){if(b.classList.contains('dis')&&!['found'].includes(b.dataset.a))return;act(b.dataset.a);return}
 const t=e.target.closest('#tabs button');if(t)act('tab:'+t.dataset.tab)});
$('#prompt').onclick=()=>interact(interT);mini.onclick=()=>{if(S&&SC)openMap()};
$('#b-menu').onclick=()=>openMenu();$('#b-pause').onclick=()=>{if(!ovlOpen)paused=!paused};
$('#z-in').onclick=()=>{zoomU=clamp(zoomU*1.2,.6,2.2)};$('#z-out').onclick=()=>{zoomU=clamp(zoomU/1.2,.6,2.2)};
// keys come from the physical position (e.code) so WASD/hotkeys work with a Thai layout or Caps Lock on
function keyOf(e){const c=e.code||'';if(/^Key[A-Z]$/.test(c))return c.slice(3).toLowerCase();if(/^Digit[0-9]$/.test(c))return c.slice(5);if(/^Numpad[0-9]$/.test(c))return c.slice(6);if(c==='Space')return' ';if(c.startsWith('Arrow'))return c.toLowerCase();if(c==='Enter'||c==='NumpadEnter')return'enter';if(c==='Escape')return'escape';return(e.key||'').toLowerCase()}
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT'||e.target.tagName==='TEXTAREA'||e.target.isContentEditable)return;if(e.ctrlKey||e.metaKey||e.altKey)return;const k=keyOf(e);
 if(ovlOpen){if(k==='escape'&&S)closeModal();return}if(!S)return;keys.add(k);
 if(k==='j'||k===' '){basicAttack();e.preventDefault()}else if('1234'.includes(k)&&k.length===1){if(e.repeat)return;if(!(typeof bmhPress==='function'&&bmhPress(+k-1,1)))cast(+k-1)}else if(k==='e'||k==='enter')interact(interT);else if(k==='c')toggleMed();else if(k==='f')toggleRide();else if(k==='q')usePill('heal');else if(k==='g')hbody();else if(k==='p')paused=!paused;
 else if(k==='escape')openMenu();else if(k==='m')openMap();if(k.startsWith('arrow')||'wasd '.includes(k))e.preventDefault()});
addEventListener('keyup',e=>{keys.delete(keyOf(e));keys.delete((e.key||'').toLowerCase())});addEventListener('blur',()=>keys.clear());document.addEventListener('visibilitychange',()=>{if(document.hidden)keys.clear()});
// clicking the game gives it keyboard focus (inside the artifact frame keys only arrive while the page has focus)
addEventListener('pointerdown',e=>{const t=e.target;if(t&&t.tagName!=='INPUT'&&t.tagName!=='TEXTAREA'&&document.activeElement&&document.activeElement.tagName==='INPUT'&&!t.closest('#ovl,#modal,.modal,#netb'))document.activeElement.blur();try{window.focus()}catch(_){}},true);
function toWorld(cx,cy){return{x:((cx-cw/2)/cam.z+cam.x)/TS,y:((cy-ch/2)/cam.z+cam.y)/TS}}
cv.addEventListener('pointerdown',e=>{if(!S||!SC||e.pointerType==='touch'&&joyId!==null)return;const r=cv.getBoundingClientRect(),p=toWorld(e.clientX-r.left,e.clientY-r.top);
 if(e.pointerType==='mouse'&&!document.body.classList.contains('mob')){if(e.button!==0)return;e.preventDefault();for(const o of SC.objs.concat(SC.items.filter(i=>i.k==='chest'))){if(hyp(o.x-p.x,o.y-p.y)<Math.max(1.2,(o.r||1)*.8)&&hyp(o.x-PL.x,o.y-PL.y)<(o.r||1.3)+.6){interact(o);return}}MATK.on=1;MATK.x=p.x;MATK.y=p.y;mAtk();return}
 let f=null,fd=1;for(const o of SC.foes){if(o.dead)continue;const d=hyp(o.x-p.x,o.y-.5-p.y);if(d<fd){fd=d;f=o}}if(f){PL.target=f;PL.pend=null;PL.med=false;return}
 for(const o of SC.objs.concat(SC.items.filter(i=>i.k==='chest'))){if(hyp(o.x-p.x,o.y-p.y)<Math.max(1.2,(o.r||1)*.8)){PL.target=null;if(hyp(o.x-PL.x,o.y-PL.y)<(o.r||1.3)){interact(o);return}PL.pend=o;PL.path=findPath(SC,PL.x,PL.y,o.x,o.y,20000);PL.med=false;return}}
 if(walkable(SC,p.x,p.y)){PL.target=null;PL.pend=null;PL.path=findPath(SC,PL.x,PL.y,p.x,p.y,20000);PL.med=false}});
// desktop mouse: left click / hold = attack toward the cursor (movement stays on WASD)
const MATK={on:0,x:0,y:0};function mAtk(){const dx=MATK.x-PL.x,dy=MATK.y-PL.y+.5,d=hyp(dx,dy);if(d>.05)PL.face=[dx/d,dy/d];PL.path=null;PL.dest=null;PL.pend=null;let f=null,fd=1.2;for(const o of SC.foes){if(o.dead||o.civ)continue;const q=hyp(o.x-MATK.x,o.y-.5-MATK.y);if(q<fd){fd=q;f=o}}if(f){const q=hyp(f.x-PL.x,f.y-PL.y)||1;PL.face=[(f.x-PL.x)/q,(f.y-PL.y)/q]}PL.target=null;const near=SC.foes.some(o=>!o.dead&&!o.civ&&hyp(o.x-PL.x,o.y-PL.y)<4);if(!near&&SC.npcs&&SC.npcs.some(n=>hyp(n.x-PL.x,n.y-PL.y)<2.2))return;basicAttack()}
cv.addEventListener('pointermove',e=>{if(!MATK.on||!S||!SC)return;const r=cv.getBoundingClientRect(),p=toWorld(e.clientX-r.left,e.clientY-r.top);MATK.x=p.x;MATK.y=p.y});addEventListener('pointerup',e=>{if(e.pointerType==='mouse')MATK.on=0});addEventListener('blur',()=>{MATK.on=0});setInterval(()=>{if(MATK.on&&S&&SC&&!ovlOpen&&!paused)mAtk()},60);
cv.addEventListener('wheel',e=>{zoomU=clamp(zoomU*(e.deltaY<0?1.1:1/1.1),.6,2.2);e.preventDefault()},{passive:false});
// touch joystick
const joy=$('#joy'),jk=joy.querySelector('i');let joyId=null,jc={x:0,y:0};
if(matchMedia('(pointer:coarse)').matches)joy.style.display='block';
// mobile layout switch, info drawer, floating joystick
let drawerOpen=false;
function setMob(){const m=matchMedia('(pointer:coarse)').matches||innerWidth<860;document.body.classList.toggle('mob',m);document.body.classList.toggle('land',m&&innerHeight<520&&innerWidth>innerHeight);if(!m&&drawerOpen)setDrawer(false)}
function setDrawer(o){drawerOpen=o;document.body.classList.toggle('drawer',o);if(o){lastPanel='';updPanel()}}
setMob();addEventListener('resize',setMob);
$('#b-panel').onclick=()=>setDrawer(!drawerOpen);$('#p-close').onclick=()=>setDrawer(false);
const jz=$('#jzone');
jz.addEventListener('pointerdown',e=>{if(joyId!==null||!S)return;e.preventDefault();joyId=e.pointerId;try{jz.setPointerCapture(e.pointerId)}catch(_){}const sr=$('#stage').getBoundingClientRect();joy.style.left=(e.clientX-sr.left-65)+'px';joy.style.top=(e.clientY-sr.top-65)+'px';joy.style.bottom='auto';joy.classList.add('act');jc={x:e.clientX,y:e.clientY};joyMove(e)});
jz.addEventListener('pointermove',e=>{if(e.pointerId===joyId)joyMove(e)});
const jzEnd=e=>{if(e.pointerId!==joyId)return;joyEnd(e);joy.style.left='';joy.style.top='';joy.style.bottom='';joy.classList.remove('act')};jz.addEventListener('pointerup',jzEnd);jz.addEventListener('pointercancel',jzEnd);
document.addEventListener('dblclick',e=>e.preventDefault());document.addEventListener('contextmenu',e=>{if(document.body.classList.contains('mob'))e.preventDefault()});
joy.addEventListener('pointerdown',e=>{joyId=e.pointerId;joy.setPointerCapture(e.pointerId);const r=joy.getBoundingClientRect();jc={x:r.left+r.width/2,y:r.top+r.height/2};joyMove(e)});
joy.addEventListener('pointermove',e=>{if(e.pointerId===joyId)joyMove(e)});
const joyEnd=e=>{if(e.pointerId!==joyId)return;joyId=null;joyV=[0,0];jk.style.transform=''};joy.addEventListener('pointerup',joyEnd);joy.addEventListener('pointercancel',joyEnd);
function joyMove(e){let dx=e.clientX-jc.x,dy=e.clientY-jc.y;const d=hyp(dx,dy),m=45;if(d>m){dx*=m/d;dy*=m/d}jk.style.transform=`translate(${dx}px,${dy}px)`;joyV=d<8?[0,0]:[dx/m,dy/m]}
$('#skbar').addEventListener('pointerdown',e=>{const b=e.target.closest('.sk');if(!b||!S)return;e.preventDefault();b.classList.add('press');setTimeout(()=>b.classList.remove('press'),140);if(navigator.vibrate&&document.body.classList.contains('mob'))try{navigator.vibrate(8)}catch(_){}const k=b.dataset.k;if(k==='atk'){basicAttack();holdAtk=true}else if(k==='med')toggleMed();else if(k==='ride')toggleRide();else if(k==='heal')usePill('heal');else if(k==='hbody')hbody();else if(k==='use')interact(interT);else if(k[0]==='s'){if(!(typeof bmhPress==='function'&&bmhPress(+k[1])))cast(+k[1])}});
let holdAtk=false;addEventListener('pointerup',()=>holdAtk=false);

// ═════════════ save / load
const SKEY='ptp-solo-v1';
function save(manual){if(!S)return;S.uid=UID;S.ts=Date.now();if(SC){const w=S.p.where||{};if(SC.kind==='world')S.p.where={k:'world',w:SC.w,x:PL.x,y:PL.y};else if(SC.kind==='space')S.p.where={k:'space',x:PL.x,y:PL.y};else if(SC.kind==='star'&&!SC.star.inner)S.p.where={k:'star',id:SC.star.id};else if(SC.orift&&SC.oret&&SC.oret.k[0]==='g')S.p.where=SC.oret;else if(SC.orift)S.p.where=SC.oret&&SC.oret.k==='sw'?{k:'world',w:SC.oret.w,x:SC.oret.x,y:SC.oret.y}:SC.oret&&SC.oret.k==='star'?{k:'star',id:SC.oret.id}:{k:'space',x:SC.oret?SC.oret.x:OGX+3,y:SC.oret?SC.oret.y:OGY};else if(SC.kind==='inner'&&SC.ispace)S.p.where={k:'ispace',x:PL.x,y:PL.y};else if(SC.kind==='dun')S.p.where={k:'world',w:SC.w,x:SC.ref.x,y:SC.ref.y+1.8};else S.p.where=w}
 const str=saveStr();localSave(str,manual);cloudSave(manual?2:0,str)}
// saves can grow past the browser's ~5 MB quota once many stars are visited: big saves are gzipped, and a failed write never leaves an older save behind looking current
const SGZ=SKEY+'-gz',SMETA=SKEY+'-meta';let svWarn=0;
function saveStr(){const cur=SC&&SC.w,av=new Set((S.av||[]).map(a=>a.sid).filter(Boolean)),W={};for(const w in S.W){const D=S.W[w];if(!D||w===cur||!(w[0]==='S'||w[0]==='T')){W[w]=D;continue}const D2=Object.assign({},D);delete D2.duns;if(D.sites&&!D.sites.some(x=>x.until>0||x.done||av.has(x.id)))D2.sites=null;W[w]=D2}return JSON.stringify(Object.assign({},S,{W}))}
function setMeta(gz){try{localStorage.setItem(SMETA,JSON.stringify({ts:S.ts,name:S.name,r:S.p.r,s:S.p.s,day:S.day,gz}))}catch(e){}}
function localSave(str,manual){const ok=()=>{if(manual)toast('บันทึกเกมแล้ว','gold')},bad=()=>{if(manual||!svWarn){svWarn=1;toast('เซฟในเบราว์เซอร์เต็ม ใช้เซฟออนไลน์หรือ "ส่งออกรหัสเซฟ" สำรองไว้','war')}};
 if(str.length<1.2e6){try{localStorage.setItem(SKEY,str);try{localStorage.removeItem(SGZ)}catch(e){}setMeta(0);ok();return}catch(e){}}
 const ts=S.ts;packSave(str).then(async p=>{if(!S||S.ts!==ts)return;if(p.enc!=='gz'){bad();return}
  // very large saves skip localStorage (about 5 MB per site) and go to IndexedDB, which allows far more
  const toIdb=async()=>{await idbPut(SGZ,p.z);setMeta(2);try{localStorage.removeItem(SKEY);localStorage.removeItem(SGZ)}catch(e){}ok()};
  if(p.z.length>3.5e6){try{await toIdb()}catch(e){bad()}return}
  const put=()=>{localStorage.setItem(SGZ,p.z);setMeta(1)};try{put();try{localStorage.removeItem(SKEY)}catch(e){}ok()}catch(e){try{await toIdb()}catch(e2){try{localStorage.removeItem(SKEY);localStorage.removeItem(BKEY);put();ok()}catch(e3){bad()}}}}).catch(bad)}
function idbOpen(){return new Promise((res,rej)=>{const r=indexedDB.open('ptp-save',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)})}
async function idbPut(k,v){const db=await idbOpen();return new Promise((res,rej)=>{const tx=db.transaction('kv','readwrite');tx.objectStore('kv').put(v,k);tx.oncomplete=()=>{db.close();res()};tx.onerror=()=>{db.close();rej(tx.error)}})}
async function idbGet(k){const db=await idbOpen();return new Promise((res,rej)=>{const r=db.transaction('kv').objectStore('kv').get(k);r.onsuccess=()=>{db.close();res(r.result)};r.onerror=()=>{db.close();rej(r.error)}})}
function readMeta(){try{const m=localStorage.getItem(SMETA);if(m)return JSON.parse(m)}catch(e){}return null}
function hasLocal(){try{const m=readMeta();return !!(localStorage.getItem(SKEY)||localStorage.getItem(SGZ)||(m&&m.gz===2))}catch(e){return false}}
async function readSaveA(){const m=readMeta();try{if(m&&m.gz===2){const z=await idbGet(SGZ);if(z)return await unpackSave({enc:'gz',z})}if(m&&m.gz===1){const z=localStorage.getItem(SGZ);if(z)return await unpackSave({enc:'gz',z})}}catch(e){}return readSave()}
function readSave(){try{const s=localStorage.getItem(SKEY);return s?JSON.parse(s):null}catch(e){return null}}
// ── saves: localStorage (fast, but the browser may wipe it) + a backup slot + a cloud copy in the artifact's private per-viewer store
const BKEY=SKEY+'-bak';
function backupLocal(){try{const s=localStorage.getItem(SKEY);if(s)localStorage.setItem(BKEY,s)}catch(e){}}
function readBak(){try{const s=localStorage.getItem(BKEY);return s?JSON.parse(s):null}catch(e){return null}}
let CL=null,clT=0,clBusy=false,clLast=null,clZ='';
async function packSave(str){if(window.CompressionStream){const cs=new Blob([str]).stream().pipeThrough(new CompressionStream('gzip'));const u=new Uint8Array(await new Response(cs).arrayBuffer());let b='';for(let i=0;i<u.length;i+=32768)b+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return{enc:'gz',z:btoa(b)}}return{enc:'raw',z:str}}
async function unpackSave(d){if(d.enc==='gz'){const bin=atob(d.z),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);const s=new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'));return JSON.parse(await new Response(s).text())}return JSON.parse(d.z)}
async function cloudSave(force,str){if(!CL||!S||clBusy)return;const now=Date.now();if(!force&&now-clT<180000)return;clBusy=true;clT=now;
 try{const p=await packSave(str||saveStr());if(!force&&p.z===clZ){clBusy=false;return}const CH=window.__FB?900000:200000,n=Math.ceil(p.z.length/CH);const doc={enc:p.enc,ts:S.ts||now,name:S.name,r:S.p.r,s:S.p.s,day:S.day};
  const put=async(ref,d)=>{try{await ref.set(d)}catch(e){if(e&&e.code==='unavailable'){await new Promise(r=>setTimeout(r,1500+Math.random()*1500));await ref.set(d)}else throw e}};
  if(n<=1)doc.z=p.z;else{doc.parts=n;for(let i=0;i<n;i++)await put(CL.db.doc(CL.base+'/save_c'+i),{z:p.z.slice(i*CH,(i+1)*CH),ts:doc.ts})}
  await put(CL.ref,doc);clLast=doc;clZ=p.z;if(force===2)toast('บันทึกเซฟออนไลน์แล้ว','gold')}
 catch(e){if(force===2||!svWarn){svWarn=1;toast('บันทึกออนไลน์ไม่สำเร็จ ใช้ "ส่งออกรหัสเซฟ" สำรองไว้ด้วย','war')}}clBusy=false}
async function cloudRead(){if(!CL)return null;try{const g=await CL.ref.get();if(!g.exists)return null;const d=g.data();if(d.parts){let z='';for(let i=0;i<d.parts;i++){const c=await CL.db.doc(CL.base+'/save_c'+i).get();if(!c.exists||c.data().ts!==d.ts)return null;z+=c.data().z}d.z=z}return d}catch(e){return null}}
(async()=>{try{const c=window.claude;if(!c||!c.use)return;const[db,u]=await Promise.all([c.use('db'),c.use('user')]);if(!db||!u)return;const id=await u.id();if(!id)return;
 CL={db,base:'data/users/'+id,ref:db.doc('data/users/'+id+'/save')};cloudRow()}catch(e){}})();
// title screen: offer the cloud copy when it is newer than this browser's save (or this browser has none), and the backup slot when the main save is gone
async function cloudRow(){const el=$('#cloudrow');if(!el||S)return;const loc=readMeta()||readSave(),d=await cloudRead();if(!$('#cloudrow')||S)return;let h='';
 if(d&&(!loc||(d.ts||0)>(loc.ts||0)+5000))h+=`<button class="go" data-a="ccont" style="background:#3a6ad0;color:#fff">☁ เล่นต่อจากเซฟออนไลน์ · ${esc(d.name||'')} · ${rShort(d.r||0,d.s||1)} · วันที่ ${d.day||1}</button>`;
 el.innerHTML=h}
async function loadCloud(){const d=await cloudRead();if(!d){toast('ไม่พบเซฟออนไลน์','war');return}try{const st=await unpackSave(d);try{localStorage.setItem(SKEY,JSON.stringify(st))}catch(e){}boot(st)}catch(e){toast('อ่านเซฟออนไลน์ไม่ได้','war')}}
addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'&&S){save();cloudSave(true)}});

function boot(st){S=st;UID=Math.max(S.uid||1,1000);S.raids=S.raids||[];S.pill.warp=S.pill.warp||0;for(const k in TERR)delete TERR[k];for(const k in WSC)delete WSC[k];for(const k in STOCK)delete STOCK[k];upgradeSave(S);for(const w in S.W){const D=S.W[w];if(D&&!D.duns){D.duns=[];D.dunsP=1}}if((S.mapv||1)<3){backupLocal();migrateMap()}
 if(!S.W.m)genWorld('m');for(const w of WS)if(S.unlocked[w]&&!S.W[w])genWorld(w);PS=pst();buildSkbar();closeModal();
 regStars();const wh=S.p.where||{k:'city',id:S.W.m.cities[0].id};
 if(wh.k==='space')goSpace({x:wh.x,y:wh.y});else if(wh.k==='star'){const s=findStar(wh.id);if(s)goStar(s);else goSpace()}else if(wh.k==='ispace'&&S.iw)goInner(1,wh);else if(galBoot(wh)){}else if(wh.k==='world')goWorld(wh.w,{x:wh.x,y:wh.y});else{const st=findSt(wh.id)||S.W.m.cities[0];goSettle(st)}}
async function loadGame(){const s=await readSaveA();if(s)boot(s);else toast('อ่านเซฟในเครื่องไม่ได้','war')}
function openExport(){let code='';const str=JSON.stringify(S);if(window.CompressionStream)packSave(str).then(p=>{const el=$('#exp');if(el&&p.enc==='gz')el.value='GZ1:'+p.z}).catch(()=>{});else try{code=btoa(unescape(encodeURIComponent(str)))}catch(e){}modal(headH('存','รหัสเซฟ','คัดลอกเก็บไว้ แล้ววางเพื่อโหลดบนเครื่องอื่น')+`<textarea id="exp" readonly>${code}</textarea><label>วางรหัสเซฟเพื่อโหลด</label><textarea id="imp"></textarea><button class="go" data-a="import">โหลดจากรหัส</button>`)}
async function doImport(){try{const v=$('#imp').value.trim().replace(/\s+/g,'');const s=v.startsWith('GZ1:')?await unpackSave({enc:'gz',z:v.slice(4)}):JSON.parse(decodeURIComponent(escape(atob(v))));if(!s||!s.p)throw 0;boot(s);toast('โหลดเซฟสำเร็จ','gold')}catch(e){toast('รหัสเซฟไม่ถูกต้อง','war')}}
function confirmNew(){modal(headH('新','เริ่มใหม่?','ความก้าวหน้าเดิมจะหายไป')+`<p>หากต้องการเก็บไว้ ให้ส่งออกรหัสเซฟก่อน</p><div class="grid2"><button class="go" style="background:var(--cinnabar)" data-a="reallynew">เริ่มใหม่</button><button class="go" style="background:var(--tablet-2);color:var(--text)" data-a="close">ยกเลิก</button></div>`)}
function openMenu(){if(!S)return;modal(headH('仙','เมนู',`${esc(S.name)} · ${rName(S.p.r,S.p.s)}`)+`<div class="acts" style="margin-top:12px"><button class="act" data-a="close"><span class="g">▶</span><span><b>เล่นต่อ</b><small>Esc</small></span></button><button class="act" data-a="help"><span class="g">?</span><span><b>วิธีเล่น</b><small>ปุ่มควบคุมและระบบ</small></span></button>
 <button class="act" data-a="save"><span class="g">存</span><span><b>บันทึกเกม</b><small>บันทึกอัตโนมัติทุก 20 วินาที</small></span></button><button class="act" data-a="export"><span class="g">碼</span><span><b>ส่งออก / นำเข้ารหัสเซฟ</b><small>ย้ายเครื่องได้</small></span></button>
 <button class="act" data-a="lookm"><span class="g">衣</span><span><b>แต่งตัว</b><small>สีชุด ทรงผม สีผม และเพศ</small></span></button><button class="act" data-a="mvx"><span class="g">疾</span><span><b>ความเร็วเดินทาง ×${S.mvx||1}</b><small>แตะเพื่อสลับ ×1 / ×1.5 / ×2 / ×3 · ความเร็วพื้นฐานเพิ่มตามขอบเขต</small></span></button><button class="act" data-a="map"><span class="g">圖</span><span><b>แผนที่โลก</b><small>M หรือแตะแผนที่ย่อ</small></span></button>
 <button class="act wide" data-a="newgame"><span class="g">新</span><span><b>เริ่มเกมใหม่</b><small>สร้างตัวละครใหม่</small></span></button></div>`)}
function openHelp(){modal(headH('?','วิธีเล่น','Path of Immortal')+`<ul>
 <li><b>เดิน</b> WASD / ลูกศร หรือคลิกที่พื้น · มือถือใช้จอยซ้ายล่าง</li><li><b>โจมตี</b> J หรือ Space หรือคลิกศัตรู · <b>วิชา</b> 1-4 · <b>โต้ตอบ/เข้าอาคาร</b> E · <b>นั่งสมาธิ</b> C · <b>ขี่กระบี่เหาะ</b> F (ตั้งแต่แก่นทอง: เร็วขึ้น บินข้ามภูเขาและทะเลได้) · <b>ยาฟื้นโลหิต</b> Q</li>
 <li><b>ขอบเขต</b> 15 ขั้นใหญ่ แต่ละขั้นมี 9 ขั้นย่อย ขั้นย่อยขึ้นเองเมื่อปราณเต็ม ขั้นใหญ่ต้องกดทะลวง (ยาทะลวงช่วยเพิ่มโอกาส)</li>
 <li><b>ช่องว่างขอบเขต</b> พลังต่างกัน ×30 ต่อขอบเขต และผู้ที่ต่ำกว่าโดนแรงกดดันทำความเสียหายเหลือ 15% ต่อขอบเขต · ชื่อศัตรูสีแดง ☠ คือสูงกว่าท่าน อย่าเข้าใกล้</li>
 <li><b>ทัณฑ์สวรรค์</b> ตั้งแต่แก่นทองขึ้นไป ต้องรับสายฟ้าให้รอดครบ 9 ครั้ง · <b>วงแดง</b> พุ่งหลบออกจากวง (Shift / K หรือปุ่ม 閃) ไม่เสียโลหิต · <b>วงม่วง</b> กดกัน (J / Space / คลิก หรือปุ่ม 擋) ตอนวงแหวนหดมาทับกัน ลดความเสียหาย 50–85% กันได้ลูกละครั้ง · นั่งสมาธิฟื้นพลังไม่ได้ แต่กินยาได้ · ทะลวงสู่เซียนแท้และเทพแท้ต้องทำที่แท่นเหินฟ้า</li>
 <li><b>เมือง</b> เดินเข้าเมืองบนแผนที่โลก ภายในมีตลาด หอโอสถ หอคัมภีร์ หอศาสตรา โรงเตี๊ยม จวนเจ้าเมือง ป้ายภารกิจ และค่ายกลเคลื่อนย้าย</li>
 <li><b>เจ้าเมือง/เจ้าสำนัก</b> ท้าประลองที่จวนหรือตำหนักใหญ่ หรือสร้างชื่อเสียง 80+ แล้วขอรับตำแหน่ง · อาณาเขตส่งรายได้ทุกวันแต่จะถูกนิกายมารบุกเป็นระยะ</li>
 <li><b>สถาปนาสำนัก</b> เมื่อถึงสร้างรากฐาน ยืนบนที่โล่งในแผนที่โลกแล้วกดที่แท็บอาณาเขต</li>
 <li><b>เส้นชีพจรวิญญาณ</b> พื้นสีฟ้าเรืองบนแผนที่ นั่งสมาธิที่นั่นได้ปราณ ×2.5</li>
 <li><b>แผนที่โลก</b> กด M หรือแตะแผนที่ย่อ แตะเมืองเพื่อเดินทางไปอัตโนมัติ · โลกกว้างมาก ใช้ค่ายกลเคลื่อนย้ายในเมืองเพื่อไปเมืองที่เคยไปแล้ว</li>
 <li><b>เคล็ดวิชา 3 สาย</b> กายา (ฝึกจากการรับบาดเจ็บ) ฝึกฝน (ฝึกขณะนั่งสมาธิ) ต่อสู้ (ฝึกจากการสังหาร) ใช้ได้สายละ 1 ช่อง ฝึกถึงชั้น 3, 6, 9 จะปลุกพลังพิเศษ</li>
 <li><b>วัตถุดิบ</b> แร่และสมุนไพร 8 ระดับ เก็บบนแผนที่ (ผลึกเรืองแสงและต้นสมุนไพร) ได้จากศัตรู หรือซื้อที่ตลาด เมืองระดับสูงขายของดีกว่า</li>
 <li><b>หลอมยา / หลอมศาสตรา</b> ที่หอโอสถและหอศาสตรา ยิ่งทำยิ่งชำนาญ ปลดล็อกวัตถุดิบระดับสูงและได้ของดีขึ้น</li>
 <li><b>ราชันอสูร</b> รังสีแดงบนแผนที่ แข็งแกร่งมากแต่ให้วัตถุดิบ ของวิเศษ และเคล็ดวิชา</li>
 <li><b>เต๋า · กฎธาตุ</b> ตั้งแต่แก่นทอง เลือกกฎที่หน้าตัวละคร แล้วนั่งสมาธิหรือใช้วิชาธาตุนั้นเพื่อเพิ่มขั้น (สูงสุด 100) · ทุกขั้นเพิ่มพลังทุกด้าน</li>
 <li><b>โลกภายใน</b> เปิดได้ตั้งแต่เทพแท้ ยกระดับเมื่อกฎทุกอันถึงขั้น 2/5/10/20/100 · สิ่งมีชีวิตข้างในฝึกตนเองและส่งทรัพยากรให้ทุกวัน · นั่งสมาธิข้างในได้ปราณและความเข้าใจกฎเพิ่ม</li>
 <li><b>แดนนอก</b> เมื่อกฎธาตุและเต๋าทุกสายถึงขั้น 100 ไปที่แท่นเหินฟ้าแห่งแดนเทพเพื่อก้าวสู่ห้วงดวงดาว · ลงดาวแต่ละดวง (บำเพ็ญเร็วต่างกัน) ยึดสำนัก หรือเข้ารอยแยกลับเพื่อดูดแก่นเป็นจ้าวดวงดาว · ดาวที่ครอบครองใช้ทำสงครามดวงดาวได้ · รอยแยกทรัพยากร รอยแยกสมบัติ และรอยแยกจ้าวห้วงดาวให้อาวุธบรรพกาลพร้อมขั้นศักยภาพ · ขอบเขตผู้ข้ามแดน จ้าวดารา จักรพรรดิดารา ผู้หลอมจักรวาล บรรพชนโกลาหล และผู้อยู่เหนือนิรันดร์ ทะลวงได้ในแดนนอกเท่านั้น</li>
 <li><b>กลางวันกลางคืน</b> หนึ่งวันในเกมมีกลางคืนช่วง 19:00–05:00 · ยามวิกาลเจ้าเมืองหรือเจ้าสำนักมักหลับ สายมารจะลอบเข้ามากลืนแก่นชาวเมือง สังหารพวกมันได้รางวัลและชื่อเสียง</li>
 <li><b>วิถีมาร</b> โจมตีชาวเมืองหรือกดบุกสังหารที่จวน ฆ่าจนเจ้าเมืองออกมา แล้วสังหารเพื่อยึดเมือง · ผู้เดินวิถีมารดูดซับแก่นของผู้ที่ตนสังหาร (มนุษย์และผู้ฝึกตน) เพิ่มความเร็วบำเพ็ญสูงสุด +120% อยู่ได้ 1 วัน · บาปกรรมทำให้ทัณฑ์สวรรค์รุนแรงขึ้น</li></ul><button class="go" data-a="close">เข้าใจแล้ว</button>`,true)}
// ═════════════ title / character creation
let tmpRoot=null,rolls=3;
function titleScreen(){S=null;SC=null;const has=hasLocal(),bak=!has&&readBak();tmpRoot=mkRoot();rolls=3;
 $('#ovl').innerHTML=`<div class="ov"><div class="tt"><span class="seal">仙</span><h1>Path of Immortal<small>บำเพ็ญจากปุถุชนสู่เทพบรรพกาล</small></h1></div>
 <p>ท่านคือปุถุชนธรรมดาผู้หนึ่งในเมืองเล็กแห่งภพมนุษย์ จงนั่งสมาธิเปิดเส้นลมปราณ ล่าอสูร สำรวจถ้ำลับ ฝ่าทัณฑ์สวรรค์ ครองเมือง สถาปนาสำนัก และเหินสู่แดนเซียนกับแดนเทพ</p>
 <div id="cloudrow"></div>${bak?`<button class="go" data-a="bcont" style="background:var(--tablet-2);color:var(--text)">เล่นต่อจากเซฟสำรอง · ${esc(bak.name||'')} · ${rShort(bak.p.r,bak.p.s)}</button>`:''}${has?`<button class="go" data-a="cont">เล่นต่อจากที่บันทึกไว้</button><p class="note" style="text-align:center">หรือสร้างตัวละครใหม่ด้านล่าง (เซฟเดิมจะถูกแทนที่)</p>`:''}
 <label>นามของท่าน</label><input id="pname" maxlength="16" value="${pname()}"><label>เพศ</label><div class="grid2"><button class="sbtn ${TSEX==='m'?'hot':''}" data-a="tsex:m" style="padding:8px">男 ชาย</button><button class="sbtn ${TSEX==='f'?'hot':''}" data-a="tsex:f" style="padding:8px">女 หญิง</button></div><label>รากวิญญาณ (สุ่มใหม่ได้อีก <span id="rl">${rolls}</span> ครั้ง)</label>
 <div class="card" style="display:flex;justify-content:space-between;align-items:center;gap:10px"><div id="rootv"></div><button class="sbtn" data-a="roll">สุ่มใหม่</button></div>
 <button class="go" data-a="start" style="${has?'background:var(--tablet-2);color:var(--text)':''}">เริ่มเส้นทางบำเพ็ญ</button></div>`;$('#ovl').hidden=false;ovlOpen=true;showRoot();cloudRow()}
function showRoot(){const el=$('#rootv');if(el)el.innerHTML=`${rootHTML(tmpRoot)}<div class="sub">${ROOTS[tmpRoot.t].d}</div>`;const rl=$('#rl');if(rl)rl.textContent=rolls}
function rollRoot(){if(rolls<1)return;rolls--;tmpRoot=mkRoot();showRoot()}
function startGame(){backupLocal();const nm=($('#pname').value||'').trim()||pname();const st=newState(nm,tmpRoot,TSEX);S=st;UID=1000;for(const k in TERR)delete TERR[k];for(const k in WSC)delete WSC[k];loading('กำลังสร้างโลก','ภพมนุษย์กว้างใหญ่ไพศาล...',()=>{genWorld('m');
 const a0={id:uid(),k:'basic',g:1,lv:1,xp:0};S.p.arts.push(a0);S.p.as.cult=a0.id;const t0=mkTech(1,'fly',tmpRoot.el[0]);S.p.techs.push(t0);S.p.on[0]=t0.id;
 const c0=S.W.m.cities[0];S.p.last=c0.id;S.p.where={k:'city',id:c0.id,w:'m'};PS=pst();S.p.hp=PS.mhp;
 log(`${nm}ผู้มี${ROOTS[tmpRoot.t].n}เริ่มต้นเส้นทางบำเพ็ญ ณ ${c0.name}`,'gold');save();boot(S);setTimeout(()=>{toast('กด C หรือปุ่ม 坐 เพื่อนั่งสมาธิเปิดเส้นลมปราณ','gold');toast('เดินออกประตูใต้เพื่อออกสู่โลกกว้าง · กด M ดูแผนที่โลก','')},1600)})}

// ═════════════ loop
let lastT=performance.now(),uiT=0,panT=0,miniT=0,saveT=0;
let FERR=0;function frame(now){requestAnimationFrame(frame);try{frame0(now)}catch(e){console.error(e);if(now-FERR>5000){FERR=now;try{log("เกิดข้อผิดพลาด: "+e.message,"war")}catch(_){}}}}
function frame0(now){const dt=Math.min(.05,(now-lastT)/1000);lastT=now;
 if(S&&SC&&!paused&&!ovlOpen&&!drawerOpen){if(holdAtk)basicAttack();update(dt)}
 if(S&&SC)draw(now);
 if(S&&SC&&now-uiT>200){uiT=now;updTop();updSkbar();if(dirty||now-panT>1000||!lastPanel){dirty=0;panT=now;updPanel()}}
 if(S&&SC&&now-miniT>250){miniT=now;drawMini()}
 if(S&&now-saveT>20000){saveT=now;save()}}
addEventListener('resize',resize);
document.fonts&&document.fonts.ready.then(()=>{SPR.clear()});
resize();titleScreen();requestAnimationFrame(frame);
window.__G={get S(){return S},get SC(){return SC},PL,act,update,goDun,goWorld,goSettle,gainQi,newDay,tryBreak,cast,openMap,startMassacre,mkArt,learnArt,artXp,openBld,get PS(){return PS},killFoe,openBoard,walkable,findPath,geo,zoneL,regionAt,humSpr,arrMul,openBld,interact,nearInter,goSpace,takeOver,mkFoe,swId,curStar,regStar,isSW,goStar,genOuter,goORift,mkPot,oCores,OT,starsOf:()=>S.O,goInner,daoXp,iwUp,iwOpen,spawnNightRaid,lordAsleep,todH,essB,isDemonPath,genGX,goGalMap,goGal,galById,galFind,hbody,cstarMake,cstarUp,grandXp,hwGain,iSpaceScene,brkReq,galIWH,actX,galRumor,tribSty:k=>{TRIBSTY=k||null},heroSpr:f=>heroSpr(f),bmGive:()=>bmGive(),bmSync:()=>bmSync(),cast:i=>cast(i),bmPanel:()=>bmPanel(),beastSpr:(k,p,f)=>beastSpr(k,p,f),openSite:s=>openSite(s),goSite:s=>goSite(s),killFoe:e=>killFoe(e),trib:()=>TRIB,tribClouds,spawnDun:w=>spawnDun(w),foeSkill:(e,d,x,y)=>foeSkill(e,d,x,y),bmh:()=>BMH};
})();
</script>
</body></html>
