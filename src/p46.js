// ═════════════ v145: เปิดทางสู่แดนต้นกำเนิดเส้นทางสวรรค์ + ขอบเขต 27-31 + ของขั้นใหม่ (11-15)
// key: อสูรแปดกรวิญญาณเทพ drops กุญแจสรรสร้าง (powerless, S.mxKey=1) → awakens (2) at สรรสร้าง ขั้นเก้า + วิถีสวรรค์ 9 → the Silent Gate pool opens.
// realms 27-31 break only inside the realm (MAXR 31, GMAXR 26 keeps the old "top of the galaxy" meaning).
// new-grade gear/arts/skills drop from the realm's foes and bosses, and its smiths forge new-grade gear from origin dark crystals.
const MXKEY_N='กุญแจสรรสร้าง';
function mxKeyGive(why){if(!S||S.mxKey)return;S.mxKey=1;banner(MXKEY_N,'กุญแจหินไร้พลัง · จะตื่นเมื่อท่านถึงสรรสร้างขั้นเก้าและวิถีสวรรค์ครบ 9 ชั้น','#c8a8ff',4);
 log(`ได้รับ${MXKEY_N} (ไร้พลัง) ${why||''} · ปลุกได้เมื่อถึง${REALM[GMAXR].n}ขั้นเก้าและวิถีสวรรค์ 9 ชั้น · เมื่อกุญแจตื่น ให้ตามข่าวลือในโรงเตี๊ยมของดาวต้นกำเนิดเพื่อหาประตูแห่งความเงียบ`,'gold');dirty=1;save()}
const mxKeyReady=()=>S&&S.p.r>=GMAXR&&(S.p.r>GMAXR||S.p.s>=STG)&&(S.hw?S.hw.lv:0)>=9;
function mxKeyTick(){if(!S||S.mxKey!==1||!mxKeyReady())return;S.mxKey=2;banner(MXKEY_N+'ตื่นแล้ว','แสงม่วงไหลวนในกุญแจ · ประตูแห่งความเงียบบนดาวต้นกำเนิดรอท่านอยู่','#b080ff',5);
 log(`${MXKEY_N}ตื่นแล้ว · ไปยังดาวต้นกำเนิด (รอยแยกลับในแดนดาราจักร) หาประตูแห่งความเงียบ แล้วเดินลงสู่วังวนเพื่อเข้าแดนต้นกำเนิดเส้นทางสวรรค์`,'gold');dirty=1;save()}
