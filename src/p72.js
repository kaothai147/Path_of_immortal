// ── v106 (Kao): gear, pills and ordinary arts continue through the final grades 16-22 (realms 32-38: หลุดพ้น … เทพแห่งพหุจักรวาล)
// gOf (p4) now reaches 22; star-sea zones drop materials/gear by the player's grade; grades 16+ need a star furnace in an
// origin-realm city hall (forge: any star furnace for gear, alchemy: any star furnace for pills); 21 new ordinary arts.
MXGN.push(...SZGN);MXGC.push(...SZGC);
ORE.push('ศิลาหลุดพ้น','แก่นหลอมจักรวาล','เหล็กเหนือจักรวาล','ผลึกจ้าวพหุจักรวาล','ศิลามหาจ้าวพหุจักรวาล','แก่นกึ่งเทพพหุจักรวาล','ศิลาเทพแห่งพหุจักรวาล');
HERB.push('บัวหลุดพ้น','ดอกหลอมจักรวาล','รากเหนือจักรวาล','ผลจ้าวพหุจักรวาล','บัวมหาจ้าวพหุจักรวาล','ดอกกึ่งเทพพหุจักรวาล','บัวเทพแห่งพหุจักรวาล');
// star-sea material grades follow the player: base 12 at realm 31 (grades 12-15) … base 19 at realm 38 (19-22)
function szMT(){return clamp(gOf(S.p.r),15,22)}
function szMB(){return szMT()-3}
{const _gn=gN;gN=function(o){if(o&&o.g>15&&o.g<=22&&GRD[o.g])return'ขั้น'+GRD[o.g].n;return _gn.apply(this,arguments)}}
// ── grade 16+ crafting: needs a star furnace (anything but the basic one) in an origin-realm city hall
const szStarF=k=>{try{const s=furS();return SC&&SC.fur===k&&(k==='f'?s.fs:s.as)>=1}catch(e){return false}};
{const _c=mxFgCap;mxFgCap=function(st){const c=_c.apply(this,arguments);if(!c)return c;const pg=Math.min(22,gOf(S.p.r));return pg>15&&szStarF('f')?Math.max(c,pg):Math.min(c,15)}}
{const _c=pcCap;pcCap=function(st){const c=_c.apply(this,arguments);if(st&&st.w==='MX'&&S.prof.alch.lv>=20&&szStarF('a')){const pg=Math.min(22,gOf(S.p.r));if(pg>15)return Math.max(c,pg)}return c}}
{const _fh=forgeH;forgeH=function(st){let h=_fh.apply(this,arguments);try{if(st&&st.w==='MX'&&gOf(S.p.r)>15&&!szStarF('f'))h=h.replace('<h3>หลอมศาสตราขั้นใหม่</h3>','<p class="note" style="color:#b8f0ff">ขั้นหลุดพ้น (16) ขึ้นไป ต้องหลอมในโรงหลอมด้วยเตาดารา (เตาที่ได้จากทะเลดารา)</p><h3>หลอมศาสตราขั้นใหม่</h3>')}catch(e){}return h}}
{const _ah=alchH;alchH=function(st){let h=_ah.apply(this,arguments);try{if(st&&st.w==='MX'&&gOf(S.p.r)>15&&!szStarF('a'))h=h.replace('<h3>ปรุงยาโอสถ</h3>','<h3>ปรุงยาโอสถ</h3><p class="note" style="color:#b8f0ff">ยาขั้นหลุดพ้น (16) ขึ้นไป ต้องปรุงในห้องหลอมยาด้วยเตาโอสถดารา (เตาที่ได้จากทะเลดารา)</p>')}catch(e){}return h}}
// ── 21 ordinary arts for grades 16-22 (same three paths as the origin-realm arts, continuing their growth)
const SZAN=[['คัมภีร์หลุดพ้นพันธนาการสวรรค์','กายาหลุดพ้นไร้รูปลักษณ์','เคล็ดกระบี่หลุดพ้นตัดกรรม'],['คัมภีร์หลอมจักรวาลในกาย','กายาหลอมจักรวาลนิรันดร์','เคล็ดฝ่ามือหลอมจักรวาล'],['คัมภีร์เหนือจักรวาลไร้ขอบเขต','กายาเหนือจักรวาลอมตะ','เคล็ดหมัดเหนือจักรวาลทลายดารา'],['คัมภีร์จ้าวพหุจักรวาล','กายาจ้าวพหุจักรวาลมิอาจดับ','เคล็ดทวนจ้าวพหุจักรวาล'],['มหาคัมภีร์มหาจ้าวพหุจักรวาล','กายามหาจ้าวหมื่นจักรวาล','เคล็ดกระบี่มหาจ้าวผ่าพหุจักรวาล'],['คัมภีร์กึ่งเทพแห่งพหุจักรวาล','กายากึ่งเทพพหุจักรวาล','เคล็ดกึ่งเทพสยบพหุจักรวาล'],['คัมภีร์เทพแห่งพหุจักรวาล','กายาเทพแห่งพหุจักรวาล','เคล็ดเทพแห่งพหุจักรวาลสะบั้นสรรพสิ่ง']];
{const P2=x=>Math.round(x*100);for(let j=0;j<7;j++){const g=16+j,i=5+j,[cn,bn,an]=SZAN[j];
 ART['mxc'+g]={c:'cult',n:cn,g0:g,st:{cult:.9+.06*i,hp:.2+.03*i,atk:.15+.02*i},sp:[[3,'cultx',.4+.1*i,`จิตหลุดพ้น บำเพ็ญ +${P2(.4+.1*i)}%`],[6,'spr',.6+.1*i,`ปราณไหลเวียนดั่งจักรวาล ฟื้นพลังปราณ +${P2(.6+.1*i)}%`],[9,'tribres',.7,`จิตเหนือทัณฑ์ ความเสียหายจากทัณฑ์และอุปสรรค -70%`]]};
 ART['mxb'+g]={c:'body',n:bn,g0:g,st:{def:.5+.04*i,hp:.55+.05*i,atk:.12+.02*i},sp:[[3,'regen',.015+.003*i,`โลหิตจักรวาล ฟื้นโลหิต ${((.015+.003*i)*100).toFixed(1)}%/วิ`],[6,'dr',Math.min(.5,.15+.03*i),`ผิวกายพหุจักรวาล ลดความเสียหาย ${P2(Math.min(.5,.15+.03*i))}%`],[9,'pres',.6,`กายาเหนือขอบเขต ต้านแรงกดดัน 60%`]]};
 ART['mxa'+g]={c:'cmb',n:an,g0:g,st:{atk:.42+.04*i,skm:.3+.04*i,cr:.08},sp:[[3,'crd',.6+.15*i,`คมพหุจักรวาล ความเสียหายคริติคอล +${P2(.6+.15*i)}%`],[6,'cdr',.3,`คูลดาวน์วิชา -30%`],[9,'crush',.4+.1*i,`ทลายจักรวาล ความเสียหาย +${P2(.4+.1*i)}% ต่อศัตรูที่แข็งกว่า`]]}
 // keep the growing star-sea scriptures ahead of these ordinary arts at every grade
 const f=1-.055*j;for(const K of['mxc','mxb','mxa']){const st=ART[K+g].st;for(const q in st)if(q!=='cr')st[q]=+(st[q]*f).toFixed(4)}}}
