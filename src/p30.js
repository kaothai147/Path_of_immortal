// ── v117 star materials: stars of tier เหนือแดน (5) and up yield rare ores/herbs, used as catalysts in forging and alchemy
const SMT={5:{o:'แร่ดาราเหนือแดน',h:'บุปผาดาวเหนือแดน',c:'#7df9ff',pot:2,q:3,sm:1.1},6:{o:'ผลึกโกลาหล',h:'รากโกลาหลมืด',c:'#ff4a8a',pot:3,q:4,sm:1.18},7:{o:'แก่นธาตุต้นกำเนิด',h:'ใบไม้ต้นกำเนิด',c:'#fff7a8',pot:4,q:5,sm:1.3}};
let FCAT=0,ACAT=0;
const smN=(k,t)=>SMT[t][k],smHas=(k,t)=>((S.smat||{})[k+t]||0)>0;
function smAdd(k,t,n){S.smat=S.smat||{};S.smat[k+t]=(S.smat[k+t]||0)+n;if(S.smat[k+t]<=0)delete S.smat[k+t];dirty=1}
function smTier(){const s=curStar();return s&&OT[s.t]&&s.t>=5?Math.min(7,s.t):0}
function smDrop(k,x,y,ch){const t=smTier();if(!t||R()>=ch)return;const n=1+(R()<.2?1:0);smAdd(k,t,n);floatTxt(x,y-1.1,`+${smN(k,t)} ×${n}`,SMT[t].c);sparks(x,y,SMT[t].c,14,1,3);if(!FQ)log(`พบ${smN(k,t)} ×${n} บน${OT[t].n}`,'gold')}
{const _g=gather;gather=function(it){const r=_g.apply(this,arguments);try{smDrop(it.k==='ore'?'o':'h',it.x,it.y,.18)}catch(e){}return r}}
{const _g=siteGather;siteGather=function(it){const lk=it&&it.locked,r=_g.apply(this,arguments);try{if(!lk&&it)smDrop(R()<.5?'o':'h',it.x,it.y,.3)}catch(e){}return r}}
{const _k=killFoe;killFoe=function(e){const r=_k.apply(this,arguments);try{if(e&&!e.peerId){const big=e.boss||e.lord||e.king||e.chief;smDrop(R()<.5?'o':'h',e.x,e.y,big?.6:.04)}}catch(_){}return r}}
// forging catalyst: guaranteed potential floor + stat boost
{const _df=doForge;doForge=function(s){const t=FCAT&&smHas('o',FCAT)?FCAT:0;const before=new Set(S.inv.map(i=>i.id));const r=_df.apply(this,arguments);if(!t)return r;const it=S.inv.find(i=>!before.has(i.id));if(!it)return r;
 const T=SMT[t];smAdd('o',t,-1);const p0=it.pot==null?-1:it.pot;if(p0<T.pot){it.pot=T.pot;it.val=Math.round((it.val||itVal(it.g,pr()))*POT[T.pot].m/(p0>=0?POT[p0].m:1))}for(const k of['pw','gd','hp','sp','bk','cr'])if(it[k])it[k]=+(it[k]*T.sm).toFixed(3);
 it.cat=t;if(!FQ){toast(`${T.o} หลอมรวม · ${POT[it.pot].n} · พลัง +${Math.round((T.sm-1)*100)}%`,'gold');log(`ใช้${T.o}หลอม${it.n} ได้${POT[it.pot].n}`,'gold')}return r}}
