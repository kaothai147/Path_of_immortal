// ═════════════ คัมภีร์ทะเลดารา v2 (Kao): like คัมภีร์เนตรโลหิตหลุดพ้น / ดาราทมิฬ, each skill book carries 7 skills that unlock as the book
// climbs grades (SZU), and every book (body books too, modelled on กายาไร้ที่เปรียบ) gains a buff at each grade past 11 plus a growing multiplier.
const SZU=[11,12,13,14,15,18,22];
const SZTH={
 szf:{dk:'4,24,20',c:[140,255,200],c2:[210,255,150],hex:'#8affd0',gl:'極光樹靈根藤森星翠',p:'leaf',ug:'樹'},
 szn:{dk:'20,6,36',c:[255,150,230],c2:[170,150,255],hex:'#ff9ae0',gl:'瀾龍珠潮星雲湖海霧蓮',p:'pearl',ug:'龍'},
 szr:{dk:'40,4,0',c:[255,140,70],c2:[255,220,120],hex:'#ff8a4a',gl:'隕炎星爆焚熔烈天滅地',p:'fire',ug:'滅'},
 szm:{dk:'2,4,16',c:[210,225,255],c2:[170,190,255],hex:'#d8e4ff',gl:'朔月銀影刃千光夜寒天',p:'blade',ug:'月'}};
// [key, glyph, name, pattern, text]  (slot 0 is the book's original skill)
const SZK={
 szf:[['szkf'],['szf2','葉','พายุใบไม้ดาราร่วง','rain','ใบไม้ดาราเรืองแสงนับสิบร่วงถล่มพื้นที่รอบศัตรู'],['szf3','藤','เถาวัลย์ดาราพันธนาการ','vortex','เถาวัลย์ดาราหมุนวนดึงศัตรูเข้าหาศูนย์กลาง ตรึงไว้แล้วเบ่งบานระเบิด'],
  ['szf4','靈','วิญญาณพฤกษาพิทักษ์','orbit','วิญญาณพฤกษา 8 ดวงโคจรรอบร่าง 7 วินาที ฟาดศัตรูใกล้ตัวและฟื้นโลหิต'],['szf5','森','อาณาเขตป่าดาราราตรี','domain','กางอาณาเขตป่าออโรรากว้าง 13 ช่อง กัดกร่อนศัตรูแล้วเสาแสง 12 ต้นปะทุ'],
  ['szf6','光','ลำแสงออโรรากลืนฟ้า','beam','ลำแสงออโรราขนาดมหึมาพุ่งทะลวงไกล 22 ช่อง'],['szf7','樹','พฤกษาจักรวาลค้ำสวรรค์','ult','ต้นไม้โลกแห่งจักรวาลผงาดค้ำฟ้า รากดาราพุ่งเสียบศัตรูทั้งแผ่นดินแล้วผลิบานกลืนสวรรค์']],
 szn:[['szkn'],['szn2','珠','ฝนมุกเนบิวลา','rain','มุกเนบิวลานับสิบร่วงจากฟ้าดั่งสายฝน'],['szn3','渦','วังวนทะเลสาบดารา','vortex','วังวนน้ำดาราดูดศัตรูลงสู่ใจกลางแล้วระเบิดเป็นเสาน้ำ'],
  ['szn4','蓮','บัวเนบิวลาเบ่งบาน','nova','บัวเนบิวลาบานสามระลอก กลีบบัวกวาดออกรอบตัว 16 ช่อง'],['szn5','潮','กระแสเนบิวลาท่วมฟ้า','beam','กระแสน้ำเนบิวลาพุ่งเป็นลำยาว 22 ช่อง พัดทุกสิ่งที่ขวาง'],
  ['szn6','湖','อาณาเขตทะเลสาบสะท้อนดารา','domain','ทะเลสาบดาราผุดขึ้นใต้เท้าศัตรู สะท้อนดวงดาวเป็นคมแสงแล้วเสาน้ำ 12 ต้นปะทุ'],['szn7','龍','ราชามังกรเนบิวลาผงาด','ult','ราชามังกรเนบิวลาขดรอบดวงดาวกลางฟ้า พ่นสายน้ำดาราใส่ศัตรูทุกตนแล้วกลืนสวรรค์']],
 szr:[['szkr'],['szr2','炎','หมัดเพลิงดาวพุ่งทะลวง','beam','หมัดเพลิงดาวแคระแดงพุ่งเป็นลำเพลิงยาว 22 ช่อง'],['szr3','柱','เสาเพลิงดาวแดงทะลุฟ้า','pillars','เสาเพลิงปะทุเป็นแนวจากร่างถึงศัตรูแล้วล้อมรอบเป็นวง'],
  ['szr4','熔','ทะเลลาวาแกนดาว','domain','แกนดาวหลอมละลายเป็นทะเลลาวา 13 ช่อง เผาศัตรูแล้วเสาเพลิง 12 ต้นปะทุ'],['szr5','爆','ดาวแคระแดงระเบิด','nova','แกนดาวในร่างระเบิดสามระลอก คลื่นเพลิงกวาด 16 ช่อง'],
  ['szr6','焚','วงโคจรดาวเพลิง','orbit','ดาวเพลิง 8 ดวงโคจรรอบร่าง 7 วินาที เผาทุกสิ่งที่เข้าใกล้'],['szr7','滅','ซูเปอร์โนวาดาวแคระแดง','ult','ดาวแคระแดงยักษ์ขึ้นกลางฟ้า สาดอุกกาบาตใส่ศัตรูทุกตนแล้วระเบิดเป็นซูเปอร์โนวา']],
 szm:[['szkm'],['szm2','影','ฝนคมจันทร์เงา','rain','คมจันทร์เงินนับสิบร่วงจากฟ้าราตรี'],['szm3','輪','วงล้อจันทร์เงิน','orbit','วงล้อจันทร์เสี้ยว 8 วงหมุนรอบร่าง 7 วินาที ตัดทุกสิ่งที่เข้าใกล้'],
  ['szm4','鏡','กระจกจันทร์พันคม','pillars','กระจกจันทร์ปักเป็นแนวถึงศัตรู สะท้อนแสงจันทร์เป็นเสาคมกระบี่'],['szm5','夜','อาณาเขตราตรีนิรันดร์','domain','ราตรีนิรันดร์ครอบพื้นที่ 13 ช่อง เงาจันทร์เชือดศัตรูแล้วเสาแสงจันทร์ 12 ต้นปะทุ'],
  ['szm6','閃','ประกายจันทร์ผ่าฟ้า','beam','ประกายกระบี่จันทร์ผ่าเป็นเส้นตรงยาว 22 ช่อง'],['szm7','月','จันทร์เต็มดวงถล่มโลกา','ult','จันทร์เต็มดวงลงมาใกล้แผ่นดิน คมจันทร์นับพันเชือดศัตรูทุกตน แล้วดวงจันทร์ถล่มลงมา']]};
