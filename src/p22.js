
// ═════════════ v88: เล่นด้วยกัน (room presence: see others in the same map, chat, live duels in a sect's หอต่อสู้) + ร่างเงา/อันดับ (db ghosts)
const NET={room:null,user:null,db:null,uid:null,rm:null,key:'',joining:false,me:null,pos:new Map(),seen:new Map(),chat:{q:0,t:''},duel:null,dmgOut:0,dmgIn:0,tick:0,proxy:null};
const escH=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
NET.st='wait';setTimeout(()=>{if(NET.st==='wait'&&!NET.room)NET.st='none'},11000);(async()=>{try{const c=window.claude;if(!c||!c.use){NET.st='none';return}
 c.use('room').then(r=>{NET.room=r;NET.st=r?'ok':'none'},()=>{NET.st='none'});c.use('db').then(d=>{NET.db=d},()=>{});c.use('user').then(async u=>{NET.user=u;if(u)try{NET.uid=await u.id()}catch(e){}},()=>{})}catch(e){NET.st='none'}})();
function netKey(){if(!SC||!S)return'';const sd=((S.seed>>>0).toString(36)),cl=v=>String(v).toLowerCase().replace(/[^a-z0-9_.-]/g,''),at=o=>cl(o.w||SC.w||'m')+'-'+Math.round(o.x||0)+'-'+Math.round(o.y||0);if(SC.hall)return'hall-'+sd+'-'+at(SC.ref);if(SC.inn)return'inn-'+sd+'-'+at(SC.ref);if(SC.kind==='world')return'w-'+sd+'-'+cl(SC.w);if((SC.kind==='city'||SC.kind==='sect')&&SC.ref)return'st-'+sd+'-'+at(SC.ref);return''}
async function netJoin(k){if(NET.joining)return;NET.joining=true;try{if(NET.rm){try{await NET.rm.leave()}catch(e){}NET.rm=null}NET.pos.clear();NET.seen.clear();netEndDuel(1);if(k){const rm=await NET.room.join(k);if(NET.key===k)NET.rm=rm;else try{rm.leave()}catch(e){}}}catch(e){}NET.joining=false}
function netMe(){const rm=NET.rm;if(!rm)return null;const m=rm.peers().find(p=>p.isMe&&p.sameTab);return m?m.peer:null}
function netOthers(){const rm=NET.rm;if(!rm)return[];return rm.peers().filter(p=>!p.isMe&&p.kind==='viewer'&&p.presence&&typeof p.presence.x==='number')}
function netPresence(){const L=lookOf(),d=NET.duel;const o={x:+PL.x.toFixed(2),y:+PL.y.toFixed(2),fx:PL.face[0]<0?-1:1,nm:String(S.name||'ผู้ฝึกตน').slice(0,24),r:S.p.r,s:S.p.s,robe:L.robe,trim:L.trim,hair:L.hair,hs:L.hs,sty:heroSty(),
 hp:+(Math.max(0,S.p.hp)/PS.mhp).toFixed(3),mhp:PS.mhp,atk:PS.atk,def:PS.def,cr:PS.cr,mv:PL.moving?1:0,ride:PL.ride?1:0,med:PL.med?1:0,ch:NET.chat};
 o.dz=d?{to:d.to,q:d.q,lost:d.lost?1:0}:null;o.dm=d&&d.on?{to:d.to,q:d.q,v:Math.round(NET.dmgOut*1e6)/1e6}:null;return o}
