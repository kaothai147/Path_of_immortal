
// ═════════════ foe combat arts (v76): foes know real techniques from TT, graded like the sutra shop at their realm.
// Count grows with realm; high techs (x3) only for truly high foes. Scripture-only arts (bm, crx) are never given.
const FTK_BASE=TTK.filter(k=>!TT[k].bm&&!TT[k].crx);
function ftkOf(e){if(e.ftk)return e.ftk;e.ftk=[];if(e.civ||!e.r)return e.ftk;
 const r=e.r,big=e.boss||e.lord||e.king||e.chief;let n=r<2?(big?1:0):r<5?1:r<10?2:3;if(big)n++;n=Math.min(4,n);
 const used=new Set();for(let i=0;i<n;i++){const g=clamp(gOf(r)-(R()<.5?1:0)+(R()<.15?1:0)+(big&&R()<.5?1:0),1,10);
  const pool=FTK_BASE.filter(k=>!used.has(k)&&(!TT[k].x3||(r>=9&&g>=(TT[k].g0||5))));if(!pool.length)break;
  const hi=pool.filter(k=>TT[k].x3),k=hi.length&&R()<.55?pick(hi):pick(pool);used.add(k);
  e.ftk.push({t:k,g,el:e.el||(e.T&&e.T.el)||(R()<.12?pick(EL_V):pick(EL)),cd:1+R()*3})}
 return e.ftk}
function segD(px,py,x0,y0,x1,y1){const vx=x1-x0,vy=y1-y0,l=vx*vx+vy*vy||1,q=clamp(((px-x0)*vx+(py-y0)*vy)/l,0,1);return hyp(px-x0-vx*q,py-y0-vy*q)}
// line telegraph: a lane from (x0,y0) along ang; on end, hits the player if inside the lane
function fskLine(e,x0,y0,ang,len,wid,T,m,col,onHit){const x1=x0+Math.cos(ang)*len,y1=y0+Math.sin(ang)*len;
 fxAdd({layer:'g',T,x:x0,y:y0,draw(f,p){const z=TZ(),X0=sx(x0),Y0=sy(y0),X1=sx(x1),Y1=sy(y1),a=Math.atan2(Y1-Y0,X1-X0),L=hyp(X1-X0,Y1-Y0),w=wid*z;
   ctx.save();ctx.translate(X0,Y0);ctx.rotate(a);ctx.strokeStyle=col;ctx.lineWidth=2;ctx.globalAlpha=.8;ctx.strokeRect(0,-w*.6,L,w*1.2);ctx.globalAlpha=.25;ctx.fillStyle=col;ctx.fillRect(0,-w*.6,L*p,w*1.2);ctx.restore()},
  end(){if(onHit)onHit(x1,y1);if(!e.dead&&segD(PL.x,PL.y,x0,y0,x1,y1)<wid*.6+.3)hurtMe(e,m)}})}
