// ═════════════ v150: ระบบวิญญาณเทพ (Kao): souls of the ancient gods sealed in แดนต้นกำเนิดเส้นทางสวรรค์ strengthen the cultivator
// and can be called out to fight beside them. S.mxSouls[t] = souls held per continent tier (0 jade … 4 centre).
// passive: atk/def/hp ×(1 + Σ .06·(t+1)·min(n_t,20)) · summon (key V or the 魂 button): the strongest soul fights for 25 s, cooldown 60 s.
const SOUL_CAP=20,SOUL_DUR=25,SOUL_CD=60;
function soulS(){if(!S)return[0,0,0,0,0];if(!Array.isArray(S.mxSouls)){S.mxSouls=[0,0,0,0,0];if(S.mxSoul){S.mxSouls[1]+=S.mxSoul|0;S.mxSoul=0}}return S.mxSouls}
const soulN=()=>soulS().filter(x=>x>0).length;
// v174 (Kao): each soul is owned once (no duplicates), one is equipped, it grows ตื่นรู้(11) → player's grade through combat and meditation while equipped.
// higher grade = longer summon + stronger; at มหาจักรพรรดิฯ (15) it stays out permanently (toggle on/off).
const SOUL_G0=11,SOUL_GM=15,soulNeed=g=>Math.round(200000*Math.pow(3,g-SOUL_G0)),soulPG=()=>S?clamp(S.p.r-16,SOUL_G0,SOUL_GM):SOUL_G0;
const SOUL_DURS={11:25,12:40,13:60,14:90};const soulDur=g=>g>=SOUL_GM?Infinity:SOUL_DURS[g]||25;
function soulD(){if(!S)return null;const L=soulS();if(!S.soul2){const o={own:{},eq:-1,on:0};for(let t=0;t<5;t++)if(L[t]>0){o.own[t]={g:SOUL_G0,xp:0};o.eq=t}S.soul2=o}
 for(let t=0;t<5;t++){if(L[t]>1)L[t]=1;if(L[t]>0&&!S.soul2.own[t])S.soul2.own[t]={g:SOUL_G0,xp:0}}if(S.soul2.eq>=0&&!S.soul2.own[S.soul2.eq])S.soul2.eq=-1;return S.soul2}
const soulEqS=()=>{const D=soulD();return D&&D.eq>=0?{t:D.eq,...D.own[D.eq]}:null};
function soulXp(n){const D=soulD();if(!D||D.eq<0)return;const o=D.own[D.eq];if(!o||o.g>=SOUL_GM)return;o.xp+=n*(typeof RMx==='function'?RMx():1);const cap=soulPG();
 while(o.g<SOUL_GM&&o.xp>=soulNeed(o.g)){if(o.g>=cap){o.xp=Math.min(o.xp,soulNeed(o.g));break}o.xp-=soulNeed(o.g);o.g++;PS=pst();dirty=1;const T=MXT[D.eq];
  banner('魂 วิญญาณเทพพัฒนา',`${soulName(D.eq)} · ขั้น${MXGN[o.g-11]}${o.g>=SOUL_GM?' · อยู่เคียงข้างถาวร':''}`,T.c,3,1);log(`วิญญาณ${soulName(D.eq)}พัฒนาสู่ขั้น${MXGN[o.g-11]}`,'gold');if(SOUL.on&&SOUL.t===D.eq){SOUL.g=o.g;SOUL.until=performance.now()/1000+soulDur(o.g)}}if(o.g>=SOUL_GM)o.xp=0}
function soulEquip(t){const D=soulD();if(!D||!D.own[t])return;if(SOUL.on){SOUL.on=0;if(SC)sparks(SOUL.x,SOUL.y,MXT[SOUL.t].c,20,1,3)}D.eq=t;D.on=0;PS=pst();dirty=1;toast(`สวมวิญญาณ${soulName(t)}`,'gold');soulBtn()}
function soulMul(){const e=soulEqS();return e?1+.4*(e.t+1)*(e.g-10):1}
const soulName=t=>{try{return MXV.BOSS[t].n}catch(e){return MXT[t].n}};
function soulGive(t,n,why){const L=soulS(),D=soulD();if(D.own[t]){log(`วิญญาณ${soulName(t)}อยู่กับท่านแล้ว (${why}) · เก็บซ้ำไม่ได้`,'');return}
 L[t]=1;D.own[t]={g:SOUL_G0,xp:0};if(D.eq<0)D.eq=t;PS=pst();dirty=1;setTimeout(()=>banner('ได้รับวิญญาณเทพ',`วิญญาณ${soulName(t)} · ${why}`,MXT[t].c,3,1),1900);
 log(`ได้รับวิญญาณ${soulName(t)} · เลือกสวมได้ที่แผงวิถีสวรรค์ (หน้าตัวละคร)`,'gold');soulBtn()}
// souls from the stone boss pillars and the seal guardians
{const _sc=siteClear;siteClear=function(e){const s=SC&&SC.site,k=s&&s.kind,t=s?clamp(s.tier|0,0,4):0;const r=_sc.apply(this,arguments);try{if(k==='mxp')soulGive(t,1,'ปราบบอสแท่งหิน');else if(k==='mxs')soulGive(t,2,'ทำลายแท่นผนึก')}catch(x){console.error(x)}return r}}
{const _ps=pst;pst=function(){const o=_ps.apply(this,arguments);try{const m=soulMul();if(m>1){o.atk*=m;o.def*=m;o.mhp*=m}}catch(e){}return o}}
// ── the summoned soul
const SOUL={on:0,t:0,x:0,y:0,until:0,ready:0,k:1,B:null,face:1,a:0};
const soulBest=()=>{const L=soulS();for(let t=4;t>=0;t--)if(L[t]>0)return t;return -1};
function soulSummon(auto){if(!S||!SC)return;const E=soulEqS(),D=soulD();if(!E){toast(soulN()?'ยังไม่ได้สวมวิญญาณ · เลือกที่แผงวิถีสวรรค์':'ยังไม่มีวิญญาณเทพ · ปราบบอสแท่งหินในแดนต้นกำเนิดเส้นทางสวรรค์','war');return}const t=E.t,perm=E.g>=SOUL_GM;
 const now=performance.now()/1000;if(perm&&!auto&&(SOUL.on||D.on)){D.on=0;if(SOUL.on){SOUL.on=0;sparks(SOUL.x,SOUL.y,MXT[t].c,24,1,3)}toast(`เก็บวิญญาณ${soulName(t)}กลับ`,'');soulBtn();return}if(perm)D.on=1;if(SOUL.on){toast(`วิญญาณ${soulName(SOUL.t)}ยังสู้อยู่`,'');return}if(!perm&&now<SOUL.ready){toast(`เรียกวิญญาณได้อีกครั้งใน ${Math.ceil(SOUL.ready-now)} วินาที`,'war');return}
 if(SC.kind==='city'||SC.kind==='sect'){if(!auto)toast(perm?'วิญญาณจะออกมาเองเมื่อออกจากเมือง':'เรียกวิญญาณในเมืองหรือสำนักไม่ได้','war');return}
 Object.assign(SOUL,{on:1,t,x:PL.x-2.5,y:PL.y-1,until:now+soulDur(E.g),ready:perm?0:now+soulDur(E.g)+SOUL_CD,g:E.g,k:1.2,face:1,a:0,B:Object.assign({},MXV.BOSS[t],{atk:0,atkPose:0})});
 MXPC=performance.now();if(!auto)banner('魂 เรียกวิญญาณเทพ',`${soulName(t)} · ขั้น${MXGN[E.g-11]}`,MXT[t].c,2.2,1);pillar(SOUL.x,SOUL.y,MXT[t].c,1.6,.9);shake(.4);soulBtn()}
const soulDmg=()=>{const t=SOUL.t,g=SOUL.g||SOUL_G0;return (4+2*t)*(1+.6*(g-SOUL_G0))};
const SOUL_H=7;
function soulEnv(tg){const z=TZ(),X0=sx(SOUL.x),Y0=sy(SOUL.y)+.35*z,k=z*SOUL_H/600,o={W:cw,H:ch,gy:Y0,Lo:{bx:X0,px:sx(tg.x),py:sy(tg.y)-z*.4,port:cw<ch}};
 Object.assign(o.Lo,{ss:k,swy:Y0-215*k,s:k*1.22,wy:Y0-112*k*1.22-6,ms:k});return o}