const SZM=[15,19,24,30,38,55,90],SZCD=[11,12,13,14,16,20,30],SZSP=[70,85,100,120,150,200,300];
const SZPT={};
for(const b in SZK)SZK[b].forEach((r,i)=>{if(i===0){TT[r[0]].szu=11;return}const[k,gl,n,pt,d]=r;SZPT[k]=pt;TT[k]={n,g:gl,ty:'szk',m:SZM[i],cd:SZCD[i],sp:SZSP[i],szb:b,szu:SZU[i],g0:11,d:d+` (ต้องใช้${SZB[b].n} ขั้น${(GRD[SZU[i]]||{}).n||SZU[i]})`}});
// ── buffs gained at each grade past 11, while the book is worn
const SZBF={
 szf:[[12,'regen',.01,'น้ำค้างออโรรา ฟื้นโลหิต 1%/วิ'],[13,'cultx',.5,'ป่าดาราหายใจ บำเพ็ญ +50%'],[14,'spr',.5,'รากดูดปราณ ฟื้นปราณ +50%'],[15,'hp',.8,'เปลือกไม้ดารา โลหิต +80%'],[16,'bk',.05,'ใบไม้รู้ฟ้า โอกาสทะลวง +5%'],[17,'cultx',1,'ออโรราซึมซาบ บำเพ็ญ +100%'],[18,'medheal',.5,'สมาธิใต้ต้นไม้โลก ฟื้นขณะสมาธิ +50%'],[19,'tribres',.2,'ร่มไม้บังทัณฑ์ ต้านทัณฑ์ 20%'],[20,'atk',.6,'หนามพฤกษาดารา โจมตี +60%'],[21,'cultx',1.5,'ป่าจักรวาล บำเพ็ญ +150%'],[22,'hpx',.5,'ต้นไม้โลกนิรันดร์ โลหิต ×1.5']],
 szn:[[12,'spr',.4,'น้ำค้างเนบิวลา ฟื้นปราณ +40%'],[13,'cultx',.5,'มุกส่องจิต บำเพ็ญ +50%'],[14,'def',.6,'เกราะน้ำดารา ป้องกัน +60%'],[15,'dr',.08,'ผิวน้ำลื่นไหล ลดความเสียหาย 8%'],[16,'tribres',.2,'ผิวทะเลสาบรับทัณฑ์ ต้านทัณฑ์ 20%'],[17,'cultx',1,'ทะเลสาบสะท้อนเต๋า บำเพ็ญ +100%'],[18,'regen',.015,'น้ำมุกฟื้นกาย ฟื้นโลหิต 1.5%/วิ'],[19,'bk',.06,'จันทร์ในทะเลสาบ โอกาสทะลวง +6%'],[20,'atk',.6,'คลื่นยักษ์ โจมตี +60%'],[21,'cultx',1.5,'มหาสมุทรเนบิวลา บำเพ็ญ +150%'],[22,'hpx',.5,'ร่างราชามังกร โลหิต ×1.5']],
 szr:[[12,'burn',.3,'หมัดลุกไหม้ เผาศัตรู +30%'],[13,'crd',.4,'เปลวดาวแตก ความเสียหายคริติคอล +40%'],[14,'atk',.5,'แกนดาวร้อนแรง โจมตี +50%'],[15,'cr',.05,'ตาเพลิง คริติคอล +5%'],[16,'berserk',.3,'ดาวเดือด โลหิตต่ำโจมตี +30%'],[17,'skm',.5,'ลาวาไหลเวียน วิชา +50%'],[18,'crush',.5,'บดขยี้ดั่งดาวถล่ม ต่อศัตรูที่แข็งกว่า +50%'],[19,'ls',.05,'กลืนเพลิงชีวิต ดูดโลหิต 5%'],[20,'atk',1,'ดาวแคระแดงสมบูรณ์ โจมตี +100%'],[21,'crd',.8,'ซูเปอร์โนวาในหมัด คริติคอล +80%'],[22,'skm',1,'ผู้กลืนดารา วิชา +100%']],
 szm:[[12,'dodge',.06,'เงาจันทร์ หลบหลีก 6%'],[13,'atkspd',.1,'พันเงา ความเร็วโจมตี +10%'],[14,'cr',.05,'แสงจันทร์ส่องจุดตาย คริติคอล +5%'],[15,'cdr',.1,'จันทร์หมุนเวียน คูลดาวน์ -10%'],[16,'crd',.5,'คมจันทร์เสี้ยว คริติคอล +50%'],[17,'skm',.5,'ราตรีเงิน วิชา +50%'],[18,'spd',.2,'ก้าวเงาจันทร์ เคลื่อนที่ +20%'],[19,'atk',.8,'กระบี่จันทร์เต็มดวง โจมตี +80%'],[20,'cdr',.1,'จันทร์ไม่ดับ คูลดาวน์ -10%'],[21,'crd',1,'จันทร์ผ่าฟ้า คริติคอล +100%'],[22,'skm',1,'จ้าวราตรีพหุจักรวาล วิชา +100%']],
 szi:[[12,'def',.8,'ผลึกหนาขึ้น ป้องกัน +80%'],[13,'dr',.06,'ผิวผลึกซ้อน ลดความเสียหาย 6%'],[14,'hp',1,'เลือดน้ำแข็ง โลหิต +100%'],[15,'refl',.3,'หนามผลึก สะท้อนความเสียหาย 30%'],[16,'tribres',.2,'ผลึกกันฟ้าผ่า ต้านทัณฑ์ 20%'],[17,'hpx',.3,'กระดูกผลึก โลหิต ×1.3'],[18,'pres',.2,'ภูเขาน้ำแข็งไม่สะเทือน ต้านแรงกดดัน 20%'],[19,'regen',.01,'ผลึกงอกใหม่ ฟื้นโลหิต 1%/วิ'],[20,'def',1.5,'ธารน้ำแข็งดารา ป้องกัน +150%'],[21,'dr',.06,'ผลึกนิรันดร์ ลดความเสียหายอีก 6%'],[22,'hpx',.6,'ร่างผลึกพหุจักรวาล โลหิต ×1.6']],
 szg:[[12,'hp',1,'โลหิตทองคำ โลหิต +100%'],[13,'regen',.01,'ทองคำหลอมกาย ฟื้นโลหิต 1%/วิ'],[14,'def',.8,'ผิวทองคำ ป้องกัน +80%'],[15,'ls',.04,'ทองคำดูดกลืน ดูดโลหิต 4%'],[16,'hpx',.3,'กระดูกทอง โลหิต ×1.3'],[17,'pres',.2,'ดาราจักรทองคำ ต้านแรงกดดัน 20%'],[18,'atk',.6,'หมัดทองคำ โจมตี +60%'],[19,'dr',.08,'เกราะทองคำแท้ ลดความเสียหาย 8%'],[20,'hp',2,'ทะเลทองคำ โลหิต +200%'],[21,'undying',1,'ร่างทองไม่ดับ รอดตายเมื่อโลหิตหมด'],[22,'hpx',.6,'ร่างทองคำพหุจักรวาล โลหิต ×1.6']]};
