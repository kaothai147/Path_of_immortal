// ── v112 pills rework: graded pills (herb grade 0-10) × quality (7 tiers), cooldowns, new pills, heal = 20%+ of max HP + base HP
const QN=['ต่ำสุด','ต่ำ','กลาง','สูง','สูงสุด','ฟ้าดิน','เทพ'],QC=['#8a948e','#c9d1cb','#7fe8a0','#6cb9ff','#ffc04d','#7df9ff','#ff5fd0'],QM=[.6,.8,1,1.25,1.5,2,3];
const PK={heal:{n:'ยาฟื้นโลหิต',g:'丹',c:'#ff8fab',cd:8,h:2,mk:l=>3+Math.floor(l/5)},
 sp:{n:'ยาฟื้นพลัง',g:'力',c:'#8fd0ff',cd:8,h:2,mk:l=>3+Math.floor(l/5)},
 qi:{n:'ยารวมปราณ',g:'氣',c:'#e6bd63',cd:2,h:3,c3:3,mk:l=>1+Math.floor(l/8)},
 regen:{n:'ยาคืนโลหิตต่อเนื่อง',g:'癒',c:'#ff6f8f',cd:15,h:3,mk:l=>2+Math.floor(l/6)},
 atk:{n:'ยาเสริมพลังยุทธ์',g:'武',c:'#ff9a5a',cd:2,h:2,o:1,mk:l=>2+Math.floor(l/10)},
 def:{n:'ยากายาเหล็ก',g:'甲',c:'#b8c4cc',cd:2,h:2,o:2,mk:l=>2+Math.floor(l/10)},
 spd:{n:'ยาวายุ',g:'風',c:'#9fe0c0',cd:2,h:3,mk:l=>2+Math.floor(l/10)},
 rev:{n:'ยาคืนชีพ',g:'命',c:'#fff1b8',cd:300,h:6,c3:12,min:3,mk:()=>1}};
const PKK=Object.keys(PK);let LEGQ=1,PSEL=1;const PCD={};
const plKey=(k,g,q)=>k+'|'+g+'|'+q,plParse=s=>{const[k,g,q]=s.split('|');return{k,g:+g,q:+q}};
const plName=(g,q,k)=>`${PK[k].n} ${g?GRD[g].n:'สมุนไพร'}·${QN[q]}`;
function plCount(k){let n=0;for(const s in S.pl)if(s.startsWith(k+'|'))n+=S.pl[s];return n}
function plAdd(k,g,q,n){const s=plKey(k,g,q);S.pl[s]=(S.pl[s]||0)+n;if(S.pl[s]<=0)delete S.pl[s];if(k==='heal'||k==='qi'){S.pill[k]=plCount(k);S.plT[k]=S.pill[k]}}
function legG(){return S.nq&&!S.nq.out?0:clamp(gOf(Math.max(1,S.p.r)),1,22)}
// new-grade herbs (11-15) only in origin-realm cities, and only for a master alchemist (proficiency 20)
function pcCap(st){const b=st.own?10:clamp(cityTier(st)+1,1,10);return st.w==='MX'&&S.prof.alch.lv>=20?Math.max(b,clamp(cityTier(st),1,15)):b}
function rGOf(g){let r=1;for(let i=1;i<=MAXR;i++)if(gOf(i)<=g)r=i;return r}
// value of one pill, used to pick which to swallow / which to drop
function plVal(k,g,q){const p=S.p;if(k==='heal'){if(g===0)return 20;const fl=Math.min(80*POW(p.r,p.s),80*POW(rGOf(g),9));return((g<legG()?0:.2+.015*(g-1))*PS.mhp+fl)*QM[q]}
 const gp=legG(),eff=g===0?.3:clamp(1-.2*Math.max(0,gp-g),.2,1.2);
 if(k==='sp')return(.3+.02*g)*PS.msp*QM[q]*eff;if(k==='qi')return .25*QM[q]*eff;if(k==='regen')return(.3+.02*g)*(g<gp?Math.min(80*POW(S.p.r,S.p.s),80*POW(rGOf(g),9))*3:PS.mhp)*QM[q];
 if(k==='atk')return(.10+.02*g)*QM[q]*eff;if(k==='def')return(.12+.02*g)*QM[q]*eff;if(k==='spd')return(.10+.015*g)*QM[q]*eff;if(k==='rev')return Math.min(1,(.3+.03*g)*QM[q]);return 0}
