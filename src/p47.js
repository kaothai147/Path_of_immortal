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
