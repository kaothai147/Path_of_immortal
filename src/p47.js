// ═════════════ v150: ระบบวิญญาณเทพ (Kao): souls of the ancient gods sealed in แดนต้นกำเนิดเส้นทางสวรรค์ strengthen the cultivator
// and can be called out to fight beside them. S.mxSouls[t] = souls held per continent tier (0 jade … 4 centre).
// passive: atk/def/hp ×(1 + Σ .06·(t+1)·min(n_t,20)) · summon (key V or the 魂 button): the strongest soul fights for 25 s, cooldown 60 s.
const SOUL_CAP=20,SOUL_DUR=25,SOUL_CD=60;
function soulS(){if(!S)return[0,0,0,0,0];if(!Array.isArray(S.mxSouls)){S.mxSouls=[0,0,0,0,0];if(S.mxSoul){S.mxSouls[1]+=S.mxSoul|0;S.mxSoul=0}}return S.mxSouls}
const soulN=()=>soulS().reduce((a,b)=>a+b,0);
function soulMul(){const L=soulS();let m=1;for(let t=0;t<5;t++)m+=.06*(t+1)*Math.min(L[t]|0,SOUL_CAP);return m}
const soulName=t=>{try{return MXV.BOSS[t].n}catch(e){return MXT[t].n}};
function soulGive(t,n,why){const L=soulS();L[t]=(L[t]|0)+n;PS=pst();dirty=1;setTimeout(()=>banner('ได้รับวิญญาณเทพ',`วิญญาณ${soulName(t)} ×${n} · ${why}`,MXT[t].c,3,1),1900);
 log(`ได้รับวิญญาณ${soulName(t)} ×${n} (ขั้น${MXT[t].n}, มี ${L[t]}) · ${L[t]>SOUL_CAP?'เกิน '+SOUL_CAP+' ดวงไม่เพิ่มพลังแล้ว แต่ยังเรียกมาช่วยสู้ได้':'พลังโจมตี ป้องกัน โลหิต เพิ่มขึ้น'}`,'gold');soulBtn()}
// souls from the stone boss pillars and the seal guardians
{const _sc=siteClear;siteClear=function(e){const s=SC&&SC.site,k=s&&s.kind,t=s?clamp(s.tier|0,0,4):0;const r=_sc.apply(this,arguments);try{if(k==='mxp')soulGive(t,1,'ปราบบอสแท่งหิน');else if(k==='mxs')soulGive(t,2,'ทำลายแท่นผนึก')}catch(x){console.error(x)}return r}}
{const _ps=pst;pst=function(){const o=_ps.apply(this,arguments);try{const m=soulMul();if(m>1){o.atk*=m;o.def*=m;o.mhp*=m}}catch(e){}return o}}
// ── the summoned soul
const SOUL={on:0,t:0,x:0,y:0,until:0,ready:0,k:1,B:null,face:1,a:0};
const soulBest=()=>{const L=soulS();for(let t=4;t>=0;t--)if(L[t]>0)return t;return -1};
function soulSummon(){if(!S||!SC)return;const t=soulBest();if(t<0){toast('ยังไม่มีวิญญาณเทพ · ปราบบอสแท่งหินในแดนต้นกำเนิดเส้นทางสวรรค์','war');return}
 const now=performance.now()/1000;if(SOUL.on){toast(`วิญญาณ${soulName(SOUL.t)}ยังสู้อยู่`,'');return}if(now<SOUL.ready){toast(`เรียกวิญญาณได้อีกครั้งใน ${Math.ceil(SOUL.ready-now)} วินาที`,'war');return}
 if(SC.kind==='city'||SC.kind==='sect'){toast('เรียกวิญญาณในเมืองหรือสำนักไม่ได้','war');return}
 Object.assign(SOUL,{on:1,t,x:PL.x-2.5,y:PL.y-1,until:now+SOUL_DUR,ready:now+SOUL_DUR+SOUL_CD,k:1.2,face:1,a:0,B:Object.assign({},MXV.BOSS[t],{atk:0,atkPose:0})});
 MXPC=performance.now();banner('魂 เรียกวิญญาณเทพ',`${soulName(t)} · ขั้น${MXT[t].n}`,MXT[t].c,2.2,1);pillar(SOUL.x,SOUL.y,MXT[t].c,1.6,.9);shake(.4);soulBtn()}
const soulDmg=()=>{const L=soulS(),t=SOUL.t;return PS.atk*(4+2*t)*(1+.05*Math.min(L[t]|0,SOUL_CAP))};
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
 const lab=`魂 ${soulName(SOUL.t)} · ${Math.max(0,Math.ceil(left))} วิ`;label(lab,SOUL.x,SOUL.y-SOUL_H-.3,T.c,11)}}
