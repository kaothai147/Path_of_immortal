// ═════════════ v124 (Kao, reference art): big boss of the golden centre island ดาราจักรทองคำ — a cosmic goddess in an
// incomplete form: dark star-skin with blue/gold liquid patterns, endless white hair, broken golden halo, rivers of painted
// starlight swirling around her; her lower body is still dissolving into the cosmic tide. Grade กึ่งเทพพหุจักรวาล (21).
// Beating her is a condition for เทพแห่งพหุจักรวาล (38). She sleeps in a cocoon of light on a sanctum; returns 3 days after a kill.
const SZG_N='มหาเทพีธาราพหุจักรวาล',SZG_T='ร่างไม่สมบูรณ์';
const SZG_SK=['ธาราดาราท่วมฟ้า','วงแหวนดาวเคราะห์ถล่ม','ฮาโลทองพิพากษา','เกศาจักรวาลฟาดฟ้า','พหุจักรวาลหลอมละลาย'];
const SZG_C=['#5ad8ff','#2a6cff','#ffd36a','#fff4d6','#c48cff','#ff9ad0','#7affe0'];
const szgL=()=>clamp(Lof(37,9),1,wcap('SKY'));
let SZGSPR=null,SZGSPF=null;
// ── pre-rendered body (units: 100 = full height, origin = where the dissolving lower body meets the ground)
function szgSprite(full){if(full?SZGSPF:SZGSPR)return full?SZGSPF:SZGSPR;const U=10,W=900,H=1220,OX=450,OY=1120,mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c};
 const P=(px,py)=>[OX+px*U,OY+py*U];let sd=77;const rr=()=>(sd=(sd*16807)%2147483647)/2147483647;
 const smooth=(x,pts)=>{const n=pts.length,Q=pts.map(p=>P(...p));x.moveTo(...Q[0]);for(let i=0;i<n;i++){const p0=Q[(i-1+n)%n],p1=Q[i],p2=Q[(i+1)%n],p3=Q[(i+2)%n];x.bezierCurveTo(p1[0]+(p2[0]-p0[0])/6,p1[1]+(p2[1]-p0[1])/6,p2[0]-(p3[0]-p1[0])/6,p2[1]-(p3[1]-p1[1])/6,p2[0],p2[1])}x.closePath()};
 const TORSO=[[-1.8,-83],[-9.6,-78.6],[-8.4,-73],[-7.3,-66],[-5.5,-59],[-10.6,-49],[-10.2,-40],[-7.8,-27],[-6.8,-16],[-4,-4],[0,-1],[4.4,-4],[7.2,-16],[8.4,-27],[11,-40],[11.4,-49],[6.3,-59],[8.9,-66.5],[9.4,-73],[10.2,-78.6],[3.6,-83]];
 const limb=(x,pts,w0,w1)=>{x.lineCap='round';x.lineJoin='round';for(let i=0;i<pts.length-1;i++){x.lineWidth=(w0+(w1-w0)*i/(pts.length-2||1))*U;x.beginPath();x.moveTo(...P(...pts[i]));x.lineTo(...P(...pts[i+1]));x.stroke()}};
 const ARM1=[[-8,-77.6],[-17.5,-77.2],[-27,-80.4]],ARM2=[[9,-76],[13.2,-67],[10.6,-58]];
 // silhouette mask
 const m=mk(),M=m.getContext('2d');M.fillStyle=M.strokeStyle='#fff';M.beginPath();smooth(M,TORSO);M.fill();limb(M,ARM1,4.4,3.2);limb(M,ARM2,4,3);
 M.beginPath();M.ellipse(...P(2.6,-90.5),6*U,7.2*U,-.12,0,6.283);M.fill();M.beginPath();M.ellipse(...P(-29.4,-81),1.9*U,1.5*U,-.4,0,6.283);M.fill();
 M.lineWidth=.75*U;M.lineCap='round';for(let f=0;f<4;f++){M.beginPath();M.moveTo(...P(-30,-81.5+f*.6));M.lineTo(...P(-33.4+f*.3,-84+f*1.4));M.stroke()}M.beginPath();M.moveTo(...P(-28.5,-80));M.lineTo(...P(-30.5,-77.6));M.stroke();
 const c=mk(),x=c.getContext('2d');x.drawImage(m,0,0);x.globalCompositeOperation='source-in';
 const g=x.createLinearGradient(...P(16,-92),...P(-14,-20));g.addColorStop(0,'#5e4e68');g.addColorStop(.4,'#3a3049');g.addColorStop(1,'#1e1830');x.fillStyle=g;x.fillRect(0,0,W,H);
 x.globalCompositeOperation='source-atop';
 // suit: deep navy body-suit edged in blue and gold, also along the extended arm
 const suit=(pts,a)=>{x.globalAlpha=a;x.fillStyle='#141a52';x.beginPath();smooth(x,pts);x.fill();x.globalAlpha=1};
 suit([[-7.6,-74],[-1,-71.5],[5,-74.5],[9.6,-72.5],[8.6,-64],[6.6,-58],[10.6,-48],[10.6,-38],[8,-26],[3,-29],[-1,-33],[-7.4,-25],[-10,-38],[-9.6,-49],[-5.6,-58],[-7.6,-66]],.94);
 suit([[-11,-79.6],[-18,-79.4],[-25,-82.6],[-27.5,-79],[-20,-75.2],[-12,-75]],.9);
 x.strokeStyle='#ffcf5a';x.lineWidth=.45*U;x.beginPath();smooth(x,[[-7.6,-74],[-1,-71.5],[5,-74.5],[9.6,-72.5],[8.6,-64],[6.6,-58],[10.6,-48],[10.6,-38],[8,-26],[3,-29],[-1,-33],[-7.4,-25],[-10,-38],[-9.6,-49],[-5.6,-58],[-7.6,-66]]);x.stroke();
 for(let i=0;i<54;i++){const cx=-11+rr()*22,cy=-79+rr()*56,a=rr()*6.283,l=2.5+rr()*8,col=SZG_C[[0,1,2,0,1,3,2,6][i%8]];x.strokeStyle=col;x.globalAlpha=.5+rr()*.5;x.lineWidth=(.25+rr()*1)*U;x.lineCap='round';
  x.beginPath();x.moveTo(...P(cx,cy));x.bezierCurveTo(...P(cx+Math.cos(a)*l,cy+Math.sin(a)*l),...P(cx+Math.cos(a+1.6)*l*.8,cy+Math.sin(a+1.6)*l*.8),...P(cx+Math.cos(a+2.8)*l*.4,cy+Math.sin(a+2.8)*l*.4));x.stroke();
  if(rr()<.4){x.lineWidth=.16*U;x.strokeStyle='#fff1c8';x.globalAlpha=.8;x.stroke()}}
 x.globalAlpha=.9;for(let i=0;i<14;i++){const cx=-9+rr()*19,cy=-77+rr()*50;x.strokeStyle=i%3?'#ffcf5a':'#7ae8ff';x.lineWidth=(.25+rr()*.3)*U;x.beginPath();for(let k=0;k<36;k++){const a=k*.32,r=(.2+k*.065);const[px,py]=P(cx+Math.cos(a)*r,cy+Math.sin(a)*r);k?x.lineTo(px,py):x.moveTo(px,py)}x.stroke()}
 // shading: legs parted, bust and hip curves, light from gold side + cold rim
 x.globalAlpha=.55;x.strokeStyle='#0a0818';x.lineWidth=.6*U;x.beginPath();x.moveTo(...P(.4,-44));x.quadraticCurveTo(...P(.8,-26),...P(.2,-8));x.stroke();
 x.globalAlpha=.35;x.lineWidth=.5*U;x.beginPath();x.moveTo(...P(-4.5,-67));x.quadraticCurveTo(...P(-1,-63),...P(2.5,-66));x.moveTo(...P(3.5,-67));x.quadraticCurveTo(...P(6.5,-63.5),...P(8.6,-66.5));x.stroke();
 x.globalAlpha=1;x.globalCompositeOperation='source-atop';let lg=x.createLinearGradient(...P(13,0),...P(3,0));lg.addColorStop(0,'rgba(255,200,110,.42)');lg.addColorStop(1,'rgba(255,200,110,0)');x.fillStyle=lg;x.fillRect(0,0,W,H);
 lg=x.createLinearGradient(...P(-12,0),...P(-4,0));lg.addColorStop(0,'rgba(90,200,255,.34)');lg.addColorStop(1,'rgba(90,200,255,0)');x.fillStyle=lg;x.fillRect(0,0,W,H);
 lg=x.createLinearGradient(0,...P(0,-95).slice(1),0,P(0,-80)[1]);x.globalCompositeOperation='source-atop';
 // face
 x.fillStyle='rgba(10,6,20,.3)';x.beginPath();x.ellipse(...P(1.4,-89),3.6*U,4.4*U,-.1,0,6.283);x.fill();x.strokeStyle='rgba(255,160,190,.6)';x.lineWidth=.35*U;x.beginPath();x.moveTo(...P(.8,-85.2));x.quadraticCurveTo(...P(2,-84.4),...P(3.2,-85.3));x.stroke();
 x.strokeStyle='rgba(255,220,150,.7)';x.lineWidth=.25*U;x.beginPath();x.moveTo(...P(-.8,-91.4));x.lineTo(...P(1.2,-91));x.moveTo(...P(3,-91.2));x.lineTo(...P(5,-91.6));x.stroke();
 // gold markings on the cheek like the reference
 x.strokeStyle='#ffd46a';x.lineWidth=.3*U;x.beginPath();x.moveTo(...P(4.6,-89));x.quadraticCurveTo(...P(5.6,-86.5),...P(4.4,-84));x.stroke();
 x.globalCompositeOperation='source-over';
 // hair cap + fringe
 x.fillStyle='#f6f2fb';x.beginPath();x.ellipse(...P(3.2,-93.4),6.6*U,5*U,-.2,Math.PI*.92,Math.PI*2.12);x.fill();
 x.beginPath();x.moveTo(...P(-3.4,-92));x.quadraticCurveTo(...P(-2.4,-86),...P(-1.6,-80));x.lineTo(...P(-.4,-86.5));x.quadraticCurveTo(...P(1,-91),...P(3,-93));x.closePath();x.fill();
 x.beginPath();x.moveTo(...P(8.4,-93));x.quadraticCurveTo(...P(9.6,-86),...P(8.6,-79));x.lineTo(...P(7.4,-86));x.closePath();x.fill();
 x.fillStyle='rgba(200,225,255,.5)';for(let i=0;i<5;i++){x.beginPath();x.ellipse(...P(-.5+i*2,-95.5+Math.abs(i-2)*.5),.5*U,2.2*U,.2,0,6.283);x.fill()}
 // gold necklace + pendant
 x.strokeStyle='#ffd46a';x.lineWidth=.55*U;x.beginPath();x.moveTo(...P(-2.4,-81.4));x.quadraticCurveTo(...P(2,-75),...P(6.6,-80));x.stroke();x.lineWidth=.3*U;x.beginPath();x.moveTo(...P(2,-77.5));x.quadraticCurveTo(...P(1.2,-71),...P(3,-66.5));x.stroke();
 x.fillStyle='#fff1b0';x.beginPath();x.arc(...P(3,-66.2),.7*U,0,6.283);x.fill();
 // incomplete form: the lower body dissolves into the tide
 if(!full){x.globalCompositeOperation='destination-out';const dg=x.createLinearGradient(0,OY-32*U,0,OY-2*U);dg.addColorStop(0,'rgba(0,0,0,0)');dg.addColorStop(.5,'rgba(0,0,0,.5)');dg.addColorStop(1,'rgba(0,0,0,1)');x.fillStyle=dg;x.fillRect(0,OY-32*U,W,40*U);
 for(let i=0;i<80;i++){const px=-12+rr()*24,py=-36+rr()*32,r=(.4+rr()*1.7)*U;x.globalAlpha=.45+rr()*.55;x.beginPath();x.arc(...P(px,py),r,0,6.283);x.fill()}
 // a few holes higher up: the form is still unfinished
 for(let i=0;i<10;i++){const px=-8+rr()*17,py=-60+rr()*26;x.globalAlpha=.35+rr()*.4;x.beginPath();x.arc(...P(px,py),(.3+rr()*.8)*U,0,6.283);x.fill()}
 }x.globalAlpha=1;x.globalCompositeOperation='source-over';
 const cracks=[];if(!full)for(let i=0;i<10;i++){let px=-7+rr()*15,py=-74+rr()*48;const s=[[px,py]];for(let k=0;k<5;k++){px+=(rr()-.5)*4;py+=(rr()-.2)*4;s.push([px,py])}cracks.push(s)}
 const o={c,U,OX,OY,cracks};if(full)SZGSPF=o;else SZGSPR=o;return o}
