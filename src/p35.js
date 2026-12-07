// ═════════════ v128: boss stars go live (p33 + p33b). Boss HP ×100. Each boss kill gives วิญญาณต้นกำเนิด and may drop เศษเสี้ยวผลึกมืด.
// At the smith's เตาหลอมทมิฬ: a shard turns a piece into ทมิฬ (+50% to all its stats); origin souls raise the odds of lifting a piece one grade.
// Foes above มหาวิถีเต๋า wear ทมิฬ gear (×1.5), and tribulations into realms past it hit 30% harder.
const DK_R=24,DKM=1.5;
const dkS=()=>S.dk||(S.dk={sh:0,so:0});
// ── boss: 100× the blood, same damage
{const _s=bxSpawn;bxSpawn=function(sc){_s.apply(this,arguments);for(const e of sc.foes)if(e.bxB&&!e.hp100){e.mhp*=100;e.hp=e.mhp;e.hp100=1}}}
// ── loot
{const _bd=bossDown;bossDown=function(e){const isBx=SC&&SC.bx&&e&&e.bxB;const r=_bd.apply(this,arguments);if(isBx){const D=dkS(),so=1+(SC.bx.r>=25?1:0);D.so+=so;let msg=`วิญญาณต้นกำเนิด ×${so}`;
  if(R()<.4){D.sh++;msg+=' · เศษเสี้ยวผลึกมืด ×1';setTimeout(()=>banner('เศษเสี้ยวผลึกมืด','ผลึกทมิฬร่วงจากร่างบอส · นำไปหลอมที่โรงตีเหล็ก','#b06aff',4),4200)}
  toast(`ได้รับ ${msg}`,'gold');log(`ได้รับ ${msg} (ใช้ที่เตาหลอมทมิฬในโรงตีเหล็ก)`,'gold');save()}return r}}
// ── item status ทมิฬ
const dkKeys=['pw','gd','hp','sp','bk','cr'];
function dkApply(it){if(it.dark)return;for(const k of dkKeys)if(it[k])it[k]=+(it[k]*DKM).toFixed(4);it.dark=1;if(it.val)it.val=Math.round(it.val*DKM)}
{const _is=itStat;itStat=function(it){const s=_is.apply(this,arguments);return it&&it.dark?'【ทมิฬ】 '+s:s}}
// ── grade up
function dkUpChance(it,so){const P=S.prof.forge,over=Math.max(0,P.lv-profReq(Math.min(10,it.g+1)));return clamp(.4-.03*it.g+.01*over+.2*so,.05,.98)}
const dkUpCost=it=>({s:Math.round(60*V(rGOf(Math.min(10,it.g+1))))});
const dkUpOre=it=>3+it.g;
function dkUp(it,so){const g=it.g;if(g>=10){toast('ถึงระดับสูงสุดแล้ว','war');return}const D=dkS();so=Math.min(so,D.so);const n=dkUpOre(it);if(!hasMat('o',g+1,n)){toast(`${matName('o',g+1)}ไม่พอ (ต้อง ${n})`,'war');return}
 if(!pay(dkUpCost(it)))return;S.mat.o[g+1]-=n;D.so-=so;const ch=dkUpChance(it,so);profGain('forge',g+1,true);
 if(R()<ch){const f=(g+1)/g;for(const k of dkKeys)if(it[k])it[k]=+(it[k]*f).toFixed(4);it.g=g+1;if(it.val)it.val=Math.round(it.val*3);sparks(PL.x,PL.y,GRD[it.g].c,50,1,4);shock(PL.x,PL.y,GRD[it.g].c,4,.6,0,8);
  banner('เลื่อนระดับสำเร็จ',`${it.n} → ระดับ${GRD[it.g].n}`,GRD[it.g].c,3);log(`เลื่อนระดับ ${it.n} เป็นระดับ${GRD[it.g].n}`,'gold')}
 else toast(`เลื่อนระดับล้มเหลว (โอกาส ${Math.round(ch*100)}%) วัตถุดิบสูญไป`,'war');PS=pst();dirty=1;save();dfDraw()}
