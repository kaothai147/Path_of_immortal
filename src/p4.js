// ═════════════ player stats
const gOf=r=>r>=27?Math.min(22,r-16):r>=26?10:r>=23?9:clamp(1+Math.floor((r-1)/2),1,8);
function matchEl(el){return!!(S&&S.p.root.el.includes(el))}
function eqItems(){return['wpn','arm','acc'].map(s=>S.inv.find(i=>i.id===S.p.eq[s])).filter(Boolean)}
function eqB(k){let v=0;for(const it of eqItems())v+=(it[k]||0)*itMul(it)*(matchEl(it.el)?1.5:1);return v}
let PS=null;
// heaven matches the cultivator's fortune: the same special multipliers the player carries (root, dao, stars, heaven way, heaven body, scripture)
function tribPM(){return(1+daoAll())*(1+oBon())*xMul(0)*(isAll()?10:1)*(typeof bmPow==='function'?bmPow():1)}
function pst(){const p=S.p,b=POW(p.r,p.s),RT=ROOTS[p.root.t],A=artAgg(),inj=p.inj>S.t?.7:1,bers=A.berserk&&PS&&p.hp<PS.mhp*.4?1+A.berserk:1;
 const DA=(1+daoAll())*(1+oBon())*xMul(0)*(isAll()?10:1)*(typeof bmPow==='function'?bmPow():1);return{atk:10*b*(1+eqB('pw')+RT.pw+A.atk)*inj*bers*DA*(1+wayLv('sword')*.008),def:6*b*(1+eqB('gd')+A.def)*inj*DA,mhp:80*b*(1+eqB('hp')+A.hp)*(1+A.hpx)*DA*(1+wayLv('life')*.01),msp:100+8*p.r,spd:4.4*(1+.1*p.r+.006*p.s)*(1+A.spd)*(1+wayLv('space')*.006),
  cr:.05+eqB('cr')+A.cr+wayLv('death')*.0015,cult:xMul(1)*(typeof bmCult==='function'?bmCult():1)*RT.sp*(1+eqB('sp')+A.cult)*(1+A.cultx)*(1+essB())*(1+daoSum()*.002)*(1+wayLv('time')*.008)*(1+oBon()),bk:RT.bk+eqB('bk')+A.bk+wayLv('fate')*.0008,r:p.r,s:p.s,L:Lof(p.r,p.s),A}}
const PL={x:0,y:0,face:[0,1],atkCd:0,cds:{},invul:0,med:false,path:null,anim:0,moving:false,hurtT:0,orbit:null,swing:0,target:null};

// ═════════════ log / toast
function log(s,cls){S.logs.unshift({d:S.day,s,cls:cls||''});if(S.logs.length>160)S.logs.pop();if(tab==='log')dirty=1}
function toast(s,cls){const el=document.createElement('div');el.className='tst '+(cls||'');el.textContent=s;const b=$('#toast');b.prepend(el);while(b.children.length>4)b.lastChild.remove();setTimeout(()=>el.remove(),4200)}
function flash(){const f=$('#flash');f.style.transition='none';f.style.opacity=.85;requestAnimationFrame(()=>{f.style.transition='opacity .9s';f.style.opacity=0})}

// ═════════════ qi & breakthrough
function gainQi(q){const p=S.p;if(q<=0)return;p.qi+=q;
 if(p.r===0&&p.qi>=qiNeed(0,1)){p.r=1;p.s=1;p.qi=0;PS=pst();p.hp=PS.mhp;flash();toast('เปิดเส้นลมปราณสำเร็จ! ก้าวสู่ขอบเขตหลอมปราณ','gold');log('ลมปราณแรกไหลเวียนทั่วร่าง ท่านก้าวพ้นปุถุชนสู่ขอบเขตหลอมปราณ ขั้นหนึ่ง','gold');dirty=1;return}
 while(p.r>0&&p.s<STG&&p.qi>=qiNeed(p.r,p.s)){p.qi-=qiNeed(p.r,p.s);p.s++;PS=pst();p.hp=Math.min(PS.mhp,p.hp+PS.mhp*.3);toast(`ทะลวงสู่${rName(p.r,p.s)}`,'gold');log(`ทะลวงขั้นย่อยสำเร็จ · ${rName(p.r,p.s)}`,'gold');stageFx(false);dirty=1}
 if(p.r>0&&p.s>=STG&&p.qi>=qiNeed(p.r,p.s)){if(!p.full){p.full=1;toast('ปราณเต็มเปี่ยม พร้อมทะลวงขอบเขตใหญ่','gold');dirty=1}p.qi=qiNeed(p.r,p.s)}else p.full=0}
