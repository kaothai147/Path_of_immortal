// ═════════════ ป่าดารา creatures: five forest beasts and the great tree god, drawn live (u = a tenth of the body, feet at origin, facing right)
const SKFD=[
 // 0 star-antler stag: slender teal body, constellation antlers
 (u,t,ph,sd,mv)=>{const run=mv?Math.sin(t*11+ph):Math.sin(t*1.5+ph)*.1,b=-u*7;ctx.lineCap='round';
  for(const[lx,s,bk]of[[-u*3.8,1,1],[u*3.2,-1,1],[-u*2.6,-1,0],[u*4.4,1,0]]){ctx.strokeStyle=bk?'#0e2628':'#1d4448';ctx.lineWidth=u*.75;ctx.beginPath();ctx.moveTo(lx,b+u*1.6);ctx.lineTo(lx+run*s*u*1.5,b+u*4.4);ctx.lineTo(lx+run*s*u*2,-u*.2);ctx.stroke();ctx.fillStyle='#e8fff8';ctx.fillRect(lx+run*s*u*2-u*.4,-u*.5,u*.8,u*.4)}
  const P=()=>{ctx.beginPath();ctx.moveTo(-u*5.5,b-u*.6);ctx.bezierCurveTo(-u*5,b-u*3,u*2,b-u*3.2,u*4.6,b-u*2.4);ctx.bezierCurveTo(u*5.6,b-u*4,u*5.8,b-u*6,u*6.4,b-u*6.6);ctx.lineTo(u*9,b-u*5.6);ctx.lineTo(u*8.6,b-u*4.6);ctx.lineTo(u*6.8,b-u*4.6);ctx.bezierCurveTo(u*6.4,b-u*2.6,u*5.4,b+u*1.6,u*2.6,b+u*1.8);ctx.bezierCurveTo(-u*1,b+u*2.4,-u*5,b+u*1.8,-u*5.5,b-u*.6);ctx.closePath()};
  stBody(P,'#3a8a8a','#0c2a30',u*8,b-u*6,-u*5,b+u*2,12,sd,t,.95);stEdge(P,'rgba(140,255,230,.55)',Math.max(1,u*.25));
  ctx.fillStyle='rgba(230,255,250,.7)';for(let i=0;i<5;i++){ctx.beginPath();ctx.arc(-u*3+i*u*1.4,b-u*1.6+Math.sin(i)*u*.4,u*.28,0,6.283);ctx.fill()}
  ctx.fillStyle='#d8fff0';ctx.beginPath();ctx.moveTo(-u*5.4,b-u*.8);ctx.lineTo(-u*6.6,b-u*2.2);ctx.lineTo(-u*5.6,b+u*.2);ctx.fill();
  ctx.save();ctx.globalCompositeOperation='lighter';const A=[[0,0,-1.6,-3],[-1.6,-3,-3.4,-4],[-1.6,-3,-1.2,-5.4],[-1.2,-5.4,-2.6,-7],[-1.2,-5.4,.2,-7.4],[0,0,1.4,-2.6],[1.4,-2.6,3,-3],[1.4,-2.6,1.8,-4.8],[1.8,-4.8,3.4,-6]];const ox=u*6.6,oy=b-u*6.4;
  ctx.strokeStyle='rgba(150,255,235,.85)';ctx.lineWidth=Math.max(1,u*.35);ctx.shadowColor='#7affe8';ctx.shadowBlur=u*2;ctx.beginPath();for(const[a,b2,c,d]of A){ctx.moveTo(ox+a*u,oy+b2*u);ctx.lineTo(ox+c*u,oy+d*u)}ctx.stroke();ctx.shadowBlur=0;
  for(const[,,c,d]of A)stGlow(ox+c*u,oy+d*u,u*(.9+.4*Math.sin(t*3+c)),'rgba(220,255,250,1)',.9);ctx.restore();
  stGlow(u*8,b-u*5.5,u*.9,'rgba(200,255,255,1)',1)},
 // 1 moss-bark bear: bark plates, moss on the back, amber rune cracks, mushrooms on the shoulders
 (u,t,ph,sd,mv)=>{const st=mv?Math.sin(t*7+ph)*u*.7:0,br=Math.sin(t*1.6+ph)*u*.25,b=-u*5.5;
  ctx.fillStyle='#24180f';for(const[lx,s]of[[-u*4.6,1],[-u*2.2,-1],[u*2.6,-1],[u*5,1]]){ctx.beginPath();ctx.moveTo(lx-u*1.2,b+u*1.5);ctx.lineTo(lx+u*1.2,b+u*1.5);ctx.lineTo(lx+u*1.1+st*s,0);ctx.lineTo(lx-u*1.1+st*s,0);ctx.fill();ctx.fillStyle='#d8c8a0';ctx.fillRect(lx-u*1+st*s,-u*.4,u*2,u*.4);ctx.fillStyle='#24180f'}
  const P=()=>{ctx.beginPath();ctx.moveTo(-u*6.8,b+u*1);ctx.bezierCurveTo(-u*7.6,b-u*4-br,-u*3,b-u*7.2-br,u*1.6,b-u*6.6-br);ctx.bezierCurveTo(u*5,b-u*6.4,u*6,b-u*4.6,u*7.6,b-u*4.4);ctx.bezierCurveTo(u*9.6,b-u*4.2,u*10,b-u*1.8,u*8.6,b-u*.6);ctx.bezierCurveTo(u*7,b+u*1.6,u*2,b+u*2.2,-u*6.8,b+u*1);ctx.closePath()};
  const g=ctx.createLinearGradient(0,b-u*7,0,b+u*2);g.addColorStop(0,'#5a4030');g.addColorStop(1,'#1e140e');ctx.save();P();ctx.fillStyle=g;ctx.fill();ctx.clip();
  ctx.strokeStyle='rgba(10,6,4,.6)';ctx.lineWidth=u*.3;for(let i=0;i<8;i++){ctx.beginPath();ctx.moveTo(-u*6+i*u*1.8,b-u*7);ctx.quadraticCurveTo(-u*5.4+i*u*1.8,b-u*2,-u*6.4+i*u*1.9,b+u*2);ctx.stroke()}
  ctx.fillStyle='#2e6a34';ctx.beginPath();ctx.ellipse(-u*1.2,b-u*6-br,u*6,u*2,-.08,0,6.283);ctx.fill();ctx.fillStyle='#4a9a4a';for(let i=0;i<9;i++){ctx.beginPath();ctx.arc(-u*6+i*u*1.4,b-u*5.4-br-Math.sin(i*1.7)*u*.8,u*.8,0,6.283);ctx.fill()}ctx.restore();
  ctx.save();ctx.globalCompositeOperation='lighter';ctx.strokeStyle=`rgba(255,180,80,${.6+.3*Math.sin(t*2+ph)})`;ctx.lineWidth=Math.max(1,u*.3);ctx.shadowColor='#ffb050';ctx.shadowBlur=u*1.5;ctx.beginPath();ctx.moveTo(-u*3,b-u*3);ctx.lineTo(-u*2,b-u*1.4);ctx.lineTo(-u*3.2,b);ctx.moveTo(u*1,b-u*3.6);ctx.lineTo(u*2.2,b-u*2);ctx.lineTo(u*1.2,b-u*.6);ctx.moveTo(-u*5,b-u*2);ctx.lineTo(-u*4.4,b-u*.6);ctx.stroke();ctx.restore();
  for(let i=0;i<3;i++){const x=u*(-3.5+i*2.6),y=b-u*6.6-br-u*(i%2?.4:0);ctx.fillStyle='#c8d0d8';ctx.fillRect(x-u*.2,y,u*.4,u*.9);ctx.save();ctx.globalCompositeOperation='lighter';stGlow(x,y,u*1.6,'rgba(120,190,255,.8)',.6);ctx.restore();ctx.fillStyle=['#4a7aff','#8a5aff','#3ad0ff'][i];ctx.beginPath();ctx.ellipse(x,y,u*.9,u*.5,0,3.14,6.283);ctx.fill()}
  ctx.fillStyle='#3a2a1e';ctx.beginPath();ctx.arc(u*7.6,b-u*4.8,u*.8,0,6.283);ctx.fill();stGlow(u*8.6,b-u*3,u*.9,'rgba(255,200,100,1)',1);ctx.fillStyle='#120c08';ctx.beginPath();ctx.ellipse(u*9.8,b-u*1.8,u*.5,u*.4,0,0,6.283);ctx.fill()},
 // 2 vine tiger: lean dark body, glowing lime vine stripes, leafy tail
 (u,t,ph,sd,mv)=>{const run=mv?Math.sin(t*12+ph):Math.sin(t*1.2+ph)*.15,b=-u*5,sw=Math.sin(t*3+ph);ctx.lineCap='round';
  ctx.strokeStyle='#0e1a10';ctx.lineWidth=u*1.1;for(const[lx,s]of[[-u*4.2,1],[-u*3,-1],[u*3.4,-1],[u*4.6,1]]){ctx.beginPath();ctx.moveTo(lx,b+u*1);ctx.lineTo(lx+run*s*u*1.8,b+u*3);ctx.lineTo(lx+run*s*u*2.4,-u*.1);ctx.stroke()}
  ctx.strokeStyle='#1a3a1a';ctx.lineWidth=u*1;ctx.beginPath();ctx.moveTo(-u*5.6,b-u*1.2);ctx.bezierCurveTo(-u*8,b-u*2+sw*u,-u*9.5,b-u*4-sw*u,-u*11,b-u*3+sw*u*1.5);ctx.stroke();
  ctx.fillStyle='#4aa040';for(let i=0;i<5;i++){const q=i/4,x=-u*(6+q*5),y=b-u*(1.6+q*1.8)+sw*u*q*1.2;ctx.beginPath();ctx.ellipse(x,y-u*.6,u*.9,u*.35,-.6+i*.3,0,6.283);ctx.fill()}
  const P=()=>{ctx.beginPath();ctx.moveTo(-u*6,b-u*.4);ctx.bezierCurveTo(-u*5.6,b-u*3,u*1,b-u*3.4,u*4.4,b-u*2.6);ctx.bezierCurveTo(u*5.4,b-u*4.6,u*8.6,b-u*4.8,u*9.4,b-u*3);ctx.lineTo(u*9.8,b-u*1.4);ctx.bezierCurveTo(u*8.6,b-u*.4,u*6.4,b-u*.4,u*5.4,b+u*.6);ctx.bezierCurveTo(u*2,b+u*1.8,-u*4,b+u*1.6,-u*6,b-u*.4);ctx.closePath()};
  const g=ctx.createLinearGradient(0,b-u*4,0,b+u*2);g.addColorStop(0,'#1e3a24');g.addColorStop(1,'#08140c');ctx.save();P();ctx.fillStyle=g;ctx.fill();ctx.clip();
  ctx.globalCompositeOperation='lighter';ctx.strokeStyle=`rgba(180,255,90,${.65+.25*Math.sin(t*2.5+ph)})`;ctx.lineWidth=u*.45;ctx.shadowColor='#b8ff5a';ctx.shadowBlur=u*1.6;for(let i=0;i<7;i++){const x=-u*5+i*u*1.9;ctx.beginPath();ctx.moveTo(x,b-u*3.4);ctx.bezierCurveTo(x+u*.8,b-u*2,x-u*.6,b-u*1,x+u*.4,b+u*1.6);ctx.stroke()}ctx.restore();
  stEdge(P,'rgba(180,255,120,.35)',Math.max(1,u*.2));
  ctx.fillStyle='#1e3a24';ctx.beginPath();ctx.moveTo(u*6,b-u*4.4);ctx.lineTo(u*6.4,b-u*5.6);ctx.lineTo(u*7.2,b-u*4.6);ctx.fill();
  stGlow(u*8.2,b-u*3.2,u*1,'rgba(255,230,90,1)',1);ctx.fillStyle='#0a0a04';ctx.fillRect(u*8.1,b-u*3.6,u*.25,u*.8);ctx.strokeStyle='#e8e8d0';ctx.lineWidth=Math.max(1,u*.25);ctx.beginPath();ctx.moveTo(u*9.2,b-u*1.4);ctx.lineTo(u*9.1,b-u*.6);ctx.stroke()},
 // 3 glowcap spider: eight jointed legs, big luminous mushroom abdomen
 (u,t,ph,sd,mv)=>{const b=-u*4,wk=mv?t*14:t*2;ctx.lineCap='round';ctx.strokeStyle='#1a1424';ctx.lineWidth=u*.55;
  for(let i=0;i<8;i++){const dir=i<4?1:-1,k=i%4,lift=Math.max(0,Math.sin(wk+i*1.6))*u*1.1,bx=u*(1.2-k*.5);ctx.beginPath();ctx.moveTo(bx,b);ctx.lineTo(bx+dir*u*(1.6+k*.9),b-u*2.6-lift);ctx.lineTo(bx+dir*u*(3+k*1.3),-lift*.25);ctx.stroke()}
  const ab=()=>{ctx.beginPath();ctx.ellipse(-u*3.4,b-u*2.6,u*4.6,u*3.2,0,3.14,6.283);ctx.quadraticCurveTo(-u*3.4,b-u*1.2,-u*8,b-u*2.6);ctx.closePath()};
  ctx.fillStyle='#d8d0c8';ctx.fillRect(-u*4.2,b-u*2.6,u*1.6,u*2.2);
  ctx.save();ctx.globalCompositeOperation='lighter';stGlow(-u*3.4,b-u*4,u*8,'rgba(150,130,255,.7)',.45+.15*Math.sin(t*2+ph));ctx.restore();
  stBody(ab,'#a88aff','#2a1a6a',-u*3.4,b-u*6,-u*3.4,b-u*1.5,8,sd,t,.95);
  ctx.fillStyle='rgba(230,240,255,.85)';for(let i=0;i<6;i++){ctx.beginPath();ctx.arc(-u*6.4+i*u*1.2,b-u*3.8-Math.sin(i*1.3)*u*1.2,u*.35,0,6.283);ctx.fill()}stEdge(ab,'rgba(200,180,255,.7)',Math.max(1,u*.25));
  ctx.fillStyle='#2a2036';ctx.beginPath();ctx.ellipse(u*1.6,b-u*.8,u*2,u*1.4,0,0,6.283);ctx.fill();
  for(let i=0;i<4;i++)stGlow(u*(2.6+(i%2)*.7),b-u*(1.4+(i>>1)*.6),u*.45,'rgba(140,255,255,1)',1)},
 // 4 firefly wisp: a small leaf-masked spirit orbited by fireflies, floating
 (u,t,ph,sd)=>{const b=-u*8-Math.sin(t*2+ph)*u*1.2;ctx.save();ctx.globalCompositeOperation='lighter';
  stGlow(0,b,u*7,'rgba(255,230,110,.7)',.5+.15*Math.sin(t*4+ph));stGlow(0,b,u*3.2,'rgba(255,250,210,1)',.9);
  for(let i=0;i<6;i++){const q=(t*.8+i/6)%1;stGlow(-u*1.5+Math.sin(i*2+t)*u,b+u*2+q*u*5,u*.6,'rgba(255,220,120,1)',(1-q)*.7)}
  for(let i=0;i<7;i++){const a=t*(1.6+i*.07)+i*.9,r=u*(4+Math.sin(t+i)*1.2),x=Math.cos(a)*r,y=b+Math.sin(a)*r*.55;stGlow(x,y,u*1.1,i%2?'rgba(210,255,120,1)':'rgba(255,220,90,1)',.9)}ctx.restore();
  ctx.fillStyle='#2e6a34';ctx.beginPath();ctx.moveTo(-u*2.2,b-u*.6);ctx.quadraticCurveTo(0,b-u*3.2,u*2.2,b-u*.6);ctx.quadraticCurveTo(0,b+u*.4,-u*2.2,b-u*.6);ctx.fill();ctx.strokeStyle='#8ad07a';ctx.lineWidth=Math.max(1,u*.15);ctx.beginPath();ctx.moveTo(0,b-u*2.6);ctx.lineTo(0,b);ctx.stroke();
  ctx.fillStyle='#fffbe0';ctx.beginPath();ctx.arc(-u*.8,b-u*.9,u*.35,0,6.283);ctx.arc(u*.8,b-u*.9,u*.35,0,6.283);ctx.fill();
  ctx.fillStyle='rgba(0,0,0,.22)';ctx.beginPath();ctx.ellipse(0,0,u*3,u*.9,0,0,6.283);ctx.fill()}];