function plList(k){const o=[];for(const s in S.pl){const P=plParse(s);if(P.k===k&&S.pl[s]>0)o.push({...P,s,n:S.pl[s],v:plVal(P.k,P.g,P.q)})}return o.sort((a,b)=>a.v-b.v)}
// keep S.pill.heal / S.pill.qi (used all over the old code) mirrored; pills added the old way become graded pills
function plSync(){if(!S)return;if(!S.pl){S.pl={};S.plT={heal:0,qi:0};LEGQ=2}
 for(const k of['heal','qi']){const cur=S.pill[k]||0,t=S.plT[k]||0;if(cur>t)plAdd(k,legG(),LEGQ,cur-t);else if(cur<t){let d=t-cur;for(const x of plList(k)){const m=Math.min(d,x.n);plAdd(k,x.g,x.q,-m);d-=m;if(!d)break}}
  S.pill[k]=plCount(k);S.plT[k]=S.pill[k]}LEGQ=1}
function plTake(x){plAdd(x.k,x.g,x.q,-1)}
function plFx(c){fxRing(PL.x,PL.y,c,1.2);sparks(PL.x,PL.y,c,10,1,2.5);dirty=1}
function plUse(k,which){if(!S||!SC)return;plSync();const p=S.p,K=PK[k];if(S.p.hp<=0)return;const L=plList(k);if(!L.length){toast(`ไม่มี${K.n}`,'war');return}
 if((PCD[k]||0)>0){toast(`${K.n} ยังใช้ไม่ได้ อีก ${PCD[k].toFixed(1)} วินาที`,'war');return}
 let x=which?L.find(o=>o.s===which):null;
 if(!x){if(k==='heal'){if(p.hp>=PS.mhp)return;const miss=PS.mhp-p.hp;x=L.find(o=>o.v>=miss)||L[L.length-1]}else x=L[L.length-1]}
 if(!x)return;
 if(k==='heal'){if(p.hp>=PS.mhp){toast('โลหิตเต็มแล้ว','war');return}p.hp=Math.min(PS.mhp,p.hp+x.v);num(PL.x,PL.y-1,x.v,'#7fe8a0')}
 else if(k==='sp'){if(p.sp>=PS.msp){toast('พลังเต็มแล้ว','war');return}p.sp=Math.min(PS.msp,p.sp+x.v)}
 else if(k==='qi'){if(p.r<1){toast('ยังไม่เปิดเส้นลมปราณ ใช้ยารวมปราณไม่ได้','war');return}if(p.full){toast('ปราณเต็มแล้ว','war');return}gainQi(qiNeed(p.r,p.s)*x.v)}
 else if(k==='regen'){PL.rg={ps:x.v/10,t:10}}
 else if(k==='atk'||k==='def'||k==='spd'){p.pb=p.pb||{};const b=p.pb[k];if(!b||b.u<S.t||b.v<=x.v)p.pb[k]={v:x.v,u:S.t+60};else{toast('ยาที่ออกฤทธิ์อยู่แรงกว่า','war');return}floatTxt(PL.x,PL.y-1.5,`${K.n} +${Math.round(x.v*100)}%`,K.c)}
 else if(k==='rev'){toast('ยาคืนชีพจะออกฤทธิ์เองเมื่อสิ้นลม','');return}
 plTake(x);PCD[k]=K.cd;plFx(K.c)}