function brkChance(){const p=S.p;let c=.62-.025*p.r+PS.bk;if(S.pill.brk[p.r+1]>0)c+=.3;const st=here();if(st&&st.own&&st.b.alch)c+=.015*st.b.alch;if(p.inj>S.t)c-=.2;return clamp(c,.05,.97)}
function needPlat(){const n=S.p.r+1;return n===ASC_I||n===ASC_G}
function nearPlat(){return SC&&SC.kind==='world'&&hyp(PL.x-S.W[SC.w].plat.x,PL.y-S.W[SC.w].plat.y)<4}
let TRIB=null;
function tryBreak(){const p=S.p;if(p.r<1||p.s<STG||p.qi<qiNeed(p.r,p.s)){toast('ปราณยังไม่เต็มขั้นเก้า','war');return}if(p.r>=MAXR){toast('ถึงจุดสูงสุดแห่งวิถีแล้ว','gold');return}{const m=brkReq();if(m){toast(m,'war');return}}if(p.r>=15&&!inOuter()){toast(`ขอบเขต${REALM[p.r+1].n}ต้องทะลวงในแดนนอกเท่านั้น`,'war');return}
 if(needPlat()&&!nearPlat()){toast('การทะลวงครั้งนี้ต้องทำที่แท่นเหินฟ้า ดูตำแหน่งบนแผนที่ย่อ','war');return}
 if(TRIB||PL.lock>0){return}
 if(p.r+1>=3&&p.hp<PS.mhp*.7){toast('ทัณฑ์สวรรค์รุนแรงนัก ฟื้นโลหิตให้เกิน 70% ก่อนทะลวง','war');return}
 const ch=brkChance(),used=S.pill.brk[p.r+1]>0;if(used)S.pill.brk[p.r+1]--;PL.med=false;
 if(R()>ch){p.qi*=.6;p.inj=S.t+DAY;PS=pst();p.hp=Math.min(p.hp,PS.mhp*.5);failFx();log(`ทะลวงสู่${REALM[p.r+1].n}ล้มเหลว (โอกาส ${Math.round(ch*100)}%) · เสียปราณ 40% และบาดเจ็บ 1 วัน`,'war');dirty=1;return}
 PL.lock=1.5;toast('รวบรวมปราณทั่วร่าง กระแทกคอขวดแห่งขอบเขต...','gold');fxAdd({layer:'s',T:1.5,draw(f,q){ctx.globalAlpha=.45*q;ctx.fillStyle='#05030c';ctx.fillRect(0,0,cw,ch);ctx.globalAlpha=1},end(){shake(4);
 if(p.r+1>=3){TRIB={t:0,next:1.6,n:0,r:p.r+1,eye:typeof eyeRoll==='function'?eyeRoll(p.r+1):0};if(TRIB.eye){eyeIntro();return}banner('ทัณฑ์สวรรค์',cw<520?'วงแดงพุ่งหลบ · วงม่วงกดกันให้ตรงจังหวะ':'สายฟ้า 9 ครั้ง · วงแดงให้พุ่งหลบ วงม่วงให้กดกันตรงจังหวะ · ฟื้นได้ด้วยยาเท่านั้น','#c39bff',2.6,1,1);log(`ฟ้าดินสะเทือน ทัณฑ์สวรรค์แห่งขอบเขต${REALM[p.r+1].n}ลงมา`,'war');return}
 breakDone()}})}
function breakDone(){const p=S.p;p.r++;p.s=1;p.qi=0;p.full=0;PS=pst();p.hp=PS.mhp;p.sp=PS.msp;stageFx(true);
 toast(`ทะลวงสำเร็จ! ก้าวสู่ขอบเขต${REALM[p.r].n}`,'gold');log(`ทะลวงขอบเขตใหญ่สำเร็จ · บัดนี้คือ${rName(p.r,p.s)} พลังเพิ่มขึ้นมหาศาล`,'gold');
 if(p.r===ASC_I||p.r===ASC_G){const w=p.r===ASC_I?'i':'g';S.unlocked[w]=1;log(`ร่างกายเบาหวิว ประตูสู่${WD[w].n}เปิดออก`,'gold');setTimeout(()=>goWorld(w,null,`เหินสู่${WD[w].n}`),900)}
 dirty=1;save()}
// Nine strikes of two kinds. 'd' = locked bolt: the circle follows the cultivator, then stops for a moment, leave it before the strike to take nothing.
// 'g' = guided bolt: it cannot be outrun, press guard just before it lands to soften it. A strike that is neither dodged nor guarded does the full tribHit damage.
const TRB={r:2.3,lock:.62,lockHi:.54,track:.6,minG:1.15,walk:3.3,perf:.22,ok:.46,perfM:.15,okM:.5};
function tribKind(T,n){if(!T.ks){const a=['d','g'];while(a.length<8){const c=R()<.5?'d':'g',L=a.length;a.push(a[L-1]===c&&a[L-2]===c?(c==='d'?'g':'d'):c)}a.push('g');T.ks=a}return T.ks[n-1]}
const tribTele=()=>TRIB&&SC?SC.fx.find(f=>f.k==='tele'&&f.trib&&!f.done):null;
function tribGuard(){const f=tribTele();if(!f)return false;
 if(f.kind==='d'){if(!f.wrong){f.wrong=1;floatTxt(PL.x,PL.y-1.6,'ลูกนี้ต้องพุ่งหลบ!','#ffb35c')}return false}
 if(f.gT!=null)return false; // one attempt per strike, so mashing the button does not work
 f.gT=f.T-f.t;shock(PL.x,PL.y,'#9fe0ff',1.5,.3,0,5);if(f.gT>TRB.ok)floatTxt(PL.x,PL.y-1.6,'กันเร็วไป!','#ffb35c');return true}
