// ═════════════ v3 systems: arts (body / cultivation / combat), materials, crafting proficiency, demonic path, beast kings, world map
const heroSty=()=>S&&S.p.sex==='f'?'heroF':'hero';
// appearance (S.p.look): robe colour (null = follows the realm colour), trim, hair colour, hair style
const LOOK_ROBE=[null,'#e8e4dc','#2a2a34','#8a1c24','#c0392b','#e07a3a','#e6bd63','#3a8a4a','#2a6a8a','#3a4aa0','#6a3aa0','#c05a9a','#f4b0c8','#7fd0c0'];
const LOOK_TRIM=['#e6bd63','#f4eee2','#c0392b','#7fe8d0','#b9a0ff','#2a2a34','#ff9ad0'];
const LOOK_HAIR=['#1a1414','#3a2a1a','#6a4a2a','#a0602a','#e8e4dc','#c0c8d8','#8a1c24','#3a4a8a','#5a2a6a','#2a6a5a'];
const LOOK_HS=['มวยผมเซียน','มวยคู่','ผมยาวสยาย','หางม้า','ผมสั้น','มงกุฎหยก'];
function lookOf(){const L=S.p.look||{};return{robe:L.robe||rCol(S.p.r),trim:L.trim||'#e6bd63',hair:L.hair||'#1a1414',hs:L.hs!==undefined?L.hs:(S.p.sex==='f'?1:0)}}
function heroSpr(f){const L=lookOf();return humSpr(L.robe,L.trim,L.hair,f,heroSty(),L.hs)}
function openLook(){const L=S.p.look||(S.p.look={}),cur=lookOf();const sw=(k,arr)=>arr.map((c,i)=>`<button class="swt ${(L[k]||null)===c||(!L[k]&&k!=='robe'&&i===0)?'hot':''}" data-a="look:${k}:${i}" style="background:${c||rCol(S.p.r)}" title="${c?'':'ตามขอบเขต'}">${c?'':'境'}</button>`).join('');
 modal(headH('衣','แต่งตัว','สีชุด ทรงผม และสีผม','#6a3aa0')+`<div class="lookw"><canvas id="lookcv" width="96" height="128"></canvas><div>
 <h3>สีชุด</h3><div class="swts">${sw('robe',LOOK_ROBE)}</div><p class="note">ช่อง 境 = เปลี่ยนสีตามขอบเขตอัตโนมัติ</p>
 <h3>สีขลิบ</h3><div class="swts">${sw('trim',LOOK_TRIM)}</div>
 <h3>สีผม</h3><div class="swts">${sw('hair',LOOK_HAIR)}</div>
 <h3>ทรงผม</h3><div class="grid2">${LOOK_HS.map((n,i)=>`<button class="sbtn ${cur.hs===i?'hot':''}" data-a="look:hs:${i}" style="padding:8px">${n}</button>`).join('')}</div>
 <h3>เพศ</h3><div class="grid2"><button class="sbtn ${S.p.sex!=='f'?'hot':''}" data-a="look:sex:m" style="padding:8px">男 ชาย</button><button class="sbtn ${S.p.sex==='f'?'hot':''}" data-a="look:sex:f" style="padding:8px">女 หญิง</button></div>
 </div></div>`);const c=$('#lookcv'),g=c.getContext('2d');g.imageSmoothingEnabled=false;let fr=0;const draw=()=>{if(!document.body.contains(c))return;g.clearRect(0,0,96,128);const s=heroSpr(fr);g.drawImage(s,(96-s.width*4)/2,128-s.height*4,s.width*4,s.height*4)};draw();
 const iv=setInterval(()=>{if(!document.body.contains(c)){clearInterval(iv);return}fr=fr?0:1;draw()},420)}
function setLook(k,v){const L=S.p.look||(S.p.look={});if(k==='hs')L.hs=+v;else if(k==='sex')S.p.sex=v;else{const arr=k==='robe'?LOOK_ROBE:k==='trim'?LOOK_TRIM:LOOK_HAIR;L[k]=arr[+v]||null}dirty=1;save();openLook()}
// ── materials: ore for forging, herbs for alchemy. 8 tiers, matching item grades
const ORE=['','เหล็กดำ','เหล็กวิญญาณ','ทองแดงเพลิง','เงินจันทรา','หยกเย็นพันปี','เหล็กดาวตก','ทองคำเซียน','ผลึกเทพ','แก่นดาราจักร','ศิลาสรรสร้าง'];
const HERB=['','หญ้าวิญญาณ','เห็ดหลินจือ','โสมพันปี','บัวหิมะ','ผลเพลิงมังกร','ดอกจันทราเซียน','รากพฤกษาเทพ','ผลท้อบรรพกาล','บัวดาราจักร','ผลสรรสร้าง'];
const matName=(k,g)=>(k==='o'?ORE:HERB)[g];
const matPrice=g=>Math.round(12*V(2*g-1));
const matTier=L=>gOf(rsOf(L)[0]);
function matH(k,g,n){return`<span class="mat" style="color:${GRD[g].c}"><i>${k==='o'?'鐵':'藥'}</i>${matName(k,g)}${n!==undefined?' ×'+nf(n):''}</span>`}
function hasMat(k,g,n){return(S.mat[k][g]||0)>=n}
function addMat(k,g,n){S.mat[k][g]=(S.mat[k][g]||0)+n;dirty=1;if(n>0&&SC&&typeof hwGain==='function')hwGain('gather',n)}
// shops follow the star's tier: chaos star → ดาราจักร (9), origin-tier star → สรรสร้าง (10)
const STARG=[0,0,0,0,0,8,9,10];
const gCap=st=>{const sw=typeof swStar==='function'&&st.w?swStar(st.w):null;return sw&&STARG[sw.t]?STARG[sw.t]:10};
function cityTier(st){const sw=typeof swStar==='function'&&st.w?swStar(st.w):null,sg=sw?STARG[sw.t]||0:0,b=gOf(sR(st))+((st.b.market||0)>=8?1:0);return clamp(sg?Math.max(sg,Math.min(b,sg)):Math.min(b,8),1,10)}
// ── crafting proficiency: level 1-20, every ~2.5 levels unlocks a higher material tier
const PROFN={alch:'นักปรุงยา',forge:'ช่างหลอมศาสตรา'};
const profCap=lv=>lv>=20?10:lv>=19?9:Math.min(8,Math.ceil((lv+1)/2.5));
function profReq(g){for(let lv=1;lv<=20;lv++)if(profCap(lv)>=g)return lv;return 20}
const profNeed=lv=>Math.round(40*Math.pow(1.4,lv-1));
let profChance=(lv,g)=>clamp(.62+.07*(lv-profReq(g)),.35,.97);
function profGain(k,g,ok){const P=S.prof[k];if(P.lv>=20)return;P.xp+=(ok?15:7)*g*g*RMx();while(P.lv<20&&P.xp>=profNeed(P.lv)){P.xp-=profNeed(P.lv);P.lv++;toast(`${PROFN[k]}ขั้น ${P.lv}!`,'gold');log(`ความชำนาญ${PROFN[k]}เพิ่มเป็นขั้น ${P.lv}${profCap(P.lv)>profCap(P.lv-1)?` · ใช้วัตถุดิบระดับ${GRD[profCap(P.lv)].n}ได้แล้ว`:''}`,'gold')}dirty=1}
function profH(k){const P=S.prof[k];return`<div class="card"><div class="row"><span><b>${PROFN[k]}ขั้น ${P.lv}</b>/20</span><span class="k">ใช้วัตถุดิบได้ถึงระดับ <b style="color:${GRD[profCap(P.lv)].c}">${GRD[profCap(P.lv)].n}</b></span></div>${P.lv<20?`<div class="bar" style="grid-template-columns:1fr auto"><div class="t"><i style="width:${P.xp/profNeed(P.lv)*100}%;background:var(--jade)"></i></div><b>${nf(P.xp)}/${nf(profNeed(P.lv))}</b></div>`:''}</div>`}
// ── arts: three slots. Each art has 9 levels (ชั้น); levels 3, 6 and 9 unlock a special power
const ARTC={body:{n:'เคล็ดวิชากายา',s:'กายา',g:'體',c:'#ff9a6a',d:'หลอมร่างกาย เพิ่มโลหิตและพลังป้องกัน · ฝึกได้จากการรับความเสียหายในการต่อสู้'},cult:{n:'เคล็ดวิชาฝึกฝน',s:'ฝึกฝน',g:'氣',c:'#7fe8d0',d:'บำเพ็ญปราณ เพิ่มความเร็วบำเพ็ญ · ฝึกได้ขณะนั่งสมาธิ'},cmb:{n:'เคล็ดวิชาต่อสู้',s:'ต่อสู้',g:'武',c:'#ffd27a',d:'เพิ่มพลังโจมตีและพลังวิชา · ฝึกได้จากการต่อสู้และสังหารศัตรู'}};
const ARTCK=['body','cult','cmb'];
const STN={atk:'โจมตี',def:'ป้องกัน',hp:'โลหิต',cult:'บำเพ็ญ',cr:'ติดคริ',spd:'ความเร็ว',skm:'พลังวิชา'};
const ART={
 vajra:{c:'body',n:'กายาวัชระทองคำ',g0:1,st:{def:.3,hp:.12},sp:[[3,'dr',.08,'ผิวทองคำ ลดความเสียหายที่ได้รับ 8%'],[6,'refl',.25,'สะท้อนความเสียหาย 25% กลับใส่ผู้โจมตี'],[9,'undying',1,'กายาไม่ดับ เมื่อโลหิตหมดจะรอดด้วยโลหิต 30% (ทุก 90 วินาที)']]},
 iron:{c:'body',n:'กายาเหล็กไหลพันหลอม',g0:1,st:{def:.4,hp:.05},sp:[[3,'pres',.2,'ต้านแรงกดดันขอบเขต ผลของขอบเขตที่ต่างกันลดลง 20%'],[6,'dr',.12,'ลดความเสียหายที่ได้รับ 12%'],[9,'pres',.2,'ร่างเหล็กไหล ต้านแรงกดดันขอบเขตเพิ่มอีก 20%']]},
 windb:{c:'body',n:'กายาวายุไร้เงา',g0:1,st:{spd:.08,cr:.02,def:.12},sp:[[3,'dodge',.08,'ร่างเบาดั่งลม หลบหลีก 8%'],[6,'spd',.12,'ความเร็วเคลื่อนที่ +12%'],[9,'dodge',.12,'ไร้เงา หลบหลีกเพิ่มอีก 12%']]},
 dragonb:{c:'body',n:'กายาโลหิตมังกร',g0:2,st:{hp:.4,atk:.05},sp:[[3,'regen',.008,'โลหิตมังกร ฟื้นโลหิต 0.8%/วิ แม้ขณะต่อสู้'],[6,'ls',.06,'ดูดโลหิต 6% ของความเสียหายที่ทำ'],[9,'hpx',.3,'ร่างมังกรแท้ โลหิตสูงสุด +30%']]},
 beast:{c:'body',n:'กายาอสูรบรรพกาล',g0:3,st:{atk:.15,hp:.25},sp:[[3,'berserk',.3,'เลือดอสูรเดือด เมื่อโลหิตต่ำกว่า 40% โจมตี +30%'],[6,'kb',1,'ทุกการโจมตีกระแทกศัตรูกระเด็น'],[9,'atk',.3,'พลังอสูรบรรพกาล โจมตี +30%']]},
 starb:{c:'body',n:'กายาดาราอมตะ',g0:5,st:{def:.3,hp:.3,atk:.08},sp:[[3,'regen',.01,'แสงดาราหล่อเลี้ยง ฟื้นโลหิต 1%/วิ'],[6,'dr',.15,'ลดความเสียหายที่ได้รับ 15%'],[9,'undying',1,'ดาราไม่ดับ รอดตายครั้งหนึ่งทุก 90 วินาที']]},
 basic:{c:'cult',n:'คัมภีร์ลมปราณพื้นฐาน',g0:1,st:{cult:.12,hp:.04},sp:[[3,'cultx',.05,'ลมปราณไหลลื่น บำเพ็ญ +5%'],[6,'bk',.03,'รากฐานมั่นคง โอกาสทะลวง +3%'],[9,'cultx',.1,'บำเพ็ญเพิ่มอีก 10%']]},
 dragonh:{c:'cult',n:'คัมภีร์หัวใจมังกร',g0:2,st:{cult:.3,hp:.1},sp:[[3,'bk',.05,'หัวใจมังกรแกร่ง โอกาสทะลวง +5%'],[6,'qik',.5,'ดูดปราณจากศัตรูที่สังหาร +50%'],[9,'cultx',.25,'บำเพ็ญ +25%']]},
 yinyang:{c:'cult',n:'เคล็ดหยินหยางคู่',g0:2,st:{cult:.32,atk:.05},sp:[[3,'spr',.5,'หยินหยางหมุนเวียน ฟื้นพลังปราณ +50%'],[6,'medheal',1,'นั่งสมาธิฟื้นโลหิตเร็วขึ้นสองเท่า'],[9,'cultx',.3,'บำเพ็ญ +30%']]},
 cloud:{c:'cult',n:'คัมภีร์เมฆาพันชั้น',g0:3,st:{cult:.4,def:.05},sp:[[3,'tribres',.25,'เมฆาคุ้มกาย ความเสียหายจากทัณฑ์สวรรค์ -25%'],[6,'bk',.06,'โอกาสทะลวง +6%'],[9,'cultx',.35,'บำเพ็ญ +35%']]},
 starc:{c:'cult',n:'คัมภีร์ดาราเหนือ',g0:4,st:{cult:.45,atk:.08},sp:[[3,'qik',1,'กลืนดารา ปราณจากการสังหาร ×2'],[6,'cultx',.2,'บำเพ็ญ +20%'],[9,'bk',.1,'โอกาสทะลวง +10%']]},
 flame:{c:'cult',n:'คัมภีร์เพลิงนิรันดร์',g0:5,st:{cult:.5,atk:.12},sp:[[3,'spr',.4,'เพลิงในกาย ฟื้นพลังปราณ +40%'],[6,'tribres',.3,'เพลิงต้านอัสนี ทัณฑ์สวรรค์ -30%'],[9,'cultx',.4,'บำเพ็ญ +40%']]},
 chaos:{c:'cult',n:'มหาคัมภีร์โกลาหลบรรพกาล',g0:7,st:{cult:.7,hp:.2,atk:.1},sp:[[3,'cultx',.3,'ปราณโกลาหล บำเพ็ญ +30%'],[6,'bk',.1,'โอกาสทะลวง +10%'],[9,'tribres',.5,'ฟ้าดินยอมจำนน ทัณฑ์สวรรค์ -50%']]},
 demon:{c:'cult',n:'คัมภีร์โลหิตมาร',g0:1,dem:1,st:{cult:.25,atk:.1},sp:[[3,'qik',1.5,'สูบโลหิต ปราณจากการสังหาร ×2.5'],[6,'ls',.05,'ดูดโลหิต 5%'],[9,'qik',3,'มหาสังหาร ปราณจากการสังหารเพิ่มอีก ×3']]},
 swordc:{c:'cmb',n:'เคล็ดกระบี่ไร้เงา',g0:1,st:{atk:.15,cr:.04},sp:[[3,'crd',.4,'คมกระบี่ ความเสียหายคริติคอล +40%'],[6,'swq',1,'กระบี่ปราณ การโจมตีปกติยิงคลื่นกระบี่ออกไปด้วย'],[9,'triple',1,'การโจมตีปกติทุกครั้งที่ 5 แรงขึ้น 3 เท่า']]},
 palmc:{c:'cmb',n:'เคล็ดฝ่ามือพันชั้น',g0:1,st:{atk:.1,skm:.15},sp:[[3,'cdr',.1,'คูลดาวน์วิชา -10%'],[6,'skm',.2,'พลังวิชา +20%'],[9,'cdr',.15,'คูลดาวน์วิชาลดอีก 15%']]},
 fist:{c:'cmb',n:'เคล็ดหมัดสะท้านภูผา',g0:1,st:{atk:.2,def:.05},sp:[[3,'kb',1,'หมัดกระแทกศัตรูกระเด็น'],[6,'stun',.12,'โอกาส 12% ทำให้ศัตรูมึนงง'],[9,'crush',.35,'ทลายภูผา ความเสียหายต่อหัวหน้า บอส และเจ้าเมือง +35%']]},
 thunder:{c:'cmb',n:'เคล็ดอัสนีพิโรธ',g0:2,st:{atk:.14,cr:.02},sp:[[3,'chainp',.15,'ทุกการโจมตีมีโอกาส 15% เรียกสายฟ้ากระโดดไปศัตรูใกล้เคียง'],[6,'chainp',.15,'โอกาสเรียกสายฟ้าเพิ่มอีก 15%'],[9,'stun',.15,'อัสนีสะท้าน โอกาส 15% ทำให้ศัตรูชะงัก']]},
 flamec:{c:'cmb',n:'เคล็ดเพลิงผลาญปฐพี',g0:2,st:{atk:.16},sp:[[3,'burn',.3,'เผาไหม้ ศัตรูโดนไฟเผาอีก 30% ของความเสียหายใน 3 วินาที'],[6,'skm',.15,'พลังวิชา +15%'],[9,'burn',.5,'เพลิงนรก เผาไหม้เพิ่มอีก 50%']]},
 shadow:{c:'cmb',n:'เคล็ดเงาพันร่าง',g0:3,st:{atk:.12,cr:.06,spd:.05},sp:[[3,'atkspd',.2,'โจมตีปกติเร็วขึ้น 20%'],[6,'crd',.5,'ความเสียหายคริติคอล +50%'],[9,'dodge',.15,'เงาลวงตา หลบหลีก 15%']]},
 heaven:{c:'cmb',n:'เคล็ดกระบี่สวรรค์ทลายฟ้า',g0:6,st:{atk:.3,skm:.2,cr:.05},sp:[[3,'crush',.3,'ทลายฟ้า ความเสียหายต่อหัวหน้าและบอส +30%'],[6,'swq',1,'การโจมตีปกติยิงกระบี่ปราณ'],[9,'skm',.4,'พลังวิชา +40%']]},
};
const artOf=id=>S.p.arts.find(a=>a.id===id);
function mkArt(g,c,k){if(!k){const ks=Object.keys(ART).filter(k=>ART[k].c===c&&!ART[k].dem&&ART[k].g0<=g);k=pick(ks.length?ks:Object.keys(ART).filter(k=>ART[k].c===c&&!ART[k].dem))}return{id:uid(),k,g,lv:1,xp:0}}
const artName=a=>ART[a.k].n;
const artMul=a=>(1+.45*(a.g-1))*(1+.14*(a.lv-1));
const artNeed=a=>Math.round(60*Math.pow(1.7,a.lv-1)*(1+.3*(a.g-1)));
function artAgg(){const o={atk:0,def:0,hp:0,cult:0,cr:0,spd:0,skm:0,dr:0,refl:0,undying:0,regen:0,ls:0,hpx:0,pres:0,dodge:0,bk:0,qik:0,spr:0,medheal:0,tribres:0,crd:0,swq:0,triple:0,cdr:0,chainp:0,burn:0,kb:0,stun:0,crush:0,berserk:0,atkspd:0,cultx:0};if(!S)return o;
 for(const c of ARTCK){const a=artOf(S.p.as[c]);if(!a)continue;const T=ART[a.k],m=artMul(a);for(const k in T.st)o[k]+=T.st[k]*m;for(const[lv,k,v]of T.sp)if(a.lv>=lv)o[k]+=v*(['undying','kb','swq','triple'].includes(k)?1:1+.08*(a.g-1))}
 o.dodge=Math.min(.45,o.dodge);o.dr=Math.min(.6,o.dr);o.cdr=Math.min(.5,o.cdr);o.pres=Math.min(.6,o.pres);o.tribres=Math.min(.7,o.tribres);o.atkspd=Math.min(.5,o.atkspd);return o}
