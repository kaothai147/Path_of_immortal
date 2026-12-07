// ═════════════ v90: โลกเดียวกัน — players who share a world seed share (1) who holds each city/sect (db: worlds/<seed>/own/<w-x-y>) and
// (2) the monsters around them: every page simulates the foes it owns and shows the others' foes as proxies; hits travel as cumulative totals in presence
const OWN={sd:'',unsub:null,docs:{},tA:0};
const sdOf=()=>((S.seed>>>0).toString(36));
const stKey=st=>String(st.w||'m').toLowerCase().replace(/[^a-z0-9]/g,'')+'-'+Math.round(st.x||0)+'-'+Math.round(st.y||0);
function allSt2(){const o=[];for(const w in S.W){const D=S.W[w];if(D&&D.cities)for(const q of D.cities.concat(D.sects||[]))if(q&&typeof q.x==='number')o.push(q)}return o}
function ownCol(){return NET.db.collection('worlds/'+sdOf()+'/own')}
function ownClaim(st){if(!NET.db||!NET.uid||!S||!st)return;const k=stKey(st),now=Date.now(),L=lookOf();S.ownAt=S.ownAt||{};S.ownAt[k]=now;st.pown=null;
 const d={uid:NET.uid,nm:String(S.name||'ผู้ฝึกตน').slice(0,24),r:S.p.r,s:S.p.s,atk:PS.atk,def:PS.def,mhp:PS.mhp,cr:PS.cr,robe:L.robe,at:now,n:String(st.name||'').slice(0,40)};OWN.docs[k]=d;ownCol().doc(k).set(d).catch(()=>{})}
{const _t=takeOver;takeOver=function(st){_t(st);try{ownClaim(st)}catch(e){}}}
function ownApply(){if(!S||!NET.uid)return;S.ownAt=S.ownAt||{};const idx={};for(const st of allSt2())idx[stKey(st)]=st;
 for(const k in idx){const st=idx[k],d=OWN.docs[k];
  if(!d){if(st.own&&S.ownAt[k]===undefined&&OWN.ready){S.ownAt[k]=0}if(st.own&&OWN.ready&&!st.pown)ownClaim(st);continue}
  if(d.uid===NET.uid){st.pown=null;continue}
  if(st.own){if((S.ownAt[k]||0)>(+d.at||0)){ownClaim(st);continue}
   st.own=0;st.rep=10;if(S.p.member===st.id)S.p.member=0;st.lord={name:String(d.nm||'ผู้ฝึกตน').slice(0,24),r:clamp(+d.r||1,1,MAXR),s:clamp(+d.s||1,1,9)};st.pown=d;
   banner('เสียดินแดน',`${escH(String(d.nm||'').slice(0,24))} ยึด${st.name}ไปจากท่าน`,'#ff6a55',3,1);log(`${escH(String(d.nm||'').slice(0,24))} (ผู้เล่น) ยึด${st.name}ไปจากท่าน · ไปท้าประลองเพื่อยึดคืนได้`,'war');dirty=1;continue}
  if(!st.pown||st.pown.at!==d.at){st.lord={name:String(d.nm||'ผู้ฝึกตน').slice(0,24),r:clamp(+d.r||1,1,MAXR),s:clamp(+d.s||1,1,9)};st.pown=d;st.rep=Math.min(st.rep||0,40);dirty=1}}}
function ownTick(dt){if(!NET.db||!NET.uid||!S)return;const sd=sdOf();
 if(OWN.sd!==sd){if(OWN.unsub)try{OWN.unsub()}catch(e){}OWN.sd=sd;OWN.docs={};OWN.ready=0;
  try{OWN.unsub=ownCol().onSnapshot(q=>{const D={};for(const d of(q.docs||[])){const v=d.data?d.data():d;if(v&&typeof v.uid==='string')D[d.id]=v}OWN.docs=D;OWN.ready=1;ownApply()},()=>{OWN.unsub=null})}catch(e){}}
 OWN.tA-=dt;if(OWN.tA<=0){OWN.tA=4;if(OWN.ready)ownApply()}}