function tribStep(dt){const T=TRIB;T.t+=dt;T.next-=dt;
 if(T.ax==null){T.ax=PL.x;T.ay=PL.y;T.dod=0;T.grd=0}
 if(T.pending&&!SC.fx.some(f=>f.k==='tele'&&f.trib))T.pending=0;
 {const f=tribTele(),k=f&&f.lk?1:Math.min(1,dt*9),X=f&&f.lk?f.x:PL.x,Y=f&&f.lk?f.y:PL.y;T.ax+=(X-T.ax)*k;T.ay+=(Y-T.ay)*k} // where heaven is aiming
 if(T.n<9&&!T.pending&&T.next<=0){T.n++;T.pending=1;const n=T.n,kind=tribKind(T,n),lock=n<5?TRB.lock:TRB.lockHi,base=(n===9?1.3:.9)*(typeof tribTeleMul==='function'?tribTeleMul():1);
  SC.fx.push({k:'tele',trib:1,layer:'tb',kind,x:PL.x,y:PL.y,r:TRB.r,t:0,T:kind==='d'?Math.max(base,TRB.track+lock):Math.max(base,TRB.minG),draw:tribMark,
   upd(f){if(f.lk)return;f.x=PL.x;f.y=PL.y;if(kind==='d'&&f.t>=f.T-lock)f.lk=1},
   hit(){if(TRIB!==T)return;T.pending=0;T.next=2.1;const x=this.x,y=this.y,big=n===9;T.ax=x;T.ay=y;tribBolt(x,y,n,T.r);shake(big?16:7);
    if(kind==='d'&&hyp(PL.x-x,PL.y-y)>this.r){T.dod++;floatTxt(PL.x,PL.y-1.8,`หลบพ้น! ${n}/9`,'#9fe0ff');shock(PL.x,PL.y,'#9fe0ff',1.8,.35,0,5);return}
    // heaven strikes like a cultivator of the target realm: weak defence or thin gear can be one-shot
    let d=tribHit(T,n),res='';if(S.p.buff.guard>S.t)d*=.4;
    if(kind==='g'&&this.gT!=null&&this.gT<=TRB.ok){const pf=this.gT<=TRB.perf;d*=pf?TRB.perfM:TRB.okM;T.grd++;res=pf?' · กันสมบูรณ์!':' · กันได้';shock(PL.x,PL.y,pf?'#fff7a8':'#9fe0ff',pf?3:2,.45,0,8);sparks(PL.x,PL.y-.4,pf?'#fff7a8':'#9fe0ff',pf?26:12,0,5)}
    if(S.p.shield>0){const ab=Math.min(S.p.shield,d);S.p.shield-=ab;d-=ab;if(S.p.shield<=0)bellBreak()}
    S.p.hp-=d;num(PL.x,PL.y,d,T.eye?'#ff4a60':'#c39bff',1);floatTxt(PL.x,PL.y-1.8,`${T.eye?'ลำแสงเนตรโลหิต':'สายฟ้า'}ที่ ${n}/9${res}`,T.eye?'#ffb0b8':'#e8d8ff');if(S.p.hp<=0)tribFail()}})}
 if(TRIB===T&&T.n>=9&&!T.pending){log(`ฝ่าทัณฑ์สวรรค์ครบ 9 ครั้ง · หลบพ้น ${T.dod} · กันได้ ${T.grd}`,'gold');TRIB=null;breakDone();if(T.eye)eyeReward()}}
// ground mark of the coming strike, drawn above the storm. Gold dashed = still tracking, red = locked, get out. Violet = guard when the closing ring meets the inner one
function tribMark(f){const X=sx(f.x),Y=sy(f.y),z=TZ(),left=f.T-f.t,mob=document.body.classList.contains('mob');let txt,c;ctx.save();
 if(f.kind==='d'){const Rr=f.r*z;c=f.lk?'#ff5a3a':'#ffd27a';txt=f.lk?`หลบ! ${mob?'กด 閃':'กด Shift'}`:'ล็อกเป้า...';
  ctx.fillStyle=f.lk?'rgba(255,70,40,.16)':'rgba(255,210,122,.08)';ctx.beginPath();ctx.arc(X,Y,Rr,0,6.283);ctx.fill();
  if(f.lk){const L=f.lkT||(f.lkT=left);ctx.fillStyle='rgba(255,90,50,.34)';ctx.beginPath();ctx.arc(X,Y,Rr*Math.min(1,1-left/L),0,6.283);ctx.fill()}else ctx.setLineDash([10,8]);
  ctx.lineDashOffset=-f.t*40;ctx.strokeStyle=c;ctx.lineWidth=f.lk?4:2.5;ctx.beginPath();ctx.arc(X,Y,Rr,0,6.283);ctx.stroke();ctx.setLineDash([])}
 else{const r0=.8*z,now=f.gT==null&&left<=TRB.perf,Rr=r0*(1+Math.max(0,left-TRB.perf/2)*2.6),ok=f.gT!=null&&f.gT<=TRB.ok;c=now||ok?'#ffffff':'#c39bff';txt=f.gT!=null?(ok?'ตั้งรับ!':'เร็วไป'):now?'กัน!':`รอจังหวะ ${mob?'กด 擋':'กด J / คลิก'}`;
  ctx.fillStyle=now?'rgba(255,255,255,.3)':'rgba(195,155,255,.14)';ctx.beginPath();ctx.arc(X,Y,r0,0,6.283);ctx.fill();ctx.strokeStyle=c;ctx.lineWidth=now?5:2.5;ctx.beginPath();ctx.arc(X,Y,r0,0,6.283);ctx.stroke();
  if(f.gT==null){ctx.strokeStyle=now?'#fff7a8':'#e0c8ff';ctx.lineWidth=4;ctx.beginPath();ctx.arc(X,Y,Rr,0,6.283);ctx.stroke()}}
 ctx.font='700 15px Anuphan, sans-serif';ctx.textAlign='center';ctx.textBaseline='top';ctx.lineWidth=4;ctx.strokeStyle='rgba(0,0,0,.85)';let ty=Y+(f.kind==='d'?f.r:1.1)*z+6;if(ty>ch-(mob?24:100))ty=Y-3.7*z; // near the bottom edge the label moves above the head
 ctx.strokeText(txt,X,ty);ctx.fillStyle=c;ctx.fillText(txt,X,ty);ctx.restore()}
