
// ═════════════ weapons v62: the weapon is drawn in the hand, and each kind swings its own way; element shapes the effect; grade grows reach and spectacle; (semi-)sacred potential adds reach and a phantom-weapon strike
const WTK=['sword','spear','fan','bell','mirror','whip'],WTN=['กระบี่','ทวน','พัด','ระฆัง','กระจก','แส้'],
 WTR=[1.9,2.7,2.3,2.0,5.0,3.1],WTM=[1,1.05,.9,.85,.8,.95],WTD=['ฟันโค้งหน้า','แทงไกลเป็นแนวตรง','พัดลมกว้างด้านหน้า','คลื่นเสียงรอบตัว','ยิงแสงสะท้อนไกล','หวดโค้งไกล'];
function eqWpn(){return S&&S.p.eq.wpn?S.inv.find(i=>i.id===S.p.eq.wpn):null}
function wtOf(it){if(!it)return -1;if(it.wt!==undefined)return it.wt;const i=WTN.findIndex(b=>it.n.startsWith(b));return i<0?0:i}
function holyOf(it){return it&&it.pot===5?2:it&&it.pot===4?1:0}
function wRange(it){const w=wtOf(it);if(w<0)return 1.6;return WTR[w]*(1+.05*((it.g||1)-1))*(1+.25*holyOf(it))}
const ELP={'ทอง':['#fff3b0','#f2d16b','#b8902a'],'ไม้':['#c8f0a0','#7fc06a','#2f6a2a'],'น้ำ':['#d8f0ff','#5aa8e8','#1d4f9a'],'ไฟ':['#fff0a0','#ff7a5a','#a8200a'],'ดิน':['#f0d8a8','#c79a5a','#6a4420'],'สายฟ้า':['#ffffff','#c39bff','#5a2a9a'],'น้ำแข็ง':['#ffffff','#9fe0ff','#3a8ac0'],'ลม':['#f0fff8','#8fe0c0','#2a8a6a']};
const elPal=el=>ELP[el]||['#ffffff','#e8f8ff','#8aa0b0'];
// ── element particles, shaped by element
function elemFx(x,y,el,n,big){const P=elPal(el);for(let i=0;i<n;i++){const a=R()*6.283,v=(1.5+R()*3)*(big||1),T=.45+R()*.5,s=(.08+R()*.1)*(big||1);
 fxAdd({layer:'a',T,x:x+(R()-.5)*.4,y:y-.3+(R()-.5)*.3,vx:Math.cos(a)*v,vy:Math.sin(a)*v*.6-(el==='ไฟ'?1.5:0),rot:R()*6,s,el,c:P[i%3],upd(f,dt){f.x+=f.vx*dt;f.y+=f.vy*dt;f.vx*=.9;f.vy=f.vy*.9+(el==='ไฟ'||el==='ลม'?-2:el==='น้ำ'||el==='ดิน'||el==='น้ำแข็ง'?3:0)*dt;f.rot+=dt*6},
  draw(f,p){const z=TZ(),X=sx(f.x),Y=sy(f.y),r=f.s*z*(1-p*.5);ctx.save();ctx.globalAlpha=1-p;ctx.translate(X,Y);ctx.rotate(f.rot);
   if(f.el==='ไม้'){ctx.fillStyle=f.c;ctx.beginPath();ctx.ellipse(0,0,r*1.4,r*.6,0,0,6.283);ctx.fill()}
   else if(f.el==='ทอง'){ctx.globalCompositeOperation='lighter';ctx.fillStyle=f.c;ctx.beginPath();for(let k=0;k<8;k++){const q=k*.785,l=k%2?r*.35:r*1.6;ctx.lineTo(Math.cos(q)*l,Math.sin(q)*l)}ctx.fill()}
   else if(f.el==='ดิน'){ctx.fillStyle=f.c;ctx.fillRect(-r*.7,-r*.7,r*1.4,r*1.4)}
   else if(f.el==='น้ำแข็ง'){ctx.fillStyle=f.c;ctx.beginPath();ctx.moveTo(0,-r*1.6);ctx.lineTo(r*.6,0);ctx.lineTo(0,r*1.6);ctx.lineTo(-r*.6,0);ctx.fill()}
   else if(f.el==='สายฟ้า'){ctx.globalCompositeOperation='lighter';ctx.strokeStyle=f.c;ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(-r*1.5,-r);ctx.lineTo(0,0);ctx.lineTo(-r*.3,r*.4);ctx.lineTo(r*1.5,r);ctx.stroke()}
   else if(f.el==='ลม'){ctx.strokeStyle=f.c;ctx.lineWidth=1.4;ctx.beginPath();ctx.arc(0,0,r*1.4,0,4);ctx.stroke()}
   else if(f.el==='น้ำ'){ctx.fillStyle=f.c;ctx.beginPath();ctx.arc(0,0,r*.8,0,6.283);ctx.fill()}
   else{ctx.globalCompositeOperation='lighter';glowDot(0,0,r*2.2,f.c,.9)}
   ctx.restore()}})}}
