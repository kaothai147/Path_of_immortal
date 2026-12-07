// ═════════════ v96: เก็บของอัตโนมัติ — once a secret realm (cave, rift, site, sea palace…) is cleared, every chest, ore and herb left in it is collected for you
const ALOOT={t:0};
const isSecret=()=>SC&&(SC.kind==='dun'||SC.kind==='nqc'||SC.orift||SC.site||SC.wsp);
function liveFoes(){return SC.foes.some(e=>!e.dead&&!e.civ&&!e.rof&&!e.peerId&&e.hp>0)}
{const _b=bossDown;bossDown=function(e){if(SC)SC.cl=1;return _b(e)}}
{const _s=siteClear;siteClear=function(e){if(SC)SC.cl=1;return _s(e)}}
{const _o=oriftClear;oriftClear=function(e){if(SC)SC.cl=1;return _o(e)}}
function autoLoot(){const L=SC.items.filter(it=>!it.locked&&(it.k==='chest'||it.k==='ore'||it.k==='herb'));if(!L.length)return;let c=0,o=0,h=0;
 for(const it of L){if(!SC.items.includes(it))continue;try{if(it.k==='chest'){openChest(it);c++}else{if(it.site&&typeof siteGather==='function')siteGather(it);else gather(it);it.k==='ore'?o++:h++}}catch(e){console.error(e)}}
 const parts=[c&&`หีบ ${c}`,o&&`แร่ ${o}`,h&&`สมุนไพร ${h}`].filter(Boolean);if(parts.length){toast(`เก็บของอัตโนมัติ · ${parts.join(' · ')}`,'gold');log(`เคลียร์แดนลับแล้ว เก็บของอัตโนมัติ: ${parts.join(' · ')}`,'gold');dirty=1;save()}}
{const _u=update;update=function(dt){_u(dt);try{if(!isSecret()){ALOOT.t=0;return}if(SC.foes.some(e=>!e.civ))SC.hadF=1;
 const done=SC.cl||(SC.hadF&&!liveFoes());if(!done||liveFoes()){ALOOT.t=0;return}ALOOT.t+=dt;if(ALOOT.t>1.2){ALOOT.t=-2;autoLoot()}}catch(e){console.error(e)}}}
setTimeout(()=>{if(window.__G)Object.assign(window.__G,{autoLoot,arrMul:k=>arrMul(k)})},0);
// v97: anyone standing in the normal worlds is out of the qi-less world, however they got there (old bug: S.nq.out stayed unset, keeping the creator scripture and the immortal sword sealed)
{const _u=update;update=function(dt){_u(dt);try{if(S&&S.nq&&!S.nq.out&&SC&&!SC.nq&&SC.kind!=='nqw'&&SC.kind!=='nqc'){S.nq.out=1;dirty=1;log('ผนึกของคัมภีร์และกระบี่ที่ได้จากโลกไร้ปราณคลายออกแล้ว ฟื้นฟูได้ตามปกติ','gold');save()}}catch(e){}}}
// v98: ขายรวม — sell every unequipped item of the grades you tick, in one go
const bulkOK=it=>!Object.values(S.p.eq).includes(it.id)&&!it.isw&&!it.lockSell;
const bulkPrice=it=>Math.round((it.val||itVal(it.g,pr()))*.35);
function bulkH(){const sel=S.bulkG||(S.bulkG=[]),by={};for(const it of S.inv)if(bulkOK(it)){const b=by[it.g]||(by[it.g]={n:0,v:0});b.n++;b.v+=bulkPrice(it)}
 const gs=Object.keys(by).map(Number).sort((a,b)=>a-b);if(!gs.length)return'<p class="sub">ไม่มีของที่ขายได้ (ของที่สวมอยู่จะไม่ถูกขาย)</p>';
 let n=0,v=0;for(const g of gs)if(sel.includes(g)){n+=by[g].n;v+=by[g].v}
 return`<p class="note">แตะเลือกระดับที่จะขาย · ของที่สวมอยู่และกระบี่ผนึกจะไม่ถูกขาย</p><div class="acts">${gs.map(g=>`<button class="act ${sel.includes(g)?'hot':''}" data-a="bulkg:${g}" style="--gc:${GRD[g].c}"><span class="g" style="color:${GRD[g].c}">${sel.includes(g)?'✓':'·'}</span><span><b style="color:${GRD[g].c}">${GRD[g].n}</b><small>${by[g].n} ชิ้น · ${nf(by[g].v)} หินวิญญาณ</small></span></button>`).join('')}</div>
 <div class="grid2" style="margin-top:10px"><button class="sbtn" data-a="bulkall" style="padding:8px">${gs.every(g=>sel.includes(g))?'ไม่เลือกทั้งหมด':'เลือกทั้งหมด'}</button><button class="sbtn" data-a="bulklow" style="padding:8px">ต่ำกว่าของที่สวม</button></div>
 <button class="go ${n?'':'dis'}" data-a="bulkgo">${n?`ขาย ${n} ชิ้น · ได้ ${nf(v)} หินวิญญาณ`:'ยังไม่ได้เลือกระดับ'}</button>`}
