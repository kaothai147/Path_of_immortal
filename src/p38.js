// ═════════════ v135: boss stars in space get their own look per boss — a rotating textured world with glowing scars,
// the boss itself wrapped around it (dragons coil, the devourer's maw, swords driven in, a black hole instead of a world), and golden seal chains.
const BXP={},BXPN=48,BXPS=128;
const BXTX={
 wraith:{a:[22,22,28],b:[92,92,104],em:[230,236,255],cw:.018,mist:[8,8,12]},
 inkdrag:{a:[150,144,136],b:[214,208,198],em:[255,40,70],cw:.012,blot:[14,10,10]},
 reddrag:{a:[16,6,6],b:[60,24,20],em:[255,110,24],cw:.03,hot:[255,230,140],src:1},
 bluedrag:{a:[90,160,210],b:[226,246,255],em:[120,230,255],cw:.02,facet:1},
 devour:{a:[12,12,30],b:[54,48,98],em:[200,180,255],cw:.014,stars:1},
 bhole:{a:[0,0,0],b:[0,0,0],em:[0,0,0],cw:0},
 blade:{a:[70,76,88],b:[160,170,184],em:[120,210,255],cw:.016,plates:1}};
function bxTex(k){const key='t'+k;if(BXP[key])return BXP[key];const P=BXTX[k]||BXTX.wraith,W=256,H=128,old=seed;seed=k.length*977+13;const n1=mkNoise(),n2=mkNoise(),n3=mkNoise(),d=new Uint8ClampedArray(W*H*3),em=new Float32Array(W*H);
 const mix=(a,b,q)=>[a[0]+(b[0]-a[0])*q,a[1]+(b[1]-a[1])*q,a[2]+(b[2]-a[2])*q];
 for(let y=0;y<H;y++){const lat=y/H;for(let x=0;x<W;x++){const ax=Math.cos(x/W*6.2832),ay=Math.sin(x/W*6.2832),fx=ax*3+9,fy=ay*3+9,f=(nn,sc,o)=>fbm(nn,fx*sc+lat*sc*6.6,fy*sc-lat*sc*6.6,o);
  const e=f(n1,1.3,5),q=f(n2,2.4,4),r=f(n3,4,3);let col=mix(P.a,P.b,Math.min(1,Math.max(0,(e-.3)*1.8))),m=0;const v=Math.abs((P.src?e:q)-.5);
  if(P.mist){const b=Math.sin(lat*22+r*8);if(b>.4)col=mix(col,P.mist,(b-.4)*1.2)}
  if(P.blot&&e>.6)col=mix(col,P.blot,Math.min(1,(e-.6)*6));
  if(P.hot&&v<P.cw*.35)col=P.hot;
  if(P.facet){const fc=Math.floor(r*9)/9;col=mix(col,[255,255,255],fc*.35)}
  if(P.plates){const b=Math.sin(lat*36)*.5+.5;col=mix(col,[40,44,52],b>.92?.6:0);col=mix(col,[200,210,222],Math.max(0,r-.6)*1.5)}
  if(P.stars&&rand()<.0025)m=1;
  if(P.cw&&v<P.cw)m=Math.max(m,1-v/P.cw);
  const i=(y*W+x)*3;d[i]=col[0];d[i+1]=col[1];d[i+2]=col[2];em[y*W+x]=m}}
 seed=old;return BXP[key]={W,H,d,em,em_c:P.em,fr:[]}}