// aura: ticks around the foe for T seconds
function fskAura(e,T,rad,m,col,draw){fxAdd({layer:'a',T,x:e.x,y:e.y,tk:.4,upd(f,dt){f.x=e.x;f.y=e.y;if(e.dead){f.t=f.T;return}f.tk-=dt;if(f.tk<=0){f.tk=.5;if(hyp(PL.x-e.x,PL.y-e.y)<rad)hurtMe(e,m)}},draw})}
function fskRune(x,y,r,T,col,gl,delay){fxAdd({layer:'g',T,delay,x,y,draw(f,p){const z=TZ(),X=sx(x),Y=sy(y),al=p<.15?p/.15:p>.8?(1-p)/.2:1;ctx.save();ctx.globalAlpha=al*.8;ctx.strokeStyle=col;ctx.lineWidth=2;
 for(const k of[1,.72]){ctx.beginPath();ctx.ellipse(X,Y,r*z*k,r*z*.5*k,0,0,6.28);ctx.stroke()}ctx.translate(X,Y);ctx.scale(1,.5);ctx.rotate(S.t*.6+p*2);for(let i=0;i<8;i++){ctx.rotate(.785);ctx.beginPath();ctx.moveTo(r*z*.72,0);ctx.lineTo(r*z,0);ctx.stroke()}
 ctx.setTransform(DPR,0,0,DPR,0,0);ctx.globalAlpha=al*.7;ctx.fillStyle=col;ctx.font=`${Math.round(z*r*.5)}px "Ma Shan Zheng", serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(gl,X,Y);ctx.restore()}})}
function fCast(e,t,d,dx,dy){const T=TT[t.t],g=t.g,gm=1+.15*(g-1),col=ELC[t.el]||fskCol(e),a0=Math.atan2(dy,dx),px=PL.x,py=PL.y,ex=e.x,ey=e.y;
 floatTxt(e.x,e.y-1.7,T.n+(ELW[t.el]||''),GRD[g].c);sparks(e.x,e.y-.4,col,8,1,2.5);
 switch(T.ty){
 case'proj':for(const a of g>=4?[-.12,0,.12]:[-.06,.06])fskProj(e,a0+a,11,1.1*gm,col,1.2,g>=4);break;
 case'wind':for(let i=-3;i<=3;i++)fskProj(e,a0+i*.13,10,.75*gm,col,1.1);break;
 case'nova':fskTele(ex,ey,2.7,.6,e,2.2*gm,col,()=>{shock(ex,ey,col,3,.45,0,8);shake(3)});break;
 case'frost':fskTele(ex,ey,3.5,.75,e,1.7*gm,'#9fe0ff',()=>{shock(ex,ey,'#9fe0ff',3.8,.5,0,8);for(let i=0;i<10;i++){const a=R()*6.28,r=R()*3.2;fxAdd({layer:'a',T:.9,x:ex+Math.cos(a)*r,y:ey+Math.sin(a)*r*.6,draw(f,p){drawShard(f.x,f.y,p,1)}})}});break;
 case'dash':fskLine(e,ex,ey,a0,5,1,.5,1.8*gm,col,(x,y)=>{for(let i=0;i<25;i++){if(!moveEnt(e,Math.cos(a0)*.2,Math.sin(a0)*.2))break;if(i%4===0)SC.fx.push({k:'ghost',x:e.x,y:e.y,t:0,T:.3})}});break;
 case'area':for(let i=0;i<3;i++)fskTele(px,py,2.6,.9+i*.75,e,.8*gm,col);fskRune(px,py,2.6,3.2,col,T.g);break;
 case'chain':fskTele(px,py,1.2,.55,e,2.2*gm,'#c39bff',()=>{fxLine({x:e.x,y:e.y-.4},{x:px,y:py},'#e8d6ff');fxBolt(px,py)});break;
 case'heal':e.hp=Math.min(e.mhp,e.hp+e.mhp*(.15+.02*g));fxRing(ex,ey,'#7fe0a0',1.6);pillar(ex,ey,'#7fe0a0',.8,.4);sparks(ex,ey,'#9fffd0',16,1,2);break;
 case'guard':case'bell':if(!(e.fgu>0))e.dr0=e.dr||0;e.fgu=T.ty==='bell'?8:6;e.dr=Math.min(.7,(e.dr0||0)+(T.ty==='bell'?.35:.45));fxRing(ex,ey,'#ffd27a',1.4);pillar(ex,ey,'#ffd27a',.6,.35);break;
 case'lotus':fskTele(px,py,3,1,e,2.6*gm,'#ff9ec0',()=>{shock(px,py,'#ff9ec0',3.3,.5,0,7);shake(4)});fxAdd({layer:'g',T:1,x:px,y:py,draw(f,p){drawLotus(f.x,f.y,p,col)}});break;
 case'dragon':fskLine(e,ex,ey,a0,12,1.1,.7,2.6*gm,col,()=>{fxAdd({layer:'a',T:.7,x:ex,y:ey,vx:Math.cos(a0)*18,vy:Math.sin(a0)*18,tr:[],upd(f,dt){f.x+=f.vx*dt;f.y+=f.vy*dt;f.tr.unshift([f.x,f.y]);if(f.tr.length>14)f.tr.pop()},draw(f,p){drawDragon(f,col,p)}});shake(4)});break;
 case'rain':for(let i=0;i<8;i++){const a=R()*6.28,r=i?Math.sqrt(R())*2.8:0,x=px+Math.cos(a)*r,y=py+Math.sin(a)*r*.7,dl=.14*i;fskTele(x,y,1.1,.75+dl,e,.7*gm,col);fxAdd({layer:'a',T:.3,delay:.45+dl,x,y,draw(f,p){drawFallSword(f.x,f.y,p,col)}})}break;
 case'sky':fskTele(px,py,3.4,1.2,e,3*gm,col,()=>{shock(px,py,col,3.8,.55,0,8);shake(6)});fxAdd({layer:'a',T:1.2,x:px,y:py,draw(f,p){drawPalm(f.x,f.y,p,col)}});break;
 case'vortex':case'blackhole':{const big=T.ty==='blackhole',r=big?5:3,TT0=big?2.2:1.6;fskTele(px,py,r,TT0,e,(big?3:2.2)*gm,col,()=>{shock(px,py,col,r+.4,.5,0,8);shake(big?7:4)});
  fxAdd({layer:'g',T:TT0,x:px,y:py,upd(f,dt){const dd=hyp(PL.x-px,PL.y-py);if(dd>.3&&dd<r+1)moveEnt(PL,(px-PL.x)/dd*dt*(big?1.6:.9),(py-PL.y)/dd*dt*(big?1.6:.9))},draw(f,p){drawVortex(f.x,f.y,p,S.t,col)}});break}
 case'spike':fskLine(e,ex,ey,a0,7,.9,.65,2.4*gm,'#c8b48a',()=>{for(let i=1;i<=9;i++){const q=i/9*7;fxAdd({layer:'a',T:.7,delay:i*.03,x:ex+Math.cos(a0)*q,y:ey+Math.sin(a0)*q,draw(f,p){drawSpike(f.x,f.y,p,1,col)}})}shake(3)});break;
 case'meteor':fskTele(px,py,4,1.4,e,3.6*gm,'#ff7a3a',()=>{shock(px,py,'#ff9a4a',4.4,.6,0,9);sparks(px,py,'#ffb35c',24,1,5);shake(8)});fxAdd({layer:'a',T:1.4,x:px,y:py,draw(f,p){drawMeteor(f.x,f.y,p)}});break;
 case'starfall':for(let i=0;i<10;i++){const a=R()*6.28,r=i?Math.sqrt(R())*4.6:0,x=px+Math.cos(a)*r,y=py+Math.sin(a)*r*.7,dl=.12*i;fskTele(x,y,1.3,1+dl,e,1*gm,col,()=>sparks(x,y,col,10,1,4));fxAdd({layer:'a',T:1,delay:dl,x,y,draw(f,p){drawMeteor(f.x,f.y,p)}})}break;
 case'heavensword':fskLine(e,ex,ey,a0,11,1.4,1,4*gm,col,()=>{for(let i=0;i<5;i++){const q=1+i*2.4;pillar(ex+Math.cos(a0)*q,ey+Math.sin(a0)*q,col,.5,.5,i*.04)}fxAdd({layer:'a',T:.45,x:ex,y:ey,draw(f,p){const z=TZ();drawSwordShape(sx(ex+Math.cos(a0)*5.5),sy(ey+Math.sin(a0)*5.5)-(1-p)*z*4,Math.atan2(Math.sin(a0)*TS,Math.cos(a0)*TS),z*5.5,col)}});shake(7)});break;
 case'timestop':fskTele(px,py,4,1.6,e,3.5*gm,'#ffe08a',()=>{shock(px,py,'#ffe08a',4.4,.6,0,9);shake(6)});fskRune(px,py,4,1.6,'#ffe08a','時');break;
 case'chaos':for(let i=0;i<4;i++)fskTele(px,py,3.5,.8+i*.7,e,1.3*gm,i%2?'#7df9ff':'#ff5fd0',()=>shock(px,py,i%2?'#7df9ff':'#ff5fd0',3.8,.45,0,7));fskRune(px,py,3.5,3.6,'#7df9ff','混');break;
 case'dharma':for(let i=0;i<6;i++){const a=R()*6.28,r=i?Math.sqrt(R())*2:0,x=px+Math.cos(a)*r,y=py+Math.sin(a)*r*.6;fskTele(x,y,1.8,1+i*.55,e,1*gm,'#ffd27a',()=>shock(x,y,'#ffd27a',2,.4,0,6));fxAdd({layer:'a',T:1,delay:i*.55,x,y,draw(f,p){drawPalm(f.x,f.y,p,'#ffd27a')}})}break;
 case'orbit':case'phoenix':case'clone':{const ph=T.ty==='phoenix',rad=ph?3:T.ty==='clone'?2.2:1.8,c2=ph?'#ff7a3a':col;fskAura(e,ph?4.5:4,rad,(ph?.55:.45)*gm,c2,(f,p)=>{const z=TZ(),X=sx(f.x),Y=sy(f.y)-z*.3;const n=ph?2:T.ty==='clone'?3:4;
   for(let i=0;i<n;i++){const a=S.t*(ph?3:5)+i*6.28/n;if(ph)glowDot(X+Math.cos(a)*rad*z,Y+Math.sin(a)*rad*z*.5,z*.9,c2,.8);else drawSwordShape(X+Math.cos(a)*rad*z,Y+Math.sin(a)*rad*z*.5,a+1.57,z*1.2,c2)}});break}
 default:fskTele(px,py,2.5,.9,e,2*gm,col)}}
{const _fs=foeSkill;foeSkill=function(e,d,dx,dy){const L=ftkOf(e);if(L.length&&(e.T.hum||R()<.7)){
  const ok=L.filter(t=>{const ty=TT[t.t].ty;return t.cd<=0&&!(ty==='heal'&&e.hp>e.mhp*.6)&&!((ty==='guard'||ty==='bell')&&e.fgu>0)&&!((ty==='nova'||ty==='frost'||ty==='orbit'||ty==='clone')&&d>3.5)});
  if(ok.length){const t=pick(ok);t.cd=TT[t.t].cd*1.4;fCast(e,t,d,dx,dy);return}}
 _fs(e,d,dx,dy)}}
{const _fa=foeAI;foeAI=function(e,dt){_fa(e,dt);if(e.ftk)for(const t of e.ftk)t.cd-=dt;if(e.fgu>0){e.fgu-=dt;if(e.fgu<=0)e.dr=e.dr0||0}}}
setTimeout(()=>Object.assign(window.__G||{},{ftkOf,fCast}),0);
// v77: in the human world only sect masters / city lords may stand above มหายาน; every other foe is capped at the world's top level
{const _mf=mkFoe;mkFoe=function(L,w,x,y,o){if(w==='m'&&!(o&&o.lord)&&L>WD.m.L1)L=WD.m.L1;return _mf(L,w,x,y,o)}}
// city lords of the human world are capped too (sect masters keep their rank); fixes older saves on load
{const _b=boot;boot=function(st){const r=_b(st);try{const D=S.W&&S.W.m;if(D&&D.cities)for(const c of D.cities)if(c.lord&&Lof(c.lord.r,c.lord.s)>WD.m.L1){c.lord.r=6;c.lord.s=9}}catch(x){console.error(x)}return r}}
// v78: descent gates. แดนเซียน has a gate down to ภพมนุษย์ and แดนเทพ one down to แดนเซียน; going up still needs the ascension platform
const DGATE={i:'m',g:'i'};
function drawDGate(o,t){const X=sx(o.x),Y=sy(o.y),z=TZ(),w=1.3*z,h=2.6*z,dn=DGATE[o.w],c=dn==='m'?'#9fd8b0':'#9fb4ff';ctx.save();
 ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(X,Y,w*1.4,w*.4,0,0,6.28);ctx.fill();
 ctx.globalCompositeOperation='lighter';for(let i=0;i<3;i++){ctx.globalAlpha=.35+.15*Math.sin(t*2+i);ctx.strokeStyle=i===1?'#ffffff':c;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(X,Y-h*.45,w*(.85-i*.22),h*(.42-i*.1),0,0,6.28);ctx.stroke()}
 glowDot(X,Y-h*.45,w*1.3,c,.35+.1*Math.sin(t*3));ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;
 ctx.fillStyle='#6a6478';for(const s of[-1,1])ctx.fillRect(X+s*w*.95-z*.18,Y-h,z*.36,h);ctx.fillStyle='#8a82a0';ctx.fillRect(X-w*1.25,Y-h-z*.25,w*2.5,z*.32);ctx.fillStyle='#4a4458';ctx.fillRect(X-w*1.05,Y-h+z*.1,w*2.1,z*.16);
 ctx.restore();label(`ประตูลงสู่${WD[dn].n}`,o.x,o.y-3,c,12,1)}
function useDGate(o){const dn=DGATE[o.w],D=S.W[dn];modal(headH('門',`ประตูลงสู่${WD[dn].n}`,'ทางลงสู่ภพเบื้องล่าง','#8a82a0')+`<p>ลงไปยัง${WD[dn].n}ได้ทุกเมื่อ ส่วนการกลับขึ้นมาต้องใช้แท่นเหินฟ้าของ${WD[dn].n}</p><div class="acts"><button class="act" data-a="dgate:${dn}"><span class="g">${WD[dn].g}</span><span><b>ลงสู่${WD[dn].n}</b><small>ไปโผล่ข้างแท่นเหินฟ้า</small></span></button></div>`)}
{const _r=refreshWorldObjsOf;refreshWorldObjsOf=function(sc){const r=_r(sc);try{const w=sc.w;if(DGATE[w]&&S.W[w]&&S.W[w].plat){const D=S.W[w];if(!D.dgate){const p=nearWalk(sc,D.plat.x+7,D.plat.y+1);D.dgate={x:p.x,y:p.y}}sc.objs.push({k:'dgate',w,x:D.dgate.x,y:D.dgate.y,r:1.8,lab:`ประตูลงสู่${WD[DGATE[w]].n}`,use:useDGate,draw:drawDGate})}}catch(x){console.error(x)}return r}}
{const _a=actX;actX=function(k,v,x){if(k==='dgate'){closeModal();const D=S.W[v];goWorld(v,{x:D.plat.x,y:D.plat.y+2.5},`ลงสู่${WD[v].n}`);return true}return _a(k,v,x)}}