usePill=function(k){if(PK[k])plUse(k)};
// buffs into stats
{const _p=pst;pst=function(){const o=_p.apply(this,arguments);const b=S&&S.p.pb;if(b){const t=S.t;if(b.atk&&b.atk.u>t)o.atk*=1+b.atk.v;if(b.def&&b.def.u>t)o.def*=1+b.def.v;if(b.spd&&b.spd.u>t)o.spd*=1+b.spd.v}return o}}
{const _u=update;update=function(dt){for(const k in PCD)if(PCD[k]>0)PCD[k]-=dt;if(PL.rg&&PL.rg.t>0&&S.p.hp>0){const d=Math.min(dt,PL.rg.t);PL.rg.t-=d;S.p.hp=Math.min(PS.mhp,S.p.hp+PL.rg.ps*d)}
 if(S&&(S.pill.heal!==(S.plT&&S.plT.heal)||S.pill.qi!==(S.plT&&S.plT.qi)||!S.pl))plSync();return _u.apply(this,arguments)}}
// revive pill
{const _md=meDown;meDown=function(e){if(S&&SC&&SC.kind!=='arena'&&(PCD.rev||0)<=0){plSync();const L=plList('rev');if(L.length){const x=L[L.length-1];plTake(x);PCD.rev=PK.rev.cd;S.p.hp=Math.max(1,PS.mhp*x.v);PL.invul=2;banner('ยาคืนชีพ','โอสถปลุกชีวิตกลับคืน','#fff1b8',1.8,1);pillar(PL.x,PL.y,'#fff1b8',1,.7);shock(PL.x,PL.y,'#fff1b8',4,.6,0,8);return}}return _md.apply(this,arguments)}}
// quality roll when brewing
function rollQ(g){const P=S.prof.alch,over=clamp(P.lv-profReq(Math.max(1,g)),0,12),st=here(),own=st&&st.own;let x=R()+.045*over+(own?.05:0);let q=x<.2?0:x<.5?1:x<.8?2:x<.95?3:4;
 if(g>=9){if(R()<.004+.003*over)q=6;else if(R()<.025+.01*over)q=Math.max(q,5)}return q}