// growing multipliers per grade past 11 (like กายาไร้ที่เปรียบ): [atk, def, mhp, cult] per grade
const SZGM={cult:[.03,.03,.03,.3],cmb:[.08,.02,.03,0],body:[.02,.08,.1,0]};
const szWornAll=()=>{const o=[];if(!S||!S.p)return o;for(const c of['body','cult','cmb']){const a=artOf(S.p.as[c]);if(a&&ART[a.k]&&ART[a.k].gro&&SZB[a.k])o.push(a)}return o};
{const _ag=artAgg;artAgg=function(){const o=_ag.apply(this,arguments);try{let any=0;for(const a of szWornAll())for(const[q,k,v]of SZBF[a.k]||[])if(a.g>=q&&k in o){o[k]+=v;any=1}if(any&&typeof xCap==='function')xCap(o)}catch(e){console.error(e)}return o}}
{const _ps=pst;pst=function(){const o=_ps.apply(this,arguments);try{for(const a of szWornAll()){const k=a.g-11,M=SZGM[ART[a.k].c];if(k<=0||!M)continue;o.atk*=1+M[0]*k;o.def*=1+M[1]*k;o.mhp*=1+M[2]*k;o.cult*=1+M[3]*k}}catch(e){console.error(e)}return o}}
// ── unlocking: techs follow the highest owned copy of each book
let szReady=0;
{const _s=szSync;szSync=function(){try{if(S&&S.p)for(const b in SZK){let g=0;for(const a of S.p.arts)if(a.k===b)g=Math.max(g,a.g);if(!g)continue;
  SZK[b].forEach((r,i)=>{const k=r[0];if(g<SZU[i]||S.p.techs.some(t=>t.t===k))return;S.p.techs.push({id:uid(),t:k,el:'ทอง',g,lv:10});log(`${SZB[b].n} ขั้น${(GRD[SZU[i]]||{}).n} ปลดสกิล ${TT[k].n} (ตั้งบนปุ่มสกิลได้ในแท็บวิชา)`,'gold');
   if(szReady&&SC&&typeof banner==='function')setTimeout(()=>banner(SZB[b].n,`ปลดสกิล ${TT[k].n}`,SZB[b].col,3,1),900)})}}catch(e){console.error(e)}return _s.apply(this,arguments)}}
{const _c=cast;cast=function(slot){try{const t=techOf(S.p.on[slot]),T=t&&TT[t.t];if(T&&T.szb&&T.szu>11){const a=szWorn(T.szb);if(a&&a.g<T.szu){toast(`${SZB[T.szb].n}ที่สวมต้องถึงขั้น${(GRD[T.szu]||{}).n}`,'war');return}}}catch(e){}return _c.apply(this,arguments)}}
// card: skills + grade buffs
{const _ac=artCard;artCard=function(a,c,eq){const h=_ac.apply(this,arguments);try{if(ART[a.k]&&ART[a.k].gro&&SZB[a.k]){const B=SZB[a.k],k=a.g-11,M=SZGM[ART[a.k].c];let s='';
  if(SZK[a.k])s+=`<small>สกิล: ${SZK[a.k].map((r,i)=>`<span style="color:${a.g>=SZU[i]?B.col:'#7a8090'}">${TT[r[0]].g} ${TT[r[0]].n}${a.g>=SZU[i]?'':` (ขั้น${(GRD[SZU[i]]||{}).n})`}</span>`).join(' · ')}</small>`;
  else s+=`<small>วิชากายาไม่มีสกิล ได้บัพทุกขั้นแทน</small>`;
  s+=`<small>บัพตามขั้น: ${SZBF[a.k].map(([q,,,d])=>`<span style="color:${a.g>=q?B.col:'#7a8090'}">${(GRD[q]||{}).n}: ${d}</span>`).join(' · ')}</small>`;
  if(k>0)s+=`<small style="color:${B.col}">พลังเติบโต ${[['โจมตี',0],['ป้องกัน',1],['โลหิต',2],['บำเพ็ญ',3]].filter(([,i])=>M[i]).map(([n,i])=>`${n} ×${(1+M[i]*k).toFixed(2)}`).join(' · ')}</small>`;
  const j=h.lastIndexOf('</small>');return j>=0?h.slice(0,j+8)+s+h.slice(j+8):h+s}}catch(e){console.error(e)}return h}}

// ═════ skill fx patterns
const SZRG=(c,a)=>`rgba(${c[0]},${c[1]},${c[2]},${a})`;
function szP(th,X,Y,s,ang,a,t){if(a<=.01||s<=0)return;const c=th.c;
 if(th.p==='leaf'){glowDot(X,Y,s*1.8,th.hex,a*.45);ctx.save();ctx.translate(X,Y);ctx.rotate(ang);ctx.globalAlpha=a;const g=ctx.createLinearGradient(-s,0,s,0);g.addColorStop(0,SZRG(th.c2,1));g.addColorStop(1,SZRG(c,1));ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(0,0,s,s*.42,0,0,6.283);ctx.fill();ctx.strokeStyle='rgba(255,255,255,.7)';ctx.lineWidth=Math.max(.5,s*.08);ctx.beginPath();ctx.moveTo(-s,0);ctx.lineTo(s,0);ctx.stroke();ctx.restore();ctx.globalAlpha=1}
 else if(th.p==='pearl'){glowDot(X,Y,s*2.2,th.hex,a*.55);ctx.globalAlpha=a;const g=ctx.createRadialGradient(X-s*.3,Y-s*.3,s*.05,X,Y,s*.8);g.addColorStop(0,'#ffffff');g.addColorStop(.5,SZRG(c,1));g.addColorStop(1,SZRG(th.c2,1));ctx.fillStyle=g;ctx.beginPath();ctx.arc(X,Y,s*.8,0,6.283);ctx.fill();ctx.globalAlpha=1}
 else if(th.p==='fire'){glowDot(X,Y,s*2.4,'#ff5a10',a*.7);glowDot(X,Y,s*1.3,'#ffb050',a);glowDot(X,Y,s*.6,'#ffffff',a)}
 else{ctx.save();ctx.translate(X,Y);ctx.rotate(ang);ctx.globalAlpha=a;ctx.shadowColor=th.hex;ctx.shadowBlur=s*1.2;ctx.strokeStyle='#f4f8ff';ctx.lineWidth=Math.max(1,s*.28);ctx.beginPath();ctx.arc(0,0,s,-1.3,1.3);ctx.stroke();ctx.restore();ctx.globalAlpha=1}}