function skfFoeDraw(e,t){const T=e.T,k=T.skf,z=TZ(),X=sx(e.x),Y=sy(e.y)+.35*z,sc=e.boss?2.2:e.king?2.6:e.lord?1.6:e.chief?1.4:1;if(X<-z*10||X>cw+z*10||Y<-z*3||Y>ch+z*12)return;
 const u=z*.19*sc,ph=(e.id||e.x*7)%6.283,sd=(k+3)*131;
 if(k!==4){ctx.fillStyle='rgba(0,0,0,.32)';ctx.beginPath();ctx.ellipse(X,Y,u*6,u*1.5,0,0,6.283);ctx.fill()}
 const lx=e.lunge>0?(PL.x-e.x)*.15*z:0,ly=e.lunge>0?(PL.y-e.y)*.15*z:0;
 ctx.save();ctx.translate(X+lx,Y+ly);if(e.fl)ctx.scale(-1,1);SKFD[k](u,t,ph,sd,!!e.moving);ctx.restore();
 if(e.king){ctx.save();ctx.globalCompositeOperation='lighter';stGlow(X,Y-u*5,u*16,'rgba(200,255,90,1)',.25+.1*Math.sin(t*4));ctx.fillStyle='#ffe08a';ctx.font=`bold ${u*3}px "Noto Serif TC",serif`;ctx.textAlign='center';ctx.fillText('王',X,Y-u*10);ctx.restore()}
 if(e.flash>0){ctx.save();ctx.globalCompositeOperation='lighter';stGlow(X,Y-u*5,u*9,'rgba(255,255,255,1)',e.flash*4);ctx.restore()}
 if(e.frozen>0){ctx.save();ctx.globalCompositeOperation='lighter';stGlow(X,Y-u*5,u*9,'rgba(160,224,255,1)',.6);ctx.restore()}}