// ── animated layers
let szx=ctx;function gDot(X,Y,r,c,a){szx.globalAlpha=a;const g=szx.createRadialGradient(X,Y,0,X,Y,r);g.addColorStop(0,'#ffffff');g.addColorStop(.25,c);g.addColorStop(1,'rgba(0,0,0,0)');szx.fillStyle=g;szx.fillRect(X-r,Y-r,r*2,r*2);szx.globalAlpha=1}
// v127 (Kao: lag while she casts): her big effects draw into one low-resolution buffer per layer and are blitted once ('lighter').
let SZQ=1;const SZBUF={};function gFull(fn){szx.save();szx.setTransform(SZQ,0,0,SZQ,0,0);fn(ctx.canvas.width,ctx.canvas.height);szx.restore()}
function szBuf(L){const W=ctx.canvas.width,H=ctx.canvas.height,k=Math.min(.5,760/Math.max(W,H));let b=SZBUF[L];if(!b){const c=document.createElement('canvas');b=SZBUF[L]={c,g:c.getContext('2d')}}
 const w=Math.max(1,Math.round(W*k)),h=Math.max(1,Math.round(H*k));if(b.c.width!==w||b.c.height!==h){b.c.width=w;b.c.height=h}else{b.g.setTransform(1,0,0,1,0,0);b.g.clearRect(0,0,w,h)}b.k=w/W;return b}
function szFx(o){const L=o.layer;o.layer='z'+L;fxAdd(o);const P=SC.__szp||(SC.__szp={});let px=P[L];if(!px||!SC.fx.includes(px)){px=P[L]={layer:L,T:1e9,x:PL.x,y:PL.y,t:0,draw(){
  const kids=SC.fx.filter(f=>f.layer==='z'+L&&f.t>=0);if(!SC.fx.some(f=>f.layer==='z'+L)){px.T=0;return}if(!kids.length)return;
  const b=szBuf(L),M=ctx.getTransform(),k=b.k,old=szx;SZQ=k;szx=b.g;
  try{for(const f of kids){szx.setTransform(k*M.a,k*M.b,k*M.c,k*M.d,k*M.e,k*M.f);szx.globalAlpha=1;szx.globalCompositeOperation='source-over';szx.lineCap='butt';szx.setLineDash([]);try{f.draw(f,Math.min(1,f.t/f.T),performance.now()/1000)}catch(e){console.error(e)}}}
  finally{szx=old;SZQ=1}
  ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;ctx.globalCompositeOperation='lighter';ctx.imageSmoothingEnabled=true;ctx.drawImage(b.c,0,0,ctx.canvas.width,ctx.canvas.height);ctx.restore()}};fxAdd(px)}return o}
