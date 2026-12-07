// ═════════════ v91: ห้องเล่นด้วยกันในเกม — open a room while playing, friends join with a code and their character moves into the host's world (same seed), and can go home later
const PTY={rm:null,code:'',host:0,off:null,t:0};
const ptyCode=()=>{const a='abcdefghjkmnpqrstuvwxyz23456789';let s='';for(let i=0;i<5;i++)s+=a[Math.floor(Math.random()*a.length)];return s};
function ptyLoc(){const w=S.p.where||{};const st=(SC&&SC.ref&&(SC.kind==='city'||SC.kind==='sect')?SC.ref:null)||findSt(w.id)||findSt(S.p.last);return st?stKey(st):''}
function ptyPeers(){const rm=PTY.rm;if(!rm)return[];return rm.peers().filter(p=>p.kind==='viewer'&&p.presence&&p.presence.pt)}
function ptyHostP(){return ptyPeers().find(p=>p.presence.host&&!(p.isMe&&p.sameTab))}
function ptyPres(){if(!PTY.rm||!S)return;PTY.rm.presence({pt:1,host:PTY.host?1:0,nm:String(S.name||'ผู้ฝึกตน').slice(0,16),r:S.p.r,s:S.p.s,seed:S.seed|0,loc:ptyLoc()}).catch(()=>{})}
async function ptyJoinRoom(code,host){if(!NET.room)return false;ptyLeave(1);try{const rm=await NET.room.join('party-'+code);PTY.rm=rm;PTY.code=code;PTY.host=host?1:0;PTY.off=rm.onPeers(()=>{if($('#ptyp'))ptyDraw()});S.party={code,host:PTY.host};ptyPres();return true}catch(e){toast('เข้าห้องไม่สำเร็จ','war');return false}}
function ptyLeave(quiet){const rm=PTY.rm;PTY.rm=null;PTY.code='';PTY.host=0;if(PTY.off)try{PTY.off()}catch(e){}PTY.off=null;if(rm)try{rm.leave()}catch(e){}if(!quiet&&S){S.party=null;save()}}
function ptyBody(){if(!NET.room)return'<p class="sub">ห้องเล่นด้วยกันใช้ได้เมื่อเปิดเกมผ่านลิงก์ Claude และเพื่อนต้องถูกชวนผ่านเมนู Share ก่อน</p>';
 const home=S.homeSeed!=null&&S.homeSeed!==S.seed?`<button class="act" data-a="ptyhome"><span class="g">歸</span><span><b>กลับโลกของตัวเอง</b><small>ตัวละครกลับไปโลกเดิม เมือง/สำนักที่เคยครองในโลกนี้จะไม่ติดไป</small></span></button>`:'';
 if(!PTY.rm)return`<p class="sub">เปิดห้องแล้วส่งรหัสให้เพื่อน หรือใส่รหัสห้องของเพื่อนเพื่อพาตัวละครของท่านเข้าไปเล่นในโลกเดียวกัน</p><div class="acts"><button class="act" data-a="ptyopen"><span class="g">開</span><span><b>เปิดห้อง</b><small>ได้รหัสห้องไว้ส่งให้เพื่อน</small></span></button></div>
 <label>รหัสห้องของเพื่อน</label><div style="display:flex;gap:8px"><input id="ptyc" maxlength="12" placeholder="เช่น k7m2q" style="flex:1"><button class="sbtn" data-a="ptyjoin">เข้าห้อง</button></div><div id="ptymsg"></div><div class="acts" style="margin-top:10px">${home}</div>`;
 const ps=ptyPeers(),rows=ps.map(p=>{const P=p.presence,same=(P.seed|0)===(S.seed|0);return`<div style="display:flex;justify-content:space-between;gap:8px;padding:5px 0;border-bottom:1px solid var(--line)"><span>${P.host?'👑 ':''}${escH(String(P.nm||'ผู้ฝึกตน').slice(0,16))}${p.isMe&&p.sameTab?' <small>(ท่าน)</small>':''}<br><small>${escH(rName(clamp(+P.r||0,0,MAXR),clamp(+P.s||1,1,9)))}</small></span><span>${p.isMe&&p.sameTab?'':same?(P.loc?`<button class="sbtn" data-a="ptygo:${escH(String(P.loc).slice(0,40))}">ไปหา</button>`:'<small>อยู่โลกเดียวกัน</small>'):'<small>กำลังเข้าโลก…</small>'}</span></div>`}).join('');
 return`<p style="text-align:center;margin:4px 0">รหัสห้อง</p><p style="text-align:center;font-size:28px;letter-spacing:6px;color:var(--accent);margin:0"><b>${escH(PTY.code)}</b></p><p class="note" style="text-align:center">${PTY.host?'ส่งรหัสนี้ให้เพื่อน เพื่อนกด เมนู → ห้องเล่นด้วยกัน → ใส่รหัส':'ท่านอยู่ในห้องของเพื่อน'}</p>
 <div style="margin:8px 0">${rows||'<p class="sub">กำลังเชื่อมต่อ…</p>'}</div><div class="acts"><button class="act" data-a="ptyleave"><span class="g">出</span><span><b>ออกจากห้อง</b><small>ตัวละครยังอยู่ในโลกนี้ต่อ</small></span></button>${home}</div>`}