// a player lord fights with the stats they had when they took the seat
function ownLordBuff(){if(!SC||SC.pwDone)return;const st=SC.ref;if(!st||!st.pown)return;const e=SC.foes.find(f=>f.lord&&!f.dead);if(!e)return;SC.pwDone=1;const d=st.pown;
 e.hp=e.mhp=Math.max(1,+d.mhp||1)*3;e.atk=Math.max(1,+d.atk||1);e.def=Math.max(0,+d.def||0);e.cr=clamp(+d.cr||.05,0,1);e.name=String(d.nm||'ผู้ฝึกตน').slice(0,24)+' (ผู้เล่น)';if(d.robe)e.robe=String(d.robe).slice(0,9)}
{const _ax=actX;actX=function(k,v,x){if(k==='appoint'){const st=typeof here==='function'?here():null;if(st&&st.pown){toast(`${String(st.pown.nm||'').slice(0,24)} เป็นผู้เล่น ไม่ยอมยกตำแหน่งให้ ต้องท้าประลองชิงเท่านั้น`,'war');return true}}return _ax(k,v,x)}}

// ── shared monsters
const CO={sc:null,proxies:new Map(),sleep:[],fdm:{},rin:{},ph:{},hin:{},kd:[],tgt:null,host:1,seq:0};
const rid=()=>Math.random().toString(36).slice(2,8);
const FL={boss:1,lord:2,king:4,chief:8};
function coScene(){CO.sc=SC;CO.proxies=new Map();CO.sleep=[];CO.fdm={};CO.rin={};CO.ph={};CO.hin={};CO.kd=[];CO.host=1;const seen={};
 for(const e of(SC.foes||[])){if(e.civ||e.peerId)continue;if(SC.kind==='world'){e.sid='n'+rid();continue}let k='f'+Math.round((e.hx||e.x)*2)+'.'+Math.round((e.hy||e.y)*2)+'.'+(e.L|0);if(seen[k])k+='.'+(seen[k]++);else seen[k]=1;e.sid=k}}
const mine=e=>!e.dead&&!e.rof&&!e.peerId&&!e.civ;
function coHost(){const me=NET.me;if(!me)return 1;for(const p of netOthers())if(p.peer<me)return 0;return 1}
function coPres(){const o={fo:null,fd:null,ph:null,kd:null};if(!NET.rm||!SC||SC.hall)return o;const ps=[];for(const p of netOthers()){const q=NET.pos.get(p.peer);if(q)ps.push(q)}
 if(ps.length){const L=[];for(const e of SC.foes){if(!mine(e))continue;if(!e.sid)e.sid='n'+rid();let d=1e9;for(const q of ps)d=Math.min(d,hyp(q.x-e.x,q.y-e.y));if(d<30)L.push([d,e])}
  L.sort((a,b)=>a[0]-b[0]);const T=FOE[SC.w]||[],fo=[];let n=0;
  for(const[,e]of L){const ti=T.indexOf(e.T),fl=(e.boss?1:0)|(e.lord?2:0)|(e.king?4:0)|(e.chief?8:0);
   const it=[e.sid,+e.x.toFixed(1),+e.y.toFixed(1),+(Math.max(0,e.hp)/e.mhp).toFixed(3),+e.mhp.toPrecision(4),+e.def.toPrecision(3),e.L|0,ti,fl,String(e.name||'').slice(0,20)];
   if(ti<0)it.push([String(e.T.sp||'man'),e.T.hum?1:0,(e.T.pal||[]).slice(0,2),String(e.robe||'').slice(0,9)]);const len=JSON.stringify(it).length*2;if(n+len>2400)break;n+=len;fo.push(it)}
  o.fo=fo}
 const fd={};for(const pr in CO.fdm){const m=CO.fdm[pr],z={};let any=0;for(const s in m){z[s]=+m[s].toPrecision(6);any=1}if(any)fd[pr]=z}o.fd=fd;
 const ph={};for(const pr in CO.ph)ph[pr]=+CO.ph[pr].toPrecision(6);o.ph=ph;o.kd=CO.kd.map(k=>k[0]);return o}
{const _np=netPresence;netPresence=function(){const o=_np();try{Object.assign(o,coPres())}catch(e){}return o}}
function mkProxy(peer,it){const[sid,x,y,hf,mhp,def,L,ti,fl,nm,cu]=it;const T0=(FOE[SC.w]||[])[ti];let T=T0;
 if(!T){const c=Array.isArray(cu)?cu:[];T={n:String(nm||'อสูร').slice(0,20),sp:String(c[0]||'man'),hum:c[1]?1:0,hp:1,at:1,df:1};if(Array.isArray(c[2])&&c[2].length===2)T.pal=c[2].map(v=>String(v).slice(0,9))}
 const e=mkFoe(clamp(+L||1,1,999),SC.w||'m',+x,+y,{T,boss:fl&1,lord:fl&2,king:fl&4,chief:fl&8,name:String(nm||T.n).slice(0,20),robe:Array.isArray(cu)&&cu[3]?String(cu[3]).slice(0,9):undefined});
 e.rof=peer;e.rsid=String(sid);e.aggro=false;e.mhp=Math.max(1,+mhp||1);e.def=Math.max(0,+def||0);e.hp=e.mhp*clamp(+hf||0,0,1);e.okill=null;return e}