// the sky goddess behind the world: rendered once, then one drawImage per frame
let SZGG=null;function szgGiant(){if(SZGG)return SZGG;if(!szgSprite())return null;const u=3,c=document.createElement('canvas');c.width=760;c.height=520;const old=szx;szx=c.getContext('2d');
 try{szgDrawFigure(380,470,u,1.3,.6,1,1)}catch(e){console.error(e)}finally{szx=old}SZGG={c,u,X:380,Y:470};return SZGG}
function szgRibbon(X,Y,u,i,t,front,al){const n=30,ph=i*1.7,side=i%2?1:-1,len=(62+(i*13)%34)*u,base=[X+((i*7)%9-4)*u,Y-(10+(i*5)%14)*u],
  a0=(front?.35:-.35)+side*(.9+((i*3)%5)*.18)+Math.sin(t*.35+ph)*.25,dir=[Math.cos(a0)*side,Math.sin(a0)*.55-.25],perp=[-dir[1],dir[0]],w0=(3.8+(i%4)*1.3)*u,amp=(9+(i%3)*6)*u;
 const L=[],R2=[];for(let k=0;k<=n;k++){const s=k/n,wav=Math.sin(s*5.2+t*1.4+ph)*amp*s+Math.sin(s*11+t*2.3+ph*2)*amp*.18*s,
  px=base[0]+dir[0]*len*s+perp[0]*wav+Math.sin(s*3+ph)*side*s*s*24*u,py=base[1]+dir[1]*len*s+perp[1]*wav-s*s*(18+(i%5)*6)*u*(i%3?1:-.5),w=w0*(1-s*.85)*(.7+.3*Math.sin(s*7+t*2+ph));
  const nx=perp[0],ny=perp[1];L.push([px+nx*w,py+ny*w]);R2.push([px-nx*w,py-ny*w])}
 const c1=SZG_C[i%SZG_C.length],c2=SZG_C[(i+2)%SZG_C.length],g=szx.createLinearGradient(base[0],base[1],L[n][0],L[n][1]);g.addColorStop(0,c1);g.addColorStop(.5,c2);g.addColorStop(1,'rgba(255,255,255,0)');
 szx.globalAlpha=al*.92;szx.fillStyle=g;szx.beginPath();szx.moveTo(...L[0]);for(const p of L)szx.lineTo(...p);for(let k=n;k>=0;k--)szx.lineTo(...R2[k]);szx.closePath();szx.fill();
 szx.globalAlpha=al*.9;szx.strokeStyle='rgba(255,250,235,.85)';szx.lineWidth=Math.max(1,u*.35);szx.beginPath();szx.moveTo(...L[0]);for(const p of L)szx.lineTo(...p);szx.stroke();
 szx.globalCompositeOperation='lighter';for(let k=2;k<n;k+=3){const p=L[k],q=(t*.7+k*.13+i*.31)%1;szx.globalAlpha=al*.6*(1-q);szx.fillStyle=k%2?'#ffe8a8':'#bff6ff';szx.fillRect(p[0]+(R2[k][0]-p[0])*q,p[1]+(R2[k][1]-p[1])*q,Math.max(1,u*.4),Math.max(1,u*.4))}szx.globalCompositeOperation='source-over';szx.globalAlpha=1}
function szgHair(X,Y,u,t,front,K){const hx=X+3*u,hy=Y-93*u,n=front?10:46;szx.lineCap='round';
 for(let i=0;i<n;i++){const q=i/n,len=(48+((i*37)%50))*u*(front?.6:1),base=front?1.1+q*.4:.45+q*1.05,ph=i*.9,A=(5+((i*13)%7))*u;szx.beginPath();let px=hx+(q-.4)*8*u,py=hy+(q-.5)*4*u;const x0=px,y0=py;szx.moveTo(px,py);
  for(let k=1;k<=14;k++){const s=k/14,ang=base-s*(.35+.25*Math.sin(ph))+Math.sin(t*1.1+ph+s*3)*.3*s+K*.25*s,step=len/14;px+=Math.cos(ang)*step;py+=Math.sin(ang)*step*.7+Math.sin(t*1.3+ph+s*5)*A*.12;szx.lineTo(px,py)}
  const g=szx.createLinearGradient(x0,y0,px,py);g.addColorStop(0,'#fbf8ff');g.addColorStop(.5,q<.45?'#fff3d4':'#eaf6ff');g.addColorStop(.85,i%3?'rgba(160,225,255,.5)':'rgba(255,214,130,.5)');g.addColorStop(1,'rgba(160,225,255,0)');
  if(!front&&i%4===0){szx.save();szx.globalCompositeOperation='lighter';szx.globalAlpha=.14;szx.lineWidth=5*u;szx.strokeStyle='#cfe8ff';szx.stroke();szx.restore()}
  szx.strokeStyle=g;szx.lineWidth=(front?1.1:1.5+((i*7)%3)*.6)*u;szx.globalAlpha=.85;szx.stroke()}szx.globalAlpha=1}
function szgHalo(X,Y,u,t,K){const cx=X+3*u,cy=Y-97*u,r=12*u;szx.save();szx.translate(cx,cy);szx.rotate(Math.sin(t*.3)*.15);szx.globalCompositeOperation='lighter';gDot(0,0,r*2.2,'#ffcc55',.25+.15*K);
 szx.strokeStyle='#ffd46a';szx.lineCap='round';for(let s=0;s<5;s++){const a0=s/5*6.283+t*.25,a1=a0+1.05;szx.lineWidth=u*1.3;szx.beginPath();szx.ellipse(0,0,r,r*.42,0,a0,a1);szx.stroke()}
 szx.lineWidth=u*.7;for(const d of[-1,1]){szx.beginPath();szx.moveTo(d*r*.55,-r*.2);szx.quadraticCurveTo(d*r*.9,-r*1.2,d*r*.5,-r*1.6);szx.stroke();gDot(d*r*.5,-r*1.6,u*1.6,'#fff1b0',.8)}
 szx.globalCompositeOperation='source-over';szx.restore()}
function szgPlanet(X,Y,R,t,ring,c1,c2,al){szx.save();szx.globalAlpha=al;const g=szx.createRadialGradient(X-R*.35,Y-R*.35,R*.1,X,Y,R);g.addColorStop(0,c1);g.addColorStop(1,c2);szx.fillStyle=g;szx.beginPath();szx.arc(X,Y,R,0,6.283);szx.fill();
 szx.save();szx.beginPath();szx.arc(X,Y,R,0,6.283);szx.clip();szx.globalAlpha=al*.35;for(let i=-3;i<=3;i++){szx.fillStyle=i%2?'#fff2c0':'#a05a20';szx.fillRect(X-R,Y+i*R*.28+Math.sin(t+i)*R*.05,R*2,R*.1)}szx.restore();
 if(ring){szx.globalAlpha=al*.8;szx.strokeStyle='#ffe0a0';szx.lineWidth=Math.max(1,R*.08);szx.beginPath();szx.ellipse(X,Y,R*2.1,R*.5,-.25,0,6.283);szx.stroke();szx.strokeStyle='rgba(255,200,120,.5)';szx.lineWidth=Math.max(1,R*.2);szx.beginPath();szx.ellipse(X,Y,R*1.7,R*.4,-.25,0,6.283);szx.stroke()}szx.restore()}
