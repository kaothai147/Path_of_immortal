// ── v108 (Kao): ตลาดดารา — a market in the star sea (no cities there). Sells only grade 15 (มหาจักรพรรดิ) up to the player's
// grade (16-22): ore/herbs, ผลึกทมิฬต้นกำเนิด, pills, ordinary arts, gear. Buys back materials (40%) and gear (35%).
const SZSHN='ตลาดดารา';
const szShG=()=>clamp(gOf(S.p.r),15,22);
function szShop(){const G=szShG();let s=S.szShop;if(!s||s.d!==S.day||s.G!==G){const r=S.p.r,M=g=>Math.pow(3,g-10)*10,lo=Math.max(15,G-2);
  s=S.szShop={d:S.day,G,arts:[],gear:[]};for(const c of MXAC){const g=ri(lo,G),a=mkArt(g,c,MXAK[c]+g);delete a.tr;a.val=Math.round(260*V(r)*M(g));s.arts.push(a)}
  for(let i=0;i<8;i++){const g=ri(lo,G),it=mkItem(g,pick(['wpn','arm','acc']));it.pot=ri(2,4);it.val=Math.round(itVal(10,r)*Math.pow(3,g-10)*POT[it.pot].m);it.cost=it.val*3;s.gear.push(it)}}return s}