function tribFail(){const p=S.p;TRIB=null;failFx();SC.fx=SC.fx.filter(f=>f.k!=='tele');p.hp=PS.mhp*.15;p.qi*=.5;p.inj=S.t+DAY*2;PS=pst();toast('ทัณฑ์สวรรค์พิฆาต! ทะลวงล้มเหลว','war');log('ร่างแหลกเหลวใต้ทัณฑ์สวรรค์ เสียปราณครึ่งหนึ่งและบาดเจ็บ 2 วัน','war');dirty=1}

// ═════════════ combat
function dmgCalc(A,D,m){let a=A.atk*m,d=a*a/(a+D.def);const g=A.r-D.r;d*=g<0?Math.pow(.15,-g*(1-(A.pres||0))):1+.6*g*(1-(D.pres||0));let cr=false;if(R()<(A.cr||.04)){d*=1.8+(A.crd||0);cr=true}return[d*(.9+R()*.2),cr]}
function hurtFoe(e,m,el,np){if(e.dead)return;const A=PS.A,big=e.boss||e.lord||e.king||e.chief;let[d,cr]=dmgCalc({atk:PS.atk*(el&&matchEl(el)?1.3:1)*(1+daoEl(el)),r:PS.r,cr:PS.cr,pres:A.pres,crd:A.crd},e,m*(big?1+A.crush:1));if(e.dr)d*=1-e.dr;e.hp-=d;e.aggro=true;e.flash=.12;num(e.x,e.y-.6,d,cr?'#ffd84a':'#ffffff',cr);
 if(A.ls)S.p.hp=Math.min(PS.mhp,S.p.hp+d*A.ls);artXp('cmb',.4);
 if(!np&&!e.dead){if(A.kb&&!big){const dd=hyp(e.x-PL.x,e.y-PL.y)||1;moveEnt(e,(e.x-PL.x)/dd*.5,(e.y-PL.y)/dd*.5)}if(A.stun&&R()<A.stun){e.stun=Math.max(e.stun||0,big?.5:1.2);floatTxt(e.x,e.y-1.4,'ชะงัก!','#ffe08a')}if(A.burn)e.burn={t:3,d:d*A.burn/3};
  if(A.chainp&&R()<A.chainp){let cur=e;const done=new Set([e]);for(let i=0;i<2;i++){let b=null,bd=4;for(const o of SC.foes){if(o.dead||done.has(o))continue;const q=hyp(o.x-cur.x,o.y-cur.y);if(q<bd){bd=q;b=o}}if(!b)break;done.add(b);fxLine(cur,b,'#c39bff');hurtFoe(b,m*.6,el,1);cur=b}fxBolt(e.x,e.y)}}
 if(e.hp<=0)killFoe(e)}
function hurtMe(e,m){if(PL.invul>0||S.p.hp<=0)return;const A=PS.A;if(A.dodge&&R()<A.dodge){floatTxt(PL.x,PL.y-1.4,'หลบ!','#9fe0ff');return}
 let[d]=dmgCalc(e,{def:PS.def,r:PS.r,pres:A.pres},m);if(S.p.buff.guard>S.t)d*=.4;d*=1-A.dr;if(isOrig())d*=.9;
 if(S.p.shield>0){const ab=Math.min(S.p.shield,d);S.p.shield-=ab;d-=ab;if(S.p.shield<=0)bellBreak();if(d<=0){floatTxt(PL.x,PL.y-1.4,'ดูดซับ','#ffd27a');return}}
 if(A.refl&&e&&!e.dead&&e.hp){const rd=d*A.refl;e.hp-=rd;num(e.x,e.y-.6,rd,'#ffb35c');if(e.hp<=0)killFoe(e)}
 S.p.hp-=d;PL.med=false;PL.hurtT=.2;num(PL.x,PL.y-.8,d,'#ff6a55');artXp('body',1+d/PS.mhp*25);
 if(S.p.hp<=0&&A.undying&&S.t>(S.p.undyT||-999)){S.p.undyT=S.t+90;S.p.hp=PS.mhp*.3;PL.invul=1.2;banner('กายาไม่ดับ','ร่างกายปฏิเสธความตาย','#ffd27a',1.8,1);pillar(PL.x,PL.y,'#ffd27a',1.2,.7);return}
 if(S.p.hp<=0)meDown(e)}