// alchemy catalyst: quality floor
{const _q=rollQ;rollQ=function(g){let q=_q.apply(this,arguments);const t=ACAT&&smHas('h',ACAT)?ACAT:0;if(t){const T=SMT[t];smAdd('h',t,-1);q=Math.max(q,T.q);if(t===7&&g>=9&&R()<.15)q=6}return q}}
function catSel(k,cur){const cnt=t=>(S.smat||{})[k+t]||0;return`<div class="tsel"><span class="sub" style="align-self:center">วัตถุดิบดาราเสริม:</span><button class="sbtn ${cur?'':'hot'}" data-a="${k==='o'?'fcat':'acat'}:0">ไม่ใช้</button>${[5,6,7].map(t=>`<button class="sbtn ${cur===t?'hot':''} ${cnt(t)?'':'dis'}" data-a="${k==='o'?'fcat':'acat'}:${t}" style="color:${SMT[t].c}">${smN(k,t)} ×${cnt(t)}</button>`).join('')}</div>`}
{const _fh=forgeH;forgeH=function(st){return _fh.apply(this,arguments)+`<h3>วัตถุดิบดารา</h3><p class="note">ใส่ 1 ชิ้นต่อการหลอม 1 ครั้ง · เหนือแดน: ศักยภาพอย่างน้อยสูง พลัง +10% · โกลาหล: อย่างน้อยสุดยอด +18% · ต้นกำเนิด: อย่างน้อยกึ่งศักดิ์สิทธิ์ +30% · ใช้ได้ทุกระดับ หลอมรวดก็ใช้</p>${catSel('o',FCAT)}`}}
{const _ah=alchH;alchH=function(st,lv){return _ah.apply(this,arguments).replace('<h3>ปรุงยาโอสถ</h3>',`<h3>ปรุงยาโอสถ</h3>${catSel('h',ACAT)}<p class="note">วัตถุดิบดาราเสริม 1 ชิ้นต่อยาที่ปรุงสำเร็จ 1 ครั้ง · เหนือแดน: คุณภาพอย่างน้อยสูง · โกลาหล: อย่างน้อยสูงสุด · ต้นกำเนิด: อย่างน้อยฟ้าดิน (สมุนไพรระดับ 9+ มีลุ้นเทพ)</p>`)}}
{const _ax=actX;actX=function(k,v,x){if(k==='fcat'){FCAT=+v;openBld('smith');return true}if(k==='acat'){ACAT=+v;openBld('alch');return true}return _ax.apply(this,arguments)}}
{const _ph=panelHTML;panelHTML=function(){let h=_ph.apply(this,arguments);if(tab==='inv'&&S&&S.smat&&Object.keys(S.smat).length){const L=Object.entries(S.smat).filter(([,n])=>n>0).map(([k,n])=>{const t=+k.slice(1),K=k[0];return`<span class="mat" style="color:${SMT[t].c}"><i>${K==='o'?'星':'華'}</i>${smN(K,t)} ×${n}</span>`});
 const i=h.indexOf('<h3>วัตถุดิบ</h3>');const add=`<h3>วัตถุดิบดารา</h3><div class="card mats">${L.join(' ')}</div><p class="note">ได้จากดาวเหนือแดนขึ้นไป · ใช้เสริมการหลอมและปรุงยา</p>`;h=i>=0?h.slice(0,i)+add+h.slice(i):h+add}return h}}
// ── v118 tribulation rebalance: each bolt hits for a share of the player's own max HP (so gear/arts/dao/roots can't outgrow heaven),
// the share rises with the target realm; defence invested beyond HP softens it a little, tribulation resistance/dr/guard still apply
function tribPct(r){return .06+.008*r}
function tribHit(T,n){const q=PS.def/Math.max(1,PS.mhp*.075),dfac=clamp(Math.pow(q,-.35),.55,1.25);
 let d=PS.mhp*tribPct(T.r)*(.6+.1*n)*(n===9?1.5:1)*dfac*(R()<.08?1.5:1);
 d*=(1-PS.A.tribres)*karmaTrib()*(1-PS.A.dr)*(T.eye?2:1);return d}
// ── v119 owned stars (first outer realm + every galaxy) send daily tribute by tier: stones, grade 8/9/10 materials, and star materials from เหนือแดน up
oDay=function(){const L=[],seen=new Set(),add=s=>{if(s&&s.own&&!seen.has(s.id)){seen.add(s.id);L.push(s)}};if(S.O)S.O.stars.forEach(add);if(S.GX)for(const g of S.GX.gals||[])(g.stars||[]).forEach(add);(S.cst||[]).forEach(add);
 if(!L.length)return;const MU=[.3,1,1,1,1.5,2,3,4];let st=0;const mats={},sm={};
 for(const s of L){const t=clamp(s.t|0,0,7),O=OT[t]||OT[5];st+=Math.round(25*V(rsOf(Math.max(130,O.top||130))[0])*MU[t]);const g=t<=4?8:t===5?9:10,k=ri(1,2)*(t+1),K=R()<.5?'o':'h';addMat(K,g,k);mats[K+g]=(mats[K+g]||0)+k;
  if(t>=5){const T=Math.min(7,t),n=1+(R()<.3?1:0),K2=R()<.5?'o':'h';smAdd(K2,T,n);sm[K2+T]=(sm[K2+T]||0)+n}}
 S.res.s+=st;const mt=Object.entries(mats).map(([k,n])=>`${matName(k[0],+k.slice(1))} ×${n}`),smt=Object.entries(sm).map(([k,n])=>`${smN(k[0],+k.slice(1))} ×${n}`);
 log(`ดาว ${L.length} ดวงที่ครอบครองส่งบรรณาการ: หินวิญญาณ ${nf(st)}${mt.length?' · '+mt.join(', '):''}${smt.length?' · '+smt.join(', '):''}`,'gold')};
// v120: leaving a cleared secret realm right away still collects what's left inside
{const _ss=setScene;setScene=function(){try{if(SC&&isSecret()&&(SC.cl||(SC.hadF&&!liveFoes())))autoLoot()}catch(e){}return _ss.apply(this,arguments)}}