// ── the swing itself
function wSwingFx(it,face,R0){const w=wtOf(it),g=it?it.g||1:1,el=it?it.el:null,P=elPal(el),hl=holyOf(it),T=.26+.025*g+(w===4?.06:0);
 fxAdd({layer:'a',T:w<0?.22:T,x:PL.x,y:PL.y,a:Math.atan2(face[1],face[0]),w,g,el,hl,R0,P,side:(PL.hitN||0)%2,draw(f,p){drawWSwing(f,p)}});
 if(g>=7)shock(PL.x+face[0]*R0*.5,PL.y+face[1]*R0*.5,P[1],R0*.7,.35,0,4);if(g>=9){shake(2);if(R()<.35)pillar(PL.x+face[0]*R0*.7,PL.y+face[1]*R0*.7,P[1],.4,.5)}}
function drawWSwing(f,p){const z=TZ(),X=sx(f.x),Y=sy(f.y)-z*.55,a=f.a,R0=f.R0*z,g=f.g,P=f.P,lw=z*(.12+.025*g),al=(1-p)*(p<.15?p/.15:1);
 ctx.save();ctx.translate(X,Y);ctx.globalAlpha=al;ctx.lineCap='round';ctx.globalCompositeOperation='lighter';
 const glow=(col,w2,draw)=>{ctx.strokeStyle=col;ctx.lineWidth=w2;ctx.beginPath();draw();ctx.stroke()};
 const layers=(draw)=>{if(g>=4)glow(P[2],lw*4.5,draw);glow(P[1],lw*2.2,draw);glow(P[0],lw*.8,draw)};
 if(f.w<0){ // bare fist: a jab shoots forward, speed lines trail it and knuckles burst at the end
  const q=Math.min(1,p*2.6),L=R0*(.25+.75*q),off=(f.side?1:-1)*z*.18,ca=Math.cos(a),sa=Math.sin(a)*.85,ex=ca*L-Math.sin(a)*off,ey=sa*L+Math.cos(a)*off*.85;
  ctx.strokeStyle='rgba(255,250,235,.7)';ctx.lineWidth=Math.max(1,z*.05);for(let k=-2;k<=2;k++){const o=k*z*.09;ctx.beginPath();ctx.moveTo(ex-ca*z*(.6+Math.abs(k)*.1)-Math.sin(a)*o,ey-sa*z*(.6+Math.abs(k)*.1)+Math.cos(a)*o);ctx.lineTo(ex-ca*z*.15-Math.sin(a)*o,ey-sa*z*.15+Math.cos(a)*o);ctx.stroke()}
  ctx.save();ctx.translate(ex,ey);ctx.rotate(a);ctx.globalCompositeOperation='source-over';const fs=z*.32;ctx.fillStyle='#f0cfa8';ctx.strokeStyle='#5a3a22';ctx.lineWidth=Math.max(1,z*.04);
  ctx.beginPath();ctx.roundRect?ctx.roundRect(-fs,-fs*.8,fs*1.7,fs*1.6,fs*.45):ctx.rect(-fs,-fs*.8,fs*1.7,fs*1.6);ctx.fill();ctx.stroke();for(let k=-1;k<=1;k++){ctx.beginPath();ctx.moveTo(fs*.7,k*fs*.45);ctx.lineTo(fs*.3,k*fs*.45);ctx.stroke()}ctx.fillStyle='#e8e0d0';ctx.fillRect(-fs*1.9,-fs*.55,fs*.9,fs*1.1);ctx.restore();
  if(p>.3){const b=(p-.3)/.7;ctx.globalAlpha=al*(1-b);ctx.strokeStyle='#fff6d8';ctx.lineWidth=Math.max(1.5,z*.08);for(let k=0;k<6;k++){const an=a+(k-2.5)*.45,r1=z*(.2+b*.3),r2=z*(.45+b*.55);ctx.beginPath();ctx.moveTo(ex+Math.cos(an)*r1,ey+Math.sin(an)*r1*.85);ctx.lineTo(ex+Math.cos(an)*r2,ey+Math.sin(an)*r2*.85);ctx.stroke()}
   ctx.beginPath();ctx.ellipse(ex,ey,z*(.25+b*.5),z*(.25+b*.5)*.7,0,0,6.283);ctx.stroke()}}
 else if(f.w===0){ // crescent arc sweep, afterimages at higher grades
  const sp=1.6,ea=a-sp/2+sp*Math.min(1,p*1.6),n=g>=7?3:g>=4?2:1;for(let k=0;k<n;k++){const rr=R0*(1-k*.18),e2=ea-k*.25;layers(()=>ctx.arc(0,0,rr,a-sp/2,e2))}
  if(g>=6){ctx.fillStyle=P[1];ctx.globalAlpha=al*.25;ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,R0,a-sp/2,ea);ctx.fill()}}
 else if(f.w===1){ // thrust: streak + tip flare (+ spiral)
  const L=R0*Math.min(1,p*2.5),ex=Math.cos(a)*L,ey=Math.sin(a)*L*.85;layers(()=>{ctx.moveTo(Math.cos(a)*z*.4,Math.sin(a)*z*.3);ctx.lineTo(ex,ey)});glowDot(ex,ey,lw*(4+g*.6),P[1],.9);
  if(g>=5){ctx.strokeStyle=P[0];ctx.lineWidth=1.2;ctx.beginPath();for(let k=0;k<=30;k++){const q=k/30*Math.min(1,p*2.5),j=Math.sin(q*18-p*20)*lw*2;ctx.lineTo(Math.cos(a)*R0*q-Math.sin(a)*j,(Math.sin(a)*R0*q+Math.cos(a)*j)*.85)}ctx.stroke()}}
 else if(f.w===2){ // fan: wind blades fanning out
  const n=3+Math.floor(g/2);for(let k=0;k<n;k++){const q=(k/(n-1)-.5)*2.4,rr=R0*(.4+.6*Math.min(1,p*1.8));layers(()=>ctx.arc(0,0,rr,a+q-.25,a+q+.25))}}
 else if(f.w===3){ // bell: expanding sound rings around the body
  const n=2+Math.floor(g/3);for(let k=0;k<n;k++){const q=Math.max(0,p*1.4-k*.15),rr=R0*Math.min(1,q);if(q<=0)continue;ctx.globalAlpha=al*(1-Math.min(1,q)*.6);layers(()=>ctx.ellipse(0,z*.4,rr,rr*.55,0,0,6.283))}}
 else if(f.w===4){ // mirror: reflected light beam with hex glints
  const L=R0*Math.min(1,p*3),ex=Math.cos(a)*L,ey=Math.sin(a)*L;glow(P[2],lw*5,()=>{ctx.moveTo(0,0);ctx.lineTo(ex,ey)});glow(P[1],lw*2.4,()=>{ctx.moveTo(0,0);ctx.lineTo(ex,ey)});glow('#ffffff',lw*.9,()=>{ctx.moveTo(0,0);ctx.lineTo(ex,ey)});
  for(let k=1;k<=Math.min(6,1+Math.floor(g/2));k++){const q=k/7*Math.min(1,p*3),hx=Math.cos(a)*R0*q,hy=Math.sin(a)*R0*q;ctx.strokeStyle=P[0];ctx.lineWidth=1.2;ctx.beginPath();for(let s=0;s<=6;s++){const b=s*1.047+p*4;ctx.lineTo(hx+Math.cos(b)*lw*2.2,hy+Math.sin(b)*lw*2.2)}ctx.stroke()}}
 else if(f.w===5){ // whip: sinuous lash sweeping through
  const sw=1.3,ba=a-sw/2+sw*Math.min(1,p*1.7);layers(()=>{for(let k=0;k<=24;k++){const q=k/24,r=R0*q,wv=Math.sin(q*9-p*18)*z*.35*q;ctx.lineTo(Math.cos(ba)*r-Math.sin(ba)*wv,(Math.sin(ba)*r+Math.cos(ba)*wv)*.85)}})}
 if(f.hl){ctx.globalAlpha=al*.8;ctx.strokeStyle='#fff7a8';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(0,0,R0*1.05,a-1,a+1);ctx.stroke()}
 ctx.restore()}