function mkFoe(L,w,x,y,o){o=o||{};const[r,s]=rsOf(L),T=o.T||pick(FOE[w]),b=POW(r,s),hm=(o.boss?7:o.lord?9:o.king?12:o.chief?3:1)*T.hp;
 return foeBuff({T,name:o.name||T.n,r,s,L,x,y,hx:x,hy:y,hp:80*b*hm,mhp:80*b*hm,atk:10*b*T.at*(o.boss?1.25:o.lord?1.15:o.king?1.3:1),def:6*b*T.df,cr:.05,spd:(T.sp==='wolf'?3.2:T.sp==='bird'?3.4:2.7)*(o.lord?1.3:1),
  rng:T.rng?5:1.15,cd:R()*1.5,sk:3+R()*3,boss:!!o.boss,lord:!!o.lord,chief:!!o.chief,king:!!o.king,lair:o.lair||0,civ:!!o.civ,raid:o.raid||0,bounty:o.bounty||0,aggro:!!o.aggro,flash:0,f:R()*9,wt:0,vx:0,vy:0,robe:o.robe},o,w)}
// ── great rebalance: every hostile creature wears gear and knows arts fitting its strength, comprehends the dao fully once past the dao gate,
// the strongest of each land may carry a purified five-element root, and all of them get a flat ×2 on everything
function foeBuff(e,o,w){if(e.civ)return e;const big=o.boss||o.lord||o.king||o.chief,r=e.r;
 let gg=clamp(gOf(Math.max(1,r))+(big?1:0)+(R()<.25?1:0),1,10);if(r>=22&&R()<(big?.3:.1))gg=10;if(w==='m'&&r<5)gg=1; // in the mortal realm only แปรเทพ and above wear real gear; the rest carry starter gear
 
 const tg=clamp(gg+(R()<.3?1:0)-(R()<.3?1:0),1,10),eq=1.6;
 const holy=r>=GMAXR&&e.s>=7&&(big||R()<.25);if(holy)gg=10;const pm=holy?POT[5].m:1;
 let A=(1+.16*gg*eq*pm)*(1+.12*tg),D=1+.16*gg*eq*pm,Hh=(1+.14*gg*eq*pm)*(1+.09*tg);
 // foes' laws and daos grow with realm: a few levels at แก่นทอง, full 100 from ผู้ข้ามแดน (r16)
 const flv=r>=DAO_R?(r===DAO_R?5:Math.max(1,Math.round(DAO_MAX*Math.min(1,(r-2)/14)))):0,dao=flv?1+DAO_EL.length*flv*.003:1;A*=dao;D*=dao;Hh*=dao;e.flv=flv;
 if(flv){A*=1+flv*.015;if(w!=='m'){A*=1+flv*.008;Hh*=1+flv*.01;e.cr+=flv*.0015;e.spd*=1+flv*.006*.5}}
 const top=WD[w]&&e.L>=(WD[w].L1||999)-6;const orr=top&&(big||R()<.3);if(orr){A*=1.5;D*=1.25;Hh*=1.25}
 const fgd=typeof GD_R!=='undefined'&&r>=GD_R,fhw=typeof HW_R!=='undefined'&&r>=HW_R?(r>GMAXR?9:r>=GMAXR?(e.s<=2?5:e.s<=5?7:e.s<=7?8:9):Math.min(9,1+2*(r-HW_R))):0;if(fgd){A*=4;D*=4;Hh*=4}if(fhw){const m=1+.35*fhw,hb=big?2.5+.25*fhw:1;A*=m*hb;D*=m*hb;Hh*=m*hb}
 if(r>1){A*=2;D*=2;Hh*=2}else{const k=1/(1+.16*gg*eq);A*=k;D*=k;Hh*=k}e.atk*=A;e.def*=D;e.hp*=Hh;e.mhp*=Hh;e.gg=gg;e.holy=holy;e.tg=tg;e.fdao=dao>1;e.fgd=fgd;e.fhw=fhw;e.oroot=orr;if(orr)e.dr=.1;e.cr=Math.min(.35,e.cr+.012*gg);return e}
function killFoe(e){e.dead=true;galKill(e);S.p.kills++;const gap=PS.L-e.L,eff=gap>12?.05:gap>6?.35:1,DM=RMd();
 if(!e.lord)gainQi(7*QF(e.r)*Math.pow(1.18,e.s-1)*(e.boss?10:e.king?15:e.chief?3:1)*eff*(1+PS.A.qik));if(gap<=6)artXp('cmb',e.boss||e.king?40:e.chief?10:3);
 const st=Math.round(3*V(e.r)*(1+e.s*.15)*(e.boss?12:e.chief?4:1)*(.7+R()*.6)*DM);S.res.s+=st;let got=`+${nf(st)} หินวิญญาณ`;
 if(!e.T.hum&&(e.boss||R()<.45*DM)){const c=Math.round(V(e.r)*(1+e.s*.12)*(e.boss?10:1)*DM);S.res.c+=c;got+=` · แก่นอสูร ${nf(c)}`}
 if(R()<.12*DM){const h=Math.round(2*V(e.r)*(1+e.s*.1)*DM);S.res.h+=h;got+=` · สมุนไพร ${nf(h)}`}
 if(!e.civ&&R()<(e.boss?1:e.chief?.6:e.T.hum?.18:.1)*DM){const g=matTier(e.L),k=e.T.hum?'o':R()<.5?'o':'h',n=(e.boss?ri(2,4):1)*DM;addMat(k,g,n);got+=` · ${matName(k,g)} ×${n}`}
 if(!e.lord&&R()<(e.boss?0:e.chief?.5:.03)*DM){const it=mkItem(gOf(e.r));S.inv.push(it);got+=` · ${it.n}`;log(`${e.name}ทิ้ง${it.n} [${gN(it)}] ไว้`,'gold')}
 fxBurst(e.x,e.y,rCol(e.r));floatTxt(e.x,e.y-1.2,got,'#7fe8d0');
 for(const q of S.q)if(q.k==='hunt'&&q.w===SC.w&&e.L>=q.minL&&!e.lord)qProg(q,1);
 if(e.bounty){const q=S.q.find(q=>q.id===e.bounty);if(q)qProg(q,1)}
 if(e.boss)bossDown(e);
 if(e.king)kingDown(e);
 if(SC.massacre&&!e.lord)massacreKill(e);
 if(e.lord){if(SC.massacre)massacreWin(e);else duelWin()}
 if(e.raid&&!SC.foes.some(f=>f.raid&&!f.dead))raidWon();
 if(e.T&&e.T.hum||e.civ)essAbsorb(e);if(e.okill)e.okill(e);wayXp('death',daoRate()*(e.boss||e.king||e.lord?20:1.5));
 dirty=1}