const szSeg=(px,py,ax,ay,bx,by)=>{const dx=bx-ax,dy=by-ay,L=dx*dx+dy*dy||1,u=clamp(((px-ax)*dx+(py-ay)*dy)/L,0,1);return hyp(px-ax-dx*u,py-ay-dy*u)};
const szFoes=(x,y,r)=>SC.foes.filter(e=>!e.dead&&!e.civ&&e.hp>0&&hyp(e.x-x,e.y-y)<r).sort((a,b)=>hyp(a.x-x,a.y-y)-hyp(b.x-x,b.y-y));
const szL=f=>{const d=f.t-(f.lt==null?f.t:f.lt);f.lt=f.t;return Math.max(0,Math.min(.1,d))};
function szBlast(th,x,y,R,m,stun,big){const h=new Map();szHit(x,y,R,m,h,stun||0,1);shock(x,y,th.hex,R,.8,0,10);shock(x,y,'#ffffff',R*.7,.6,.08,5);sparks(x,y,th.hex,30,1,6);shake(big?26:14);
 SZD(1,(f,p)=>{const z=TZ(),X=sx(x),Y=sy(y);ctx.save();ctx.globalCompositeOperation='lighter';glowDot(X,Y-z,z*R*(.6+p*.6),th.hex,(1-p)*.9);glowDot(X,Y-z,z*R*.35,'#ffffff',(1-p));szRays(X,Y-z,24,z*R*1.6,SZRG(th.c,'A'),.6*(1-p),p,z*.5);ctx.restore()})}