function artXp(c,n){if(!S)return;n*=RMx();const a=artOf(S.p.as[c]);if(!a||a.lv>=9)return;a.xp+=n;let up=0;while(a.lv<9&&a.xp>=artNeed(a)){a.xp-=artNeed(a);a.lv++;up=1;const sp=ART[a.k].sp.find(s=>s[0]===a.lv);
  log(`${artName(a)} บรรลุชั้นที่ ${a.lv}${sp?` · ปลุกพลังพิเศษ: ${sp[3]}`:''}`,'gold');toast(`${artName(a)} ชั้น ${a.lv}${sp?' · พลังพิเศษใหม่!':''}`,'gold');
  if(SC&&typeof banner==='function'){banner(`${ARTC[c].s} ชั้น${THNUM[a.lv]}`,sp?sp[3]:artName(a),ARTC[c].c,2.2,1);shock(PL.x,PL.y,ARTC[c].c,2.6,.7,0,5);sparks(PL.x,PL.y,ARTC[c].c,18,1,3)}}
 if(a.lv>=9)a.xp=0;if(up){PS=pst();dirty=1}}
function artSpH(a){return ART[a.k].sp.map(([lv,,,d])=>`<div class="spx ${a.lv>=lv?'on':''}"><i>${lv}</i>${d}</div>`).join('')}
function artStH(a){const m=artMul(a);return Object.entries(ART[a.k].st).map(([k,v])=>`${STN[k]} +${Math.round(v*m*100)}%`).join(' · ')}
function artCard(a,c,eq){const C=ARTC[c];return`<div class="it art ${eq?'on':''}" style="--gc:${GRD[a.g].c}"><span class="g" style="color:${C.c}">${C.g}</span><div><b style="color:${GRD[a.g].c}">${artName(a)} <span class="sub">ชั้น ${a.lv}/9 · ${gN(a)}</span></b><small>${artStH(a)}</small>
 ${a.lv<9?`<div class="bar" style="grid-template-columns:1fr auto"><div class="t"><i style="width:${a.xp/artNeed(a)*100}%;background:${C.c}"></i></div><b>${nf(a.xp)}/${nf(artNeed(a))}</b></div>`:''}${artSpH(a)}</div>
 <div class="bs">${eq?'<span class="sub">ใช้อยู่</span>':`<button class="sbtn" data-a="aeq:${a.id}">ใช้</button>`}${a.lv<9?`<button class="sbtn" data-a="atr:${a.id}" title="ทุ่มทรัพยากรฝึกฝน ได้ประสบการณ์ 35%">ฝึก ${costH(artTrainCost(a))}</button>`:''}${eq?'':`<button class="sbtn warn" data-a="adel:${a.id}" title="ทิ้งเคล็ดวิชานี้">✕</button>`}</div></div>`}
const artTrainCost=a=>({s:Math.round(24*V(pr())*a.g*Math.pow(1.45,a.lv))});
function artsPanel(){const p=S.p;let h=`<h3>ช่องเคล็ดวิชา 3 สาย</h3>`;
 for(const c of ARTCK){const a=artOf(p.as[c]),C=ARTC[c];h+=a?artCard(a,c,1):`<div class="it"><span class="g" style="color:${C.c}">${C.g}</span><div><b>${C.n} · ว่าง</b><small>${C.d} · ซื้อได้ที่หอคัมภีร์</small></div></div>`}
 const rest=p.arts.filter(a=>!ARTCK.some(c=>p.as[c]===a.id));if(rest.length){h+=`<h3>เคล็ดวิชาที่มี (${rest.length})</h3>`;for(const a of rest.sort((x,y)=>ARTCK.indexOf(ART[x.k].c)-ARTCK.indexOf(ART[y.k].c)||y.g-x.g))h+=artCard(a,ART[a.k].c,0)}
 return h}
// ── shops & crafting UI (called from openBld)
let FSEL=1,ASEL=1;
function matShopH(st){const T=cityTier(st);let h=`<h3>วัตถุดิบ · เมืองระดับ${GRD[T].n} ขายถึงระดับ ${T}</h3><div class="shop">`;
 for(let g=1;g<=T;g++)for(const k of['o','h']){const c=matPrice(g);h+=`<div class="it" style="--gc:${GRD[g].c}"><span class="g" style="color:${GRD[g].c}">${k==='o'?'鐵':'藥'}</span><div><b style="color:${GRD[g].c}">${matName(k,g)}</b><small>${k==='o'?'แร่หลอมศาสตรา':'สมุนไพรปรุงยา'} ระดับ${GRD[g].n} · มีอยู่ ${nf(S.mat[k][g]||0)}</small></div><div class="bs"><button class="sbtn hot" data-a="mb:${k}:${g}:1">ซื้อ ${costH({s:c})}</button><button class="sbtn" data-a="mb:${k}:${g}:5">×5</button><button class="sbtn" data-a="qty:mb:${k}:${g}">จำนวน…</button></div></div>`}
 h+=`</div>`;const held=[];for(const k of["o","h"])for(let g=1;g<=22;g++)if(S.mat[k][g]>0)held.push([k,g]);
 if(held.length)h+=`<h3>ขายวัตถุดิบ (ราคา 40%)</h3><div class="shop">${held.map(([k,g])=>`<div class="it"><span class="g" style="color:${GRD[g].c}">${k==='o'?'鐵':'藥'}</span><div><b style="color:${GRD[g].c}">${matName(k,g)} ×${nf(S.mat[k][g])}</b><small>ชิ้นละ ${nf(Math.round(matPrice(g)*.4))} หินวิญญาณ</small></div><div class="bs"><button class="sbtn" data-a="ms:${k}:${g}:1">ขาย 1</button><button class="sbtn" data-a="ms:${k}:${g}:0">ขายหมด</button></div></div>`).join('')}</div>`;
 return h}
function tierSel(cur,cap,key){let h='<div class="tsel">';for(let g=1;g<=10;g++)h+=`<button class="sbtn ${g===cur?'hot':''} ${g>cap?'dis':''}" data-a="${key}:${g}" style="color:${g===cur?'':GRD[g].c}">${g}</button>`;return h+'</div>'}
const FCOST={wpn:4,arm:4,acc:3};
function forgeH(st){const P=S.prof.forge,cityCap=st.own?10:clamp(cityTier(st)+1,1,10),cap=Math.min(cityCap,profCap(P.lv));FSEL=clamp(FSEL,1,cap);const g=FSEL,ch=profChance(P.lv,g);
 let h=`<h3>หลอมศาสตราด้วยตนเอง</h3>${profH('forge')}<p class="note">เตาหลอมที่นี่รับวัตถุดิบได้ถึงระดับ ${cityCap}${st.own?' (อาณาเขตของท่าน)':''} · เลือกระดับวัตถุดิบ:</p>${tierSel(g,cap,'fsel')}
 <p>วัตถุดิบระดับ <b style="color:${GRD[g].c}">${GRD[g].n}</b> · โอกาสสำเร็จ <b>${Math.round(ch*100)}%</b> · ฝีมือยิ่งสูง ของยิ่งดีและมีโอกาสได้ของระดับสูงขึ้นหนึ่งขั้น</p><div class="acts">`;
 for(const s of['wpn','arm','acc']){const ok=hasMat('o',g,FCOST[s])&&S.res.s>=matPrice(g)*2;h+=`<button class="act ${ok?'hot':'dis'}" data-a="forge:${s}"><span class="g">${SLOT[s].g}</span><span><b>หลอม${SLOT[s].n}</b><small>${matH('o',g,FCOST[s])} ${costH({s:matPrice(g)*2})} · มี ${nf(S.mat.o[g]||0)}</small></span></button>`}
 return h+'</div>'}
function doForge(s){const st=here();if(!st)return;const P=S.prof.forge,cityCap=st.own?10:clamp(cityTier(st)+1,1,10),cap=Math.min(cityCap,profCap(P.lv)),g=FSEL;if(g>cap)return;
 if(!hasMat('o',g,FCOST[s])){toast(`${matName('o',g)}ไม่พอ`,'war');return}if(!pay({s:matPrice(g)*2}))return;S.mat.o[g]-=FCOST[s];const ok=R()<profChance(P.lv,g);
 if(!ok){profGain('forge',g,0);toast('หลอมล้มเหลว วัตถุดิบแตกสลาย','war');log(`หลอม${SLOT[s].n}จาก${matName('o',g)}ล้มเหลว`,'war');openBld('smith');return}
 const over=P.lv-profReq(g),mw=R()<.04+.015*over,gg=clamp(g+(mw?1:0),1,10),it=mkItem(gg,s),j=Math.min(1.45,.92+.03*over+R()*.22);for(const k of['pw','gd','hp','sp','bk','cr'])if(it[k])it[k]=+(it[k]*j).toFixed(3);
 it.n=(mw?'สุดยอด':'')+it.n;it.mk=1;it.val=itVal(gg,pr());S.inv.push(it);if(!S.p.eq[s])S.p.eq[s]=it.id;profGain('forge',g,1);
 sparks(PL.x,PL.y,'#ffb04a',26,1,4);shock(PL.x,PL.y,'#ffb04a',2,.5,0,5);toast(`หลอมสำเร็จ: ${it.n} [${gN(it)}]${mw?' ✦ สุดยอดฝีมือ!':''}`,'gold');log(`หลอม${it.n} [${gN(it)}] สำเร็จ · ${itStat(it)}`,'gold');openBld('smith');save()}
function alchH(st,lv){const P=S.prof.alch,cityCap=st.own?10:clamp(cityTier(st)+1,1,10),cap=Math.min(cityCap,profCap(P.lv)),gp=clamp(gOf(Math.max(1,S.p.r)),1,10),R1=Math.min(MAXR,S.p.r+1),gB=clamp(gOf(R1),1,10),need=Math.ceil(R1/2),bOK=lv>=need||st.own;ASEL=clamp(ASEL,1,cap);
 const nH=4+Math.floor(P.lv/4),ch=g=>Math.round(profChance(P.lv,g)*100);
 let h=`${profH('alch')}<p>ยาทะลวงที่ท่านมี: ${Object.entries(S.pill.brk).filter(([,v])=>v>0).map(([k,v])=>`${REALM[k].n} ×${v}`).join(', ')||'ไม่มี'}</p><p class="note">เตาโอสถที่นี่รับสมุนไพรได้ถึงระดับ ${cityCap} · ยาพื้นฐานใช้สมุนไพรระดับตามขอบเขตของท่าน (${GRD[gp].n})</p><div class="acts">
 <button class="act ${gp<=cityCap?'':'dis'}" data-a="alc:heal"><span class="g">丹</span><span><b>ปรุงยาฟื้นโลหิต ×${nH}</b><small>${matH('h',gp,2)} · สำเร็จ ${ch(gp)}%</small></span></button>
 <button class="act ${gp<=cityCap?'':'dis'}" data-a="alc:qi"><span class="g">氣</span><span><b>ปรุงยารวมปราณ ×${1+Math.floor(P.lv/8)}</b><small>${matH('h',gp,3)} ${costH({c:Math.round(3*V(pr()))})} · สำเร็จ ${ch(gp)}%</small></span></button>
 <button class="act wide ${bOK&&gB<=cap?'hot':'dis'}" data-a="alc:brk"><span class="g">破</span><span><b>ปรุงยาทะลวง${REALM[R1].n}</b><small>${!bOK?`หอโอสถต้องระดับ ${need} ขึ้นไป (ที่นี่ระดับ ${lv})`:gB>cap?`ต้องใช้${matName('h',gB)} ซึ่งเกินฝีมือหรือเตาที่นี่`:`${matH('h',gB,5)} ${costH({c:Math.round(15*V(pr())),s:Math.round(40*V(pr()))})} · สำเร็จ ${ch(gB)}% · โอกาสทะลวง +30%`}</small></span></button></div>
 <h3>ยาเสริมเคล็ดวิชา</h3><p class="note">ยิ่งสมุนไพรระดับสูง ยิ่งได้ประสบการณ์เคล็ดวิชามาก · กลืนทันทีที่ปรุงเสร็จ · เลือกระดับสมุนไพร:</p>${tierSel(ASEL,cap,'asel')}<div class="acts">`;
 for(const[c,nm,n2,ore]of[['body','ยาหลอมกายา',3,1],['cult','ยาตรัสรู้ปราณ',4,0],['cmb','ยาโลหิตยุทธ์',3,0]]){const a=artOf(S.p.as[c]);h+=`<button class="act ${a&&a.lv<9?'':'dis'}" data-a="alc:${c}"><span class="g" style="color:${ARTC[c].c}">${ARTC[c].g}</span><span><b>${nm}</b><small>${matH('h',ASEL,n2)}${ore?' '+matH('o',ASEL,1):''}${c==='cmb'?' '+costH({c:Math.round(2*V(2*ASEL-1))}):''} · ${a?`${artName(a)} +${nf(40*ASEL*ASEL)}`:'ยังไม่ได้ใช้เคล็ดวิชา'+ARTC[c].s}</small></span></button>`}
 return h+'</div>'}
