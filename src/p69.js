// ═════════════ ขอบเขตหลังมหาจักรพรรดิ (Kao): realms 32-38 (names from Kao, same as the star-sea grades 16-22), test build only.
// build-mx.sh raises MAXR to 38 in a copy of p2; this file adds the realm rows and the breakthrough conditions.
// All of them break only inside ทะเลดารา (the star-sea world or its zones). Each target realm has its own conditions.
for(let i=0;i<7;i++)REALM[32+i]=REALM[32+i]||{n:SZGN[i],c:SZGC[i]};
const SZWS=['SKY','SKF','SKR','SKQ','SNL'];
const szInSea=()=>!!(SC&&(SZWS.includes(SC.w)||SC.mtw));
// zone bosses: remember kills (old saves count a zone whose book is already owned)
const SZZB=[['skfB','szf','ป่าดารา'],['snlB','szn','ทะเลสาบเนบิวลา'],['skrB','szr','ภูเขาไฟดาวแดง'],['mtwB','szm','หอคอยแสงจันทร์'],['skqB','szi','ถ้ำผลึกน้ำแข็ง']];
{const _kf=killFoe;killFoe=function(e){const r=_kf.apply(this,arguments);try{if(e&&e.boss&&S){SZZB.forEach(([f],i)=>{if(e[f]){S.szZB=(S.szZB|0)|(1<<i);S.szZN=(S.szZN|0)+1}})}}catch(x){console.error(x)}return r}}
const szZoneDone=i=>!!(((S.szZB|0)>>i)&1)||S.p.arts.some(a=>a.k===SZZB[i][1]);
const szUV=()=>S.uv||{L:{},won:0,dis:[]};
const szGalAll=()=>{const G=S.GX;if(!G||!G.gals)return 0;return G.gals.every(g=>g.our?G.ourFused:g.fused)};
const szBookMax=()=>S.p.arts.reduce((m,a)=>SZB[a.k]?Math.max(m,a.g):m,0);
// conditions for reaching realm R: [text, check, progress text]
const SZRC={
 32:[['ปราบบอสแดนพิเศษทั้ง 5 ของทะเลดารา',()=>SZZB.every((_,i)=>szZoneDone(i)),()=>SZZB.map((z,i)=>(szZoneDone(i)?'✓':'✗')+z[2]).join(' · ')],
     ['วิถีสวรรค์ 9 ชั้น',()=>(S.hw?S.hw.lv:0)>=9,()=>`${S.hw?S.hw.lv:0}/9`]],
 33:[['กฎจักรวาลภายในทั้ง 4 ถึงระดับ 10 (จักรวาลภายในสมบูรณ์)',()=>['qi','pros','body','shield'].every(k=>(szUV().L[k]|0)>=10),()=>['qi','pros','body','shield'].map(k=>szUV().L[k]|0).join('/')+' (เต็ม 10)'],
     ['มีศิษย์ถึง'+REALM[31].n+'อย่างน้อย 1 คน',()=>(szUV().dis||[]).some(d=>(d.n|0)>=171),()=>`${(szUV().dis||[]).filter(d=>(d.n|0)>=171).length} คน`]],
 34:[['ชนะผู้รุกรานจากนอกจักรวาล 15 ครั้ง',()=>(szUV().won|0)>=15,()=>`${szUV().won|0}/15`],
     ['คัมภีร์ทะเลดาราเล่มใดเล่มหนึ่งถึงขั้น'+SZGN[0],()=>szBookMax()>=16,()=>`สูงสุดขั้น${(GRD[szBookMax()]||{}).n||'-'}`]],
 35:[['มีคัมภีร์ทะเลดาราครบ 6 เล่ม',()=>Object.keys(SZB).every(k=>S.p.arts.some(a=>a.k===k)),()=>`${Object.keys(SZB).filter(k=>S.p.arts.some(a=>a.k===k)).length}/6`],
     ['ปราบบอสแดนพิเศษรวม 15 ครั้ง',()=>(S.szZN|0)>=15,()=>`${S.szZN|0}/15`]],
 36:[['มีศิษย์เป็นเจ้าดาราจักร 6 คน',()=>(szUV().dis||[]).filter(d=>d.lord).length>=6,()=>`${(szUV().dis||[]).filter(d=>d.lord).length}/6`],
     ['ได้ฉายาผู้สร้างจักรวาล',()=>!!szUV().creator,()=>szUV().creator?'✓':'✗']],
 37:[['คัมภีร์ทะเลดาราเล่มใดเล่มหนึ่งถึงขั้น'+SZGN[4],()=>szBookMax()>=20,()=>`สูงสุดขั้น${(GRD[szBookMax()]||{}).n||'-'}`],
     ['ปราบบอสแดนพิเศษรวม 40 ครั้ง',()=>(S.szZN|0)>=40,()=>`${S.szZN|0}/40`],
     ['ชนะผู้รุกรานจากนอกจักรวาล 40 ครั้ง',()=>(szUV().won|0)>=40,()=>`${szUV().won|0}/40`]],
 38:[['ทุกดาราจักรในจักรวาลหลอมรวมครบ ไม่มีดาราจักรใดเสียไป (ทุกดาวขึ้นขั้นสูงสุด)',()=>szGalAll(),()=>{const G=S.GX;if(!G||!G.gals)return'0';const n=G.gals.filter(g=>g.our?G.ourFused:g.fused).length;return`${n}/${G.gals.length}`}],
     ['ศิษย์ทุกคน (อย่างน้อย 12 คน) ภักดี 60 ขึ้นไป',()=>{const d=szUV().dis||[];return d.length>=12&&d.every(x=>(x.loy|0)>=60)},()=>`${(szUV().dis||[]).filter(x=>(x.loy|0)>=60).length}/${Math.max(12,(szUV().dis||[]).length)}`],
     ['คัมภีร์ทะเลดาราทุกเล่มที่สวมอยู่ถึงขั้น'+SZGN[5],()=>{const w=szWornAll();return w.length>=3&&w.every(a=>a.g>=21)},()=>`${szWornAll().filter(a=>a.g>=21).length}/3 ช่อง`]]};