// ── the great tree god: body pre-rendered once, heart/eyes/runes/leaves alive on top
const SKBU=30;let SKBSPR=null;
function skfBossSpr(){if(SKBSPR)return SKBSPR;const U=SKBU,W=U*28,H=U*24,OX=W/2,OY=H-U*1.2,c=document.createElement('canvas');c.width=W;c.height=H;let g=c.getContext('2d');let sd=99;const rr=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};const P=(x,y)=>[OX+x*U,OY+y*U];
 const bark=(x0,y0,x1,y1)=>{const gr=g.createLinearGradient(...P(x0,y0),...P(x1,y1));gr.addColorStop(0,'#16100e');gr.addColorStop(.45,'#5a4238');gr.addColorStop(.6,'#40302a');gr.addColorStop(1,'#120c0a');return gr};
 const limb=(pts,w0,w1)=>{const N=pts.length-1;for(let j=0;j<N;j++){const[a,b]=[pts[j],pts[j+1]],w=w0+(w1-w0)*(j/N);g.strokeStyle='#1e1612';g.lineWidth=w*U;g.lineCap='round';g.beginPath();g.moveTo(...P(...a));g.lineTo(...P(...b));g.stroke()}
  for(let j=0;j<N;j++){const[a,b]=[pts[j],pts[j+1]],w=(w0+(w1-w0)*(j/N))*.45;g.strokeStyle='#5a4238';g.lineWidth=w*U;g.beginPath();g.moveTo(...P(a[0]-.15,a[1]-.15));g.lineTo(...P(b[0]-.15,b[1]-.15));g.stroke()}};
 const leaf=(x,y,r,n,pal)=>{const B=[];for(let i=0;i<n;i++){const a=rr()*6.283,d=Math.sqrt(rr())*r;B.push({x:x+Math.cos(a)*d,y:y+Math.sin(a)*d*.7,r:r*(.35+rr()*.3)})}B.sort((a,b)=>b.y-a.y);for(const b of B){const[X,Y]=P(b.x,b.y),R=b.r*U,gg=g.createRadialGradient(X-R*.35,Y-R*.45,R*.1,X,Y,R);gg.addColorStop(0,pal[2]);gg.addColorStop(.55,pal[1]);gg.addColorStop(1,pal[0]);g.fillStyle=gg;g.beginPath();g.arc(X,Y,R,0,6.283);g.fill()}
  g.globalCompositeOperation='lighter';for(let i=0;i<n*2;i++){const a=rr()*6.283,d=Math.sqrt(rr())*r,[X,Y]=P(x+Math.cos(a)*d,y+Math.sin(a)*d*.7),s=rr()<.2?4:2,gg=g.createRadialGradient(X,Y,0,X,Y,s*3);gg.addColorStop(0,'#fff');gg.addColorStop(.3,pal[3]);gg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gg;g.fillRect(X-s*3,Y-s*3,s*6,s*6)}g.globalCompositeOperation='source-over'};
 const T1=SKFTV[0],T3=SKFTV[3];
 // ground roots
 for(let i=0;i<16;i++){const s=i%2?1:-1,x0=s*(1+rr()*1.6),x1=s*(4.5+rr()*5),y1=.2+rr()*.7;limb([[x0,-.6],[x0+s*(1+rr()),-.1],[x1,y1]],.9-rr()*.3,.15)}
 // crown behind: antler branches and the far foliage
 for(const s of[-1,1]){limb([[s*.8,-14.6],[s*2.6,-16.8],[s*5.2,-18],[s*8.6,-17.6]],1.1,.3);limb([[s*2.6,-16.8],[s*3.2,-19.2],[s*2.6,-20.6]],.6,.2);limb([[s*5.2,-18],[s*6.6,-19.8],[s*8,-20.4]],.5,.15);limb([[s*.4,-15],[s*.8,-18.6],[s*.2,-20.8]],.7,.2)}
 leaf(-7.2,-18.4,3.4,22,T1);leaf(7.4,-18.6,3.4,22,T1);leaf(-3.2,-19.6,3,18,T3);leaf(3.4,-19.8,3,18,T1);leaf(0,-20.4,3.2,20,T1);leaf(-10,-16.6,2.2,12,T3);leaf(10.2,-16.8,2.2,12,T3);
 // legs of roots
 for(const s of[-1,1]){g.fillStyle=bark(s*3.2,-3,s*1,-3);g.beginPath();g.moveTo(...P(s*3.6,0));g.bezierCurveTo(...P(s*3,-2),...P(s*3.4,-4),...P(s*2.8,-5.6));g.lineTo(...P(s*.6,-5.6));g.bezierCurveTo(...P(s*.9,-3.6),...P(s*.7,-1.6),...P(s*1.2,0));g.closePath();g.fill();g.strokeStyle='rgba(0,0,0,.4)';g.lineWidth=3;for(let k=0;k<3;k++){g.beginPath();g.moveTo(...P(s*(1.6+k*.6),0));g.quadraticCurveTo(...P(s*(1.4+k*.6),-3),...P(s*(1.2+k*.5),-5.4));g.stroke()}}
 // arms (behind the trunk at the shoulder)
 const mkA=()=>{const a=document.createElement('canvas');a.width=W;a.height=H;return a},AL=mkA(),AR=mkA(),g0=g;g=AL.getContext('2d');limb([[-3.2,-11],[-5.8,-9.8],[-7,-7.4],[-7.4,-5]],2.2,1.3);for(let k=0;k<5;k++)limb([[-7.4,-5],[-7.4-(k-2)*.5,-3.6],[-7.6-(k-2)*.9,-2.2+rr()*.4]],.6,.16);
 g=AR.getContext('2d');limb([[3.2,-11],[6,-11.4],[7.8,-9.8],[8.6,-8]],2.2,1.3);for(let k=0;k<5;k++)limb([[8.6,-8],[9.2+(k-2)*.3,-7+(k-2)*.4],[10.2+(k-2)*.5,-6.2+(k-2)*.7]],.6,.16);g=g0;
 // trunk torso
 g.fillStyle=bark(-3.6,-9,3.6,-9);g.beginPath();g.moveTo(...P(-2.8,-4.8));g.bezierCurveTo(...P(-2.2,-7),...P(-3.8,-9.6),...P(-3.7,-11.6));g.bezierCurveTo(...P(-3,-13),...P(-1.8,-13.4),...P(-1.5,-14.4));g.bezierCurveTo(...P(-1.2,-15.8),...P(1.2,-15.8),...P(1.5,-14.4));g.bezierCurveTo(...P(1.8,-13.4),...P(3,-13),...P(3.7,-11.6));g.bezierCurveTo(...P(3.8,-9.6),...P(2.2,-7),...P(2.8,-4.8));g.closePath();g.fill();
 g.strokeStyle='rgba(0,0,0,.45)';g.lineWidth=3;for(let k=0;k<7;k++){const x=-2.6+k*.86;g.beginPath();g.moveTo(...P(x,-5));g.bezierCurveTo(...P(x*1.1+(rr()-.5)*.4,-8),...P(x*1.25,-10),...P(x*.6,-13.4));g.stroke()}
 // moss on shoulders and head, a hanging moss beard
 g.fillStyle='#2e6a34';for(const s of[-1,1]){g.beginPath();g.ellipse(...P(s*3,-11.8),U*1.5,U*.6,s*.3,0,6.283);g.fill()}g.beginPath();g.ellipse(...P(0,-15.3),U*1.4,U*.45,0,0,6.283);g.fill();
 g.fillStyle='#4a9a4a';for(let k=0;k<16;k++){const s=k%2?1:-1;g.beginPath();g.arc(...P(s*(2.2+rr()*1.6),-11.9-rr()*.5),U*(.2+rr()*.2),0,6.283);g.fill()}
 g.strokeStyle='#3a7a3a';g.lineWidth=2;for(let k=0;k<12;k++){const x=-1+k*.18;g.beginPath();g.moveTo(...P(x,-11.6));g.quadraticCurveTo(...P(x+(rr()-.5)*.4,-10.6),...P(x+(rr()-.5)*.6,-9.6-rr()*.8));g.stroke()}
 // the face: brow, eye hollows, mouth crack
 g.fillStyle='#0a0606';for(const s of[-1,1]){g.beginPath();g.ellipse(...P(s*.75,-13.2),U*.45,U*.3,s*.25,0,6.283);g.fill()}g.beginPath();g.moveTo(...P(-.9,-12));g.quadraticCurveTo(...P(0,-11.4),...P(.9,-12));g.quadraticCurveTo(...P(0,-11.8),...P(-.9,-12));g.fill();
 g.strokeStyle='#6a5244';g.lineWidth=U*.22;g.beginPath();g.moveTo(...P(-1.4,-13.8));g.quadraticCurveTo(...P(0,-13.3),...P(1.4,-13.8));g.stroke();
 // heart socket
 g.fillStyle='#0a0606';g.beginPath();g.ellipse(...P(0,-8.6),U*1,U*1.2,0,0,6.283);g.fill();
 // near foliage on the shoulders
 leaf(-4.4,-13.4,1.9,10,T1);leaf(4.6,-13.6,1.9,10,T3);
 SKBSPR={c,OX,OY,U,AL,AR};return SKBSPR}