function doAlch(v){const st=here();if(!st)return;const P=S.prof.alch,cityCap=st.own?10:clamp(cityTier(st)+1,1,10),cap=Math.min(cityCap,profCap(P.lv)),gp=clamp(gOf(Math.max(1,S.p.r)),1,10);
 const tryC=(g,cost,after,basic)=>{if(g>(basic?cityCap:cap)){toast('ฝีมือหรือเตาโอสถไม่ถึงระดับนี้','war');return}for(const[k,gg,n]of cost.m)if(!hasMat(k,gg,n)){toast(`${matName(k,gg)}ไม่พอ`,'war');return}if(cost.r&&!pay(cost.r))return;for(const[k,gg,n]of cost.m)S.mat[k][gg]-=n;
  const ok=R()<profChance(P.lv,g);profGain('alch',g,ok);if(!ok){toast('ปรุงยาล้มเหลว ตัวยาไหม้เป็นเถ้า','war');openBld('alch');return}after();sparks(PL.x,PL.y,'#7fe8a0',20,1,3);toast('ปรุงยาสำเร็จ','gold');openBld('alch');save()};
 if(v==='heal')tryC(gp,{m:[['h',gp,2]]},()=>{S.pill.heal+=4+Math.floor(P.lv/4)},1);
 else if(v==='qi')tryC(gp,{m:[['h',gp,3]],r:{c:Math.round(3*V(pr()))}},()=>{S.pill.qi+=1+Math.floor(P.lv/8)},1);
 else if(v==='brk'){const R1=Math.min(MAXR,S.p.r+1),gB=clamp(gOf(R1),1,10),need=Math.ceil(R1/2);if((st.b.alch||0)<need&&!st.own){toast('หอโอสถที่นี่ระดับไม่ถึง','war');return}
  tryC(gB,{m:[['h',gB,5]],r:{c:Math.round(15*V(pr())),s:Math.round(40*V(pr()))}},()=>{S.pill.brk[R1]=(S.pill.brk[R1]||0)+1;log(`ปรุงยาทะลวง${REALM[R1].n}สำเร็จ`,'gold')})}
 else{const c=v,a=artOf(S.p.as[c]);if(!a||a.lv>=9){toast('ไม่มีเคล็ดวิชาที่จะเสริม','war');return}const g=ASEL,m=c==='body'?[['h',g,3],['o',g,1]]:c==='cult'?[['h',g,4]]:[['h',g,3]];
  tryC(g,{m,r:c==='cmb'?{c:Math.round(2*V(2*g-1))}:null},()=>{artXp(c,40*g*g)})}}
// sutra hall stock: 3 combat techniques + one art of each line
function sutraStock(st){const r=sR(st),T=cityTier(st),o={};o.techs=[0,1,2].map(()=>{const t=mkTech(clamp(T-(R()<.5?1:0)+(R()<.15?1:0),1,gCap(st)));t.val=Math.round(90*V(r)*t.g);return t});
 o.arts=ARTCK.map(c=>{const a=mkArt(clamp(T-(R()<.4?1:0)+(R()<.12?1:0),1,gCap(st)),st.kind==='sect'&&c==='cult'&&R()<.5?'cult':c);a.val=Math.round(260*V(r)*a.g);return a});return o}
function sutraH(st){const s=stockOf(st,'sutra'),own=st.own,npcSect=st.kind==='sect'&&!own,cc=npcSect,mem=S.p.member===st.id;
 if(npcSect&&!mem)return`<p>หอคัมภีร์ของสำนักเปิดให้เฉพาะศิษย์ในสำนักเท่านั้น</p>`;
 const price=v=>cc?`<span class="cost">คุณูปการ ${Math.round(v)}</span>`:costH({s:Math.round(v*(own?.5:1))});
 let h=`${cc?`<p>คุณูปการของท่าน: <b>${S.p.contrib}</b> · ได้จากภารกิจของสำนัก</p>`:''}<p class="note">หอคัมภีร์ระดับ${GRD[cityTier(st)].n} · สินค้าเปลี่ยนทุกวัน</p><h3>เคล็ดวิชา 3 สาย</h3><div class="shop">`;
 s.arts.forEach((a,i)=>{if(a.sold)return;const C=ARTC[ART[a.k].c];h+=`<div class="it" style="--gc:${GRD[a.g].c}"><span class="g" style="color:${C.c}">${C.g}</span><div><b style="color:${GRD[a.g].c}">${artName(a)}</b><small>${C.n} · ${gN(a)} · ${artStH(a)}</small>${artSpH(a)}</div><div class="bs"><button class="sbtn hot" data-a="ba:${i}">เรียน</button>${price(cc?40*a.g:a.val)}</div></div>`});
 h+=`</div><h3>วิชาต่อสู้ (ใส่ช่อง 1-4)</h3><div class="shop">${s.techs.map((t,i)=>t.sold?'':`<div class="it" style="--gc:${GRD[t.g].c}"><span class="g" style="color:${ELC[t.el]}">${TT[t.t].g}</span><div><b style="color:${GRD[t.g].c}">${techName(t)}</b><small>${gN(t)} · ธาตุ${t.el}${matchEl(t.el)?' (ตรงราก ×1.3)':''} · ${TT[t.t].d} · พลัง ×${techM(t).toFixed(1)}</small></div><div class="bs"><button class="sbtn hot" data-a="bt:${i}">เรียน</button>${price(cc?15*t.g:t.val)}</div></div>`).join('')}</div>`;
 return h}
function learnArt(a){const cp={id:uid(),k:a.k,g:a.g,tr:a.tr,lv:1,xp:0};S.p.arts.push(cp);const c=ART[a.k].c;if(!S.p.as[c])S.p.as[c]=cp.id;PS=pst();log(`ได้รับ${artName(cp)} [${gN(cp)}] (${ARTC[c].n})`,'gold');dirty=1;return cp}
// ── extra actions
function act9(k,v,x,st,n4){switch(k){
 case'mb':{const g=+x,n=+n4||1,c=matPrice(g)*n;if(!st||g>cityTier(st))return;if(!pay({s:c}))return;addMat(v,g,n);toast(`ซื้อ${matName(v,g)} ×${n}`,'');openBld('market');return}
 case'ms':{const g=+x;let n=+n4||0;const have=S.mat[v][g]||0;if(!n)n=have;n=Math.min(n,have);if(n<1)return;S.mat[v][g]-=n;const gain=Math.round(matPrice(g)*.4*n);S.res.s+=gain;toast(`ได้ ${nf(gain)} หินวิญญาณ`,'gold');if(here())openBld('market');dirty=1;return}
 case'fsel':FSEL=+v;openBld('smith');return;case'asel':ASEL=+v;openBld('alch');return;
 case'forge':doForge(v);return;case'alc':doAlch(v);return;
 case'ba':{const s=stockOf(st,'sutra'),a=s.arts[+v];if(!a||a.sold)return;const cc=st.kind==='sect'&&!st.own;if(cc){const c=40*a.g;if(S.p.contrib<c){toast('คุณูปการไม่พอ','war');return}S.p.contrib-=c}else if(!pay({s:Math.round(a.val*(st.own?.5:1))}))return;a.sold=1;learnArt(a);openBld('sutra');return}
 case'aeq':{const a=artOf(+v);if(!a)return;if(ART[a.k].c==='cult'&&typeof bmOn==='function'&&bmOn()){S.bm.on=0;S.bm.prev=null}S.p.as[ART[a.k].c]=a.id;PS=pst();S.p.hp=Math.min(S.p.hp,PS.mhp);toast(`ใช้${artName(a)}`,'');dirty=1;return}
 case'adel':{if(ARTCK.some(c=>S.p.as[c]===+v))return;S.p.arts=S.p.arts.filter(a=>a.id!==+v);dirty=1;return}
 case'atr':{const a=artOf(+v);if(!a||a.lv>=9)return;if(!pay(artTrainCost(a)))return;const c=ART[a.k].c,eq=S.p.as[c]===a.id;if(!eq){const old=S.p.as[c];S.p.as[c]=a.id;artXp(c,artNeed(a)*.35);S.p.as[c]=old}else artXp(c,artNeed(a)*.35);toast(`ฝึก${artName(a)}`,'');dirty=1;return}
 case'qdel':{const q=S.q.find(q=>q.id===+v);if(!q||q.k!=='deliv')return;if(!hasMat(q.mk,q.g,q.n)){toast(`${matName(q.mk,q.g)}ไม่พอ`,'war');return}S.mat[q.mk][q.g]-=q.n;qProg(q,q.n);if(here()&&!ovlOpen){}else if(here())openBoard();return}
 case'map':openMap();return;
 case'avs':{const s=(S.W[SC.w].sites||[]).find(s=>s.id===+v);if(s)avSend(s);closeModal();return}case'avr':avRecall(+v);return;
 case'bmon':{bmToggle();return}
 case'site':{const s=(S.W[SC.w].sites||[]).find(s=>s.id===+v);closeModal();if(s&&S.day>=s.until)goSite(s);return}
 case'evil':closeModal();startMassacre();return;
 case'mvx':{const i=(MVX.indexOf(S.mvx||1)+1)%MVX.length;S.mvx=MVX[i];toast(`ความเร็วเดินทาง ×${S.mvx}`,'');dirty=1;openMenu();return}
 case'purify':purify();return;case'dao':daoOf().focus=v;toast(`หยั่งรู้กฎแห่ง${ELW[v]}`,'');dirty=1;if(inIW()&&document.querySelector('#modal .daog'))openIW();return;case'daow':daoOf().focus='w:'+v;toast(`หยั่งรู้${WAYS.find(w=>w.k===v).n}`,'');dirty=1;if(inIW()&&document.querySelector('#modal .daog'))openIW();return;case'iwopen':iwOpen();return;case'arrb':arrBuy(v,x);return;case'arrp':arrPlace(v);return;case'arrt':arrTake(v);return;case'ogo':goSpace();return;case'ospace':closeModal();leaveStar();return;case'ocinfo':{const s=findStar(v);if(s)openOCore(s)}return;case'oback':closeModal();{const P=S.W.g.plat;goWorld('g',{x:P.x,y:P.y+2.5})}return;case'ostar':{const s=findStar(v);if(s)goStar(s)}return;case'osect':fightOSect(+v);return;case'ocore':{const s=findStar(v),T=OT[s.t];goORift({kind:'core',star:s,L:T.gL,fm:T.fm*1.6,t:s.t,cs:s.cs+1,id:'c'+s.id,name:'รอยแยกลับแห่ง'+s.name})}return;case'orf':{const f=S.O.rf.find(f=>f.id===v);if(f)goORift(f)}return;case'owar':{const s=findStar(v);if(s)goStar(s,{war:1})}return;case'iwup':iwUp();return;case'iwgo':goInner();return;case'iwleave':closeModal();leaveInner();return;case'look':setLook(v,n4!==undefined?n4:x);return;case'lookm':openLook();return;case'ccont':loadCloud();return;case'bcont':{const b=readBak();if(b)boot(b);return}
 case'sex':S.p.sex=S.p.sex==='f'?'m':'f';toast(S.p.sex==='f'?'เปลี่ยนเป็นตัวละครหญิง':'เปลี่ยนเป็นตัวละครชาย','');closeModal();return;
 case'tsex':TSEX=v;document.querySelectorAll('[data-a^="tsex:"]').forEach(b=>b.classList.toggle('hot',b.dataset.a==='tsex:'+v));return;
 }}
let TSEX='m';
// ── quests: delivery & beast-king hunts
const QG={hunt:'獵',herb:'草',dun:'洞',bounty:'懸',deliv:'納',king:'王'};
// ── beast kings: fixed lairs on the overworld, respawn a few days after being slain
function genLairs(w){const D=S.W[w],t=getTerr(w),out=[];for(let k=0;k<14000&&out.length<36;k++){const x=6+Math.floor(R()*(WW-12)),y=6+Math.floor(R()*(WH-12));if(!wWalkT(t,x,y)||!wWalkT(t,x+1,y)||!wWalkT(t,x,y+1))continue;
  if(D.cities.concat(D.sects).some(c=>hyp(c.x-x,c.y-y)<14)||out.some(l=>hyp(l.x-x,l.y-y)<34)||hyp(D.spawn.x-x,D.spawn.y-y)<22)continue;
  const L=clamp(zoneL(w,x,y)+ri(3,6),WD[w].L0,wcap(w)),Ti=Math.floor(R()*FOE[w].length);out.push({id:uid(),x:x+.5,y:y+.5,L,Ti,name:'ราชัน'+FOE[w][Ti].n,until:0})}D.lairs=out;return out}
function lairStep(){if(SC.kind!=='world')return;const D=S.W[SC.w];if(!D.lairs)genLairs(SC.w);for(const l of D.lairs){if(S.day<l.until||hyp(l.x-PL.x,l.y-PL.y)>18||SC.foes.some(e=>e.lair===l.id))continue;
  const T=FOE[SC.w][l.Ti]||FOE[SC.w][0];SC.foes.push(mkFoe(l.L,SC.w,l.x,l.y,{king:1,lair:l.id,name:l.name,T}))}}
function kingDown(e){const D=S.W[SC.w],l=D.lairs&&D.lairs.find(l=>l.id===e.lair);if(l)l.until=S.day+ri(3,6);const[r]=rsOf(e.L),g=matTier(e.L),got=[];
 const st=Math.round(80*V(r)*(.8+R()*.4));S.res.s+=st;got.push(`หินวิญญาณ ${nf(st)}`);const n1=ri(3,6),n2=ri(2,5);addMat('o',g,n1);addMat('h',g,n2);got.push(`${matName('o',g)} ×${n1}`,`${matName('h',g)} ×${n2}`);
 if(R()<.6){const it=mkItem(clamp(g+(R()<.25?1:0),1,10));it.val=itVal(it.g,r);S.inv.push(it);got.push(`${it.n} [${gN(it)}]`)}
 if(R()<.35){const a=learnArt(mkArt(clamp(g,1,10),pick(ARTCK)));got.push(artName(a))}
 S.res.c+=Math.round(10*V(r));for(const q of S.q)if(q.k==='king'&&q.w===SC.w)qProg(q,1);
 banner('ปราบราชันอสูร',e.name,'#ff6a4a',2.6,1);log(`ปราบ${e.name} (${rName(e.r,e.s)}) · ${got.join(', ')}`,'gold');toast('ได้รับ '+got.slice(1).join(', '),'gold');save()}
function drawLair(o,t){const X=sx(o.x),Y=sy(o.y),z=TZ(),dead=S.day<o.ref.until;ctx.save();ctx.globalAlpha=dead?.35:.6+.15*Math.sin(t*3);ctx.fillStyle='#2a0806';ctx.beginPath();ctx.ellipse(X,Y,1.6*z,.8*z,0,0,6.28);ctx.fill();
 ctx.strokeStyle=dead?'#6a4a40':'#ff4a3a';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(X,Y,1.6*z,.8*z,0,0,6.28);ctx.stroke();for(let i=0;i<5;i++){const a=i*1.256+t*.3;ctx.fillStyle='#e8dcc8';ctx.fillRect(X+Math.cos(a)*1.2*z-2,Y+Math.sin(a)*.6*z-2,4,3)}ctx.restore();
 label(dead?`รังร้าง · ราชันจะกลับมาวันที่ ${o.ref.until}`:`รัง${o.ref.name} · ${rShort(...rsOf(o.ref.L))}`,o.x,o.y-1.2,dead?'#a09080':'#ff8a78',11,1)}
// ── demonic path: slaughter the townsfolk until the lord comes out to face you
function canMassacre(){const st=here();return st&&!st.own&&(SC.kind==='city'||SC.kind==='sect')&&!SC.massacre&&S.p.r>=1}
function askMassacre(){const st=here();if(!canMassacre())return;const t=st.kind==='city'?'เจ้าเมือง':'เจ้าสำนัก';
 modal(headH('魔','เดินวิถีมาร?',`บุกสังหาร${st.name}`,'#7a1020')+`<p>ท่านกำลังจะลงมือสังหารผู้คนใน${st.name} เมื่อเข่นฆ่าได้มากพอ <b>${t} ${esc(st.lord.name)}</b> (${rName(st.lord.r,st.lord.s)} · ${dangerH(st.lord.r,st.lord.s)}) จะออกมาเผชิญหน้า หากสังหารได้ ท่านจะยึด${st.name}ไว้ด้วยกำลัง</p>
 ${lordAsleep(st)?`<p style="color:#9fb4ff">☾ ยามวิกาล ${t}หลับใหล · ทหารเฝ้ายามเหลือน้อย และ${t}จะออกมาอย่างงัวเงีย อ่อนแอลง</p>`:''}<p class="warnt">วิถีมาร: บาปกรรมเพิ่มขึ้น ทัณฑ์สวรรค์รุนแรงขึ้น ชื่อเสียงทุกแห่งใน${WD[st.w].n}ลดลง และทหารทั้งเมืองจะรุมโจมตี</p><div class="grid2"><button class="go" style="background:#7a1020" data-a="evil">ลงมือ</button><button class="go" style="background:var(--tablet-2);color:var(--text)" data-a="close">ยั้งมือ</button></div>`)}