function ptyDraw(){const el=$('#ptyp');if(el)el.innerHTML=ptyBody()}
function openParty(){modal(headH('友','ห้องเล่นด้วยกัน','เปิดห้องให้เพื่อนจอยระหว่างเล่น','#2a5a7a')+`<div id="ptyp">${ptyBody()}</div>`)}
// moving a character into another world: worlds regenerate from the new seed, settlements you held are released, your own sect is carried over
let PTY_QUIET=0;{const _l=log;log=function(...a){if(PTY_QUIET)return;return _l(...a)}}
function ptyMove(seed,loc,msg){if(!S)return;backupLocal();save();PTY_QUIET=1;try{S.seed=seed|0;migrateMap()}finally{PTY_QUIET=0}
 for(const st of allSt2())if(!st.founded&&st.own){st.own=0;st.rep=Math.min(st.rep||0,40)}S.ownAt={};S.raids=[];
 const tgt=(loc&&allSt2().find(st=>stKey(st)===loc))||S.W.m.cities[0];S.p.where={k:tgt.kind,id:tgt.id,w:tgt.w};S.p.last=tgt.id;NET.key='';save();boot(S);setTimeout(()=>{log(msg,'gold');banner('เข้าสู่โลกใหม่',msg,'#9fd0ff',3,1)},1200)}
async function ptyJoin(){const c=String(($('#ptyc')||{}).value||'').toLowerCase().replace(/[^a-z0-9]/g,'').slice(0,12),m=()=>$('#ptymsg');if(!c){toast('ใส่รหัสห้องก่อน','war');return}
 if(m())m().innerHTML='<p class="sub">กำลังหาห้อง…</p>';if(!await ptyJoinRoom(c,0))return;let h=null;for(let i=0;i<30&&!h;i++){await new Promise(r=>setTimeout(r,200));h=ptyHostP()}
 if(!h){ptyLeave(1);S.party=null;if(m())m().innerHTML='<p class="sub">ไม่พบห้องนี้ หรือเจ้าของห้องออฟไลน์อยู่</p>';return}
 const P=h.presence,nm=escH(String(P.nm||'เพื่อน').slice(0,16));if((P.seed|0)===(S.seed|0)){ptyDraw();toast(`เข้าห้องของ${String(P.nm||'').slice(0,16)}แล้ว · อยู่โลกเดียวกันอยู่แล้ว`,'gold');return}
 modal(headH('友',`ห้องของ${nm}`,'ย้ายตัวละครเข้าโลกของเพื่อน','#2a5a7a')+`<p>ตัวละคร ขั้นพลัง ของในกระเป๋า วิชา และสำนักที่ท่านสถาปนาเอง จะติดตัวไปทั้งหมด</p><p class="note">เมืองและสำนักที่ท่านครองอยู่ในโลกนี้จะไม่ติดไป · เควสที่ผูกกับเมืองจะหายไป · กลับโลกเดิมได้ภายหลังจากเมนูนี้ · ระบบสำรองเซฟให้ก่อนย้าย</p><button class="go" data-a="ptymove">ย้ายเข้าโลกของ${nm}</button>`)}
{const _ax=actX;actX=function(k,v,x){switch(k){case'party':openParty();return true;case'ptyopen':(async()=>{if(await ptyJoinRoom(ptyCode(),1)){save();ptyDraw()}})();return true;case'ptyjoin':ptyJoin();return true;case'ptyleave':ptyLeave();ptyDraw();return true;
 case'ptymove':{const h=ptyHostP();if(!h){toast('เจ้าของห้องออฟไลน์อยู่','war');return true}closeModal();const P=h.presence;ptyMove(P.seed|0,String(P.loc||''),`ท่านเดินทางข้ามโลกมาสมทบกับ${String(P.nm||'เพื่อน').slice(0,16)}`);return true}
 case'ptyhome':{if(S.homeSeed==null)return true;closeModal();const hs=S.homeSeed;ptyLeave();ptyMove(hs,'','ท่านกลับสู่โลกของตัวเอง');S.homeSeed=null;save();return true}
 case'ptygo':{const st=allSt2().find(s=>stKey(s)===v);if(!st){toast('หาที่นั่นไม่เจอ','war');return true}closeModal();goSettle(st);return true}}return _ax(k,v,x)}}