const szRCmiss=R=>(SZRC[R]||[]).filter(c=>!c[1]());
{const _b=brkReq;brkReq=function(){const p=S.p;if(p.r>=31){if(p.r>=MAXR)return'ถึงขอบเขตสูงสุดแล้ว';if(!szInSea())return`ขอบเขต${REALM[p.r+1].n}ต้องทะลวงในทะเลดาราเท่านั้น`;const m=szRCmiss(p.r+1);if(m.length)return`ยังไม่ครบเงื่อนไขขอบเขต${REALM[p.r+1].n}: `+m.map(c=>c[0]+' ('+c[2]()+')').join(' · ');return null}return _b.apply(this,arguments)}}
{const _t=tryBreak;tryBreak=function(){if(!(S&&S.p.r>=31&&szInSea()))return _t.apply(this,arguments);const o=SC.orift;SC.orift=SC.orift||1;try{return _t.apply(this,arguments)}finally{SC.orift=o}}}
// panel: conditions of the next realm (character panel, under วิถีสวรรค์)
function szRCH(){const p=S.p;if(p.r<31)return'';if(p.r>=MAXR)return`<h3>ขอบเขตสูงสุด</h3><p class="note">ท่านถึง${REALM[MAXR].n}แล้ว</p>`;const R=p.r+1;
 return`<h3>เงื่อนไขทะลวงสู่${REALM[R].n}</h3><p class="note">ทะลวงได้ในทะเลดาราเท่านั้น ${szInSea()?'<b style="color:#8affd0">(อยู่ในทะเลดารา)</b>':'<b style="color:#ff8a78">(ยังไม่ได้อยู่ในทะเลดารา)</b>'}</p>`+(SZRC[R]||[]).map(c=>{const ok=c[1]();return`<p class="note" style="color:${ok?'#8affd0':'#ffb0a0'}">${ok?'✓':'✗'} ${c[0]} · ${c[2]()}</p>`}).join('')}
{const _h=hwPanel;hwPanel=function(){let h=_h.apply(this,arguments);try{h=szRCH()+h}catch(e){console.error(e)}return h}}
// test: jump to r31 s9 / next realm, ignoring conditions
function szRTest(){const p=S.p;S.szRT=1;if(p.r<31){p.r=31;p.s=STG}else if(p.r<MAXR){p.r++;p.s=STG}PS=pst();p.hp=PS.mhp;szSync();dirty=1;save();toast(`ขอบเขต ${REALM[p.r].n} ขั้นเก้า (ทดสอบ)`,'gold')}
{const _ax=actX;actX=function(k,v){if(k==='mxd'&&v==='szr'&&!window.MX_MAIN){szRTest();return true}return _ax.apply(this,arguments)}}
{const _mp=mxPanel;mxPanel=function(){_mp.apply(this,arguments);try{const el=document.getElementById('mxdemo');if(el&&!el.querySelector('[data-a="mxd:szr"]')){const b=document.createElement('button');b.dataset.a='mxd:szr';b.textContent='境 ขอบเขต 31→38 (ทดสอบ ข้ามเงื่อนไข)';b.style.cssText='font:600 13px Anuphan,sans-serif;padding:7px 10px;border-radius:8px;border:1px solid #b8f0ff;background:rgba(10,30,50,.88);color:#e8fbff;text-align:left;cursor:pointer';el.appendChild(b)}}catch(e){}}}
setTimeout(()=>{if(window.__G)Object.assign(window.__G,{szRTest,szRCH,SZRC,szRCmiss,brkReq2:()=>brkReq()})},1600);
