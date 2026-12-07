// ═════════════ v127: คลังยาแยกขั้น — pills grouped by grade, pick which pill the Q button uses, sell one / all / whole grades; fix "จำนวน…" buying of ores & herbs
// qty buttons with 3 parts (qty:mb:h:3) lost their last part in older actX wrappers, so catch them before act() splits the string
{const _a=act;act=function(a){if(typeof a==='string'&&a.startsWith('qty:')){openQty(a.slice(4));return}return _a.apply(this,arguments)}}
const PLB={heal:6,sp:6,qi:45,regen:10,atk:15,def:15,spd:12,rev:300},PB={g:-1,cf:0};
const pgN=g=>g?GRD[g].n:'สมุนไพร',pgC=g=>g?GRD[g].c:'#9aa39d';
function plPrice(k,g,q){return Math.max(1,Math.round((PLB[k]||6)*V(g?rGOf(g):1)*QM[q]*.4))}
const brkPrice=r=>Math.max(1,Math.round(60*V(r)));
function plAll(){plSync();const o=[];for(const s in S.pl){const P=plParse(s);if(PK[P.k]&&S.pl[s]>0)o.push({...P,s,n:S.pl[s]})}return o}
function plQOk(){return S.plQ&&S.pl&&S.pl[S.plQ]>0?S.plQ:null}
function plQName(){const s=plQOk();if(!s)return'อัตโนมัติ · ยาฟื้นโลหิตที่พอดีกับโลหิตที่ขาด';const P=plParse(s);return`${PK[P.k].n} ขั้น${pgN(P.g)} · ${QN[P.q]}`}
function pbH(){const A=plAll(),gs=[...new Set(A.map(x=>x.g))].sort((a,b)=>b-a),cnt=g=>A.filter(x=>x.g===g).reduce((a,x)=>a+x.n,0);
 if(PB.g>=0&&!gs.includes(PB.g))PB.g=-1;
 let h=`<div class="card" style="padding:8px 10px;margin-bottom:8px"><b>ปุ่ม Q ใช้:</b> <span style="color:#ffd27a">${plQName()}</span>${plQOk()?' <button class="sbtn" data-a="pbq:auto">กลับเป็นอัตโนมัติ</button>':''}<p class="note" style="margin:4px 0 0">กด "ตั้ง Q" ที่ยาเม็ดไหนก็ได้ ปุ่ม Q จะใช้ยานั้นจนหมดแล้วกลับเป็นอัตโนมัติ</p></div>`;
 if(!A.length&&!Object.values(S.pill.brk).some(n=>n>0))return h+'<p class="sub">ยังไม่มียา · ซื้อที่ตลาด หรือปรุงที่หอโอสถ</p>';
 h+=`<div style="display:flex;flex-wrap:wrap;gap:4px;margin-bottom:6px"><button class="sbtn ${PB.g<0?'hot':''}" data-a="pbg:-1">ทุกขั้น</button>${gs.map(g=>`<button class="sbtn ${PB.g===g?'hot':''}" data-a="pbg:${g}" style="color:${pgC(g)}">${pgN(g)} ${nf(cnt(g))}</button>`).join('')}</div>`;
 for(const g of gs){if(PB.g>=0&&PB.g!==g)continue;const L=A.filter(x=>x.g===g).sort((a,b)=>PKK.indexOf(a.k)-PKK.indexOf(b.k)||b.q-a.q);
  h+=`<h3 style="color:${pgC(g)};margin:10px 0 4px">ขั้น${pgN(g)}${g?` <small style="color:#8a948e;font-weight:normal">· สมุนไพรระดับ ${g}</small>`:''}</h3>`;
  for(const x of L){const K=PK[x.k],pr1=plPrice(x.k,x.g,x.q),isQ=S.plQ===x.s;
   h+=`<div class="it pbi" style="--gc:${QC[x.q]}"><span class="g" style="color:${K.c}">${K.g}</span><div><b>${K.n}</b> <b style="color:${QC[x.q]}">· ${QN[x.q]}</b> <b>×${nf(x.n)}</b><small>${plDesc(x.k,x.g,x.q)} · ขายเม็ดละ ${nf(pr1)}</small></div><div class="bs">${x.k==='rev'?'':`<button class="sbtn hot" data-a="pbu:${x.s}">ใช้</button>`}<button class="sbtn ${isQ?'hot':''}" data-a="pbq:${x.s}">${isQ?'✓ Q':'ตั้ง Q'}</button><button class="sbtn" data-a="pbs:${x.s}:1">ขาย 1</button><button class="sbtn" data-a="pbs:${x.s}:all">ขายหมด ${nf(pr1*x.n)}</button></div></div>`}}
 const B=Object.keys(S.pill.brk).map(Number).filter(r=>S.pill.brk[r]>0).sort((a,b)=>a-b);
 if(B.length&&PB.g<0){h+=`<h3 style="margin:10px 0 4px">ยาทะลวงขอบเขต</h3>`;for(const r of B)h+=`<div class="it pbi" style="--gc:#ffd27a"><span class="g" style="color:#ffd27a">破</span><div><b>ยาทะลวง${REALM[r].n}</b> <b>×${S.pill.brk[r]}</b><small>เพิ่มโอกาสทะลวงสู่${REALM[r].n} 30% · ขายเม็ดละ ${nf(brkPrice(r))}</small></div><div class="bs"><button class="sbtn" data-a="pbb:${r}:1">ขาย 1</button><button class="sbtn" data-a="pbb:${r}:all">ขายหมด</button></div></div>`}
 // bulk
 const sel=S.pbSel||(S.pbSel=[]);let n=0,v=0;for(const x of A)if(sel.includes(x.g)){n+=x.n;v+=plPrice(x.k,x.g,x.q)*x.n}
 h+=`<h3 style="margin:14px 0 4px">ขายยาทีเดียว</h3><p class="note">แตะเลือกขั้นที่จะขายยาทั้งหมด (ยาทะลวงไม่รวม)</p><div style="display:flex;flex-wrap:wrap;gap:4px">${gs.map(g=>`<button class="sbtn ${sel.includes(g)?'hot':''}" data-a="pbsel:${g}" style="color:${sel.includes(g)?'':pgC(g)}">${sel.includes(g)?'✓ ':''}${pgN(g)}</button>`).join('')}<button class="sbtn" data-a="pbsel:low">ต่ำกว่าขั้นปัจจุบัน</button></div>
 <button class="go ${n?'':'dis'}" data-a="pbgo" style="margin-top:8px">${n?(PB.cf?`กดอีกครั้งเพื่อยืนยัน · ขาย ${nf(n)} เม็ด ได้ ${nf(v)}`:`ขาย ${nf(n)} เม็ด · ได้ ${nf(v)} หินวิญญาณ`):'ยังไม่ได้เลือกขั้น'}</button>`;
 return h}
{const st=document.createElement('style');st.textContent='@media(max-width:640px){.pbi{grid-template-columns:34px 1fr}.pbi .bs{grid-column:1/-1}}';document.head.appendChild(st)}
function openPB(){if(!S)return;PB.cf=0;modal(headH('藥','คลังยา',`แยกตามขั้น · เลือกยาที่ใช้ · ขายยา (มีหินวิญญาณ ${nf(S.res.s)})`,'#2a6a4a')+`<div id="pbp">${pbH()}</div>`)}
const pbDraw=()=>{const el=$('#pbp');if(el)el.innerHTML=pbH();updSkbar()};
function pbSell(s,all){const n0=S.pl[s]||0;if(!n0)return;const P=plParse(s),n=all?n0:1,v=plPrice(P.k,P.g,P.q)*n;plAdd(P.k,P.g,P.q,-n);S.res.s+=v;if(S.plQ===s&&!S.pl[s])S.plQ=null;toast(`ขาย${PK[P.k].n} ขั้น${pgN(P.g)}·${QN[P.q]} ×${n} ได้ ${nf(v)} หินวิญญาณ`,'gold');dirty=1;save()}
{const _ax=actX;actX=function(k,v,x){switch(k){
 case'pbag':openPB();return true;
 case'pbg':PB.g=+v;pbDraw();return true;
 case'pbu':{const P=plParse(v);plUse(P.k,v);pbDraw();return true}
 case'pbq':{S.plQ=v==='auto'||S.plQ===v?null:v;toast(`ปุ่ม Q: ${plQName()}`,'');dirty=1;save();pbDraw();return true}
 case'pbs':pbSell(v,x==='all');pbDraw();return true;
 case'pbb':{const r=+v,n0=S.pill.brk[r]||0;if(n0){const n=x==='all'?n0:1,g=brkPrice(r)*n;S.pill.brk[r]-=n;S.res.s+=g;toast(`ขายยาทะลวง${REALM[r].n} ×${n} ได้ ${nf(g)} หินวิญญาณ`,'gold');dirty=1;save()}pbDraw();return true}
 case'pbsel':{const sel=S.pbSel||(S.pbSel=[]);PB.cf=0;if(v==='low'){const lg=legG();S.pbSel=[...new Set(plAll().filter(x=>x.g<lg).map(x=>x.g))];if(!S.pbSel.length)toast('ไม่มียาที่ต่ำกว่าขั้นปัจจุบัน','')}else{const g=+v,i=sel.indexOf(g);if(i>=0)sel.splice(i,1);else sel.push(g)}pbDraw();return true}
 case'pbgo':{const sel=S.pbSel||[],L=plAll().filter(x=>sel.includes(x.g));if(!L.length)return true;if(!PB.cf){PB.cf=1;pbDraw();setTimeout(()=>{if(PB.cf){PB.cf=0;pbDraw()}},4000);return true}
  PB.cf=0;let n=0,v=0;for(const x of L){v+=plPrice(x.k,x.g,x.q)*x.n;n+=x.n;plAdd(x.k,x.g,x.q,-x.n)}S.res.s+=v;if(S.plQ&&!S.pl[S.plQ])S.plQ=null;S.pbSel=[];
  toast(`ขายยา ${nf(n)} เม็ด ได้ ${nf(v)} หินวิญญาณ`,'gold');log(`ขายยารวม ${nf(n)} เม็ด ได้ ${nf(v)} หินวิญญาณ`,'gold');dirty=1;save();pbDraw();return true}}
 return _ax.apply(this,arguments)}}
