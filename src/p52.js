// ── v196 new-grade pills: herbs 11-15 brew every pill (origin-realm cities, alchemy proficiency 20),
// breakthrough pills for realms 27-31 need the matching new herb, and a new-grade-only pill ยาเทพต้นกำเนิด
PK.orig={n:'ยาเทพต้นกำเนิด',g:'源',c:'#c79bff',cd:2,h:4,o:1,c3:20,min:11,mk:l=>1+Math.floor(l/10)};PKK.push('orig');ABN.orig=PK.orig.n;
const pgV=(g,q)=>(.15+.05*(g-10))*QM[q];
{const _v=plVal;plVal=function(k,g,q){if(k==='orig')return pgV(g,q);return _v.apply(this,arguments)}}
{const _d=plDesc;plDesc=function(k,g,q){if(k==='orig')return`โจมตี ป้องกัน ความเร็ว +${Math.round(plVal(k,g,q)*100)}% 90 วิ`;return _d.apply(this,arguments)}}
{const _u=plUse;plUse=function(k,which){if(k!=='orig')return _u.apply(this,arguments);if(!S||!SC||S.p.hp<=0)return;plSync();const L=plList(k),K=PK[k];if(!L.length){toast(`ไม่มี${K.n}`,'war');return}
 if((PCD[k]||0)>0){toast(`${K.n} ยังใช้ไม่ได้ อีก ${PCD[k].toFixed(1)} วินาที`,'war');return}const x=(which&&L.find(o=>o.s===which))||L[L.length-1];
 const p=S.p;p.pb=p.pb||{};let up=0;for(const b of['atk','def','spd']){const c=p.pb[b];if(!c||c.u<S.t||c.v<=x.v){p.pb[b]={v:x.v,u:S.t+90};up=1}}if(!up){toast('ยาที่ออกฤทธิ์อยู่แรงกว่า','war');return}
 floatTxt(PL.x,PL.y-1.5,`${K.n} +${Math.round(x.v*100)}%`,K.c);pillar(PL.x,PL.y,K.c,.8,.5);plTake(x);PCD[k]=K.cd;plFx(K.c)}}