function szCast2(t,m,tg,dx,dy){const T=TT[t.t],b=T.szb,th=SZTH[b],B=SZB[b],pt=SZPT[t.t];if(!tg)tg=nearestFoe(18);let tx=tg?tg.x:PL.x+dx*7,ty=tg?tg.y:PL.y+dy*7;
 const sub=`${B.n} · ขั้น${(GRD[t.g]||{}).n||''}`,hit=new Map();floatTxt(PL.x,PL.y-2.2,'✦ '+T.n,B.col);
 const big=pt==='ult';szStage(big?7.4:pt==='orbit'?3:pt==='domain'?6.4:4.4,th.dk,big?.85:.6,pt==='orbit'?PL.x:tx,pt==='orbit'?PL.y:ty,big?16:pt==='domain'?13:11,th.gl,SZRG(th.c,1));szName(T.n,sub,th.hex);
 if(pt==='rain'){// ── many themed projectiles fall around the target, then one heavy landing
  const N=40,fs=szFoes(tx,ty,11);for(let i=0;i<N;i++){const e=fs.length&&i%2?fs[i%fs.length]:null,a=Math.random()*6.283,r=Math.sqrt(Math.random())*9,lx=e?e.x+(Math.random()-.5)*1.5:tx+Math.cos(a)*r,ly=e?e.y+(Math.random()-.5)*1.5:ty+Math.sin(a)*r*.8,s0=.7+Math.random()*.7;
   SZD(.95,f=>{const z=TZ(),q=Math.min(1,f.t/.5),x0=lx-6,y0=ly-20,X=sx(x0+(lx-x0)*q),Y=sy(y0+(ly-y0)*q),an=Math.atan2(20,6);ctx.save();ctx.globalCompositeOperation='lighter';
    if(q<1){for(let k=0;k<6;k++){const b2=Math.max(0,q-k*.045);szP(th,sx(x0+(lx-x0)*b2),sy(y0+(ly-y0)*b2),z*s0*(1-k*.13),an+f.t*6,1-k/6,f.t)}}
    else{if(!f.h){f.h=1;szHit(lx,ly,2.6,m*.1,hit,.3,6);sparks(lx,ly,th.hex,6,1,3)}const p=(f.t-.5)/.45;ctx.strokeStyle=SZRG(th.c,1-p);ctx.lineWidth=z*.3;ctx.beginPath();ctx.ellipse(X,Y,z*2.4*p+z*.3,(z*2.4*p+z*.3)*.5,0,0,6.283);ctx.stroke();glowDot(X,Y,z*2*(1-p),th.hex,1-p)}ctx.restore()},'a',.35+i*.065)}
  SZD(.1,f=>{if(!f.h){f.h=1;szBlast(th,tx,ty,10,m*.5,1,1);szFlash(0,.6,th.c.join(','),.6)}},'a',3.3)}
 else if(pt==='vortex'){// ── spiral arms pull foes into the centre, then implode and burst
  SZD(2.7,f=>{const z=TZ(),dt=szL(f),e=szE(f.t,2.7,.4,.2),X=sx(tx),Y=sy(ty);ctx.save();ctx.globalCompositeOperation='lighter';
   for(let arm=0;arm<5;arm++)for(let j=0;j<26;j++){const r=12*(1-j/26)*(1-.25*Math.min(1,f.t/2.7)),a=arm/5*6.283+f.t*3+r*.35;szP(th,X+Math.cos(a)*r*z,Y+Math.sin(a)*r*z*.5-z*.4,z*(.35+.5*(1-j/26)),a+1.57,e*(.4+.6*j/26),f.t)}
   glowDot(X,Y-z*.4,z*(2+f.t*1.2),'#000000',0);glowDot(X,Y-z*.4,z*(1.5+f.t),th.hex,.8*e);ctx.restore();
   for(const o of szFoes(tx,ty,13))if(!o.boss){const d=hyp(tx-o.x,ty-o.y);if(d>.8)moveEnt(o,(tx-o.x)/d*dt*5,(ty-o.y)/d*dt*5);o.stun=Math.max(o.stun||0,.3)}
   f.k=(f.k||0)+dt;if(f.k>.3){f.k=0;szHit(tx,ty,13,m*.05,hit,.4,10)}},'a');
  SZD(.7,(f,p)=>{const z=TZ(),X=sx(tx),Y=sy(ty)-z*.4;ctx.save();ctx.globalCompositeOperation='lighter';ctx.strokeStyle=SZRG(th.c,p);ctx.lineWidth=z*.6;ctx.beginPath();ctx.ellipse(X,Y,z*12*(1-p),z*6*(1-p),0,0,6.283);ctx.stroke();glowDot(X,Y,z*3*p,'#ffffff',p);ctx.restore()},'a',2.7);
  SZD(.1,f=>{if(!f.h){f.h=1;szBlast(th,tx,ty,12,m*.8,2,1);szFlash(0,.7,th.c.join(','),.75);for(let i=0;i<10;i++){const a=i/10*6.283;pillar(tx+Math.cos(a)*5,ty+Math.sin(a)*3,th.hex,1.1,1.1,i*.04)}}},'a',3.4)}
 else if(pt==='orbit'){// ── 8 themed bodies orbit the caster for 7s, then fly at the nearest foes
  const D=7,heal=b==='szf';SZD(D,f=>{const z=TZ(),dt=szL(f),e=szE(f.t,D,.4,.3),X=sx(PL.x),Y=sy(PL.y)-z;ctx.save();ctx.globalCompositeOperation='lighter';
   ctx.strokeStyle=SZRG(th.c,.5*e);ctx.lineWidth=z*.2;ctx.beginPath();ctx.ellipse(X,Y+z*.6,z*3.8,z*1.9,0,0,6.283);ctx.stroke();glowDot(X,Y,z*3,th.hex,.25*e);
   for(let i=0;i<8;i++)for(let k=0;k<5;k++){const a=i/8*6.283+(f.t-k*.04)*2.6,px=X+Math.cos(a)*z*3.8,py=Y+Math.sin(a)*z*1.9-z*.6+Math.sin(f.t*3+i)*z*.3;szP(th,px,py,z*(.9-k*.14),a+1.57+f.t*4,e*(1-k/5),f.t)}ctx.restore();
   f.k=(f.k||0)+dt;if(f.k>.25&&f.t<D-.4){f.k=0;szHit(PL.x,PL.y,4.8,m*.045,hit,.2,28);if(heal&&PS)S.p.hp=Math.min(PS.mhp,S.p.hp+PS.mhp*.01)}},'a');
  SZD(.1,f=>{if(f.h)return;f.h=1;const fs=szFoes(PL.x,PL.y,14);for(let i=0;i<8;i++){const o=fs[i%Math.max(1,fs.length)],x0=PL.x,y0=PL.y-1,gx=o?o.x:PL.x+Math.cos(i)*8,gy=o?o.y:PL.y+Math.sin(i)*6,h2=new Map();
    SZD(.55,g=>{const z=TZ(),q=Math.min(1,g.t/.35);ctx.save();ctx.globalCompositeOperation='lighter';for(let k=0;k<6;k++){const b2=Math.max(0,q-k*.06);szP(th,sx(x0+(gx-x0)*b2),sy(y0+(gy-y0)*b2),z*(1-k*.13),Math.atan2(gy-y0,gx-x0),1-k/6,g.t)}ctx.restore();if(q>=1&&!g.h){g.h=1;szHit(gx,gy,2.4,m*.15,h2,.5,1);sparks(gx,gy,th.hex,10,1,4);shake(4)}},'a',i*.05)}},'a',D-.5)}
 else if(pt==='domain'){// ── a ground domain (szStage draws the sigil) with rising motes, a dome wall, ticking damage, then 12 pillars
  const D=6.4,R=13;SZD(D,f=>{const z=TZ(),dt=szL(f),e=szE(f.t,D,.6,.8),X=sx(tx),Y=sy(ty);ctx.save();ctx.globalCompositeOperation='lighter';
   const g=ctx.createRadialGradient(X,Y,z*R*.2,X,Y,z*R);g.addColorStop(0,SZRG(th.c,0));g.addColorStop(.85,SZRG(th.c,.12*e));g.addColorStop(1,SZRG(th.c2,.45*e));ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(X,Y,z*R,z*R*.5,0,0,6.283);ctx.fill();
   for(let i=0;i<46;i++){const a=hash2(i,7)*6.283,r=Math.sqrt(hash2(i,8))*R,h=((f.t*.5+hash2(i,9))%1),px=X+Math.cos(a)*r*z,py=Y+Math.sin(a)*r*z*.5-h*z*9;szP(th,px,py,z*.5,f.t*2+i,e*(1-h)*.9,f.t)}
   for(let i=0;i<3;i++){const a=f.t*.8+i*2.094;ctx.strokeStyle=SZRG(th.c2,.5*e);ctx.lineWidth=z*.25;ctx.beginPath();ctx.ellipse(X,Y-z*4,z*R*.95,z*R*.6,0,a,a+1.4);ctx.stroke()}ctx.restore();
   f.k=(f.k||0)+dt;if(f.k>.4&&f.t<D-1){f.k=0;szHit(tx,ty,R,m*.07,hit,.35,16);for(let i=0;i<3;i++){const fs=szFoes(tx,ty,R);const o=fs[(Math.random()*fs.length)|0];if(o)sparks(o.x,o.y,th.hex,5,1,3)}}},'g');
  for(let i=0;i<12;i++){const a=i/12*6.283;pillar(tx+Math.cos(a)*R*.85,ty+Math.sin(a)*R*.42,th.hex,1.3,1.3,D-1.3+i*.04)}
  SZD(.1,f=>{if(!f.h){f.h=1;szBlast(th,tx,ty,R,m*.6,1.5,1);szFlash(0,.6,th.c.join(','),.7)}},'a',D-.9)}
 else if(pt==='beam'){// ── charge at the hand, then a huge themed beam 22 tiles long that follows the target
  const L=22,D=3.4;let ang=Math.atan2(ty-PL.y,tx-PL.x);SZD(D,f=>{const z=TZ(),dt=szL(f);if(tg&&!tg.dead&&f.t<2.4){const a2=Math.atan2(tg.y-PL.y,tg.x-PL.x);let d=a2-ang;while(d>Math.PI)d-=6.283;while(d<-Math.PI)d+=6.283;ang+=d*Math.min(1,dt*6)}
   const ox=PL.x,oy=PL.y-1,ex=ox+Math.cos(ang)*L,ey=oy+Math.sin(ang)*L,X0=sx(ox),Y0=sy(oy),X1=sx(ex),Y1=sy(ey);ctx.save();ctx.globalCompositeOperation='lighter';
   if(f.t<.7){const q=f.t/.7;for(let i=0;i<30;i++){const a=i/30*6.283+f.t*4,r=z*6*(1-((q+hash2(i,3))%1));szP(th,X0+Math.cos(a)*r,Y0+Math.sin(a)*r*.6,z*.45,a,q,f.t)}glowDot(X0,Y0,z*2.5*q,th.hex,q)}
   else{const p=(f.t-.7)/(D-.7),w=(p<.08?p/.08:p>.8?(1-p)/.2:1)*(1+.12*Math.sin(f.t*30)),nx=-(Y1-Y0),ny=X1-X0,nl=Math.hypot(nx,ny)||1;
    for(const[lw,al,cc]of[[5,.22,th.c2],[3,.5,th.c],[1.4,.9,[255,255,255]]]){ctx.strokeStyle=SZRG(cc,al*w);ctx.lineWidth=z*lw*w;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(X0,Y0);ctx.lineTo(X1,Y1);ctx.stroke()}
    for(let k=0;k<34;k++){const u=((k/34)+f.t*.8)%1,o2=Math.sin(u*22-f.t*14)*z*1.8*w,px=X0+(X1-X0)*u+nx/nl*o2,py=Y0+(Y1-Y0)*u+ny/nl*o2;szP(th,px,py,z*.55*w,ang+f.t*5,w,f.t)}
    glowDot(X0,Y0,z*3*w,th.hex,w);glowDot(X1,Y1,z*4*w,th.hex,w*.8);
    f.k=(f.k||0)+dt;if(f.k>.15){f.k=0;for(const o of SC.foes){if(o.dead||o.civ||o.hp<=0)continue;if(szSeg(o.x,o.y-.4,ox,oy,ex,ey)<2.4+(o.boss?1.5:0)){const n=hit.get(o)|0;if(n<16){hit.set(o,n+1);hurtFoe(o,m*.055)}}}}
    if(!f.sh){f.sh=1;shake(10)}}ctx.restore()},'a');
  SZD(.1,f=>{if(!f.h){f.h=1;const tx2=tg&&!tg.dead?tg.x:PL.x+Math.cos(ang)*12,ty2=tg&&!tg.dead?tg.y:PL.y+Math.sin(ang)*12;szBlast(th,tx2,ty2,5,m*.35,1,1)}},'a',D-.3)}
 else if(pt==='nova'){// ── three expanding rings from the caster
  for(let w=0;w<3;w++){const hr=new Map();SZD(1.5,(f,p)=>{const z=TZ(),q=1-Math.pow(1-p,2),r=16*q,X=sx(PL.x),Y=sy(PL.y);ctx.save();ctx.globalCompositeOperation='lighter';
    ctx.strokeStyle=SZRG(th.c,(1-p)*.8);ctx.lineWidth=z*(1.6-p);ctx.beginPath();ctx.ellipse(X,Y,z*r,z*r*.5,0,0,6.283);ctx.stroke();ctx.strokeStyle=`rgba(255,255,255,${1-p})`;ctx.lineWidth=z*.25;ctx.beginPath();ctx.ellipse(X,Y,z*r*.97,z*r*.485,0,0,6.283);ctx.stroke();
    for(let i=0;i<36;i++){const a=i/36*6.283+w*.3,h=Math.sin(p*Math.PI)*z*(1.5+hash2(i,w)*2);szP(th,X+Math.cos(a)*z*r,Y+Math.sin(a)*z*r*.5-h,z*(.9-p*.5),a+1.57+(b==='szn'?p*2:0),1-p,f.t)}
    ctx.font=`bold ${z*1.3}px "Noto Serif TC",serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=SZRG(th.c2,(1-p)*.8);for(let i=0;i<16;i++){const a=i/16*6.283-p;ctx.fillText(th.gl[i%th.gl.length],X+Math.cos(a)*z*r*.85,Y+Math.sin(a)*z*r*.42)}ctx.restore();
    for(const o of SC.foes){if(o.dead||o.civ||o.hp<=0||hr.has(o))continue;const d=hyp(o.x-PL.x,o.y-PL.y);if(Math.abs(d-r)<1.8){hr.set(o,1);hurtFoe(o,m*.28);if(!o.boss&&d>.5)moveEnt(o,(o.x-PL.x)/d*.8,(o.y-PL.y)/d*.8);sparks(o.x,o.y,th.hex,4,1,3)}}
    if(!f.sh){f.sh=1;shake(8+w*4)}},'a',.5+w*.65)}
  SZD(2.4,(f,p)=>{const z=TZ(),X=sx(PL.x),Y=sy(PL.y)-z;ctx.save();ctx.globalCompositeOperation='lighter';glowDot(X,Y,z*(4+3*Math.sin(f.t*8)),th.hex,.7*(1-p));szRays(X,Y,30,z*14,SZRG(th.c,'A'),.5*(1-p),f.t*.4,z*.5);ctx.restore()},'a',.4);szFlash(.5,.5,th.c.join(','),.4)}
 else if(pt==='pillars'){// ── pillars erupt along the line to the target, then ring it, then one giant pillar
  const pts=[],L=hyp(tx-PL.x,ty-PL.y),n=Math.min(9,Math.max(3,Math.round(L/1.8)));for(let i=1;i<=n;i++)pts.push([PL.x+(tx-PL.x)*i/(n+1),PL.y+(ty-PL.y)*i/(n+1)]);for(let i=0;i<8;i++){const a=i/8*6.283;pts.push([tx+Math.cos(a)*4.5,ty+Math.sin(a)*3])}
  pts.forEach(([x,y],i)=>{SZD(1.1,(f,p)=>{const z=TZ(),X=sx(x),Y=sy(y),u=Math.sin(Math.min(1,p*4)*Math.PI/2)*(p>.6?(1-p)/.4:1),h=z*16*u,w=z*1.7*u;if(!f.h){f.h=1;szHit(x,y,2.4,m*.13,hit,.5,6);shock(x,y,th.hex,3,.5,0,5);sparks(x,y,th.hex,8,1,5)}
    ctx.save();ctx.globalCompositeOperation='lighter';const g=ctx.createLinearGradient(0,Y-h,0,Y);g.addColorStop(0,SZRG(th.c,0));g.addColorStop(.5,SZRG(th.c,.6*u));g.addColorStop(1,SZRG(th.c2,.95*u));ctx.fillStyle=g;ctx.fillRect(X-w,Y-h,w*2,h);ctx.fillStyle=`rgba(255,255,255,${.8*u})`;ctx.fillRect(X-w*.25,Y-h,w*.5,h);
    if(th.p==='blade'){ctx.strokeStyle=`rgba(255,255,255,${u})`;ctx.lineWidth=z*.2;ctx.strokeRect(X-w*1.3,Y-h*.9,w*2.6,h*.85)}for(let k=0;k<6;k++){const hh=((p*1.5+k/6)%1);szP(th,X+Math.sin(k*2+f.t*5)*w,Y-hh*h,z*.5,f.t*4+k,u*(1-hh),f.t)}glowDot(X,Y,z*2.5*u,th.hex,u);ctx.restore()},'a',.4+i*.11)});
  const d2=.4+pts.length*.11+.2;SZD(1.6,(f,p)=>{const z=TZ(),X=sx(tx),Y=sy(ty),u=Math.sin(Math.min(1,p*4)*Math.PI/2)*(p>.6?(1-p)/.4:1),h=ch*1.2,w=z*4.5*u;if(!f.h){f.h=1;szBlast(th,tx,ty,7,m*.6,1.5,1);szFlash(0,.5,th.c.join(','),.6)}
   ctx.save();ctx.globalCompositeOperation='lighter';const g=ctx.createLinearGradient(X-w,0,X+w,0);g.addColorStop(0,SZRG(th.c,0));g.addColorStop(.5,SZRG(th.c,.9*u));g.addColorStop(1,SZRG(th.c,0));ctx.fillStyle=g;ctx.fillRect(X-w,Y-h,w*2,h);ctx.fillStyle=`rgba(255,255,255,${u})`;ctx.fillRect(X-w*.18,Y-h,w*.36,h);ctx.restore()},'a',d2)}
 else{// ── ultimate: a themed celestial body over the battlefield, strikes on every foe, then a world-shaking finale
  const D=7.4;SZD(D,f=>{const e=szE(f.t,D,1,.8),gr=Math.min(1,f.t/1.6);szScr((W,H)=>{ctx.globalCompositeOperation='lighter';const X=W/2,Y=H*.3,R=Math.min(W,H)*.16*(.4+.6*gr);szCel(th,b,X,Y,R,f.t,e,gr,W,H)})},'a');
  const fs=szFoes(PL.x,PL.y,26);for(let i=0;i<22;i++){const o=fs[i%Math.max(1,fs.length)],ax=Math.random()*6.283,gx0=PL.x+Math.cos(ax)*(4+Math.random()*10),gy0=PL.y+Math.sin(ax)*(3+Math.random()*7);
   SZD(.6,(f,p)=>{const gx=o&&!o.dead?o.x:gx0,gy=o&&!o.dead?o.y:gy0,q=Math.min(1,f.t/.35);szScr((W,H)=>{const X0=W/2+(hash2(i,5)-.5)*W*.2,Y0=H*.3,X1=sx(gx),Y1=sy(gy)-TZ(),z=TZ();ctx.globalCompositeOperation='lighter';
     const Xq=X0+(X1-X0)*q,Yq=Y0+(Y1-Y0)*q,g=ctx.createLinearGradient(X0,Y0,Xq,Yq);g.addColorStop(0,SZRG(th.c,0));g.addColorStop(1,SZRG(th.c,.85*(1-Math.max(0,p-.6)/.4)));ctx.strokeStyle=g;ctx.lineWidth=z*(th.p==='fire'?1.2:.7);ctx.beginPath();
     if(th.p==='leaf'){ctx.moveTo(X0,Y0);ctx.quadraticCurveTo(X0+(X1-X0)*.3+Math.sin(i)*W*.1,Y0+(Yq-Y0)*.6,Xq,Yq)}else{ctx.moveTo(X0,Y0);ctx.lineTo(Xq,Yq)}ctx.stroke();szP(th,Xq,Yq,z*(th.p==='fire'?2:1.3),Math.atan2(Y1-Y0,X1-X0),1-Math.max(0,p-.6)/.4,f.t);if(q>=1)glowDot(X1,Y1,z*3*(1-p),th.hex,1-p)});
    if(q>=1&&!f.h){f.h=1;szHit(gx,gy,2.6,m*.08,hit,.5,22);sparks(gx,gy,th.hex,10,1,5);shake(5)}},'a',1.5+i*.13)}
  SZD(.1,f=>{if(f.h)return;f.h=1;szBlast(th,PL.x,PL.y,26,m*1.3,2.5,1);for(let k=0;k<3;k++)shock(PL.x,PL.y,k?'#ffffff':th.hex,30,1.2,k*.15,14);for(let i=0;i<16;i++){const a=i/16*6.283;pillar(PL.x+Math.cos(a)*11,PL.y+Math.sin(a)*6,th.hex,1.4,1.6,i*.03)}},'a',5.2);
  szFlash(5.2,1.1,'255,255,255',1);szFlash(5.3,1.6,th.c.join(','),.6);
  SZD(1.8,(f,p)=>szScr((W,H)=>{ctx.globalAlpha=Math.max(0,p<.1?p/.1:(1-p));ctx.font=`bold ${Math.min(W,H)*.5}px "Noto Serif TC",serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.shadowColor=th.hex;ctx.shadowBlur=40;ctx.fillStyle='rgba(255,255,255,.9)';ctx.fillText(th.ug,W/2,H*.5);
   ctx.strokeStyle=`rgba(255,255,255,${.7*(1-p)})`;ctx.lineWidth=2;ctx.shadowBlur=0;for(let i=0;i<9;i++){const a=hash2(i,11)*6.283;ctx.beginPath();ctx.moveTo(W/2,H/2);let x=W/2,y=H/2;for(let k=0;k<6;k++){x+=Math.cos(a+(hash2(i,k)-.5))*W*.09;y+=Math.sin(a+(hash2(k,i)-.5))*W*.09;ctx.lineTo(x,y)}ctx.stroke()}}),'s',5.3)}}