function bxFrame(k,f){const P=bxTex(k);if(P.fr[f])return P.fr[f];const N=BXPS,cv=document.createElement('canvas');cv.width=cv.height=N;const g=cv.getContext('2d'),im=g.createImageData(N,N),o=im.data,rot=f/BXPN,R=N/2-.5,ec=P.em_c;
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const nx=(x-R)/R,ny=(y-R)/R,r2=nx*nx+ny*ny;if(r2>1)continue;const nz=Math.sqrt(1-r2),lon=Math.atan2(nx,nz)/6.2832+.5,lat=Math.asin(ny)/3.1416+.5;
  const u=((lon+rot)%1+1)%1,v=Math.min(.999,lat),ti=(v*P.H|0)*P.W+(u*P.W|0),si=ti*3,m=P.em[ti];
  const L=Math.max(0,-nx*.55-ny*.5+nz*.67),lit=.1+.95*L,rim=Math.pow(1-nz,3)*.5,i=(y*N+x)*4;
  o[i]=Math.min(255,P.d[si]*lit+m*ec[0]+rim*ec[0]*.4);o[i+1]=Math.min(255,P.d[si+1]*lit+m*ec[1]+rim*ec[1]*.4);o[i+2]=Math.min(255,P.d[si+2]*lit+m*ec[2]+rim*ec[2]*.4);o[i+3]=255}
 g.putImageData(im,0,0);return P.fr[f]=cv}
// ── golden seal chains round the world: two tilted rings of links, back half then front half
function bxChains(c,X,Y,R0,t,front,a){c.save();c.globalAlpha=a;for(const[tl,sp]of[[.42,.16]]){const n=40;for(let i=0;i<n;i++){const an=i/n*6.283+t*sp,dz=Math.sin(an);if((dz>0)!==front)continue;
  const px=Math.cos(an)*R0*1.12,py=dz*R0*.3,x=X+px*Math.cos(tl)-py*Math.sin(tl),y=Y+px*Math.sin(tl)+py*Math.cos(tl),sh=.55+.45*dz;
  c.strokeStyle=`rgba(${200*sh+40|0},${160*sh+30|0},${60*sh|0},1)`;c.lineWidth=Math.max(1,R0*.022);c.beginPath();c.ellipse(x,y,R0*.05,R0*(i%2?.02:.032),tl+an,0,6.283);c.stroke()}}
 c.restore()}
// ── a dragon coiled round the world. s runs tail→head along a tilted orbit; back segments before the world, front after
function bxCoilPts(X,Y,R0,t,o){const N=110,P=[],ph=1+Math.sin(t*.35)*.15,tl=-.22;for(let i=0;i<=N;i++){const s=i/N,an=ph+s*6.5,wv=Math.sin(s*10-t*2.2)*R0*.06,rr=R0*(1.3+.18*s),px=Math.cos(an)*rr,py=Math.sin(an)*R0*.5+wv+R0*(.65-1.85*s*s),
  w=R0*.25*(s<.85?.25+.75*Math.sin(Math.min(1,s/.85)*1.5708):1-.3*(s-.85)/.15);P.push({x:X+px*Math.cos(tl)-py*Math.sin(tl),y:Y+px*Math.sin(tl)+py*Math.cos(tl),d:Math.sin(an),w})}
 for(let i=0;i<P.length;i++){const a=P[Math.max(0,i-1)],b=P[Math.min(P.length-1,i+1)],dx=b.x-a.x,dy=b.y-a.y,l=Math.hypot(dx,dy)||1;P[i].tx=dx/l;P[i].ty=dy/l}return P}