const szPlC=(k,g)=>Math.round(matPrice(g)*(k==='orig'?6:k==='qi'?3:1.5));
const szOshC=()=>matPrice(11)*5;
const szBtn='font:600 12px Anuphan,sans-serif;padding:5px 9px;border-radius:8px;border:1px solid #6a7aa8;background:#141c34;color:#e8f0ff;cursor:pointer';
function szGH(g,t){return`<div style="margin:10px 0 4px;padding:3px 8px;border-left:3px solid ${g?GRD[g].c:'#c79bff'};font:700 13px Anuphan,sans-serif;color:${g?GRD[g].c:'#c79bff'}">${t||`ขั้น ${g} · ${GRD[g].n}`}</div>`}
const szSortI=a=>a.map((x,i)=>[x,i]).sort((p,q)=>p[0].g-q[0].g);
function szRow(l,sub,btns){return`<div style="display:flex;align-items:center;gap:8px;margin:3px 0"><div style="flex:1;min-width:0">${l}<br><small>${sub}</small></div>${btns}</div>`}
function openSzShop(tab){tab=tab||S.szShTab||'mat';S.szShTab=tab;const G=szShG(),s=szShop();
 let h=headH('市',SZSHN,`พ่อค้าจากต่างจักรวาล · ขายของขั้นมหาจักรพรรดิถึงขั้น${GRD[G].n}`,'#9ad0ff')+`<p class="note">หินวิญญาณ ${nf(S.res.s)} · ผลึกทมิฬ ${nf(dkS().osh|0)} · ของต่ำกว่าขั้นมหาจักรพรรดิไม่มีขาย</p><div class="tsel">`+[['mat','วัตถุดิบ'],['pill','ยา'],['art','คัมภีร์'],['gear','ศาสตรา'],['sell','ขายของ']].map(([k,n])=>`<button class="sbtn ${k===tab?'hot':''}" data-a="szsh:${k}">${n}</button>`).join('')+'</div>';
 if(tab==='mat'){for(let g=15;g<=G;g++){h+=szGH(g);for(const k of['o','h']){const c=matPrice(g),C=GRD[g].c;h+=szRow(`<b style="color:${C}">${matName(k,g)}</b>`,`ชิ้นละ ${nf(c)} · มี ${nf((S.mat[k]||[])[g]|0)}`,[1,10,100].map(n=>`<button style="${szBtn}" data-a="szbm:${k}:${g}:${n}">${n===1?'ซื้อ 1':'×'+n}</button>`).join('')+`<button style="${szBtn}" data-a="qty:szbm:${k}:${g}">จำนวน…</button>`)}}
  h+=szGH(0,'อื่น ๆ');  h+=szRow('<b style="color:#c79bff">ผลึกทมิฬต้นกำเนิด</b>',`ก้อนละ ${nf(szOshC())}`,[1,10,100].map(n=>`<button style="${szBtn}" data-a="szbo:${n}">${n===1?'ซื้อ 1':'×'+n}</button>`).join('')+`<button style="${szBtn}" data-a="qty:szbo">จำนวน…</button>`)}
 if(tab==='pill'){for(let g=15;g<=G;g++){h+=szGH(g);for(const k of['heal','qi','orig']){const K=PK[k];h+=szRow(`<b style="color:${K.c}">${K.n} ${GRD[g].n}·${QN[2]}</b>`,`${plDesc(k,g,2)} · เม็ดละ ${nf(szPlC(k,g))}`,[1,5].map(n=>`<button style="${szBtn}" data-a="szbp:${k}:${g}:${n}">${n===1?'ซื้อ 1':'×'+n}</button>`).join('')+`<button style="${szBtn}" data-a="qty:szbp:${k}:${g}">จำนวน…</button>`)}}}
 if(tab==='art'){h+='<p class="note">คัมภีร์เปลี่ยนทุกวัน · เรียงจากขั้นต่ำไปสูง</p>';szSortI(s.arts).forEach(([a,i])=>{const A=ART[a.k]||{},own=S.p.arts.some(x=>x.k===a.k);h+=szRow(`<b style="color:${GRD[a.g].c}">${A.n||a.k}</b> <small>[ขั้น ${a.g} ${GRD[a.g].n} · ${({cult:'บำเพ็ญ',body:'กายา',cmb:'ต่อสู้'})[A.c]||''}]</small>`,`${nf(a.val)} หินวิญญาณ${own?' · มีแล้ว':''}`,a.sold?'<small>ขายแล้ว</small>':`<button style="${szBtn}" data-a="szba:${i}">ซื้อ</button>`)})}
 if(tab==='gear'){h+='<p class="note">ศาสตราเปลี่ยนทุกวัน · เรียงจากขั้นต่ำไปสูง</p>';szSortI(s.gear).forEach(([it,i])=>{h+=szRow(`<b style="color:${GRD[it.g].c}">${it.n}</b> <small>[ขั้น ${it.g} ${GRD[it.g].n}] ${(POT[it.pot]||{}).n||''}</small>`,`${nf(it.cost)} หินวิญญาณ`,it.sold?'<small>ขายแล้ว</small>':`<button style="${szBtn}" data-a="szbg:${i}">ซื้อ</button>`)})}
 if(tab==='sell'){h+='<h3>ขายวัตถุดิบ (ราคา 40%)</h3><div style="display:flex;gap:6px;flex-wrap:wrap">';let any=0;for(let g=1;g<=22;g++)for(const k of['o','h']){const n=(S.mat[k]||[])[g]|0;if(n>0){any=1;h+=`<button style="${szBtn}" data-a="szsm:${k}:${g}"><span style="color:${GRD[g].c}">[ขั้น ${g}]</span> ${matName(k,g)} ×${nf(n)} · ขายหมด</button>`}}if(!any)h+='<small>ไม่มีวัตถุดิบ</small>';
  const eq=new Set(Object.values(S.p.eq||{})),items=S.inv.filter(it=>!eq.has(it.id)),pv=it=>Math.round((it.val||itVal(Math.min(10,it.g),S.p.r))*.35),tot=items.reduce((a,it)=>a+pv(it),0);
  h+=`</div><h3>รับซื้อศาสตรา (ราคา 35%)</h3>`+(items.length?`<button class="go" data-a="szsa">ขายทุกชิ้นที่ไม่ได้สวม · ${items.length} ชิ้น · ${nf(tot)}</button>`+items.slice(0,25).map(it=>szRow(`<b style="color:${(GRD[it.g]||{}).c||'#fff'}">${it.n}</b>`,(POT[it.pot||0]||{}).n||'',`<button style="${szBtn}" data-a="szsi:${it.id}">ขาย ${nf(pv(it))}</button>`)).join(''):'<small>ไม่มีศาสตราที่ขายได้</small>')}
 modal(h,1)}