// ── sacred phantom strike: a giant ghost of the weapon falls on the target area
function phantomStrike(it,cx,cy,face){const w=wtOf(it),P=elPal(it.el),hl=holyOf(it);floatTxt(PL.x,PL.y-1.9,hl>=2?'ร่างอาวุธศักดิ์สิทธิ์':'เงาอาวุธกึ่งศักดิ์สิทธิ์','#fff7a8');
 fxAdd({layer:'a',T:.75,x:cx,y:cy,w,P,hl,a:Math.atan2(face[1],face[0]),draw(f,p){const z=TZ(),X=sx(f.x),Y=sy(f.y),e=Math.min(1,p/.45),drop=(1-e*e)*z*7,sc=z*(1.4+f.hl*.45);ctx.save();ctx.globalCompositeOperation='lighter';
  ctx.globalAlpha=p<.45?.9:Math.max(0,(1-p)/.55);glowDot(X,Y,sc*1.6,'#fff7a8',.35);ctx.translate(X,Y-drop-sc*.2);ctx.rotate(Math.PI/2+(f.a>Math.PI/2||f.a<-Math.PI/2?.25:-.25));
  drawWShape(f.w,sc*.5,f.P,10,1.6,true);ctx.restore();
  if(p>.45){const q=(p-.45)/.55;ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=1-q;ctx.strokeStyle='#fff7a8';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(X,Y,sc*1.5*q+sc*.3,(sc*1.5*q+sc*.3)*.5,0,0,6.283);ctx.stroke();ctx.strokeStyle=f.P[1];ctx.lineWidth=1.5;for(let k=0;k<8;k++){const b=k*.785+q;ctx.beginPath();ctx.moveTo(X+Math.cos(b)*sc*.4,Y+Math.sin(b)*sc*.2);ctx.lineTo(X+Math.cos(b)*sc*(1+q),Y+Math.sin(b)*sc*(.5+q*.5));ctx.stroke()}ctx.restore()}},
  end(f){aoe(f.x,f.y,2.2+f.hl*.6,2.2*f.hl,it.el);elemFx(f.x,f.y,it.el,14,1.6);shake(4)}})}