function szgDrawFigure(X,Y,u,t,K,al,face,full){const SP=szgSprite(full),k=u/SP.U;szx.save();szx.translate(X,Y);szx.scale(face,1);szx.translate(-X,-Y);
 {szx.save();szx.globalCompositeOperation='lighter';const ng=szx.createRadialGradient(X,Y-55*u,4*u,X,Y-55*u,70*u);ng.addColorStop(0,`rgba(255,226,160,${.35*al})`);ng.addColorStop(.35,`rgba(70,120,255,${.25*al})`);ng.addColorStop(.7,`rgba(150,80,220,${.12*al})`);ng.addColorStop(1,'rgba(0,0,0,0)');szx.fillStyle=ng;szx.fillRect(X-75*u,Y-130*u,150*u,140*u);szx.restore()}
 // great ringed planet behind her
 szgPlanet(X+26*u,Y-62*u,30*u,t*.2,1,'#ffe6a8','#7a3a14',.45*al);
 for(let i=0;i<8;i++)szgRibbon(X,Y,u,i,t,0,al);szgHair(X,Y,u,t,0,K);szgHalo(X,Y,u,t,K);
 szx.globalAlpha=al;const fl=.9+.1*Math.sin(t*5);szx.drawImage(SP.c,X-SP.OX*k,Y-SP.OY*k,SP.c.width*k,SP.c.height*k);
 // cracks of light + flakes leaving the unfinished body
 szx.globalCompositeOperation='lighter';for(const s of SP.cracks){szx.strokeStyle=`rgba(255,236,190,${(.35+.4*Math.abs(Math.sin(t*2+s[0][0])))*al*fl})`;szx.lineWidth=Math.max(1,u*.35);szx.beginPath();s.forEach((p,i)=>{const px=X+p[0]*u,py=Y+p[1]*u;i?szx.lineTo(px,py):szx.moveTo(px,py)});szx.stroke()}
 for(let i=0;i<26;i++){const q=(t*.25+i/26)%1,px=X+(Math.sin(i*2.7)*9+Math.sin(t+i)*2)*u+q*(i%2?14:-10)*u,py=Y-(8+(i*3)%22)*u-q*30*u;szx.globalAlpha=al*(1-q)*.85;szx.fillStyle=i%3?'#ffe4a0':'#9ff0ff';szx.fillRect(px,py,u*.9*(1-q*.5),u*.9*(1-q*.5))}
 // eyes
 gDot(X+.1*u,Y-90*u,u*1.4*(1+K*.6),'#ffd040',.95*al);gDot(X+3.4*u,Y-90.5*u,u*1.4*(1+K*.6),'#ffd040',.95*al);
 // the open hand gathers light when she casts
 if(K>0){gDot(X-30*u,Y-80*u,u*(4+K*10),'#9ff0ff',.6*K*al);gDot(X-30*u,Y-80*u,u*(2+K*4),'#ffffff',.8*K*al)}
 szx.globalCompositeOperation='source-over';szx.globalAlpha=1;
 for(let i=8;i<14;i++)szgRibbon(X,Y,u,i,t,1,al);szgHair(X,Y,u,t,1,K);
 // small ringed worlds orbiting her
 for(let i=0;i<3;i++){const a=t*.4+i*2.09,px=X+Math.cos(a)*34*u,py=Y-48*u+Math.sin(a)*12*u;szgPlanet(px,py,(2.6+i)*u,t,i!==1,['#bff6ff','#ffd6f0','#fff0b0'][i],['#2a4cff','#8a2a9a','#b06a10'][i],al*(Math.sin(a)>-.2?1:.55))}
 szx.restore()}
