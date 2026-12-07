// ═════════════ v134: เตาหลอมทมิฬ · หลอมสมบูรณ์ — spend วิญญาณต้นกำเนิด (1-3) for a chance to raise a piece's base stats to the highest possible roll
const PFK={wpn:{pw:.16,cr:.012},arm:{gd:.16,hp:.14},acc:{sp:.12,bk:.012,pw:.04}};
function pfMax(it){const c=PFK[it.s]||{},o={},m=1.15*1.45*(it.cat&&typeof SMT!=='undefined'&&SMT[it.cat]?SMT[it.cat].sm:1)*(it.dark?DKM:1);for(const k in c)o[k]=+(c[k]*it.g*m).toFixed(4);return o}
const pfDone=it=>{const M=pfMax(it);return Object.keys(M).every(k=>(it[k]||0)>=M[k]*.999)};
const pfPct=it=>{const M=pfMax(it),ks=Object.keys(M);return ks.length?Math.round(100*ks.reduce((a,k)=>a+Math.min(1,(it[k]||0)/M[k]),0)/ks.length):100};
const pfChance=so=>Math.min(.8,.2+.2*so);
const pfCost=it=>({s:Math.round(40*V(rGOf(it.g)))});
function pfDo(it){if(it.isw){toast('อาวุธนี้หลอมไม่ได้','war');return}if(pfDone(it)){toast('ค่าพื้นฐานสูงสุดแล้ว','war');return}const D=dkS(),so=Math.min(Math.max(1,DF.so),D.so,3);
 if(so<1){toast('ต้องมีวิญญาณต้นกำเนิดอย่างน้อย 1 ดวง','war');return}if(!pay(pfCost(it)))return;D.so-=so;const ch=pfChance(so);
 if(R()<ch){const M=pfMax(it);for(const k in M)it[k]=Math.max(it[k]||0,M[k]);it.pf=1;sparks(PL.x,PL.y,'#ffd27a',60,1,4);shock(PL.x,PL.y,'#ffd27a',4,.6,0,8);
  banner('หลอมสมบูรณ์',`${it.n} · ค่าพื้นฐานถึงขีดสูงสุด`,'#ffd27a',3);log(`หลอมสมบูรณ์ ${it.n} ค่าพื้นฐานสูงสุด · ${itStat(it)}`,'gold')}
 else toast(`หลอมสมบูรณ์ล้มเหลว (โอกาส ${Math.round(ch*100)}%) วิญญาณต้นกำเนิด ${so} ดวงสลายไป`,'war');PS=pst();dirty=1;save();dfDraw()}
{const _is=itStat;itStat=function(it){const s=_is.apply(this,arguments);return it&&it.pf&&typeof s==='string'?'【สมบูรณ์】 '+s:s}}
{const _h=dfH;dfH=function(){let h=_h.apply(this,arguments);const D=dkS(),so=Math.min(Math.max(1,DF.so),D.so,3),ch=Math.round(pfChance(Math.max(1,so))*100);
 h=h.replace('<p class="note" style="margin:4px 0 0">','<p class="note" style="margin:4px 0 0">หลอมสมบูรณ์ = ดันค่าพื้นฐานของชิ้นนั้นให้เท่าค่าสุ่มสูงสุด ใช้วิญญาณต้นกำเนิดตามที่เลือก (อย่างน้อย 1) โอกาส 40/60/80% ล้มเหลววิญญาณสลาย · ');
 h=h.replace('ใส่วิญญาณต้นกำเนิดตอนเลื่อนระดับ<','ใส่วิญญาณต้นกำเนิด (เลื่อนระดับ / หลอมสมบูรณ์)<');
 return h.replace(/(data-a="dfdk:(\d+)">[^<]*<\/button>)/g,(m0,all,id)=>{const it=S.inv.find(i=>i.id===+id);if(!it||it.isw)return m0;const done=pfDone(it),ok=!done&&D.so>=1&&afford(pfCost(it));
  return `${all}<button class="sbtn ${ok?'hot':'dis'}" data-a="dfpf:${id}"${ok?' style="border-color:#ffd27a"':''}>${done?'สมบูรณ์แล้ว':`หลอมสมบูรณ์ ${ch}% · ฐาน ${pfPct(it)}%`}</button>`})}}
{const _ax=actX;actX=function(k,v,x){if(k==='dfpf'){const it=S.inv.find(i=>i.id===+v);if(it)pfDo(it);return true}return _ax.apply(this,arguments)}}
setTimeout(()=>{if(window.__G)Object.assign(window.__G,{pfMax,pfDo,pfDone,pfPct})},0);
