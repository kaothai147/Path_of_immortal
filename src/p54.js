// ═════════════ ทะเลดารา monsters: six star-born creatures drawn live (translucent bodies with stars inside, glow, motion)
const STK=[
 {n:'วาฬดารา',c:'#7ab8ff',hp:1.8,at:1.1,df:1.4,fly:1},
 {n:'หมาป่าเนบิวลา',c:'#ff8ad8',hp:1.1,at:1.6,df:1},
 {n:'อสูรผลึกดารา',c:'#7ae8ff',hp:1.5,at:1.2,df:1.8},
 {n:'แมงกะพรุนดาว',c:'#c8a8ff',hp:1,at:1.4,df:.9,fly:1,rng:1},
 {n:'ซาลาแมนเดอร์ดาวแคระ',c:'#ff7a4a',hp:1.2,at:1.7,df:1.1},
 {n:'ผีเสื้อออโรรา',c:'#7affc8',hp:.9,at:1.5,df:.9,fly:1,rng:1}];
// which creatures live on which continent (index = SKI order: silver, pink, blue, red, green, gold)
const STKC=[[0,3],[1,5],[2,3],[4,1],[5,2],[0,4,2]];
const STT=STK.map((k,i)=>({n:k.n,sp:'ape',pal:[k.c,'#0a0a20'],hp:k.hp,at:k.at,df:k.df,rng:k.rng?1:0,stk:i}));
{const _mk=mkFoe;mkFoe=function(L,w,x,y,o){if(w==='SKY'){o=o||{};const T=o.T;if(!T||(T.sp!=='man'&&!T.hum&&T.stk==null&&T.skf==null&&!T.dsb&&T.mxd==null&&T.mxb==null)){const I=SKI.indexOf(skyIs(x|0,y|0)),L2=STKC[I<0?5:I];o={...o,T:STT[L2[Math.floor(Math.random()*L2.length)]]}}}return _mk.call(this,L,w,x,y,o)}}
// ── drawing helpers
function stStars(n,seed,w,h,cx,cy,t){for(let i=0;i<n;i++){const a=hash2(seed,i*3),b=hash2(seed+7,i*5),x=cx+(a-.5)*w,y=cy+(b-.5)*h,tw=.5+.5*Math.sin(t*3+i*1.7);ctx.globalAlpha=.4+.6*tw;ctx.fillStyle=i%5?'#ffffff':'#ffe8a8';const r=(i%7?.8:1.6)*Math.max(1,w/60);ctx.fillRect(x-r/2,y-r/2,r,r)}ctx.globalAlpha=1}
function stGlow(x,y,r,col,a){const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'rgba(0,0,0,0)');ctx.globalAlpha=a;ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,6.283);ctx.fill();ctx.globalAlpha=1}
function stBody(path,g0,g1,x0,y0,x1,y1,stars,seed,t,al){const g=ctx.createLinearGradient(x0,y0,x1,y1);g.addColorStop(0,g0);g.addColorStop(1,g1);ctx.save();path();ctx.globalAlpha=al||.88;ctx.fillStyle=g;ctx.fill();ctx.globalAlpha=1;ctx.clip();stStars(stars,seed,Math.abs(x1-x0)*1.4+20,Math.abs(y1-y0)*1.4+20,(x0+x1)/2,(y0+y1)/2,t);ctx.restore()}
function stEdge(path,col,w){ctx.save();path();ctx.globalCompositeOperation='lighter';ctx.strokeStyle=col;ctx.lineWidth=w;ctx.shadowColor=col;ctx.shadowBlur=w*5;ctx.stroke();ctx.restore()}
// ── the six creatures; u = one tenth of the body size, origin at the feet, facing right
const STD=[
 // 0 star whale: floats, tail sways
 (u,t,ph,sd)=>{const b=-u*6-Math.sin(t*1.6+ph)*u*1.2,sw=Math.sin(t*2+ph)*u*1.5;
  const P=()=>{ctx.beginPath();ctx.moveTo(u*11,b);ctx.bezierCurveTo(u*9,b-u*7,-u*2,b-u*8,-u*8,b-u*3);ctx.lineTo(-u*12,b-u*6+sw);ctx.lineTo(-u*14,b-u*1+sw*.5);ctx.lineTo(-u*12,b+u*3+sw);ctx.lineTo(-u*8,b+u*1);ctx.bezierCurveTo(-u*2,b+u*5,u*8,b+u*5,u*11,b);ctx.closePath()};
  stGlow(0,b,u*16,'rgba(90,150,255,.5)',.5);stBody(P,'#2a4aa8','#0c1440',u*11,b-u*6,-u*12,b+u*4,26,sd,t);
  ctx.save();ctx.globalCompositeOperation='lighter';ctx.strokeStyle='rgba(170,210,255,.55)';ctx.lineWidth=Math.max(1,u*.35);for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(u*(8-i*1.2),b+u*(2+i*.6));ctx.quadraticCurveTo(u*2,b+u*(3.6+i*.4),-u*(3+i),b+u*(1.8+i*.3));ctx.stroke()}ctx.restore();
  stEdge(P,'rgba(140,200,255,.8)',Math.max(1,u*.35));
  ctx.save();ctx.globalCompositeOperation='lighter';const fx=u*2,fy=b+u*3;ctx.fillStyle='rgba(150,210,255,.7)';ctx.beginPath();ctx.moveTo(fx,fy);ctx.quadraticCurveTo(fx-u*2,fy+u*4+Math.sin(t*3+ph)*u,fx-u*5,fy+u*3);ctx.closePath();ctx.fill();ctx.restore();
  stGlow(u*8,b-u*1.5,u*1.4,'rgba(255,255,255,1)',1);ctx.fillStyle='#0a0a20';ctx.beginPath();ctx.arc(u*8,b-u*1.5,u*.5,0,6.283);ctx.fill()},
 // 1 nebula wolf: body of smoke puffs, glowing eyes, running legs
 (u,t,ph,sd,mv)=>{const run=mv?Math.sin(t*12+ph):Math.sin(t*2+ph)*.2,b=-u*5;ctx.save();ctx.globalCompositeOperation='lighter';
  ctx.strokeStyle='rgba(255,150,230,.8)';ctx.lineWidth=u*1.1;ctx.lineCap='round';for(const[lx,s]of[[-u*4,1],[-u*2.5,-1],[u*3,-1],[u*4.5,1]]){ctx.beginPath();ctx.moveTo(lx,b+u*1);ctx.lineTo(lx+run*s*u*1.6,-u*.2);ctx.stroke()}
  const puffs=[[-5,0,3.2],[-2,-.6,3.6],[1.5,-.4,3.4],[4.5,-1.4,2.8],[6.5,-3,2.4],[-7.5,-1.5,2],[-9.5,-3+Math.sin(t*4+ph),1.6],[-11.5,-4.5+Math.sin(t*4+ph+1),1.2]];
  for(const[x,y,r]of puffs){const g=ctx.createRadialGradient(u*x,b+u*y,0,u*x,b+u*y,u*r*1.3);g.addColorStop(0,'rgba(255,140,220,.75)');g.addColorStop(.6,'rgba(150,80,220,.45)');g.addColorStop(1,'rgba(80,40,160,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(u*x,b+u*y,u*r*1.3,0,6.283);ctx.fill()}
  ctx.fillStyle='rgba(255,170,240,.9)';ctx.beginPath();ctx.moveTo(u*5.5,b-u*4.5);ctx.lineTo(u*6.2,b-u*7.5);ctx.lineTo(u*7.2,b-u*4.2);ctx.fill();ctx.beginPath();ctx.moveTo(u*7,b-u*4.3);ctx.lineTo(u*8.2,b-u*7);ctx.lineTo(u*8.6,b-u*3.6);ctx.fill();
  ctx.restore();stStars(14,sd,u*16,u*7,0,b-u*1,t);stGlow(u*8,b-u*3,u*1.4,'rgba(200,255,255,1)',1);stGlow(u*8,b-u*3,u*.6,'#ffffff',1)},
 // 2 crystal beast: faceted body, crystal spikes on the back
 (u,t,ph,sd,mv)=>{const st=mv?Math.sin(t*8+ph)*u*.8:0,b=-u*4.5;
  ctx.fillStyle='#1a3a5a';for(const[lx,s]of[[-u*4.5,1],[-u*2,-1],[u*2.5,-1],[u*4.8,1]]){ctx.beginPath();ctx.moveTo(lx-u*.9,b+u*1);ctx.lineTo(lx+u*.9,b+u*1);ctx.lineTo(lx+u*.6+st*s,0);ctx.lineTo(lx-u*.6+st*s,0);ctx.fill()}
  const P=()=>{ctx.beginPath();ctx.moveTo(-u*7,b);ctx.lineTo(-u*5,b-u*3);ctx.lineTo(u*3,b-u*3.4);ctx.lineTo(u*6,b-u*2.5);ctx.lineTo(u*8.5,b-u*3.5);ctx.lineTo(u*9.5,b-u*1);ctx.lineTo(u*7,b+u*1.2);ctx.lineTo(-u*5,b+u*1.5);ctx.closePath()};
  stBody(P,'#3a8ac8','#10284a',-u*7,b-u*3,u*9,b+u*2,16,sd,t,.92);ctx.strokeStyle='rgba(180,240,255,.5)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(-u*5,b-u*3);ctx.lineTo(-u*2,b+u*1.4);ctx.moveTo(u*3,b-u*3.4);ctx.lineTo(u*1,b+u*1.4);ctx.moveTo(u*6,b-u*2.5);ctx.lineTo(u*7,b+u*1.2);ctx.stroke();stEdge(P,'rgba(120,230,255,.8)',Math.max(1,u*.3));
  ctx.save();ctx.globalCompositeOperation='lighter';for(let i=0;i<6;i++){const x=-u*5+i*u*1.7,h=u*(3+hash2(sd,i)*3.5)*(1+.06*Math.sin(t*2+i)),w=u*.9;const g=ctx.createLinearGradient(x,b-u*3,x,b-u*3-h);g.addColorStop(0,'rgba(80,200,255,.9)');g.addColorStop(1,'rgba(230,250,255,.95)');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(x-w,b-u*3);ctx.lineTo(x+u*.3,b-u*3-h);ctx.lineTo(x+w,b-u*3);ctx.closePath();ctx.fill()}ctx.restore();
  stGlow(u*8.2,b-u*1.6,u*1.1,'rgba(160,255,255,1)',1)},
 // 3 star jellyfish: floating bell + trailing light tendrils
 (u,t,ph,sd)=>{const b=-u*9-Math.sin(t*1.8+ph)*u*1.5,pu=1+.08*Math.sin(t*3+ph);
  ctx.save();ctx.globalCompositeOperation='lighter';for(let i=0;i<7;i++){const x0=-u*4+i*u*1.33;ctx.strokeStyle=`rgba(${200+i*6},${160+i*10},255,.55)`;ctx.lineWidth=Math.max(1,u*.35);ctx.beginPath();ctx.moveTo(x0,b+u*1);for(let k=1;k<=6;k++)ctx.lineTo(x0+Math.sin(t*3+i+k*.8)*u*.9,b+u*1+k*u*1.3);ctx.stroke();ctx.fillStyle='rgba(255,240,255,.9)';ctx.fillRect(x0+Math.sin(t*3+i+4.8)*u*.9-1,b+u*8.6,2,2)}ctx.restore();
  const P=()=>{ctx.beginPath();ctx.ellipse(0,b,u*5.5*pu,u*4.5/pu,0,Math.PI,0);ctx.quadraticCurveTo(u*3,b+u*1.6,0,b+u*1);ctx.quadraticCurveTo(-u*3,b+u*1.6,-u*5.5*pu,b);ctx.closePath()};
  stGlow(0,b-u*1,u*9,'rgba(190,150,255,.6)',.5);stBody(P,'rgba(220,170,255,.9)','rgba(90,60,200,.7)',0,b-u*4.5,0,b+u*1.5,14,sd,t,.75);stEdge(P,'rgba(230,200,255,.9)',Math.max(1,u*.3));stGlow(0,b-u*1.5,u*1.6,'rgba(255,255,255,.9)',.8)},
 // 4 red-dwarf salamander: segmented fiery body, ember trail
 (u,t,ph,sd,mv)=>{const b=-u*2.5,w=mv?t*10:t*2;ctx.save();ctx.globalCompositeOperation='lighter';
  for(let i=8;i>=0;i--){const x=u*(6-i*1.8),y=b+Math.sin(w+ph-i*.7)*u*.8-(i===0?u*.6:0),r=u*(i===0?2:2.3-i*.18);const g=ctx.createRadialGradient(x,y,0,x,y,r*1.4);g.addColorStop(0,'rgba(255,230,150,.95)');g.addColorStop(.5,'rgba(255,110,50,.75)');g.addColorStop(1,'rgba(160,30,20,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r*1.4,0,6.283);ctx.fill()}
  ctx.strokeStyle='rgba(255,160,90,.8)';ctx.lineWidth=u*.6;ctx.lineCap='round';for(let i=1;i<6;i+=2){const x=u*(6-i*1.8),s=Math.sin(w*1.3+i);ctx.beginPath();ctx.moveTo(x,b);ctx.lineTo(x+s*u*1.2,b+u*2.4);ctx.moveTo(x,b);ctx.lineTo(x-s*u*1.2,b+u*2.4);ctx.stroke()}
  for(let i=0;i<6;i++){const q=(t*1.4+i/6+ph)%1;ctx.globalAlpha=1-q;ctx.fillStyle='#ffb060';ctx.fillRect(-u*10-q*u*4+Math.sin(i*3)*u,b-q*u*5,Math.max(1,u*.5),Math.max(1,u*.5))}ctx.globalAlpha=1;ctx.restore();
  stGlow(u*7,b-u*1,u*.9,'#ffffff',1)},
 // 5 aurora moth: big flapping wings with an aurora gradient
 (u,t,ph,sd)=>{const b=-u*8-Math.sin(t*2+ph)*u,fl=.55+.45*Math.abs(Math.sin(t*6+ph));ctx.save();ctx.translate(0,b);
  for(const s of[-1,1]){ctx.save();ctx.scale(s,fl);const P=()=>{ctx.beginPath();ctx.moveTo(0,0);ctx.bezierCurveTo(u*4,-u*9,u*10,-u*8,u*9,-u*2);ctx.bezierCurveTo(u*8,u*1,u*4,u*1,0,0);ctx.moveTo(0,0);ctx.bezierCurveTo(u*3,u*2,u*7,u*4,u*5,u*7);ctx.bezierCurveTo(u*3,u*7,u*1,u*4,0,0)};
   const g=ctx.createLinearGradient(0,-u*8,u*9,u*7);g.addColorStop(0,'rgba(120,255,200,.85)');g.addColorStop(.5,'rgba(90,200,255,.75)');g.addColorStop(1,'rgba(190,120,255,.8)');ctx.save();P();ctx.fillStyle=g;ctx.fill();ctx.clip();stStars(10,sd+s,u*12,u*16,u*5,0,t);ctx.restore();
   ctx.globalCompositeOperation='lighter';P();ctx.strokeStyle='rgba(200,255,240,.8)';ctx.lineWidth=Math.max(1,u*.25);ctx.stroke();ctx.restore()}
  ctx.fillStyle='#1a2a3a';ctx.beginPath();ctx.ellipse(0,u*.5,u*.9,u*3,0,0,6.283);ctx.fill();ctx.strokeStyle='rgba(200,255,240,.9)';ctx.lineWidth=Math.max(1,u*.2);ctx.beginPath();ctx.moveTo(0,-u*2.4);ctx.quadraticCurveTo(-u*1.5,-u*5,-u*2.5,-u*5.5);ctx.moveTo(0,-u*2.4);ctx.quadraticCurveTo(u*1.5,-u*5,u*2.5,-u*5.5);ctx.stroke();ctx.restore();
  ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(0,0,u*4,u*1.2,0,0,6.283);ctx.fill()}];
function stDraw(e,t){const T=e.T,k=T.stk,z=TZ(),X=sx(e.x),Y=sy(e.y)+.35*z,sc=e.boss?2.2:e.king?2.4:e.lord?1.6:e.chief?1.4:1;if(X<-z*10||X>cw+z*10||Y<-z*3||Y>ch+z*12)return;
 const u=z*.19*sc,ph=(e.id||e.x*7)%6.283,sd=(k+1)*97;
 if(!STK[k].fly||k===5){}else{ctx.fillStyle='rgba(0,0,0,.28)';ctx.beginPath();ctx.ellipse(X,Y,u*6,u*1.6,0,0,6.283);ctx.fill()}
 if(k!==5&&!STK[k].fly){ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(X,Y,u*6,u*1.5,0,0,6.283);ctx.fill()}
 const lx=e.lunge>0?(PL.x-e.x)*.15*z:0,ly=e.lunge>0?(PL.y-e.y)*.15*z:0;
 ctx.save();ctx.translate(X+lx,Y+ly);if(e.fl)ctx.scale(-1,1);STD[k](u,t,ph,sd,!!e.moving);ctx.restore();
 if(e.flash>0){ctx.save();ctx.globalCompositeOperation='lighter';stGlow(X,Y-u*5,u*9,'rgba(255,255,255,1)',e.flash*4);ctx.restore()}
 if(e.frozen>0){ctx.save();ctx.globalCompositeOperation='lighter';stGlow(X,Y-u*5,u*9,'rgba(160,224,255,1)',.6);ctx.restore()}
 if(e.boss||e.king){ctx.save();ctx.globalCompositeOperation='lighter';stGlow(X,Y-u*5,u*14,STK[k].c,.25+.1*Math.sin(t*4));ctx.restore()}}
{const _df=drawFoe;drawFoe=function(e,t){if(!e.T||e.T.stk==null)return _df(e,t);const tf=ctx.getTransform();try{stDraw(e,t)}catch(err){console.error(err)}finally{ctx.setTransform(tf);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';ctx.shadowBlur=0}}}
setTimeout(()=>{if(window.__G)Object.assign(window.__G,{STK,STT,stDraw})},0);