// harder to brew above grade 10
{const _pc=profChance;profChance=function(lv,g){const c=_pc.apply(this,arguments);return g>10?Math.max(.2,c-.05*(g-10)):c}}
// heaven/divine quality a bit likelier with new herbs
{const _q=rollQ;rollQ=function(g){let q=_q.apply(this,arguments);if(g>10&&q<6){if(R()<.004*(g-10))q=6;else if(R()<.02*(g-10))q=Math.max(q,5)}return q}}
{const _o=qOdds;qOdds=function(g){const o=_o.apply(this,arguments);if(g>10){o.t5+=.02*(g-10);o.t6+=.004*(g-10)}return o}}
// tier picker goes past 10 when the furnace allows it
{const _t=tierSel;tierSel=function(cur,cap,key){if(cap<=10)return _t.apply(this,arguments);let h='<div class="tsel">';for(let g=1;g<=Math.max(15,cap);g++)h+=`<button class="sbtn ${g===cur?'hot':''} ${g>cap?'dis':''}" data-a="${key}:${g}" style="color:${g===cur?'':GRD[g].c}">${g}</button>`;return h+'</div>'}}
// breakthrough pills for realms 27-31
const pbR=()=>Math.min(MAXR,S.p.r+1),pbG=()=>gOf(pbR()),pbCost=()=>({c:Math.round(15*V(pbR())),s:Math.round(40*V(pbR()))});
function pbWhy(st){const g=pbG();if(st.w!=='MX')return'ต้องปรุงในเมืองแดนต้นกำเนิด';if(S.prof.alch.lv<20)return'ต้องเป็นนักปรุงยาระดับ 20';if(pcCap(st)<g)return`เตาที่นี่รับ${matName('h',g)}ไม่ได้ (ต้องเมืองที่ขายสมุนไพรระดับ ${g})`;return''}
{const _ah=alchH;alchH=function(st,lv){let h=_ah.apply(this,arguments);try{if(pbR()>=27){const R1=pbR(),g=pbG(),why=pbWhy(st);
 const b=`<button class="act wide ${why?'dis':'hot'}" data-a="alc:brk"><span class="g">破</span><span><b>ปรุงยาทะลวง${REALM[R1].n}</b><small>${why||`${matH('h',g,5)} ${matH('o',g,1)} ${costH(pbCost())} · สำเร็จ ${Math.round(profChance(S.prof.alch.lv,g)*100)}% · โอกาสทะลวง +30%`}</small></span></button>`;
 h=h.replace(/<button class="act wide [^"]*" data-a="alc:brk">[\s\S]*?<\/button>/,b)}
 if(st.w==='MX')h=h.replace('<h3>ปรุงยาโอสถ</h3>',`<h3>ปรุงยาโอสถ</h3><p class="note" style="color:#c79bff">แดนต้นกำเนิด: ${S.prof.alch.lv>=20?`ปรุงด้วยสมุนไพรขั้นใหม่ได้ถึงระดับ ${pcCap(st)} (ยิ่งสูงยิ่งยาก มีลุ้นฟ้าดิน/เทพมากขึ้น) · ${PK.orig.n}ปรุงได้เฉพาะสมุนไพรระดับ 11 ขึ้นไป`:'ต้องเป็นนักปรุงยาระดับ 20 จึงจะใช้สมุนไพรขั้นใหม่ (ระดับ 11-15) ได้'}</p>`)}catch(e){console.error(e)}return h}}
{const _d=doAlch;doAlch=function(v){if(v!=='brk'||pbR()<27)return _d.apply(this,arguments);const st=here();if(!st)return;const why=pbWhy(st),g=pbG(),R1=pbR();if(why){toast(why,'war');return}
 if(!hasMat('h',g,5)){toast(`${matName('h',g)}ไม่พอ`,'war');return}if(!hasMat('o',g,1)){toast(`${matName('o',g)}ไม่พอ`,'war');return}if(!pay(pbCost()))return;S.mat.h[g]-=5;S.mat.o[g]-=1;
 const ok=R()<profChance(S.prof.alch.lv,g);profGain('alch',Math.min(10,g),ok);if(!ok){toast('ปรุงยาล้มเหลว ตัวยาไหม้เป็นเถ้า','war');openBld('alch');return}
 S.pill.brk[R1]=(S.pill.brk[R1]||0)+1;sparks(PL.x,PL.y,'#c79bff',30,1,3);banner('ยาทะลวง',REALM[R1].n,'#c79bff',2,1);log(`ปรุงยาทะลวง${REALM[R1].n}สำเร็จ`,'gold');openBld('alch');save()}}
setTimeout(()=>{if(window.__G)Object.assign(window.__G,{pcCap,plUse,brewPill,doAlch,alchH,plVal})},0);
// ── v197 void universe (UVK 0, skills sealed): sword hits ×6 and every hit takes at least 1/80 of the invader life (1/5 for minions); void foes also have 30% life (p50)
let UVVC=0;{const _t=udCompTick;udCompTick=function(){UVVC=1;try{return _t.apply(this,arguments)}finally{UVVC=0}}}
{const _hf=hurtFoe;hurtFoe=function(e,m,el,np){if(!(SC&&SC.uv&&SC.uvK===0&&!UVVC&&e&&(e.uvB||e.uvM)))return _hf.apply(this,arguments);const h0=e.hp;const r=_hf.call(this,e,(m||1)*6,el,np);
 try{if(!e.dead&&e.hp>0){const need=e.mhp*(e.uvB?1/80:1/5),done=h0-e.hp;if(done<need){e.hp=Math.max(0,h0-need);if(e.hp<=0&&typeof killFoe==='function')killFoe(e)}}}catch(x){}return r}}