function meDown(e){const p=S.p;if(SC.kind==='arena'){duelLose();return}
 p.deaths++;const lost=Math.floor(S.res.s*.1);S.res.s-=lost;p.inj=S.t+DAY;PL.med=false;TRIB=null;
 toast(`ถูก${e?e.name:'ศัตรู'}สังหาร! ดวงจิตหนีกลับสู่เมือง เสียหินวิญญาณ ${nf(lost)}`,'war');log(`พ่ายแพ้ต่อ${e?e.name+' ('+rName(e.r,e.s)+')':'ศัตรู'} · เสียหินวิญญาณ ${nf(lost)} และบาดเจ็บ 1 วัน`,'war');
 const last=findSt(p.last)||S.W.m.cities[0];PS=pst();p.hp=PS.mhp*.5;goSettle(last,'ฟื้นคืนสติ')}

// ═════════════ fx
function num(x,y,v,c,big){SC.fx.push({k:'num',x:x+(R()-.5)*.4,y,s:nf(v),c,t:0,T:.9,big})}
function floatTxt(x,y,s,c){SC.fx.push({k:'num',x,y,s,c,t:0,T:1.6,txt:1})}
function fxRing(x,y,c,r){SC.fx.push({k:'ring',x,y,c,r,t:0,T:.5})}
function fxBurst(x,y,c){for(let i=0;i<12;i++){const a=R()*6.28,v=1.5+R()*3;SC.fx.push({k:'pt',x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,c,t:0,T:.5+R()*.3})}}
function fxBolt(x,y){SC.fx.push({k:'bolt',x,y,t:0,T:.3})}
function fxLine(a,b,c){SC.fx.push({k:'line',x:a.x,y:a.y,x2:b.x,y2:b.y,c,t:0,T:.25})}

// ═════════════ movement & paths
function canAt(sc,x,y,r){return walkable(sc,x-r,y-r)&&walkable(sc,x+r,y-r)&&walkable(sc,x-r,y+r)&&walkable(sc,x+r,y+r)}
function moveEnt(o,dx,dy,r){r=r||.28;let mv=false;const wm=WALKM;if(SC.lz&&o.T)WALKM=o.sea?2:1;if(dx&&canAt(SC,o.x+dx,o.y,r)){o.x+=dx;mv=true}if(dy&&canAt(SC,o.x,o.y+dy,r)){o.y+=dy;mv=true}WALKM=wm;
 if(o===PL&&!mv&&seaBump===S.t&&!(S.t<seaMsgT)){seaMsgT=S.t+4;toast(`ต้องถึงขั้น${REALM[SEA_R].n}จึงจะเหาะข้ามทะเลได้`,'war')}return mv}
let seaMsgT=0;
const DIRS=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.414],[1,-1,1.414],[-1,1,1.414],[-1,-1,1.414]];
function findPath(sc,sx,sy,tx,ty,maxN){sx|=0;sy|=0;tx|=0;ty|=0;maxN=maxN||4000;
 // the big overworld searches a 600×600 window around the start; long trips re-path from where the window ends (PL.dest)
 let X0=0,Y0=0,W=sc.W,H=sc.H;if(sc.lz){const M=300;X0=clamp(sx-M,0,sc.W-2*M);Y0=clamp(sy-M,0,sc.H-2*M);W=H=2*M}const N=W*H;
 if(!sc.ps||sc.ps.g.length!==N)sc.ps={g:new Float32Array(N),c:new Int32Array(N),st:new Uint32Array(N),cl:new Uint32Array(N),id:1,h:new Heap()};
 const P=sc.ps;P.id++;const h=P.h;h.size=0;h.k.length=0;h.v.length=0;const s=(sy-Y0)*W+(sx-X0);P.g[s]=0;P.st[s]=P.id;P.c[s]=-1;h.push(s,0);let best=s,bh=1e9,end=-1,n=0;
 while(h.size){const c=h.pop();if(P.cl[c]===P.id)continue;P.cl[c]=P.id;const cx=c%W+X0,cy=((c/W)|0)+Y0;if(cx===tx&&cy===ty){end=c;break}
  const hh=hyp(cx-tx,cy-ty);if(hh<bh){bh=hh;best=c}if(++n>maxN)break;
  for(const[dx,dy,dc]of DIRS){const x=cx+dx,y=cy+dy;if(x<X0||y<Y0||x>=X0+W||y>=Y0+H||!walkable(sc,x,y))continue;if(dx&&dy&&(!walkable(sc,cx+dx,cy)||!walkable(sc,cx,cy+dy)))continue;const i=(y-Y0)*W+(x-X0),ng=P.g[c]+dc/tileSpd(sc,x,y);
   if(P.st[i]!==P.id||ng<P.g[i]){P.st[i]=P.id;P.g[i]=ng;P.c[i]=c;h.push(i,ng+hyp(x-tx,y-ty))}}}
 let c=end>=0?end:best;const out=[];while(c!==-1&&c!==s){out.push({x:c%W+X0+.5,y:((c/W)|0)+Y0+.5});c=P.c[c]}return out.reverse()}