function startMassacre(){const st=here();if(!canMassacre())return;const city=st.kind==='city',L=st.L;SC.massacre={k:0,need:0,out:0,sleep:lordAsleep(st)};if(S.p.last===st.id){const o=S.visited.map(findSt).find(s=>s&&s!==st&&s.w===st.w);S.p.last=o?o.id:S.W[st.w].cities.find(c=>c!==st).id}
 for(const n of SC.npcs){const g=!!n.guard;SC.foes.push(mkFoe(clamp(g?L:L-8,1,wcap(SC.w)),SC.w,n.x,n.y,{civ:g?0:1,aggro:g,name:n.name,robe:n.robe,T:{n:n.name,sp:'man',hum:1,hp:g?1.2:.5,at:g?1:.4,df:g?1.2:.5}}));SC.massacre.need++}
 SC.npcs=[];for(let i=0;i<(SC.massacre.sleep?2:5);i++){const p=nearWalk(SC,SC.W/2+(R()-.5)*6,SC.H-5);SC.foes.push(mkFoe(clamp(L+1,1,wcap(SC.w)),SC.w,p.x,p.y,{aggro:1,name:city?'ทหารรักษาเมือง':'ศิษย์พิทักษ์สำนัก',robe:city?'#4a4a5a':rCol(Math.max(1,rsOf(L)[0])),T:{n:'ทหาร',sp:'man',hum:1,hp:1.3,at:1.1,df:1.2,rng:i%2}}))}
 SC.massacre.need=Math.max(6,Math.ceil(SC.massacre.need*.6));S.p.karma=(S.p.karma||0)+5;st.rep=0;for(const o of allSt())if(o.w===st.w&&!o.own&&o!==st)o.rep=Math.max(0,o.rep-8);
 shake(6);fxAdd({layer:'s',T:1.2,draw(f,p){ctx.globalAlpha=(1-p)*.45;ctx.fillStyle='#600010';ctx.fillRect(0,0,cw,ch);ctx.globalAlpha=1}});banner('วิถีมาร',`สังหารให้ได้ ${SC.massacre.need} คน แล้ว${city?'เจ้าเมือง':'เจ้าสำนัก'}จะออกมา`,'#ff3a4a',2.6,1,1);
 log(`ท่านลงมือสังหารหมู่ใน${st.name} ผู้คนแตกตื่นหนีตาย`,'war')}
function massacreKill(e){const M=SC.massacre;if(!M||e.lord)return;M.k++;S.p.karma=(S.p.karma||0)+(e.civ?1:2);
 if(!M.out&&M.k>=M.need){M.out=1;const st=here(),b=SC.blds.find(b=>b.k==='mansion'||b.k==='hall'),x=b?b.x+b.w/2:SC.W/2,y=b?b.y+b.h+1.2:10,t=st.kind==='city'?'เจ้าเมือง':'เจ้าสำนัก';
  SC.foes.push(mkFoe(Lof(st.lord.r,st.lord.s),SC.w,x,y,{lord:1,aggro:1,name:st.lord.name,robe:rCol(st.lord.r),T:{n:st.lord.name,sp:'man',hum:1,hp:1.1,at:1.15,df:1.1}}));if(M.sleep){const L=SC.foes[SC.foes.length-1];L.hp*=.75;L.mhp*=.75;L.atk*=.8}pillar(x,y,rCol(st.lord.r),1.6,.9);shock(x,y,rCol(st.lord.r),4,.8,0,8);shake(7);
  banner(`${t}ปรากฏตัว`,`${st.lord.name} · ${rName(st.lord.r,st.lord.s)}${M.sleep?' · งัวเงียจากการหลับใหล':''}`,'#ff6a4a',2.6,1,1);toast(`"บังอาจ! ผู้ใดกล้าเข่นฆ่าคนของข้า!"`,'war')}}
function massacreWin(e){const st=here();if(!st)return;const t=st.kind==='city'?'เจ้าเมือง':'เจ้าสำนัก';S.p.karma=(S.p.karma||0)+20;takeOver(st);st.rep=30;st.evil=1;
 for(const f of SC.foes)if(!f.dead){f.dead=true}SC.massacre=null;banner(`ยึด${st.name}`,`ด้วยวิถีมาร · ท่านคือ${t}คนใหม่`,'#ff3a4a',3,0,1);log(`สังหาร${e.name}และยึด${st.name}ด้วยกำลัง · บาปกรรม ${S.p.karma}`,'war');
 if(R()<.45||!S.p.arts.some(a=>a.k==='demon')){const a=learnArt(mkArt(clamp(gOf(S.p.r),1,10),'cult','demon'));toast(`พบ${artName(a)}ในคลังของ${t}`,'war')}
 setTimeout(()=>goSettle(st,`${t}${st.name}`),1400);save()}
const karmaTrib=()=>1+Math.min(.5,(S.p.karma||0)*.004);
// ── full world map (M / tap the minimap)
function openMap(){if(!SC||SC.kind!=='world'){toast('แผนที่โลกเปิดได้เมื่ออยู่บนแผนที่โลก','');return}const D=S.W[SC.w];
 modal(headH('圖',`แผนที่${WD[SC.w].n}`,'แตะเมือง สำนัก หรือจุดใดก็ได้เพื่อเดินทางไปอัตโนมัติ','#3a6a5a')+`<canvas id="bigmap" style="width:100%;aspect-ratio:${SC.W}/${SC.H};border-radius:6px;border:1px solid var(--line);cursor:crosshair;image-rendering:pixelated"></canvas>
 <p class="note"><span style="color:#ffd27a">■</span> เมือง <span style="color:#c39bff">■</span> สำนัก <span style="color:#7fe0a0">■</span> ของท่าน <span style="color:#ff8a5a">■</span> ถ้ำ/มิติลับ <span style="color:#7ad0ff">■</span> มิติลับกลางทะเล <span style="color:#ff3a3a">■</span> รังราชันอสูร <span style="color:#ffb04a">■</span> เหมืองแร่ <span style="color:#7fe07a">■</span> หุบสมุนไพร <span style="color:#7fe8ff">■</span> บ่อหินวิญญาณ <span style="color:#fff">■</span> แท่นเหินฟ้า <span style="color:#fff7a8">■</span> ถ้ำต้นกำเนิดโกลาหล ${S.rum&&S.rum.wsp?'<span style="color:#cfe6ff">■</span> วังลับโบราณ ':''}${S.rum&&S.rum.dt?'<span style="color:#ff3a5a">■</span> ค่ายกลทมิฬ ':''}${S.rum&&S.rum.dta?'<span style="color:#b08aff">■</span> ค่ายกลฝึกฝนทมิฬ':''}</p>`,true);
 const c=$('#bigmap'),r=c.getBoundingClientRect(),k=Math.max(1,DPR);c.width=Math.round(r.width*k);c.height=Math.round(r.width*SC.H/SC.W*k);const g=c.getContext('2d'),s=c.width/SC.W;const k2=c.width/560;g.imageSmoothingEnabled=false;g.drawImage(SC.ov,0,0,c.width,c.height);
 g.textAlign='center';g.textBaseline='middle';g.textBaseline='bottom';g.font=`${Math.round(9*k2)}px Anuphan, sans-serif`;
 const dot=(x,y,col,rr)=>{g.fillStyle=col;g.fillRect(x*s-rr,y*s-rr,rr*2,rr*2);g.strokeStyle='#000';g.lineWidth=1;g.strokeRect(x*s-rr,y*s-rr,rr*2,rr*2)};
 for(const d of D.duns)dot(d.x,d.y,d.sea?'#7ad0ff':d.kind==='rift'?'#c39bff':'#ff8a5a',2*k2);for(const l of D.lairs||[])dot(l.x,l.y,S.day<l.until?'#6a4a40':'#ff3a3a',2.5*k2);for(const s of D.sites||[])dot(s.x,s.y,S.day<s.until?'#4a5a58':SITE[s.kind].c,2.2*k2);dot(D.plat.x,D.plat.y,'#fff',3*k2);if(typeof xMapDots==='function')xMapDots(D,dot,k2);
 for(const st of D.cities.concat(D.sects)){const col=st.own?'#7fe0a0':st.kind==='city'?'#ffd27a':'#c39bff';dot(st.x,st.y,col,(st.kind==="city"?3:2.5)*k2);if(!st.own&&!S.visited.includes(st.id))continue;g.lineWidth=3;g.strokeStyle='rgba(0,0,0,.8)';g.strokeText(st.name.replace(/^เมือง/,''),st.x*s,st.y*s-4*k2);g.fillStyle=col;g.fillText(st.name.replace(/^เมือง/,''),st.x*s,st.y*s-4*k2)}
 for(const q of S.q)if(q.k==='bounty'&&q.w===SC.w){g.strokeStyle='#ff4a3a';g.lineWidth=2*k2;g.beginPath();g.arc(q.x*s,q.y*s,6*k2,0,6.28);g.stroke()}
 g.textBaseline='middle';const G=geo(SC.w);for(const m of G.cont){const big=Math.round(15*k2);g.font=`700 ${big}px Anuphan, sans-serif`;g.lineWidth=4;g.strokeStyle='rgba(0,0,0,.55)';g.fillStyle='rgba(255,246,220,.85)';const lab=m.name,X=m.x*s,Y=(m.y-m.ry*.9)*s;g.strokeText(lab,X,Y);g.fillText(lab,X,Y);g.font=`${Math.round(10*k2)}px Anuphan, sans-serif`;const L2=mapLvLab(m.a,m.b,SC.w);g.strokeText(L2,X,Y+big);g.fillStyle=rCol(rsOf(m.b)[0]);g.fillText(L2,X,Y+big)}
 
 g.fillStyle='#fff';g.beginPath();g.arc(PL.x*s,PL.y*s,4.5*k2,0,6.28);g.fill();g.strokeStyle='#e2533f';g.lineWidth=2*k2;g.stroke();
 c.onclick=ev=>{const b=c.getBoundingClientRect(),x=(ev.clientX-b.left)/b.width*SC.W,y=(ev.clientY-b.top)/b.height*SC.H;let best=null,bd=14*SC.W/b.width;for(const o of SC.objs){const d=hyp(o.x-x,o.y-y);if(d<bd&&(o.k==='city'||o.k==='sect'||o.k==='dun'||o.k==='plat'||o.k==='site')){bd=d;best=o}}
  let tx=x,ty=y;if(best){tx=best.x;ty=best.y+(best.k==='city'?2.6:best.k==='sect'?2.2:1.2)}else if(!walkable(SC,x,y)){toast('ไปที่นั่นไม่ได้','war');return}
  closeModal();PL.target=null;PL.pend=best;PL.med=false;PL.dest={x:tx,y:ty};PL.path=findPath(SC,PL.x,PL.y,tx,ty,400000);toast(best?`เดินทางไป${best.ref&&best.ref.name?best.ref.name:'แท่นเหินฟ้า'}`:'เดินทางไปยังจุดหมาย','')}}
// ── migrating older saves onto the continent map: owned / favoured settlements are carried to new ones of similar level
function migrateMap(){const old=S.W;S.W={};const wv=S.p.where||{};
 for(const w of WS){if(!old[w])continue;delete TERR[w];delete WSC[w];genWorld(w);const D=S.W[w],O=old[w],used=new Set();
  const move=(os,ns)=>{for(const st of os){if(st.founded||!(st.own||st.rep||st.evil||st.id===S.p.member||st.id===S.p.last))continue;let best=null,bd=1e9;
   for(const n of ns){if(used.has(n))continue;const d=Math.abs(n.L-st.L)+(n.ci?.5:0);if(d<bd){bd=d;best=n}}if(!best)continue;used.add(best);best.id=st.id;
   for(const k of['own','rep','disc','evil'])if(st[k]!==undefined)best[k]=st[k];if(st.own){best.b=st.b;best.lord=st.lord;best.name=st.name}}};
  move(O.cities,D.cities);move(O.sects,D.sects);
  const f=O.sects.find(s=>s.founded);if(f){const t=getTerrRaw(w);let near=D.cities.slice().sort((a,b)=>Math.abs(a.L-f.L)-Math.abs(b.L-f.L))[0],best=null;
   for(let k=0;k<3000&&!best;k++){const a=R()*6.28,d=20+R()*40,x=Math.floor(near.x+Math.cos(a)*d),y=Math.floor(near.y+Math.sin(a)*d);if(wWalkT(t,x,y)&&wWalkT(t,x+1,y)&&wWalkT(t,x,y+1)&&D.cities.concat(D.sects).every(c=>hyp(c.x-x,c.y-y)>16))best={x:x+.5,y:y+.5}}
   if(best){f.x=best.x;f.y=best.y}else{f.x=near.x+8;f.y=near.y}f.ci=near.ci;D.sects.push(f)}
  delete TERR[w];delete WSC[w];D.lairs=null;D.sites=null}
 S.q=S.q.filter(q=>q.k!=='bounty'&&q.k!=='king'&&(!q.sid||findSt(q.sid)));S.raids=(S.raids||[]).filter(r=>findSt(r.sid));S.av=[];S.visited=(S.visited||[]).filter(id=>findSt(id));
 if(S.p.member&&!findSt(S.p.member))S.p.member=0;S.mapv=3;
 const c=findSt(S.p.last)||findSt(wv.id)||S.W.m.cities[0];if(wv.k==='world'||!findSt(wv.id))S.p.where={k:c.kind,id:c.id,w:c.w};
 log('โลกขยายเป็นหลายทวีปกลางมหาสมุทร · เมืองและสำนักย้ายที่ตั้งใหม่ อาณาเขตของท่านยังคงอยู่ · ถึงขั้นแก่นทองจะเหาะข้ามทะเลได้','gold')}
function upgradeSave(st){st.mat=st.mat||{o:[0,0,0,0,0,0,0,0,0],h:[0,0,0,0,0,0,0,0,0]};st.prof=st.prof||{alch:{lv:1,xp:0},forge:{lv:1,xp:0}};const p=st.p;p.sex=p.sex||'m';p.karma=p.karma||0;
 if(!p.arts){p.arts=[];p.as={body:0,cult:0,cmb:0};const ks=['dragonh','yinyang','cloud','starc','flame','chaos'];for(const m of p.mans||[]){const k=/พื้นฐาน/.test(m.n)?'basic':ks[Math.min(ks.length-1,Math.floor((m.g-1)/1.3))];const a={id:m.id,k,g:m.g,lv:1,xp:0};p.arts.push(a);if(m.id===p.man)p.as.cult=a.id}
  if(!p.as.cult&&p.arts[0])p.as.cult=p.arts[0].id;if(!p.arts.length){const a={id:uid(),k:'basic',g:1,lv:1,xp:0};p.arts.push(a);p.as.cult=a.id}}}