// ── drops in the star sea (zones + tower), by the player's grade: like the origin realm (items, arts, materials)
{const _k=killFoe;killFoe=function(e){const live=e&&!e.dead;const r=_k.apply(this,arguments);try{if(live&&!e.civ&&!e.szTr&&typeof szInSea==='function'&&szInSea()&&gOf(S.p.r)>15){const g=Math.min(22,gOf(S.p.r)),big=e.boss||e.lord||e.king||e.chief,got=[];
  if(big){got.push(mxDropItem(g,e));if(R()<.45){const a=mxDropArt(g);if(a)got.push(a)}const n=ri(3,6),k=R()<.5?'o':'h';addMat(k,g,n);got.push(`${matName(k,g)} ×${n}`)}
  else{if(R()<.035)got.push(mxDropItem(g,e));if(R()<.006){const a=mxDropArt(g);if(a)got.push(a)}if(R()<.1){const k=R()<.5?'o':'h',gg=clamp(g-ri(0,2),15,22);addMat(k,gg,1);got.push(`${matName(k,gg)} ×1`)}}
  if(got.length){const L=got.filter(Boolean);if(L.length){if(big||L.some(x=>!/×1$/.test(x)))banner('ของขั้น'+GRD[g].n,L.join(' · '),GRD[g].c,big?3:2,!big);log('ได้รับ '+L.join(' · '),'gold');dirty=1}}}}catch(err){console.error(err)}return r}}
