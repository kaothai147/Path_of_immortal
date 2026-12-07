// ── v108 combat feel: hitstop, knockback, impact sparks, punchier numbers, hurt vignette
let LASTBAN=0,HSTOP=0,BAHIT=null,LASTCR=0,HURTV=0;
const hitStop=t=>{HSTOP=Math.max(HSTOP,t)};
{const _u=update;update=function(dt){if(HSTOP>0){HSTOP-=dt;dt*=.06}if(HURTV>0)HURTV=Math.max(0,HURTV-dt*2.2);return _u.call(this,dt)}}
{const _n=num;num=function(x,y,v,c,big){LASTCR=!!big;return _n.apply(this,arguments)}}
{const _h=hurtFoe;hurtFoe=function(e,m,el,np){if(!e||e.dead)return _h.apply(this,arguments);LASTCR=0;const hp0=e.hp;const r=_h.apply(this,arguments);
 if(BAHIT&&e.hp<hp0){const big=e.boss||e.lord||e.king||e.chief;BAHIT.n++;if(LASTCR)BAHIT.cr=1;if(e.dead)BAHIT.k=1;
  const dx=e.x-PL.x,dy=e.y-PL.y,d=hyp(dx,dy)||1;
  if(!e.dead&&!big&&SC){const kb=LASTCR?.35:.15;moveEnt(e,dx/d*kb,dy/d*kb);e.stag=Math.max(e.stag||0,LASTCR?.22:.12)}
  if(SC){sparks(e.x-dx/d*.25,e.y-.45-dy/d*.25,LASTCR?'#ffd84a':'#ffffff',LASTCR?9:4,0,LASTCR?6:4);if(LASTCR)shock(e.x,e.y-.4,'#ffe08a',1.1,.22,0,4)}}
 return r}}
{const _b=basicAttack;basicAttack=function(){const was=PL.atkCd;BAHIT={n:0,cr:0,k:0};try{return _b.apply(this,arguments)}finally{const h=BAHIT;BAHIT=null;LASTBAN=h?h.n:0;
 if(h&&h.n){hitStop(h.k?.09:h.cr?.07:.04);shake(h.k?4:h.cr?3:1.2)}}}}
{const _m=hurtMe;hurtMe=function(e,m){const hp0=S.p.hp;const r=_m.apply(this,arguments);if(S.p.hp<hp0){const f=(hp0-S.p.hp)/(PS.mhp||1);HURTV=Math.min(1,Math.max(HURTV,.35+f*3));if(f>.08){shake(Math.min(8,2+f*30));hitStop(.05)}}return r}}
{const _k=killFoe;killFoe=function(e){const big=e&&(e.boss||e.lord||e.king||e.chief);const r=_k.apply(this,arguments);if(big&&SC){hitStop(.22);shake(10);shock(e.x,e.y,'#ffffff',3,.4,0,8)}return r}}
// stagger: a hit foe pauses briefly
{const _f=foeAI;foeAI=function(e,dt){if(e.stag>0){e.stag-=dt;e.flash-=dt;return}return _f.apply(this,arguments)}}
// red edge vignette when hurt
function hurtVig(){if(HURTV<=.02)return;const g=ctx.createRadialGradient(cw/2,ch/2,Math.min(cw,ch)*.3,cw/2,ch/2,Math.max(cw,ch)*.7);g.addColorStop(0,'rgba(255,0,0,0)');g.addColorStop(1,`rgba(200,0,0,${(.45*HURTV).toFixed(3)})`);ctx.save();ctx.setTransform(DPR,0,0,DPR,0,0);ctx.fillStyle=g;ctx.fillRect(0,0,cw,ch);ctx.restore()}
{const _d=draw;draw=function(now){const r=_d.apply(this,arguments);if(S&&SC)hurtVig();return r}}
// ── v109 dodge/dash: Shift / K / mobile 閃 · i-frames, afterimages, perfect dodge → counter (next hit ×2 crit-feel)
const DASH={cd:.75,T:.2,dist:3.6};
function dashDir(){let mx=0,my=0;if(keys.has('a')||keys.has('arrowleft'))mx--;if(keys.has('d')||keys.has('arrowright'))mx++;if(keys.has('w')||keys.has('arrowup'))my--;if(keys.has('s')||keys.has('arrowdown'))my++;mx+=joyV[0];my+=joyV[1];const d=hyp(mx,my);return d>.2?[mx/d,my/d]:[PL.face[0],PL.face[1]]}
function doDash(){if(!S||!SC||S.p.hp<=0||ovlOpen||paused)return;if((PL.dashCd||0)>0||(PL.lock||0)>0)return;const[dx,dy]=dashDir();
 PL.med=false;PL.path=null;PL.target=null;PL.pend=null;PL.dest=null;PL.face=[dx,dy];PL.dash={t:DASH.T,vx:dx*DASH.dist/DASH.T,vy:dy*DASH.dist/DASH.T,pf:0};PL.dashCd=DASH.cd;PL.lock=DASH.T;
 if(!TRIB)PL.invul=Math.max(PL.invul,DASH.T+.12);PL.dashIv=DASH.T+.18;
 sparks(PL.x,PL.y+.3,'#d8e8e0',8,0,2.5);shock(PL.x,PL.y+.2,'#cfe8ff',1,.25,0,3)}