// ── เตาหลอมทมิฬ modal
const DF={so:0};
function dfH(){const D=dkS(),eq=eqItems(),eqId=new Set(eq.map(i=>i.id)),rest=S.inv.filter(i=>!eqId.has(i.id)).sort((a,b)=>bagScore(b)-bagScore(a)).slice(0,30),L=[...eq,...rest];DF.so=Math.min(DF.so,D.so,3);
 let h=`<div class="card" style="padding:8px 10px;margin-bottom:8px"><b style="color:#b06aff">◆ เศษเสี้ยวผลึกมืด ×${D.sh}</b> · <b style="color:#ffd27a">✦ วิญญาณต้นกำเนิด ×${D.so}</b><p class="note" style="margin:4px 0 0">ผลึกมืด 1 ชิ้น = ติดสถานะทมิฬ (สเตตัสของชิ้นนั้น +50%) · วิญญาณต้นกำเนิดใส่ตอนเลื่อนระดับ ชิ้นละ +20% โอกาส (สูงสุด 3) · ได้จากการปราบบอสดาวบอส</p></div>
 <label>ใส่วิญญาณต้นกำเนิดตอนเลื่อนระดับ</label><div style="display:flex;gap:4px;margin-bottom:8px">${[0,1,2,3].map(n=>`<button class="sbtn ${DF.so===n?'hot':''} ${n>D.so?'dis':''}" data-a="dfso:${n}">${n} ดวง</button>`).join('')}</div>`;
 if(!L.length)return h+'<p class="sub">ยังไม่มีอุปกรณ์</p>';
 for(const it of L){const g=it.g,ch=g<10?Math.round(dkUpChance(it,DF.so)*100):0,n=g<10?dkUpOre(it):0,okUp=g<10&&hasMat('o',g+1,n)&&afford(dkUpCost(it));
  h+=`<div class="it pbi" style="--gc:${GRD[g].c}"><span class="g" style="color:${it.dark?'#b06aff':GRD[g].c}">${SLOT[it.s].g}</span><div><b style="color:${GRD[g].c}">${eqId.has(it.id)?'✓ ':''}${it.n} +${it.lv||0}</b> <small style="color:${GRD[g].c}">ระดับ${GRD[g].n}</small><small>${itStat(it)}</small>${g<10?`<small>เลื่อนเป็นระดับ${GRD[g+1].n}: ${matH('o',g+1,n)} ${costH(dkUpCost(it))} · โอกาส ${ch}%</small>`:''}</div>
  <div class="bs"><button class="sbtn ${!it.dark&&D.sh>0?'hot':'dis'}" data-a="dfdk:${it.id}">${it.dark?'ทมิฬแล้ว':'ติดทมิฬ'}</button>${g<10?`<button class="sbtn ${okUp?'hot':'dis'}" data-a="dfup:${it.id}">เลื่อนระดับ ${ch}%</button>`:''}</div></div>`}
 return h}
function openDF(){if(!dkOpen()){toast('เตาหลอมทมิฬจะเปิดหลังปราบบอสดาวบอสตัวแรก','war');return}modal(headH('黑','เตาหลอมทมิฬ','ติดสถานะทมิฬ · เลื่อนระดับอุปกรณ์','#4a1a6a')+`<div id="dfp">${dfH()}</div>`)}
const dfDraw=()=>{const el=$('#dfp');if(el)el.innerHTML=dfH()};
{const _ax=actX;actX=function(k,v,x){switch(k){
 case'df':openDF();return true;
 case'dfso':DF.so=Math.min(+v,dkS().so);dfDraw();return true;
 case'dfdk':{const it=S.inv.find(i=>i.id===+v),D=dkS();if(!it||it.dark)return true;if(D.sh<1){toast('ไม่มีเศษเสี้ยวผลึกมืด','war');return true}D.sh--;dkApply(it);PS=pst();sparks(PL.x,PL.y,'#b06aff',60,1,4);shock(PL.x,PL.y,'#b06aff',4,.6,0,8);banner('ทมิฬ',`${it.n} ติดสถานะทมิฬ · สเตตัส +50%`,'#b06aff',3);log(`หลอม ${it.n} ด้วยผลึกมืด ติดสถานะทมิฬ`,'gold');dirty=1;save();dfDraw();return true}
 case'dfup':{const it=S.inv.find(i=>i.id===+v);if(it)dkUp(it,DF.so);return true}}return _ax.apply(this,arguments)}}
const dkOpen=()=>Object.values(S.bsx||{}).some(x=>x&&x.kills>0);
{const _m=modal;modal=function(h,w){if(typeof h==='string'&&dkOpen()&&h.includes('<h3>หลอมเสริมของที่สวมใส่</h3>'))h=h.replace('<h3>หลอมเสริมของที่สวมใส่</h3>',`<button class="act hot" data-a="df" style="width:100%;margin:8px 0;border-color:#b06aff"><span class="g" style="color:#b06aff">黑</span><span><b>เตาหลอมทมิฬ</b><small>ผลึกมืด ${dkS().sh} · วิญญาณต้นกำเนิด ${dkS().so} · ติดทมิฬ / เลื่อนระดับอุปกรณ์</small></span></button><h3>หลอมเสริมของที่สวมใส่</h3>`);return _m(h,w)}}
// ── foes beyond มหาวิถีเต๋า wear ทมิฬ gear
{const _mk=mkFoe;mkFoe=function(L,w,x,y,o){const e=_mk(L,w,x,y,o);if(e&&!e.civ&&e.r>=DK_R&&!e.dark){e.dark=1;e.atk*=DKM;e.def*=DKM;e.hp*=DKM;e.mhp*=DKM;if(e.name&&!/ทมิฬ/.test(e.name))e.name+=' ·ทมิฬ'}return e}}
// ── tribulation into realms past มหาวิถีเต๋า: +30%
{const _t=tribPM;tribPM=function(){const v=_t.apply(this,arguments);return typeof TRIB!=='undefined'&&TRIB&&TRIB.r>=DK_R?v*1.3:v}}
setTimeout(()=>{if(window.__G)Object.assign(window.__G,{openDF,dkS,dkApply,dkUp})},0);