// test: mxd:g22 → realm +1 (to 38), gear/arts/mats of that grade, star furnaces, alchemy 20
{const _ax=actX;actX=function(k,v,x){if(k==='mxd'&&v==='g22'&&!window.MX_MAIN){const p=S.p;p.r=Math.max(32,Math.min(38,p.r+1));p.s=9;const g=gOf(p.r);for(const s of['wpn','arm','acc']){const it=mkItem(g,s);it.pot=5;S.inv.push(it)}for(const c of MXAC){const a=learnArt(mkArt(g,c,MXAK[c]+g));delete a.tr}addMat('o',g,50);addMat('h',g,50);const f=furS();f.f=[0,1,2,3];f.a=[0,1,2,3];f.fs=1;f.as=1;S.prof.alch.lv=Math.max(S.prof.alch.lv,20);S.prof.forge.lv=Math.max(S.prof.forge.lv,40);dkS().osh=(dkS().osh|0)+500;S.res.s+=1e70;banner('ทดสอบขั้น'+GRD[g].n,`ขอบเขต ${REALM[p.r].n} · ศาสตรา/คัมภีร์/วัตถุดิบขั้น ${g}`,GRD[g].c,3);dirty=1;save();return true}return _ax.apply(this,arguments)}}
{const _mp=mxPanel;mxPanel=function(){_mp.apply(this,arguments);try{const el=document.getElementById('mxdemo');if(el&&!el.querySelector('[data-a="mxd:g22"]')){const b=document.createElement('button');b.dataset.a='mxd:g22';b.textContent='品 ทดลองขั้น 16-22 (กดทีละขั้น)';b.style.cssText='font:600 13px Anuphan,sans-serif;padding:7px 10px;border-radius:8px;border:1px solid #b8f0ff;background:rgba(10,30,50,.88);color:#e8fbff;text-align:left;cursor:pointer';el.appendChild(b)}}catch(e){}}}
setTimeout(()=>{if(window.__G)Object.assign(window.__G,{mkItemD:(g,s)=>mkItem(g,s),plValD:(k,g,q)=>plVal(k,g,q),artAggD:()=>artAgg(),mxFgCapD:st=>mxFgCap(st),pcCapD:st=>pcCap(st),gOfD:r=>gOf(r),gND:o=>gN(o)})},0);
// ── v107 (Kao): monsters of the new realm scale with the player's realm — star-sea foes (zones, tower, bosses) built at
// realm 31 levels are lifted by whole realms to the player's realm (32 … 38).
const SZFW=['SKY','SKF','SKR','SKQ','SNL','MTW'];
// v117: each special zone world is fixed to the realm of the island it opens from (MTW silver 32 … SKF green 36); SKY itself uses island bands (p53)
const SZSH={MTW:1,SNL:2,SKQ:3,SKR:4,SKF:5};function szFoeUp(w){return SZSH[w]||0}
{const _mk=mkFoe;mkFoe=function(L,w,x,y,o){const d=szFoeUp(w);if(d>0&&L>Lof(30,9)&&L<=Lof(31,9)+4)L=L+d*STG;return _mk.call(this,L,w,x,y,o)}}