// cast poses: [left arm, right arm] rotation (rad) during wind-up (w) and right after the strike (s); lean = body tilt
const SKBP=[{w:[1.9,-1.5],s:[-.35,.45],T:1.1,lean:.1},{w:[1.3,-1.1],s:[1.5,-1.3],T:1.3,lean:-.04},{w:[.9,.9],s:[-.7,-1],T:1.2,lean:.12},{w:[.9,-.35],s:[1.1,-.6],T:.8,lean:0}];
function skfBossPose(e,t){const now=performance.now()/1000,P=e.skA!=null?SKBP[e.skA]:null,dt=P?now-(e.skS||0):99;let L=Math.sin(t*1.1)*.06,R=Math.sin(t*1.1+1)*.06,lean=0,sq=0,ph=0;
 if(P&&dt<P.T+1){if(dt<P.T){const q=Math.min(1,dt/(P.T*.7)),k=q*q*(3-2*q);L+=P.w[0]*k;R+=P.w[1]*k;lean=-P.lean*k*.5;ph=1;if(e.skA===2){L+=Math.sin(dt*30)*.03;R+=Math.sin(dt*30)*.03}}
  else{const q=(dt-P.T),k=q<.12?q/.12:Math.max(0,1-(q-.12)/.85);const a=k*k*(3-2*k);L+=P.s[0]*a;R+=P.s[1]*a;lean=P.lean*a;sq=q<.25?Math.sin(q/.25*Math.PI)*.06:0;ph=2}}
 return{L,R,lean,sq,ph,dt,P}}