// the eight-armed guardian drops the key (old saves that already beat it get it on load)
{const _bd=bossDown;bossDown=function(e){const was=SC&&SC.gsr&&e&&e.gsrB;const r=_bd.apply(this,arguments);if(was)setTimeout(()=>mxKeyGive(`จากซากของ${GSRB_N}`),1800);return r}}
let MXKT=0;{const _u=update;update=function(dt){_u(dt);try{MXKT-=dt;if(MXKT<=0){MXKT=2;if(S&&!S.mxKey&&S.gsr&&S.gsr.boss)mxKeyGive(`ที่${GSRB_N}ทิ้งไว้`);mxKeyTick()}}catch(e){}}}
// key status on the character tab (next to วิถีสวรรค์)
function mxKeyH(){if(!S||!S.mxKey)return'';const on=S.mxKey===2,hw=S.hw?S.hw.lv:0;
 return`<h3>${MXKEY_N} <small style="color:${on?'#c8a8ff':'var(--muted)'}">${on?'ตื่นแล้ว':'ไร้พลัง'}</small></h3><p class="note">${on?'ประตูแห่งความเงียบบนดาวต้นกำเนิดเปิดรับท่านแล้ว · ถามข่าวในโรงเตี๊ยมของดาวต้นกำเนิดเพื่อหาทาง':`ปลุกได้เมื่อ ${REALM[GMAXR].n}ขั้นเก้า (${S.p.r>GMAXR||S.p.r===GMAXR&&S.p.s>=STG?'✓':'✗'}) และวิถีสวรรค์ 9 ชั้น (${hw}/9)`}</p>`}
{const _h=hwPanel;hwPanel=function(){let h='';try{h=_h.apply(this,arguments)}catch(e){}try{return h+mxKeyH()}catch(e){return h}}}
// ── realms 27-31 break only inside แดนต้นกำเนิดเส้นทางสวรรค์
const MXRN='แดนต้นกำเนิดเส้นทางสวรรค์';
{const _b=brkReq;brkReq=function(){const p=S.p;if(p.r>=GMAXR){if(!(SC&&SC.w==='MX'))return`ขอบเขต${REALM[p.r+1].n}ต้องทะลวงใน${MXRN}เท่านั้น`;return null}return _b.apply(this,arguments)}}
{const _t=tryBreak;tryBreak=function(){if(!(S&&S.p.r>=GMAXR&&SC&&SC.w==='MX'))return _t.apply(this,arguments);const o=SC.orift;SC.orift=SC.orift||1;try{return _t.apply(this,arguments)}finally{SC.orift=o}}}
// ── new-grade gear: stats follow the new-grade strength (×1.5 per grade over สรรสร้าง), crit/break +2% per grade
{const _m=mkItem;mkItem=function(g,slot){const it=_m.apply(this,arguments);try{if(it&&it.g>10){const g0=it.g,f=mxGe(g0)/g0;for(const k of['pw','gd','hp','sp'])if(it[k])it[k]=+(it[k]*f).toFixed(3);for(const k of['cr','bk'])if(it[k])it[k]=+(it[k]*10/g0+.02*(g0-10)).toFixed(3);delete it.tr}}catch(e){}return it}}
// grade of the realm's land the fight is in: 11 jade … 15 centre
function mxLandG(e){let ti=-1;try{ti=mxIsle()}catch(err){}if(ti<0&&e&&e.mxtg)return clamp(e.mxtg,11,15);return clamp(11+(ti<0?0:ti),11,15)}
const MXAC=['cult','body','cmb'],MXAK={cult:'mxc',body:'mxb',cmb:'mxa'};
function mxDropItem(g,e){const it=mkItem(g);it.val=itVal(Math.min(10,g),e?e.r:S.p.r)*Math.pow(3,Math.max(0,g-10));S.inv.push(it);return`${it.n} [${GRD[g].n}]`}
function mxDropArt(g){const c=pick(MXAC),k=MXAK[c]+g;if(!ART[k])return null;const a=learnArt(mkArt(g,c,k));delete a.tr;return`${artName(a)} [ขั้น${MXGN[g-11]}]`}
function mxDropTech(g){const L=MXSK.filter(s=>s[4]<=g),s=L.length?pick(L):null;if(!s)return null;const k=s[0];if(S.p.techs.some(t=>t.t===k))return null;const t={id:uid(),t:k,el:pick(EL),g:TT[k].mxg,lv:1};S.p.techs.push(t);return`สกิล${TT[k].n} [ขั้น${MXGN[TT[k].mxg-11]}]`}
{const _k=killFoe;killFoe=function(e){const live=e&&!e.dead;const r=_k.apply(this,arguments);try{if(live&&e.mxtg&&SC&&(SC.w==='MX'||SC.mxar||SC.mxa)){const g=mxLandG(e),big=e.boss||e.lord||e.king||e.chief,got=[];
  const up=()=>clamp(g+(R()<.2?1:0),11,15);
  if(big){got.push(mxDropItem(up(),e));if(R()<.5)got.push(mxDropItem(g,e));if(R()<.45){const a=mxDropArt(up());if(a)got.push(a)}if(R()<.3){const t=mxDropTech(g);if(t)got.push(t)}}
  else{if(R()<.035)got.push(mxDropItem(g,e));if(R()<.006){const a=mxDropArt(g);if(a)got.push(a)}}
  if(got.length){const L=got.filter(Boolean);if(L.length){banner('ของขั้นใหม่',L.join(' · '),`rgb(${mxCol(g)})`,big?3:2,!big);log('ได้รับ '+L.join(' · '),'gold');dirty=1}}}}catch(err){console.error(err)}return r}}