// celestial bodies of the ultimates (screen space)
function szCel(th,b,X,Y,R,t,e,gr,W,H){
 if(b==='szf'){// world tree rising from the ground below the sky
  for(let i=0;i<4;i++){const y=H*(.06+i*.06),g=ctx.createLinearGradient(0,y-H*.05,0,y+H*.08);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.5,i%2?`rgba(140,255,200,${.25*e})`:`rgba(150,180,255,${.2*e})`);g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(0,y);for(let x=0;x<=W;x+=W/24)ctx.lineTo(x,y+Math.sin(x/W*9+t*1.4+i)*H*.03);ctx.lineTo(W,y+H*.12);ctx.lineTo(0,y+H*.12);ctx.fill()}
  const base=H*.98,top=base-(base-H*.5)*gr;ctx.strokeStyle=`rgba(170,255,210,${.85*e})`;ctx.lineCap='round';const leaves=[];
  const br=(x,y,a,l,w,d)=>{const ex=x+Math.cos(a)*l,ey=y+Math.sin(a)*l;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(ex,ey);ctx.stroke();if(d<=0){leaves.push([ex,ey]);return}br(ex,ey,a-.55+Math.sin(t+d)*.06,l*.76,w*.66,d-1);br(ex,ey,a+.5+Math.cos(t*.8+d)*.06,l*.76,w*.66,d-1)};
  ctx.lineWidth=R*.22;ctx.beginPath();ctx.moveTo(X,base);ctx.lineTo(X,top);ctx.stroke();if(gr>.3){const q=Math.min(1,(gr-.3)/.7);br(X,top,-1.5708,R*.55*q,R*.15,7);br(X,top+R*.25,-2.4,R*.45*q,R*.1,6);br(X,top+R*.25,-.74,R*.45*q,R*.1,6)};
  for(const[i,[x,y]]of leaves.entries())glowDot(x,y,R*.12*(1+.3*Math.sin(t*3+i)),i%3?'#8affd0':'#d8ff9a',e*.8);glowDot(X,top,R*1.6,'#8affd0',.35*e)}
 else if(b==='szn'){// nebula orb with the dragon king coiled around it
  const g=ctx.createRadialGradient(X,Y,0,X,Y,R*1.2);g.addColorStop(0,`rgba(255,240,250,${e})`);g.addColorStop(.4,`rgba(255,140,220,${.8*e})`);g.addColorStop(1,'rgba(120,60,200,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(X,Y,R*1.2,0,6.283);ctx.fill();szRays(X,Y,36,R*3.2,'rgba(255,170,235,A)',.35*e,t*.1,R*.04);
  const N=64;for(let i=N-1;i>=0;i--){const a=-i/N*6.283*1.25+t*1.1,r=R*(1.55+.12*Math.sin(i*.35+t*3)),x=X+Math.cos(a)*r,y=Y+Math.sin(a)*r*.55,s=R*.2*(1-i/N*.7)*gr;glowDot(x,y,s*2.2,'#ff9ae0',.5*e);ctx.fillStyle=`rgba(${200+i},${140+i},255,${.9*e})`;ctx.beginPath();ctx.arc(x,y,s,0,6.283);ctx.fill()
   if(i===0){glowDot(x,y,s*3.5,'#ffffff',.6*e);ctx.fillStyle=`rgba(255,255,200,${e})`;ctx.beginPath();ctx.arc(x+s*.4,y-s*.3,s*.22,0,6.283);ctx.arc(x+s*.4,y+s*.3,s*.22,0,6.283);ctx.fill();ctx.strokeStyle=`rgba(255,220,255,${.8*e})`;ctx.lineWidth=s*.12;for(const k of[-1,1]){ctx.beginPath();ctx.moveTo(x,y+k*s*.5);ctx.quadraticCurveTo(x-s*1.5,y+k*s*1.4,x-s*2.6,y+k*s*.8);ctx.stroke()}}}}
 else if(b==='szr'){// a swelling red dwarf with corona and flares
  const Rr=R*(1+.08*Math.sin(t*5));szRays(X,Y,60,Rr*3.6,'rgba(255,150,70,A)',.5*e,t*.15,R*.06);glowDot(X,Y,Rr*3,'#ff4a10',.6*e);
  const g=ctx.createRadialGradient(X,Y,0,X,Y,Rr);g.addColorStop(0,`rgba(255,255,230,${e})`);g.addColorStop(.35,`rgba(255,210,110,${e})`);g.addColorStop(.75,`rgba(255,110,40,${e})`);g.addColorStop(1,`rgba(200,30,10,${e})`);ctx.fillStyle=g;ctx.beginPath();ctx.arc(X,Y,Rr,0,6.283);ctx.fill();
  for(let i=0;i<14;i++){const a=hash2(i,2)*6.283+t*.3,r=Rr*.7*hash2(i,3);glowDot(X+Math.cos(a)*r,Y+Math.sin(a)*r,Rr*.18,'#fff0b0',.5*e)}
  ctx.strokeStyle=`rgba(255,170,80,${.7*e})`;for(let i=0;i<6;i++){const a=i/6*6.283+t*.2,h=Rr*(.4+.3*Math.sin(t*2+i));ctx.lineWidth=R*.05;ctx.beginPath();ctx.arc(X+Math.cos(a)*(Rr+h*.4),Y+Math.sin(a)*(Rr+h*.4),h*.6,a+1.6,a+4.7);ctx.stroke()}}
 else{// the full moon coming down
  const Yd=Y+H*.1*Math.min(1,t/5),Rr=R*1.15;szRays(X,Yd,48,Rr*3.6,'rgba(210,225,255,A)',.4*e,t*.08,R*.04);glowDot(X,Yd,Rr*2.8,'#a8c0ff',.5*e);ctx.globalCompositeOperation='source-over';
  const g=ctx.createRadialGradient(X-Rr*.3,Yd-Rr*.3,Rr*.1,X,Yd,Rr);g.addColorStop(0,`rgba(255,255,255,${e})`);g.addColorStop(.7,`rgba(220,230,255,${e})`);g.addColorStop(1,`rgba(160,180,235,${e})`);ctx.fillStyle=g;ctx.beginPath();ctx.arc(X,Yd,Rr,0,6.283);ctx.fill();
  ctx.fillStyle=`rgba(150,165,210,${.35*e})`;for(const[a,c,r]of[[-.3,-.2,.22],[.25,.15,.16],[.05,.4,.12],[-.4,.3,.1],[.4,-.35,.09]]){ctx.beginPath();ctx.arc(X+a*Rr,Yd+c*Rr,r*Rr,0,6.283);ctx.fill()}ctx.globalCompositeOperation='lighter';
  for(let i=0;i<24;i++){const a=i/24*6.283+t*.9,r=Rr*1.5;szP(th,X+Math.cos(a)*r,Yd+Math.sin(a)*r*.5,R*.16,a+1.57,e,t)}}}
{const _sc=szCast;szCast=function(t,m,tg,dx,dy){if(SZPT[t.t]){try{szCast2(t,m,tg,dx,dy)}catch(e){console.error(e)}return}return _sc.apply(this,arguments)}}
// ── test: a picker that wears the right book (lifting it to the needed grade) and puts the skill on slot 1
function szTryH(){let h=headH('典','ทดลองสกิลคัมภีร์ทะเลดารา','เลือกสกิล ระบบจะสวมคัมภีร์ ยกขั้นให้ถึง แล้ววางไว้ปุ่มที่ 1','#ffd870');
 for(const b in SZK){h+=`<h3 style="color:${SZB[b].col}">${SZB[b].n}</h3><div style="display:flex;flex-wrap:wrap;gap:6px">`;SZK[b].forEach((r,i)=>{h+=`<button data-a="mxd:szt.${r[0]}" style="font:600 13px Anuphan,sans-serif;padding:6px 9px;border-radius:8px;border:1px solid ${SZB[b].col};background:rgba(20,20,40,.9);color:#fff;cursor:pointer">${TT[r[0]].g} ${TT[r[0]].n} <small style="opacity:.7">${(GRD[SZU[i]]||{}).n}</small></button>`});h+='</div>'}return h}