function skfBossDraw(e,t){const z=TZ(),X=sx(e.x),Y=sy(e.y)+.35*z;if(X<-z*20||X>cw+z*20||Y<-z*3||Y>ch+z*26)return;const B=skfBossSpr(),k=z/B.U,cast=Math.max(0,e.skfCast||0),po=skfBossPose(e,t);
 ctx.fillStyle='rgba(0,0,0,.4)';ctx.beginPath();ctx.ellipse(X,Y,z*8,z*2.4,0,0,6.283);ctx.fill();
 // casting circle under the boss while it gathers power
 if(po.ph===1){const q=Math.min(1,po.dt/po.P.T);ctx.save();ctx.globalCompositeOperation='lighter';ctx.translate(X,Y);ctx.scale(1,.5);const col=['120,255,200','210,150,255','190,255,120','255,230,120'][e.skA];for(const[r,w,d]of[[9,3,1],[7.2,2,-1],[5,2,1]]){ctx.strokeStyle=`rgba(${col},${.25+.45*q})`;ctx.lineWidth=w;ctx.beginPath();ctx.arc(0,0,z*r*(.6+.4*q),0,6.283);ctx.stroke();ctx.save();ctx.rotate(t*d*1.4);ctx.fillStyle=`rgba(${col},${.5*q})`;ctx.font=`bold ${z*1.1}px "Noto Serif TC",serif`;ctx.textAlign='center';ctx.textBaseline='middle';for(let i=0;i<8;i++){const a=i/8*6.283;ctx.fillText('林木森古靈星根葉'[i],Math.cos(a)*z*r*.86,Math.sin(a)*z*r*.86)}ctx.restore()}ctx.restore()}
 const sl=e.lunge>0?(PL.x-e.x)*.08*z:0,br=Math.sin(t*1.2)*z*.12;ctx.save();ctx.translate(X+sl,Y);ctx.rotate(po.lean);ctx.scale(1+po.sq,1-po.sq);ctx.translate(-X-sl,-Y);
 const ox=X-B.OX*k+sl,oy=Y-B.OY*k+br;
 for(const[A,ang,px]of[[B.AL,po.L,-3.2],[B.AR,po.R,3.2]]){const sxp=X+sl+px*z,syp=Y+br-11*z;ctx.save();ctx.translate(sxp,syp);ctx.rotate(ang);ctx.translate(-sxp,-syp);ctx.drawImage(A,ox,oy,A.width*k,A.height*k);ctx.restore()}
 ctx.drawImage(B.c,ox,oy,B.c.width*k,B.c.height*k);
 const P=(x,y)=>[X+sl+x*z,Y+br+y*z];ctx.globalCompositeOperation='lighter';
 const hp=.6+.4*Math.sin(t*3)+cast+(po.ph===1?Math.min(1,po.dt/po.P.T)*1.2:0);const[hx,hy]=P(0,-8.6);stGlow(hx,hy,z*(2.4+cast*2+(po.ph===1?2:0)),'rgba(120,255,220,1)',Math.min(1,.55*hp));stGlow(hx,hy,z*.9,'rgba(255,255,255,1)',.95);
 for(let i=0;i<6;i++){const a=t*.8+i*1.047;ctx.strokeStyle=`rgba(140,255,220,${.35+.25*Math.sin(t*2+i)})`;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(hx,hy);ctx.quadraticCurveTo(hx+Math.cos(a)*z*1.6,hy+Math.sin(a)*z*2,hx+Math.cos(a+.4)*z*2.6,hy+Math.sin(a+.4)*z*3.4);ctx.stroke()}
 for(const s of[-1,1]){const[ex,ey]=P(s*.75,-13.2);stGlow(ex,ey,z*(.7+cast+(po.ph?1:0)),'rgba(150,255,200,1)',.95);stGlow(ex,ey,z*.25,'#ffffff',1)}
 if(e.skfIn&&!(e.stun>0)){const[mx,my]=P(0,-11.9);stGlow(mx,my,z*(.6+(po.ph===1?.8:0)),'rgba(120,255,200,1)',.5+.3*Math.sin(t*6))}
 // gathering power: motes stream into the heart; the hands glow
 if(po.ph===1){const q=Math.min(1,po.dt/po.P.T);for(let i=0;i<22;i++){const a=i*2.4+t*.5,d=(1-((t*.9+i/22)%1))*z*12,x=hx+Math.cos(a)*d,y=hy+Math.sin(a)*d*.8;stGlow(x,y,z*.35,'rgba(170,255,230,1)',.8*q)}
  for(const[ang,px,hx2,hy2]of[[po.L,-3.2,-7.4,-5],[po.R,3.2,8.6,-8]]){const sxp=px,syp=-11,dx=hx2-sxp,dy=hy2-syp,c=Math.cos(ang),s2=Math.sin(ang),[qx,qy]=P(sxp+dx*c-dy*s2,syp+dx*s2+dy*c);stGlow(qx,qy,z*(1.2+q*1.6),e.skA===1?'rgba(210,150,255,1)':'rgba(160,255,200,1)',.5+.4*q)}
  if(e.skA===1)for(let i=0;i<10;i++){const qq=(t*.8+i/10)%1,[x,y]=P((hash2(i,7)-.5)*14,-17-qq*8);stGlow(x,y,z*.5,'rgba(220,160,255,1)',(1-qq)*.9)}}
 for(let i=0;i<14;i++){const q=(t*.12+hash2(i,4))%1,[lx,ly]=P((hash2(4,i)-.5)*18+Math.sin(t+i)*.8,-20+q*20);ctx.fillStyle=i%3?'rgba(160,255,220,.8)':'rgba(220,180,255,.8)';ctx.save();ctx.translate(lx,ly);ctx.rotate(t*2+i);ctx.fillRect(-z*.18,-z*.08,z*.36,z*.16);ctx.restore()}
 if(cast>0){e.skfCast=Math.max(0,cast-.016)}ctx.restore();
 if(e.flash>0){ctx.save();ctx.globalCompositeOperation='lighter';stGlow(X,Y-z*9,z*11,'rgba(255,255,255,1)',e.flash*2);ctx.restore()}
 if(!e.skfIn)label('หลับใหล · เข้าใกล้เพื่อปลุก',e.x,e.y-22,'#9fffd8',12,1)}
{const _df=drawFoe;drawFoe=function(e,t){if(!e.T||e.T.skf==null)return _df(e,t);const tf=ctx.getTransform();try{if(e.T.skf===9)skfBossDraw(e,t);else skfFoeDraw(e,t)}catch(err){console.error(err)}finally{ctx.setTransform(tf);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';ctx.shadowBlur=0}}}
setTimeout(()=>{if(window.__G)Object.assign(window.__G,{skfFoeDraw,skfBossSpr})},0);