// ── new combat techniques
function castNew2(ty,t,m,el,col,tg,dx,dy){if(TT[ty]&&TT[ty].x3){castNew3(ty,t,m,el,col,tg,dx,dy);return}const x=tg?tg.x:PL.x+dx*3.5,y=tg?tg.y:PL.y+dy*3.5;
 if(ty==='spike'){const hit=new Set();for(let i=1;i<=14;i++){const px=PL.x+dx*i*.5,py=PL.y+dy*i*.5;fxAdd({layer:'a',T:.6,delay:i*.035,x:px,y:py,s:.7+R()*.5,upd(f){if(f.done)return;f.done=1;for(const e of SC.foes)if(!e.dead&&!hit.has(e)&&hyp(e.x-f.x,e.y-f.y)<1){hit.add(e);hurtFoe(e,m,el);e.stun=Math.max(e.stun||0,.4)}if(i%3===0)sparks(f.x,f.y,'#c8b48a',3,1,2)},draw(f,p){drawSpike(f.x,f.y,p,f.s,col)}})}shake(3)}
 else if(ty==='frost'){fxAdd({layer:'g',T:1.4,x:PL.x,y:PL.y,draw(f,p){const X=sx(f.x),Y=sy(f.y),r=3.5*TZ()*Math.min(1,p*4);ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.5*(1-p);const g=ctx.createRadialGradient(X,Y,0,X,Y,r);g.addColorStop(0,'#ffffff');g.addColorStop(.5,'#9fe0ff');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(X,Y,r,r*.5,0,0,6.28);ctx.fill();
   ctx.globalAlpha=.9*(1-p);ctx.strokeStyle='#dff6ff';ctx.lineWidth=2;for(let i=0;i<10;i++){const a=i*.628;ctx.beginPath();ctx.moveTo(X,Y);ctx.lineTo(X+Math.cos(a)*r,Y+Math.sin(a)*r*.5);ctx.stroke()}ctx.restore()}});
  shock(PL.x,PL.y,'#bfefff',3.8,.6,0,8);for(let i=0;i<16;i++){const a=i/16*6.28;fxAdd({layer:'a',T:2.6,x:PL.x+Math.cos(a)*(1.2+R()*2),y:PL.y+Math.sin(a)*(1+R()*1.4),s:.5+R()*.6,draw(f,p){drawShard(f.x,f.y,p,f.s)}})}
  for(const e of SC.foes)if(!e.dead&&hyp(e.x-PL.x,e.y-PL.y)<3.5){hurtFoe(e,m,el);e.stun=Math.max(e.stun||0,e.boss||e.lord||e.king?1:2.5);e.frozen=e.stun}shake(4)}
 else if(ty==='wind'){for(let i=-3;i<=3;i++){const a=i*.2,c=Math.cos(a),s=Math.sin(a);SC.proj.push({x:PL.x,y:PL.y-.3,vx:(dx*c-dy*s)*11,vy:(dx*s+dy*c)*11,life:.75,m,el,c:'#9ff0d0',mine:1,hit:new Set(),pierce:3,wind:1})}sparks(PL.x,PL.y,'#9ff0d0',10,0,3)}
 else if(ty==='meteor'){fxAdd({layer:'g',T:1.2,x,y,draw(f,p){const X=sx(f.x),Y=sy(f.y),r=4*TZ();ctx.globalAlpha=.25+.35*p;ctx.strokeStyle='#ff5a2a';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(X,Y,r,r*.5,0,0,6.28);ctx.stroke();ctx.fillStyle='rgba(255,90,40,.18)';ctx.beginPath();ctx.ellipse(X,Y,r*p,r*.5*p,0,0,6.28);ctx.fill();ctx.globalAlpha=1}});
  fxAdd({layer:'a',T:1.2,x,y,draw(f,p){drawMeteor(f.x,f.y,p)},end(f){aoe(f.x,f.y,4,m,el);for(const e of SC.foes)if(!e.dead&&hyp(e.x-f.x,e.y-f.y)<4)e.burn={t:3,d:PS.atk*m*.06};shake(14);shock(f.x,f.y,'#ffffff',4.5,.5,0,12);shock(f.x,f.y,'#ff7a3a',6,.9,.08,8);pillar(f.x,f.y,'#ff8a3a',.7,1);sparks(f.x,f.y,'#ff9a3a',50,1,7);
   fxAdd({layer:'s',T:.5,draw(g,q){ctx.globalAlpha=(1-q)*.35;ctx.fillStyle='#ffb070';ctx.fillRect(0,0,cw,ch);ctx.globalAlpha=1}})}})}
 else if(ty==='clone'){const cl=[0,1,2].map(i=>({x:PL.x+Math.cos(i*2.1)*1.2,y:PL.y+Math.sin(i*2.1)*.8,cd:i*.2,fl:false,tg:null}));for(const c of cl)sparks(c.x,c.y,'#b9a0ff',8,1,2);
  fxAdd({layer:'a',T:6,cl,upd(f,dt){for(const c of f.cl){c.cd-=dt;if(!c.tg||c.tg.dead){let b=null,bd=8;for(const e of SC.foes){if(e.dead)continue;const d=hyp(e.x-PL.x,e.y-PL.y);if(d<bd){bd=d;b=e}}c.tg=b}
    const tx=c.tg?c.tg.x-.7*(c.tg.x>c.x?1:-1):PL.x+(c===f.cl[0]?-1.2:c===f.cl[1]?1.2:0),ty=c.tg?c.tg.y:PL.y+(c===f.cl[2]?1:-.4),ddx=tx-c.x,ddy=ty-c.y,d=hyp(ddx,ddy);if(d>.15){const sp=Math.min(d,9*dt);c.x+=ddx/d*sp;c.y+=ddy/d*sp;c.fl=ddx<0}
    if(c.tg&&hyp(c.tg.x-c.x,c.tg.y-c.y)<1.3&&c.cd<=0){c.cd=.55;c.sw=.15;hurtFoe(c.tg,m,el);sparks(c.tg.x,c.tg.y,'#b9a0ff',4,0,2)}c.sw=(c.sw||0)-dt}},
   draw(f,p,tt){for(const c of f.cl){const a=(p<.06?p/.06:p>.92?(1-p)/.08:1)*.6;ctx.save();ctx.globalCompositeOperation='lighter';glowDot(sx(c.x),sy(c.y)-7*cam.z,9*cam.z,'#8a6aff',a*.6);ctx.restore();drawSpr(humSpr('#2a1a5a','#b9a0ff','#0a0618',Math.floor(tt*8)%2,heroSty()),c.x,c.y+.35,.5,c.fl,a);
    if(c.sw>0){ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=c.sw*5;ctx.strokeStyle='#d8c8ff';ctx.lineWidth=3;ctx.beginPath();ctx.arc(sx(c.x),sy(c.y)-3*cam.z,1.2*TZ(),c.fl?2.2:-1,c.fl?4.2:1);ctx.stroke();ctx.restore()}}},end(f){for(const c of f.cl)sparks(c.x,c.y,'#b9a0ff',10,1,2)}})}
 else if(ty==='bell'){const v=TT.bell.v*(1+.08*(t.g-1));S.p.shield=PS.mhp*v;S.p.shieldT=S.t+10;S.p.shM=m||2;S.p.shEl=el;shock(PL.x,PL.y,'#ffd27a',2,.5,0,6);sparks(PL.x,PL.y,'#ffe8a3',16,1,3);banner('ระฆังทองครอบกาย',`ดูดซับ ${nf(S.p.shield)}`,'#ffd27a',1.4,1)}}
function bellBreak(){const p=S.p;p.shield=0;p.shieldT=0;aoe(PL.x,PL.y,3,(p.shM||2)*1.4,p.shEl);shock(PL.x,PL.y,'#ffd27a',3.4,.6,0,9);sparks(PL.x,PL.y,'#ffe8a3',30,0,5);shake(6)}
function drawSpike(x,y,p,s,c){const X=sx(x),Y=sy(y),z=TZ(),h=(p<.25?p/.25:p>.7?(1-p)/.3:1)*1.6*s*z,w=.32*s*z;if(h<=0)return;ctx.fillStyle='#8a7a62';ctx.beginPath();ctx.moveTo(X-w,Y);ctx.lineTo(X,Y-h);ctx.lineTo(X+w,Y);ctx.fill();ctx.fillStyle='#c8b48a';ctx.beginPath();ctx.moveTo(X-w,Y);ctx.lineTo(X,Y-h);ctx.lineTo(X-w*.1,Y);ctx.fill();
 ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.4*(1-p);ctx.strokeStyle=c;ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(X-w,Y);ctx.lineTo(X,Y-h);ctx.lineTo(X+w,Y);ctx.stroke();ctx.restore()}
function drawShard(x,y,p,s){const X=sx(x),Y=sy(y),z=TZ(),h=(p<.12?p/.12:p>.8?(1-p)/.2:1)*1.1*s*z,w=.25*s*z;if(h<=0)return;ctx.globalAlpha=.85;ctx.fillStyle='#bfefff';ctx.beginPath();ctx.moveTo(X-w,Y);ctx.lineTo(X-w*.2,Y-h);ctx.lineTo(X+w,Y);ctx.fill();ctx.fillStyle='#ffffff';ctx.beginPath();ctx.moveTo(X-w*.6,Y);ctx.lineTo(X-w*.2,Y-h);ctx.lineTo(X-w*.1,Y);ctx.fill();ctx.globalAlpha=1}
function drawMeteor(x,y,p){const z=TZ(),e=p*p,sx0=sx(x)+cw*.5*(1-e),sy0=sy(y)-ch*.9*(1-e),r=(.6+e*.6)*z;ctx.save();ctx.globalCompositeOperation='lighter';
 for(let i=6;i>=0;i--){const q=Math.max(0,e-i*.04),X=sx(x)+cw*.5*(1-q),Y=sy(y)-ch*.9*(1-q);glowDot(X,Y,r*(1.8-i*.15),i?'#ff6a2a':'#ffd08a',.5-i*.05)}glowDot(sx0,sy0,r*2.6,'#ff9a3a',.9);ctx.fillStyle='#fff2c0';ctx.beginPath();ctx.arc(sx0,sy0,r*.6,0,6.28);ctx.fill();ctx.restore()}