// ── the basic attack, by weapon kind
basicAttack=function(){if(PL.atkCd>0||S.p.hp<=0)return;const A=PS.A,it=eqWpn(),w=wtOf(it),R0=wRange(it);PL.atkCd=.42*(1-A.atkspd)*(w===4?1.1:w===3?1.05:1);PL.med=false;PL.swing=.18;PL.wsw=S.t;
 const tg=nearestFoe(Math.max(3.2,R0+.6));if(!tg&&canMassacre()&&SC.npcs.some(n=>hyp(n.x-PL.x,n.y-PL.y)<1.8)){askMassacre();return}
 PL.hitN=(PL.hitN||0)+1;const tri=A.triple&&PL.hitN%5===0,bm=(tri?3:1)*(w<0?1:WTM[w]);
 if(tg){const d=hyp(tg.x-PL.x,tg.y-PL.y)||1;PL.face=[(tg.x-PL.x)/d,(tg.y-PL.y)/d]}
 const el=it?it.el:null,fx=PL.face[0],fy=PL.face[1];let hit=0;
 for(const e of SC.foes){if(e.dead)continue;const dx=e.x-PL.x,dy=e.y-PL.y,d=hyp(dx,dy)||.01,c=(dx*fx+dy*fy)/d;let ok=false;
  if(w===1||w===4){const along=dx*fx+dy*fy,perp=Math.abs(dx*fy-dy*fx);ok=along>-.3&&along<R0&&perp<(w===1?.8:.7)}
  else if(w===3)ok=d<R0*.95;else if(w===2)ok=d<R0&&(d<.7||c>-.2);else if(w===5)ok=d<R0&&(d<.7||c>.35);else ok=d<Math.max(1.9,R0)&&(d<.7||c>.15);
  if(ok){hurtFoe(e,bm,el);hit++;if(it&&it.g>=3&&R()<.6)elemFx(e.x,e.y,el,2+Math.floor(it.g/3))}}
 if(hit)wayXp('sword',daoRate()*.5);
 if(tri){shock(PL.x+fx,PL.y+fy,'#ffe8a3',1.6,.35,0,6);shake(2)}
 if(A.swq)SC.proj.push({x:PL.x,y:PL.y-.3,vx:fx*12,vy:fy*12,life:.6,m:.7,el,c:el?ELC[el]:'#e8f8ff',mine:1,hit:new Set()});
 wSwingFx(it,PL.face,w<0?1.5:R0);if(w<0&&hit){shake(1)}if(it&&it.g>=2)elemFx(PL.x+fx*R0*.6,PL.y+fy*R0*.6,el,1+Math.floor(it.g*.8),.8+it.g*.05);
 const hl=holyOf(it);if(hl&&PL.hitN%(hl>=2?3:4)===0){const t2=tg||{x:PL.x+fx*R0,y:PL.y+fy*R0};phantomStrike(it,t2.x,t2.y,PL.face)}}