function soulTick(dt){if(!SOUL.on)return;const now=performance.now()/1000;if(!S||!SC||now>SOUL.until||SC.kind==='city'||SC.kind==='sect'){SOUL.on=0;if(SC)sparks(SOUL.x,SOUL.y,MXT[SOUL.t].c,24,1,3);soulBtn();return}
 SOUL.a=Math.min(1,SOUL.a+dt*2);const tx=PL.x-2.6*(PL.face&&PL.face[0]<0?-1:1),ty=PL.y-1.2,d=hyp(tx-SOUL.x,ty-SOUL.y);if(d>18){SOUL.x=tx;SOUL.y=ty}else if(d>.3){const v=Math.min(d,dt*Math.max(6,d*3));SOUL.x+=(tx-SOUL.x)/d*v;SOUL.y+=(ty-SOUL.y)/d*v}
 const tg=nearestFoe(15,SOUL.x,SOUL.y);if(tg)SOUL.face=tg.x<SOUL.x?-1:1;SOUL.k-=dt;if(SOUL.k>0||!tg)return;SOUL.k=2.4+Math.random()*1.4;
 const B=SOUL.B,sk=B.sk&&B.sk.length?B.sk[Math.floor(Math.random()*B.sk.length)]:null;if(!sk)return;MXPC=performance.now();
 const a={x:cam.x,y:cam.y,z:cam.z,pl:1,m:soulDmg(),el:'ทอง',hit:new Map()};try{MXV.gCast(B,false,sk[1],soulEnv(tg),a)}catch(e){console.error(e)}
 floatTxt(SOUL.x,SOUL.y-SOUL_H*.8,'魂 '+(sk[0]||''),MXT[SOUL.t].c)}
{const _u=update;update=function(dt){_u(dt);try{soulTick(dt)}catch(e){console.error(e)}}}
// drawn over the world (same pass that runs the realm's skill effects)
{const _n=nightFx;nightFx=function(t){_n.apply(this,arguments);if(!SOUL.on||!SOUL.B||!SC)return;const z=TZ(),X0=sx(SOUL.x),Y0=sy(SOUL.y),k=z*SOUL_H/600,T=MXT[SOUL.t],left=SOUL.until-performance.now()/1000,fa=Math.min(SOUL.a,Math.max(0,left/1.2));
 ctx.save();try{ctx.globalCompositeOperation='lighter';MXV.set(ctx);MXV.G(X0,Y0,z*SOUL_H*.55,T.g,.25*fa);MXV.runeRing(X0,Y0,z*SOUL_H*.42,24,z*.3,t*.4,T.g,.5*fa,.3);ctx.globalCompositeOperation='source-over';
  const bob=Math.sin(t*1.3)*6*k;ctx.translate(X0,Y0-215*k+bob);ctx.scale(k*SOUL.face,k);MXV.setGA(.78*fa);MXV.drawBoss(SOUL.B,t)}catch(e){console.error(e)}finally{ctx.restore();ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';try{MXV.setGA(1)}catch(e){}}
 const lab=`魂 ${soulName(SOUL.t)} · ${left===Infinity?MXGN[(SOUL.g||15)-11]:Math.max(0,Math.ceil(left))+' วิ'}`;label(lab,SOUL.x,SOUL.y-SOUL_H-.3,T.c,11)}}
// ── button + key V
function soulBtn(){let b=document.getElementById('soulb');const n=S?soulN():0;if(!n){if(b)b.style.display='none';return}
 if(!b){b=document.createElement('button');b.id='soulb';b.title='เรียกวิญญาณเทพ (V)';b.style.cssText='position:fixed;left:14px;bottom:150px;z-index:4;width:54px;height:54px;border-radius:50%;border:2px solid #9fe8ff;background:rgba(12,18,34,.82);color:#cfefff;font:700 22px serif;box-shadow:0 0 14px rgba(120,200,255,.45);cursor:pointer;padding:0';
  b.onclick=e=>{e.stopPropagation();soulSummon()};document.body.appendChild(b)}
 const now=performance.now()/1000,cd=!SOUL.on&&now<SOUL.ready?Math.ceil(SOUL.ready-now):0;b.style.display=typeof ovlOpen!=='undefined'&&ovlOpen?'none':'block';const pm=(soulEqS()||{}).g>=SOUL_GM;b.style.opacity=(SOUL.on&&!pm)||cd?.55:1;b.style.boxShadow=pm&&SOUL.on?'0 0 14px #9fe8ff':'';b.innerHTML=cd?`<span style="font:700 15px Anuphan,sans-serif">${cd}</span>`:'魂'}
setInterval(()=>{try{if(S)soulBtn()}catch(e){}},500);
addEventListener('keydown',e=>{if(!S||(typeof ovlOpen!=='undefined'&&ovlOpen))return;const t=e.target;if(t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'||t.isContentEditable))return;if(e.repeat)return;if(e.key==='v'||e.key==='V'||e.key==='ว')soulSummon()});
// ── panel on the character tab
function soulH(){if(!S||!soulN())return'';const D=soulD(),E=soulEqS(),m=soulMul(),cap=soulPG();let rows='';
 for(let t=0;t<5;t++){const o=D.own[t];if(!o)continue;const eq=D.eq===t,T=MXT[t],f=o.g>=SOUL_GM?1:Math.min(1,o.xp/soulNeed(o.g)),gate=o.g<SOUL_GM&&o.g>=cap;
  rows+=`<div style="margin:6px 0;padding:6px 8px;border:1px solid ${eq?T.c:'#ffffff22'};border-radius:8px"><div style="display:flex;justify-content:space-between;align-items:center;gap:6px"><span style="color:${T.c}"><b>${soulName(t)}</b> <small>ขั้น${MXGN[o.g-11]}</small></span>${eq?'<small style="color:#9fe8ff">✓ สวมอยู่</small>':`<button class="sbtn" data-a="soulEq:${t}">สวม</button>`}</div>
  <div style="height:5px;background:#ffffff18;border-radius:3px;margin-top:4px"><div style="height:100%;width:${(f*100).toFixed(1)}%;background:${T.c};border-radius:3px"></div></div>
  <small class="sub">${o.g>=SOUL_GM?'ขั้นสูงสุด · อยู่เคียงข้างถาวร':`${nf(o.xp)}/${nf(soulNeed(o.g))}${gate?` · ต้องทะลวงถึงขอบเขต${REALM[o.g+17]||''}ก่อน`:''}`} · ออกสู้ ${o.g>=SOUL_GM?'ถาวร':soulDur(o.g)+' วิ'} · พลังโจมตีวิญญาณ ×${((4+2*t)*(1+.6*(o.g-SOUL_G0))).toFixed(1)} · ติดตัว ×${(1+.4*(t+1)*(o.g-10)).toFixed(1)}</small></div>`}
 return`<h3>วิญญาณเทพ <small style="color:#9fe8ff">${E?`โจมตี ป้องกัน โลหิต ×${m.toFixed(2)}`:'ยังไม่ได้สวม'}</small></h3>${rows}<p class="note">สวมได้ทีละดวง · วิญญาณที่สวมอยู่โตจากการต่อสู้และบำเพ็ญ ไม่เกินขั้นของท่าน · กด V หรือปุ่ม 魂 เพื่อเรียกออกมาสู้${E&&E.g>=SOUL_GM?' (ขั้นสูงสุด: กดอีกครั้งเพื่อเก็บกลับ)':` (พัก ${SOUL_CD} วิ)`} · วิญญาณแต่ละดวงเก็บได้ครั้งเดียว</p>`}
{const _h=hwPanel;hwPanel=function(){let h='';try{h=_h.apply(this,arguments)}catch(e){}try{return h+soulH()}catch(e){return h}}}
setTimeout(()=>{if(window.__G)Object.assign(window.__G,{soulGive,soulSummon,soulMul,soulS,SOUL})},0);
// ── v151: growing scriptures at their top grade (เหนือดาราจักร = grade 11) must beat the new grade-11 arts of their slot by ≥ ×1.5
const GTOP=[['bm',['cult','atk','hp','def'],1.8],['ws',['atk','skm','cr'],1.5],['bd',['atk','def','hp'],1.4]];
{const _ag=artAgg;artAgg=function(){const o=_ag.apply(this,arguments);try{if(!S)return o;for(const[k,ks,F]of GTOP){const B=S[k];if(!B||!B.on||B.g<11)continue;B.on=0;let o0;try{o0=_ag.apply(this,arguments)}finally{B.on=1}for(const s of ks){const d=(o[s]||0)-(o0[s]||0);if(d>0)o[s]+=d*(F-1)}}}catch(e){console.error(e)}return o}}
// ── v153 (Kao): ดาราทมิฬสลายสวรรค์ (dst1) hold = channelled dark-star beam like เนตรโลหิตจ้องมอง: hold the key/button (>260 ms), steer with
// joystick/WASD (the body stays put), drains qi each second, hits every .12 s along a 15-tile beam; tap still casts the normal skill.
let DSB=null;
const dsbSlot2=i=>{const t=techOf(S.p.on[i]);return t&&t.t==='dst1'?t:null};
{const _p=bmhPress;bmhPress=function(i,kb){try{const t=S&&dsbSlot2(i);if(t&&dsOn()&&S.p.hp>0){DSB={i,t,t0:performance.now(),on:0,pid:kb?null:BMPID,ang:Math.atan2((PL.face||[1,0])[1],(PL.face||[1,0])[0]),tick:0,hitL:new Set()};
  const tg=nearestFoe(14);if(tg)DSB.ang=Math.atan2(tg.y-.4-PL.y,tg.x-PL.x);return true}}catch(e){console.error(e)}return _p.apply(this,arguments)}}
function dsbStart(){const B=DSB;if(S.p.sp<10){toast('พลังปราณไม่พอ','war');DSB=null;return}B.on=1;floatTxt(PL.x,PL.y-2.4,'✦ ดาราทมิฬสลายสวรรค์ · ลำแสงต่อเนื่อง','#d8c0ff');
 const keep=f=>{if(DSB&&DSB.fx===B.fx)f.T=f.t+1;else if(!f.e2){f.e2=1;f.T=f.t+.3}};
 B.fx=fxAdd({layer:'a',T:9999,x:PL.x,y:PL.y,upd(f){if(DSB&&DSB.fx===f)f.T=f.t+1;else if(!f.e2){f.e2=1;f.T=f.t+.3}},draw(f,p,t){dsbBeamDraw(f,t)}});
 B.lfx=fxAdd({layer:'a',T:9999,x:0,y:0,src:B.fx,upd(f){if(!(DSB&&DSB.fx===f.src))f.T=f.t},draw(f,p,t){dsbLockDraw(f,t)}});
 B.gfx=fxAdd({layer:'g',T:9999,x:PL.x,y:PL.y,upd:keep,draw(f,p,t){dsbGround(f,t)}});
 B.sfx=fxAdd({layer:'s',T:9999,x:0,y:0,upd:keep,draw(f){const live=DSB&&DSB.fx===B.fx,a=live?Math.min(1,f.t*3):Math.max(0,(f.T-f.t)/.3);const W=cw,H=ch,g=ctx.createRadialGradient(W/2,H/2,Math.min(W,H)*.3,W/2,H/2,Math.max(W,H)*.75);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.65,`rgba(20,8,60,${.3*a})`);g.addColorStop(1,`rgba(4,0,16,${.7*a})`);ctx.fillStyle=g;ctx.fillRect(0,0,W,H)}})}
function dsbRelease(){if(!DSB)return;const B=DSB;DSB=null;if(!B.on){cast(B.i);return}const ex=PL.x+Math.cos(B.ang)*15,ey=PL.y-.5+Math.sin(B.ang)*15;shock(ex,ey+.4,'#d8c0ff',3,.5,0,8);sparks(ex,ey,'#e8d8ff',30,1,6);toast('หยุดลำแสงดาราทมิฬ','')}
{const _a=bmhAim;bmhAim=function(mx,my,dt){const B=DSB;if(!B)return _a.apply(this,arguments);if(!B.on){if(performance.now()-B.t0<260)return false;dsbStart()}if(!DSB)return false;
 const a0=B.ang;if(!B.tg||B.tg.dead||!SC.foes.includes(B.tg)||hyp(B.tg.x-PL.x,B.tg.y-PL.y)>16.5)B.tg=nearestFoe(15)||null;
 if(B.tg){const ta=Math.atan2(B.tg.y-.4-(PL.y-.5),B.tg.x-PL.x);let d=ta-B.ang;d=Math.atan2(Math.sin(d),Math.cos(d));B.ang+=clamp(d,-dt*12,dt*12)}else if(mx||my){const ta=Math.atan2(my,mx);let d=ta-B.ang;d=Math.atan2(Math.sin(d),Math.cos(d));B.ang+=clamp(d,-dt*4,dt*4)}PL.face=[Math.cos(B.ang),Math.sin(B.ang)];
 const cost=Math.max(10,PS.msp*.1)*dt;if(S.p.sp<cost){S.p.sp=0;toast('พลังปราณหมด','war');dsbRelease();return true}S.p.sp-=cost;PL.med=false;
 const ox=PL.x,oy=PL.y-.5,L=15,da=Math.atan2(Math.sin(B.ang-a0),Math.cos(B.ang-a0));
 for(const e of SC.foes){if(e.dead||e.civ&&!e.aggro)continue;const vx=e.x-ox,vy=e.y-.4-oy,dd=hyp(vx,vy);if(dd>L+1)continue;const w=Math.atan2(1.5,Math.max(dd,.5)),ea=Math.atan2(vy,vx);const q=Math.atan2(Math.sin(ea-a0),Math.cos(ea-a0));if(q>=Math.min(0,da)-w&&q<=Math.max(0,da)+w||dd<1.5)B.hitL.add(e)}
 B.tick-=dt;if(B.tick<=0){B.tick=.12;const m=techM(B.t)*(1+PS.A.skm)*.2;for(const e of B.hitL){if(e.dead)continue;hurtFoe(e,m,B.t.el);if(e===B.tg&&R()<.5){shock(e.x,e.y-.4,'#ff9ad8',1.6,.25,0,4);sparks(e.x,e.y-.6,'#ffffff',6,1,5)}if(R()<.4)sparks(e.x,e.y-.5,'#d8c0ff',4,1,4);if(!e.dsbF||S.t-e.dsbF>.5){e.dsbF=S.t;shock(e.x,e.y-.4,'#b48cff',1.2,.3,0,3)}}
  B.hitL.clear();sparks(ox+Math.cos(B.ang)*L,oy+Math.sin(B.ang)*L,'#e8d8ff',3,1,3)}
 SHAKE=Math.max(SHAKE,1.4);return true}}
addEventListener('keyup',e=>{if(DSB&&DSB.pid==null&&(e.key===String(DSB.i+1)||e.code==='Digit'+(DSB.i+1)))dsbRelease()});
{const up=e=>{if(DSB&&DSB.pid!=null&&e.pointerId===DSB.pid)dsbRelease()};addEventListener('pointerup',up);addEventListener('pointercancel',up);addEventListener('blur',()=>{if(DSB)dsbRelease()})}
function dsbGround(f,t){const live=DSB&&DSB.gfx===f,a=live?Math.min(1,f.t*4):Math.max(0,(f.T-f.t)/.3);if(a<=0)return;const z=TZ(),X=sx(PL.x),Y=sy(PL.y);ctx.save();ctx.globalCompositeOperation='lighter';
 for(let r=0;r<3;r++){ctx.globalAlpha=a*(.55-.12*r);ctx.strokeStyle=r?'#7a50ff':'#d8c0ff';ctx.lineWidth=z*.08;ctx.beginPath();ctx.ellipse(X,Y,z*(1.6+r*.9),z*(.6+r*.33),0,0,6.283);ctx.stroke()}
 for(let i=0;i<8;i++){const an=i/8*6.283+t*.8,x=X+Math.cos(an)*z*2.5,y=Y+Math.sin(an)*z*.92,s=z*.16;ctx.globalAlpha=a*.85;ctx.fillStyle='#e8d8ff';ctx.beginPath();ctx.moveTo(x,y-s);ctx.lineTo(x+s*.3,y);ctx.lineTo(x,y+s);ctx.lineTo(x-s*.3,y);ctx.closePath();ctx.fill()}ctx.restore();ctx.globalAlpha=1}
function dsbBeamDraw(f,t){const live=DSB&&DSB.fx===f,ang=live?DSB.ang:(f.la||0);f.la=ang;const fade=live?Math.min(1,f.t*5):Math.max(0,(f.T-f.t)*3.3);if(fade<=0)return;
 const z=TZ(),X0=sx(PL.x),Y0=sy(PL.y)-z*1.1,L=15*z,c=Math.cos(ang),s=Math.sin(ang),nx=-s,ny=c;ctx.save();ctx.globalCompositeOperation='lighter';ctx.lineCap='round';
 // star core at the hands
 const g0=ctx.createRadialGradient(X0,Y0,0,X0,Y0,z*1.6);g0.addColorStop(0,`rgba(255,255,255,${.9*fade})`);g0.addColorStop(.3,`rgba(190,150,255,${.6*fade})`);g0.addColorStop(1,'rgba(60,20,160,0)');ctx.fillStyle=g0;ctx.beginPath();ctx.arc(X0,Y0,z*1.6,0,6.283);ctx.fill();
 // beam body: wide violet glow → white core
 const W=z*(.9+.12*Math.sin(t*17));for(const[w,col,al]of[[W*2.4,'90,50,220',.22],[W*1.4,'150,110,255',.35],[W*.7,'210,190,255',.6],[W*.28,'255,255,255',.95]]){ctx.strokeStyle=`rgba(${col},${al*fade})`;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(X0,Y0);ctx.lineTo(X0+c*L,Y0+s*L);ctx.stroke()}
 // twisting helix strands
 for(const ph of[0,Math.PI]){ctx.strokeStyle=`rgba(200,170,255,${.7*fade})`;ctx.lineWidth=z*.12;ctx.beginPath();for(let i=0;i<=60;i++){const q=i/60,d=q*L,o=Math.sin(q*22-t*14+ph)*W*.85*(.4+.6*q);const x=X0+c*d+nx*o,y=Y0+s*d+ny*o;i?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.stroke()}
 // star sparks streaming along the beam
 for(let i=0;i<26;i++){const q=(i*.137+t*1.6)%1,d=q*L,o=Math.sin(i*7.1+t*5)*W*1.2,x=X0+c*d+nx*o,y=Y0+s*d+ny*o,sz=z*(.08+.1*((i*3)%5)/5);ctx.globalAlpha=fade*(1-q*.5);ctx.fillStyle=i%3?'#e8d8ff':'#ffffff';ctx.beginPath();ctx.moveTo(x,y-sz*2);ctx.lineTo(x+sz*.5,y);ctx.lineTo(x,y+sz*2);ctx.lineTo(x-sz*.5,y);ctx.closePath();ctx.fill();ctx.beginPath();ctx.moveTo(x-sz*2,y);ctx.lineTo(x,y+sz*.5);ctx.lineTo(x+sz*2,y);ctx.lineTo(x,y-sz*.5);ctx.closePath();ctx.fill()}
 // impact bloom at the end
 const EX=X0+c*L,EY=Y0+s*L,ge=ctx.createRadialGradient(EX,EY,0,EX,EY,z*2.4);ge.addColorStop(0,`rgba(255,255,255,${.8*fade})`);ge.addColorStop(.35,`rgba(180,140,255,${.5*fade})`);ge.addColorStop(1,'rgba(60,20,160,0)');ctx.globalAlpha=1;ctx.fillStyle=ge;ctx.beginPath();ctx.arc(EX,EY,z*2.4,0,6.283);ctx.fill();
 ctx.strokeStyle=`rgba(216,192,255,${.6*fade})`;ctx.lineWidth=z*.1;const rr=z*(1.2+.6*((t*2)%1));ctx.beginPath();ctx.ellipse(EX,EY,rr,rr*.45,0,0,6.283);ctx.stroke();
 dsbFx2(X0,Y0,c,s,nx,ny,L,W,z,t,fade);
 ctx.restore();ctx.globalAlpha=1}
// v157 extra effects: jagged violet lightning around the beam, 5 dark stars orbiting the caster feeding it, star rings sliding along the beam
function dsbFx2(X0,Y0,c,s,nx,ny,L,W,z,t,fade){const sd=Math.floor(t*14);let k=sd*9301+49297;const rn=()=>{k=(k*9301+49297)%233280;return k/233280};
 for(let b=0;b<3;b++){ctx.strokeStyle=b?`rgba(170,120,255,${.75*fade})`:`rgba(240,230,255,${.9*fade})`;ctx.lineWidth=z*(b?.07:.05);ctx.beginPath();const side=b===1?-1:1;for(let i=0;i<=14;i++){const q=i/14,d=q*L,o=side*W*(.9+rn()*1.3)*(i%2?1:.4);const x=X0+c*d+nx*o,y=Y0+s*d+ny*o;i?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.stroke()}
 for(let i=0;i<5;i++){const an=t*3.2+i*1.2566,ox=Math.cos(an)*z*1.9,oy=Math.sin(an)*z*.8-z*.2,x=X0+ox,y=Y0+oy,rd=z*.32;const g=ctx.createRadialGradient(x,y,0,x,y,rd*2.4);g.addColorStop(0,`rgba(255,255,255,${fade})`);g.addColorStop(.3,`rgba(160,110,255,${.8*fade})`);g.addColorStop(1,'rgba(40,10,120,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,rd*2.4,0,6.283);ctx.fill();
  ctx.strokeStyle=`rgba(190,150,255,${.45*fade})`;ctx.lineWidth=z*.05;ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo((x+X0)/2+nx*z*.4,(y+Y0)/2+ny*z*.4,X0,Y0);ctx.stroke()}
 for(let i=0;i<4;i++){const q=((t*.9+i/4)%1),d=q*L,x=X0+c*d,y=Y0+s*d,r=W*(1.2+q*.8);ctx.save();ctx.translate(x,y);ctx.rotate(Math.atan2(s,c));ctx.globalAlpha=fade*(1-q)*.8;ctx.strokeStyle='#d8c0ff';ctx.lineWidth=z*.07;ctx.beginPath();ctx.ellipse(0,0,r*.35,r,0,0,6.283);ctx.stroke();
  for(let j=0;j<6;j++){const a=j/6*6.283+t*4;ctx.fillStyle='#fff';ctx.fillRect(Math.cos(a)*r*.35-z*.04,Math.sin(a)*r-z*.04,z*.08,z*.08)}ctx.restore()}}
// lock-on reticle on the beam's target
function dsbLockDraw(f,t){const B=DSB,e=B&&B.fx===f.src&&B.tg;if(!e||e.dead)return;const z=TZ(),X=sx(e.x),Y=sy(e.y)-z*.5,r=z*(1.5+.15*Math.sin(t*8));ctx.save();ctx.globalCompositeOperation='lighter';ctx.translate(X,Y);
 ctx.strokeStyle='#ff9ad8';ctx.lineWidth=z*.08;ctx.rotate(t*2);for(let i=0;i<4;i++){ctx.beginPath();ctx.arc(0,0,r,i*1.5708+.25,i*1.5708+1.3);ctx.stroke()}ctx.rotate(-t*4);ctx.strokeStyle='#d8c0ff';ctx.beginPath();for(let i=0;i<6;i++){const a=i/6*6.283;ctx[i?'lineTo':'moveTo'](Math.cos(a)*r*.7,Math.sin(a)*r*.7)}ctx.closePath();ctx.stroke();
 ctx.rotate(t*2);for(let i=0;i<4;i++){const a=i*1.5708;ctx.beginPath();ctx.moveTo(Math.cos(a)*r*1.15,Math.sin(a)*r*1.15);ctx.lineTo(Math.cos(a)*r*.8,Math.sin(a)*r*.8);ctx.stroke()}
 ctx.font=`700 ${Math.round(z*.7)}px serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#ffd8f0';ctx.globalAlpha=.8+.2*Math.sin(t*10);ctx.fillText('鎖',0,-r*1.45);ctx.restore()}
setTimeout(()=>{if(window.__G)Object.assign(window.__G,{dsGive:()=>dsGive(),dsbState:()=>DSB&&{on:DSB.on,ang:DSB.ang}})},0);
// ═════════════ v154 (Kao: "รอยแยกประหลาด" rumour never showed): the topic is now always in every tavern once you can travel
// the galaxy (r>=GAL_R) until the origin star is fused; on the rift's own star it always gives direction + distance; elsewhere
// it names galaxy + star (+ nearest city). Common knowledge (rare 0) so most patrons know it.
galRumor=function(st){if(!S||!S.GX||!S.GX.oh)return null;const oh=S.GX.oh;if(oh.fused||mxOnOrigin())return null;const cs=SC&&(SC.star||(typeof isSW==='function'&&isSW(SC.w)?swStar(SC.w):null))||curStar();
 if(cs&&cs.id===oh.star&&!cs.inner){const D=S.W[SC.w],o=D&&D.orc;const wh=o&&st?`ทาง${dirTH(o.x-st.x,o.y-st.y)} ห่างไปราว ${Math.round(hyp(o.x-st.x,o.y-st.y))} ลี้`:'ไม่ไกลจากที่นี่';
  return pick([`ชาวบ้านเตือนกันว่า${wh} มีรอยแยกประหลาดลอยอยู่กลางอากาศ ใครเข้าใกล้ล้วนไม่ได้กลับมา`,`นักล่าอสูรเล่าว่าเห็นแสงสีขาวทองวูบวาบ${wh} แรงกดดันจากรอยแยกนั้นทำให้เขาขาสั่นจนเดินไม่ได้`,`มีรอยแยกมิติอันตรายยิ่งอยู่${wh} เบื้องหลังคือดาวต้นกำเนิด แม้แต่ผู้อาวุโสยังไม่กล้าเข้าใกล้`])}
 if(S.p.r<GAL_R)return null;const g=galById(oh.gal),s=galFind(oh.star);if(!g||!s)return null;
 return pick([`เคยได้ยินตำนานว่าใน${g.name} มีดาวดวงหนึ่งชื่อ${s.name} ซ่อนรอยแยกมิติที่นำไปสู่ดาวต้นกำเนิด ไปถึงดาวนั้นแล้วถามคนในโรงเตี๊ยมดู`,`นักเดินทางคนหนึ่งเมาแล้วพูดว่า บน${s.name}แห่ง${g.name}${oh.city?` ไม่ไกลจาก${oh.city}`:''} มีแสงประหลาดวูบวาบในอากาศ`,`ว่ากันว่าผู้ใดเจอรอยแยกบน${s.name}แห่ง${g.name} จะได้พบของระดับสรรสร้าง`])};
{const _it=innTopics;innTopics=function(st){const o=_it.apply(this,arguments);try{const t=o.find(x=>x.q==='รอยแยกประหลาด');if(t){t.rare=0;o.splice(o.indexOf(t),1);o.unshift(t)}}catch(e){}return o}}
setTimeout(()=>{if(window.__G)Object.assign(window.__G,{genGX,galRumor:st=>galRumor(st)})},0);
// ═════════════ v155 แผนที่ดาราจักร (Kao): one map of every galaxy; tap a galaxy → its stars; tap a star → travel straight there.
// Button #galb (星図) + key N, open once galOpen(). Travel only from open space/overworld (not dungeons, rifts, cities, fights).
let GMSEL=null;
const gmStars=g=>g.our?(S.O?S.O.stars:[]):g.stars;
function gmCanTravel(){if(!SC)return false;if(typeof TRIB!=='undefined'&&TRIB)return false;return['world','galaxy','gspace','space'].includes(SC.kind)}
function gmHere(){const cs=curStar();if(SC&&SC.kind==='gspace'&&SC.gal)return SC.gal.id;if(cs&&cs.gal)return cs.gal;if(cs&&!cs.inner&&S.O&&S.O.stars.includes(cs))return'x0';return'x0'}
function openGalMap(){if(!S)return;if(!S.gmap){toast('ยังไม่มีแผนที่ดาราจักร · ได้จากการปราบบอสดาว (โอกาส 10%)','war');return}if(!galOpen()){toast(`แผนที่ดาราจักรเปิดเมื่อถึง${REALM[GAL_R].n} ขั้นเก้า`,'war');return}const G=genGX();if(!GMSEL)GMSEL=gmHere()||'x0';
 modal(headH('図','แผนที่ดาราจักร','แตะดาราจักรเพื่อดูดวงดาว · แตะดวงดาวเพื่อเดินทางไปทันที','#9fb4ff')+`<canvas id="gmc" width="960" height="660" style="width:100%;border-radius:8px;background:#05060f;cursor:pointer;touch-action:manipulation"></canvas><div id="gml"></div>`,1);
 gmDraw();gmList();const c=$('#gmc');c.onclick=e=>{const b=c.getBoundingClientRect(),x=(e.clientX-b.left)/b.width*GXW,y=(e.clientY-b.top)/b.height*GXH;let best=null,bd=1e9;for(const g of G.gals){const d=hyp(g.x-x,g.y-y);if(d<bd){bd=d;best=g}}if(best&&bd<22){GMSEL=best.id;gmDraw();gmList()}}}
function gmDraw(){const c=$('#gmc');if(!c||!S.GX)return;const g=c.getContext('2d'),k=c.width/GXW,here=gmHere(),oh=S.GX.oh,t=performance.now()/1000;g.fillStyle='#05060f';g.fillRect(0,0,c.width,c.height);
 let sd=7;const rr=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};for(let i=0;i<260;i++){g.fillStyle=`rgba(255,255,255,${.15+rr()*.5})`;g.fillRect(rr()*c.width,rr()*c.height,1.3,1.3)}
 for(const G of S.GX.gals){const X=G.x*k,Y=G.y*k,R=(5+G.t*1.6)*k,col=G.our?'#9fd8ff':GT[G.t].c;const gr=g.createRadialGradient(X,Y,0,X,Y,R*2.2);gr.addColorStop(0,col);gr.addColorStop(.35,col+'88');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.beginPath();g.arc(X,Y,R*2.2,0,6.283);g.fill();
  if(G.id===GMSEL){g.strokeStyle='#ffe08a';g.lineWidth=2.5;g.beginPath();g.arc(X,Y,R*2.4,0,6.283);g.stroke()}
  if(G.id===here){g.fillStyle='#7fffa0';g.beginPath();g.arc(X,Y-R*2.6,5,0,6.283);g.fill()}
  if(G.fused){g.strokeStyle='#7fe0a0';g.lineWidth=1.5;g.setLineDash([4,4]);g.beginPath();g.arc(X,Y,R*2,0,6.283);g.stroke();g.setLineDash([])}
  if(oh.found&&G.id===oh.gal){g.font='700 18px serif';g.textAlign='center';g.fillStyle='#ffe7a0';g.fillText('源',X+R*2.2,Y-R*1.6)}
  g.font=`${G.id===GMSEL?700:400} ${G.id===GMSEL?15:12}px Anuphan, sans-serif`;g.textAlign='center';g.textBaseline='top';g.lineWidth=3;g.strokeStyle='rgba(0,0,0,.85)';const nm=G.name.replace('ดาราจักร','');g.strokeText(nm,X,Y+R*1.8);g.fillStyle=G.id===GMSEL?'#ffe08a':'#cfd8ff';g.fillText(nm,X,Y+R*1.8)}
 g.textAlign='left';g.textBaseline='top';g.font='13px Anuphan, sans-serif';g.fillStyle='#cfd8ff';g.fillText('● เขียว = ท่านอยู่ที่นี่   วงทอง = เลือกอยู่   เส้นประ = หลอมรวมแล้ว'+(oh.found?'   源 = รอยแยกต้นกำเนิด':''),10,8)}
function gmList(){const el=$('#gml');if(!el)return;const G=galById(GMSEL)||S.GX.gals[0],T=G.our?{n:'ดาราจักรของเรา',req:22}:GT[G.t],L=gmStars(G),cs=curStar(),can=gmCanTravel(),oh=S.GX.oh;
 const lock=!G.our&&S.p.r<T.req;let h=`<h3 style="margin:8px 0 4px">${escH(G.name)} <small>${T.n}${G.fused?' · หลอมรวมแล้ว':''}</small></h3>`;
 if(!can)h+=`<p class="note">ออกมาที่ผืนดาวหรือห้วงอวกาศก่อน จึงเดินทางได้ (ตอนนี้อยู่ใน${escH(SC&&SC.name||'สถานที่พิเศษ')})</p>`;
 if(lock)h+=`<p class="note" style="color:#ffb070">ดาราจักรระดับนี้อันตรายมาก แนะนำขอบเขต${REALM[Math.min(MAXR,T.req)].n}ขึ้นไป</p>`;
 h+=`<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:4px">${G.our?'':`<button class="sbtn" data-a="gmgal:${G.id}" ${can?'':'disabled'}>🌌 ห้วงดาราจักรนี้</button>`}`;
 const ord=L.slice().sort((a,b)=>a.t-b.t);for(const s of ord){const tg=[s.lord?'👑':s.own?'✓':'',s.kind==='demon'?'มาร':s.kind==='arr'?'ค่ายกล':'',oh.found&&s.id===oh.star?'源':''].filter(Boolean).join(' '),me=cs&&cs===s;
  h+=`<button class="sbtn" data-a="gmgo:${s.id}" ${can&&!me?'':'disabled'} style="border-color:${(OT[s.t].col||['#888'])[0]}${me?';opacity:.6':''}">${escH(s.name)} <small>${OT[s.t].n}${tg?' · '+tg:''}${me?' · อยู่ที่นี่':''}</small></button>`}
 if(oh.found){const o=S.GX.ostar;h+=`<button class="sbtn" data-a="gmgo:o0" ${can&&cs!==o?'':'disabled'} style="border-color:#ffe7a0">✦ ${escH(o.name)} <small>ผ่านรอยแยกที่ค้นพบแล้ว</small></button>`}
 el.innerHTML=h+'</div>'}
function gmGo(id){if(!gmCanTravel()){toast('ออกมาที่ผืนดาวหรือห้วงอวกาศก่อน','war');return}const s=findStar(id);if(!s)return;closeModal();toast(`เดินทางสู่${s.name}`,'gold');goStar(s)}
{const _ax=actX;actX=function(k,v,x){if(k==='gmgo'){gmGo(v);return true}if(k==='gmgal'){if(!gmCanTravel()){toast('ออกมาที่ผืนดาวหรือห้วงอวกาศก่อน','war');return true}goGal(galById(v));return true}if(k==='galmap'){openGalMap();return true}return _ax(k,v,x)}}
function galBtn(){let b=document.getElementById('galb');if(!S||!S.gmap||!galOpen()){if(b)b.style.display='none';return}
 if(!b){b=document.createElement('button');b.id='galb';b.title='แผนที่ดาราจักร (N)';b.style.cssText='position:fixed;left:14px;bottom:210px;z-index:4;width:46px;height:46px;border-radius:50%;border:2px solid #b9a8ff;background:rgba(12,14,34,.82);color:#e0d8ff;font:700 19px serif;box-shadow:0 0 12px rgba(150,130,255,.45);cursor:pointer;padding:0';b.textContent='図';
  b.onclick=e=>{e.stopPropagation();openGalMap()};document.body.appendChild(b)}b.style.display=typeof ovlOpen!=='undefined'&&ovlOpen?'none':'block'}
setInterval(()=>{try{galBtn()}catch(e){}},500);
addEventListener('keydown',e=>{if(!S||(typeof ovlOpen!=='undefined'&&ovlOpen))return;const t=e.target;if(t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'||t.isContentEditable))return;if(e.repeat)return;if(e.key==='n'||e.key==='N'||e.key==='ื')openGalMap()});
setTimeout(()=>{if(window.__G)Object.assign(window.__G,{openGalMap,gmGo,oriftClear:e=>oriftClear(e)})},0);
// v156 (Kao): the galaxy map must be found: 10% per star boss cleared (any star rift boss: core/boss/farm/treasure), kept in S.gmap.
{const _oc=oriftClear;oriftClear=function(e){const rf=SC&&SC.orift;const r=_oc.apply(this,arguments);try{if(S&&!S.gmap&&rf&&rf.kind!=='gfuse'&&rf.kind!=='ofuse'&&Math.random()<.1){S.gmap=1;banner('แผนที่ดาราจักร','ได้รับจากบอสดาว · กดปุ่ม 図 หรือคีย์ N','#b9a8ff',3,1);log('ได้รับแผนที่ดาราจักร! เดินทางไปดวงดาวใดก็ได้ในพริบตา','gold');save()}}catch(x){}return r}}
// v158 (Kao: scripture outgrew the realm): grades above สรรสร้าง need the matching new realm — grade g ≥ 11 needs realm g+16
// (11 ตื่นรู้ r27 … 15 r31). Saves already past the cap keep their extra grades banked in S.dst.gb and get them back as the realm rises.
Object.assign(DSR,{11:27,12:28,13:29,14:30,15:31});
function dsCapG(){let g=DS_G0;while(g<DS_MAX&&S.p.r>=DSR[g+1])g++;return g}
function dsCapTick(){const D=S&&S.dst;if(!D||!D.g)return;const cap=dsCapG();
 if(D.g>cap){D.gb=Math.max(D.gb||0,D.g);D.g=cap;D.xp=Math.min(D.xp||0,dsNeed(cap));dsSync();PS=pst();log(`คัมภีร์ดาราทมิฬถูกผนึกไว้ที่ขั้น${dsGN(cap)} จนกว่าขอบเขตจะสูงพอ (ขั้นที่เคยถึงจะกลับมาเอง)`,'war')}
 else if(D.gb&&D.gb>D.g&&cap>D.g){D.g=Math.min(D.gb,cap);if(D.g>=D.gb)D.gb=0;dsSync();PS=pst();banner('คัมภีร์ดาราทมิฬ',`ผนึกคลาย · กลับสู่ขั้น${dsGN(D.g)}`,dsGC(D.g),3,1)}}
setInterval(()=>{try{if(S&&SC)dsCapTick()}catch(e){}},1000);
{const _c=cast;cast=function(slot){try{const t=S&&techOf(S.p.on[slot]);if(t&&DSU[t.t]&&S.dst&&S.dst.g<DSU[t.t]){toast(`ต้องให้คัมภีร์ดาราทมิฬถึงขั้น${dsGN(DSU[t.t])}ก่อน`,'war');return}}catch(e){}return _c.apply(this,arguments)}}
setTimeout(()=>{if(window.__G)Object.assign(window.__G,{dsCapTick})},0);
// v159 (Kao): tavern topic "ประตูเงียบงัน" — on ดาวต้นกำเนิด always (direction + distance + what the key needs);
// elsewhere from สรรสร้าง (r>=CS_R) points to ดาวต้นกำเนิด. Common knowledge, listed first. Hidden once the player has passed it.
function sgRumor(st){if(!S)return null;const k=S.mxKey|0,kh=k>=2?'กุญแจของท่านตื่นแล้ว แค่ก้าวลงสู่วังน้ำวนกลางลานก็จะผ่านไปได้':k===1?'ได้ยินว่ากุญแจที่หลับใหลจะตื่นเมื่อผู้ถือถึงสรรสร้างขั้นเก้าและวิถีสวรรค์ชั้นเก้า':'ต้องมีกุญแจที่ร่วงจากอสูรแปดกรวิญญาณเทพแห่งแดนวิญญาณเทพ';
 const D=SC&&S.W[SC.w];if(mxOnOrigin()&&D&&D.mxgp&&st){const p=D.mxgp,wh=`ทาง${dirTH(p.x-st.x,p.y-st.y)} ห่างไปราว ${Math.round(hyp(p.x-st.x,p.y-st.y))} ลี้`;
  return pick([`ลานหินจมดินที่${wh} คือประตูเงียบงัน ใต้ลานมีวังน้ำวนสีม่วงและเทพตาเดียวถูกโซ่ตรึงไว้ ${kh}`,`พวกนักแสวงบุญเล่าว่า${wh} มีบันไดดิ่งลงสู่ประตูที่ไม่มีเสียงใดดังออกมา ผู้ที่ผ่านไปได้จะถึงแดนต้นกำเนิดเส้นทางสวรรค์ ${kh}`,`อย่าเข้าใกล้ประตูเงียบงัน${wh} ถ้าไม่มีกุญแจแห่งการสรรสร้าง ${kh}`])}
 if(S.p.r<CS_R)return null;return pick([`ตำนานว่าบนดาวต้นกำเนิด ที่อยู่หลังรอยแยกประหลาด มีประตูเงียบงันที่นำไปสู่แดนต้นกำเนิดเส้นทางสวรรค์ ${kh}`,`ผู้อาวุโสคนหนึ่งเคยเห็นประตูเงียบงันบนดาวต้นกำเนิด ไกลจากจุดลงดาว ใกล้นครที่อยู่สุดขอบ ${kh}`])}
{const _it=innTopics;innTopics=function(st){const o=_it.apply(this,arguments);try{const r=sgRumor(st);if(r)o.unshift({q:'ประตูเงียบงัน',a:r,rare:0})}catch(e){}return o}}
setTimeout(()=>{if(window.__G)Object.assign(window.__G,{sgRumor:st=>sgRumor(st)})},0);
// fix: p44 placed the gate only when curStar() was already the origin star, but refreshWorldObjsOf runs before SC is set on arrival,
// so the gate never appeared. Check the scene's own star instead.
{const _r=refreshWorldObjsOf;refreshWorldObjsOf=function(sc){const r=_r.apply(this,arguments);try{const s=sc&&sc.kind==='world'&&isSW(sc.w)?swStar(sc.w):null;
 if(s&&s.kind==='origin'&&S.W[sc.w]&&!sc.objs.some(o=>o.k==='mxgw')){const p=mxgPlace(sc);sc.objs.push({k:'mxgw',x:p.x,y:p.y,r:3,mc:'#b080ff',lab:'ประตูแห่งความเงียบ',use:openMxgW,draw:drawMxgW})}}catch(e){console.error(e)}return r}}
// fix (Kao: "ลงบันได" did nothing in the main game): the gate modal's button used the test-panel action mxd:gate, which MX_MAIN turns off
{const _ax=actX;actX=function(k,v,x){if(k==='mxd'&&v==='gate'){mxgGo();return true}return _ax.apply(this,arguments)}}
// fix: in the main game MX had no way out (exit was a test button; the platform sits in the sealed centre). #iwx now says ออกจากแดนต้นกำเนิด → mxLeave.
{const _i=iwxBtn;iwxBtn=function(){_i.apply(this,arguments);const b=document.getElementById('iwx');if(!b)return;
 if(!b._mxh){b._mxh=1;b.addEventListener('click',e=>{if(b._m==='mx'){e.stopImmediatePropagation();closeModal();mxLeave()}},true)}
 if(SC&&SC.w==='MX'&&SC.kind==='world'){if(b._m!=='mx'){b._m='mx';b.style.display='block';b.textContent='⟲ ออกจากแดนต้นกำเนิด'}}else if(b._m==='mx'){b._m=null;b.style.display='none'}}}
// fix: the gate object leaked into worlds entered from the gate scene (curStar() was still the origin star then)
{const _r=refreshWorldObjsOf;refreshWorldObjsOf=function(sc){const r=_r.apply(this,arguments);try{const s=sc&&isSW(sc.w)?swStar(sc.w):null;if(sc&&sc.objs&&!(s&&s.kind==='origin'))sc.objs=sc.objs.filter(o=>o.k!=='mxgw')}catch(e){}return r}}
// leaving MX returns to the Silent Gate on the origin star (it used to fall back to the home world)
{const _e=mxEnter;mxEnter=function(){try{const w=S.p.where;if(SC&&SC.kind==='dun'&&w&&w.id==='mxg'&&S.W[w.w]&&S.W[w.w].mxgp){const p=S.W[w.w].mxgp;S.mxBack={w:w.w,x:p.x,y:p.y+5}}}catch(e){}return _e.apply(this,arguments)}}
// v161 (Kao): the centre island is hidden under fog on the big map and minimap until all 4 seals are broken (S.mxOpen)
const MXFOG={};
function mxFogSpr(){if(MXFOG.c)return MXFOG.c;const N=512,c=document.createElement('canvas');c.width=c.height=N;const g=c.getContext('2d'),C=N/2;let sd=4242;const rr=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};
 const base=g.createRadialGradient(C,C,0,C,C,C);base.addColorStop(0,'rgba(58,40,82,1)');base.addColorStop(.8,'rgba(44,30,66,1)');base.addColorStop(.93,'rgba(40,26,60,.9)');base.addColorStop(1,'rgba(40,26,60,0)');g.fillStyle=base;g.beginPath();g.arc(C,C,C,0,6.283);g.fill();
 for(let i=0;i<220;i++){const a=rr()*6.283,d=Math.sqrt(rr())*C*.9,x=C+Math.cos(a)*d,y=C+Math.sin(a)*d,r=18+rr()*60,l=rr();const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,`rgba(${150+l*70|0},${130+l*60|0},${190+l*50|0},${.10+rr()*.12})`);gr.addColorStop(1,'rgba(120,100,160,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,6.283);g.fill()}
 return MXFOG.c=c}
function mxFogDraw(g,cx,cy,R,t,lab,k2){g.save();g.translate(cx,cy);g.rotate(t*.03);const S2=R*2.12;g.drawImage(mxFogSpr(),-S2/2,-S2/2,S2,S2);g.rotate(-t*.07);g.globalAlpha=.45;g.drawImage(mxFogSpr(),-S2*.45,-S2*.45,S2*.9,S2*.9);g.restore();
 if(lab){g.save();g.textAlign='center';g.textBaseline='middle';g.lineWidth=3;g.strokeStyle='rgba(0,0,0,.8)';g.font=`700 ${Math.round(15*k2)}px Anuphan, sans-serif`;g.strokeText('??? หมอกผนึก ???',cx,cy-8*k2);g.fillStyle='#e8d8ff';g.fillText('??? หมอกผนึก ???',cx,cy-8*k2);
  const n=[0,1,2,3].filter(i=>(S.mxSeal||0)&1<<i).length;g.font=`${Math.round(11*k2)}px Anuphan, sans-serif`;g.strokeText(`ทำลายแท่นผนึกแล้ว ${n}/4 · ครบแล้วหมอกจะสลาย`,cx,cy+10*k2);g.fillStyle='#ffb0a0';g.fillText(`ทำลายแท่นผนึกแล้ว ${n}/4 · ครบแล้วหมอกจะสลาย`,cx,cy+10*k2);g.restore()}}
{const _x=xMapDots;xMapDots=function(D){const r=_x.apply(this,arguments);try{if(SC&&SC.w==='MX'&&!S.mxOpen&&MAPV){const c=document.getElementById('bigmap');if(c)Promise.resolve().then(()=>{if(!document.body.contains(c)||!MAPV)return;const g=c.getContext('2d'),V=MAPV,sw=SC.W/V.z,x0=V.cx-sw/2,y0=V.cy-SC.H/V.z/2,s=c.width/sw;g.setTransform(1,0,0,1,0,0);
  mxFogDraw(g,(MXCX-x0)*s,(MXCY-y0)*s,MXBR*s*1.02,performance.now()/1000,1,c.width/560);if(typeof frBig==='function')frBig(c)})}}catch(e){}return r}}
{const _dm=drawMini;drawMini=function(){_dm.apply(this,arguments);try{if(!SC||SC.w!=='MX'||SC.kind!=='world'||S.mxOpen||!SC.ov)return;const W=mini.width,H=mini.height,span=MINI_SPAN,spanY=Math.round(span*H/W),k=W/span,vx=clamp(Math.round(PL.x-span/2),0,Math.max(0,SC.W-span)),vy=clamp(Math.round(PL.y-spanY/2),0,Math.max(0,SC.H-spanY));
  const X=(MXCX-vx)*k,Y=(MXCY-vy)*k,R=MXBR*k*1.02;if(X+R<0||Y+R<0||X-R>W||Y-R>H)return;mctx.save();mctx.beginPath();mctx.rect(0,0,W,H);mctx.clip();mxFogDraw(mctx,X,Y,R,performance.now()/1000,0,1);mctx.restore()}catch(e){}}}
// v162 (Kao): announce when an online player breaks through to a new major realm. Uses the realm (r) already in the global presence:
// the first sighting of a peer is only recorded; a later higher r shows a banner + log for everyone online (any world).
const BRKSEEN={};
setInterval(()=>{try{if(!S||!NET.room)return;for(const p of glOthers()){const P=p.presence,r=clamp(P.r|0,0,MAXR),k=p.peer;if(BRKSEEN[k]==null){BRKSEEN[k]=r;continue}if(r<=BRKSEEN[k]){BRKSEEN[k]=Math.max(BRKSEEN[k],r);continue}BRKSEEN[k]=r;
 const nm=String(P.nm||'ผู้ฝึกตน').slice(0,16),rn=rHide(r)?'???':REALM[r]?REALM[r].n:'';banner(`${nm} ทะลวงขอบเขต!`,`ก้าวสู่${rn} · ฟ้าดินสั่นสะเทือน`,r>=27?'#d8c8ff':r>=22?'#ffd27a':'#9fe8ff',3.2,1);log(`📢 ${nm} ทะลวงสู่ขอบเขต${rn}!`,'gold')}}catch(e){}},2000);
// v163 (Kao): MX markets sold low grades (cityTier capped plain worlds at 8). In MX every city is tier 10 and the material shop lists สรรสร้าง (10) only.
{const _ct=cityTier;cityTier=function(st){if(st&&st.w==='MX')return 10;return _ct.apply(this,arguments)}}
{const _ms=matShopH;matShopH=function(st){if(!(st&&st.w==='MX'))return _ms.apply(this,arguments);let h=_ms.apply(this,arguments);
 // drop grade 1-9 rows from the buy list (rows are <div class="it" ...>...</div></div> inside the first .shop)
 const i0=h.indexOf('<div class="shop">'),i1=h.indexOf('</div>'+'<h3>',i0);const head=h.slice(0,i0+18),buy=h.slice(i0+18,i1>0?i1:h.length),rest=i1>0?h.slice(i1):'';
 const rows=buy.split('<div class="it"').slice(1).map(r=>'<div class="it"'+r).filter(r=>/data-a="mb:[oh]:1[0-5]:/.test(r));
 return head.replace(/ขายถึงระดับ \d+/,'แดนต้นกำเนิด · ขายเฉพาะขั้นสรรสร้าง')+rows.join('')+rest}}
setTimeout(()=>{if(window.__G)Object.assign(window.__G,{matShopH:st=>matShopH(st),cityTier:st=>cityTier(st)})},0);
// v164 (Kao): materials for the new grades 11-15 (one ore + one herb per grade, named after the grade). MX monsters/sites already
// dropped matTier 11-15 (gOf of r27+) but they had no names and never showed. MX markets sell grade 10 up to the continent's grade
// (11 + continent index); the new-grade forge also needs ore of that grade ×4.
ORE.push('ศิลานิลตื่นรู้','ผลึกจิตวิญญาณเทพ','เหล็กแปรธาตุนิรันดร์','แก่นศิลาเหนือสรรพสิ่ง','ศิลามหาจักรพรรดิ');
HERB.push('บัวตื่นรู้','ดอกจิตวิญญาณเทพ','รากแปรธาตุนิรันดร์','ผลเหนือสรรพสิ่ง','บัวมหาจักรพรรดิสวรรค์');
const mxShopT=st=>clamp(11+(st&&st.ci|0),11,15);
{const _ct=cityTier;cityTier=function(st){if(st&&st.w==='MX')return mxShopT(st);return _ct.apply(this,arguments)}}
{const _ms=matShopH;matShopH=function(st){if(!(st&&st.w==='MX'))return _ms.apply(this,arguments);const h=_ms.apply(this,arguments);
 return h.replace(/แดนต้นกำเนิด · ขายเฉพาะขั้นสรรสร้าง/,`แดนต้นกำเนิด · ขายขั้นสรรสร้างถึงขั้น${MXGN[mxShopT(st)-11]||''}`)}}
// new-grade forge (p46 mxfg) also takes ore of that grade ×4
const MXFO=4;
{const _ax=actX;actX=function(k,v,x){if(k==='mxfg'){const g=MXFG;if(g>=11&&(S.mat.o[g]||0)<MXFO){toast(`${matName('o',g)}ไม่พอ (ต้องใช้ ×${MXFO}) · ได้จากอสูรและแหล่งแร่ในแดนต้นกำเนิด หรือซื้อที่ตลาด`,'war');return true}
 const n=S.inv.length,r=_ax.apply(this,arguments);if(S.inv.length>n&&g>=11)S.mat.o[g]-=MXFO;return r}return _ax.apply(this,arguments)}}
{const _fh=forgeH;forgeH=function(st){let h=_fh.apply(this,arguments);try{if(st&&st.w==='MX'&&MXFG>=11){const nm=matName('o',MXFG),have=S.mat.o[MXFG]||0;h=h.replace(/<small>ผลึก ×(\d+) /g,`<small>ผลึก ×$1 · ${nm} ×${MXFO} (มี ${nf(have)}) `);if(have<MXFO)h=h.replace(/class="act hot" data-a="mxfg:/g,'class="act dis" data-a="mxfg:')}}catch(e){}return h}}
// v165 (Kao): origin-realm foes are fully maxed: gear of their art grade (11-15, effective mxGe), sacred potential for all,
// purified origin root for all (laws/daos 100, grand dao and heaven path 9 were already maxed by realm).
{const _mk=mkFoe;mkFoe=function(L,w,x,y,o){const e=_mk.apply(this,arguments);try{if(e&&!e.civ&&w==='MX'&&e.mxtg&&!e.mxmax){e.mxmax=1;const eq=1.6,P5=POT[5].m,og=e.gg||10,op=e.holy?P5:1,ng=e.mxtg,ge=mxGe(ng);
  const A=(1+.16*ge*eq*P5)/(1+.16*og*eq*op),H=(1+.14*ge*eq*P5)/(1+.14*og*eq*op);e.atk*=A;e.def*=A;e.hp*=H;e.mhp*=H;e.gg=ng;e.holy=true;
  if(!e.oroot){e.oroot=1;e.atk*=1.5;e.def*=1.25;e.hp*=1.25;e.mhp*=1.25;e.dr=.1}e.cr=Math.min(.35,(e.cr||.05)+.02)}}catch(x){}return e}}
setTimeout(()=>{if(window.__G)Object.assign(window.__G,{mkFoeD:(...a)=>mkFoe(...a),setMXFT:v=>{MXFT=v}})},0);
// v166 (Kao): MX smith — the new grades sit in the same tier row as 1-10 (11-15) instead of a separate section below.
let MXFGM=0;
{const _fh=forgeH;forgeH=function(st){let h=_fh.apply(this,arguments);try{if(!st||st.w!=='MX')return h;const i=h.indexOf('<h3>หลอมศาสตราขั้นใหม่</h3>');if(i<0)return h;
 let base=h.slice(0,i);const nx=h.slice(i),cap=mxFgCap(st),on=MXFGM&&cap;
 let bt='';for(let k=11;k<=15;k++)bt+=`<button class="sbtn ${on&&k===MXFG?'hot':''} ${!cap||k>cap?'dis':''}" data-a="mxfgs:${k}" title="${MXGN[k-11]}" style="color:${on&&k===MXFG?'':'rgb('+mxCol(k)+')'}">${k}</button>`;
 const t0=base.indexOf('<div class="tsel">'),t1=t0<0?-1:base.indexOf('</div>',t0);if(t1<0)return h;
 let row=base.slice(t0,t1);if(on)row=row.replace(/class="sbtn hot /g,'class="sbtn ');base=base.slice(0,t0)+row+bt+base.slice(t1);if(cap)base=base.replace(/ระดับ 10( · )/,`ระดับ ${cap} (${MXGN[cap-11]})$1`);
 if(!on){if(!cap){const n=nx.match(/<p class="note">[\s\S]*?<\/p>/);base+=n?n[0]:''}return base}
 const p0=base.indexOf('<p>วัตถุดิบระดับ'),a0=base.indexOf('<div class="acts">',p0),a1=a0<0?-1:base.indexOf('</div>',a0);if(p0<0||a1<0)return h;
 const note=(nx.match(/<p class="note">[\s\S]*?<\/p>/)||[''])[0],acts=nx.slice(nx.indexOf('<div class="acts">'));
 let out=base.slice(0,p0)+`<p>ขั้น <b style="color:rgb(${mxCol(MXFG)})">${MXGN[MXFG-11]}</b> · หลอมสำเร็จทุกครั้ง</p>`+note+acts+base.slice(a1+6);
 {const b0=out.indexOf('<h3>หลอมรวด'),d0=out.indexOf('<h3>วัตถุดิบดารา</h3>');if(b0>=0){let d1=d0<0?-1:out.indexOf('<h3>',d0+5);if(d0>=0&&d1<0){const c=out.indexOf('</div>',out.indexOf('class="tsel"',d0));d1=c<0?-1:c+6}out=out.slice(0,b0)+'<p class="note">หลอมรวดและวัตถุดิบดาราใช้กับขั้น 1-10 เท่านั้น · กดเลข 1-10 เพื่อกลับไปหลอมปกติ</p>'+(d1<0?'':out.slice(d1))}}
 return out}catch(e){console.error(e);return h}}}
{const _ax=actX;actX=function(k,v,x){if(k==='mxfgs')MXFGM=1;else if(k==='fsel')MXFGM=0;return _ax.apply(this,arguments)}}
setTimeout(()=>{if(window.__G)Object.assign(window.__G,{forgeHD:st=>forgeH(st),setMXFGM:v=>{MXFGM=v},modalD:h=>modal(h)})},0);
// v167 (Kao): origin-realm monsters ×10 all stats, bosses (boss/lord/beast king) ×100
{const _mk=mkFoe;mkFoe=function(L,w,x,y,o){const e=_mk.apply(this,arguments);try{if(e&&!e.civ&&w==='MX'&&!e.mxx){e.mxx=1;const m=(e.boss||e.lord||e.king)?100:10;e.atk*=m;e.def*=m;e.hp*=m;e.mhp*=m}}catch(x){}return e}}
// ═════════════ v169 (Kao): new-grade forge — potential roll, chance of one grade higher, batch forge with keep-potential filter;
// the two spirit scriptures (โอสถ/หลอมศัสตรา) grow past เหนือดาราจักร (11) through the five new grades (12-16 = ตื่นรู้…มหาจักรพรรดิ) at realms 27-31.
const GSMX=16;GSGN.push(...MXGN);GSGC.push(...MXGC);Object.assign(GS_NEEDR,{12:27,13:28,14:29,15:30,16:31});
gsXp=function(k,v){const C=gsS()[k];if(!C||C.g>=GSMX)return;C.xp+=v;const nm=k==='a'?GSA_N:GSF_N;
 while(C.g<GSMX&&C.xp>=gsNeed(C.g)){if(S.p.r<GS_NEEDR[C.g+1]){C.xp=gsNeed(C.g);break}C.xp-=gsNeed(C.g);C.g++;banner(nm,`ตื่นขึ้นสู่ขั้น ${C.g} · ${GSGN[C.g]}`,GSGC[C.g],3,1);log(`${nm}ตื่นขึ้นสู่ขั้น ${C.g} ${GSGN[C.g]}`,'gold');if(SC)pillar(PL.x,PL.y,GSGC[C.g],1.4,.8)}dirty=1};
{const _c=gsCard;gsCard=function(k){const C=gsS()[k];if(!C)return'';let h=_c.apply(this,arguments);const g=C.g;
 if(g>=11&&g<GSMX){const need=gsNeed(g),nx=GS_NEEDR[g+1],bl=S.p.r<nx;h=h.replace('ขั้นสูงสุดแล้ว',`ค่าประสบการณ์ ${nf(Math.floor(C.xp))}/${nf(need)}${bl?` · ต้องถึงขอบเขต${REALM[nx].n}ก่อนจึงขึ้นขั้นถัดไป`:''}`).replace(/width:100%;background/,`width:${Math.min(100,C.xp/need*100)}%;background`)}
 if(g>11)h=h.replace('</p><p class="note">ได้ค่าประสบการณ์',` · ขั้นใหม่: ${k==='f'?`ศักดิ์สิทธิ์เพิ่มขึ้น · ค่าสถานะของที่หลอม +${(g-11)*8}% เพิ่ม · ได้ของสูงกว่าขั้นที่เลือก ${10+g}%`:`ยาเพิ่ม 1 เม็ด ${g*5}% · ปรุงสำเร็จ +${g*4}%`}</p><p class="note">ได้ค่าประสบการณ์`);return h}}
{const _p=gsPOdds;gsPOdds=function(g){const P=_p.apply(this,arguments);if(g<=11)return P;const w=P.slice();w[5]+=.06*(g-11);w[4]+=.03*(g-11);const s=w.reduce((a,b)=>a+b,0);return w.map(v=>v/s)}}
const MXFB={ss:{wpn:1},n:10,keep:-1,mw:0};
function mxFgNeed(g){const c=mxFgCost(g);return{osh:c.osh,s:c.s,o:MXFO}}
function mxFgCan(g){const c=mxFgNeed(g),D=dkS();return(D.osh|0)>=c.osh&&S.res.s>=c.s&&(S.mat.o[g]||0)>=c.o}
function mxForgeOne(g,sl,quiet){const c=mxFgNeed(g),D=dkS();if(!mxFgCan(g))return null;D.osh-=c.osh;S.res.s-=c.s;S.mat.o[g]-=c.o;
 const F=gsS().f,G=F?F.g:0,upC=.1+(G>11?.01*G:0);const mw=R()<upC,gg=mw?Math.min(15,g+1):g;
 MXFW=1;let it;try{it=mkItem(gg,sl)}finally{MXFW=0}if(mw){it.mw=1;if(!/^สุดยอด/.test(it.n))it.n='สุดยอด'+it.n;if(gg===g)for(const k of['pw','gd','hp','sp'])if(it[k])it[k]=+(it[k]*1.25).toFixed(3)}it.val=itVal(10,S.p.r)*Math.pow(3,gg-10);
 const P=S.prof.forge,over=Math.max(0,P.lv-profReq(10)),up=.3+.03*over;let p=/^สุดยอด/.test(it.n)?1:0;while(p<5&&R()<up)p++;if(F){const q=gsRoll(gsPOdds(G));if(q>p)p=q}
 it.pot=p;it.val=Math.round(it.val*POT[p].m);if(F){const m=(1+.03*G)*(G>11?1+.08*(G-11):1);for(const k of['pw','gd','hp','sp','bk','cr'])if(it[k])it[k]=+(it[k]*m).toFixed(3);gsXp('f',Math.pow(gg,1.6)*POT[p].m)}
 if(typeof profGain==='function')try{profGain('forge',10,true)}catch(e){}
 S.inv.push(it);if(!quiet){banner(mw?(gg>g?'สุดยอดฝีมือ · เกินขั้น!':'สุดยอดฝีมือ!'):'หลอมสำเร็จ',`${it.n} [${GRD[gg].n}] · ${POT[p].n}`,`rgb(${mxCol(gg)})`,2.5);log(`หลอม${it.n} [${GRD[gg].n}] ${POT[p].n}`,'gold')}dirty=1;return it}
function mxFbMax(g){const c=mxFgNeed(g),D=dkS(),k=Object.keys(MXFB.ss).filter(s=>MXFB.ss[s]).length||1;return Math.max(0,Math.min(Math.floor((D.osh|0)/c.osh),Math.floor((S.mat.o[g]||0)/c.o),Math.floor(S.res.s/c.s),500)/k|0)}
function mxFbH(g){const mx=mxFbMax(g),sl=['wpn','arm','acc'];return`<h3>หลอมรวดขั้น${MXGN[g-11]} · คัดแล้วขายทันที</h3><p class="note">เลือกชนิด จำนวน และศักยภาพขั้นต่ำที่จะเก็บ · ชิ้นที่ต่ำกว่าจะขายทันที</p>
 <div class="tsel">${sl.map(s=>`<button class="sbtn ${MXFB.ss[s]?'hot':''}" data-a="mxfbs:${s}">${MXFB.ss[s]?'✓ ':''}${SLOT[s].n}</button>`).join('')}</div>
 <div class="tsel"><span class="sub" style="align-self:center">จำนวน</span>${[10,50,100].map(n=>`<button class="sbtn ${MXFB.n===n?'hot':''}" data-a="mxfbn:${n}">${n}</button>`).join('')}<button class="sbtn ${MXFB.n===-1?'hot':''}" data-a="mxfbn:-1">สูงสุด ${mx}</button></div>
 <div class="tsel"><span class="sub" style="align-self:center">เก็บตั้งแต่</span><button class="sbtn ${MXFB.keep===-1?'hot':''}" data-a="mxfbk:-1">ทุกชิ้น</button>${POT.map((p,i)=>`<button class="sbtn ${MXFB.keep===i?'hot':''}" data-a="mxfbk:${i}" style="color:${MXFB.keep===i?'':p.c}">${p.n.replace('ศักยภาพ','')}</button>`).join('')}<button class="sbtn ${MXFB.keep===9?'hot':''}" data-a="mxfbk:9" style="color:#ff8a78">ขายทุกชิ้น</button></div>
 <div class="tsel"><button class="sbtn ${MXFB.mw&&MXFB.keep!==9?'hot':''}" data-a="mxfbmw">${MXFB.mw&&MXFB.keep!==9?'✓ ':''}เก็บเฉพาะชิ้นสุดยอดฝีมือ (ตามศักยภาพที่เลือก)</button></div>
 <div class="acts"><button class="act ${mx>0?'hot':'dis'}" data-a="mxfbgo"><span class="g">爐</span><span><b>หลอมรวด ×${MXFB.n===-1?mx:Math.min(MXFB.n,mx)} ต่อชนิด</b><small>ต่อชิ้น: ผลึก ×${mxFgNeed(g).osh} · ${matName('o',g)} ×${MXFO} · ${costH({s:mxFgNeed(g).s})}</small></span></button></div>`}
function mxFbGo(){const g=MXFG,mx=mxFbMax(g),n=MXFB.n===-1?mx:Math.min(MXFB.n,mx),sl=['wpn','arm','acc'].filter(s=>MXFB.ss[s]);if(!n||!sl.length){toast('วัตถุดิบไม่พอ','war');return}
 let kept=0,sold=0,v=0,best=-1,up=0,mwN=0;for(let i=0;i<n;i++)for(const s of sl){const it=mxForgeOne(g,s,1);if(!it)continue;if(it.g>g)up++;if(it.mw)mwN++;best=Math.max(best,it.pot);if(MXFB.keep===9||it.pot<MXFB.keep||(MXFB.mw&&!it.mw)){S.inv.splice(S.inv.indexOf(it),1);v+=it.val||0;sold++}else kept++}
 S.res.s+=v;banner('หลอมรวดเสร็จ',`เก็บ ${kept} · ขาย ${sold} (${nf(v)} หินวิญญาณ)${mwN?` · สุดยอดฝีมือ ${mwN}`:''}`,`rgb(${mxCol(g)})`,3);log(`หลอมรวดขั้น${MXGN[g-11]}: เก็บ ${kept} ขาย ${sold} ได้ ${nf(v)} · ดีสุด ${best>=0?POT[best].n:'-'}`,'gold');save();try{openBld('smith')}catch(e){}}
{const _ax=actX;actX=function(k,v,x){
 if(k==='mxfg'){const st=here(),cap=mxFgCap(st),g=MXFG;if(!cap||g>cap||!SLOT[v])return true;if(!mxFgCan(g)){const c=mxFgNeed(g),D=dkS();toast((D.osh|0)<c.osh?'ผลึกทมิฬต้นกำเนิดไม่พอ · ได้จากแท่งหินบอสและแท่นผนึก':(S.mat.o[g]||0)<c.o?`${matName('o',g)}ไม่พอ (ต้องใช้ ×${MXFO})`:'หินวิญญาณไม่พอ','war');return true}mxForgeOne(g,v);save();openBld('smith');return true}
 if(k==='mxfbs'){MXFB.ss[v]=!MXFB.ss[v];openBld('smith');return true}if(k==='mxfbn'){MXFB.n=+v;openBld('smith');return true}if(k==='mxfbk'){MXFB.keep=+v;openBld('smith');return true}if(k==='mxfbgo'){mxFbGo();return true}if(k==='mxfbmw'){MXFB.mw=MXFB.mw?0:1;if(MXFB.keep===9)MXFB.keep=-1;openBld('smith');return true}
 return _ax.apply(this,arguments)}}
// put the batch section in place of the hidden normal one while a new grade is picked
{const _fh=forgeH;forgeH=function(st){let h=_fh.apply(this,arguments);try{if(st&&st.w==='MX'&&MXFGM&&mxFgCap(st))h=h.replace(/<p class="note">หลอมรวดและวัตถุดิบดาราใช้กับขั้น 1-10[^<]*<\/p>/,mxFbH(MXFG)+'<p class="note">วัตถุดิบดาราใช้กับขั้น 1-10 เท่านั้น</p>').replace('หลอมสำเร็จทุกครั้ง</p>',`หลอมสำเร็จทุกครั้ง · ได้ศักยภาพตามฝีมือช่าง${gsS().f?'และคัมภีร์':''} · มีโอกาสได้ของสูงกว่าขั้นที่เลือก ${Math.round((.1+((gsS().f&&gsS().f.g>11)?.01*gsS().f.g:0))*100)}%</p>`)}catch(e){console.error(e)}return h}}
setTimeout(()=>{if(window.__G)Object.assign(window.__G,{mxForgeOne,mxFbGo,MXFB,gsCard:k=>gsCard(k),gsXpD:(k,v)=>gsXp(k,v)})},0);
// v170 (Kao): MX markets sell ผลึกทมิฬต้นกำเนิด (D.osh) used by the new-grade forge, and buy them back at 40%.
const mxOshP=()=>matPrice(11)*5;
{const _ms=matShopH;matShopH=function(st){const h=_ms.apply(this,arguments);if(!(st&&st.w==='MX'))return h;const D=dkS(),p=mxOshP(),c='#c9a2ff';
 const row=`<h3>ผลึกทมิฬต้นกำเนิด</h3><div class="shop"><div class="it" style="--gc:${c}"><span class="g" style="color:${c}">晶</span><div><b style="color:${c}">ผลึกทมิฬต้นกำเนิด</b><small>ใช้หลอมของขั้นใหม่และสถานะทมิฬต้นกำเนิด · มีอยู่ ${nf(D.osh|0)}</small></div><div class="bs"><button class="sbtn hot" data-a="mxob:1">ซื้อ ${costH({s:p})}</button><button class="sbtn" data-a="mxob:5">×5</button><button class="sbtn" data-a="mxob:20">×20</button><button class="sbtn" data-a="mxob:100">×100</button><button class="sbtn" data-a="qty:mxob">จำนวน…</button><button class="sbtn" data-a="mxobmax">สูงสุด</button>${(D.osh|0)>0?`<button class="sbtn" data-a="mxos:1">ขาย 1 (${nf(Math.round(p*.4))})</button><button class="sbtn" data-a="mxos:${D.osh|0}">ขายหมด</button>`:''}</div></div></div>`;
 return row+h}}
{const _ax=actX;actX=function(k,v,x){
 if(k==='mxob'||k==='mxos'){const st=here();if(!(st&&st.w==='MX'))return true;const D=dkS(),n=Math.max(1,+v|0),p=mxOshP();
  if(k==='mxob'){if(!pay({s:p*n}))return true;D.osh=(D.osh|0)+n;toast(`ซื้อผลึกทมิฬต้นกำเนิด ×${n}`,'')}
  else{if((D.osh|0)<n)return true;D.osh-=n;S.res.s+=Math.round(p*.4)*n;toast(`ขายผลึกทมิฬต้นกำเนิด ×${n}`,'')}
  openBld('market');return true}
 return _ax.apply(this,arguments)}}
setTimeout(()=>{if(window.__G)Object.assign(window.__G,{dsCastD:k=>{const t=S.p.techs.find(t=>t.t===k);if(t)castNew('dstn',t,1,'ทอง','#fff',null,1,0)}})},0);
// v171 (Kao: dark-star skills lag). Same look, far fewer canvas ops:
// - dsSigil: 24 ticks / 4 spokes batched into one path each (was 30 strokes per sigil)
// - dsStage: nebula baked once into a quarter-res sprite; 220 stars drawn as 4 batched twinkle groups; only one stage backdrop per frame
// - dsTitle: text + glow baked once into a sprite (shadowBlur on huge text every frame was costly)
let DSFR=0,DSDT=16,DSLT=0,DSLOW=0;(function k(n){DSFR++;if(DSLT){const d=Math.min(200,n-DSLT);DSDT+=(d-DSDT)*.1;DSLOW=DSDT>30?1:DSDT<20?0:DSLOW}DSLT=n;requestAnimationFrame(k)})(0);
dsSigil=function(X,Y,R,t,a,sq,ns){ctx.save();ctx.translate(X,Y);ctx.scale(1,sq||1);ctx.rotate(t*.6);ctx.strokeStyle=`rgba(${DSL},${a})`;ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,0,R,0,6.283);ctx.stroke();ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(0,0,R*.78,0,6.283);
 for(let i=0;i<24;i++){const an=i/24*6.283,c=Math.cos(an),s=Math.sin(an),o=i%3?.88:.98;ctx.moveTo(c*R*.8,s*R*.8);ctx.lineTo(c*R*o,s*R*o)}ctx.stroke();
 ctx.rotate(-t*1.2);ctx.strokeStyle=`rgba(255,255,255,${a})`;ctx.beginPath();for(let i=0;i<4;i++){const an=(i+1)*Math.PI/2;ctx.moveTo(0,0);ctx.lineTo(Math.cos(an)*R*1.35,Math.sin(an)*R*1.35)}ctx.stroke();ctx.restore();if(!ns)dsStar(X,Y,R*.45,a,0)};
let DSNEB=null;
function dsNeb(W,H){if(DSNEB&&DSNEB.W===W&&DSNEB.H===H)return DSNEB.c;const q=4,c=document.createElement('canvas');c.width=Math.max(8,Math.ceil(W/q*1.2));c.height=Math.max(8,Math.ceil(H/q*1.2));const g=c.getContext('2d'),w=W/q,h=H/q,ox=w*.1,oy=h*.1;g.globalCompositeOperation='lighter';
 for(const[cx,cy,rr,col]of[[.3,.35,.55,'90,40,200'],[.72,.6,.5,'40,60,200'],[.5,.45,.35,'160,80,255']]){const gr=g.createRadialGradient(ox+cx*w,oy+cy*h,0,ox+cx*w,oy+cy*h,rr*w);gr.addColorStop(0,`rgba(${col},.22)`);gr.addColorStop(1,`rgba(${col},0)`);g.fillStyle=gr;g.fillRect(0,0,c.width,c.height)}
 DSNEB={W,H,c};return c}
const DSSG=[0,1,2,3].map(j=>DSSF.filter((s,i)=>i%4===j));
let DSSTF=-1;
dsStage=function(x,y,T,S0,dk){fxAdd({layer:'g',T,x,y,draw(f){const t=f.t,e=t<.35?t/.35:t>T-.7?Math.max(0,(T-t)/.7):1,now=performance.now()/1000,z=TZ();
 if(DSSTF!==DSFR){DSSTF=DSFR;dsFull((W,H)=>{ctx.fillStyle=`rgba(8,3,24,${(dk||.7)*e})`;ctx.fillRect(0,0,W,H);ctx.globalCompositeOperation='lighter';
  if(!(DSLOW||LITE)){const nb=dsNeb(W,H),dx=W*.05*Math.sin(now*.2),dy=H*.04*Math.cos(now*.25);ctx.globalAlpha=e;ctx.drawImage(nb,-W*.1+dx,-H*.1+dy,W*1.2,H*1.2)}
  for(let j=0;j<((DSLOW||LITE)?2:4);j++){const G=DSSG[j];ctx.globalAlpha=e*(.3+.7*Math.abs(Math.sin(now*(.6+.3*j)+j*1.7)));ctx.fillStyle='rgb(230,220,255)';ctx.beginPath();for(const s of G)ctx.rect(s[0]*W,s[1]*H,s[3]*1.2,s[3]*1.2);ctx.fill()}ctx.globalAlpha=1})}
 ctx.save();ctx.globalCompositeOperation='lighter';const X=sx(f.x),Y=sy(f.y),q=ez(Math.min(1,t/.6));dsSigil(X,Y,z*S0*q,now*.4,.5*e,.42,1);if(!DSLOW)dsSigil(X,Y,z*S0*.62*q,-now*.7,.35*e,.42,1);
 const g=ctx.createRadialGradient(X,Y,0,X,Y,z*S0*1.2);g.addColorStop(0,`rgba(140,90,255,${.35*e})`);g.addColorStop(1,'rgba(60,20,160,0)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(X,Y,z*S0*1.2,z*S0*.5,0,0,6.283);ctx.fill();ctx.restore()}})};
const DSTC={};
function dsTitleSpr(k,W,H){const gN=dsGN(S.dst?S.dst.g:DS_G0),key=k+'|'+W+'|'+H+'|'+gN;if(DSTC[key])return DSTC[key];for(const q in DSTC)delete DSTC[q];
 const fs=Math.round(Math.min(W*.06,H*.075)),c=document.createElement('canvas');c.width=W;c.height=Math.ceil(fs*3.4);const g=c.getContext('2d'),y=fs*1.3;g.textAlign='center';g.textBaseline='middle';g.font=`bold ${fs}px serif`;
 g.shadowColor='#8a50ff';g.shadowBlur=fs*.6;g.fillStyle='#efe6ff';g.fillText(TT[k].n,W/2,y);g.shadowBlur=0;g.font=`${Math.round(fs*.36)}px serif`;g.fillStyle='#c8b0ff';g.fillText('— คัมภีร์ดาราทมิฬ · ขั้น'+gN+' —',W/2,y+fs*1.15);
 return DSTC[key]={c,fs,y}}
dsTitle=function(k){fxAdd({layer:'s',T:2.4,x:PL.x,y:PL.y,draw(f,p){const e=p<.12?p/.12:p>.7?(1-p)/.3:1;dsFull((W,H)=>{const sp=dsTitleSpr(k,W,H),fs=sp.fs,y=H*.2,tw=W*.32*(.7+.3*Math.min(1,p*4));ctx.globalAlpha=Math.max(0,e);
 const g=ctx.createLinearGradient(W/2-tw,0,W/2+tw,0);g.addColorStop(0,'rgba(180,130,255,0)');g.addColorStop(.5,'rgba(225,210,255,.9)');g.addColorStop(1,'rgba(180,130,255,0)');ctx.fillStyle=g;ctx.fillRect(W/2-tw,y+fs*.75,tw*2,2);ctx.fillRect(W/2-tw,y-fs*.75,tw*2,1);
 ctx.drawImage(sp.c,0,y-sp.y)})}})};
// v172 (Kao): buy many crystals at once: ×100, quantity dialog (shared qty modal), max affordable, sell all
{const _qi=qtyInfo;qtyInfo=function(base){if(base==='mxob')return{u:mxOshP(),nm:'ผลึกทมิฬต้นกำเนิด'};return _qi.apply(this,arguments)}}
{const _ax=actX;actX=function(k,v,x){if(k==='mxobmax'){const n=Math.min(99999,Math.floor(S.res.s/mxOshP()));if(n<1){toast('หินวิญญาณไม่พอ','war');return true}return actX('mxob',String(n))}return _ax.apply(this,arguments)}}
// v174 hooks: soul xp while equipped (kills + meditation), permanent soul re-summons itself, equip action
{const _kf=killFoe;killFoe=function(e){_kf.apply(this,arguments);try{if(soulEqS())soulXp((e.boss||e.king||e.lord?400:30)*(1+(e.L||1)*.1))}catch(x){}}}
{const _ot=outerTick;outerTick=function(dt){_ot(dt);try{if(S&&PL&&PL.med&&soulEqS())soulXp(dt*.5*Math.pow(1+S.p.r,2));const E=soulEqS(),D=S&&S.soul2;
 if(E&&E.g>=SOUL_GM&&D&&D.on&&!SOUL.on&&SC&&SC.kind!=='city'&&SC.kind!=='sect'&&S.p.hp>0)soulSummon(1)}catch(x){}}}
{const _ax=actX;actX=function(k,v,x){if(k==='soulEq'){soulEquip(+v);dirty=1;return true}return _ax.apply(this,arguments)}}
setTimeout(()=>{if(window.__G)Object.assign(window.__G,{soulD,soulXp,soulEquip,soulH:()=>soulH(),soulPG})},0);
setTimeout(()=>{if(window.__G)Object.assign(window.__G,{rName,rShort})},0);
// v177 (Kao): the hidden blood-eye tribulation used to come only once (S.eyeSeen set when it first appeared), so players who failed it
// never met it again even holding seals. Now once it has appeared it returns at every major breakthrough until passed (root ALLR).
{const _er=eyeRoll;eyeRoll=function(r){if(!S)return 0;if(S.p&&S.p.root&&S.p.root.t===ALLR)return 0;if(S.eyeSeen){log('เนตรโลหิตสวรรค์ยังจ้องมองอยู่ · ทัณฑ์จะตามมาจนกว่าจะผ่าน','war');return 1}return _er.apply(this,arguments)}}
setTimeout(()=>{if(window.__G)Object.assign(window.__G,{eyeRollD:r=>eyeRoll(r)})},0);