function dashStep(dt){const D=PL.dash;if(PL.dashCd>0)PL.dashCd-=dt;if(PL.dashIv>0)PL.dashIv-=dt;if(PL.ctr>0)PL.ctr-=dt;if(!D)return;
 const st=Math.min(dt,D.t);D.t-=dt;const n=Math.max(1,Math.ceil(hyp(D.vx,D.vy)*st/.3));for(let i=0;i<n;i++)moveEnt(PL,D.vx*st/n,D.vy*st/n,.28);
 D.pf-=dt;if(D.pf<=0){D.pf=.035;const c=S.p.r?rCol(S.p.r):'#cfe8ff';fxAdd({layer:'a',T:.28,x:PL.x,y:PL.y,draw(f,p){ctx.save();ctx.globalCompositeOperation='lighter';glowDot(sx(f.x),sy(f.y)-.45*TS*cam.z,.5*TS*cam.z,c,.45*(1-p));ctx.restore()}})}
 if(D.t<=0)PL.dash=null}
{const _u=update;update=function(dt){const r=_u.apply(this,arguments);if(S&&SC)dashStep(HSTOP>0?dt*.06:dt);return r}}
// perfect dodge: an attack lands while the dash i-frames are up
{const _m=hurtMe;hurtMe=function(e,m){if(PL.dashIv>0&&PL.invul>0&&!PL.pdg){PL.pdg=1;setTimeout(()=>PL.pdg=0,400);PL.ctr=1.6;floatTxt(PL.x,PL.y-1.5,'หลบพริ้ว!','#9fe0ff');hitStop(.12);shock(PL.x,PL.y,'#9fe0ff',2.2,.35,0,5)}return _m.apply(this,arguments)}}
addEventListener('keydown',e=>{if(!S||ovlOpen)return;const t=e.target;if(t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'||t.isContentEditable))return;if(e.repeat)return;
 if(e.code==='ShiftLeft'||e.code==='ShiftRight'||e.code==='KeyK'){doDash();e.preventDefault()}
 if(e.code==='KeyL'){chgStart();e.preventDefault()}});
addEventListener('keyup',e=>{if(e.code==='KeyL')chgRelease()});

// ── combo: 4-hit chain on basic attacks; 4th = finisher
const CMB_M=[1,1.1,1.25,1.9];let CMBM=1,BAFIN=0;
{const _b=basicAttack;basicAttack=function(){if(PL.atkCd>0||!S||S.p.hp<=0)return _b.apply(this,arguments);
 const now=S.t,pc=PL.cmb,pt=PL.cmbT;if(!PL.cmbT||now-PL.cmbT>1.1)PL.cmb=0;PL.cmb=(PL.cmb||0)%4+1;PL.cmbT=now;CMBM=CMB_M[PL.cmb-1]*(PL.ctr>0?2:1);BAFIN=PL.cmb===4;const hn=PL.hitN||0;
 let r;try{r=_b.apply(this,arguments)}finally{CMBM=1}
 if(PL.hitN!==hn&&!LASTBAN){PL.cmb=pc;PL.cmbT=pt}
 if(PL.hitN!==hn&&LASTBAN){if(PL.ctr>0){PL.ctr=0;floatTxt(PL.x,PL.y-1.6,'สวนกลับ!','#ffd84a')}
  if(BAFIN){PL.atkCd+=.14;const it=eqWpn(),R0=wRange(it),c=it&&it.el?ELC[it.el]:'#ffe8a3';shock(PL.x+PL.face[0]*R0*.6,PL.y+PL.face[1]*R0*.6,c,R0*.9,.35,0,6);sparks(PL.x+PL.face[0]*R0*.6,PL.y+PL.face[1]*R0*.6,c,12,0,5);shake(3)}
  if(PL.cmb>=2)fxAdd({layer:'a',T:.6,x:PL.x,y:PL.y,n:PL.cmb,draw(f,p){ctx.save();ctx.globalAlpha=1-p;ctx.font=`800 ${f.n===4?18:14}px "JetBrains Mono",sans-serif`;ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='rgba(0,0,0,.8)';const X=sx(PL.x)+22*cam.z,Y=sy(PL.y)-TS*cam.z*1.2-p*10;ctx.strokeText(f.n+' HIT',X,Y);ctx.fillStyle=f.n===4?'#ffd84a':'#e8f8ff';ctx.fillText(f.n+' HIT',X,Y);ctx.restore()}})}
 BAFIN=0;return r}}
{const _h=hurtFoe;hurtFoe=function(e,m,el,np){if(BAHIT&&CMBM!==1)m*=CMBM;const r=_h.call(this,e,m,el,np);if(BAHIT&&(BAFIN||BAHIT.hv)&&e&&!e.dead&&SC){const big=e.boss||e.lord||e.king||e.chief,dx=e.x-PL.x,dy=e.y-PL.y,d=hyp(dx,dy)||1,kb=(BAHIT.hv?1.3*BAHIT.hv:.7)*(big?.2:1);moveEnt(e,dx/d*kb,dy/d*kb);e.stag=Math.max(e.stag||0,big?(BAHIT.hv?.3:0):(BAHIT.hv?.5+.3*BAHIT.hv:.3))}return r}}

// ── heavy attack: hold L / right mouse / mobile 重 to charge (max 1s), release to strike
let CHG=null;
function chgStart(){if(!S||!SC||S.p.hp<=0||ovlOpen||CHG)return;CHG={t:0};PL.med=false}
function chgRelease(){if(!CHG)return;const c=Math.min(1,CHG.t);CHG=null;if(!S||!SC||S.p.hp<=0)return;if(c<.15){basicAttack();return}heavyStrike(c)}
function heavyStrike(c){const A=PS.A,it=eqWpn(),w=wtOf(it),R0=wRange(it)+.8+c*.8,fx=PL.face[0],fy=PL.face[1],el=it?it.el:null,col=el?ELC[el]:'#ffe8a3';
 const tg=nearestFoe(R0+.5);if(tg){const d=hyp(tg.x-PL.x,tg.y-PL.y)||1;PL.face=[(tg.x-PL.x)/d,(tg.y-PL.y)/d]}const Fx=PL.face[0],Fy=PL.face[1];
 PL.atkCd=.55*(1-A.atkspd);PL.swing=.25;PL.wsw=S.t;PL.cmb=0;const m=(1.6+2.4*c)*(w<0?1:WTM[w])*(PL.ctr>0?2:1);
 BAHIT={n:0,cr:0,k:0,hv:c};try{for(const e of SC.foes.slice()){if(e.dead||e.civ)continue;const dx=e.x-PL.x,dy=e.y-PL.y,d=hyp(dx,dy)||.01;if(d<R0&&(d<1||(dx*Fx+dy*Fy)/d>-.15))hurtFoe(e,m,el)}}finally{const h=BAHIT;BAHIT=null;
  if(PL.ctr>0&&h.n){PL.ctr=0;floatTxt(PL.x,PL.y-1.6,'สวนกลับ!','#ffd84a')}
  hitStop(h.n?.08+.08*c:.03);shake(3+7*c)}
 wSwingFx(it,PL.face,R0);const X=PL.x+Fx*R0*.5,Y=PL.y+Fy*R0*.5;shock(X,Y,'#ffffff',R0*.6,.3,0,7);shock(X,Y,col,R0*1.1,.5,.05,9);sparks(X,Y,col,18+Math.floor(c*20),0,6);if(c>=1){pillar(X,Y,col,.5,.6);tintFx(col,.15,.3)}
 if(typeof wayXp==='function')wayXp('sword',daoRate()*.8)}
{const _u=update;update=function(dt){if(CHG){CHG.t+=dt;if(!CHG.full&&CHG.t>=1){CHG.full=1;shock(PL.x,PL.y,'#fff7a8',1.4,.3,0,5);sparks(PL.x,PL.y,'#fff7a8',10,1,3)}}return _u.apply(this,arguments)}}
function chgDraw(){if(!CHG||!SC)return;const c=Math.min(1,CHG.t),X=sx(PL.x),Y=sy(PL.y)-.4*TS*cam.z,r=(.5+.6*(1-c))*TS*cam.z;ctx.save();ctx.setTransform(DPR,0,0,DPR,0,0);
 ctx.globalCompositeOperation='lighter';glowDot(X,Y,(.4+c*.5)*TS*cam.z,c>=1?'#fff7a8':'#ffb04a',.25+.35*c);ctx.globalCompositeOperation='source-over';
 ctx.strokeStyle=c>=1?'#fff7a8':'#ffd27a';ctx.lineWidth=3;ctx.beginPath();ctx.arc(X,Y+.4*TS*cam.z,.7*TS*cam.z,-Math.PI/2,-Math.PI/2+6.283*c);ctx.stroke();ctx.restore()}
{const _d=draw;draw=function(now){const r=_d.apply(this,arguments);if(S&&SC)chgDraw();return r}}
cv.addEventListener('contextmenu',e=>e.preventDefault());
cv.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button!==2||!S||!SC)return;e.preventDefault();const r=cv.getBoundingClientRect(),p=toWorld(e.clientX-r.left,e.clientY-r.top),dx=p.x-PL.x,dy=p.y-PL.y+.5,d=hyp(dx,dy);if(d>.05)PL.face=[dx/d,dy/d];chgStart()});
addEventListener('pointerup',e=>{if(e.pointerType==='mouse'&&e.button===2)chgRelease()});addEventListener('blur',()=>{CHG=null});
// buttons
{const _bs=buildSkbar;buildSkbar=function(){_bs.apply(this,arguments);const b=$('#skbar');b.insertAdjacentHTML('beforeend','<button class="sk" data-k="dash" id="sk-dash" title="หลบ/พุ่งตัว (Shift หรือ K)" style="color:#9fe0ff"><kbd>⇧</kbd>閃<i class="cd" id="cddash"></i></button>')}}
{const _s=updSkbar;updSkbar=function(){_s.apply(this,arguments);const el=$('#cddash');if(el)el.style.height=(Math.max(0,PL.dashCd||0)/DASH.cd*100)+'%'}}
$('#skbar').addEventListener('pointerdown',e=>{const b=e.target.closest('.sk');if(!b||!S)return;if(b.dataset.k==='dash'){e.preventDefault();doDash()}else if(b.dataset.k==='heavy'){e.preventDefault();chgStart();const id=e.pointerId,up=ev=>{if(ev.pointerId!==id)return;removeEventListener('pointerup',up);removeEventListener('pointercancel',up);chgRelease()};addEventListener('pointerup',up);addEventListener('pointercancel',up)}});

// v110: heavy attack merged into the main attack: tap = attack, hold > .3s = charge, release = heavy
let ATKH=0;
{const _b=basicAttack;basicAttack=function(){if(CHG)return;return _b.apply(this,arguments)}}
{const _u=update;update=function(dt){const held=(typeof holdAtk!=='undefined'&&holdAtk)||keys.has('j')||keys.has(' ')||(typeof MATK!=='undefined'&&MATK.on);
 if(held){ATKH+=dt;if(ATKH>.3&&!CHG&&S.p.hp>0){chgStart();if(CHG)CHG.src='atk'}}else{ATKH=0;if(CHG&&CHG.src==='atk')chgRelease()}
 return _u.apply(this,arguments)}}