// ── button + key V
function soulBtn(){let b=document.getElementById('soulb');const n=S?soulN():0;if(!n){if(b)b.style.display='none';return}
 if(!b){b=document.createElement('button');b.id='soulb';b.title='เรียกวิญญาณเทพ (V)';b.style.cssText='position:fixed;left:14px;bottom:150px;z-index:4;width:54px;height:54px;border-radius:50%;border:2px solid #9fe8ff;background:rgba(12,18,34,.82);color:#cfefff;font:700 22px serif;box-shadow:0 0 14px rgba(120,200,255,.45);cursor:pointer;padding:0';
  b.onclick=e=>{e.stopPropagation();soulSummon()};document.body.appendChild(b)}
 const now=performance.now()/1000,cd=!SOUL.on&&now<SOUL.ready?Math.ceil(SOUL.ready-now):0;b.style.display=typeof ovlOpen!=='undefined'&&ovlOpen?'none':'block';b.style.opacity=SOUL.on||cd?.55:1;b.innerHTML=cd?`<span style="font:700 15px Anuphan,sans-serif">${cd}</span>`:'魂'}
setInterval(()=>{try{if(S)soulBtn()}catch(e){}},500);
addEventListener('keydown',e=>{if(!S||(typeof ovlOpen!=='undefined'&&ovlOpen))return;const t=e.target;if(t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'||t.isContentEditable))return;if(e.repeat)return;if(e.key==='v'||e.key==='V'||e.key==='ว')soulSummon()});
// ── panel on the character tab
function soulH(){if(!S||!soulN())return'';const L=soulS(),m=soulMul(),b=soulBest();let rows='';for(let t=0;t<5;t++)if(L[t])rows+=`<div style="display:flex;justify-content:space-between"><span style="color:${MXT[t].c}">${soulName(t)} <small>ขั้น${MXT[t].n}</small></span><b>${L[t]}${L[t]>SOUL_CAP?` <small>(นับ ${SOUL_CAP})</small>`:''}</b></div>`;
 return`<h3>วิญญาณเทพ <small style="color:#9fe8ff">โจมตี ป้องกัน โลหิต ×${m.toFixed(2)}</small></h3>${rows}<p class="note">กด V หรือปุ่ม 魂 เพื่อเรียกวิญญาณ${soulName(b)}มาช่วยสู้ ${SOUL_DUR} วินาที (พัก ${SOUL_CD} วินาที) · ดวงที่เกิน ${SOUL_CAP} ต่อขั้นไม่เพิ่มพลัง</p>`}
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
 B.gfx=fxAdd({layer:'g',T:9999,x:PL.x,y:PL.y,upd:keep,draw(f,p,t){dsbGround(f,t)}});
 B.sfx=fxAdd({layer:'s',T:9999,x:0,y:0,upd:keep,draw(f){const live=DSB&&DSB.fx===B.fx,a=live?Math.min(1,f.t*3):Math.max(0,(f.T-f.t)/.3);const W=cw,H=ch,g=ctx.createRadialGradient(W/2,H/2,Math.min(W,H)*.3,W/2,H/2,Math.max(W,H)*.75);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.65,`rgba(20,8,60,${.3*a})`);g.addColorStop(1,`rgba(4,0,16,${.7*a})`);ctx.fillStyle=g;ctx.fillRect(0,0,W,H)}})}
function dsbRelease(){if(!DSB)return;const B=DSB;DSB=null;if(!B.on){cast(B.i);return}const ex=PL.x+Math.cos(B.ang)*15,ey=PL.y-.5+Math.sin(B.ang)*15;shock(ex,ey+.4,'#d8c0ff',3,.5,0,8);sparks(ex,ey,'#e8d8ff',30,1,6);toast('หยุดลำแสงดาราทมิฬ','')}
{const _a=bmhAim;bmhAim=function(mx,my,dt){const B=DSB;if(!B)return _a.apply(this,arguments);if(!B.on){if(performance.now()-B.t0<260)return false;dsbStart()}if(!DSB)return false;
 const a0=B.ang;if(mx||my){const ta=Math.atan2(my,mx);let d=ta-B.ang;d=Math.atan2(Math.sin(d),Math.cos(d));B.ang+=clamp(d,-dt*4,dt*4)}PL.face=[Math.cos(B.ang),Math.sin(B.ang)];
 const cost=Math.max(10,PS.msp*.1)*dt;if(S.p.sp<cost){S.p.sp=0;toast('พลังปราณหมด','war');dsbRelease();return true}S.p.sp-=cost;PL.med=false;
 const ox=PL.x,oy=PL.y-.5,L=15,da=Math.atan2(Math.sin(B.ang-a0),Math.cos(B.ang-a0));
 for(const e of SC.foes){if(e.dead||e.civ&&!e.aggro)continue;const vx=e.x-ox,vy=e.y-.4-oy,dd=hyp(vx,vy);if(dd>L+1)continue;const w=Math.atan2(1.5,Math.max(dd,.5)),ea=Math.atan2(vy,vx);const q=Math.atan2(Math.sin(ea-a0),Math.cos(ea-a0));if(q>=Math.min(0,da)-w&&q<=Math.max(0,da)+w||dd<1.5)B.hitL.add(e)}
 B.tick-=dt;if(B.tick<=0){B.tick=.12;const m=techM(B.t)*(1+PS.A.skm)*.2;for(const e of B.hitL){if(e.dead)continue;hurtFoe(e,m,B.t.el);if(R()<.4)sparks(e.x,e.y-.5,'#d8c0ff',4,1,4);if(!e.dsbF||S.t-e.dsbF>.5){e.dsbF=S.t;shock(e.x,e.y-.4,'#b48cff',1.2,.3,0,3)}}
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
 ctx.restore();ctx.globalAlpha=1}
setTimeout(()=>{if(window.__G)Object.assign(window.__G,{dsGive:()=>dsGive(),dsbState:()=>DSB&&{on:DSB.on,ang:DSB.ang}})},0);
// ═════════════ v154 (Kao: "รอยแยกประหลาด" rumour never showed): the topic is now always in every tavern once you can travel
// the galaxy (r>=GAL_R) until the origin star is fused; on the rift's own star it always gives direction + distance; elsewhere
// it names galaxy + star (+ nearest city). Common knowledge (rare 0) so most patrons know it.
galRumor=function(st){if(!S||!S.GX||!S.GX.oh)return null;const oh=S.GX.oh;if(oh.fused)return null;const cs=SC&&(SC.star||(typeof isSW==='function'&&isSW(SC.w)?swStar(SC.w):null))||curStar();
 if(cs&&cs.id===oh.star&&!cs.inner){const D=S.W[SC.w],o=D&&D.orc;const wh=o&&st?`ทาง${dirTH(o.x-st.x,o.y-st.y)} ห่างไปราว ${Math.round(hyp(o.x-st.x,o.y-st.y))} ลี้`:'ไม่ไกลจากที่นี่';
  return pick([`ชาวบ้านเตือนกันว่า${wh} มีรอยแยกประหลาดลอยอยู่กลางอากาศ ใครเข้าใกล้ล้วนไม่ได้กลับมา`,`นักล่าอสูรเล่าว่าเห็นแสงสีขาวทองวูบวาบ${wh} แรงกดดันจากรอยแยกนั้นทำให้เขาขาสั่นจนเดินไม่ได้`,`มีรอยแยกมิติอันตรายยิ่งอยู่${wh} เบื้องหลังคือดาวต้นกำเนิด แม้แต่ผู้อาวุโสยังไม่กล้าเข้าใกล้`])}
 if(S.p.r<GAL_R)return null;const g=galById(oh.gal),s=galFind(oh.star);if(!g||!s)return null;
 return pick([`เคยได้ยินตำนานว่าใน${g.name} มีดาวดวงหนึ่งชื่อ${s.name} ซ่อนรอยแยกมิติที่นำไปสู่ดาวต้นกำเนิด ไปถึงดาวนั้นแล้วถามคนในโรงเตี๊ยมดู`,`นักเดินทางคนหนึ่งเมาแล้วพูดว่า บน${s.name}แห่ง${g.name}${oh.city?` ไม่ไกลจาก${oh.city}`:''} มีแสงประหลาดวูบวาบในอากาศ`,`ว่ากันว่าผู้ใดเจอรอยแยกบน${s.name}แห่ง${g.name} จะได้พบของระดับสรรสร้าง`])};
{const _it=innTopics;innTopics=function(st){const o=_it.apply(this,arguments);try{const t=o.find(x=>x.q==='รอยแยกประหลาด');if(t){t.rare=0;o.splice(o.indexOf(t),1);o.unshift(t)}}catch(e){}return o}}
setTimeout(()=>{if(window.__G)Object.assign(window.__G,{genGX,galRumor:st=>galRumor(st)})},0);