function szgDraw(e,t){const z=TZ(),X=sx(e.x),Y=sy(e.y),HT=z*22,u=HT/100;if(X<-HT*1.4||X>cw+HT*1.4||Y<-z*4||Y>ch+HT*1.5)return;
 const bob=Math.sin(t*1.2)*u*1.4,K=(e.szgS!=null&&e.szgS<1)?1-e.szgS:0,face=PL.x>e.x?-1:1;
 ctx.save();ctx.globalCompositeOperation='lighter';glowDot(X,Y-30*u,HT*.75,'#3a6cff',.22);glowDot(X,Y-6*u,HT*.45,'#ffcc66',.2);ctx.strokeStyle='rgba(255,220,140,.6)';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(X,Y,HT*.32,HT*.1,0,0,6.283);ctx.stroke();ctx.restore();
 szgDrawFigure(X,Y-4*u+bob,u,t,K,1,face);
 if(!e.dead){const top=e.y-23;hpBar(e.x,top-.05,e.hp/e.mhp,'#ffd36a',110);label(`☠ ${SZG_N} (${SZG_T}) · ${rShort(e.r,e.s)} · ${GRD[e.gg]?GRD[e.gg].n:''}`,e.x,top-.12,'#fff1c8',13)}}
{const _df=drawFoe;drawFoe=function(e,t){if(!e.T||!e.T.szg)return _df.apply(this,arguments);const tf=ctx.getTransform();try{szgDraw(e,t)}catch(err){console.error(err)}finally{ctx.setTransform(tf);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'}}}
// ── sanctum on the golden island: a floating dais with the goddess asleep in a cocoon of light
function szgSpot(sc){const D=S.W.SKY;if(!D.szgp){const c=SKI[5],p=nearWalk(sc,c.x,c.y-60);D.szgp={x:Math.round(p.x)+.5,y:Math.round(p.y)+.5}}return D.szgp}
const szgReady=()=>!S.szGodT||S.day>=S.szGodT;
function szgAltDraw(o,t){const z=TZ(),X=sx(o.x),Y=sy(o.y);if(X<-z*30||X>cw+z*30||Y<-z*30||Y>ch+z*10)return;ctx.save();
 ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(X,Y+z*.6,z*7,z*2.2,0,0,6.283);ctx.fill();
 const g=ctx.createRadialGradient(X,Y,z,X,Y,z*6.5);g.addColorStop(0,'#fff1c0');g.addColorStop(.4,'#ffc85a');g.addColorStop(1,'#6a3a10');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(X,Y,z*6.5,z*2,0,0,6.283);ctx.fill();
 ctx.globalCompositeOperation='lighter';ctx.strokeStyle='rgba(120,220,255,.8)';ctx.lineWidth=2;for(let i=0;i<3;i++){ctx.beginPath();ctx.ellipse(X,Y,z*(4+i*1.1),z*(1.25+i*.33),0,t*.4*(i%2?-1:1),t*.4*(i%2?-1:1)+5);ctx.stroke()}
 const busy=SC.foes&&SC.foes.some(e=>e.T&&e.T.szg&&!e.dead);
 if(!busy&&szgReady()){const u=z*9/100;ctx.globalCompositeOperation='source-over';szgDrawFigure(X,Y-z*1.2+Math.sin(t)*z*.3,u,t*.5,0,.45,1);ctx.globalCompositeOperation='lighter';glowDot(X,Y-z*5,z*7,'#fff1c0',.3+.1*Math.sin(t*1.5));
  for(let i=0;i<5;i++){ctx.strokeStyle=`rgba(255,240,200,${.35})`;ctx.lineWidth=z*.25;ctx.beginPath();ctx.ellipse(X,Y-z*5,z*(3.2+Math.sin(t+i)*.4),z*6,i*.6+t*.2,0,6.283);ctx.stroke()}}
 ctx.restore()}
function openSzg(){const busy=SC.foes.some(e=>e.T&&e.T.szg&&!e.dead);let h=headH('天',`แท่นหลับใหลของ${SZG_N}`,`ดาราจักรทองคำ · ขั้น${GRD[21].n}`,'#ffd36a');
 if(busy)h+='<p>นางตื่นแล้ว!</p>';else if(!szgReady())h+=`<p>รังไหมแสงว่างเปล่า สายธารดาราค่อย ๆ รวมตัวขึ้นใหม่ · อีก ${S.szGodT-S.day} วันนางจะกลับมา</p>`;
 else h+=`<p>ในรังไหมแสงสีทอง เทพีผู้ร่างกายยังก่อตัวไม่สมบูรณ์กำลังหลับใหล ผมสีขาวไหลเป็นสายธารไปทั่วห้วงดารา ร่างท่อนล่างยังละลายอยู่ในกระแสจักรวาล</p><p class="note">${S.szGod?'เคยปราบแล้ว '+S.szGod+' ครั้ง · ':''}ปราบนางเป็นเงื่อนไขหนึ่งของขอบเขต${REALM[38].n}</p><button class="go" data-a="szgwake">เข้าสู่ลานเทพี</button>`;modal(h)}
{const _ax=actX;actX=function(k,v){if(k==='szgwake'){szgWake();return true}if(k==='mxd'&&v==='szg'&&!window.MX_MAIN){szgTest();return true}return _ax.apply(this,arguments)}}
{const _r=refreshWorldObjsOf;refreshWorldObjsOf=function(sc){const r=_r.apply(this,arguments);try{if(sc&&sc.objs&&sc.kind==='world'&&sc.w==='SKY'&&S.W.SKY){const p=szgSpot(sc);sc.objs=sc.objs.filter(o=>o.k!=='szgd');sc.objs.push({k:'szgd',x:p.x,y:p.y,r:4,mc:'#ffd36a',lab:'แท่นหลับใหลแห่งเทพี',use:openSzg,draw:szgAltDraw})}}catch(e){console.error(e)}return r}}
function szgWake(){closeModal&&closeModal();if(SC.w!=='SKY'||SC.foes.some(e=>e.T&&e.T.szg&&!e.dead)||!szgReady())return;const p=szgSpot(SC),B=nearWalk(SC,p.x,p.y-3);
 const e=mkFoe(szgL(),'SKY',B.x,B.y,{boss:1,T:{n:SZG_N,sp:'man',hum:1,pal:['#221c34','#ffd36a'],hp:4,at:1.8,df:1.7,szg:1},name:SZG_N});e.mhp*=3;e.hp=e.mhp;e.gg=21;e.mxtg=21;e.aggro=true;e.szgS=3.5;e.szgI=-1;if(e.spd)e.spd*=.55;SC.foes.push(e);
 banner(SZG_N,`${SZG_T} · ตื่นจากห้วงหลับ`,'#ffd36a',3.4,1);shake(16);dsFlash(.8,.8,'255,230,170');sparks(B.x,B.y-6,'#ffe8a0',120,1,9);sparks(B.x,B.y-6,'#7ae8ff',80,1,8);szgPaint(2.2,.5)}
{const _kf=killFoe;killFoe=function(e){const b=e&&e.T&&e.T.szg&&!e.dead;const r=_kf.apply(this,arguments);try{if(b){S.szGod=(S.szGod|0)+1;S.szGodT=S.day+3;dsFlash(1.2,.9,'255,236,190');szgPaint(3,.6);banner(`ปราบ${SZG_N}`,'ร่างไม่สมบูรณ์สลายกลับสู่กระแสจักรวาล','#ffd36a',4,1);log(`ปราบ${SZG_N} (ร่างไม่สมบูรณ์)`,'gold');save()}}catch(x){console.error(x)}return r}}
{const _bd=bossDown;bossDown=function(e){if(e&&e.T&&e.T.szg){for(let i=0;i<3;i++){const c=nearWalk(SC,e.x+(i-1)*2.5,e.y+1);SC.items.push({k:'chest',x:c.x,y:c.y})}return}return _bd.apply(this,arguments)}}
{const _cc=clampCam;clampCam=function(snap){const b=SC&&SC.foes&&SC.foes.find(e=>e.T&&e.T.szg&&!e.dead);if(!b)return _cc.apply(this,arguments);const d=hyp(b.x-PL.x,b.y-PL.y);if(d>40)return _cc.apply(this,arguments);
 const k=clamp((40-d)/12,0,1),z=baseZ()*(1-.52*k);cam.z=z;const vw=cw/z,vh=ch/z,W=SC.W*TS,H=SC.H*TS;let tx=(PL.x+(b.x-PL.x)*.5*k)*TS,ty=(PL.y+(b.y-11-PL.y)*.6*k)*TS;
 tx=W<=vw?W/2:clamp(tx,vw/2,W-vw/2);ty=H<=vh?H/2:clamp(ty,vh/2,H-vh/2);if(snap){cam.x=tx;cam.y=ty}else{cam.x+=(tx-cam.x)*.2;cam.y+=(ty-cam.y)*.2}}}
// ── skills
{const _ai=foeAI;foeAI=function(e,dt){const r=_ai.apply(this,arguments);try{if(e.T&&e.T.szg&&!e.dead&&e.aggro){e.fsk=9;e.szgS-=dt;if(e.szgS<=0&&hyp(PL.x-e.x,PL.y-e.y)<26){e.szgS=4.6+Math.random()*1.6;szgCast(e)}}}catch(err){console.error(err)}return r}}
function szgCast(e){e.szgI=(e.szgI+1)%4;const ult=e.hp<e.mhp*.6&&(e.szgU=(e.szgU|0)+1)%3===0,k=ult?4:e.szgI;szgName(SZG_SK[k],ult);[szgTide,szgPlanets,szgHaloJ,szgLash,szgUlt][k](e);if(ult)e.szgS+=2.5}
function szgName(n,big){fxAdd({layer:'s',T:big?2.6:1.9,x:PL.x,y:PL.y,draw(f,p){const a=p<.12?p/.12:p>.72?(1-p)/.28:1;dsFull((W,H)=>{const fs=Math.round(Math.min(W*(big?.06:.046),H*(big?.08:.062)));ctx.globalAlpha=Math.max(0,a);ctx.textAlign='center';ctx.textBaseline='middle';
 ctx.font=`bold ${fs}px serif`;ctx.shadowColor=big?'#5ad8ff':'#ffb84a';ctx.shadowBlur=fs*.7;const g=ctx.createLinearGradient(W/2-fs*4,0,W/2+fs*4,0);g.addColorStop(0,'#9ff0ff');g.addColorStop(.5,'#fff6dc');g.addColorStop(1,'#ffd36a');ctx.fillStyle=g;ctx.fillText(n,W/2,H*.17);
 ctx.shadowBlur=0;ctx.font=`${Math.round(fs*.36)}px serif`;ctx.fillStyle='#ffe8b0';ctx.fillText(`— ${SZG_N} · ${SZG_T} —`,W/2,H*.17+fs*.95)})}})}
// full-screen painted swirl (the image's liquid colour)
function szgPaint(T,a){szFx({layer:'s',T,x:PL.x,y:PL.y,draw(f,p){const al=a*(p<.15?p/.15:1-Math.max(0,p-.4)/.6),t=f.t;gFull((W,H)=>{szx.globalCompositeOperation='lighter';for(let i=0;i<9;i++){const c=SZG_C[i%SZG_C.length];szx.strokeStyle=c;szx.globalAlpha=al*.28;szx.lineWidth=H*(.05+.03*(i%3));szx.lineCap='round';
 szx.beginPath();for(let k=0;k<=24;k++){const s=k/24,x=W*(-.1+s*1.2),y=H*(.15+i*.09)+Math.sin(s*5+t*2+i)*H*.08+Math.sin(s*11+i*2-t*3)*H*.02;k?szx.lineTo(x,y):szx.moveTo(x,y)}szx.stroke()}})}})}
function szgWarn(x,y,r,T,c,ry){fxAdd({layer:'g',T,x,y,draw(f,p){const z=TZ(),X=sx(f.x),Y=sy(f.y);ctx.save();ctx.globalCompositeOperation='lighter';ctx.strokeStyle=c||'rgba(255,214,120,.85)';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(X,Y,z*r,z*r*(ry||.45),0,0,6.283);ctx.stroke();
 ctx.fillStyle=`rgba(255,200,110,${.2*p})`;ctx.beginPath();ctx.ellipse(X,Y,z*r*p,z*r*(ry||.45)*p,0,0,6.283);ctx.fill();ctx.restore()}})}
function szgSplash(x,y,s){shock(x,y,'#ffffff',2.2*s,.4,0,6);shock(x,y,'#ffd36a',3.6*s,.6,0,6);shock(x,y,'#5ad8ff',5.5*s,.9,.05,4);sparks(x,y,'#ffe8a0',30,1,7);sparks(x,y,'#7ae8ff',24,1,6);pillar(x,y,'#ffd36a',.5,1.6,0)}
// 1) three painted tidal waves sweep out from her; each wave leaves one gap to slip through
function szgTide(e){const a0=Math.atan2(PL.y-e.y,PL.x-e.x);for(let w=0;w<3;w++){const d0=.9+w*.7,gap=a0+(Math.random()-.5)*1.2;
 szFx({layer:'s',T:d0+2.6,x:e.x,y:e.y-2,hit:0,draw(f){const t=f.t-d0,z=TZ(),X=sx(f.x),Y=sy(f.y);szx.save();szx.globalCompositeOperation='lighter';
  if(t<0){if(w===0){const p=f.t/d0;szx.strokeStyle=`rgba(120,220,255,${.3+.4*p})`;szx.lineWidth=2;szx.setLineDash([z,z*.6]);szx.beginPath();szx.ellipse(X,Y,z*24,z*24*.5,0,a0-1.2,a0+1.2);szx.stroke();szx.setLineDash([])}szx.restore();return}
  const r=t*11,al=t>2?Math.max(0,(2.6-t)/.6):1;for(let b=0;b<6;b++){const rr=r-b*.85;if(rr<=0)continue;szx.strokeStyle=SZG_C[(b+w)%SZG_C.length];szx.globalAlpha=al*(.75-b*.12);szx.lineWidth=z*(3.4-b*.45);
   szx.beginPath();const segs=[[a0-1.25,gap-.24],[gap+.24,a0+1.25]];for(const[s0,s1]of segs){if(s1<=s0)continue;szx.moveTo(X+Math.cos(s0)*z*rr,Y+Math.sin(s0)*z*rr*.5);for(let a=s0;a<=s1;a+=.05)szx.lineTo(X+Math.cos(a)*z*rr+Math.sin(a*9+t*8)*z*.3,Y+Math.sin(a)*z*rr*.5)}szx.stroke()}
  for(let i=0;i<14;i++){const a=a0-1.2+i/13*2.4;if(Math.abs(a-gap)<.24)continue;gDot(X+Math.cos(a)*z*r,Y+Math.sin(a)*z*r*.5-z*.6,z*.9,i%2?'#ffe8a0':'#9ff0ff',.5*al)}
  szx.restore();if(!f.hit&&t<2.2){const dx=PL.x-f.x,dy=(PL.y-f.y)/.5,d=hyp(dx,dy),a=Math.atan2(PL.y-f.y,PL.x-f.x);let da=Math.abs(((a-a0+Math.PI*3)%(Math.PI*2))-Math.PI);if(Math.abs(d-r)<1.9&&da<1.25&&Math.abs(((a-gap+Math.PI*3)%(Math.PI*2))-Math.PI)>.24){f.hit=1;hurtMe(e,1.5);shake(6)}}}})}
 shake(8);szgPaint(1.4,.35)}
// 2) ringed planets fall from the sky onto her prey
function szgPlanets(e){const n=6+Math.floor(Math.random()*3);for(let i=0;i<n;i++){const x=PL.x+(i?(Math.random()-.5)*12:0),y=PL.y+(i?(Math.random()-.5)*8:0),d=.14*i,T=1.4,R0=2.8,col=i%3;
 szgWarn(x,y,R0,T+d,'rgba(255,214,120,.85)');
 szFx({layer:'s',T:T+d+.1,x,y,draw(f){if(f.t<d)return;const z=TZ(),p=Math.min(1,(f.t-d)/T),q=p*p,X=sx(f.x),Y=sy(f.y),hx=X+z*(12-12*q),hy=Y-z*(30-30*q),R=z*(1.6+1.7*q);szx.save();szx.globalCompositeOperation='lighter';
  const g=szx.createLinearGradient(hx+z*10,hy-z*25,hx,hy);g.addColorStop(0,'rgba(255,220,140,0)');g.addColorStop(1,'rgba(255,240,200,.8)');szx.strokeStyle=g;szx.lineWidth=R*1.4;szx.lineCap='round';szx.beginPath();szx.moveTo(hx+z*6*(1-q*.5),hy-z*14*(1-q*.5));szx.lineTo(hx,hy);szx.stroke();szx.restore();
  szgPlanet(hx,hy,R,performance.now()/1000,1,['#fff0b0','#bff6ff','#ffd6f0'][col],['#b06a10','#2a4cff','#8a2a9a'][col],1)}});
 setTimeout(()=>{if(!SC||e.dead)return;szgSplash(x,y,1.9);szgCrater(x,y,R0);shake(9);if(hyp(PL.x-x,PL.y-y)<R0)hurtMe(e,1.7)},(T+d)*1000)}}
// 3) the golden halo grows over the land and judges it with a spiral of light pillars
function szgHaloJ(e){const cx=PL.x,cy=PL.y,N=14;szFx({layer:'s',T:3.6,x:cx,y:cy,draw(f){const z=TZ(),X=sx(f.x),Y=sy(f.y)-z*14,t=f.t,s=Math.min(1,t/.8),al=t>3?(3.6-t)/.6:1;szx.save();szx.globalCompositeOperation='lighter';szx.translate(X,Y);szx.rotate(t*.6);
  gDot(0,0,z*8*s,'#ffcc55',.3*al);szx.strokeStyle=`rgba(255,212,106,${.9*al})`;szx.lineWidth=z*.6;for(let k=0;k<6;k++){const a=k/6*6.283;szx.beginPath();szx.ellipse(0,0,z*9*s,z*3.6*s,0,a,a+.8);szx.stroke()}szx.restore()}});
 for(let i=0;i<N;i++){const a=i*.9,r=9-i*.6,x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r*.6,d=.8+i*.13;szgWarn(x,y,1.9,d,'rgba(255,236,170,.9)');
  setTimeout(()=>{if(!SC||e.dead)return;szFx({layer:'a',T:.7,x,y,draw(f,p){const z=TZ(),X=sx(f.x),Y=sy(f.y),w=z*.85*(1-p*.5),h=z*24;szx.save();szx.globalCompositeOperation='lighter';const g=szx.createLinearGradient(0,Y-h,0,Y);g.addColorStop(0,'rgba(255,230,160,0)');g.addColorStop(.7,`rgba(255,220,140,${.8*(1-p)})`);g.addColorStop(1,`rgba(255,255,255,${1-p})`);szx.fillStyle=g;szx.fillRect(X-w,Y-h,w*2,h);gDot(X,Y,z*3,'#fff1b0',.9*(1-p));szx.restore()}});
   shock(x,y,'#ffd36a',2.4,.4,0,4);if(hyp(PL.x-x,PL.y-y)<1.9)hurtMe(e,1.2)},d*1000)}
 shake(5)}
// 4) her endless hair lashes across the land
function szgLash(e){const hx=e.x+.2,hy=e.y-9,base=Math.atan2(PL.y-hy,PL.x-hx);for(let i=0;i<9;i++){const a=base+(i-4)*.2,d=.2*i,L=30,ex=hx+Math.cos(a)*L,ey=hy+Math.sin(a)*L;
 szFx({layer:'s',T:d+1.6,x:hx,y:hy,hit:0,draw(f){const t=f.t-d,z=TZ(),X=sx(f.x),Y=sy(f.y),EX=sx(ex),EY=sy(ey);szx.save();szx.globalCompositeOperation='lighter';szx.lineCap='round';
  if(t<.75){szx.strokeStyle=`rgba(255,240,220,${.2+.5*Math.max(0,t)/.75})`;szx.lineWidth=1.5;szx.setLineDash([z*.7,z*.5]);szx.beginPath();szx.moveTo(X,Y);szx.lineTo(EX,EY);szx.stroke();szx.setLineDash([]);szx.restore();return}
  const q=Math.min(1,(t-.75)/.18),al=t>1.2?Math.max(0,(1.6-t)/.4):1;for(const[lw,c]of[[z*5,`rgba(120,200,255,${.22*al})`],[z*2.6,`rgba(140,220,255,${.4*al})`],[z*1.4,`rgba(255,244,220,${.9*al})`],[z*.5,`rgba(255,255,255,${al})`]]){szx.strokeStyle=c;szx.lineWidth=lw;szx.beginPath();
   for(let k=0;k<=20;k++){const s=k/20*q,px=lerp(X,EX,s)+Math.sin(s*12+t*20+i)*z*.8*(1-s),py=lerp(Y,EY,s)+Math.cos(s*9+t*16)*z*.5;k?szx.lineTo(px,py):szx.moveTo(px,py)}szx.stroke()}
  if(q>=1&&!f.b){f.b=1;for(let k=1;k<=6;k++){const s2=k/6;sparks(lerp(hx,ex,s2),lerp(hy,ey,s2),k%2?'#fff4d6':'#9ff0ff',8,1,5)}shock(ex,ey,'#fff4d6',3,.5,0,5);shake(5)}
  if(!f.hit&&q>=.6&&t<1.2&&segD(PL.x,PL.y-.5,hx,hy,ex,ey)<1.5){f.hit=1;hurtMe(e,1.3)}szx.restore()}})}}
// 5) ultimate: the multiverse melts — the whole view floods with liquid colour, a whirlpool drags you to her, three golden
// lotuses are the only calm places when the tide explodes
function szgUlt(e){const lot=[];for(let i=0;i<3;i++){const a=Math.random()*6.283,r=7+Math.random()*6;const p=nearWalk(SC,e.x+Math.cos(a)*r,e.y+Math.sin(a)*r*.7);lot.push(p)}
 szgPaint(4.2,.75);dsFlash(.5,.6,'160,230,255');shake(10);
 szFx({layer:'g',T:4.2,x:e.x,y:e.y,draw(f){const z=TZ(),X=sx(f.x),Y=sy(f.y),t=f.t,al=t>3.6?(4.2-t)/.6:Math.min(1,t/.5);szx.save();szx.globalCompositeOperation='lighter';
  for(let arm=0;arm<6;arm++){szx.strokeStyle=SZG_C[arm%SZG_C.length];szx.globalAlpha=.55*al;szx.lineWidth=z*(1.4-arm*.12);szx.beginPath();for(let k=0;k<=60;k++){const s=k/60,a=arm/6*6.283+s*7-t*2.6,r=s*22;const px=X+Math.cos(a)*z*r,py=Y+Math.sin(a)*z*r*.48;k?szx.lineTo(px,py):szx.moveTo(px,py)}szx.stroke()}
  for(const p of lot){const LX=sx(p.x),LY=sy(p.y);gDot(LX,LY,z*3.4,'#ffd36a',.6*al);szx.strokeStyle=`rgba(255,236,170,${al})`;szx.lineWidth=2;szx.beginPath();szx.ellipse(LX,LY,z*2.2,z*1,0,0,6.283);szx.stroke();
   for(let k=0;k<8;k++){const a=k/8*6.283+t*.6;szx.fillStyle=`rgba(255,226,150,${.6*al})`;szx.beginPath();szx.ellipse(LX+Math.cos(a)*z*1.3,LY+Math.sin(a)*z*.55-z*.4,z*.9,z*.35,a,0,6.283);szx.fill()}}
  szx.restore();
  if(t<3.2){const dx=f.x-PL.x,dy=f.y-PL.y,d=hyp(dx,dy);if(d>2&&!lot.some(p=>hyp(PL.x-p.x,PL.y-p.y)<2.2)){const st=Math.min(.06,.012*(1+t)),nx=PL.x+dx/d*st,ny=PL.y+dy/d*st;if(canAt(SC,nx,ny,.2)){PL.x=nx;PL.y=ny}}}
  if(t>=3.2&&!f.b){f.b=1;const safe=lot.some(p=>hyp(PL.x-p.x,PL.y-p.y)<2.2);szgSplash(f.x,f.y,4);dsFlash(.9,.95,'255,244,220');shake(22);for(let i=0;i<5;i++)shock(f.x,f.y,SZG_C[i],10+i*3,1,.08*i,8);if(!safe)hurtMe(e,3.2);else floatTxt(PL.x,PL.y-1.6,'บัวทองคุ้มครอง!','#ffe08a')}}})}
// ── 38 needs her
SZRC[38].unshift([`ปราบ${SZG_N} (${SZG_T}) ที่เกาะดาราจักรทองคำ`,()=>(S.szGod|0)>0,()=>(S.szGod|0)>0?'✓':'ยังไม่ได้ปราบ']);
// ── test
function szgTest(){S.p.r=Math.max(S.p.r,37);S.p.s=9;S.mxGod=1;S.szGodT=0;const go=()=>{refreshWorldObjsOf(SC);const p=szgSpot(SC);PL.x=p.x;PL.y=p.y+12;clampCam(1)};if(SC.w!=='SKY'||SC.kind!=='world'){S.hgOpen=1;skyEnter();setTimeout(go,2500)}else go()}
{const _mp=mxPanel;mxPanel=function(){_mp.apply(this,arguments);try{const el=document.getElementById('mxdemo');if(el&&!el.querySelector('[data-a="mxd:szg"]')){const b=document.createElement('button');b.dataset.a='mxd:szg';b.textContent='女 บอสเทพีเกาะทองคำ (ทดสอบ)';b.style.cssText='font:600 13px Anuphan,sans-serif;padding:7px 10px;border-radius:8px;border:1px solid #ffd36a;background:rgba(40,30,70,.88);color:#fff4d0;text-align:left;cursor:pointer';el.appendChild(b)}}catch(e){}}}
setTimeout(()=>{if(window.__G)Object.assign(window.__G,{szgWake,szgTest,szgCast:e=>szgCast(e),szgSpot:()=>szgSpot(SC)})},1700);

// ═════ v125 (Kao: grander skills): every cast paints a nebula stage over the land; the big ones raise a sky-sized image of the
// goddess behind the world; extra spectacle per skill (giant planet overhead, halo of glyphs + final judgement pillar,
// tsunami crest, galaxy spirals during the ultimate).
function szgStage(T,a,giant){szFx({layer:'g',T,x:PL.x,y:PL.y,draw(f,p){const al=a*(p<.12?p/.12:p>.8?(1-p)/.2:1),t=f.t;gFull((W,H)=>{szx.globalCompositeOperation='lighter';
  for(let i=0;i<7;i++){const cx=W*(.1+((i*.37+t*.015)%1)*.8),cy=H*(.15+((i*.53)%1)*.7),r=Math.max(W,H)*(.18+.06*(i%3)),g=szx.createRadialGradient(cx,cy,0,cx,cy,r),c=['80,140,255','255,200,110','200,120,255','90,230,255','255,140,200'][i%5];g.addColorStop(0,`rgba(${c},${.22*al})`);g.addColorStop(1,'rgba(0,0,0,0)');szx.fillStyle=g;szx.fillRect(cx-r,cy-r,r*2,r*2)}})}});
 fxAdd({layer:'g',T,x:PL.x,y:PL.y,draw(f,p){const al=a*(p<.12?p/.12:p>.8?(1-p)/.2:1),t=f.t;dsFull((W,H)=>{ctx.fillStyle=`rgba(4,6,26,${.5*al})`;ctx.fillRect(0,0,W,H);
  for(let i=0;i<90;i++){const y=((i*61.7)%H),tw=.4+.6*Math.abs(Math.sin(t*2+i));ctx.fillStyle=`rgba(255,250,235,${.7*al*tw})`;ctx.fillRect((i*211)%W,y,2,2)}
  const G=giant&&szgGiant();if(G){const u=H/112,rise=Math.min(1,t/1.2),k=u/G.u,X=W*.5,Y=H*(1.08-.1*rise)+Math.sin(t*.8)*u*1.2;ctx.globalAlpha=.32*al*rise;ctx.drawImage(G.c,X-G.X*k,Y-G.Y*k,G.c.width*k,G.c.height*k);ctx.globalAlpha=1}})}})}
function szgCrater(x,y,R0){szFx({layer:'g',T:2.6,x,y,draw(f,p){const z=TZ(),X=sx(f.x),Y=sy(f.y),al=1-p;szx.save();szx.globalCompositeOperation='lighter';const g=szx.createRadialGradient(X,Y,0,X,Y,z*R0*1.4);g.addColorStop(0,`rgba(255,240,200,${.7*al})`);g.addColorStop(.5,`rgba(255,170,80,${.45*al})`);g.addColorStop(1,'rgba(0,0,0,0)');szx.fillStyle=g;szx.beginPath();szx.ellipse(X,Y,z*R0*1.4,z*R0*.6,0,0,6.283);szx.fill();
  for(let i=0;i<10;i++){const a=i/10*6.283+i;szx.strokeStyle=SZG_C[i%SZG_C.length];szx.globalAlpha=al*.8;szx.lineWidth=z*.35;szx.beginPath();szx.moveTo(X+Math.cos(a)*z*R0*.5,Y+Math.sin(a)*z*R0*.22);szx.quadraticCurveTo(X+Math.cos(a+.4)*z*R0*1.3,Y+Math.sin(a+.4)*z*R0*.55,X+Math.cos(a)*z*R0*(1.6+p),Y+Math.sin(a)*z*R0*(.7+p*.4));szx.stroke()}szx.restore()}})}
function szgSkyPlanet(T){fxAdd({layer:'g',T,x:PL.x,y:PL.y,draw(f,p){const al=p<.15?p/.15:p>.85?(1-p)/.15:1;dsFull((W,H)=>{const R=H*.32,X=W*.62,Y=-R*.35+p*H*.22;ctx.globalCompositeOperation='source-over';szgPlanet(X,Y,R,f.t*.3,1,'#ffe6a8','#6a2a10',.85*al);
  ctx.globalCompositeOperation='lighter';ctx.strokeStyle=`rgba(255,240,200,${.6*al*Math.min(1,p*2)})`;ctx.lineWidth=3;for(let i=0;i<5;i++){ctx.beginPath();let px=X+(i-2)*R*.2,py=Y+R*.1;ctx.moveTo(px,py);for(let k=0;k<5;k++){px+=(Math.sin(i*7+k*3)*.5)*R*.15;py+=R*.12;ctx.lineTo(px,py)}ctx.stroke()}})}})}
function szgGlyphHalo(cx,cy,T){szFx({layer:'s',T,x:cx,y:cy,draw(f,p){const z=TZ(),X=sx(f.x),Y=sy(f.y)-z*14,al=p<.15?p/.15:p>.85?(1-p)/.15:1,R=z*15;szx.save();szx.globalCompositeOperation='lighter';szx.translate(X,Y);
  szx.strokeStyle=`rgba(255,220,130,${.8*al})`;szx.lineWidth=z*.25;for(const k of[1,.82,.64]){szx.beginPath();szx.ellipse(0,0,R*k,R*k*.4,0,0,6.283);szx.stroke()}
  szx.font=`bold ${Math.round(z*1.6)}px serif`;szx.textAlign='center';szx.textBaseline='middle';const G='天律審判神光聖環歸一';for(let i=0;i<20;i++){const a=i/20*6.283+f.t*.5;szx.fillStyle=`rgba(255,236,170,${al*(.6+.4*Math.sin(f.t*4+i))})`;szx.fillText(G[i%G.length],Math.cos(a)*R*.91,Math.sin(a)*R*.91*.4)}
  for(let i=0;i<12;i++){const a=i/12*6.283-f.t*.8;gDot(Math.cos(a)*R*.64,Math.sin(a)*R*.64*.4,z*1.2,'#fff1b0',.7*al)}szx.restore()}})}
function szgFinalPillar(e,x,y,d){szgWarn(x,y,4,d,'rgba(255,240,190,.95)');setTimeout(()=>{if(!SC||e.dead)return;szFx({layer:'a',T:1.2,x,y,draw(f,p){const z=TZ(),X=sx(f.x),Y=sy(f.y),w=z*4*(1-p*.4),h=z*40;szx.save();szx.globalCompositeOperation='lighter';
  const g=szx.createLinearGradient(X-w,0,X+w,0);g.addColorStop(0,'rgba(255,200,100,0)');g.addColorStop(.5,`rgba(255,250,230,${1-p})`);g.addColorStop(1,'rgba(255,200,100,0)');szx.fillStyle=g;szx.fillRect(X-w,Y-h,w*2,h);gDot(X,Y,z*8,'#ffd36a',.9*(1-p));szx.restore()}});
  szgSplash(x,y,2.6);for(let i=0;i<4;i++)shock(x,y,SZG_C[i],6+i*2.5,.8,.06*i,6);dsFlash(.5,.7,'255,240,200');shake(16);if(hyp(PL.x-x,PL.y-y)<4)hurtMe(e,2)},d*1000)}
function szgTsunami(e){const dir=PL.x>e.x?1:-1;szFx({layer:'s',T:2.4,x:e.x,y:e.y,draw(f,p){gFull((W,H)=>{const t=f.t,q=Math.min(1,t/2),fx=dir>0?-W*.3+q*W*1.6:W*1.3-q*W*1.6;szx.globalCompositeOperation='lighter';
  for(let b=0;b<7;b++){szx.strokeStyle=SZG_C[b%SZG_C.length];szx.globalAlpha=.28*(1-q*.6);szx.lineWidth=H*(.06-b*.006);szx.beginPath();for(let k=0;k<=30;k++){const s=k/30,y=H*(1-s*1.05),x=fx-dir*(b*H*.04)+dir*Math.sin(s*3.2+t*3)*H*.12*s;k?szx.lineTo(x,y):szx.moveTo(x,y)}szx.stroke()}})}})}
function szgGalaxies(T){szFx({layer:'g',T,x:PL.x,y:PL.y,draw(f,p){const al=p<.1?p/.1:p>.85?(1-p)/.15:1;gFull((W,H)=>{szx.globalCompositeOperation='lighter';for(let gI=0;gI<3;gI++){const cx=W*[.2,.8,.5][gI],cy=H*[.3,.35,.8][gI],R=H*[.22,.18,.26][gI];
  for(let arm=0;arm<3;arm++){szx.strokeStyle=SZG_C[(arm+gI*2)%SZG_C.length];szx.globalAlpha=.3*al;szx.lineWidth=R*.08;szx.beginPath();for(let k=0;k<=40;k++){const s=k/40,a=arm/3*6.283+s*5+f.t*(gI%2?-1:1)*.8,r=s*R;const px=cx+Math.cos(a)*r,py=cy+Math.sin(a)*r*.5;k?szx.lineTo(px,py):szx.moveTo(px,py)}szx.stroke()}gDot(cx,cy,R*.3,'#fff1c8',.5*al)}})}})}
szgCast=function(e){e.szgI=(e.szgI+1)%4;const ult=e.hp<e.mhp*.6&&(e.szgU=(e.szgU|0)+1)%3===0,k=ult?4:e.szgI;szgName(SZG_SK[k],ult);
 szgStage(ult?4.6:k===2?4:3.2,ult?1:.75,ult||k===2);
 if(k===0)szgTsunami(e);if(k===1)szgSkyPlanet(3.2);if(k===2){szgGlyphHalo(PL.x,PL.y,3.8);szgFinalPillar(e,PL.x,PL.y,3.1)}if(k===4)szgGalaxies(4.4);
 [szgTide,szgPlanets,szgHaloJ,szgLash,szgUlt][k](e);if(ult)e.szgS+=2.5;else if(k===2)e.szgS+=1}