function qOdds(g){const P=S.prof.alch,over=clamp(P.lv-profReq(Math.max(1,g)),0,12),s=.045*over,cdf=t=>clamp(t-s,0,1),a=[cdf(.2),cdf(.5)-cdf(.2),cdf(.8)-cdf(.5),cdf(.95)-cdf(.8),1-cdf(.95)];return{a,t5:g>=9?.025+.01*over:0,t6:g>=9?.004+.003*over:0}}
function brewPill(k,g){const st=here();if(!st)return;const P=S.prof.alch,K=PK[k],cityCap=pcCap(st);
 if(g>cityCap){toast('เตาโอสถที่นี่รับสมุนไพรระดับนี้ไม่ได้','war');return}if(K.min&&g<K.min){toast(`${K.n}ต้องใช้สมุนไพรระดับ${GRD[K.min].n}ขึ้นไป`,'war');return}
 if(!hasMat('h',g,K.h)){toast(`${matName('h',g)}ไม่พอ`,'war');return}if(K.o&&!hasMat('o',g,K.o)){toast(`${matName('o',g)}ไม่พอ`,'war');return}
 if(K.c3&&!pay({c:Math.round(K.c3*V(rGOf(g)))}))return;S.mat.h[g]-=K.h;if(K.o)S.mat.o[g]-=K.o;
 const ok=R()<profChance(P.lv,g);profGain('alch',g,ok);if(!ok){toast('ปรุงยาล้มเหลว ตัวยาไหม้เป็นเถ้า','war');openBld('alch');return}
 const q=rollQ(g),n=K.mk(P.lv);plAdd(k,g,q,n);sparks(PL.x,PL.y,QC[q],20+q*6,1,3);if(q>=5){shock(PL.x,PL.y,QC[q],3,.6,0,8);banner(QN[q],`${K.n}คุณภาพ${QN[q]}ถือกำเนิด!`,QC[q],2.2,1)}
 toast(`ปรุงสำเร็จ: ${plName(g,q,k)} ×${n}`,q>=3?'gold':'');if(q>=4)log(`ปรุง${plName(g,q,k)} ×${n}`,'gold');openBld('alch');save()}
{const _d=doAlch;doAlch=function(v){if(PK[v])return brewPill(v,PSEL);return _d.apply(this,arguments)}}
{const _ax=actX;actX=function(k,v,x){if(k==='psel'){PSEL=+v;openBld('alch');return true}if(k==='plu'){const P=plParse(v);plUse(P.k,v);return true}return _ax.apply(this,arguments)}}
function pillShopH(st){const P=S.prof.alch,cityCap=pcCap(st);PSEL=clamp(PSEL,1,cityCap);const g=PSEL,ch=Math.round(profChance(P.lv,g)*100),O=qOdds(g);
 let h=`<h3>ปรุงยาโอสถ</h3><p class="note">เลือกระดับสมุนไพร (เตาที่นี่รับได้ถึงระดับ ${cityCap}) · ยิ่งฝีมือสูงกว่าระดับ ยิ่งได้คุณภาพดี · คุณภาพ ฟ้าดิน/เทพ ปรุงได้เฉพาะสมุนไพรเหนือขั้นบรรพกาล (ดาราจักร สรรสร้าง)</p>${tierSel(g,cityCap,'psel')}
 <p class="note">โอกาสคุณภาพที่ระดับนี้: ${O.a.map((v,i)=>`<span style="color:${QC[i]}">${QN[i]} ${Math.round(v*100)}%</span>`).join(' · ')}${O.t5?` · <span style="color:${QC[5]}">ฟ้าดิน ${(O.t5*100).toFixed(1)}%</span> · <span style="color:${QC[6]}">เทพ ${(O.t6*100).toFixed(1)}%</span>`:''}</p><div class="acts">`;
 for(const k of PKK){const K=PK[k],bad=K.min&&g<K.min;h+=`<button class="act ${bad?'dis':''}" data-a="alc:${k}"><span class="g" style="color:${K.c}">${K.g}</span><span><b>${K.n} ×${K.mk(P.lv)}</b><small>${bad?`ต้องสมุนไพรระดับ ${K.min} ขึ้นไป`:`${matH('h',g,K.h)}${K.o?' '+matH('o',g,K.o):''}${K.c3?' '+costH({c:Math.round(K.c3*V(rGOf(g)))}):''} · สำเร็จ ${ch}% · ${plDesc(k,g,2)}`}</small></span></button>`}
 return h+'</div>'}