// ═════════════ player actions
function nearestFoe(r,x,y){x=x??PL.x;y=y??PL.y;let b=null,bd=r;for(const e of SC.foes){if(e.dead)continue;const d=hyp(e.x-x,e.y-y);if(d<bd){bd=d;b=e}}return b}
function basicAttack(){if(PL.atkCd>0||S.p.hp<=0)return;const A=PS.A;PL.atkCd=.42*(1-A.atkspd);PL.med=false;PL.swing=.18;const tg=nearestFoe(3.2);
 if(!tg&&canMassacre()&&SC.npcs.some(n=>hyp(n.x-PL.x,n.y-PL.y)<1.8)){askMassacre();return}
 PL.hitN=(PL.hitN||0)+1;const tri=A.triple&&PL.hitN%5===0,bm=tri?3:1;
 if(tg){const d=hyp(tg.x-PL.x,tg.y-PL.y)||1;PL.face=[(tg.x-PL.x)/d,(tg.y-PL.y)/d]}
 const wp=S.inv.find(i=>i.id===S.p.eq.wpn),el=wp?wp.el:null;let hit=0;
 for(const e of SC.foes){if(e.dead)continue;const dx=e.x-PL.x,dy=e.y-PL.y,d=hyp(dx,dy);if(d<1.9&&(d<.7||(dx*PL.face[0]+dy*PL.face[1])/d>.15)){hurtFoe(e,bm,el);hit++}}if(hit)wayXp('sword',daoRate()*.5);
 if(tri){shock(PL.x+PL.face[0],PL.y+PL.face[1],'#ffe8a3',1.6,.35,0,6);shake(2)}
 if(A.swq)SC.proj.push({x:PL.x,y:PL.y-.3,vx:PL.face[0]*12,vy:PL.face[1]*12,life:.6,m:.7,el,c:el?ELC[el]:'#e8f8ff',mine:1,hit:new Set()});
 SC.fx.push({k:'slash',x:PL.x,y:PL.y,a:Math.atan2(PL.face[1],PL.face[0]),c:el?ELC[el]:'#e8f8ff',t:0,T:.18})}