function coTick(dt){if(!SC||!SC.foes)return;if(CO.sc!==SC)coScene();if(!NET.rm||SC.hall){if(CO.sleep.length)coWake();return}
 const me=NET.me,others=netOthers(),live=new Set(others.map(p=>p.peer));
 // host: in fixed scenes (caves, lairs, arenas) one page runs the monsters; the others park their copies and watch the host's
 const host=SC.kind==='world'?1:coHost();if(host!==CO.host){CO.host=host;if(!host){for(const e of SC.foes)if(mine(e)&&e.sid&&e.sid[0]==='f'){CO.sleep.push(e)}SC.foes=SC.foes.filter(e=>!CO.sleep.includes(e))}else coWake()}
 const now=performance.now();CO.kd=CO.kd.filter(k=>now-k[1]<6000);
 for(const p of others){const P=p.presence,fo=Array.isArray(P.fo)?P.fo:[],kd=new Set(Array.isArray(P.kd)?P.kd.map(String):[]),got=new Set();
  for(const it of fo.slice(0,40)){if(!Array.isArray(it)||it.length<10)continue;const key=p.peer+'|'+it[0];got.add(key);let e=CO.proxies.get(key);
   if(!e){if(kd.has(String(it[0])))continue;e=mkProxy(p.peer,it);if(!host){const tw=CO.sleep.find(s=>s.sid===e.rsid);if(tw)e.twin=tw}CO.proxies.set(key,e);SC.foes.push(e)}
   const nx=+it[1],ny=+it[2];e.moving=Math.abs(nx-e.x)+Math.abs(ny-e.y)>.03;e.x+=(nx-e.x)*Math.min(1,dt*10);e.y+=(ny-e.y)*Math.min(1,dt*10);if(nx<e.x-.02)e.face=-1;else if(nx>e.x+.02)e.face=1;
   e.f+=dt*(e.moving?8:2);e.flash-=dt;e.mhp=Math.max(1,+it[4]||1);e.hp=e.mhp*clamp(+it[3]||0,0,1);e.dead=false;if(e.twin){e.twin.hp=e.hp;e.twin.mhp=e.mhp}}
  for(const[key,e]of CO.proxies){if(e.rof!==p.peer||got.has(key))continue;CO.proxies.delete(key);SC.foes=SC.foes.filter(x=>x!==e);
   if(kd.has(e.rsid)){const m=CO.fdm[p.peer],hit=m&&m[e.rsid]>0;if(e.twin){const tw=e.twin;CO.sleep=CO.sleep.filter(s=>s!==tw);tw.hp=0;tw.rof=null;_kfo(tw)}else if(hit){e.rof=null;e.okill=null;e.boss=false;e.king=false;e.lord=false;_kfo(e)}}
   if(CO.fdm[p.peer])delete CO.fdm[p.peer][e.rsid]}
  // damage others did to my monsters
  const fd=P.fd&&P.fd[me];if(fd&&typeof fd==='object')for(const s in fd){const v=+fd[s];if(!(v>0))continue;const k=p.peer+'|'+s,dl=v-(CO.rin[k]||0);if(dl<=0)continue;CO.rin[k]=v;
   const e=SC.foes.find(f=>f.sid===s&&mine(f));if(!e)continue;e.hp-=dl;e.flash=.12;e.aggro=true;num(e.x,e.y-.6,dl,'#ffd0a0');if(e.hp<=0)killFoe(e)}
  // damage others' monsters did to me
  const ph=P.ph&&+P.ph[me];if(ph>0){const dl=ph-(CO.hin[p.peer]||0);if(dl>0){CO.hin[p.peer]=ph;if(S.p.hp>0&&!(PL.invul>0)){S.p.hp-=dl;num(PL.x,PL.y-.8,dl,'#ff6a55');PL.hurtT=.2;PL.med=false;if(S.p.hp<=0){S.p.hp=0;meDown({name:'อสูร',r:PS.r,s:1})}}}}}
 for(const[key,e]of CO.proxies)if(!live.has(e.rof)){CO.proxies.delete(key);SC.foes=SC.foes.filter(x=>x!==e)}
 for(const pr in CO.fdm)if(!live.has(pr))delete CO.fdm[pr];for(const pr in CO.ph)if(!live.has(pr))delete CO.ph[pr]}