function plDesc(k,g,q){const v=plVal(k,g,q),P=x=>Math.round(x*100)+'%';
 return k==='heal'?`ฟื้น ${nf(v)} โลหิต`:k==='sp'?`ฟื้นพลัง ${nf(v)}`:k==='qi'?`ปราณ +${P(v)} ของขั้น`:k==='regen'?`ฟื้น ${nf(v)} ใน 10 วิ`:k==='atk'?`โจมตี +${P(v)} 60 วิ`:k==='def'?`ป้องกัน +${P(v)} 60 วิ`:k==='spd'?`ความเร็ว +${P(v)} 60 วิ`:`ตายแล้วฟื้นด้วยโลหิต ${P(v)}`}
{const _ah=alchH;alchH=function(st,lv){let h=_ah(st,lv);h=h.replace(/<button class="act [^"]*" data-a="alc:heal">[\s\S]*?<\/button>/,'').replace(/<button class="act [^"]*" data-a="alc:qi">[\s\S]*?<\/button>/,'');return pillShopH(st)+h}}
// pill bag on the character tab
function pillBagH(){plSync();let h='';for(const k of PKK){const L=plList(k).reverse();if(!L.length)continue;const K=PK[k];
 h+=`<div class="row" style="flex-wrap:wrap;gap:4px;align-items:center"><span style="color:${K.c};min-width:9em">${K.g} ${K.n}</span>${L.map(x=>`<button class="sbtn" data-a="plu:${x.s}" title="${plDesc(k,x.g,x.q)}" style="color:${QC[x.q]}">${x.g?GRD[x.g].n:'สมุนไพร'}·${QN[x.q]} ×${x.n}</button>`).join('')}</div>`}
 const b=S.p.pb||{},act=['atk','def','spd'].filter(k=>b[k]&&b[k].u>S.t).map(k=>`${PK[k].n} +${Math.round(b[k].v*100)}% (${Math.ceil(b[k].u-S.t)} วิ)`);
 return`<h3>คลังยา</h3><div class="card" style="padding:6px 10px">${h||'<p class="note">ยังไม่มียา · ปรุงได้ที่หอโอสถ</p>'}${act.length?`<p class="note">ฤทธิ์ยาที่ทำงาน: ${act.join(' · ')}</p>`:''}<p class="note">แตะเพื่อใช้ · Q ใช้ยาฟื้นโลหิตที่พอดีกับโลหิตที่ขาด · ยาคืนชีพออกฤทธิ์เองเมื่อสิ้นลม</p></div>`}
{const _ph=panelHTML;panelHTML=function(){let h=_ph.apply(this,arguments);if(tab==='me'&&S){h=h.replace('<small>ฟื้น 50% (Q)</small>','<small>เลือกเม็ดที่พอดีกับโลหิตที่ขาด (Q) · คูลดาวน์ 8 วิ</small>');const i=h.indexOf('<h3>เส้นทางขอบเขต</h3>');h=i>=0?h.slice(0,i)+pillBagH()+h.slice(i):h+pillBagH()}return h}}
// cooldown on the heal button
{const _bs=buildSkbar;buildSkbar=function(){_bs.apply(this,arguments);const b=document.querySelector('#skbar [data-k=heal]');if(b&&!b.querySelector('#cdheal'))b.insertAdjacentHTML('beforeend','<i class="cd" id="cdheal"></i>')}}
{const _s=updSkbar;updSkbar=function(){_s.apply(this,arguments);const el=$('#cdheal');if(el)el.style.height=(Math.max(0,PCD.heal||0)/PK.heal.cd*100)+'%'}}
// batch brew knows the new pills
Object.assign(ABN,{sp:PK.sp.n,regen:PK.regen.n,atk:PK.atk.n,def:PK.def.n,spd:PK.spd.n,rev:PK.rev.n});
abRun=function(){const n=Math.min(500,Math.max(1,AB.n)),hs=()=>S.mat.h.reduce((a,b)=>a+(b||0),0)+S.mat.o.reduce((a,b)=>a+(b||0),0),cnt=k=>PK[k]?plCount(k):k==='brk'?Object.values(S.pill.brk).reduce((a,b)=>a+b,0):0,ART={body:1,cult:1,cmb:1};
 const res={};FQ=1;try{for(const k of AB.ks){const r=res[k]={t:0,f:0,got:0},c0=cnt(k);
  for(let i=0;i<n;i++){const h=hs(),b=cnt(k);doAlch(k);if(hs()===h)break;r.t++;if(!(k in ART)&&cnt(k)===b)r.f++}r.got=cnt(k)-c0;if(k in ART){const A=artOf(S.p.as[k]);r.lv=A?A.lv:0}}}finally{FQ=0}
 const parts=AB.ks.filter(k=>res[k].t).map(k=>{const r=res[k];return k in ART?`${ABN[k]} ×${r.t} (เคล็ดวิชาชั้น ${r.lv})`:`${ABN[k]} ปรุง ${r.t} สำเร็จ ${r.t-r.f} ได้ ${r.got} เม็ด`});
 if(!parts.length){toast('วัตถุดิบไม่พอ หรือฝีมือ/เตาไม่ถึง','war');openBld('alch');return}
 toast(`ปรุงรวด · ${parts.join(' · ')}`,'gold');log(`ปรุงรวด: ${parts.join(' · ')}`,'gold');sparks(PL.x,PL.y,'#7fe8a0',30,1,3);save();dirty=1;openBld('alch')};