function bxCoilDraw(c,P,R0,t,o,front,a){c.save();c.globalAlpha=a;c.lineCap='round';const runs=[];let cur=null;for(let i=0;i<P.length-1;i++){const f=P[i].d>0;if(f!==front){cur=null;continue}if(!cur){cur=[];runs.push(cur)}cur.push(i,i+1)}
 for(const run of runs){const i0=run[0],i1=run[run.length-1];
  for(const[k,wf,col]of[[0,1.25,o.spineC],[1,1,o.base],[2,.45,o.belly]]){for(let i=i0;i<i1;i++){const p=P[i],q=P[i+1],sh=.55+.45*p.d;c.strokeStyle=k===1?bqMix(o.base,.7+.8*sh):k===2?bqMix(o.belly,.6+.5*sh,.8):col;c.lineWidth=Math.max(1,p.w*wf*(k===2?1:1));
   const oy=k===2?p.w*.22:0;c.beginPath();c.moveTo(p.x,p.y+oy);c.lineTo(q.x,q.y+oy);c.stroke()}}
  c.fillStyle=o.spineC;for(let i=i0;i<i1;i+=3){const p=P[i];if(i<4)continue;const nx=p.ty,ny=-p.tx,sgn=ny>0?-1:1,l=p.w*(o.spine||1)*.75;c.beginPath();c.moveTo(p.x+nx*sgn*p.w*.4-p.tx*p.w*.3,p.y+ny*sgn*p.w*.4-p.ty*p.w*.3);c.lineTo(p.x+nx*sgn*(p.w*.4+l)-p.tx*l*.6,p.y+ny*sgn*(p.w*.4+l)-p.ty*l*.6);c.lineTo(p.x+nx*sgn*p.w*.4+p.tx*p.w*.3,p.y+ny*sgn*p.w*.4+p.ty*p.w*.3);c.fill()}
  c.save();c.globalCompositeOperation='lighter';c.strokeStyle=bqA(o.rim,.5);c.lineWidth=Math.max(1,R0*.012);c.beginPath();for(let i=i0;i<=i1;i++){const p=P[i],nx=p.ty,ny=-p.tx,sgn=ny>0?-1:1;const x=p.x+nx*sgn*p.w*.45,y=p.y+ny*sgn*p.w*.45;i===i0?c.moveTo(x,y):c.lineTo(x,y)}c.stroke();c.restore()}
 const h=P[P.length-1];if((h.d>0)===front){const an=Math.atan2(h.ty,h.tx);c.save();c.translate(h.x,h.y);c.rotate(an);if(Math.cos(an)<0)c.scale(1,-1);const u=R0*.8/(o.hs||.6);bqHead(c,[{x:-R0*.02,y:0}],[],u,t*1000,{sw:.25+.2*Math.sin(t*1.3)},o,-1);c.restore()}
 c.restore()}