function coWake(){for(const e of CO.sleep)if(!e.dead&&e.hp>0)SC.foes.push(e);CO.sleep=[];for(const[,e]of CO.proxies)SC.foes=SC.foes.filter(x=>x!==e);CO.proxies.clear()}
let _kfo=null;
{const _kf=killFoe;_kfo=_kf;killFoe=function(e){if(e&&e.rof){e.dead=false;return}if(e&&e.sid&&!e.civ)CO.kd.push([e.sid,performance.now()]);return _kf(e)}}
{const _hf=hurtFoe;hurtFoe=function(e,m,el,np){if(e&&e.rof){const h0=e.hp;_hf(e,m,el,np);const dl=h0-e.hp;if(dl>0){const M=CO.fdm[e.rof]||(CO.fdm[e.rof]={});M[e.rsid]=(M[e.rsid]||0)+dl}e.hp=h0;e.dead=false;return}return _hf(e,m,el,np)}}
{const _fa=foeAI;foeAI=function(e,dt){if(e&&e.rof)return;if(!e||!NET.rm||e.civ||e.peerId||!SC||SC.hall)return _fa(e,dt);
 let best=null,bd=hyp(PL.x-e.x,PL.y-e.y);for(const p of netOthers()){const q=NET.pos.get(p.peer);if(!q)continue;const d=hyp(q.x-e.x,q.y-e.y);if(d<bd-.5){bd=d;best={p,q}}}
 if(!best)return _fa(e,dt);const ox=PL.x,oy=PL.y;PL.x=best.q.x;PL.y=best.q.y;CO.tgt=best.p;try{_fa(e,dt)}finally{PL.x=ox;PL.y=oy;CO.tgt=null}}}
{const _hm=hurtMe;hurtMe=function(e,m){if(CO.tgt){const P=CO.tgt.presence;let[d]=dmgCalc(e,{def:Math.max(0,+P.def||0),r:clamp(+P.r||0,0,MAXR)},m);CO.ph[CO.tgt.peer]=(CO.ph[CO.tgt.peer]||0)+d;const q=NET.pos.get(CO.tgt.peer);if(q)num(q.x,q.y-.8,d,'#ffb0a0');return}return _hm(e,m)}}
{const _u=update;update=function(dt){_u(dt);try{coTick(dt);ownTick(dt);ownLordBuff()}catch(e){console.error(e)}}}
setTimeout(()=>{if(window.__G)Object.assign(window.__G,{OWN,CO,ownApply,ownClaim,stKey,coTick,takeOver:st=>takeOver(st)})},0);