const TLV=[[10,'ฝึกฝน','#c9d1cb',0],[20,'แตกฉาน','#6cb9ff',10],[30,'ปรมาจารย์','#c39bff',13],[40,'ไร้เทียมทาน','#ffc04d',16],[50,'สู่เต๋า','#fff7a8',19],[60,'สรรสร้าง','#ffffff',26]];
const tCap=()=>{let c=10;for(const[m,,,r]of TLV)if(S.p.r>=r)c=m;return c},tStage=t=>TLV.find(x=>t.lv<=x[0])||TLV[TLV.length-1];
function techOf(id){return S.p.techs.find(t=>t.id===id)}
function techM(t){return(TT[t.t].m||1)*(1+.3*(t.g-1))*(1+.12*(t.lv-1))}
function techCd(t){return TT[t.t].cd*(1-.03*Math.min(9,t.lv-1)-.012*Math.max(0,t.lv-10))*(1-(PS?PS.A.cdr:0))*(1-wayLv('time')*.0025)}
function cast(slot){const t=techOf(S.p.on[slot]);if(!t||S.p.hp<=0)return;const T=TT[t.t];if(T.bm&&!S.bm){toast('ต้องสวมคัมภีร์เนตรโลหิตหลุดพ้นก่อน','war');return}if(T.crx&&!S.crx){toast('ต้องใช้คัมภีร์ต่อสู้ผู้สรรสร้างก่อน','war');return}if(T.wsx&&!S.ws){toast('ต้องใช้คัมภีร์กระบี่ทลายพิภพก่อน','war');return}if((PL.cds[t.id]||0)>0)return;if(S.p.sp<T.sp){toast('พลังปราณไม่พอ','war');return}
 S.p.sp-=T.sp;PL.cds[t.id]=techCd(t);daoCast(t.el);PL.med=false;const m=techM(t)*(1+PS.A.skm),el=t.el,col=ELC[el];
 const tg=nearestFoe(T.ty==='proj'||T.ty==='chain'?10:7);let dx=PL.face[0],dy=PL.face[1];if(tg){const d=hyp(tg.x-PL.x,tg.y-PL.y)||1;dx=(tg.x-PL.x)/d;dy=(tg.y-PL.y)/d;PL.face=[dx,dy]}
 if(T.bm){bmCast(t,m,tg,dx,dy);return}
 if(T.crx){crxCast(t,m,tg,dx,dy);return}
 if(T.wsx){wsCast(t,m,tg,dx,dy);return}
 switch(T.ty){
 case'proj':for(const a of[-0.12,0,.12].slice(t.g>=4?0:1,t.g>=4?3:2)){const c=Math.cos(a),s=Math.sin(a);SC.proj.push({x:PL.x,y:PL.y-.3,vx:(dx*c-dy*s)*13,vy:(dx*s+dy*c)*13,life:.85,m,el,c:col,mine:1,hit:new Set()})}break;
 case'nova':for(const e of SC.foes)if(!e.dead&&hyp(e.x-PL.x,e.y-PL.y)<2.7){hurtFoe(e,m,el);const d=hyp(e.x-PL.x,e.y-PL.y)||1;moveEnt(e,(e.x-PL.x)/d*.8,(e.y-PL.y)/d*.8)}fxRing(PL.x,PL.y,col,2.7);shock(PL.x,PL.y,col,3,.45,0,8);sparks(PL.x,PL.y,'#c8b48a',14,0,4);shake(3);break;
 case'dash':{PL.invul=.4;const hitS=new Set();for(let i=0;i<25;i++){if(!moveEnt(PL,dx*.2,dy*.2))break;if(i%3===0)SC.fx.push({k:'ghost',x:PL.x,y:PL.y,t:0,T:.3});for(const e of SC.foes)if(!e.dead&&!hitS.has(e)&&hyp(e.x-PL.x,e.y-PL.y)<1){hitS.add(e);hurtFoe(e,m,el)}}PL.path=null;break}
 case'area':{const x=tg?tg.x:PL.x+dx*3,y=tg?tg.y:PL.y+dy*3;SC.fx.push({k:'zone',x,y,r:2.6,c:col,t:0,T:3,tick:0,m,el});break}
 case'orbit':PL.orbit={t:5,m,el,c:col,a:0,hit:new Map()};break;
 case'chain':{let cur={x:PL.x,y:PL.y},done=new Set();for(let i=0;i<4;i++){let b=null,bd=i?5:10;for(const e of SC.foes){if(e.dead||done.has(e))continue;const d=hyp(e.x-cur.x,e.y-cur.y);if(d<bd){bd=d;b=e}}if(!b)break;done.add(b);fxLine(cur,b,col);hurtFoe(b,m*(1-.15*i),el);cur=b}if(!done.size)fxBolt(PL.x+dx*3,PL.y+dy*3);break}
 case'heal':S.p.hp=Math.min(PS.mhp,S.p.hp+PS.mhp*T.v*(1+.08*(t.g-1)));fxRing(PL.x,PL.y,'#7fe0a0',1.6);pillar(PL.x,PL.y,'#7fe0a0',.8,.4);sparks(PL.x,PL.y,'#9fffd0',16,1,2);break;
 case'guard':S.p.buff.guard=S.t+8;fxRing(PL.x,PL.y,'#ffd27a',1.4);break;
 default:castNew(T.ty,t,m,el,col,tg,dx,dy)}castGlory(t,T,tg,dx,dy,m,el,col)}
function usePill(k){const p=S.p;if(k==='heal'){if(S.pill.heal<1){toast('ไม่มียาฟื้นโลหิต','war');return}if(p.hp>=PS.mhp)return;S.pill.heal--;p.hp=Math.min(PS.mhp,p.hp+PS.mhp*.5);fxRing(PL.x,PL.y,'#ff8fab',1.2);dirty=1}
 if(k==='qi'){if(S.pill.qi<1){toast('ไม่มียารวมปราณ','war');return}if(p.r<1){toast('ยังไม่เปิดเส้นลมปราณ ใช้ยารวมปราณไม่ได้','war');return}if(p.full){toast('ปราณเต็มแล้ว','war');return}S.pill.qi--;gainQi(qiNeed(p.r,p.s)*.25);fxRing(PL.x,PL.y,'#e6bd63',1.4);dirty=1}}
function toggleMed(){if(S.p.hp<=0)return;if(PL.ride){toast('ลงจากกระบี่ก่อนจึงจะนั่งสมาธิได้','war');return}PL.med=!PL.med;PL.path=null;if(PL.med){const f=nearestFoe(6);if(f&&f.aggro){PL.med=false;toast('มีศัตรูอยู่ใกล้ นั่งสมาธิไม่ได้','war')}}}
function medMul(){let m=1;if(SC.kind==='world'&&SC.t[(PL.y|0)*SC.W+(PL.x|0)]===8)m*=2.5;const st=here();if(st&&st.kind==='sect'){if(st.own)m*=1+.4*(st.b.qiarr||0);else if(S.p.member===st.id)m*=1+.2*(st.b.qiarr||0)}if(SC.kind==='dun')m*=1.3;if(inIW())m*=1.5+.5*(S.iw?S.iw.ph:0);{const cs=curStar();if(cs)m*=OT[cs.t].mul}return m*arrMul('qi')}
function qiRate(){return 2.6*QF(Math.max(1,S.p.r))*PS.cult*medMul()*(S.p.r===0?.8:1)}