// ── per boss extras
const BXSX={
 wraith(c,X,Y,R0,t,ph,a){if(ph===0){c.save();c.globalAlpha=a;c.fillStyle='#050508';for(let k=0;k<18;k++){const an=k/18*6.283+Math.sin(t*.6+k)*.05,l=R0*(1.35+.35*((k*.37)%1)+.08*Math.sin(t*2+k));c.beginPath();c.moveTo(X+Math.cos(an-.07)*R0*.9,Y+Math.sin(an-.07)*R0*.9);c.lineTo(X+Math.cos(an)*l,Y+Math.sin(an)*l);c.lineTo(X+Math.cos(an+.07)*R0*.9,Y+Math.sin(an+.07)*R0*.9);c.fill()}
   c.globalCompositeOperation='lighter';c.strokeStyle='rgba(230,236,255,.5)';c.lineWidth=Math.max(1,R0*.02);for(let k=0;k<18;k+=2){const an=k/18*6.283,l=R0*(1.35+.35*((k*.37)%1));c.beginPath();c.moveTo(X+Math.cos(an)*R0,Y+Math.sin(an)*R0);c.lineTo(X+Math.cos(an)*l,Y+Math.sin(an)*l);c.stroke()}c.restore()}
  if(ph===2){c.save();c.globalAlpha=a;c.globalCompositeOperation='lighter';for(const sd of[-1,1]){glowDot(X+sd*R0*.22,Y-R0*.12,R0*.22,'#ff2a3a',.8+.2*Math.sin(t*4));glowDot(X+sd*R0*.22,Y-R0*.12,R0*.06,'#ffffff',1)}c.globalCompositeOperation='source-over';
   for(let k=0;k<14;k++){const an=t*(.5+k%3*.15)+k*.9,rx=R0*(1.25+(k%4)*.15),x=X+Math.cos(an)*rx,y=Y+Math.sin(an)*rx*.4-R0*.2,fl=Math.sin(t*12+k)*.5;c.fillStyle='#08080c';c.beginPath();c.moveTo(x-R0*.09,y-R0*.03*fl);c.lineTo(x,y+R0*.025);c.lineTo(x+R0*.09,y-R0*.03*fl);c.lineTo(x,y);c.fill()}
   for(let k=0;k<10;k++){const an=-t*.3+k*.63,x=X+Math.cos(an)*R0*1.1,y=Y+Math.sin(an)*R0*.5;c.globalAlpha=a*.35;c.fillStyle='#000';c.beginPath();c.ellipse(x,y,R0*.35,R0*.1,an,0,6.283);c.fill()}c.restore()}},
 inkdrag(c,X,Y,R0,t,ph,a){if(ph===2){c.save();c.globalAlpha=a;const rr=bxRnd(11+(t*8|0));c.fillStyle='#0a0808';for(let k=0;k<26;k++){const an=rr()*6.283,d=R0*(1.1+rr()*.8);c.globalAlpha=a*(.25+rr()*.5);c.beginPath();c.ellipse(X+Math.cos(an)*d,Y+Math.sin(an)*d*.6,R0*(.02+rr()*.05),R0*(.015+rr()*.03),an,0,6.283);c.fill()}
   c.globalCompositeOperation='lighter';c.globalAlpha=a;glowDot(X,Y,R0*.5,'#ff2a4a',.25+.1*Math.sin(t*2));c.restore()}},
 reddrag(c,X,Y,R0,t,ph,a){c.save();c.globalAlpha=a;c.globalCompositeOperation='lighter';if(ph===0){glowDot(X,Y,R0*2.2,'#ff2a0a',.35+.08*Math.sin(t*2))}
  if(ph===2)for(let k=0;k<40;k++){const p=(t*.35+k*.137)%1,an=k*2.39,x=X+Math.cos(an)*R0*(1+p*.9),y=Y+Math.sin(an)*R0*(1+p*.9)*.8-p*R0*.6;c.globalAlpha=a*(1-p);c.fillStyle=k%3?'#ff6a1a':'#ffe08a';c.fillRect(x,y,Math.max(1.5,R0*.03),Math.max(1.5,R0*.03))}c.restore()},
 bluedrag(c,X,Y,R0,t,ph,a){if(ph!==2)return;c.save();c.globalAlpha=a;c.globalCompositeOperation='lighter';const rl=bxRnd(7+(t*7|0));for(let k=0;k<4;k++){let an=rl()*6.283,x=X+Math.cos(an)*R0*.95,y=Y+Math.sin(an)*R0*.95;const pts=[[x,y]];for(let j=0;j<7;j++){an+=(rl()-.5)*.5;const r=R0*(1+.12*j);x=X+Math.cos(an)*r+(rl()-.5)*R0*.1;y=Y+Math.sin(an)*r+(rl()-.5)*R0*.1;pts.push([x,y])}
   for(const[w,al]of[[R0*.06,.2],[R0*.015,.95]]){c.strokeStyle=`rgba(190,245,255,${al})`;c.lineWidth=Math.max(1,w);c.beginPath();pts.forEach(([x,y],j)=>j?c.lineTo(x,y):c.moveTo(x,y));c.stroke()}}
  for(let k=0;k<16;k++){const an=t*.4+k*.39,x=X+Math.cos(an)*R0*1.7,y=Y+Math.sin(an)*R0*.5;c.save();c.translate(x,y);c.rotate(an*2);c.fillStyle='#cff6ff';c.globalAlpha=a*(.4+.4*Math.sin(an));c.beginPath();c.moveTo(0,-R0*.08);c.lineTo(R0*.03,0);c.lineTo(0,R0*.08);c.lineTo(-R0*.03,0);c.fill();c.restore()}c.restore()},
 devour(c,X,Y,R0,t,ph,a){if(ph===2){c.save();c.globalAlpha=a;const mx=X+R0*.1,my=Y+R0*.12,ow=R0*.62,oh=R0*(.3+.06*Math.sin(t*1.5));
   const g=c.createRadialGradient(mx,my,0,mx,my,ow);g.addColorStop(0,'#000');g.addColorStop(.7,'#05040e');g.addColorStop(1,'#2a1a5a');c.fillStyle=g;c.beginPath();c.ellipse(mx,my,ow,oh,-.15,0,6.283);c.fill();
   c.fillStyle='#e8e8ff';for(let k=0;k<22;k++){const an=k/22*6.283,ex=mx+Math.cos(an)*ow,ey=my+Math.sin(an)*oh,ix=mx+Math.cos(an)*ow*.72,iy=my+Math.sin(an)*oh*.55,da=.12;c.beginPath();c.moveTo(mx+Math.cos(an-da)*ow,my+Math.sin(an-da)*oh);c.lineTo(ix,iy);c.lineTo(mx+Math.cos(an+da)*ow,my+Math.sin(an+da)*oh);c.fill()}
   c.globalCompositeOperation='lighter';for(let k=0;k<50;k++){const p=1-((t*.25+k*.071)%1),an=k*2.4+p*4,r=R0*(.3+p*2.2);c.globalAlpha=a*(1-p)*.9;c.fillStyle=k%4?'#ffffff':'#b8a0ff';c.fillRect(mx+Math.cos(an)*r,my+Math.sin(an)*r*.55,Math.max(1.5,R0*.025),Math.max(1.5,R0*.025))}
   c.globalAlpha=a;glowDot(mx,my,R0*.4,'#6a5aff',.35);c.restore()}},
 blade(c,X,Y,R0,t,ph,a){c.save();c.globalAlpha=a;
  const ring=front=>{for(let k=0;k<20;k++){const an=k/20*6.283+t*.5,dz=Math.sin(an);if((dz>0)!==front)continue;const x=X+Math.cos(an)*R0*1.75,y=Y+dz*R0*.48,sh=.5+.5*dz;c.save();c.translate(x,y);c.rotate(an+1.5708);c.fillStyle=`rgba(${150+90*sh|0},${170+80*sh|0},${190+60*sh|0},1)`;c.beginPath();c.moveTo(0,-R0*.16);c.lineTo(R0*.035,R0*.06);c.lineTo(0,R0*.1);c.lineTo(-R0*.035,R0*.06);c.fill();c.restore()}};
  if(ph===1)ring(false);
  if(ph===2){ring(true);const SW=[[-2.2,1.25],[-.9,1.45],[.35,1.2],[1.6,1.35],[2.7,1.1]];for(const[an,l]of SW){const dx=Math.cos(an),dy=Math.sin(an),tx=X+dx*R0*.55,ty=Y+dy*R0*.55,hx=X+dx*R0*(1+l),hy=Y+dy*R0*(1+l),nx=-dy,ny=dx,bw=R0*.09;
    const g=c.createLinearGradient(tx,ty,hx,hy);g.addColorStop(0,'#e8f4ff');g.addColorStop(.5,'#8aa0b8');g.addColorStop(1,'#d8e8ff');c.fillStyle=g;c.beginPath();c.moveTo(tx,ty);c.lineTo(hx-dx*R0*.1+nx*bw,hy-dy*R0*.1+ny*bw);c.lineTo(hx-dx*R0*.1-nx*bw,hy-dy*R0*.1-ny*bw);c.fill();
    c.strokeStyle='#2a3240';c.lineWidth=Math.max(1,R0*.05);c.beginPath();c.moveTo(hx-dx*R0*.1+nx*bw*2,hy-dy*R0*.1+ny*bw*2);c.lineTo(hx-dx*R0*.1-nx*bw*2,hy-dy*R0*.1-ny*bw*2);c.stroke();c.lineWidth=Math.max(1,R0*.045);c.beginPath();c.moveTo(hx-dx*R0*.1,hy-dy*R0*.1);c.lineTo(hx+dx*R0*.3,hy+dy*R0*.3);c.stroke();
    c.save();c.globalCompositeOperation='lighter';glowDot(tx,ty,R0*.25,'#7ad0ff',.6+.3*Math.sin(t*5+an));c.restore()}
   c.globalCompositeOperation='lighter';const rl=bxRnd(5+(t*9|0));for(let k=0;k<2;k++){const A=SW[Math.floor(rl()*5)],B=SW[Math.floor(rl()*5)];if(A===B)continue;let x=X+Math.cos(A[0])*R0*1.6,y=Y+Math.sin(A[0])*R0*1.6;const x2=X+Math.cos(B[0])*R0*1.6,y2=Y+Math.sin(B[0])*R0*1.6;c.strokeStyle='rgba(180,235,255,.9)';c.lineWidth=Math.max(1,R0*.015);c.beginPath();c.moveTo(x,y);for(let j=1;j<=8;j++){const q=j/8;c.lineTo(x+(x2-x)*q+(rl()-.5)*R0*.3,y+(y2-y)*q+(rl()-.5)*R0*.3)}c.stroke()}}
  c.restore()}};