function drawExtraMe(t){const p=S.p;if(p.shield>0){const X=sx(PL.x),Y=sy(PL.y),z=TZ(),a=.55+.15*Math.sin(t*5);ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=a;ctx.strokeStyle='#ffd27a';ctx.lineWidth=2;
  ctx.beginPath();ctx.moveTo(X-1.1*z,Y);ctx.quadraticCurveTo(X-1.2*z,Y-2*z,X,Y-2.6*z);ctx.quadraticCurveTo(X+1.2*z,Y-2*z,X+1.1*z,Y);ctx.closePath();ctx.stroke();ctx.globalAlpha=a*.25;ctx.fillStyle='#ffd27a';ctx.fill();
  ctx.globalAlpha=a;ctx.font=`${Math.round(z*.7)}px serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#fff3c0';ctx.fillText('卍',X,Y-1.4*z);ctx.restore()}
 if(p.karma>=40){ctx.save();ctx.globalCompositeOperation='lighter';glowDot(sx(PL.x),sy(PL.y)-4*cam.z,10*cam.z,'#a0102a',.25+.08*Math.sin(t*4));ctx.restore()}}
// ── resource sites: mines, herb valleys and spirit-stone springs on the overworld; guardians must fall before the nodes can be harvested
const SITE={origin:{n:['ถ้ำต้นกำเนิดโกลาหล'],g:'源',c:'#fff7a8',d:'ทรัพยากรล้ำค่าทุกชนิด'},mine:{n:['เหมืองแร่วิญญาณ','เหมืองเหล็กโบราณ','ถ้ำผลึกแร่'],g:'鑛',c:'#ffb04a',d:'แร่หลอมศาสตรา'},herb:{n:['หุบสมุนไพรวิญญาณ','สวนโอสถร้าง','ป่าโสมพันปี'],g:'藥',c:'#7fe07a',d:'สมุนไพรปรุงยา'},vein:{n:['บ่อหินวิญญาณ','สายแร่ปราณ','ธารหินวิญญาณ'],g:'靈',c:'#7fe8ff',d:'หินวิญญาณ แร่ และสมุนไพรปะปน'}};
function genSites(w){const D=S.W[w],t=getTerr(w),out=[];const ks=['mine','herb','vein'];for(let k=0;k<20000&&out.length<66;k++){const x=6+Math.floor(R()*(WW-12)),y=6+Math.floor(R()*(WH-12));if(!wWalkT(t,x,y)||!wWalkT(t,x,y+1))continue;
  if(D.cities.concat(D.sects).some(c=>hyp(c.x-x,c.y-y)<10)||out.concat(D.lairs||[]).some(l=>hyp(l.x-x,l.y-y)<18)||D.duns.some(d=>hyp(d.x-x,d.y-y)<6))continue;
  const kind=ks[out.length%3],L=clamp(zoneL(w,x,y)+ri(0,3),WD[w].L0,wcap(w));out.push({id:uid(),w,x:x+.5,y:y+.5,L,kind,site:1,name:pick(SITE[kind].n),until:0,cs:(Math.random()*1e9)|0})}D.sites=out;return out}
function openSite(s){if(s.kind==='origin'){openOrigin(s);return}const K=SITE[s.kind],[r,ss]=rsOf(s.L+2),g=matTier(s.L);if(S.day<s.until){modal(headH(K.g,s.name,'ถูกเก็บเกี่ยวไปหมดแล้ว',K.c)+`<p>ทรัพยากรที่นี่กำลังฟื้นตัว จะกลับมาอุดมสมบูรณ์อีกครั้งในวันที่ <b>${s.until}</b></p>${S.p.r>=AV_R?`<button class="go" style="background:#6a4ad0;color:#fff" data-a="avs:${s.id}">分 ส่งร่างแยกมาประจำ (${avList().length}/${avMax()})</button>`:''}`);return}
 modal(headH(K.g,s.name,`แหล่ง${K.d} · ระดับ${GRD[g].n}`,K.c)+`<p>ภายในเต็มไปด้วย${K.d}ระดับ <b style="color:${GRD[g].c}">${GRD[g].n}</b> (${s.kind==='herb'?matName('h',g):s.kind==='mine'?matName('o',g):'หินวิญญาณ '+matName('o',g)+' '+matName('h',g)}) แต่มีอสูรรักษาการณ์ และ<b>ผู้เฝ้า</b>ระดับ <b style="color:${rCol(r)}">${rName(r,ss)}</b> · ${dangerH(r,ss)}</p><p class="note">ต้องสังหารผู้เฝ้าก่อนจึงจะเก็บทรัพยากรได้ · เก็บแล้วแหล่งจะฟื้นตัวในอีก 3-5 วัน</p><button class="go" data-a="site:${s.id}">บุกเข้าไป</button>${S.p.r>=AV_R?`<button class="go" style="background:#6a4ad0;color:#fff" data-a="avs:${s.id}">分 ส่งร่างแยกมาประจำ (${avList().length}/${avMax()})</button>`:`<p class="note">ถึงขอบเขต${REALM[AV_R].n}แล้วจะส่งร่างแยกมาเก็บทรัพยากรที่นี่ทุกวันได้</p>`}`)}
function goSite(s){const K=SITE[s.kind],org=s.kind==='origin';if(org&&S.day<s.until){goOriginCalm(s);return}loading(s.name,`แหล่ง${K.d} · ผู้เฝ้า ${rName(...rsOf(s.L+2))}`,()=>{const sc=dunScene(s);sc.site=s;for(const p of sc.spawnAt||[])sc.foes.push(mkFoe(clamp(s.L+ri(-2,1),1,wcap(s.w)),s.w,p.x,p.y));
 const T=s.kind==='herb'?FOE[s.w].find(f=>f.sp==='snake')||FOE[s.w][0]:s.kind==='mine'?FOE[s.w].find(f=>f.sp==='ape')||FOE[s.w][0]:FOE[s.w].find(f=>f.sp==='wolf')||FOE[s.w][0];
 sc.foes.push(mkFoe(clamp(s.L+2,1,wcap(s.w)),s.w,sc.bossAt.x,sc.bossAt.y,{boss:1,T:org?{n:'อสูรโกลาหลบรรพกาล',sp:'ape',pal:['#fff0a0','#6a3aa0'],hp:2,at:1.3,df:1.4}:T,name:org?'อสูรโกลาหลผู้เฝ้าบ่อ':'ผู้เฝ้า'+s.name}));
 const fl=[];for(let i=0;i<sc.W*sc.H;i++)if(sc.walk[i]&&hyp(i%sc.W-sc.start.x,((i/sc.W)|0)-sc.start.y)>4)fl.push(i);const n=org?70:26+ri(0,8);
 for(let k=0;k<n&&fl.length;k++){const i=fl.splice(Math.floor(R()*fl.length),1)[0],kk=s.kind==='mine'?'ore':s.kind==='herb'?'herb':(R()<.5?'ore':'herb');sc.items.push({k:kk,x:i%sc.W+.5,y:((i/sc.W)|0)+.5,L:org?s.L+10:s.L,site:1,locked:1,stone:s.kind==='vein'||org})}
 if(org)for(let k=0;k<4&&fl.length;k++){const i=fl.splice(Math.floor(R()*fl.length),1)[0];sc.items.push({k:'chest',x:i%sc.W+.5,y:((i/sc.W)|0)+.5})}
 setScene(sc,sc.start.x+1,sc.start.y);S.p.where={k:'dun',id:s.id,w:s.w};toast('สังหารผู้เฝ้าที่ส่วนลึกสุด แล้วทรัพยากรทั้งหมดจะเป็นของท่าน','war')})}
function siteClear(e){const s=SC.site;s.until=S.day+ri(3,5);for(const it of SC.items)it.locked=0;SC.objs.push({k:'exit',...nearWalk(SC,e.x+1.5,e.y),r:1.3,portal:1});if(s.kind==='origin'){s.until=S.day+7;SC.objs.push({k:'pool',x:e.x,y:e.y,r:1.6});setTimeout(()=>toast('บ่อชำระล้างปรากฏขึ้น ณ จุดที่อสูรล้ม','gold'),1500)}
 banner('ปราบผู้เฝ้า',`${s.name} · เก็บทรัพยากรได้แล้ว`,SITE[s.kind].c,2.4,1);log(`ปราบผู้เฝ้า${s.name} ทรัพยากรทั้งหมดเปิดให้เก็บ`,'gold');sparks(e.x,e.y,SITE[s.kind].c,30,1,4)}
function siteGather(it){if(it.locked){if(!(SC.lockT>S.t)){SC.lockT=S.t+1.5;floatTxt(it.x,it.y-.8,'ต้องสังหารผู้เฝ้าก่อน','#ff8a78')}return}
 SC.items=SC.items.filter(x=>x!==it);const g=clamp(matTier(it.L)+(R()<.12?1:0),1,SC&&SC.w==="MX"?15:8),k=it.k==='ore'?'o':'h',n=ri(2,4)*RMd();addMat(k,g,n);let t=`+${matName(k,g)} ×${n}`;
 if(it.stone){const st=Math.round(6*V(rsOf(it.L)[0])*(.8+R()*.5));S.res.s+=st;t+=` · หินวิญญาณ ${nf(st)}`}floatTxt(it.x,it.y-.6,t,GRD[g].c);sparks(it.x,it.y,k==='o'?'#ffd27a':'#9fffd0',8,1,2);
 if(k==='h')for(const q of S.q)if(q.k==='herb'&&q.w===SC.w)qProg(q,1);if(!SC.items.some(i=>i.site))toast(`เก็บทรัพยากรใน${(SC.site||SC.ref||{}).name||"ที่นี่"}หมดแล้ว`,'gold')}
function drawSite(o,t){const s=o.ref,K=SITE[s.kind],dead=S.day<s.until;if(s.kind==='herb'){drawSpr(deco('herb'),o.x-.5,o.y+.4,1.4);drawSpr(deco('herb'),o.x+.5,o.y+.5,1.2);drawSpr(deco('bloss'),o.x,o.y,1)}else drawSpr(caveIcon('cave'),o.x,o.y+.5,1.1);
 if(!dead){ctx.save();ctx.globalCompositeOperation='lighter';glowDot(sx(o.x),sy(o.y)-2*cam.z,10*cam.z,K.c,.35+.15*Math.sin(t*3+o.x));ctx.restore()}
 label(dead?`${s.name} · ฟื้นตัววันที่ ${s.until}`:`${K.g} ${s.name} · ${GRD[matTier(s.L)].n}`,o.x,o.y-1.3,dead?'#8a9a90':K.c,11,1)}
// ── avatars (ร่างแยก): from ปฐมวิญญาณ the soul can split off and harvest a resource site every day
const AV_R=4;const avMax=()=>S.p.r<AV_R?0:S.p.r<7?1:S.p.r<10?2:3;
function avList(){return S.av||(S.av=[])}
function avSend(s){if(avList().length>=avMax()){toast(avMax()?`ส่งร่างแยกได้สูงสุด ${avMax()} ร่าง`:'ต้องถึงขอบเขตปฐมวิญญาณก่อน','war');return}if(avList().some(a=>a.sid===s.id)){toast('มีร่างแยกประจำที่นี่แล้ว','war');return}
 avList().push({sid:s.id,w:s.w,day:S.day});log(`แยกร่างวิญญาณไปประจำ${s.name} ร่างแยกจะส่งทรัพยากรกลับมาทุกวัน`,'gold');toast(`ร่างแยกออกเดินทางไป${s.name}`,'gold');if(SC)sparks(PL.x,PL.y,'#b9a0ff',24,1,3);dirty=1}
function avRecall(i){const a=avList()[i];if(!a)return;S.av.splice(i,1);log('เรียกร่างแยกกลับเข้าร่าง','');dirty=1}
function avDay(){if(!S.av||!S.av.length)return;const got={};let st=0;
 for(const a of S.av.slice()){const s=(S.W[a.w]&&S.W[a.w].sites||[]).find(x=>x.id===a.sid);if(!s){S.av.splice(S.av.indexOf(a),1);continue}
  const gap=s.L-Lof(S.p.r,S.p.s);if(gap>6&&R()<.25+gap*.03){S.av.splice(S.av.indexOf(a),1);log(`ร่างแยกที่${s.name}ถูกผู้เฝ้าทำลาย! ผู้เฝ้าแข็งแกร่งเกินไป`,'war');toast('ร่างแยกถูกทำลาย','war');S.p.inj=S.t+DAY*.5;continue}
  const g=matTier(s.L),eff=Math.max(.4,1-.2*(S.av.length-1)),add=(k,n)=>{n=Math.max(1,Math.round(n*eff));addMat(k,g,n);got[matName(k,g)]=(got[matName(k,g)]||0)+n};
  if(s.kind==='mine')add('o',ri(3,6));else if(s.kind==='herb')add('h',ri(3,6));else{add('o',ri(1,3));add('h',ri(1,3));const v=Math.round(25*V(rsOf(s.L)[0])*eff);S.res.s+=v;st+=v}}
 const t=Object.entries(got).map(([k,v])=>`${k} ×${v}`).concat(st?[`หินวิญญาณ ${nf(st)}`]:[]);if(t.length)log(`ร่างแยกส่งทรัพยากรกลับมา: ${t.join(', ')}`,'gold')}
function avPanel(){if(S.p.r<AV_R)return`<h3>ร่างแยกวิญญาณ</h3><p class="sub">เมื่อถึงขอบเขต${REALM[AV_R].n} จะแยกร่างไปประจำแหล่งทรัพยากรบนแผนที่ แล้วส่งของกลับมาทุกวัน</p>`;
 let h=`<h3>ร่างแยกวิญญาณ (${avList().length}/${avMax()})</h3>`;avList().forEach((a,i)=>{const s=(S.W[a.w].sites||[]).find(x=>x.id===a.sid);if(!s)return;const K=SITE[s.kind];h+=`<div class="it"><span class="g" style="color:#b9a0ff">分</span><div><b>${s.name}</b><small>${WD[a.w].n} · ${K.d} ระดับ${GRD[matTier(s.L)].n} · ตั้งแต่วันที่ ${a.day}${s.L-PS.L>6?' · <span style="color:#ff8a78">ผู้เฝ้าแข็งแกร่ง ร่างแยกอาจถูกทำลาย</span>':''}</small></div><div class="bs"><button class="sbtn warn" data-a="avr:${i}">เรียกกลับ</button></div></div>`});
 if(avList().length<avMax())h+=`<p class="note">เดินไปที่แหล่งทรัพยากร (เหมือง หุบสมุนไพร บ่อหินวิญญาณ) แล้วกด "ส่งร่างแยกมาประจำ"</p>`;return h}

// ── ถ้ำต้นกำเนิดโกลาหล: one per ภพมนุษย์, on a far island. Its guardian protects a cleansing pool that turns a five-element root into รากวิญญาณต้นกำเนิด
function ensureOrigin(w){const D=S.W[w];if(w!=='m'||!D.sites||D.sites.some(s=>s.kind==='origin'))return;const G=geo(w),t=getTerr(w),home=G.cont[0];
 const isl=G.isl.slice().sort((a,b)=>hyp(b.x-home.x,b.y-home.y)*Math.min(b.rx,40)-hyp(a.x-home.x,a.y-home.y)*Math.min(a.rx,40));let p=null;
 for(const m of isl){for(let k=0;k<400&&!p;k++){const a=R()*6.28,q=Math.sqrt(R())*.9,x=Math.floor(m.x+Math.cos(a)*q*m.rx),y=Math.floor(m.y+Math.sin(a)*q*m.ry);if(wWalkT(t,x,y)&&wWalkT(t,x+1,y)&&wWalkT(t,x,y+1)&&wWalkT(t,x,y-1))p={x:x+.5,y:y+.5}}if(p)break}
 if(!p){for(let k=0;k<5000&&!p;k++){const x=40+Math.floor(R()*(WW-80)),y=40+Math.floor(R()*(WH-80));if(wWalkT(t,x,y)&&!contAt(w,x,y))p={x:x+.5,y:y+.5}}}
 if(!p)p={x:D.plat.x+6,y:D.plat.y};D.sites.push({id:uid(),w,x:p.x,y:p.y,L:42,kind:'origin',site:1,name:'ถ้ำต้นกำเนิดโกลาหล',until:0,cs:(Math.random()*1e9)|0})}
function openOrigin(s){const[r,ss]=rsOf(s.L+2),o=S.p.root.t;
 modal(headH('源',s.name,'ณ เกาะห่างไกลกลางมหาสมุทร','#b09040')+`<p>ถ้ำโบราณที่ปราณโกลาหลไหลซึมออกมา ข้างในเต็มไปด้วยแร่ สมุนไพร หินวิญญาณ และหีบสมบัติ ส่วนลึกสุดมี<b>บ่อชำระล้าง</b>ที่เฝ้าโดย<b>อสูรโกลาหล</b>ระดับ <b style="color:${rCol(r)}">${rName(r,ss)}</b> · ${dangerH(r,ss)}</p>
 <p class="note">บ่อชำระล้างจะตอบสนองต่อ<b>รากห้าธาตุ (รากเทียม)</b>เท่านั้น ชำระแล้วจะกลายเป็น <b style="color:${ROOTS[ORIG].c}">${ROOTS[ORIG].n}</b> · รากของท่านตอนนี้: ${rootHTML(S.p.root)}${o!==5&&o!==ORIG?' · ใช้ผลชำระรากวิญญาณสุ่มรากใหม่จนได้ห้าธาตุ':''}</p>
 ${S.day<s.until?`<p class="note">ทรัพยากรถูกเก็บไปแล้ว จะกลับมาในวันที่ ${s.until} แต่ยังเข้าไปที่บ่อได้</p><button class="go" data-a="site:${s.id}">เข้าไปที่บ่อชำระล้าง</button>`:`<button class="go" data-a="site:${s.id}">บุกเข้าถ้ำ</button>`}`)}
function goOriginCalm(s){loading(s.name,'บ่อชำระล้างสงบนิ่ง',()=>{const sc=dunScene(s);sc.site=s;sc.objs.push({k:'pool',x:sc.bossAt.x,y:sc.bossAt.y,r:1.6});setScene(sc,sc.start.x+1,sc.start.y);S.p.where={k:'dun',id:s.id,w:s.w}})}
function openPool(){const o=S.p.root.t;let h=headH('池','บ่อชำระล้างรากวิญญาณ','น้ำใสราวแสงดาว ปราณห้าธาตุหมุนวนอยู่ใต้ผิวน้ำ','#b09040');
 if(o>=ORIG)h+=`<p>รากวิญญาณของท่านคือ <b style="color:${ROOTS[o].c}">${ROOTS[o].n}</b> อยู่แล้ว บ่อเพียงส่องประกายตอบรับ</p>`;
 else if(o===5)h+=`<p>ห้าธาตุในร่างของท่านสั่นพ้องกับบ่อ ลงแช่เพื่อชำระทั้งห้าธาตุให้บริสุทธิ์และกลายเป็น <b style="color:${ROOTS[ORIG].c}">${ROOTS[ORIG].n}</b></p><p class="note">${ROOTS[ORIG].d}</p><button class="go" data-a="purify">ลงแช่บ่อชำระล้าง</button>`;
 else h+=`<p>บ่อไม่ตอบสนอง รากวิญญาณของท่าน (${rootHTML(S.p.root)}) ไม่ใช่รากห้าธาตุ</p><p class="note">กินผลชำระรากวิญญาณเพื่อสุ่มรากใหม่ เมื่อได้รากเทียม (ห้าธาตุ) แล้วกลับมาที่นี่</p>`;
 modal(h)}
function purify(){if(S.p.root.t!==5)return;closeModal();PL.lock=2.5;S.p.root={t:ORIG,el:EL.slice()};PS=pst();S.p.hp=PS.mhp;
 for(let i=0;i<5;i++)setTimeout(()=>sparks(PL.x,PL.y,ELC[EL[i]]||'#fff',30,1,4),i*300);SHAKE=1;banner('รากวิญญาณต้นกำเนิด','ห้าธาตุบริสุทธิ์รวมเป็นหนึ่ง',ROOTS[ORIG].c,3.2,1);
 log(`ชำระรากห้าธาตุที่บ่อในถ้ำต้นกำเนิดโกลาหล รากวิญญาณกลายเป็น${ROOTS[ORIG].n}!`,'gold');buildSkbar();dirty=1;save()}
function drawPool(o,t){const X=sx(o.x),Y=sy(o.y),z=TS*cam.z;ctx.save();ctx.fillStyle='#2a6a8a';ctx.beginPath();ctx.ellipse(X,Y,1.7*z,.95*z,0,0,6.28);ctx.fill();ctx.strokeStyle='#e6d79a';ctx.lineWidth=2;ctx.stroke();
 ctx.globalCompositeOperation='lighter';for(let i=0;i<5;i++){const a=t*1.2+i*1.256;glowDot(X+Math.cos(a)*1.1*z,Y+Math.sin(a)*.55*z,.5*z,ELC[EL[i]]||'#fff',.6)}glowDot(X,Y,1.2*z,'#fff7a8',.35+.15*Math.sin(t*3));ctx.restore();label('บ่อชำระล้าง',o.x,o.y-1.4,'#fff7a8',12,1)}
// ═════════════ day & night: each DAY runs 06:00 → 06:00; night is 19:00–05:00
function todH(){return(6+clamp((S.t-S.lastDay)/DAY,0,.9999)*24)%24}
function nightK(){const h=todH();return h>=6&&h<18?0:h>=18&&h<20?(h-18)/2:h>=4&&h<6?1-(h-4)/2:1}
function isNight(){const h=todH();return h>=19||h<5}
function dayTxt(){const y=Math.floor((S.day-1)/360)+1,d=(S.day-1)%360+1,h=Math.floor(todH());return`ปีที่ ${y} วันที่ ${d} · ${isNight()?'☾':'☀'} ${String(h).padStart(2,'0')}:00`}
// a lord sleeps through most nights (fixed per settlement and night)
function lordAsleep(st){if(!st||!isNight()||st.own)return false;let h=0;for(const c of String(st.id)+':'+S.day)h=(h*31+c.charCodeAt(0))|0;return(Math.abs(h)%100)<60}
// demonic path: absorb the essence (แก่น) of those you slay for a temporary cultivation boost
const ESS_MAX=30;
function isDemonPath(){return(S.p.karma||0)>=1||S.p.arts.some(a=>a.k==='demon')}
function essB(){const E=S.p.ess;return E&&E.until>S.t?E.n*.04:0}
function essWisp(fx,fy,to,c){fxAdd({layer:'a',T:.7,draw(f,p){const tx=to.x,ty=to.y-.5,q=p*p,x=fx+(tx-fx)*q,y=fy-.4+(ty-fy+.4)*q-Math.sin(p*3.14)*1.2;ctx.save();ctx.globalCompositeOperation='lighter';glowDot(sx(x),sy(y),TS*cam.z*.6,c,.9*(1-p*.4));ctx.restore()}})}
function essAbsorb(e){if(!isDemonPath()||e.dem2)return;const n=e.lord?6:e.boss||e.chief||e.king?3:e.civ?1:2,E=S.p.ess&&S.p.ess.until>S.t?S.p.ess:{n:0};
 E.n=Math.min(ESS_MAX,E.n+n);E.until=S.t+DAY;S.p.ess=E;essWisp(e.x,e.y,PL,'#ff3a5a');setTimeout(()=>{if(SC)floatTxt(PL.x,PL.y-1.6,`ดูดซับแก่น +${n} · บำเพ็ญ +${Math.round(essB()*100)}%`,'#ff6a8a')},500);
 if(!S.p.essSeen){S.p.essSeen=1;toast('วิถีมาร: ดูดซับแก่นของผู้ถูกสังหาร ความเร็วบำเพ็ญเพิ่มขึ้น (หมดเมื่อไม่ได้ดูดซับครบ 1 วัน)','war')}}
// night raids: demonic cultivators slip into a settlement whose lord sleeps and devour the townsfolk's essence
function nightTick(dt){if(!SC)return;const k=SC.kind,st=SC.ref;
 const c=dayTxt();if(c!==nightTick.c){nightTick.c=c;const el=$('#day');if(el)el.textContent=c}
 if(k!=='city'&&k!=='sect'||!st)return;const N=isNight();
 if(N&&!SC.massacre&&!SC.nr&&!SC.foes.some(e=>e.raid&&!e.dead)){
  if(SC.nrDay!==S.day){SC.nrDay=S.day;SC.nrT=3+R()*5;const seen=S.nr&&S.nr.d===S.day?S.nr.ids:[];const sleep=lordAsleep(st),t=st.kind==='city'?'เจ้าเมือง':'เจ้าสำนัก';
   SC.nrGo=!seen.includes(st.id)&&!(S.dt&&S.dt.won&&(st.w==='m'||st.w==='i'))&&(st.own?R()<.4:sleep&&R()<.65);
   if(!st.own)toast(sleep?`ยามวิกาล · ${t}${st.name}หลับใหล`:`ยามวิกาล · ${t}${st.name}ยังตื่นเฝ้าเมือง`,'')}
  if(SC.nrGo){SC.nrT-=dt;if(SC.nrT<=0){SC.nrGo=0;spawnNightRaid(st)}}}
 if(SC.nr&&!SC.nr.done){const al=SC.foes.filter(e=>e.dem&&!e.dead);
  if(!al.length)nightWon(st);
  else if(!N){const run=al.filter(e=>!e.aggro);for(const e of run){e.dead=true;sparks(e.x,e.y-.3,'#a01030',8,1,2)}
   if(run.length===al.length){SC.nr.done=1;log(`รุ่งสางแล้ว สายมารหนีออกจาก${st.name} · กลืนแก่นชาวเมืองไป ${SC.nr.eat} คน`,'war');toast('สายมารหนีไปก่อนรุ่งสาง','war')}}}}
function spawnNightRaid(st){const L=clamp(Math.max(st.L+ri(-1,3),PS.L-ri(2,7)),1,wcap(st.w)),n=ri(2,4),nm=spick(['สำนักโลหิตทมิฬ','นิกายกลืนวิญญาณ','หุบเขาผีดิบ','ลัทธิจันทร์เลือด']);
 SC.nr={eat:0,L,n,nm,done:0};S.nr=S.nr&&S.nr.d===S.day?S.nr:{d:S.day,ids:[]};S.nr.ids.push(st.id);
 for(let i=0;i<n;i++){let p=null;for(let k=0;k<30&&!p;k++){const q=freeTileR(SC);if(q&&hyp(q.x-PL.x,q.y-PL.y)>8)p=q}p=p||nearWalk(SC,4,4);
  const e=mkFoe(i?L:clamp(L+2,1,wcap(SC.w)),SC.w,p.x,p.y,{chief:i===0,robe:'#4a0a18',name:(i?'ศิษย์':'ผู้อาวุโส')+nm,T:{n:'ผู้ฝึกตนมาร',sp:'man',hum:1,hp:i?1:1.15,at:1.1,df:.95,rng:i%2}});e.dem=1;SC.foes.push(e);sparks(p.x,p.y-.3,'#a01030',10,1,2)}
 const t=st.kind==='city'?'เจ้าเมือง':'เจ้าสำนัก';banner('สายมารบุกยามวิกาล',st.own?`${nm}ลอบเข้ามากลืนแก่นชาวเมืองของท่าน!`:`${t}หลับใหล ไม่มีผู้ใดปกป้องชาวเมือง`,'#ff3a5a',2.6,1,1);
 toast(`${nm} ${n} คน (${rShort(...rsOf(L))}) กำลังกลืนแก่นชาวเมือง! ไปหยุดพวกมัน`,'war');log(`ยามวิกาล ${nm}ลอบเข้า${st.name}เพื่อกลืนแก่นชาวเมือง${st.own?'':` ขณะที่${t}หลับใหล`}`,'war')}
function demAI(e,dt){const civ=SC.npcs.filter(n=>!n.guard);if(e.aggro||!civ.length||hyp(PL.x-e.x,PL.y-e.y)<3.2&&S.p.hp>0){e.aggro=true;return false}
 if(!e.tg||!SC.npcs.includes(e.tg)){let b=null,bd=1e9;for(const n of civ){const d=hyp(n.x-e.x,n.y-e.y);if(d<bd){bd=d;b=n}}e.tg=b;e.path=null}
 const n=e.tg,dx=n.x-e.x,dy=n.y-e.y,d=hyp(dx,dy)||1;
 if(d<1.1){e.moving=false;if(e.cd<=0){e.cd=1.6;devour(e,n)}return true}
 let mx=dx/d,my=dy/d;if(e.path&&e.path.length){const p=e.path[0],px=p.x-e.x,py=p.y-e.y,pd=hyp(px,py);if(pd<.25)e.path.shift();else{mx=px/pd;my=py/pd}}
 const sp=e.spd*dt*.85;e.moving=moveEnt(e,mx*sp,my*sp,.3);if(!e.moving){e.rp=(e.rp||0)-dt;if(e.rp<=0){e.rp=.8;e.path=findPath(SC,e.x,e.y,n.x,n.y,700)}}if(mx)e.fl=mx<0;return true}
function devour(e,n){SC.npcs=SC.npcs.filter(o=>o!==n);if(SC.nr)SC.nr.eat++;essWisp(n.x,n.y,e,'#c0203a');sparks(n.x,n.y-.3,'#c0203a',10,1,2);
 e.ess=(e.ess||0)+1;e.atk*=1.12;e.mhp*=1.06;e.hp=Math.min(e.mhp,e.hp+e.mhp*.25);floatTxt(e.x,e.y-1.3,`กลืนแก่น! พลัง +12%`,'#ff4a6a');
 for(const o of SC.npcs)if(!o.guard&&hyp(o.x-n.x,o.y-n.y)<6&&R()<.5)floatTxt(o.x,o.y-1,pick(['ช่วยด้วย!','ปีศาจ!','หนีเร็ว!']),'#c9a6ff')}
function nightWon(st){const N=SC.nr;N.done=1;const g=Math.round(30*N.n*V(rsOf(N.L)[0]));S.res.s+=g;if(!st.own)st.rep=Math.min(100,(st.rep||0)+(N.eat?6:10));
 const t=st.kind==='city'?'เจ้าเมือง':'เจ้าสำนัก';banner('ปกป้องชาวเมืองสำเร็จ',`ขับไล่${N.nm} · ได้หินวิญญาณ ${nf(g)}`,'#ffd84a',2.4,0,1);
 log(`สังหาร${N.nm}ที่บุก${st.name}ยามวิกาล · ชาวเมืองถูกกลืนแก่น ${N.eat} คน · ได้หินวิญญาณ ${nf(g)}${st.own?'':` · ${t}ตื่นมาขอบคุณ ชื่อเสียงเพิ่มขึ้น`}`,'gold');save()}
// darkness overlay with light around the hero, lanterns at doors and settlements on the map
let nCv=null;
function nightFx(t){if(!SC||!(SC.kind==='world'||SC.kind==='city'||SC.kind==='sect'))return;const k=nightK();if(k<.01)return;
 const W=Math.ceil(cw),H=Math.ceil(ch);if(!nCv)nCv=document.createElement('canvas');if(nCv.width!==W||nCv.height!==H){nCv.width=W;nCv.height=H}
 const c=nCv.getContext('2d'),u=TS*cam.z,L=[];c.globalCompositeOperation='source-over';c.clearRect(0,0,W,H);c.fillStyle=`rgba(5,8,30,${.66*k})`;c.fillRect(0,0,W,H);
 if(SC.blds)for(const b of SC.blds)if(b.lv)L.push([b.x+b.w/2,b.y+b.h+.2,3.4]);
 if(SC.kind==='world')for(const o of SC.objs)if((o.k==='city'||o.k==='sect')&&Math.abs(o.x-PL.x)<70&&Math.abs(o.y-PL.y)<50)L.push([o.x,o.y,7]);
 c.globalCompositeOperation='destination-out';const hole=(x,y,r,a)=>{const X=sx(x),Y=sy(y),R=r*u;if(X+R<0||Y+R<0||X-R>W||Y-R>H)return;const g=c.createRadialGradient(X,Y,0,X,Y,R);g.addColorStop(0,`rgba(0,0,0,${a})`);g.addColorStop(.55,`rgba(0,0,0,${a*.6})`);g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(X-R,Y-R,R*2,R*2)};
 hole(PL.x,PL.y-.3,PL.med?4:6,1);for(const l of L)hole(l[0],l[1],l[2],.9);
 ctx.drawImage(nCv,0,0,cw,ch);ctx.save();ctx.globalCompositeOperation='lighter';
 for(const l of L){const X=sx(l[0]),Y=sy(l[1]);if(X<-50||Y<-50||X>W+50||Y>H+50)continue;glowDot(X,Y-u*.6,u*(SC.kind==='world'?1.6:.9),'#ffb35c',.35*k*(.85+.15*Math.sin(t*4+l[0])))}
 for(const e of SC.foes)if(e.dem&&!e.dead)glowDot(sx(e.x),sy(e.y)-u*.5,u*1.2,'#c0203a',.4*k);ctx.restore()}
// ═════════════ เต๋า · laws of the eight elements (from แก่นทอง). Comprehension grows while meditating and when casting skills.
const DAO_R=3,DAO_EL=['ทอง','ไม้','น้ำ','ไฟ','ดิน','สายฟ้า','น้ำแข็ง','ลม'],DAO_MAX=100;
const daoNeed=lv=>Math.round(8*Math.pow(lv,1.4));
function daoOf(){if(!S.dao)S.dao={laws:{},focus:'ทอง'};for(const e of DAO_EL)if(!S.dao.laws[e])S.dao.laws[e]={lv:0,xp:0};return S.dao}
function daoLv(e){return S.dao&&S.dao.laws[e]?S.dao.laws[e].lv:0}
function daoSum(){if(!S.dao)return 0;let n=0;for(const e of DAO_EL)n+=daoLv(e);return n}
function daoMin(){if(!S.dao)return 0;return Math.min(...DAO_EL.map(daoLv))}
function daoAll(){return daoSum()*.003}
function daoEl(e){return e?daoLv(e)*.015:0}
function daoXp(e,n){if(S.p.r<DAO_R||!e||n<=0)return;const D=daoOf(),L=D.laws[e];if(!L||L.lv>=DAO_MAX)return;n*=(S.p.root.el.includes(e)?1.5:1)*RMx();L.xp+=n;
 while(L.lv<DAO_MAX&&L.xp>=daoNeed(L.lv+1)){L.xp-=daoNeed(L.lv+1);L.lv++;PS=pst();if(SC)sparks(PL.x,PL.y-.4,ELC[e],14,1,3);toast(`หยั่งรู้กฎแห่ง${ELW[e]} ขั้น ${L.lv}`,'gold');if(L.lv%10===0||L.lv<=2)log(`ความเข้าใจกฎแห่ง${ELW[e]}ถึงขั้น ${L.lv}`,'gold');dirty=1}}
const daoRate=()=>.6*Math.pow(1.45,Math.min(15,S.p.r))*(inIW()?1+.25*(S.iw?S.iw.ph:0):1)*(curStar()?OT[curStar().t].mul:1);
function daoTick(dt){wayTick(dt);if(SC&&SC.crit)for(const c of SC.crit)critStep(c,dt);if(S.p.r<DAO_R||!PL.med)return;const D=daoOf(),g=daoRate()*dt,gl=g*arrMul('law');if(D.focus==='grand'){grandXp(g*arrMul('dao'));return}if(String(D.focus).startsWith('w:'))wayXp(D.focus.slice(2),g*arrMul('dao'));else daoXp(D.focus,gl);for(const e of DAO_EL)if(e!==D.focus)daoXp(e,gl*.2)}
function daoCast(e){if(S.p.r>=DAO_R&&DAO_EL.includes(e))daoXp(e,daoRate()*2.5)}
function daoPanel(){if(S.p.r<DAO_R)return`<h3>เต๋า · กฎธาตุ</h3><p class="sub">เมื่อถึงขอบเขต${REALM[DAO_R].n} จะเริ่มหยั่งรู้กฎทั้งแปดธาตุ</p>`;const D=daoOf();
 let h=`<h3>เต๋า · กฎธาตุ <small style="color:var(--muted)">รวม ${daoSum()} ขั้น · พลังทุกด้าน +${(daoAll()*100).toFixed(1)}%</small></h3><p class="note">นั่งสมาธิเพื่อหยั่งรู้กฎที่เลือก (กฎอื่นได้ 20%) · ใช้วิชาธาตุใดก็ได้ความเข้าใจกฎนั้น · กฎตรงรากวิญญาณ ×1.5 · แต่ละขั้นเพิ่มความเสียหายธาตุนั้น 1.5%</p><div class="daog">`;
 for(const e of DAO_EL){const L=D.laws[e],f=L.lv>=DAO_MAX?1:L.xp/daoNeed(L.lv+1);h+=`<button class="dao ${D.focus===e?'hot':''}" data-a="dao:${e}" style="--c:${ELC[e]}"><b>กฎแห่ง${ELW[e]}</b><span>ขั้น ${L.lv}${D.focus===e?' · กำลังหยั่งรู้':''}</span><i><u style="width:${Math.round(f*100)}%"></u></i></button>`}
 return h+`</div>`+wayPanel()+iwPanel()+outerPanel()+grandPanel()+hwPanel()+galIWH()}
// ═════════════ โลกภายใน · inner world (from IW_R). Its phase rises with the lowest law level; its beings cultivate on their own and send resources daily.
let IW_R=12;
const IWP=[{n:'ระดับเริ่มต้น',d:'มีเพียงทะเลวิญญาณ',req:0,cap:-1,isl:6},{n:'ก่อสร้าง',d:'เริ่มมีสิ่งมีชีวิต',req:2,cap:0,isl:10},{n:'ก่อกำเนิด',d:'มีมนุษย์ เริ่มมีผู้ฝึกตน อสูรเริ่มฝึกฝน',req:5,cap:Lof(3,9),isl:13},
 {n:'แดนมนุษย์',d:`ผู้ฝึกตนไปได้สูงสุดถึง${REALM[6].n}`,req:10,cap:Lof(6,9),isl:16},{n:'แดนเซียน',d:`ผู้ฝึกตนไปได้ถึง${REALM[11].n}`,req:20,cap:Lof(11,9),isl:19},{n:'แดนเทพ',d:`ผู้ฝึกตนไปได้ถึง${REALM[15].n}`,req:100,cap:Lof(15,9),isl:22},{n:'แดนนอก',d:'กลายเป็นห้วงดวงดาว มีดาวภายในให้เข้าไปหลายดวง',req:100,cores:3,cap:Lof(21,9),isl:24}];
function iwCanUp(){const I=S.iw;if(!I||I.ph>=IWP.length-1)return false;const n=IWP[I.ph+1];return daoMin()>=n.req&&(!n.cores||oCores()>=n.cores)}
function iwPanel(){if(S.p.r<IW_R)return`<h3>โลกภายใน</h3><p class="sub">เมื่อถึงขอบเขต${REALM[IW_R].n} จะเปิดโลกภายในในร่างของท่านได้ ยกระดับด้วยความเข้าใจกฎธาตุ</p>`;
 const I=S.iw;if(!I)return`<h3>โลกภายใน</h3><p>พลังของท่านมากพอจะเปิดโลกเล็ก ๆ ในร่างกายแล้ว</p><button class="go" data-a="iwopen">เปิดโลกภายใน</button>`;
 const P=IWP[I.ph],nx=IWP[I.ph+1];let h=`<h3>โลกภายใน · ${P.n}</h3><div class="card" style="padding:8px 10px"><div class="row"><span>${P.d}</span></div>
  <div class="row"><span>สิ่งมีชีวิต</span><span class="k">${I.ph<1?'ยังไม่มี':`อสูร ${nf(I.beast)}${I.ph>=2?` · มนุษย์ ${nf(I.pop)} · ผู้ฝึกตน ${nf(I.cult)}`:''}`}</span></div>
  ${I.ph>=2?`<div class="row"><span>ผู้แข็งแกร่งที่สุด</span><span class="k" style="color:${rCol(rsOf(I.L)[0])}">${rName(...rsOf(I.L))} / สูงสุด ${rName(...rsOf(P.cap))}</span></div>`:''}
  <div class="row"><span>ทรัพยากรต่อวัน</span><span class="k">${iwYieldTxt()}</span></div></div>`;
 if(nx)h+=`<p class="note">ยกระดับเป็น <b>${nx.n}</b>: กฎทุกอันต้องถึงขั้น ${nx.req} (ตอนนี้ต่ำสุดขั้น ${daoMin()})${nx.cores?` และเป็นจ้าวดวงดาวในแดนนอก ${nx.cores} ดวง (ตอนนี้ ${oCores()})`:''} · ${nx.d}</p>${iwCanUp()?'<button class="go" data-a="iwup">ยกระดับโลกภายใน</button>':''}`;
 return h+(inIW()?'':`<button class="go" data-a="iwgo" style="background:#3a4ab0;color:#fff">เข้าสู่โลกภายใน</button>`)}
function iwOpen(){if(S.p.r<IW_R||S.iw)return;S.iw={ph:0,L:0,pop:0,beast:0,cult:0,day:S.day};banner('เปิดโลกภายใน','ทะเลวิญญาณก่อตัวขึ้นในร่างของท่าน','#9fb4ff',2.6,1);log('เปิดโลกภายในสำเร็จ ตอนนี้ยังมีเพียงทะเลวิญญาณ','gold');dirty=1;save()}
function iwUp(){if(!iwCanUp())return;const I=S.iw;I.ph++;if(I.ph===1)I.beast=Math.max(I.beast,6);if(I.ph===2){I.pop=Math.max(I.pop,12);I.cult=Math.max(I.cult,1)}
 banner(`โลกภายใน · ${IWP[I.ph].n}`,IWP[I.ph].d,'#9fb4ff',2.8,1);log(`โลกภายในยกระดับเป็น${IWP[I.ph].n}: ${IWP[I.ph].d}`,'gold');if(inIW())goInner(1);dirty=1;save()}
function iwRL(){const I=S.iw;return Math.max(1,I.L,I.ph*9)}
function iwYield(){const I=S.iw,u=V(rsOf(iwRL())[0]),g=matTier(iwRL()),m=1+I.ph*.6+Math.min(2,(I.pop+I.beast)/300);
 return{s:Math.round(30*u*m),h:I.ph>=1?Math.round(ri(2,4)*m):0,o:I.ph>=2?Math.round(ri(2,4)*m):0,g}}
function iwYieldTxt(){const I=S.iw,u=V(rsOf(iwRL())[0]),m=1+I.ph*.6+Math.min(2,(I.pop+I.beast)/300),g=matTier(iwRL());return`หินวิญญาณ ~${nf(Math.round(30*u*m))}${I.ph>=1?` · ${matName('h',g)}`:''}${I.ph>=2?` · ${matName('o',g)}`:''}`}
function iwDay(){const I=S.iw;if(!I)return;const P=IWP[I.ph];
 if(I.ph>=1)I.beast=Math.min(99999,I.beast+Math.ceil(I.beast*.04)+2);
 if(I.ph>=2){I.pop=Math.min(999999,I.pop+Math.ceil(I.pop*.05)+3);I.cult=Math.max(1,Math.floor(I.pop*(.04+I.ph*.02)));if(I.L<P.cap)I.L=Math.min(P.cap,I.L+I.ph-1+(R()<.5?1:0))}
 const y=iwYield();S.res.s+=y.s;if(y.h)addMat('h',y.g,y.h);if(y.o)addMat('o',y.g,y.o);
 log(`โลกภายในส่งทรัพยากร: หินวิญญาณ ${nf(y.s)}${y.h?`, ${matName('h',y.g)} ×${y.h}`:''}${y.o?`, ${matName('o',y.g)} ×${y.o}`:''}`,'gold')}
// the inner world scene: an island in a glowing spirit sea that grows with each phase
function innerScene(){const I=S.iw,W=150,H=112,sc=mkScene('inner',W,H),cx=W/2,cy=H/2,R0=IWP[I.ph].isl*2.3,t=sc.t;sc.w=S.p.w||'m';sc.name='โลกภายใน';
 sc.pal={5:[64,78,180],1:I.ph>=4?[120,200,150]:[98,170,84],6:[90,160,80],0:[150,150,170],11:[196,184,150]};const old=seed;seed=777+I.ph;
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const a=Math.atan2(y-cy,x-cx),r=R0*(1+.18*Math.sin(a*3+1)+.1*Math.sin(a*5+2)),d=hyp((x-cx)*.85,(y-cy)*1.1);
  t[y*W+x]=d>r?5:I.ph===0?11:d>r-1.2?11:(hash2(x*7,y*3)<.07&&d>3?6:1)}
 for(let i=0;i<W*H;i++)sc.walk[i]=t[i]===1||t[i]===11?1:0;
 sc.objs.push({k:'iwcore',x:cx+.5,y:cy-2.5,r:1.8});sc.objs.push({k:'exit',x:cx+3.5,y:cy+2.5,r:1,portal:1});
 const huts=I.ph>=2?[0,0,6,12,18,24,24][I.ph]:0;sc.huts=[];for(let k=0;k<huts;k++){const a=k*2.399+.6,d=R0*(.3+.45*hash2(k*13,7));const x=Math.round(cx+Math.cos(a)*d/0.85)-2,y=Math.round(cy+Math.sin(a)*d/1.1)-2;sc.huts.push({x,y,big:I.ph>=4&&k===0});for(let yy=y;yy<y+3;yy++)for(let xx=x;xx<x+4;xx++)if(xx>0&&yy>0&&xx<W&&yy<H)sc.walk[yy*W+xx]=0}
 const free=()=>{for(let k=0;k<200;k++){const x=Math.floor(R()*W),y=Math.floor(R()*H);if(sc.walk[y*W+x]&&hyp(x-cx,y-cy)>2.5)return{x:x+.5,y:y+.5}}return{x:cx+3,y:cy+3}};
 if(I.ph>=2){const n=Math.min(12+I.ph*7,Math.ceil(I.pop/4));for(let i=0;i<n;i++){const p=free();sc.npcs.push({x:p.x,y:p.y,tx:p.x,ty:p.y,robe:pick(['#8a5a3a','#5a6a8a','#7a3a4a','#4a7a5a','#9a8a5a']),trim:'#e6d2a0',hair:pick(['#1a1414','#3a2a1a']),name:pname(),t:R()*3,walk:1,sty:pick(['m','f','old'])})}}
 sc.crit=[];if(I.ph>=1){const nb=Math.min(8+I.ph*5,I.beast),pool=FOE[sc.w].filter(f=>!f.hum);for(let i=0;i<nb;i++){const p=free(),T=pick(pool),L=I.ph>=2?Math.max(0,I.L-ri(0,14)):0,[r,s]=rsOf(L);sc.crit.push({T,name:T.n,x:p.x,y:p.y,r:L<1?0:r,s,f:R()*9,wt:R()*2})}}
 if(I.ph>=2){const nc=Math.min(I.ph*4,I.cult);for(let i=0;i<nc;i++){const p=free(),L=i===0?I.L:Math.max(1,I.L-ri(1,16)),[r,s]=rsOf(L);sc.crit.push({T:{n:'ผู้ฝึกตน',sp:'man'},name:i===0?'ผู้นำโลกภายใน':pname(),robe:rCol(r),sty:R()<.4?'f':'m',x:p.x,y:p.y,r,s,f:R()*9,wt:R()*2})}}
 if(I.ph>=6&&S.O){S.O.stars.filter(s=>s.lord).slice(0,6).forEach((s,i)=>{const a=i*1.047+.5,p=nearWalk(sc,cx+Math.cos(a)*R0*.62/.85,cy+Math.sin(a)*R0*.62/1.1),v=iStar(s);sc.objs.push({k:'istar',ref:v,x:p.x,y:p.y,r:pR(v)+1,lab:`เข้าสู่${v.name}`,use:()=>goStar(v,{inner:1}),draw:drawPlanet})})}
 seed=old;bakeInterior(sc);const g=sc.cv.getContext('2d');for(const h of sc.huts)drawHut(g,h.x*TS,h.y*TS,h.big);return sc}
function drawHut(g,x,y,big){const w=4*TS,h=3*TS;g.fillStyle='rgba(0,0,0,.25)';g.fillRect(x+2,y+h-2,w,4);g.fillStyle='#e8dcc0';g.fillRect(x+3,y+h*.45,w-6,h*.55);g.fillStyle='#3a2416';g.fillRect(x+w/2-4,y+h-8,8,8);
 const rc=big?'#c0392b':'#7a5a3a';for(let j=0;j<h*.5;j++){const ins=Math.max(0,5-j);g.fillStyle=j%3===2?shade(rc,.75):rc;g.fillRect(x+ins,y+j,w-ins*2,1)}if(big){g.fillStyle='#e6bd63';g.fillRect(x+w/2-5,y+2,10,4)}}
function goInner(stay,pos){if(!S.iw)return;if(!stay&&(inIW()||curStar()&&curStar().inner))stay=1;if(!stay){if(!['world','city','sect','space','star'].includes(SC.kind)){toast('เข้าโลกภายในได้จากแผนที่โลก ในเมือง หรือในแดนนอกเท่านั้น','war');return}if(SC.massacre||SC.foes.some(e=>e.aggro&&!e.dead)){toast('มีศัตรูอยู่ใกล้ เข้าโลกภายในไม่ได้','war');return}
  S.iwRet={k:SC.kind,w:SC.w,x:PL.x,y:PL.y,id:SC.ref&&SC.ref.id}}
 closeModal();if(S.iw.ph>=6&&S.O){loading('ห้วงดาวภายใน','โลกภายในของท่านกลายเป็นห้วงดวงดาว',()=>{const sc=iSpaceScene(),p=pos&&pos.x?nearWalk(sc,pos.x,pos.y):S.iwSp&&S.iwSp.x?nearWalk(sc,S.iwSp.x,S.iwSp.y):{x:sc.W/2+.5,y:sc.H/2+4};setScene(sc,p.x,p.y);S.p.where={k:'ispace',x:p.x,y:p.y};save()});return}iwReg();const D=S.W.IW;goWorld('IW',D?{x:D.plat.x,y:D.plat.y+3}:null,'โลกภายใน · '+IWP[S.iw.ph].n)}
function leaveInner(){const r=S.iwRet||{k:'world',w:S.p.w||'m'};if(r.k==='space'){goSpace(r);return}if(r.k==='star'){const s=findStar(r.id);if(s){goStar(s);return}}if(r.k==='world')goWorld(r.w,{x:r.x,y:r.y});else{const st=findSt(r.id);if(st)goSettle(st);else goWorld(r.w)}}
function critStep(c,dt){c.f+=dt*(c.moving?7:2);c.wt-=dt;if(c.wt<=0){c.wt=2+R()*4;const a=R()*6.28;c.tx=c.x+Math.cos(a)*3;c.ty=c.y+Math.sin(a)*3;c.go=R()<.7}
 if(c.go&&c.tx!==undefined){const dx=c.tx-c.x,dy=c.ty-c.y,d=hyp(dx,dy);if(d>.2){c.moving=moveEnt(c,dx/d*dt*1.3,dy/d*dt*1.3,.3);c.fl=dx<0;if(!c.moving)c.go=false}else{c.moving=false;c.go=false}}else c.moving=false}
function drawCrit(e,t){const T=e.T,f=e.moving&&Math.floor(e.f)%2?1:0;ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(sx(e.x),sy(e.y),.45*TS*cam.z,.2*TS*cam.z,0,0,6.28);ctx.fill();
 const s=T.sp==='man'?humSpr(e.robe,'#e6bd63','#1a1414',f,e.sty||'m'):beastSpr(T.sp,T.pal,f,false);drawSpr(s,e.x,e.y+.35,.5,!!e.fl);
 label(`${e.name} · ${rShort(e.r,e.s)}`,e.x,e.y+.35-s.height*.5/TS-.1,e.r>0?rCol(e.r):'#9fe8c0',10)}
function drawCore(o,t){const X=sx(o.x),Y=sy(o.y),z=TS*cam.z,ph=S.iw?S.iw.ph:0;ctx.save();ctx.globalCompositeOperation='lighter';glowDot(X,Y-z,z*(2+ph*.3),'#9fb4ff',.45+.15*Math.sin(t*2));
 for(let i=0;i<8;i++){if(daoLv(DAO_EL[i])<1)continue;const a=t*.8+i*.785;glowDot(X+Math.cos(a)*1.4*z,Y-z+Math.sin(a)*.7*z,.35*z,ELC[DAO_EL[i]],.8)}ctx.restore();
 ctx.fillStyle='#dfe8ff';ctx.beginPath();ctx.moveTo(X,Y-2.4*z);ctx.lineTo(X+.5*z,Y-z);ctx.lineTo(X,Y);ctx.lineTo(X-.5*z,Y-z);ctx.closePath();ctx.fill();ctx.strokeStyle='#7f9fff';ctx.lineWidth=1.5;ctx.stroke();label('แก่นโลกภายใน',o.x,o.y-2.8,'#c8d4ff',11,1)}
function innerFx(t){const z=TS*cam.z;ctx.save();ctx.globalCompositeOperation='lighter';for(let i=0;i<40;i++){const x=(hash2(i,7)*SC.W+t*.3*(hash2(i,3)-.5))%SC.W,y=(hash2(i,11)*SC.H+Math.sin(t+i)*.5);if(walkable(SC,x,y))continue;glowDot(sx(x),sy(y),z*.35,'#9fb4ff',.25+.2*Math.sin(t*2+i))}ctx.restore()}
function openIW(){modal(headH('界','แก่นโลกภายใน',S.iw?IWP[S.iw.ph].n:'','#3a4ab0')+iwPanel()+daoPanel().replace(iwPanel(),'')+'<button class="go" data-a="iwleave" style="background:var(--tablet-2);color:var(--text)">ออกจากโลกภายใน</button>')}
// ── เต๋าแห่งวิถี: separate Dao paths with their own effects (focus one while meditating; some also grow from what you do)
const WAYS=[{k:'space',n:'เต๋ามิติ',g:'空',c:'#9fb4ff',d:'ความเร็ว +0.6% · เดินทางแล้วหยั่งรู้'},{k:'time',n:'เต๋าเวลา',g:'時',c:'#ffe08a',d:'บำเพ็ญ +0.8% · คูลดาวน์ −0.25%'},
 {k:'sword',n:'เต๋ากระบี่',g:'劍',c:'#e8f8ff',d:'โจมตี +0.8% · ฟันศัตรูแล้วหยั่งรู้'},{k:'life',n:'เต๋าชีวิต',g:'生',c:'#7fe8a0',d:'โลหิต +1% · ฟื้นตัวขณะสมาธิเร็วขึ้น'},
 {k:'death',n:'เต๋ามรณะ',g:'死',c:'#c07aff',d:'ติดคริ +0.15% · สังหารแล้วหยั่งรู้'},{k:'fate',n:'เต๋าโชคชะตา',g:'命',c:'#ff9a6a',d:'โอกาสทะลวง +0.08%'}];
function wayLv(k){return S.dao&&S.dao.ways&&S.dao.ways[k]?S.dao.ways[k].lv:0}
const wayOn=()=>!!(S.unlocked&&S.unlocked.i);
function wayXp(k,n){if(S.p.r<DAO_R||!wayOn()||n<=0)return;const D=daoOf();if(!D.ways)D.ways={};const W=D.ways[k]||(D.ways[k]={lv:0,xp:0}),w=WAYS.find(x=>x.k===k);if(!w||W.lv>=DAO_MAX)return;W.xp+=n*RMx();
 while(W.lv<DAO_MAX&&W.xp>=daoNeed(W.lv+1)*1.5){W.xp-=daoNeed(W.lv+1)*1.5;W.lv++;PS=pst();if(SC)sparks(PL.x,PL.y-.4,w.c,14,1,3);toast(`หยั่งรู้${w.n} ขั้น ${W.lv}`,'gold');if(W.lv%10===0||W.lv===1)log(`ความเข้าใจ${w.n}ถึงขั้น ${W.lv}`,'gold');dirty=1}}
function wayPanel(){if(!wayOn())return`<h3>เต๋าแห่งวิถี</h3><p class="sub">จะเริ่มหยั่งรู้เต๋าได้เมื่อไปถึงแดนเซียน</p>`;const D=daoOf();let h=`<h3>เต๋าแห่งวิถี</h3><p class="note">แต่ละสายมีผลของตัวเอง (ค่าต่อขั้น สูงสุด 100) · เลือกเป็นสิ่งที่หยั่งรู้ขณะนั่งสมาธิได้ · ไม่นับเป็นเงื่อนไขโลกภายใน</p><div class="daog">`;
 for(const w of WAYS){const W=D.ways&&D.ways[w.k]||{lv:0,xp:0},f=W.lv>=DAO_MAX?1:W.xp/(daoNeed(W.lv+1)*1.5),hot=D.focus==='w:'+w.k;h+=`<button class="dao ${hot?'hot':''}" data-a="daow:${w.k}" style="--c:${w.c}"><b>${w.g} ${w.n}</b><span>ขั้น ${W.lv}${hot?' · กำลังหยั่งรู้':''}</span><span>${w.d}</span><i><u style="width:${Math.round(f*100)}%"></u></i></button>`}
 return h+'</div>'}
let wayPos=null;
function wayTick(dt){if(S.p.r<DAO_R||!wayOn())return;if(SC&&wayPos&&wayPos.sc===SC){const d=hyp(PL.x-wayPos.x,PL.y-wayPos.y);if(d>0&&d<3)wayXp('space',d*daoRate()*.04)}wayPos={sc:SC,x:PL.x,y:PL.y}}

// map level label: star-sea worlds follow the player's realm (same shift as their monsters); one realm → "realm s1–s2"
function mapLvLab(a,b,w){try{if(typeof SZFW!=='undefined'&&SZFW.includes(w)){const d=szFoeUp(w);if(d>0){if(a>Lof(30,9)&&a<=Lof(31,9)+4)a+=d*STG;if(b>Lof(30,9)&&b<=Lof(31,9)+4)b+=d*STG}}}catch(e){}
 const[r1,s1]=rsOf(a),[r2,s2]=rsOf(b);if(r1===r2&&!rHide(r1))return`${REALM[r1].n} ${s1}–${s2}`;return`${rShort(r1,s1)} – ${rShort(r2,s2)}`}