function szPay(c){if(S.res.s<c){toast('หินวิญญาณไม่พอ','war');return false}S.res.s-=c;return true}
{const _ax=actX;actX=function(k,v,x,n4){switch(k){
 case'szsh':openSzShop(v);return true;
 case'szbm':{const g=+x,n=+n4;if(g<15||g>szShG())return true;if(szPay(matPrice(g)*n)){addMat(v,g,n);toast(`ได้ ${matName(v,g)} ×${n}`,'gold');save()}openSzShop('mat');return true}
 case'szbo':{const n=+v;if(szPay(szOshC()*n)){dkS().osh=(dkS().osh|0)+n;toast(`ได้ผลึกทมิฬต้นกำเนิด ×${n}`,'gold');save()}openSzShop('mat');return true}
 case'szbp':{const g=+x,n=+n4;if(!PK[v]||g<15||g>szShG())return true;if(szPay(szPlC(v,g)*n)){plAdd(v,g,2,n);toast(`ได้ ${PK[v].n} ${GRD[g].n} ×${n}`,'gold');save()}openSzShop('pill');return true}
 case'szba':{const s=szShop(),a=s.arts[+v];if(a&&!a.sold&&szPay(a.val)){a.sold=1;const L=learnArt(a);delete L.tr;banner('ได้คัมภีร์',(ART[a.k]||{}).n||a.k,GRD[a.g].c,2.4);save()}openSzShop('art');return true}
 case'szbg':{const s=szShop(),it=s.gear[+v];if(it&&!it.sold&&szPay(it.cost)){it.sold=1;const c={...it};delete c.sold;delete c.cost;c.id=uid();S.inv.push(c);toast(`ได้ ${c.n}`,'gold');save()}openSzShop('gear');return true}
 case'szsm':{const g=+x,n=(S.mat[v]||[])[g]|0;if(n>0){const c=Math.round(matPrice(g)*.4*n);addMat(v,g,-n);S.res.s+=c;toast(`ขายได้ ${nf(c)} หินวิญญาณ`,'gold');save()}openSzShop('sell');return true}
 case'szsi':{const i=S.inv.findIndex(it=>String(it.id)===String(v));if(i>=0){const it=S.inv[i],c=Math.round((it.val||itVal(Math.min(10,it.g),S.p.r))*.35);S.inv.splice(i,1);S.res.s+=c;toast(`ขายได้ ${nf(c)} หินวิญญาณ`,'gold');save()}openSzShop('sell');return true}
 case'szsa':{const eq=new Set(Object.values(S.p.eq||{}));let c=0;S.inv=S.inv.filter(it=>{if(eq.has(it.id))return true;c+=Math.round((it.val||itVal(Math.min(10,it.g),S.p.r))*.35);return false});S.res.s+=c;toast(`ขายได้ ${nf(c)} หินวิญญาณ`,'gold');save();openSzShop('sell');return true}}
 return _ax.apply(this,arguments)}}
// market stall near the star-sea arrival point (and at each special zone's entrance spot inside the zone worlds)
function szShDraw(o,t){const z=TZ(),X=sx(o.x),Y=sy(o.y);ctx.save();ctx.globalCompositeOperation='source-over';
 ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(X,Y+z*.2,z*2.4,z*.7,0,0,6.283);ctx.fill();
 ctx.fillStyle='#2a3458';ctx.fillRect(X-z*2,Y-z*1.1,z*4,z*1.2);ctx.fillStyle='#4a5a90';ctx.fillRect(X-z*2,Y-z*1.2,z*4,z*.2);
 for(let i=0;i<5;i++){const c=['#ffd36a','#9ad0ff','#c8a0ff','#ff9aa0','#7affc8'][i];ctx.fillStyle=c;ctx.fillRect(X-z*1.7+i*z*.72,Y-z*1.55,z*.4,z*.35)}
 ctx.fillStyle='#d8e4ff';for(const s of[-1,1])ctx.fillRect(X+s*z*1.9-z*.1,Y-z*3,z*.2,z*2);
 ctx.fillStyle='#3a4cb0';ctx.beginPath();ctx.moveTo(X-z*2.5,Y-z*2.8);ctx.lineTo(X+z*2.5,Y-z*2.8);ctx.lineTo(X+z*2.1,Y-z*3.5);ctx.lineTo(X-z*2.1,Y-z*3.5);ctx.closePath();ctx.fill();
 ctx.fillStyle='#ffe08a';ctx.font=`bold ${Math.round(z*.7)}px serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('星市',X,Y-z*3.15);
 ctx.globalCompositeOperation='lighter';glowDot(X,Y-z*3.6,z*1.2,'#9ad0ff',.35+.1*Math.sin(t*2));for(let i=0;i<4;i++){const q=(t*.4+i/4)%1;glowDot(X+Math.sin(i*2.3+t)*z*1.6,Y-z*1.5-q*z*2.5,z*.18,'#ffe8a0',(1-q)*.8)}
 ctx.restore()}
setTimeout(()=>{if(window.__G)Object.assign(window.__G,{openSzShop:t=>openSzShop(t),szShop:()=>szShop()})},0);

// v133 (Kao): type-any-amount buying in the star market (uses the v99 quantity picker)
{const _q=qtyInfo;qtyInfo=function(base){const[k,a,b]=base.split(':');if(k==='szbm')return{u:matPrice(+b),nm:matName(a,+b)};if(k==='szbo')return{u:szOshC(),nm:'ผลึกทมิฬต้นกำเนิด'};if(k==='szbp'&&PK[a])return{u:szPlC(a,+b),nm:`${PK[a].n} ${GRD[+b].n}`};return _q.apply(this,arguments)}}
{const _o=openQty;openQty=function(base){return _o.call(this,String(base).replace(/:+$/,''))}}