// ── forging new-grade gear at the realm's smiths: needs the matching realm, origin dark crystals and spirit stones
const mxFgCost=g=>({osh:g-10,s:Math.round(matPrice(10)*6*Math.pow(3,g-10))});
function mxFgW(st){if(!st)return false;if(st.w==='MX')return true;try{return SZFW.includes(st.w)}catch(e){return false}}
function mxFgCap(st){if(!mxFgW(st))return 0;const pg=gOf(S.p.r);if(pg<11)return 0;return Math.min(pg,11+clamp(st.ci|0,0,4))}
let MXFG=11;
{const _fh=forgeH;forgeH=function(st){const h=_fh.apply(this,arguments);try{if(!mxFgW(st))return h;const cap=mxFgCap(st),D=dkS(),pg=gOf(S.p.r);
  if(!cap)return h+`<h3>หลอมศาสตราขั้นใหม่</h3><p class="note">ต้องทะลวงถึง${REALM[GMAXR+1].n}ก่อน จึงจะหลอมของขั้น${MXGN[0]}ได้ (ตอนนี้ ${rShort(S.p.r,S.p.s)})</p>`;
  MXFG=clamp(MXFG,11,cap);const g=MXFG,c=mxFgCost(g);
  let x=`<h3>หลอมศาสตราขั้นใหม่</h3><p class="note">เตาของ${st.name}หลอมได้ถึงขั้น${MXGN[cap-11]} · ใช้ผลึกทมิฬต้นกำเนิด (มี ${D.osh|0}) · ขั้นสูงขึ้นต้องไปเมืองในทวีปที่สูงกว่าและทะลวงขอบเขตให้ถึง</p><div style="display:flex;flex-wrap:wrap;gap:6px;margin:6px 0">`;
  for(let k=11;k<=cap;k++)x+=`<button class="sbtn ${k===g?'hot':''}" data-a="mxfgs:${k}" style="color:rgb(${mxCol(k)})">${MXGN[k-11]}</button>`;
  x+=`</div><div class="acts">`;for(const s of['wpn','arm','acc']){const ok=(D.osh|0)>=c.osh&&S.res.s>=c.s;x+=`<button class="act ${ok?'hot':'dis'}" data-a="mxfg:${s}"><span class="g">${SLOT[s].g}</span><span><b>หลอม${SLOT[s].n}ขั้น${MXGN[g-11]}</b><small>ผลึก ×${c.osh} ${costH({s:c.s})}</small></span></button>`}
  return h+x+'</div>'}catch(e){console.error(e);return h}}}
{const _ax=actX;actX=function(k,v,x){if(k==='mxfgs'){MXFG=+v;openBld('smith');return true}
 if(k==='mxfg'){const st=here(),cap=mxFgCap(st),g=MXFG,D=dkS(),c=mxFgCost(g);if(!cap||g>cap||!SLOT[v])return true;if((D.osh|0)<c.osh){toast('ผลึกทมิฬต้นกำเนิดไม่พอ · ได้จากแท่งหินบอสและแท่นผนึก','war');return true}if(!pay({s:c.s}))return true;D.osh-=c.osh;
  MXFW=1;let it;try{it=mkItem(g,v)}finally{MXFW=0}it.val=itVal(10,S.p.r)*Math.pow(3,g-10);S.inv.push(it);banner('หลอมสำเร็จ',`${it.n} [${GRD[g].n}]`,`rgb(${mxCol(g)})`,2.5);log(`หลอม${it.n} [${GRD[g].n}] สำเร็จ`,'gold');dirty=1;save();openBld('smith');return true}
 return _ax(k,v,x)}}