function szTry(k){const T=TT[k];if(!T)return;S.szT=1;const b=T.szb;let a=S.p.arts.filter(x=>x.k===b).sort((x,y)=>y.g-x.g)[0];if(!a)a=szGive(b,11);if(a.g<T.szu){a.g=T.szu;a.lv=9}S.p.as[SZB[b].c]=a.id;if(S.bm)S.bm.on=0;if(S.dst)S.dst.on=0;if(S.crx)S.crx.on=0;if(S.ws)S.ws.on=0;
 szSync();const t=S.p.techs.find(x=>x.t===k);if(t){S.p.on[0]=t.id;PL.cds[t.id]=0}S.p.sp=Math.max(S.p.sp,9999);PS=pst();S.p.sp=Math.max(S.p.sp,PS.msp);buildSkbar();closeModal();dirty=1;toast(`วาง ${T.n} ไว้ปุ่มที่ 1 แล้ว`,'gold')}
{const _ax=actX;actX=function(k,v){if(k==='mxd'&&!window.MX_MAIN){if(v==='szs'){modal(szTryH());return true}if(typeof v==='string'&&v.startsWith('szt.')){szTry(v.slice(4));return true}}return _ax.apply(this,arguments)}}
{const _mp=mxPanel;mxPanel=function(){_mp.apply(this,arguments);try{const el=document.getElementById('mxdemo');if(el&&!el.querySelector('[data-a="mxd:szs"]')){const b=document.createElement('button');b.dataset.a='mxd:szs';b.textContent='典 ทดลองสกิลทะเลดารา 28 ท่า (ทดสอบ)';b.style.cssText='font:600 13px Anuphan,sans-serif;padding:7px 10px;border-radius:8px;border:1px solid #ffd870;background:rgba(50,40,10,.88);color:#fff4d0;text-align:left;cursor:pointer';el.appendChild(b)}}catch(e){}}}
setTimeout(()=>{szReady=1;if(S&&S.p){szSync();PS=pst()}if(window.__G)Object.assign(window.__G,{szTry,szCast2,szCel,SZTH,SZK,SZBF,pst:()=>pst()})},1500);