// ── the black hole: no world, an accretion disc round a shadow
function bxHole(c,X,Y,R0,t,a,ph){const disc=(front)=>{for(let k=0;k<5;k++){const rr=R0*(1.25+k*.22),al=[.9,.7,.55,.4,.25][k];c.strokeStyle=k<2?`rgba(255,240,255,${al*a})`:`rgba(${190-k*20},${150-k*15},255,${al*a})`;c.lineWidth=Math.max(1,R0*(.16-k*.02));c.beginPath();c.ellipse(X,Y,rr,rr*.26,-.18,front?0:Math.PI,front?Math.PI:2*Math.PI);c.stroke()}
   c.fillStyle='#fff';for(let k=0;k<30;k++){const an=t*(1.2-k%5*.15)+k*.7,dz=Math.sin(an);if((dz>0)!==front)continue;const rr=R0*(1.2+(k%5)*.22);c.globalAlpha=a*.8;c.fillRect(X+Math.cos(an)*rr*Math.cos(-.18)-dz*rr*.26*Math.sin(-.18),Y+Math.cos(an)*rr*Math.sin(-.18)+dz*rr*.26*Math.cos(-.18),Math.max(1.5,R0*.03),Math.max(1.5,R0*.03))}c.globalAlpha=1};
 c.save();c.globalCompositeOperation='lighter';
 if(ph===0){glowDot(X,Y,R0*2.6,'#9a7aff',.35*a);for(const sd of[-1,1]){const g=c.createLinearGradient(X,Y,X+R0*.3*sd,Y-R0*3*sd);g.addColorStop(0,`rgba(220,210,255,${.7*a})`);g.addColorStop(1,'rgba(120,90,255,0)');c.fillStyle=g;c.beginPath();c.moveTo(X-R0*.12,Y);c.lineTo(X+R0*.3*sd-R0*.04,Y-R0*3*sd);c.lineTo(X+R0*.3*sd+R0*.04,Y-R0*3*sd);c.lineTo(X+R0*.12,Y);c.fill()}disc(false);
  for(let k=0;k<3;k++){c.strokeStyle=`rgba(255,235,255,${(.6-k*.18)*a})`;c.lineWidth=Math.max(1,R0*(.1-k*.025));c.beginPath();c.ellipse(X,Y-R0*.02,R0*(.78+k*.1),R0*(.74+k*.1),-.18,Math.PI*1.05,Math.PI*1.95);c.stroke()}}
 if(ph===1){c.globalCompositeOperation='source-over';c.fillStyle='#000';c.beginPath();c.arc(X,Y,R0*.66,0,6.283);c.fill();c.globalCompositeOperation='lighter';c.strokeStyle=`rgba(255,245,255,${a})`;c.lineWidth=Math.max(1,R0*.05);c.beginPath();c.arc(X,Y,R0*.69,0,6.283);c.stroke()}
 if(ph===2){disc(true);for(let k=0;k<3;k++){c.strokeStyle=`rgba(255,235,255,${(.5-k*.15)*a})`;c.lineWidth=Math.max(1,R0*(.07-k*.02));c.beginPath();c.ellipse(X,Y+R0*.03,R0*(.76+k*.08),R0*(.42+k*.06),-.18,Math.PI*.1,Math.PI*.9);c.stroke()}}
 c.restore()}