setTimeout(()=>{if(window.__G)Object.assign(window.__G,{mxKeyGive,mxKeyTick,mxDropItem,mxDropArt,mxFgCap,artAgg:()=>artAgg(),ARTd:ART,dsSync:()=>dsSync(),brkReq:()=>brkReq(),brkDbg:()=>({np:needPlat(),near:nearPlat(),lock:PL.lock,trib:!!TRIB,ch:brkChance(),hp:S.p.hp,mhp:PS.mhp})})},0);
// ── v146 (Kao): the growing scripture คัมภีร์ดาราทมิฬ must beat every ordinary art of the same grade (≥ ×1.5 on each stat, by measurement)
function dsX(){if(!S||!S.dst)return null;const M=dsM(),g=S.dst.g,hi=g>10;return{cult:M*(hi?1.55:1),atk:M*(hi?.4:.2),hp:M*(hi?.45:.25),def:M*(hi?.25:.15),cultx:.06*(g-DS_G0+1)+.65+.2*(g-8)}}
{const _ag=artAgg;artAgg=function(){const o=_ag.apply(this,arguments);try{if(dsOn()){const M=dsM(),g=S.dst.g,X=dsX();o.cult+=X.cult-M;o.atk+=X.atk-.2*M;o.hp+=X.hp-.25*M;o.def+=X.def-.15*M;o.cultx+=X.cultx-.06*(g-DS_G0+1)}}catch(e){}return o}}
{const _dc=dsCard;dsCard=function(eq){const h=_dc.apply(this,arguments);try{const X=dsX(),P=v=>nf(Math.round(v*100));return h.replace(/<small>บำเพ็ญ \+[^<]*พัฒนาด้วย/,`<small>บำเพ็ญ +${P(X.cult)}% · โจมตี +${P(X.atk)}% · โลหิต +${P(X.hp)}% · ป้องกัน +${P(X.def)}% · บำเพ็ญเพิ่มอีก +${P(X.cultx)}% · แรงกว่าเคล็ดวิชาทั่วไปขั้นเดียวกัน · พัฒนาด้วย`)}catch(e){return h}}}
// ── v147 (Kao): คัมภีร์ดาราทมิฬ speeds up วิถีสวรรค์ 9 ชั้น a lot: ×5 at บรรพกาล rising to ×20 at มหาจักรพรรดิ
const dsHwM=()=>S&&S.dst&&dsOn()&&S.dst.g>=10?20:1; // v149 (Kao): unlocks ×20 at สรรสร้าง, flat after that
{const _hg=hwGain;hwGain=function(src,n){return _hg.call(this,src,(n||0)*dsHwM())}}
{const _dc=dsCard;dsCard=function(eq){const h=_dc.apply(this,arguments);try{const t=S.dst.g>=10?`ฝึกวิถีสวรรค์เร็วขึ้น ×20${dsOn()?'':' (เมื่อสวม)'}`:'ถึงขั้นสรรสร้างจะปลดล็อกฝึกวิถีสวรรค์ ×20';return h.replace('แรงกว่าเคล็ดวิชาทั่วไปขั้นเดียวกัน',`${t} · แรงกว่าเคล็ดวิชาทั่วไปขั้นเดียวกัน`)}catch(e){return h}}}
// ── v148 (Kao): the other growing scriptures unlock ×10 วิถีสวรรค์ each once they reach their top grade (เหนือดาราจักร for เนตรโลหิต/กระบี่ทลายพิภพ,
// สรรสร้าง for ผู้สรรสร้าง, whose top is 10). Applies while worn; books worn together multiply.
const GSX=[['bm',()=>S.bm,11,'bmOn'],['ws',()=>S.ws,(typeof WS_MAX!=='undefined'?WS_MAX:11)],['crx',()=>S.crx,(typeof CX_MAX!=='undefined'?CX_MAX:10)],['bd',()=>S.bd,(typeof BD_MAX!=='undefined'?BD_MAX:11)]];
const gsxOn=k=>k==='bm'?bmOn():k==='ws'?wsOn():k==='bd'?bdOn():crxOn();
const gsxTop=(k,f,top)=>{const B=f();return!!(B&&B.g>=top)};
function gsxHwM(){if(!S)return 1;let m=1;for(const[k,f,top]of GSX)if(gsxOn(k)&&gsxTop(k,f,top))m*=10;return m}
{const _hg=hwGain;hwGain=function(src,n){return _hg.call(this,src,(n||0)*gsxHwM())}}
const gsxNote=(k,f,top)=>{const B=f();if(!B)return'';return gsxTop(k,f,top)?` · ฝึกวิถีสวรรค์เร็วขึ้น ×10${gsxOn(k)?'':' (เมื่อสวม)'}`:` · ถึงขั้นสูงสุดจะปลดล็อกฝึกวิถีสวรรค์ ×10`};
{const _c=bmCard;bmCard=function(){const h=_c.apply(this,arguments);try{return h.replace('</small>',gsxNote(...GSX[0])+'</small>')}catch(e){return h}}}
{const _c=wsCard;wsCard=function(){const h=_c.apply(this,arguments);try{return h.replace('</small>',gsxNote(...GSX[1])+'</small>')}catch(e){return h}}}
{const _c=crxCard;crxCard=function(){const h=_c.apply(this,arguments);try{return h.replace('</small>',gsxNote(...GSX[2])+'</small>')}catch(e){return h}}}
{const _c=bdCard;bdCard=function(){const h=_c.apply(this,arguments);try{return h.replace('</small>',gsxNote(...GSX[3])+'</small>')}catch(e){return h}}}