// Q button: the chosen pill, else the old auto heal
usePill=function(k){if(k==='heal'){const s=plQOk();if(s){const P=plParse(s);plUse(P.k,s);return}if(S.plQ)S.plQ=null}if(PK[k])plUse(k)};
{const _s=updSkbar;updSkbar=function(){_s.apply(this,arguments);const b=document.querySelector('#skbar [data-k=heal]');if(!b||!S)return;const s=plQOk(),el=$('#sk-hp');
 let g='丹',c='#ff8fab',n=S.pill.heal,t='ยาฟื้นโลหิต อัตโนมัติ (Q) · คลังยา (B)';if(s){const P=plParse(s),K=PK[P.k];g=K.g;c=QC[P.q];n=S.pl[s];t=`${K.n} ขั้น${pgN(P.g)}·${QN[P.q]} (Q) · คลังยา (B)`}
 if(el&&el.textContent!==String(n))el.textContent=n;const tn=[...b.childNodes].find(x=>x.nodeType===3&&x.textContent.trim());if(tn&&tn.textContent!==g)tn.textContent=g;if(b.style.color!==c)b.style.color=c;if(b.title!==t)b.title=t}}
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT'||e.target.tagName==='TEXTAREA'||e.target.isContentEditable||e.ctrlKey||e.metaKey||e.altKey)return;if((e.key==='b'||e.key==='B'||e.key==='ิ')&&S&&SC){if(ovlOpen&&$('#pbp')){act('close');return}if(!ovlOpen)openPB()}});
// character tab: pills by grade, tap to use, button opens the full bag
pillBagH=function(){const A=plAll(),gs=[...new Set(A.map(x=>x.g))].sort((a,b)=>b-a);let h='';
 for(const g of gs){const L=A.filter(x=>x.g===g).sort((a,b)=>PKK.indexOf(a.k)-PKK.indexOf(b.k)||b.q-a.q);
  h+=`<div style="margin:4px 0"><b style="color:${pgC(g)};font-size:12px">ขั้น${pgN(g)}</b><div style="display:flex;flex-wrap:wrap;gap:3px;margin-top:2px">${L.map(x=>`<button class="sbtn" data-a="plu:${x.s}" title="${PK[x.k].n} · ${QN[x.q]} · ${plDesc(x.k,x.g,x.q)}" style="border-color:${QC[x.q]}"><span style="color:${PK[x.k].c}">${PK[x.k].g}</span> ${PK[x.k].n.replace(/^ยา/,'')} <span style="color:${QC[x.q]}">${QN[x.q]}</span> ×${x.n}${S.plQ===x.s?' ·Q':''}</button>`).join('')}</div></div>`}
 const b=S.p.pb||{},ac=['atk','def','spd'].filter(k=>b[k]&&b[k].u>S.t).map(k=>`${PK[k].n} +${Math.round(b[k].v*100)}% (${Math.ceil(b[k].u-S.t)} วิ)`);
 return`<h3 style="display:flex;justify-content:space-between;align-items:center">คลังยา <button class="sbtn hot" data-a="pbag">เปิดคลังยา · ขายยา (B)</button></h3><div class="card" style="padding:6px 10px">${h||'<p class="note">ยังไม่มียา · ซื้อที่ตลาด หรือปรุงที่หอโอสถ</p>'}${ac.length?`<p class="note">ฤทธิ์ยาที่ทำงาน: ${ac.join(' · ')}</p>`:''}<p class="note">แตะเพื่อใช้ · ปุ่ม Q: ${plQName()}</p></div>`};
// market: say which grade the shop pills are, and a way to the pill bag
{const _m=modal;modal=function(h,w){if(typeof h==='string'&&h.includes('data-a="buy:heal:1"')&&S){const g=legG();h=h.replace('· ฟื้น 50%',`· ขั้น${pgN(g)}·ต่ำ`).replace('· ปราณ +25% ของขั้น',`· ขั้น${pgN(g)}·ต่ำ`).replace('<button class="act" data-a="qty:buy:heal">',`<button class="act hot" data-a="pbag"><span class="g">藥</span><span><b>คลังยา · ขายยา</b><small>ดูยาแยกตามขั้น ขายทีละเม็ดหรือทั้งขั้น</small></span></button><button class="act" data-a="qty:buy:heal">`)}return _m(h,w)}}
setTimeout(()=>{if(window.__G)Object.assign(window.__G,{openPB,plAll,plPrice,modalW:modal,usePillW:usePill})},0);