// ── the weapon in hand
function drawWShape(w,s,P,g,hl,ghost){// local coords: hand at origin, weapon pointing +x; s = unit px
 const metal=ghost?P[0]:'#e6ecf0',edge=P[1];ctx.lineCap='round';ctx.lineJoin='round';
 if(w===0){ctx.fillStyle='#5a3a20';ctx.fillRect(-s*1.6,-s*.28,s*1.8,s*.56);ctx.fillStyle=edge;ctx.fillRect(s*.1,-s*.8,s*.35,s*1.6);ctx.fillStyle=metal;ctx.beginPath();ctx.moveTo(s*.45,-s*.38);ctx.lineTo(s*6.6,-s*.25);ctx.lineTo(s*7.4,0);ctx.lineTo(s*6.6,s*.25);ctx.lineTo(s*.45,s*.38);ctx.closePath();ctx.fill();ctx.strokeStyle=edge;ctx.lineWidth=Math.max(1,s*.18);ctx.beginPath();ctx.moveTo(s*.6,0);ctx.lineTo(s*6.8,0);ctx.stroke()}
 else if(w===1){ctx.strokeStyle='#6a4426';ctx.lineWidth=s*.45;ctx.beginPath();ctx.moveTo(-s*3.5,0);ctx.lineTo(s*7,0);ctx.stroke();ctx.fillStyle='#c0202a';ctx.beginPath();ctx.moveTo(s*6.8,0);ctx.lineTo(s*6.2,s*1.1);ctx.lineTo(s*6.5,0);ctx.lineTo(s*6.2,-s*1.1);ctx.fill();ctx.fillStyle=metal;ctx.beginPath();ctx.moveTo(s*7,-s*.55);ctx.lineTo(s*9.6,0);ctx.lineTo(s*7,s*.55);ctx.closePath();ctx.fill();ctx.strokeStyle=edge;ctx.lineWidth=Math.max(1,s*.15);ctx.stroke()}
 else if(w===2){const open=ghost?1:Math.max(0,Math.min(1,(PL.wsw!==undefined?1-(S.t-PL.wsw)/.3:0)));const sp=.3+open*1.9;for(let k=0;k<9;k++){const q=-sp/2+sp*k/8;ctx.strokeStyle=k%2?edge:'#f4ead8';ctx.lineWidth=s*.5;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(Math.cos(q)*s*4.6,Math.sin(q)*s*4.6);ctx.stroke()}ctx.strokeStyle='#4a2a14';ctx.lineWidth=s*.3;ctx.beginPath();ctx.arc(0,0,s*4.6,-sp/2,sp/2);ctx.stroke()}
 else if(w===3){const sw=Math.sin(S.t*5)*.3+(PL.wsw!==undefined&&S.t-PL.wsw<.3?Math.sin((S.t-PL.wsw)*30)*.6:0);ctx.rotate(Math.PI/2-.0+sw);ctx.strokeStyle='#8a6a3a';ctx.lineWidth=Math.max(1,s*.2);ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,s*1.6);ctx.stroke();ctx.fillStyle=edge;ctx.beginPath();ctx.moveTo(-s*.6,s*1.6);ctx.quadraticCurveTo(-s*.9,s*3.6,-s*1.5,s*4);ctx.lineTo(s*1.5,s*4);ctx.quadraticCurveTo(s*.9,s*3.6,s*.6,s*1.6);ctx.closePath();ctx.fill();ctx.fillStyle=metal;ctx.globalAlpha*=.6;ctx.fillRect(-s*.9,s*2.6,s*1.8,s*.3);ctx.globalAlpha/= .6;ctx.fillStyle='#3a2a10';ctx.beginPath();ctx.arc(0,s*4.2,s*.35,0,6.283);ctx.fill()}
 else if(w===4){ctx.strokeStyle='#5a3a20';ctx.lineWidth=s*.5;ctx.beginPath();ctx.moveTo(-s*.5,0);ctx.lineTo(s*1.6,0);ctx.stroke();const cx=s*3.4,g2=ctx.createRadialGradient(cx-s*.6,-s*.6,0,cx,0,s*1.9);g2.addColorStop(0,'#ffffff');g2.addColorStop(.5,P[0]);g2.addColorStop(1,edge);ctx.fillStyle=g2;ctx.beginPath();ctx.arc(cx,0,s*1.8,0,6.283);ctx.fill();ctx.strokeStyle='#b8902a';ctx.lineWidth=Math.max(1,s*.35);ctx.stroke()}
 else if(w===5){ctx.fillStyle='#5a3a20';ctx.fillRect(-s*.4,-s*.3,s*1.8,s*.6);ctx.strokeStyle=edge;ctx.lineWidth=Math.max(1,s*.3);ctx.beginPath();ctx.moveTo(s*1.4,0);const ph=S.t*4,lash=PL.wsw!==undefined&&S.t-PL.wsw<.3?(S.t-PL.wsw)/.3:1;for(let k=1;k<=14;k++){const q=k/14,x=s*1.4+q*s*7*(ghost?1:.55+.45*(1-lash)),y=Math.sin(q*5+ph)*s*(ghost?.8:1.4)*q+(ghost?0:s*2.4*q*q*lash);ctx.lineTo(x,y)}ctx.stroke()}
 else{ctx.fillStyle='#f0d8b8';ctx.beginPath();ctx.arc(s*.6,0,s*.7,0,6.283);ctx.fill()}}