// remember where you came from, keep presence fresh, rejoin the room after reload
{const _mv=ptyMove;ptyMove=function(seed,loc,msg){if(S&&S.homeSeed==null)S.homeSeed=S.seed|0;return _mv(seed,loc,msg)}}
{const _u=update;update=function(dt){_u(dt);if(!S)return;PTY.t-=dt;if(PTY.t<=0){PTY.t=1;if(PTY.rm)ptyPres();else if(S.party&&S.party.code&&NET.room&&!PTY.busy){PTY.busy=1;ptyJoinRoom(S.party.code,S.party.host).finally(()=>{PTY.busy=0})}}}}
{const _om=openMenu;openMenu=function(){_om();const a=document.querySelector('#modal .acts, .modal .acts')||document.querySelector('[data-a="save"]')?.parentElement;if(a)a.insertAdjacentHTML('afterbegin',`<button class="act" data-a="party"><span class="g">友</span><span><b>ห้องเล่นด้วยกัน</b><small>${PTY.rm?'ห้อง '+escH(PTY.code)+' · ':''}เปิดห้องหรือจอยห้องเพื่อน</small></span></button>`)}}
{const _nb=netBadge;netBadge=function(){_nb();if(netUI&&!netUI.querySelector('#netp')){const b=document.createElement('button');b.id='netp';b.textContent='🏠 ห้อง';b.style.cssText='background:rgba(10,20,30,.75);color:#cfe6ff;border:1px solid #3a5a7a;border-radius:10px;padding:3px 8px;cursor:pointer';b.onclick=()=>openParty();netUI.insertBefore(b,netUI.querySelector('#neti'))}}}
setTimeout(()=>{if(window.__G)Object.assign(window.__G,{PTY,openParty,ptyMove,ptyJoinRoom,ptyLeave,openMenu:()=>openMenu()})},0);
// ── v92: everyone online sees everyone (lobby presence), friends in a different world get a one-tap "ไปเล่นด้วย"; presence kept under the 4 KiB cap
const ENC=new TextEncoder();
{const _np=netPresence;netPresence=function(){const o=_np();try{let n=ENC.encode(JSON.stringify(o)).length;while(n>3500&&Array.isArray(o.fo)&&o.fo.length){o.fo.pop();n=ENC.encode(JSON.stringify(o)).length}if(n>3800){o.fd={};o.ph={};o.kd=[]}}catch(e){}return o}}
const GL={t:0,seen:{}};
function glOthers(){const r=NET.room;if(!r)return[];return r.peers().filter(p=>!p.isMe&&p.kind==='viewer'&&p.presence&&p.presence.on)}
function glTick(dt){if(!NET.room||!S)return;GL.t-=dt;if(GL.t>0)return;GL.t=1.5;
 NET.room.presence({on:1,nm:String(S.name||'ผู้ฝึกตน').slice(0,16),r:S.p.r,s:S.p.s,seed:S.seed|0,loc:ptyLoc(),wn:SC&&SC.name?String(SC.name).slice(0,24):''}).catch(()=>{});
 for(const p of glOthers()){const P=p.presence;if(GL.seen[p.peer])continue;GL.seen[p.peer]=1;const nm=String(P.nm||'ผู้เล่น').slice(0,16);
  if((P.seed|0)!==(S.seed|0))toast(`${nm} ออนไลน์อยู่ แต่อยู่คนละโลก · กด 🏠 แล้วกด "ไปเล่นด้วย"`,'gold');else toast(`${nm} ออนไลน์อยู่ในโลกเดียวกัน`,'gold')}}
{const _u=update;update=function(dt){_u(dt);try{glTick(dt)}catch(e){}}}
function glList(){const L=glOthers();if(!L.length)return'<p class="sub">ยังไม่มีผู้เล่นอื่นเปิดเกมอยู่ตอนนี้</p>';
 return L.map(p=>{const P=p.presence,same=(P.seed|0)===(S.seed|0),nm=escH(String(P.nm||'ผู้เล่น').slice(0,16)),loc=escH(String(P.loc||'').slice(0,40));
  return`<div style="display:flex;justify-content:space-between;gap:8px;padding:5px 0;border-bottom:1px solid var(--line)"><span>${nm}<br><small>${escH(rName(clamp(+P.r||0,0,MAXR),clamp(+P.s||1,1,9)))}${P.wn?' · '+escH(String(P.wn).slice(0,24)):''}${same?' · โลกเดียวกัน':' · คนละโลก'}</small></span>${same?(P.loc?`<button class="sbtn" data-a="ptygo:${loc}">ไปหา</button>`:''):`<button class="sbtn" data-a="glgo:${escH(p.peer)}">ไปเล่นด้วย</button>`}</div>`}).join('')}
{const _pb=ptyBody;ptyBody=function(){const st=NET.room?'<p class="note">🟢 ระบบออนไลน์พร้อม</p>':(NET.st==='wait'?'<p class="note">⏳ กำลังเชื่อมต่อ…</p>':'<p class="note">🔴 ระบบออนไลน์ใช้ไม่ได้ในหน้านี้ · ลองเปิดลิงก์ในเบราว์เซอร์ที่ล็อกอิน claude.ai แทนแอป แล้วรีเฟรช</p>');
 return st+(NET.room?`<b>ผู้เล่นที่ออนไลน์อยู่</b><div style="margin:6px 0 12px">${glList()}</div>`:'')+_pb()}}
{const _ax=actX;actX=function(k,v,x){if(k==='glgo'){const p=glOthers().find(q=>q.peer===v);if(!p){toast('ผู้เล่นออฟไลน์ไปแล้ว','war');return true}const P=p.presence,nm=escH(String(P.nm||'เพื่อน').slice(0,16));
 modal(headH('友',`ไปเล่นกับ${nm}`,'ย้ายตัวละครเข้าโลกของเพื่อน','#2a5a7a')+`<p>ตัวละคร ขั้นพลัง ของ วิชา และสำนักที่สถาปนาเอง ติดตัวไปทั้งหมด</p><p class="note">เมืองและสำนักที่ครองในโลกนี้จะไม่ติดไป · กลับโลกเดิมได้จากปุ่ม 🏠 · ระบบสำรองเซฟให้ก่อนย้าย</p><button class="go" data-a="glmove:${escH(p.peer)}">ย้ายเข้าโลกของ${nm}</button>`);return true}
 if(k==='glmove'){const p=glOthers().find(q=>q.peer===v);if(!p){toast('ผู้เล่นออฟไลน์ไปแล้ว','war');return true}closeModal();const P=p.presence;ptyMove(P.seed|0,String(P.loc||''),`ท่านเดินทางข้ามโลกมาสมทบกับ${String(P.nm||'เพื่อน').slice(0,16)}`);return true}return _ax(k,v,x)}}
// the badge shows everyone online, not just this map
{const _nb=netBadge;netBadge=function(){_nb();if(!netUI)return;netUI.style.display=NET.room?'flex':'none';const n=netOthers().length,g=glOthers().length,el=netUI.querySelector('#netn');if(el)el.textContent=n?`🟢 ผู้เล่นที่นี่ ${n} คน · ออนไลน์ ${g}`:g?`🟢 ออนไลน์ ${g} คน (ที่อื่น)`:'🟢 ออนไลน์ · ยังไม่มีใคร'}}
setTimeout(()=>{if(window.__G)Object.assign(window.__G,{glOthers,netPresence:()=>netPresence()})},0);