function openBulk(){modal(headH('售','ขายรวม','เลือกระดับของวิเศษที่จะขายทีเดียว','#7a5a2a')+`<div id="bulkp">${bulkH()}</div>`)}
const bulkDraw=()=>{const el=$('#bulkp');if(el)el.innerHTML=bulkH()};
{const _ax=actX;actX=function(k,v,x){switch(k){
 case'bulk':openBulk();return true;
 case'bulkg':{const g=+v,sel=S.bulkG||(S.bulkG=[]);const i=sel.indexOf(g);if(i>=0)sel.splice(i,1);else sel.push(g);bulkDraw();return true}
 case'bulkall':{const gs=[...new Set(S.inv.filter(bulkOK).map(it=>it.g))];S.bulkG=gs.every(g=>(S.bulkG||[]).includes(g))?[]:gs;bulkDraw();return true}
 case'bulklow':{const eg=Object.values(S.p.eq).map(id=>S.inv.find(i=>i.id===id)).filter(Boolean).map(i=>i.g),lo=eg.length?Math.min(...eg):1;S.bulkG=[...new Set(S.inv.filter(it=>bulkOK(it)&&it.g<lo).map(it=>it.g))];bulkDraw();if(!S.bulkG.length)toast('ไม่มีของที่ต่ำกว่าของที่สวม','');return true}
 case'bulkgo':{const sel=S.bulkG||[],L=S.inv.filter(it=>bulkOK(it)&&sel.includes(it.g));if(!L.length)return true;let v=0;for(const it of L)v+=bulkPrice(it);const ids=new Set(L.map(i=>i.id));S.inv=S.inv.filter(i=>!ids.has(i.id));S.res.s+=v;
  toast(`ขาย ${L.length} ชิ้น ได้ ${nf(v)} หินวิญญาณ`,'gold');log(`ขายรวมของวิเศษ ${L.length} ชิ้น ได้ ${nf(v)} หินวิญญาณ`,'gold');dirty=1;save();bulkDraw();return true}}return _ax.apply(this,arguments)}}