function netTick(dt){if(!NET.room||!S||!SC)return;const k=netKey();if(k!==NET.key&&!NET.joining){NET.key=k;netJoin(k)}const rm=NET.rm;if(!rm)return;
 NET.tick-=dt;if(NET.tick<=0){NET.tick=.1;rm.presence(netPresence()).catch(()=>{})}
 const me=netMe();NET.me=me;
 for(const p of netOthers()){const P=p.presence,q=NET.pos.get(p.peer)||{x:P.x,y:P.y,ct:0,cq:-1};q.x+=(P.x-q.x)*Math.min(1,dt*10);q.y+=(P.y-q.y)*Math.min(1,dt*10);q.mv=Math.abs(P.x-q.x)+Math.abs(P.y-q.y)>.02;
  const ch=P.ch;if(ch&&typeof ch.q==='number'&&ch.q!==q.cq){if(q.cq>=0&&ch.t){q.ct=performance.now();q.txt=String(ch.t).slice(0,80);log(`💬 ${escH(String(P.nm||'').slice(0,24))}: ${escH(q.txt)}`,'')}q.cq=ch.q}NET.pos.set(p.peer,q)
  // somebody challenged me?
  const dz=P.dz;if(dz&&dz.to===me&&!dz.lost&&(!NET.duel||NET.duel.to!==p.peer)&&q.askq!==dz.q){q.askq=dz.q;toast(`${String(P.nm||'').slice(0,24)} ท้าประลองท่าน · เดินไปหาแล้วกดรับคำท้า`,'war')}}
 netDuelTick(dt)}
{const _u=update;update=function(dt){_u(dt);try{netTick(dt)}catch(e){console.error(e)}}}
// ── draw everyone else
function drawPeers(t){if(!NET.rm)return;const now=performance.now();for(const p of netOthers()){const P=p.presence,q=NET.pos.get(p.peer);if(!q)continue;const f=q.mv&&Math.floor(t*6)%2?1:0,sit=P.med;
  const s=humSpr(String(P.robe||'#888'),String(P.trim||'#e6bd63'),String(P.hair||'#1a1414'),sit?2:f,P.sty==='heroF'?'heroF':'hero',P.hs?1:0),fly=P.ride,bob=fly?-.55:sit?-.35:0;
  ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(sx(q.x),sy(q.y),.4*TS*cam.z,.18*TS*cam.z,0,0,6.28);ctx.fill();
  if(fly){ctx.save();ctx.strokeStyle='#cfe6ff';ctx.lineWidth=2*cam.z;ctx.beginPath();ctx.moveTo(sx(q.x-.6),sy(q.y-.1));ctx.lineTo(sx(q.x+.6),sy(q.y-.1));ctx.stroke();ctx.restore()}
  drawSpr(s,q.x,q.y+.35+bob,.5,P.fx<0,1);const r=clamp(+P.r||0,0,MAXR);label(`${String(P.nm||'ผู้ฝึกตน').slice(0,24)} · ${rShort(r,clamp(+P.s||1,1,9))}`,q.x,q.y+bob-1.95,'#9fe0ff',11,1);
  if(NET.duel&&NET.duel.on&&NET.duel.to===p.peer)hpBar(q.x,q.y+bob-1.75,clamp(+P.hp||0,0,1),'#ff6a55',40);
  if(q.txt&&now-q.ct<6000){ctx.save();ctx.font='12px Anuphan, sans-serif';const w=Math.min(260,ctx.measureText(q.txt).width+14),X=sx(q.x)-w/2,Y=sy(q.y+bob-2.6)-22;ctx.fillStyle='rgba(250,246,236,.95)';ctx.fillRect(X,Y,w,20);ctx.fillStyle='#1a1414';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(q.txt,sx(q.x),Y+10,250);ctx.restore()}}}
{const _dm=drawMe;drawMe=function(t){_dm(t);try{drawPeers(t)}catch(e){console.error(e)}}}
// ── chat box + online badge
let netUI=null;function netBadge(){if(!netUI){netUI=document.createElement('div');netUI.id='netb';netUI.style.cssText='position:fixed;left:12px;top:150px;z-index:5;display:none;gap:6px;align-items:center;font:12px Anuphan,sans-serif;color:#cfe6ff';
 netUI.innerHTML='<span id="netn" style="background:rgba(10,20,30,.75);padding:3px 8px;border-radius:10px"></span><button id="netc" style="background:rgba(10,20,30,.75);color:#cfe6ff;border:1px solid #3a5a7a;border-radius:10px;padding:3px 8px;cursor:pointer">💬 แชท</button><input id="neti" maxlength="80" placeholder="พิมพ์แล้วกด Enter" style="display:none;width:220px;background:#0e1620;color:#eef;border:1px solid #3a5a7a;border-radius:8px;padding:4px 8px">';
 document.body.appendChild(netUI);const inp=netUI.querySelector('#neti');netUI.querySelector('#netc').onclick=()=>{inp.style.display=inp.style.display==='none'?'inline-block':'none';if(inp.style.display!=='none')inp.focus()};
 inp.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Enter'){const v=inp.value.replace(/[\u0000-\u001f\u200b-\u200f\u2028-\u202e]/g,'').trim().slice(0,80);inp.value='';inp.style.display='none';if(v)netSay(v)}else if(e.key==='Escape'){inp.style.display='none'}})}
 const n=netOthers().length;netUI.style.display=NET.rm?'flex':'none';netUI.querySelector('#netn').textContent=n?`🟢 ผู้เล่นที่นี่ ${n} คน`:'🟢 ออนไลน์ · ยังไม่มีใครอยู่ที่นี่'}
function netSay(v){NET.chat={q:(NET.chat.q||0)+1,t:v};log(`💬 ${escH(S.name||'ท่าน')}: ${escH(v)}`,'');floatTxt(PL.x,PL.y-2.2,v,'#fff8e0');dirty=1}
setInterval(()=>{try{if(NET.room)netBadge()}catch(e){}},500);
// ── live duel: challenge by walking up to someone in the hall. Damage is computed by the attacker and sent as a running total
function nearPeer(r){let b=null,bd=r;for(const p of netOthers()){const q=NET.pos.get(p.peer);if(!q)continue;const d=hyp(q.x-PL.x,q.y-PL.y);if(d<bd){bd=d;b=p}}return b}
{const _ni=nearInter;nearInter=function(){const b=_ni();if(SC&&SC.hall&&NET.rm){const p=nearPeer(1.5);if(p){const q=NET.pos.get(p.peer);return{k:'peer',x:q.x,y:q.y,r:1.5,lab:`ประลองกับ${String(p.presence.nm||'').slice(0,24)}`,use:()=>openPeer(p.peer)}}}return b}}
function openPeer(id){const p=netOthers().find(x=>x.peer===id);if(!p)return;const P=p.presence,nm=escH(String(P.nm||'ผู้ฝึกตน').slice(0,24)),r=clamp(+P.r||0,0,MAXR),s=clamp(+P.s||1,1,9),asked=P.dz&&P.dz.to===NET.me&&!P.dz.lost,mine=NET.duel&&NET.duel.to===id;
 modal(headH('武',nm,`${escH(rName(r,s))} · ผู้เล่นออนไลน์`,'#7a2a2a')+`<p>โจมตี ${nf(+P.atk||0)} · ป้องกัน ${nf(+P.def||0)} · โลหิต ${nf(+P.mhp||0)}</p>
 <p class="note">ประลองในหอต่อสู้ไม่ตาย ผู้แพ้เหลือโลหิต 30% · ชนะ/แพ้บันทึกในประวัติประลอง</p>${mine&&NET.duel.on?'<p class="note">กำลังประลองอยู่</p>':asked?`<button class="go" data-a="pvpacc:${id}">รับคำท้า</button>`:mine?'<p class="note">ส่งคำท้าแล้ว รออีกฝ่ายรับ</p>':`<button class="go" data-a="pvpask:${id}">ท้าประลอง</button>`}`)}
function netAsk(id){closeModal();NET.duel={to:id,q:Date.now()%1e9,on:0,lost:0};NET.dmgOut=0;NET.dmgIn=0;toast('ส่งคำท้าแล้ว · รออีกฝ่ายตอบรับ','gold')}
function netAcc(id){closeModal();const p=netOthers().find(x=>x.peer===id);if(!p||!p.presence.dz)return;NET.duel={to:id,q:p.presence.dz.q,on:0,lost:0};NET.dmgOut=0;NET.dmgIn=0}
function netDuelTick(dt){const d=NET.duel;if(!d)return;const p=netOthers().find(x=>x.peer===d.to);if(!p){if(d.on){toast('คู่ประลองออกจากหอต่อสู้','war')}netEndDuel(1);return}const P=p.presence,dz=P.dz;
 if(!d.on){if(dz&&dz.to===NET.me&&dz.q===d.q&&!dz.lost){d.on=1;d.cd=3;banner('ประลองยุทธ์',`ท่าน ปะทะ ${String(P.nm||'').slice(0,24)}`,'#ff8a5a',2.4,1);netProxy(p)}return}
 if(d.lost)return;if(dz&&dz.lost&&dz.q===d.q){S.pvp=S.pvp||{w:0,l:0,rt:1000};S.pvp.w++;banner('ชนะการประลอง',String(P.nm||'').slice(0,24),'#ffd27a',2.6,1);log(`ชนะการประลองกับ${escH(String(P.nm||'').slice(0,24))}`,'gold');netEndDuel();return}
 const e=NET.proxy;if(e){const q=NET.pos.get(p.peer);if(q){e.x=q.x;e.y=q.y}e.mhp=Math.max(1,+P.mhp||1);e.hp=e.mhp*clamp(+P.hp||0,0,1);e.def=Math.max(0,+P.def||0);e.r=clamp(+P.r||0,0,MAXR);e.s=clamp(+P.s||1,1,9);e.dead=false}
 const dm=P.dm;if(dm&&dm.to===NET.me&&dm.q===d.q&&typeof dm.v==='number'){const dl=dm.v-NET.dmgIn;if(dl>0){NET.dmgIn=dm.v;S.p.hp-=dl;num(PL.x,PL.y-.8,dl,'#ff6a55');PL.hurtT=.2;PL.med=false}}
 if(S.p.hp<=0){S.p.hp=PS.mhp*.3;d.lost=1;S.pvp=S.pvp||{w:0,l:0,rt:1000};S.pvp.l++;banner('พ่ายแพ้การประลอง',String(P.nm||'').slice(0,24),'#ff6a55',2.6,1);log(`แพ้การประลองกับ${escH(String(P.nm||'').slice(0,24))}`,'war');if(NET.proxy){SC.foes=SC.foes.filter(x=>x!==NET.proxy);NET.proxy=null}setTimeout(()=>{if(NET.duel===d)netEndDuel()},2500)}}
function netProxy(p){const P=p.presence,L=Lof(clamp(+P.r||1,1,MAXR),clamp(+P.s||1,1,9)),e=mkFoe(Math.max(1,L),SC.w||'m',P.x,P.y,{aggro:0,T:{n:'ผู้เล่น',sp:'man',hum:1,hp:1,at:1,df:1},name:String(P.nm||'ผู้เล่น').slice(0,24),robe:String(P.robe||'#888')});
 e.peerId=p.peer;e.invis=1;e.civ=0;NET.proxy=e;SC.foes.push(e)}
function netEndDuel(silent){if(NET.proxy&&SC){SC.foes=SC.foes.filter(x=>x!==NET.proxy)}NET.proxy=null;NET.duel=null;NET.dmgOut=0;NET.dmgIn=0}
{const _hf=hurtFoe;hurtFoe=function(e,m,el,np){if(e&&e.peerId){if(!NET.duel||!NET.duel.on||NET.duel.lost)return;const h0=e.hp;_hf(e,m,el,np);const dl=h0-e.hp;if(dl>0)NET.dmgOut+=dl;e.hp=h0;e.dead=false;return}return _hf(e,m,el,np)}}
{const _kf=killFoe;killFoe=function(e){if(e&&e.peerId){e.dead=false;return}return _kf(e)}}
{const _fa=foeAI;foeAI=function(e,dt){if(e&&e.peerId)return;return _fa(e,dt)}}
{const _df=drawFoe;drawFoe=function(e,t){if(e&&e.peerId)return;return _df(e,t)}}

// ── หอต่อสู้: a pavilion in every sect; inside, live duels and the stone of shadows (fight other players' saved shadows, ranked)
function drawPHall(o,t){const z=TZ(),X=sx(o.x),Y=sy(o.y);ctx.save();ctx.fillStyle='rgba(0,0,0,.3)';ctx.fillRect(X-z*2.6,Y-z*.2,z*5.2,z*.5);ctx.fillStyle='#e8e0d0';ctx.fillRect(X-z*2.2,Y-z*2.2,z*4.4,z*2.2);ctx.fillStyle='#8a2a22';for(const i of[-2,-1,0,1,2])ctx.fillRect(X+i*z*1.05-z*.1,Y-z*2.2,z*.2,z*2.2);
 ctx.fillStyle='#3a1414';ctx.fillRect(X-z*.6,Y-z*1.4,z*1.2,z*1.4);ctx.fillStyle='#5a1a1a';ctx.beginPath();ctx.moveTo(X-z*3.2,Y-z*2);ctx.quadraticCurveTo(X-z*2.2,Y-z*2.4,X-z*2,Y-z*3.3);ctx.lineTo(X+z*2,Y-z*3.3);ctx.quadraticCurveTo(X+z*2.2,Y-z*2.4,X+z*3.2,Y-z*2);ctx.closePath();ctx.fill();
 ctx.fillStyle='#ffd27a';ctx.fillRect(X-z*2,Y-z*3.4,z*4,z*.14);ctx.font=`900 ${Math.round(z*.8)}px "Noto Serif TC",serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('武',X,Y-z*2.75);ctx.restore();
 const n=o.cnt||0;label(`หอต่อสู้${n?` · ${n} คน`:''}`,o.x,o.y-3.6,'#ff9a6a',12,1)}
{const _ss=settleScene;settleScene=function(st){const sc=_ss(st);try{if(st.kind==='sect'&&!(st.demon&&!st.own)){const p=nearWalk(sc,sc.W/2+9.5,24.5);sc.objs.push({k:'phall',x:p.x,y:p.y,r:2,lab:'เข้าหอต่อสู้',mc:'#ff9a6a',use:()=>goHall(st),draw:drawPHall})}}catch(e){console.error(e)}return sc}}
let HALL_RET=null;
function hallScene(st){const W=32,H=22,sc=mkScene('hall',W,H);sc.ref=st;sc.w=st.w;sc.hall=1;const t=sc.t;for(let y=0;y<H;y++)for(let x=0;x<W;x++)t[y*W+x]=x<2||y<2||x>=W-2||y>=H-2?3:11;
 for(const[x,y]of[[6,6],[25,6],[6,15],[25,15]])t[y*W+x]=3;for(let x=15;x<=16;x++)t[(H-1)*W+x]=8;for(let x=15;x<=16;x++)t[(H-2)*W+x]=8;
 for(let i=0;i<W*H;i++)sc.walk[i]=IWALK[t[i]];sc.name='หอต่อสู้ · '+st.name;bakeInterior(sc);
 const c=sc.cv.getContext('2d');c.save();c.strokeStyle='rgba(120,30,30,.6)';c.lineWidth=3;c.beginPath();c.ellipse(16*TS,11*TS,9*TS,6*TS,0,0,6.28);c.stroke();c.fillStyle='#ffd27a';c.font=`bold ${TS*1.6}px "Noto Serif TC",serif`;c.textAlign='center';c.fillText('武',16*TS,3.6*TS);c.restore();
 sc.objs.push({k:'hexit',x:16,y:H-1.6,r:1.6,lab:'ออกจากหอต่อสู้',use:()=>hallLeave()});
 sc.objs.push({k:'hstone',x:27.5,y:3.8,r:1.8,lab:'ศิลาร่างเงา · ท้าร่างเงาของผู้เล่นอื่น',mc:'#b9a0ff',use:()=>openShadows(),draw:(o,tt)=>{const z=TZ(),X=sx(o.x),Y=sy(o.y);ctx.save();ctx.fillStyle='#4a4458';ctx.fillRect(X-z*.7,Y-z*2.4,z*1.4,z*2.4);ctx.fillStyle='#6a6478';ctx.fillRect(X-z*.9,Y-z*.3,z*1.8,z*.3);ctx.globalCompositeOperation='lighter';glowDot(X,Y-z*1.4,z*1.6,'#b9a0ff',.3+.1*Math.sin(tt*2));ctx.restore();label('ศิลาร่างเงา',o.x,o.y-2.8,'#c8b0ff',11,1)}});
 sc.objs.push({k:'hrec',x:4.5,y:3.8,r:1.6,lab:'ประวัติประลอง',use:()=>openPvpRec()});
 return sc}
function goHall(st){HALL_RET={x:PL.x,y:PL.y+1};loading('หอต่อสู้',st.name,()=>{const sc=hallScene(st);setScene(sc,16,18.5);S.p.where={k:st.kind,id:st.id,w:st.w};ghostSave();if(!NET.room)setTimeout(()=>toast('โหมดออนไลน์ใช้ไม่ได้ในหน้านี้ · ยังท้าร่างเงาได้ถ้ามีข้อมูล','war'),800)})}
function hallLeave(){const st=SC.ref,r=HALL_RET;netEndDuel(1);loading(st.name,null,()=>{const sc=settleScene(st);setScene(sc,r?r.x:sc.W/2,r?r.y:sc.H-4);S.p.where={k:st.kind,id:st.id,w:st.w};save()})}
{const _md=meDown;meDown=function(e){if(SC&&SC.hall){S.p.hp=PS.mhp*.3;if(e&&e.shadow){S.pvp=S.pvp||{w:0,l:0,rt:1000};S.pvp.l++;S.pvp.rt=Math.max(0,(S.pvp.rt||1000)-8);SC.foes=SC.foes.filter(x=>x!==e&&!x.shadow);banner('พ่ายแพ้ร่างเงา',`${e.name} · คะแนน ${S.pvp.rt}`,'#ff6a55',2.4,1);ghostSave()}PL.invul=1.5;return}return _md(e)}}
function openPvpRec(){const P=S.pvp||{w:0,l:0,rt:1000};modal(headH('錄','ประวัติประลอง','หอต่อสู้','#7a2a2a')+`<p>ชนะ <b>${P.w||0}</b> · แพ้ <b>${P.l||0}</b> · คะแนนอันดับ <b>${P.rt||1000}</b></p><p class="note">ประลองสดกับผู้เล่นที่อยู่ในหอเดียวกัน: เดินไปหาแล้วกดท้า · ร่างเงา: ท้าที่ศิลาร่างเงา ชนะ +คะแนน แพ้ −8</p>`)}
// ── shadows in the shared db: each player writes their own snapshot; everyone reads the list
function ghostSave(){const db=NET.db,id=NET.uid;if(!db||!id||!S)return;const P=S.pvp||(S.pvp={w:0,l:0,rt:1000}),L=lookOf();
 const tk=S.p.on.map(i=>techOf(i)).filter(Boolean).map(t=>({t:t.t,g:t.g})).slice(0,4);
 db.doc('ghosts/'+id).set({nm:String(S.name||'ผู้ฝึกตน').slice(0,24),r:S.p.r,s:S.p.s,atk:PS.atk,def:PS.def,mhp:PS.mhp,cr:PS.cr,robe:L.robe,trim:L.trim,hair:L.hair,hs:L.hs,sty:heroSty(),tk,rt:P.rt||1000,w:P.w||0,l:P.l||0,ts:Date.now()}).catch(()=>{})}
let SHADOWS=[];
async function openShadows(){modal(headH('影','ศิลาร่างเงา','ท้าร่างเงาของผู้เล่นคนอื่น','#4a3a6a')+'<div id="shl"><p class="sub">กำลังโหลดรายชื่อ\u2026</p></div>');const db=NET.db,el=()=>$('#shl');if(!db){const x=el();if(x)x.innerHTML='<p class="sub">ร่างเงาใช้ได้เมื่อเปิดเกมผ่านลิงก์ Claude และล็อกอินอยู่</p>';return}
 let rows=[];try{const q=await new Promise((res,rej)=>{const T=setTimeout(()=>rej(0),10000);db.collection('ghosts').orderBy('rt','desc').limit(40).get().then(v=>{clearTimeout(T);res(v)},e=>{clearTimeout(T);rej(e)})});rows=(q.docs||q).map(d=>({id:d.id,...(d.data?d.data():d)}))}catch(e){const x=el();if(x)x.innerHTML='<p class="sub">โหลดรายชื่อไม่ได้ ลองใหม่ภายหลัง</p>';return}
 SHADOWS=rows.filter(g=>g.id!==NET.uid&&typeof g.atk==='number'&&typeof g.mhp==='number');const x=el();if(!x)return;
 x.innerHTML=SHADOWS.length?`<p class="note">อันดับตามคะแนน · คะแนนท่าน ${(S.pvp&&S.pvp.rt)||1000}</p><div class="acts">${SHADOWS.slice(0,30).map((g,i)=>{const r=clamp(+g.r||0,0,MAXR),s=clamp(+g.s||1,1,9);return`<button class="act" data-a="shfight:${i}"><span class="g">${i+1}</span><span><b>${escH(String(g.nm||'ผู้ฝึกตน').slice(0,24))}</b><small>${escH(rName(r,s))} · คะแนน ${+g.rt||1000} · ชนะ ${+g.w||0} แพ้ ${+g.l||0}</small></span></button>`}).join('')}</div>`:'<p class="sub">ยังไม่มีร่างเงาของผู้เล่นอื่น · เมื่อเพื่อนเข้าหอต่อสู้ ร่างเงาของเขาจะมาอยู่ที่นี่</p>'}
function fightShadow(i){const g=SHADOWS[i];if(!g||!SC||!SC.hall)return;closeModal();if(SC.foes.some(e=>e.shadow&&!e.dead)){toast('กำลังสู้กับร่างเงาอยู่','war');return}
 const r=clamp(+g.r||1,1,MAXR),s=clamp(+g.s||1,1,9),e=mkFoe(Lof(r,s),SC.w||'m',16,7,{aggro:1,T:{n:'ร่างเงา',sp:'man',hum:1,hp:1,at:1,df:1,rng:0},name:String(g.nm||'ผู้ฝึกตน').slice(0,24)+' (ร่างเงา)',robe:String(g.robe||'#6a4a9a')});
 e.hp=e.mhp=Math.max(1,+g.mhp||1);e.atk=Math.max(0,+g.atk||0);e.def=Math.max(0,+g.def||0);e.cr=clamp(+g.cr||.05,0,1);e.shadow=g;e.lord=false;e.boss=false;
 e.okill=()=>{const P=S.pvp||(S.pvp={w:0,l:0,rt:1000}),gain=Math.max(5,Math.round(15+((+g.rt||1000)-(P.rt||1000))/20));P.w++;P.rt=(P.rt||1000)+gain;banner('ชนะร่างเงา',`${e.name} · คะแนน +${gain}`,'#ffd27a',2.4,1);log(`ชนะร่างเงาของ${escH(String(g.nm||'').slice(0,24))} คะแนนอันดับ ${P.rt}`,'gold');ghostSave();save()};
 SC.foes.push(e);banner('ร่างเงาปรากฏ',e.name,'#b9a0ff',2,1)}
{const _ax=actX;actX=function(k,v,x){if(k==='pvpask'){netAsk(v);return true}if(k==='pvpacc'){netAcc(v);return true}if(k==='shfight'){fightShadow(+v);return true}return _ax(k,v,x)}}

// ── v89: ล็อบบี้ — gather on the title screen, everyone readies up, then all start a new game in the SAME world (shared seed) at the same moment
const LOB={rm:null,code:'',ready:0,go:null,off:null,cd:0,timer:0,started:0};
const lobCode=v=>String(v||'').toLowerCase().replace(/[^a-z0-9]/g,'').slice(0,12);
function lobPeers(){const rm=LOB.rm;if(!rm)return[];return rm.peers().filter(p=>p.kind==='viewer'&&p.presence&&p.presence.lb)}
function lobHTML(){if(!NET.room)return`<div class="card" id="lobbyp" style="margin-top:12px"><b>ล็อบบี้ · เล่นด้วยกัน</b><p class="sub">${NET.st==='wait'?'กำลังเชื่อมต่อระบบออนไลน์…':'ระบบออนไลน์ใช้ไม่ได้ในหน้านี้ · ลองเปิดลิงก์ในเบราว์เซอร์ (Chrome/Safari) ที่ล็อกอิน claude.ai แทนการเปิดในแอป แล้วรีเฟรช'}</p></div>`;
 if(!LOB.rm)return`<div class="card" id="lobbyp" style="margin-top:12px"><b>ล็อบบี้ · เล่นด้วยกัน</b><p class="sub">ใส่รหัสห้องเดียวกับเพื่อน แล้วกดพร้อม ทุกคนจะเริ่มเกมใหม่ในโลกเดียวกันพร้อมกัน (เซฟเดิมจะถูกแทนที่)</p><div style="display:flex;gap:8px;margin-top:6px"><input id="lobcode" maxlength="12" placeholder="รหัสห้อง เช่น kao1" value="${escH(LOB.code||'main')}" style="flex:1"><button class="sbtn" data-a="lobjoin">เข้าห้อง</button></div></div>`;
 const ps=lobPeers(),all=ps.length>=2&&ps.every(p=>p.presence.ready),me=ps.find(p=>p.isMe&&p.sameTab);
 const rows=ps.map(p=>{const P=p.presence;return`<div style="display:flex;justify-content:space-between;padding:4px 0;border-bottom:1px solid var(--line)"><span>${escH(String(P.nm||'ผู้ฝึกตน').slice(0,16))}${p.isMe&&p.sameTab?' <small>(ท่าน)</small>':''}</span><span style="color:${P.ready?'var(--accent)':'var(--muted,#999)'}">${P.ready?'✓ พร้อม':'รอ…'}</span></div>`}).join('');
 return`<div class="card" id="lobbyp" style="margin-top:12px"><div style="display:flex;justify-content:space-between;align-items:center"><b>ล็อบบี้ · ห้อง ${escH(LOB.code)}</b><button class="sbtn" data-a="lobleave">ออก</button></div>
 <div style="margin:6px 0">${rows||'<p class="sub">กำลังเชื่อมต่อ…</p>'}</div>
 ${LOB.go?`<p style="text-align:center;font-size:18px;color:var(--accent)">เริ่มใน ${Math.max(0,Math.ceil(LOB.cd))}…</p>`:`<div class="grid2"><button class="sbtn ${LOB.ready?'hot':''}" data-a="lobready" style="padding:8px">${LOB.ready?'✓ พร้อมแล้ว':'กดพร้อม'}</button><button class="sbtn" data-a="lobgo" style="padding:8px" ${all?'':'disabled'}>เริ่มพร้อมกัน</button></div><p class="note">ต้องมีอย่างน้อย 2 คนและทุกคนกดพร้อม · ตั้งชื่อ เพศ และรากวิญญาณด้านล่างได้ตามปกติ</p>`}</div>`}
function lobDraw(){const el=$('#lobbyp');if(el)el.outerHTML=lobHTML()}
function lobPres(){if(!LOB.rm)return;const nm=(($('#pname')||{}).value||'').trim()||'ผู้ฝึกตน';LOB.rm.presence({lb:1,nm:nm.slice(0,16),ready:LOB.ready?1:0,go:LOB.myGo||null}).catch(()=>{})}
async function lobJoin(){const c=lobCode(($('#lobcode')||{}).value)||'main';if(!NET.room||LOB.rm)return;LOB.code=c;try{const rm=await NET.room.join('lobby-'+c);LOB.rm=rm;LOB.ready=0;LOB.go=null;LOB.myGo=null;LOB.off=rm.onPeers(()=>{lobCheck();lobDraw()});lobPres();lobDraw();try{localStorage.setItem('ptp-lobby',c)}catch(e){}}catch(e){toast('เข้าห้องไม่สำเร็จ','war')}}
function lobLeave(){const rm=LOB.rm;LOB.rm=null;LOB.ready=0;LOB.go=null;LOB.myGo=null;if(LOB.off)try{LOB.off()}catch(e){}LOB.off=null;clearInterval(LOB.timer);if(rm)try{rm.leave()}catch(e){}lobDraw()}
// the earliest "go" anyone announced wins, so every page lands on the same seed
function lobCheck(){if(LOB.go||!LOB.rm)return;let best=null;for(const p of lobPeers()){const g=p.presence.go;if(g&&typeof g.seed==='number'&&typeof g.q==='number'&&(!best||g.q<best.q||(g.q===best.q&&g.seed<best.seed)))best=g}
 if(!best)return;LOB.go={seed:best.seed|0,q:best.q};LOB.cd=3;clearInterval(LOB.timer);LOB.timer=setInterval(()=>{LOB.cd-=.25;if(LOB.go&&LOB.myGo&&LOB.myGo.q!==LOB.go.q)LOB.myGo=null;if(LOB.cd<=0){clearInterval(LOB.timer);lobStart()}else lobDraw()},250);lobDraw()}
function lobStart(){if(LOB.started||!LOB.go)return;LOB.started=1;NET.lobbySeed=LOB.go.seed;NET.lobbyCode=LOB.code;const rm=LOB.rm;setTimeout(()=>{LOB.rm=null;if(LOB.off)try{LOB.off()}catch(e){}if(rm)try{rm.leave()}catch(e){}LOB.started=0},4000);startGame()}
{const _ns=newState;newState=function(...a){const st=_ns(...a);if(NET.lobbySeed!=null){st.seed=NET.lobbySeed|0;st.lobby=NET.lobbyCode||'';NET.lobbySeed=null}return st}}
{const _ts=titleScreen;titleScreen=function(){_ts();try{LOB.code=LOB.code||localStorage.getItem('ptp-lobby')||''}catch(e){}const b=document.querySelector('#ovl [data-a="start"]');if(b)b.insertAdjacentHTML('afterend',lobHTML());
 {let n=0;const iv=setInterval(()=>{n++;if(S||!$('#lobbyp')||n>60){clearInterval(iv);return}if(NET.room||NET.st!=='wait'){lobDraw();if(NET.room||NET.st==='none')clearInterval(iv)}},250)}}}
{const _ax=actX;actX=function(k,v,x){if(k==='lobjoin'){lobJoin();return true}if(k==='lobleave'){lobLeave();return true}if(k==='lobready'){LOB.ready=!LOB.ready;lobPres();lobDraw();return true}
 if(k==='lobgo'){const ps=lobPeers();if(ps.length<2||!ps.every(p=>p.presence.ready)){toast('ทุกคนต้องกดพร้อมก่อน','war');return true}LOB.myGo={seed:(Math.random()*1e9)|0,q:Date.now()};lobPres();setTimeout(lobCheck,60);return true}return _ax(k,v,x)}}
document.addEventListener('input',e=>{if(e.target&&e.target.id==='pname'&&LOB.rm)lobPres()});
setTimeout(()=>{if(window.__G)Object.assign(window.__G,{LOB,lobJoin,titleScreen:()=>titleScreen(),lobCheck,netKey,NET,_hf:(e,m)=>hurtFoe(e,m),_setSh:a=>{SHADOWS=a},goHall,hallLeave,openShadows,fightShadow,ghostSave,netSay,openPeer,settleScene})},0);