const BXCOIL={inkdrag:1,reddrag:1,bluedrag:1,devour:1};
drawBxStar=function(o,t){const b=o.ref,T=BXT[b.bt],k=T.k,z=TZ(),X=sx(o.x),Y=sy(o.y),R0=z*3.4,dead=bxDead(b),a=dead?.35:1,c=ctx;
 if(X+R0*4<0||Y+R0*4<0||X-R0*4>cv.width||Y-R0*4>cv.height)return;c.save();
 c.globalCompositeOperation='lighter';glowDot(X,Y,R0*2.8,T.c,dead?.08:.3+.07*Math.sin(t*2));c.globalCompositeOperation='source-over';
 // rune ring under everything
 c.save();c.translate(X,Y+R0*.2);c.scale(1,.3);c.rotate(t*.25);c.globalAlpha=dead?.2:.6;c.strokeStyle=T.c;c.lineWidth=Math.max(1,z*.08);c.beginPath();c.arc(0,0,R0*2.05,0,6.283);c.stroke();c.beginPath();c.arc(0,0,R0*2.35,0,6.283);c.stroke();c.fillStyle=T.c;c.font=`700 ${z*.95|0}px "Noto Serif TC",serif`;c.textAlign='center';c.textBaseline='middle';for(let q=0;q<16;q++){c.save();c.rotate(q/16*6.283);c.translate(0,-R0*2.2);c.fillText('封王魔鎮'[q%4],0,0);c.restore()}c.restore();
 const coil=!dead&&BXCOIL[k]?bxCoilPts(X,Y,R0,t,BQD[k]):null,ex=BXSX[k];
 if(ex&&!dead)ex(c,X,Y,R0,t,0,a);if(k==='bhole')bxHole(c,X,Y,R0,t,a,0);
 if(!dead)bxChains(c,X,Y,R0,t,false,.9);if(coil)bxCoilDraw(c,coil,R0,t,BQD[k],false,1);if(ex&&!dead)ex(c,X,Y,R0,t,1,a);
 if(k==='bhole')bxHole(c,X,Y,R0,t,a,1);else{const fr=bxFrame(k,Math.floor(t*BXPN/50+(b.cs%BXPN))%BXPN);c.globalAlpha=dead?.5:1;c.drawImage(fr,X-R0,Y-R0,R0*2,R0*2);c.globalAlpha=1;
  c.globalCompositeOperation='lighter';const ag=c.createRadialGradient(X,Y,R0*.88,X,Y,R0*1.18);ag.addColorStop(0,'rgba(0,0,0,0)');ag.addColorStop(.5,bqA(T.c,dead?.15:.5));ag.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=ag;c.beginPath();c.arc(X,Y,R0*1.18,0,6.283);c.fill();c.globalCompositeOperation='source-over'}
 if(ex&&!dead)ex(c,X,Y,R0,t,2,a);if(k==='bhole')bxHole(c,X,Y,R0,t,a,2);
 if(coil)bxCoilDraw(c,coil,R0,t,BQD[k],true,1);if(!dead)bxChains(c,X,Y,R0,t,true,.95);
 c.restore();
 label(`${b.name} · ${T.n}`,o.x,o.y-5.4,dead?'#8a8a96':T.c,12,1);label(rName(b.r,9)+(dead?` · ฟื้นใน ${bxSt(b).until-S.day} วัน`:''),o.x,o.y-4.5,rCol(b.r),10,1)};
setTimeout(()=>{if(window.__G)Object.assign(window.__G,{bxFrame,drawBxStar})},0);