// v99: ซื้อตามจำนวน — any shop line with a "จำนวน…" button opens a quantity picker (type a number, quick +/-, max you can afford)
const QTY={base:'',unit:1,name:'',n:1};
function qtyInfo(base){const[k,a,b]=base.split(':');if(k==='buy'){const u=Math.round({heal:6,qi:45,warp:20}[a]*V(pr()));return{u,nm:{heal:'ยาฟื้นโลหิต',qi:'ยารวมปราณ',warp:'ยันต์วาร์ปกลับเมือง'}[a]}}if(k==='mb')return{u:matPrice(+b),nm:matName(a,+b)};return null}
const qtyMax=()=>Math.max(0,Math.min(99999,Math.floor(S.res.s/Math.max(1,QTY.unit))));
function qtyDraw(){const el=$('#qtyt');if(!el)return;const n=QTY.n,c=n*QTY.unit;el.innerHTML=`รวม <b>${nf(c)}</b> หินวิญญาณ · มีอยู่ ${nf(S.res.s)}`;const b=$('#qtygo');if(b){b.textContent=n>0?`ซื้อ ${nf(n)} ชิ้น`:'ใส่จำนวนก่อน';b.classList.toggle('dis',!(n>0&&c<=S.res.s))}const i=$('#qtyi');if(i&&+i.value!==n)i.value=n}
function openQty(base){const I=qtyInfo(base);if(!I)return;QTY.base=base;QTY.unit=I.u;QTY.name=I.nm;QTY.n=Math.min(10,Math.max(1,qtyMax()))||1;
 modal(headH('購',`ซื้อ${escH(I.nm)}`,`ชิ้นละ ${nf(I.u)} หินวิญญาณ · ซื้อได้สูงสุด ${nf(qtyMax())} ชิ้น`,'#2a6a5a')+`<label>จำนวน</label><div style="display:flex;gap:6px;align-items:center"><button class="sbtn" data-a="qtyd:-10">−10</button><button class="sbtn" data-a="qtyd:-1">−1</button><input id="qtyi" type="number" min="1" max="99999" inputmode="numeric" value="${QTY.n}" style="flex:1;text-align:center;font-size:18px"><button class="sbtn" data-a="qtyd:1">+1</button><button class="sbtn" data-a="qtyd:10">+10</button></div>
 <div class="grid2" style="margin-top:8px;grid-template-columns:repeat(4,1fr)"><button class="sbtn" data-a="qtys:10">10</button><button class="sbtn" data-a="qtys:50">50</button><button class="sbtn" data-a="qtys:100">100</button><button class="sbtn" data-a="qtys:max">สูงสุด</button></div>
 <p class="note" id="qtyt" style="margin-top:10px"></p><button class="go" id="qtygo" data-a="qtygo">ซื้อ</button>`);qtyDraw();const i=$('#qtyi');if(i){i.addEventListener('input',()=>{QTY.n=clamp(Math.floor(+i.value||0),0,99999);qtyDraw()});i.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Enter')act('qtygo')});i.focus();i.select()}}
{const _ax=actX;actX=function(k,v,x){switch(k){
 case'qty':{openQty([v,x].concat(arguments[3]!=null?[arguments[3]]:[]).join(':'));return true}
 case'qtyd':QTY.n=clamp(QTY.n+(+v||0),1,99999);qtyDraw();return true;
 case'qtys':QTY.n=v==='max'?Math.max(1,qtyMax()):+v;qtyDraw();return true;
 case'qtygo':{const n=QTY.n;if(!(n>0))return true;if(n*QTY.unit>S.res.s){toast('หินวิญญาณไม่พอ','war');return true}closeModal();act(QTY.base+':'+n);return true}}return _ax.apply(this,arguments)}}
// v100: ขายค่ายกล — sell an array pattern back for 40% of its price (tap twice to confirm)
let ARRSELL=null;
{const _ax=actX;actX=function(k,v,x){if(k==='arrsell'){const a=(S.arr||[]).find(a=>String(a.id)===String(v));if(!a)return true;const g=Math.round(arrPrice(a.i)*.4);
 if(ARRSELL!==a.id){ARRSELL=a.id;setTimeout(()=>{if(ARRSELL===a.id)ARRSELL=null},3000);toast(`กดขายอีกครั้งเพื่อยืนยัน · ${ARRK[a.k].n} ${ARRG[a.i].n} ได้ ${nf(g)} หินวิญญาณ`,'war');return true}
 ARRSELL=null;S.arr=S.arr.filter(x=>x!==a);S.res.s+=g;toast(`ขาย${ARRK[a.k].n} ${ARRG[a.i].n} ได้ ${nf(g)} หินวิญญาณ`,'gold');log(`ขายแบบ${ARRK[a.k].n} ${ARRG[a.i].n} ได้ ${nf(g)} หินวิญญาณ`,'gold');dirty=1;save();return true}return _ax.apply(this,arguments)}}
// v102: forging from บรรพกาล (grade 8) up rolls a potential like outer-realm treasure; better smiths and masterworks roll higher
{const _df=doForge;doForge=function(s){const before=new Set(S.inv.map(i=>i.id));_df(s);const it=S.inv.find(i=>!before.has(i.id));if(!it||it.g<8||it.pot!=null)return;
 const P=S.prof.forge,over=Math.max(0,P.lv-profReq(it.g)),up=.3+.03*over;let p=/^สุดยอด/.test(it.n)?1:0;while(p<5&&R()<up)p++;it.pot=p;it.val=Math.round((it.val||itVal(it.g,pr()))*POT[p].m);
 toast(`ศาสตราที่หลอมได้ ${POT[p].n}`,'gold');log(`${it.n} [${gN(it)}] ได้${POT[p].n}`,'gold');dirty=1;save()}}
// v103: หลอมรวด — forge many pieces in one go (no per-piece effects/saves), keep the ones that pass your filter and sell the rest on the spot
let FQ=0;
{const f=toast;toast=function(...a){if(!FQ)return f(...a)}}{const f=log;log=function(...a){if(!FQ)return f(...a)}}
{const f=sparks;sparks=function(...a){if(!FQ)return f(...a)}}{const f=shock;shock=function(...a){if(!FQ)return f(...a)}}
{const f=openBld;openBld=function(...a){if(!FQ)return f(...a)}}{const f=save;save=function(...a){if(!FQ)return f(...a)}}
const FB={s:'wpn',ss:['wpn'],n:10,pot:2,mw:0};
function fbCap(){const st=here(),P=S.prof.forge,cityCap=st&&st.own?10:clamp(cityTier(st)+1,1,10);return Math.min(cityCap,profCap(P.lv))}
function fbMax(){const g=FSEL,per=FB.ss.reduce((a,s)=>a+FCOST[s],0)||1;return Math.max(0,Math.min(Math.floor((S.mat.o[g]||0)/per),Math.floor(S.res.s/(matPrice(g)*2*FB.ss.length||1)),500))}
function fbH(){const g=FSEL,hasPot=g>=8,mx=fbMax();FB.n=clamp(FB.n,1,Math.max(1,mx));
 return`<h3>หลอมรวด · คัดแล้วขายทันที</h3><p class="note">หลอมหลายชิ้นในครั้งเดียวด้วยวัตถุดิบระดับ <b style="color:${GRD[g].c}">${GRD[g].n}</b> · ชิ้นที่ไม่ผ่านเกณฑ์จะถูกขายทันที (ราคาเท่าขายในถุง) · เลือก "ขายทุกชิ้น" เพื่อฝึกฝีมือหลอมแล้วขายหมด</p>
 <div class="tsel">${['wpn','arm','acc'].map(s=>`<button class="sbtn ${FB.ss.includes(s)?'hot':''}" data-a="fbs:${s}">${FB.ss.includes(s)?'✓ ':''}${SLOT[s].n}</button>`).join('')}<span class="sub" style="align-self:center">เลือกได้หลายชนิด · จำนวนคือต่อชนิด</span></div>
 <div style="display:flex;gap:6px;align-items:center;margin:6px 0"><span>จำนวน</span>${[10,50,100].map(n=>`<button class="sbtn ${FB.n===n?'hot':''}" data-a="fbn:${n}">${n}</button>`).join('')}<button class="sbtn ${FB.n===Math.min(mx,200)?'hot':''}" data-a="fbn:${Math.min(mx,200)}">สูงสุด ${Math.min(mx,200)}</button></div>
 ${hasPot?`<p style="margin:6px 0 2px">เก็บเฉพาะศักยภาพตั้งแต่</p><div class="tsel">${POT.map((P,i)=>`<button class="sbtn ${FB.pot===i?'hot':''}" data-a="fbp:${i}" style="color:${FB.pot===i&&!FB.all?'':P.c}">${P.n.replace('ศักยภาพ','')}</button>`).join('').replace(/sbtn hot/g,FB.all?'sbtn':'sbtn hot')}<button class="sbtn ${FB.all?'hot':''}" data-a="fball" style="color:${FB.all?'':'#ff8a78'}">${FB.all?'✓ ':''}ขายทุกชิ้น</button></div><div class="tsel" style="margin-top:4px"><button class="sbtn ${FB.mwk&&!FB.all?'hot':''}" data-a="fbmk">${FB.mwk&&!FB.all?'✓ ':''}เก็บเฉพาะชิ้นสุดยอดฝีมือ (ตามศักยภาพที่เลือก)</button></div>`:`<div class="tsel"><button class="sbtn ${FB.mw&&!FB.all?'hot':''}" data-a="fbm">${FB.mw&&!FB.all?'✓ ':''}เก็บเฉพาะชิ้นสุดยอดฝีมือ</button><button class="sbtn ${!FB.mw&&!FB.all?'hot':''}" data-a="fbm0">${!FB.mw&&!FB.all?'✓ ':''}เก็บทุกชิ้น</button><button class="sbtn ${FB.all?'hot':''}" data-a="fball" style="color:${FB.all?'':'#ff8a78'}">${FB.all?'✓ ':''}ขายทุกชิ้น</button></div>`}
 <button class="act wide ${mx>0?'hot':'dis'}" data-a="fbgo"><span class="g">爐</span><span><b>หลอม${FB.ss.map(s=>SLOT[s].n).join(' + ')} ×${Math.min(FB.n,mx)} ต่อชนิด</b><small>${matH('o',g,FB.ss.reduce((a,s)=>a+FCOST[s],0)*Math.min(FB.n,mx))} ${costH({s:matPrice(g)*2*FB.ss.length*Math.min(FB.n,mx)})}</small></span></button>`}
{const _fh=forgeH;forgeH=function(st){return _fh(st)+fbH()}}
function fbRun(){const g=FSEL;if(g>fbCap()){toast('ฝีมือหรือเตาหลอมไม่ถึงระดับนี้','war');return}const n=Math.min(FB.n,fbMax(),200);if(n<1){toast('วัตถุดิบหรือหินวิญญาณไม่พอ','war');return}
 if(FB.busy)return;FB.busy=1;modal(headH('爐','กำลังหลอมรวด…','','#8a5a2a')+'<p id="fbprog">0%</p>');
 const s0=S.res.s,keepF=it=>FB.all?false:FB.mwk&&it.g>=8&&!/^สุดยอด/.test(it.n)?false:it.g>=8&&it.pot!=null?it.pot>=FB.pot:FB.mw?/^สุดยอด/.test(it.n):true,made=[],keep=[],sell=[];let fail=0,v=0,i=0;
 const step=()=>{const t0=performance.now();FQ=1;try{while(i<n&&performance.now()-t0<12){for(const sl of FB.ss){const c=S.inv.length,o=S.mat.o[g];doForge(sl);if(S.inv.length>c){const it=S.inv[S.inv.length-1];made.push(it);if(keepF(it))keep.push(it);else{S.inv.pop();sell.push(it);v+=Math.round((it.val||itVal(it.g,pr()))*.35)}}else if(S.mat.o[g]!==o)fail++}i++}}finally{FQ=0}
  const el=$('#fbprog');if(el)el.textContent=`${Math.round(i/n*100)}% · หลอมแล้ว ${i}/${n} รอบ`;if(i<n&&S.mat.o[g]>0)return requestAnimationFrame(step);FB.busy=0;S.res.s+=v;const tr=bagTrim();done(tr)};
 const done=(tr)=>{
 const pc=[0,0,0,0,0,0];for(const it of made)if(it.pot!=null)pc[it.pot]++;
 sparks(PL.x,PL.y,'#ffb04a',30,1,4);log(`หลอมรวด ${n} ครั้ง · สำเร็จ ${made.length} ล้มเหลว ${fail} · เก็บ ${keep.length} ขาย ${sell.length} ได้ ${nf(v)} หินวิญญาณ`,'gold');save();dirty=1;
 modal(headH('爐','ผลการหลอมรวด',`${FB.ss.map(s=>SLOT[s].n).join(' + ')} · วัตถุดิบ${GRD[g].n} ×${n} ต่อชนิด`,'#8a5a2a')+`<p>สำเร็จ <b>${made.length}</b> · ล้มเหลว <b>${fail}</b> · ใช้หินวิญญาณสุทธิ ${nf(Math.max(0,s0-S.res.s))}</p>${g>=8?`<p class="note">${POT.map((P,i)=>`<span style="color:${P.c}">${P.n} ${pc[i]}</span>`).join(' · ')}</p>`:''}
 <p>เก็บไว้ <b>${keep.length}</b> ชิ้น · ขายไป <b>${sell.length}</b> ชิ้น ได้ <b>${nf(v)}</b> หินวิญญาณ</p>${tr?`<p class="note" style="color:#ff8a78">ถุงเต็ม ${BAGCAP} ชิ้น · ขายของที่อ่อนที่สุดเพิ่มอีก ${tr} ชิ้น · ตั้งเกณฑ์ศักยภาพให้สูงขึ้นเพื่อเก็บเฉพาะของดี</p>`:''}<div class="shop">${keep.slice(0,30).map(it=>`<div class="it" style="--gc:${GRD[it.g].c}"><span class="g">${SLOT[it.s].g}</span><div><b style="color:${GRD[it.g].c}">${it.n}</b><small>${itStat(it)}</small></div></div>`).join('')}</div><button class="go" data-a="fbback">กลับเตาหลอม</button>`)};requestAnimationFrame(step)}
{const _ax=actX;actX=function(k,v,x){switch(k){case'fbs':{const i=FB.ss.indexOf(v);if(i>=0){if(FB.ss.length>1)FB.ss.splice(i,1)}else FB.ss.push(v);openBld('smith');return true}case'fbn':FB.n=Math.max(1,+v||1);openBld('smith');return true;case'fbmk':FB.mwk=!FB.mwk;FB.all=0;openBld('smith');return true;case'fball':FB.all=1;openBld('smith');return true;case'fbp':FB.pot=+v;FB.all=0;openBld('smith');return true;
 case'fbm':FB.mw=1;FB.all=0;openBld('smith');return true;case'fbm0':FB.mw=0;FB.all=0;openBld('smith');return true;case'fbgo':fbRun();return true;case'fbback':openBld('smith');return true}return _ax.apply(this,arguments)}}
// v104: หลอมจนสุด — refine one equipped piece as many levels as you can afford in one tap, and all equipped pieces at once
function refMax(it){let n=0;while(it&&(it.lv||0)<10&&afford(refCost(it))){pay(refCost(it));it.lv=(it.lv||0)+1;n++}return n}
{const _ax=actX;actX=function(k,v,x){if(k==='refmax'||k==='refall'){const L=k==='refall'?eqItems():[S.inv.find(i=>i.id===+v)].filter(Boolean);let t=0,out=[];for(const it of L){const n=refMax(it);t+=n;if(n)out.push(`${it.n} +${it.lv}`)}
 if(t){toast(`หลอมเสริม ${t} ครั้ง · ${out.join(' · ')}`,'gold');log(`หลอมเสริมรวด: ${out.join(' · ')}`,'gold');save()}else toast('หินวิญญาณไม่พอ หรือหลอมเต็มแล้ว','war');dirty=1;openBld('smith');return true}return _ax.apply(this,arguments)}}
{const _fh=forgeH;forgeH=function(st){return`<div class="acts"><button class="act wide hot" data-a="refall"><span class="g">鍛</span><span><b>หลอมเสริมของที่สวมทั้งหมดจนสุด</b><small>อัปทุกชิ้นที่สวมอยู่เท่าที่หินวิญญาณพอ (สูงสุด +10)</small></span></button></div>`+_fh(st)}}
// v104: ปรุงยารวด — brew a pill many times in one go (muted, one save), stops when herbs/cores/stones run out
const AB={k:'heal',ks:['heal'],n:10};const ABN={heal:'ยาฟื้นโลหิต',qi:'ยารวมปราณ',brk:'ยาทะลวง',body:'ยาหลอมกายา',cult:'ยาตรัสรู้ปราณ',cmb:'ยาโลหิตยุทธ์'};
function abRun(){const n=Math.min(500,Math.max(1,AB.n)),hs=()=>S.mat.h.reduce((a,b)=>a+(b||0),0)+S.mat.o.reduce((a,b)=>a+(b||0),0),cnt=k=>k==='heal'?S.pill.heal:k==='qi'?S.pill.qi:k==='brk'?Object.values(S.pill.brk).reduce((a,b)=>a+b,0):0;
 const res={};FQ=1;try{for(const k of AB.ks){const r=res[k]={t:0,f:0,got:0},c0=cnt(k),a0=k in{body:1,cult:1,cmb:1}?(()=>{const A=artOf(S.p.as[k]);return A?A.lv*1e6+(A.xp||0):0})():0;
  for(let i=0;i<n;i++){const h=hs(),b=cnt(k);doAlch(k);if(hs()===h)break;r.t++;if(k in{heal:1,qi:1,brk:1}&&cnt(k)===b)r.f++}r.got=cnt(k)-c0;if(k in{body:1,cult:1,cmb:1}){const A=artOf(S.p.as[k]);r.lv=A?A.lv:0}}}finally{FQ=0}
 const parts=AB.ks.filter(k=>res[k].t).map(k=>{const r=res[k];return k in{body:1,cult:1,cmb:1}?`${ABN[k]} ×${r.t} (เคล็ดวิชาชั้น ${r.lv})`:`${ABN[k]} ปรุง ${r.t} สำเร็จ ${r.t-r.f} ได้ ${r.got} เม็ด`});
 if(!parts.length){toast('วัตถุดิบไม่พอ หรือฝีมือ/เตาไม่ถึง','war');openBld('alch');return}
 toast(`ปรุงรวด · ${parts.join(' · ')}`,'gold');log(`ปรุงรวด: ${parts.join(' · ')}`,'gold');sparks(PL.x,PL.y,'#7fe8a0',30,1,3);save();dirty=1;openBld('alch')}
{const _ah=alchH;alchH=function(st,lv){return _ah(st,lv)+`<h3>ปรุงยารวด</h3><p class="note">ปรุงซ้ำหลายครั้งในทีเดียว · หยุดเองเมื่อวัตถุดิบหมด</p>
 <div class="tsel">${Object.entries(ABN).map(([k,n])=>`<button class="sbtn ${AB.ks.includes(k)?'hot':''}" data-a="abk:${k}">${AB.ks.includes(k)?'✓ ':''}${n}</button>`).join('')}<span class="sub" style="align-self:center">เลือกได้หลายชนิด · จำนวนคือต่อชนิด · ยาเสริมเคล็ดวิชาใช้ระดับสมุนไพรที่เลือกไว้ด้านบน</span></div>
 <div class="tsel">${[10,50,100,500].map(n=>`<button class="sbtn ${AB.n===n?'hot':''}" data-a="abn:${n}">${n===500?'จนหมด':'×'+n}</button>`).join('')}</div>
 <button class="act wide hot" data-a="abgo"><span class="g">爐</span><span><b>ปรุง${AB.ks.map(k=>ABN[k]).join(' + ')} ${AB.n===500?'จนวัตถุดิบหมด':'×'+AB.n+' ต่อชนิด'}</b><small>ใช้สูตรและโอกาสสำเร็จเดียวกับปรุงทีละครั้ง</small></span></button>`}}
{const _ax=actX;actX=function(k,v,x){switch(k){case'abk':{const i=AB.ks.indexOf(v);if(i>=0){if(AB.ks.length>1)AB.ks.splice(i,1)}else AB.ks.push(v);openBld('alch');return true}case'abn':AB.n=+v;openBld('alch');return true;case'abgo':abRun();return true}return _ax.apply(this,arguments)}}
// v106: bag limit — thousands of forged pieces made the side panel and every save huge (freezes, saves failing past the browser quota).
// The bag now holds at most BAGCAP pieces: beyond that, the weakest unequipped ones are sold automatically (equipped, sealed sword and potential สุดยอด+ are never touched first)
const BAGCAP=300;
function bagScore(it){return(it.g||0)*1e3+(it.pot!=null?(it.pot+1)*120:0)+(/^สุดยอด/.test(it.n||'')?50:0)+(it.lv||0)}
function bagTrim(quiet){if(FQ||!S||!S.inv||S.inv.length<=BAGCAP)return 0;const eq=new Set(Object.values(S.p.eq)),keepAlways=it=>eq.has(it.id)||it.isw;
 const L=S.inv.filter(it=>!keepAlways(it)).sort((a,b)=>bagScore(a)-bagScore(b)),over=S.inv.length-BAGCAP,sell=L.slice(0,Math.max(0,over));if(!sell.length)return 0;
 let v=0;for(const it of sell)v+=Math.round((it.val||itVal(it.g,pr()))*.35);const ids=new Set(sell.map(i=>i.id));S.inv=S.inv.filter(i=>!ids.has(i.id));S.res.s+=v;dirty=1;
 const msg=`ถุงเต็ม (เก็บได้ ${BAGCAP} ชิ้น) · ขายของที่อ่อนที่สุด ${sell.length} ชิ้นอัตโนมัติ ได้ ${nf(v)} หินวิญญาณ`;if(!FQ){toast(msg,'war');log(msg,'war')}return sell.length}
{const _b=boot;boot=function(st){if(st&&st.inv&&st.inv.length>BAGCAP){S=st;try{bagTrim()}catch(e){}}return _b(st)}}
{const _sv=save;save=function(...a){try{if(S&&S.inv&&S.inv.length>BAGCAP)bagTrim()}catch(e){}return _sv(...a)}}
{const _u=update;let t=0;update=function(dt){_u(dt);t-=dt;if(t<=0){t=2;try{if(S&&S.inv&&S.inv.length>BAGCAP)bagTrim()}catch(e){}}}}
// v106: โหมดลื่น — per-device performance mode: canvas at 1× pixels, fewer particles/effects, side panel refreshed less often
var LITE=0;try{LITE=localStorage.getItem('ptp-lite')==='1'?1:0}catch(e){}
{const f=sparks;sparks=function(x,y,c,n,...r){if(LITE)n=Math.ceil((n||0)/3);if(SC&&SC.fx&&SC.fx.length>(LITE?150:600))return;return f(x,y,c,n,...r)}}
{const f=fxAdd;fxAdd=function(o){if(SC&&SC.fx&&SC.fx.length>(LITE?200:800)){o.t=0;o.T=o.T||1;return o}return f(o)}}
{const f=updPanel;let last=0;updPanel=function(...a){if(LITE&&!dirty){const n=performance.now();if(n-last<2500)return;last=n}return f(...a)}}
function setLite(v){LITE=v?1:0;try{localStorage.setItem('ptp-lite',LITE?'1':'0')}catch(e){}resize();dirty=1;toast(LITE?'เปิดโหมดลื่น · ภาพคมน้อยลง เอฟเฟกต์น้อยลง เล่นลื่นขึ้น':'ปิดโหมดลื่น · กลับเป็นภาพเต็ม','gold')}
{const _om=openMenu;openMenu=function(){_om();const a=document.querySelector('[data-a="save"]');if(a)a.insertAdjacentHTML('beforebegin',`<button class="act ${LITE?'hot':''}" data-a="lite"><span class="g">速</span><span><b>โหมดลื่น: ${LITE?'เปิด':'ปิด'}</b><small>ลดความคมของภาพและเอฟเฟกต์ เหมาะกับเครื่องที่กระตุก</small></span></button>`)}}
{const _ax=actX;actX=function(k,v,x){if(k==='lite'){setLite(!LITE);openMenu();return true}return _ax.apply(this,arguments)}}
setTimeout(()=>{try{if(LITE)resize()}catch(e){}},300);
// save health shown in the menu: when the browser refuses a save, the player sees it instead of losing progress silently
let SVOK=0,SVLEN=0;{const f=setMeta;setMeta=function(gz){SVOK=Date.now();return f(gz)}}
{const f=saveStr;saveStr=function(){const s=f();SVLEN=s.length;return s}}
{const _om=openMenu;openMenu=function(){_om();const a=document.querySelector('[data-a="save"]');if(!a)return;const age=SVOK?Math.round((Date.now()-SVOK)/1000):-1,bad=age<0||age>90;
 a.insertAdjacentHTML('afterend',`<p class="note" style="grid-column:1/-1;color:${bad?'#ff8a78':'inherit'}">${age<0?'ยังไม่มีการเซฟสำเร็จในรอบนี้':`เซฟลงเครื่องสำเร็จล่าสุด ${age} วินาทีก่อน`} · ขนาดเซฟ ${Math.round(SVLEN/1024)} KB${bad?' · ถ้าเซฟไม่ผ่าน ให้กด "ส่งออกรหัสเซฟ" เก็บไว้ก่อน':''}</p>`)}}
