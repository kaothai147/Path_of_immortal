// ═════════════ cinematic fx: breakthrough, meditation, new techniques
let SHAKE=0;const shake=a=>{SHAKE=Math.max(SHAKE,a)};
function fxAdd(o){o.t=-(o.delay||0);o.T=o.T||1;SC.fx.push(o);return o}
function aoe(x,y,r,m,el){for(const e of SC.foes)if(!e.dead&&hyp(e.x-x,e.y-y)<r)hurtFoe(e,m,el)}
function sparks(x,y,c,n,up,spd){for(let i=0;i<n;i++){const a=up?-Math.PI/2+(R()-.5)*1.6:R()*6.28,v=(spd||3)*(.4+R());SC.fx.push({k:'pt',x:x+(R()-.5)*.6,y:y+(R()-.5)*.3,vx:Math.cos(a)*v,vy:Math.sin(a)*v,c:R()<.3?'#ffffff':c,t:0,T:.6+R()*.7})}}
function glowDot(X,Y,r,c,a){ctx.globalAlpha=a;const g=ctx.createRadialGradient(X,Y,0,X,Y,r);g.addColorStop(0,'#ffffff');g.addColorStop(.25,c);g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(X-r,Y-r,r*2,r*2);ctx.globalAlpha=1}
const TZ=()=>TS*cam.z;
function pillar(x,y,c,T,wid,delay){fxAdd({layer:'a',T,delay,x,y,draw(f,p){const X=sx(f.x),Y=sy(f.y),w=wid*TZ()*Math.sin(Math.min(1,p*3)*Math.PI/2)*(p>.7?(1-p)/.3:1);if(w<=0)return;ctx.globalCompositeOperation='lighter';
 const g=ctx.createLinearGradient(X-w,0,X+w,0);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.3,c);g.addColorStop(.5,'#ffffff');g.addColorStop(.7,c);g.addColorStop(1,'rgba(0,0,0,0)');ctx.globalAlpha=.85;ctx.fillStyle=g;ctx.fillRect(X-w,0,w*2,Y);
 ctx.globalAlpha=.7;const r=w*2.2;const g2=ctx.createRadialGradient(X,Y,0,X,Y,r);g2.addColorStop(0,'#ffffff');g2.addColorStop(.3,c);g2.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g2;ctx.beginPath();ctx.ellipse(X,Y,r,r*.45,0,0,6.28);ctx.fill();
 ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'}})}
function shock(x,y,c,r,T,delay,w){fxAdd({layer:'a',T,delay,x,y,draw(f,p){const e=1-Math.pow(1-p,3),R0=r*e*TZ();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=(1-p)*.9;ctx.strokeStyle=c;ctx.lineWidth=(w||6)*(1-p)+1;ctx.beginPath();ctx.ellipse(sx(f.x),sy(f.y),R0,R0*.5,0,0,6.28);ctx.stroke();ctx.lineWidth=2;ctx.strokeStyle='#ffffff';ctx.beginPath();ctx.ellipse(sx(f.x),sy(f.y),R0*.97,R0*.485,0,0,6.28);ctx.stroke();ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'}})}
function banner(title,sub,c,T,small,bad){fxAdd({layer:'s',T,draw(f,p){const a=p<.12?p/.12:p>.75?(1-p)/.25:1,s=1+.35*Math.pow(1-Math.min(1,p/.15),2),Y=ch*(small?.24:.3),size=(small?36:Math.min(64,cw/9))*s;
 ctx.save();ctx.globalAlpha=a*.55;const bg=ctx.createLinearGradient(0,0,cw,0);bg.addColorStop(0,'rgba(0,0,0,0)');bg.addColorStop(.5,bad?'rgba(60,8,4,.9)':'rgba(8,14,20,.85)');bg.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=bg;ctx.fillRect(0,Y-size*1.05,cw,size*(small?1.7:1.9));
 ctx.globalAlpha=a;ctx.textAlign='center';ctx.textBaseline='alphabetic';ctx.font=`700 ${size}px Charmonman, Anuphan, serif`;ctx.shadowColor=c;ctx.shadowBlur=24;const g=ctx.createLinearGradient(0,Y-size,0,Y);g.addColorStop(0,'#ffffff');g.addColorStop(1,c);ctx.fillStyle=g;ctx.fillText(title,cw/2,Y);ctx.shadowBlur=0;
 if(sub){ctx.font=`500 ${small?13:16}px Anuphan, sans-serif`;ctx.fillStyle=bad?'#ffb3a6':'#e7eee4';ctx.fillText(sub,cw/2,Y+(small?22:30))}
 ctx.globalAlpha=a*.8;ctx.strokeStyle=c;ctx.lineWidth=1.5;const L=Math.min(cw*.32,260)*Math.min(1,p*4);ctx.beginPath();ctx.moveTo(cw/2-L,Y+8);ctx.lineTo(cw/2+L,Y+8);ctx.stroke();ctx.restore()}})}
function stageFx(big){const c=rCol(S.p.r);if(!SC)return;
 if(big){pillar(PL.x,PL.y,c,2.6,1.3);for(let i=0;i<3;i++)shock(PL.x,PL.y,i?c:'#ffffff',4+i*2.5,1.1,.15+i*.25,9);sparks(PL.x,PL.y,c,70,1,6);shake(12);
  banner(REALM[S.p.r].n,`ทะลวงขอบเขตสำเร็จ · พลังเพิ่มขึ้น ×30`,c,3.4);fxAdd({layer:'s',T:.9,draw(f,p){ctx.globalAlpha=(1-p)*.5;ctx.fillStyle=c;ctx.fillRect(0,0,cw,ch);ctx.globalAlpha=1}});
  for(const e of SC.foes){const d=hyp(e.x-PL.x,e.y-PL.y);if(!e.dead&&d<5){hurtFoe(e,3);moveEnt(e,(e.x-PL.x)/(d||1)*1.5,(e.y-PL.y)/(d||1)*1.5)}}}
 else{pillar(PL.x,PL.y,c,1.3,.55);shock(PL.x,PL.y,c,3,.8,.05,5);sparks(PL.x,PL.y,c,26,1,4);shake(3);banner(`ขั้น${THNUM[S.p.s]}`,REALM[S.p.r].n,c,1.8,1)}}
function failFx(){shock(PL.x,PL.y,'#ff4a3a',3.5,.9,0,8);sparks(PL.x,PL.y,'#8a1a10',40,0,5);shake(9);banner('ทะลวงล้มเหลว','ปราณแตกซ่าน ร่างกายบาดเจ็บ','#ff5a4a',2.4,1,1)}
// meditation: qi motes spiral into the body, a slowly turning bagua array under the seat
const MOTES=[];
function medStep(dt){const on=PL.med||PL.lock>0,c=rCol(S.p.r);if(on){const rate=(PL.lock>0?60:SC.kind==='world'&&SC.t[(PL.y|0)*SC.W+(PL.x|0)]===8?22:11)*dt;for(let i=0;i<rate+(R()<rate%1?1:0)-rate%1;i++)MOTES.push({a:R()*6.28,r0:2.2+R()*1.6,l:0,T:1+R()*.6,c:R()<.25?'#ffffff':R()<.5?c:'#9fffe0'})}
 for(const m of MOTES)m.l+=dt*(on?1:1.8);for(let i=MOTES.length-1;i>=0;i--)if(MOTES[i].l>=MOTES[i].T)MOTES.splice(i,1);if(MOTES.length>220)MOTES.splice(0,MOTES.length-220)}
const BAGUA='☰☱☲☳☴☵☶☷';
function drawMedGround(t){if(!(PL.med||PL.lock>0))return;const c=rCol(S.p.r),X=sx(PL.x),Y=sy(PL.y),R0=1.9*TZ();ctx.save();ctx.globalCompositeOperation='lighter';
 const g=ctx.createRadialGradient(X,Y,0,X,Y,R0*1.2);g.addColorStop(0,c);g.addColorStop(1,'rgba(0,0,0,0)');ctx.globalAlpha=.22+.08*Math.sin(t*2);ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(X,Y,R0*1.2,R0*.6,0,0,6.28);ctx.fill();
 ctx.globalAlpha=.75;ctx.strokeStyle=c;ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(X,Y,R0,R0*.5,0,0,6.28);ctx.stroke();ctx.setLineDash([6,5]);ctx.lineDashOffset=-t*20;ctx.beginPath();ctx.ellipse(X,Y,R0*.72,R0*.36,0,0,6.28);ctx.stroke();ctx.setLineDash([]);
 ctx.font=`${Math.round(TZ()*.42)}px serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=c;for(let i=0;i<8;i++){const a=i*Math.PI/4+t*.35;ctx.fillText(BAGUA[i],X+Math.cos(a)*R0*.86,Y+Math.sin(a)*R0*.43)}ctx.restore()}
function drawMotes(){if(!MOTES.length)return;ctx.save();ctx.globalCompositeOperation='lighter';const z=TZ();
 for(const m of MOTES){const p=m.l/m.T,e=p*p,r=m.r0*(1-e),a=m.a+p*3.2,x=PL.x+Math.cos(a)*r,y=PL.y-.9+Math.sin(a)*r*.55-(1-p)*.3,X=sx(x),Y=sy(y);
  const a2=a-.35,r2=m.r0*(1-Math.max(0,p-.08)**2);ctx.globalAlpha=Math.min(1,p*4)*(1-p*.4);ctx.strokeStyle=m.c;ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(sx(PL.x+Math.cos(a2)*r2),sy(PL.y-.9+Math.sin(a2)*r2*.55-(1-p)*.3));ctx.lineTo(X,Y);ctx.stroke();
  glowDot(X,Y,z*.16,m.c,Math.min(1,p*4))}
 ctx.restore()}
// new techniques
function castNew(ty,t,m,el,col,tg,dx,dy){const x=tg?tg.x:PL.x+dx*3.5,y=tg?tg.y:PL.y+dy*3.5;
 if(ty==='lotus'){fxAdd({layer:'g',T:.85,x,y,draw(f,p){drawLotus(f.x,f.y,p,col)},end(f){aoe(f.x,f.y,3,m,el);shock(f.x,f.y,col,3.4,.5,0,7);for(let i=0;i<22;i++){const a=R()*6.28,v=2+R()*4;SC.fx.push({k:'petal',x:f.x,y:f.y-.3,vx:Math.cos(a)*v,vy:Math.sin(a)*v*.6-2,a:R()*6,c:R()<.5?'#ff9ec0':col,t:0,T:.9+R()*.5})}shake(4)}})}
 else if(ty==='dragon'){fxAdd({layer:'a',T:1.25,x:PL.x,y:PL.y-.6,vx:dx*12,vy:dy*12,tr:[],hit:new Set(),upd(f,dt){f.x+=f.vx*dt;f.y+=f.vy*dt;f.tr.unshift([f.x,f.y]);if(f.tr.length>16)f.tr.pop();for(const e of SC.foes)if(!e.dead&&!f.hit.has(e)&&hyp(e.x-f.x,e.y+.6-f.y)<1.4){f.hit.add(e);hurtFoe(e,m,el);sparks(e.x,e.y,col,8,0,3)}},draw(f,p){drawDragon(f,col,p)}});shake(3)}
 else if(ty==='rain'){fxAdd({layer:'g',T:2.6,x,y,acc:0,upd(f,dt){f.acc+=dt;while(f.acc>.07){f.acc-=.07;const a=R()*6.28,r=Math.sqrt(R())*2.8,X=f.x+Math.cos(a)*r,Y=f.y+Math.sin(a)*r*.7;
   fxAdd({layer:'a',T:.26,x:X,y:Y,draw(g,q){drawFallSword(g.x,g.y,q,col)},end(g){aoe(g.x,g.y,.95,m,el);sparks(g.x,g.y,col,4,1,2)}})}},
  draw(f,p){const X=sx(f.x),Y=sy(f.y),r=2.9*TZ();ctx.globalAlpha=.45*(p>.85?(1-p)/.15:1);ctx.strokeStyle=col;ctx.lineWidth=2;ctx.setLineDash([8,6]);ctx.beginPath();ctx.ellipse(X,Y,r,r*.5,0,0,6.28);ctx.stroke();ctx.setLineDash([]);ctx.globalAlpha=1}})}
 else if(ty==='sky'){fxAdd({layer:'a',T:1.05,x,y,draw(f,p){drawPalm(f.x,f.y,p,col)},end(f){aoe(f.x,f.y,3.4,m,el);shake(11);shock(f.x,f.y,'#ffe8a3',4.2,.6,0,10);shock(f.x,f.y,col,5.5,.8,.1,6);sparks(f.x,f.y,'#c8b48a',36,1,5)}})}
 else if(ty==='vortex'){fxAdd({layer:'g',T:3,x,y,tick:0,upd(f,dt){f.tick-=dt;for(const e of SC.foes){if(e.dead||e.boss||e.lord)continue;const d=hyp(f.x-e.x,f.y-e.y);if(d<4.5&&d>.3)moveEnt(e,(f.x-e.x)/d*2.6*dt,(f.y-e.y)/d*2.6*dt,.3)}if(f.tick<=0){f.tick=.3;aoe(f.x,f.y,2.4,m,el)}},draw(f,p,t){drawVortex(f.x,f.y,p,t,col)}})}
 else castNew2(ty,t,m,el,col,tg,dx,dy)}
function drawLotus(x,y,p,c){const X=sx(x),Y=sy(y),z=TZ(),o=Math.min(1,p*1.6);ctx.save();ctx.globalCompositeOperation='lighter';glowDot(X,Y-z*.2,z*1.6*o,c,.6);
 for(const[n,rad,len,col2,off]of[[10,1.15,.75,'#ff9ec0',0],[8,.75,.55,'#ffd0e4',.3],[6,.35,.4,'#ffffff',.6]])for(let i=0;i<n;i++){const a=i/n*6.28+off+p*.8,rr=rad*o*z;ctx.globalAlpha=.75;ctx.fillStyle=i%2?col2:c;
  ctx.beginPath();ctx.ellipse(X+Math.cos(a)*rr,Y+Math.sin(a)*rr*.5-z*.15*o,len*z*o,len*z*.32*o,a,0,6.28);ctx.fill()}ctx.restore()}
function drawDragon(f,c,p){const tr=f.tr;if(tr.length<2)return;const z=TZ();ctx.save();ctx.globalCompositeOperation='lighter';const al=p>.8?(1-p)/.2:1;
 for(let i=tr.length-1;i>=0;i--){const q=i/tr.length,[x,y]=tr[i],nx=f.vy,ny=-f.vx,nl=hyp(nx,ny)||1,w=Math.sin(i*.9-p*20)*.35,X=sx(x+nx/nl*w),Y=sy(y+ny/nl*w),r=z*(.5-.32*q);
  ctx.globalAlpha=al*(1-q*.5);ctx.fillStyle=i%2?c:'#ffd84a';ctx.beginPath();ctx.arc(X,Y,r,0,6.28);ctx.fill();if(i%3===0){ctx.fillStyle='#ffffff';ctx.globalAlpha=al*.6;ctx.beginPath();ctx.arc(X,Y-r*.4,r*.35,0,6.28);ctx.fill()}}
 const[hx,hy]=tr[0],X=sx(hx),Y=sy(hy),a=Math.atan2(f.vy,f.vx);glowDot(X,Y,z*1.3,c,al*.8);ctx.globalAlpha=al;ctx.strokeStyle='#fff3c0';ctx.lineWidth=2.5;
 for(const s of[-1,1]){ctx.beginPath();ctx.moveTo(X,Y);ctx.lineTo(X-Math.cos(a+s*.5)*z*.9,Y-Math.sin(a+s*.5)*z*.9-z*.3);ctx.stroke();ctx.beginPath();ctx.moveTo(X+Math.cos(a)*z*.3,Y+Math.sin(a)*z*.3);ctx.quadraticCurveTo(X+Math.cos(a+s*1.2)*z*.9,Y+Math.sin(a+s*1.2)*z*.9,X-Math.cos(a)*z*.4+Math.cos(a+s*1.6)*z,Y-Math.sin(a)*z*.4+Math.sin(a+s*1.6)*z);ctx.stroke()}
 ctx.fillStyle='#ffffff';ctx.beginPath();ctx.arc(X+Math.cos(a+.6)*z*.25,Y+Math.sin(a+.6)*z*.25,z*.1,0,6.28);ctx.fill();ctx.restore()}
function drawFallSword(x,y,p,c){const z=TZ(),X=sx(x),Yg=sy(y),h=(1-p*p)*3.2*z,Y=Yg-h;ctx.save();ctx.globalCompositeOperation='lighter';ctx.strokeStyle=c;ctx.lineWidth=6;ctx.globalAlpha=.4;ctx.beginPath();ctx.moveTo(X,Y-z*1.1);ctx.lineTo(X,Y);ctx.stroke();
 ctx.strokeStyle='#ffffff';ctx.lineWidth=2;ctx.globalAlpha=.95;ctx.beginPath();ctx.moveTo(X,Y-z*1.1);ctx.lineTo(X,Y);ctx.stroke();ctx.strokeStyle='#ffd84a';ctx.beginPath();ctx.moveTo(X-z*.22,Y-z*.95);ctx.lineTo(X+z*.22,Y-z*.95);ctx.stroke();
 ctx.globalAlpha=.5*p;ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(X,Yg,z*.35*p,z*.15*p,0,0,6.28);ctx.fill();ctx.restore()}
function drawPalm(x,y,p,c){const z=TZ(),X=sx(x),Yg=sy(y),e=p*p,s=z*(1.6+.4*(1-e)),Y=Yg-(1-e)*ch*.55-s*.6;ctx.save();
 ctx.globalAlpha=.45*p;ctx.fillStyle='#000';ctx.beginPath();ctx.ellipse(X,Yg,z*3.4*p,z*1.7*p,0,0,6.28);ctx.fill();
 ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.55+.35*p;const g=ctx.createLinearGradient(0,Y-s*2,0,Y+s);g.addColorStop(0,'#fff6d0');g.addColorStop(1,c);ctx.fillStyle=g;ctx.shadowColor='#ffd84a';ctx.shadowBlur=30;
 const rr=(x0,y0,w,h,r)=>{ctx.beginPath();if(ctx.roundRect)ctx.roundRect(x0,y0,w,h,r);else ctx.rect(x0,y0,w,h);ctx.fill()};
 rr(X-s*.9,Y-s*.4,s*1.8,s*1.3,s*.35);const fx=[[-.78,-.9,.3,.9],[-.38,-1.35,.32,1.25],[.04,-1.45,.32,1.35],[.46,-1.25,.3,1.15]];for(const[a,b,w,h]of fx)rr(X+a*s,Y+b*s,w*s,h*s,w*s*.5);
 ctx.save();ctx.translate(X-s*.9,Y+s*.1);ctx.rotate(-.7);rr(-s*.15,-s*.75,s*.3,s*.8,s*.15);ctx.restore();ctx.shadowBlur=0;
 ctx.globalCompositeOperation='source-over';ctx.globalAlpha=.6;ctx.fillStyle='#5a3a10';ctx.font=`${Math.round(s*.7)}px "Ma Shan Zheng", serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('佛',X,Y+s*.25);ctx.restore()}
function drawVortex(x,y,p,t,c){const z=TZ(),X=sx(x),Y=sy(y),al=p<.1?p/.1:p>.85?(1-p)/.15:1;ctx.save();ctx.globalCompositeOperation='lighter';glowDot(X,Y,z*2.4,'#7a4ad0',al*.6);
 ctx.lineWidth=3;for(let k=0;k<4;k++){ctx.strokeStyle=k%2?c:'#c39bff';ctx.globalAlpha=al*.8;ctx.beginPath();for(let i=0;i<=40;i++){const q=i/40,a=k*Math.PI/2+q*7-t*5,r=(1-q)*3*z;const px=X+Math.cos(a)*r,py=Y+Math.sin(a)*r*.5;i?ctx.lineTo(px,py):ctx.moveTo(px,py)}ctx.stroke()}
 ctx.globalCompositeOperation='source-over';ctx.globalAlpha=al;ctx.fillStyle='#0a0614';ctx.beginPath();ctx.ellipse(X,Y,z*.45,z*.25,0,0,6.28);ctx.fill();ctx.restore()}
function drawSwordShape(X,Y,ang,len,c){ctx.save();ctx.translate(X,Y);ctx.rotate(ang);ctx.globalCompositeOperation='lighter';ctx.strokeStyle=c;ctx.lineWidth=7;ctx.globalAlpha=.35;ctx.beginPath();ctx.moveTo(-len,0);ctx.lineTo(len*.6,0);ctx.stroke();
 ctx.globalAlpha=1;ctx.strokeStyle='#ffffff';ctx.lineWidth=2.2;ctx.beginPath();ctx.moveTo(-len*.4,0);ctx.lineTo(len*.6,0);ctx.stroke();ctx.strokeStyle='#ffd84a';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-len*.4,-len*.18);ctx.lineTo(-len*.4,len*.18);ctx.stroke();ctx.beginPath();ctx.moveTo(-len*.4,0);ctx.lineTo(-len*.65,0);ctx.stroke();ctx.restore()}