function drawHeld(t){const it=eqWpn();if(!it||PL.med||PL.ride)return;const w=wtOf(it),g=it.g||1,P=elPal(it.el),hl=holyOf(it),z=cam.z,fl=PL.face[0]<0?-1:1;
 const fly=SC.lz&&SC.walk[(PL.y|0)*SC.W+(PL.x|0)]===2,bob=fly?-.55-.08*Math.sin(t*3):PL.moving?-.06*Math.abs(Math.sin(PL.anim*Math.PI/2)):0;
 const X=sx(PL.x)+fl*z*4.6,Y=sy(PL.y+.35+bob)+z-17*z*.36;const sw=PL.wsw!==undefined?(S.t-PL.wsw):9,sd=.26;
 let ang;const idle=[-.9,-1.35,-1.2,0,-.5,-.4][w];if(sw<sd){const q=sw/sd,e=1-Math.pow(1-q,3);ang=w===1||w===4?-.2+Math.sin(q*Math.PI)*.15:w===3?idle:idle-1.2+e*2.6}else ang=idle+Math.sin(t*2)*.05;
 const s=z*1.25;ctx.save();ctx.translate(X,Y);ctx.scale(fl,1);
 if(w===1&&sw<sd)ctx.translate(Math.sin(sw/sd*Math.PI)*z*6,0);
 ctx.rotate(ang);
 // aura grows with grade; sacred adds a halo of turning runes
 if(g>=3){ctx.save();ctx.globalCompositeOperation='lighter';const L=[7.4,9.6,4.6,4,4,6][w]*s;for(let k=0;k<3;k++)glowDot(L*(.3+k*.33),0,s*(1.2+g*.22),P[1],.12+.025*g);ctx.restore()}
 ctx.save();ctx.shadowColor='rgba(10,8,20,.9)';ctx.shadowBlur=0;ctx.shadowOffsetX=0;ctx.shadowOffsetY=Math.max(1,z*.5);drawWShape(w,s,P,g,hl,false);ctx.restore();
 if(g>=6){ctx.save();ctx.globalCompositeOperation='lighter';const L=[7.4,9.6,4.6,4,4,6][w]*s;for(let k=0;k<Math.min(6,g-4);k++){const q=((t*.8+k*.37)%1);glowDot(L*q,Math.sin(t*6+k)*s*.8,s*.6,P[0],(1-q)*.9)}ctx.restore()}
 ctx.restore();
 if(hl){ctx.save();ctx.globalCompositeOperation='lighter';const R1=z*(7+hl*2);ctx.translate(sx(PL.x),Y-z*2);ctx.strokeStyle=`rgba(255,247,168,${.35+.15*Math.sin(t*3)})`;ctx.lineWidth=1.4;ctx.beginPath();ctx.ellipse(0,0,R1,R1*.35,0,0,6.283);ctx.stroke();
  for(let k=0;k<(hl>=2?8:5);k++){const b=t*1.3+k*6.283/(hl>=2?8:5);glowDot(Math.cos(b)*R1,Math.sin(b)*R1*.35,z*1.6,'#fff7a8',.7)}ctx.restore()}}
{const _dm=drawMe;drawMe=function(t){_dm(t);try{drawHeld(t)}catch(e){if(!window.__whE){window.__whE=1;console.error("held",e)}}}}
// item text: kind, reach and swing style
{const _is=itStat;itStat=function(it){const s=_is(it);if(!it||it.s!=='wpn')return s;const w=wtOf(it),hl=holyOf(it);return s+` · ${WTN[w]}: ${WTD[w]} ระยะ ${wRange(it).toFixed(1)} ช่อง${hl?` · ${hl>=2?'ร่างอาวุธศักดิ์สิทธิ์ทุก 3 ครั้ง':'เงาอาวุธทุก 4 ครั้ง'}`:''}`}}
