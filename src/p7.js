// ═════════════ render
const cv=$('#cv'),ctx=cv.getContext('2d'),mini=$('#mini'),mctx=mini.getContext('2d');let cw=800,ch=600,DPR=1;
const cam={x:0,y:0,z:3};let zoomU=1;
function resize(){DPR=(typeof LITE!=='undefined'&&LITE)?1:Math.min(2,window.devicePixelRatio||1);const r=cv.getBoundingClientRect();cw=r.width;ch=r.height;cv.width=Math.round(cw*DPR);cv.height=Math.round(ch*DPR);
 const mr=mini.getBoundingClientRect();mini.width=Math.round(mr.width*DPR);mini.height=Math.round(mr.height*DPR);clampCam(true)}
function baseZ(){return clamp(Math.min(cw,ch)/(TS*21),1.8,3.6)*zoomU}
function clampCam(snap){if(!SC)return;const z=baseZ();cam.z=z;const vw=cw/z,vh=ch/z,W=SC.W*TS,H=SC.H*TS;let tx=PL.x*TS,ty=PL.y*TS;
 tx=W<=vw?W/2:clamp(tx,vw/2,W-vw/2);ty=H<=vh?H/2:clamp(ty,vh/2,H-vh/2);if(snap){cam.x=tx;cam.y=ty}else{cam.x+=(tx-cam.x)*.2;cam.y+=(ty-cam.y)*.2}}
const sx=x=>(x*TS-cam.x)*cam.z+cw/2,sy=y=>(y*TS-cam.y)*cam.z+ch/2;
function drawSpr(s,x,y,sc,flip,alpha){const z=cam.z*(sc||1),w=s.width*z,h=s.height*z,X=Math.round(sx(x)-w/2),Y=Math.round(sy(y)-h+z);if(X>cw||Y>ch||X+w<0||Y+h<0)return;
 if(alpha!==undefined)ctx.globalAlpha=alpha;if(flip){ctx.save();ctx.translate(X+w,Y);ctx.scale(-1,1);ctx.drawImage(s,0,0,w,h);ctx.restore()}else ctx.drawImage(s,X,Y,w,h);ctx.globalAlpha=1}
function label(t,x,y,c,size,bg){ctx.font=`${size||12}px Anuphan, sans-serif`;ctx.textAlign='center';ctx.textBaseline='bottom';const X=sx(x),Y=sy(y);if(bg){const w=ctx.measureText(t).width;ctx.fillStyle='rgba(8,14,15,.72)';ctx.fillRect(X-w/2-4,Y-(size||12)-4,w+8,(size||12)+5)}ctx.fillStyle=c||'#fff';ctx.fillText(t,X,Y)}
function hpBar(x,y,f,c,w){const W=(w||30),X=sx(x)-W/2,Y=sy(y);ctx.fillStyle='rgba(0,0,0,.6)';ctx.fillRect(X-1,Y-1,W+2,5);ctx.fillStyle=c;ctx.fillRect(X,Y,W*clamp(f,0,1),3)}
function draw(now){const shx=SHAKE>.05?(R()-.5)*SHAKE:0,shy=SHAKE>.05?(R()-.5)*SHAKE:0;ctx.setTransform(DPR,0,0,DPR,0,0);ctx.imageSmoothingEnabled=false;ctx.fillStyle='#05090a';ctx.fillRect(0,0,cw,ch);if(!SC)return;clampCam();
 const z=cam.z,vw=cw/z,vh=ch/z,x0=cam.x-vw/2,y0=cam.y-vh/2;drawBG(x0,y0,vw,vh,z);
 const t=now/1000;ctx.setTransform(DPR,0,0,DPR,shx*DPR,shy*DPR);
 // ground fx
 drawArrays(t);drawMedGround(t);for(const f of SC.fx)if(f.layer==='g'&&f.t>=0)f.draw(f,Math.min(1,f.t/f.T),t);
 for(const f of SC.fx){if(f.k==='zone'){ctx.globalAlpha=.25+.1*Math.sin(t*10);ctx.fillStyle=f.c;ctx.beginPath();ctx.ellipse(sx(f.x),sy(f.y),f.r*TS*z,f.r*TS*z*.6,0,0,6.28);ctx.fill();ctx.globalAlpha=1}
  if((f.k==='tele'||f.k==='slam')&&!f.draw){const p=f.t/f.T;ctx.strokeStyle=f.k==='tele'?'#c39bff':'#ff5a3a';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(sx(f.x),sy(f.y),f.r*TS*z,f.r*TS*z*.6,0,0,6.28);ctx.stroke();ctx.fillStyle=f.k==='tele'?'rgba(195,155,255,.25)':'rgba(255,90,58,.25)';ctx.beginPath();ctx.ellipse(sx(f.x),sy(f.y),f.r*TS*z*p,f.r*TS*z*.6*p,0,0,6.28);ctx.fill()}}
 // objects
 const ds=[];
 for(const o of SC.objs){if(SC.lz&&(Math.abs(o.x-PL.x)>80||Math.abs(o.y-PL.y)>60))continue;if(o.k==='city')ds.push([o.y,()=>{const own=o.ref.own;drawSpr(cityIcon(own?'#3a9a6a':'#c0392b',own),o.x,o.y+1.2,.9);label(o.ref.name,o.x,o.y-2.2,own?'#7fe0a0':'#ffe8b0',12,1)}]);
  else if(o.k==='sect')ds.push([o.y,()=>{const own=o.ref.own;drawSpr(sectIcon(own?'#3a9a6a':'#6a3a9a',own),o.x,o.y+1,.9);label(o.ref.name,o.x,o.y-1.8,own?'#7fe0a0':'#e8d8ff',12,1)}]);
  else if(o.k==='dun')ds.push([o.y,()=>{if(o.ref.sea)drawWhirl(o.x,o.y,t);else drawSpr(caveIcon(o.ref.kind),o.x,o.y+.5,1);const[r,s]=rsOf(o.ref.L);label(o.ref.name,o.x,o.y-.9,rCol(r),11,1)}]);
  else if(o.k==='plat')ds.push([o.y,()=>{drawSpr(platIcon(),o.x,o.y+.5,1.1);ctx.globalAlpha=.4+.2*Math.sin(t*3);ctx.fillStyle='#ffe8a3';ctx.fillRect(sx(o.x)-2*z,sy(o.y)-60*z/3,4*z,50*z/3);ctx.globalAlpha=1;label(isSW(SC.w)?'ประตูห้วงดาว':SC.w==='IW'?'แก่นโลกภายใน':'แท่นเหินฟ้า',o.x,o.y-1.6,'#ffe8a3',12,1)}]);
  else if(o.k==='array')ds.push([o.y-1,()=>{const X=sx(o.x),Y=sy(o.y);ctx.strokeStyle='rgba(127,232,208,.85)';ctx.lineWidth=2;for(let i=0;i<2;i++){ctx.beginPath();ctx.ellipse(X,Y,(1.6-i*.5)*TS*z,(1-i*.3)*TS*z*.7,t*(i?-1:1),0,6.28);ctx.stroke()}ctx.fillStyle='rgba(127,232,208,.15)';ctx.beginPath();ctx.ellipse(X,Y,1.6*TS*z,TS*z*.7,0,0,6.28);ctx.fill();label('ค่ายกลเคลื่อนย้าย',o.x,o.y-1,'#9fe0ff',11)}]);
  else if(o.k==='site')ds.push([o.y,()=>drawSite(o,t)]);
  else if(o.k==='pool')ds.push([o.y,()=>drawPool(o,t)]);
  else if(o.k==='iwcore')ds.push([o.y,()=>drawCore(o,t)]);
  else if(o.draw)ds.push([o.y,()=>o.draw(o,t)]);
  else if(o.k==='lair')ds.push([o.y-.5,()=>drawLair(o,t)]);
  else if(o.k==='board')ds.push([o.y,()=>{drawSpr(deco('board'),o.x,o.y+.3,1);label('ภารกิจ',o.x,o.y-1.1,'#ffe08a',11)}]);
  else if(o.k==='exit'&&o.portal)ds.push([o.y,()=>{drawSpr(portalSpr(),o.x,o.y+.4,1+.05*Math.sin(t*4));label('ทางออก',o.x,o.y-1.1,'#9fe0ff',11)}])}
 if(SC.blds)for(const b of SC.blds){const B=BLD[b.k];ds.push([b.y+b.h,()=>{ctx.font=`${Math.round(6*z)}px "Ma Shan Zheng", serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=b.lv?'#2a1a10':'#5a4a30';ctx.fillText(b.lv?B.g:'空',sx(b.x+b.w/2),sy(b.y+b.h*.58-.5)+1);
   label(b.lv?`${B.n}${b.lv>1?' '+b.lv:''}`:`ที่ว่าง · ${B.n}`,b.x+b.w/2,b.y-.1,b.lv?'#ffe8b0':'#a09070',11,1)}])}
 for(const it of SC.items){if(it.k==='ore')ds.push([it.y,()=>{drawSpr(deco('crystal'),it.x,it.y+.2,1);ctx.save();ctx.globalCompositeOperation='lighter';glowDot(sx(it.x),sy(it.y)-3*z,4*z,GRD[matTier(it.L)].c,.45+.25*Math.sin(t*5+it.y));ctx.restore()}]);
  else if(it.k==='herb')ds.push([it.y,()=>{drawSpr(deco('herb'),it.x,it.y+.2,1);ctx.globalAlpha=.35+.25*Math.sin(t*4+it.x);ctx.fillStyle='#9fffd0';ctx.beginPath();ctx.arc(sx(it.x),sy(it.y)-2*z,3*z,0,6.28);ctx.fill();ctx.globalAlpha=1}]);
  else if(it.k==='chest')ds.push([it.y,()=>{drawSpr(deco('chest'),it.x,it.y+.3,1.2);label('หีบสมบัติ',it.x,it.y-.9,'#ffd84a',11)}])}
 for(const n of SC.npcs)ds.push([n.y,()=>{drawSpr(humSpr(n.robe,n.trim,n.hair,n.mv&&Math.floor(n.t*5)%2?1:0,n.guard?'guard':n.sty),n.x,n.y+.35,.46,n.fl)}]);
 for(const e of SC.foes)ds.push([e.y,()=>drawFoe(e,t)]);if(SC.crit)for(const e of SC.crit)ds.push([e.y,()=>drawCrit(e,t)]);
 ds.push([PL.y,()=>drawMe(t)]);
 ds.sort((a,b)=>a[0]-b[0]);for(const d of ds)d[1]();
 // projectiles & air fx
 for(const b of SC.proj){const X=sx(b.x),Y=sy(b.y);if(b.wind){const a=Math.atan2(b.vy,b.vx);ctx.save();ctx.globalCompositeOperation='lighter';glowDot(X,Y,TS*z*.5,b.c,.5);ctx.strokeStyle=b.c;ctx.lineWidth=3;ctx.beginPath();ctx.arc(X-Math.cos(a)*TS*z*.3,Y-Math.sin(a)*TS*z*.3,TS*z*.55,a-1.1,a+1.1);ctx.stroke();ctx.strokeStyle='#ffffff';ctx.lineWidth=1.2;ctx.stroke();ctx.restore()}else if(b.mine){glowDot(X,Y,TS*z*.6,b.c,.5);drawSwordShape(X,Y,Math.atan2(b.vy,b.vx),TS*z*.75,b.c)}else{ctx.save();ctx.globalCompositeOperation='lighter';glowDot(X,Y,TS*z*.45,b.c,.9);ctx.restore();ctx.strokeStyle=b.c;ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(X,Y);ctx.lineTo(X-b.vx*z*.9,Y-b.vy*z*.9);ctx.stroke()}}
 if(PL.orbit){const O=PL.orbit;for(let i=0;i<4;i++){const a=O.a+i*1.57,x=PL.x+Math.cos(a)*1.5,y=PL.y+Math.sin(a)*.8-.5;drawSwordShape(sx(x),sy(y),a+1.57,TS*z*.7,O.c)}}
 for(const f of SC.fx)if(f.layer==='a'&&f.t>=0)f.draw(f,Math.min(1,f.t/f.T),t);drawMotes();nightFx(t);if(SC.kind==='inner')innerFx(t);
 for(const f of SC.fx){const p=f.t/f.T;
  if(f.k==='num'){ctx.globalAlpha=1-p*p;ctx.font=`${f.txt?600:800} ${f.txt?12:f.big?20:14}px ${f.txt?'Anuphan':'"JetBrains Mono"'}, sans-serif`;ctx.textAlign='center';ctx.textBaseline='bottom';const q=f.t/.16,pop=f.txt?1:q<1?1+(f.big?.9:.45)*(1-q):1;if(f.dx===undefined)f.dx=(R()-.5)*(f.big?18:10);const X=sx(f.x)+f.dx*Math.min(1,p*3),Y=sy(f.y)-p*(f.big?34:26)-(q<1?(1-q)*6:0);ctx.save();ctx.translate(X,Y);ctx.scale(pop,pop);const s=f.big&&!f.txt?f.s+'!':f.s;ctx.lineWidth=f.big?5:3;ctx.strokeStyle=f.big?'rgba(120,20,0,.9)':'rgba(0,0,0,.8)';ctx.strokeText(s,0,0);ctx.fillStyle=f.c;ctx.fillText(s,0,0);ctx.restore();ctx.globalAlpha=1}
  else if(f.k==='ring'){ctx.globalAlpha=1-p;ctx.strokeStyle=f.c;ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(sx(f.x),sy(f.y),f.r*TS*z*p,f.r*TS*z*.6*p,0,0,6.28);ctx.stroke();ctx.globalAlpha=1}
  else if(f.k==='pt'){ctx.globalAlpha=1-p;ctx.fillStyle=f.c;ctx.fillRect(sx(f.x)-2,sy(f.y)-2-8,4,4);ctx.globalAlpha=1}
  else if(f.k==='slash'){ctx.globalAlpha=1-p;ctx.strokeStyle=f.c;ctx.lineWidth=4;ctx.beginPath();ctx.arc(sx(f.x),sy(f.y)-3*z,1.5*TS*z,f.a-1-p*.5,f.a+1-p*.5);ctx.stroke();ctx.globalAlpha=1}
  else if(f.k==='bolt'){if(!f.pts){f.pts=[];let X=0,Y=0;const Yt=Math.min(ch+40,sy(f.y)+1);while(Y<Yt+20){f.pts.push([X,Y]);Y+=18;X+=(R()-.5)*26}}const ox=sx(f.x)-f.pts[f.pts.length-1][0];ctx.save();ctx.globalCompositeOperation='lighter';
   for(const[w,c,a]of[[14,'#7a4ad0',.35],[6,'#c39bff',.8],[2.5,'#ffffff',1]]){ctx.globalAlpha=a*(1-p);ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();f.pts.forEach(([x,y],i)=>i?ctx.lineTo(x+ox,Math.min(y,sy(f.y))):ctx.moveTo(x+ox,y));ctx.stroke()}glowDot(sx(f.x),sy(f.y),TS*z*1.4,'#c39bff',1-p);ctx.restore();ctx.globalAlpha=1}
  else if(f.k==='petal'){ctx.globalAlpha=1-p;ctx.fillStyle=f.c;ctx.beginPath();ctx.ellipse(sx(f.x),sy(f.y),TS*z*.22,TS*z*.1,f.a,0,6.28);ctx.fill();ctx.globalAlpha=1}
  else if(f.k==='line'){ctx.globalAlpha=1-p;ctx.strokeStyle=f.c;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(sx(f.x),sy(f.y)-4*z);const n=6;for(let i=1;i<=n;i++){const q=i/n;ctx.lineTo(sx(f.x+(f.x2-f.x)*q)+(i<n?(R()-.5)*12:0),sy(f.y+(f.y2-f.y)*q)-4*z+(i<n?(R()-.5)*12:0))}ctx.stroke();ctx.globalAlpha=1}
  else if(f.k==='ghost'){drawSpr(heroSpr(0),f.x,f.y+.35,.5,PL.face[0]<0,.4*(1-p))}}
 if(TRIB)tribSky(t);for(const f of SC.fx)if(f.layer==='tb'&&f.t>=0)f.draw(f,Math.min(1,f.t/f.T),t);
 // interaction marker
 if(interT){const o=interT;ctx.strokeStyle='#e6bd63';ctx.lineWidth=2;ctx.setLineDash([4,4]);ctx.beginPath();ctx.ellipse(sx(o.x),sy(o.y),.9*TS*z,.5*TS*z,0,0,6.28);ctx.stroke();ctx.setLineDash([])}
 if(SC.kind==='world'){const g=ctx.createRadialGradient(cw/2,ch/2,Math.min(cw,ch)*.35,cw/2,ch/2,Math.max(cw,ch)*.75);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.35)');ctx.fillStyle=g;ctx.fillRect(-20,-20,cw+40,ch+40)}
 ctx.setTransform(DPR,0,0,DPR,0,0);for(const f of SC.fx)if(f.layer==='s'&&f.t>=0)f.draw(f,Math.min(1,f.t/f.T),t)}
function drawMe(t){const p=S.p,sit=PL.med||PL.lock>0,f=sit?2:PL.moving&&Math.floor(PL.anim)%2?1:0;const fly=PL.ride||SC.lz&&SC.walk[(PL.y|0)*SC.W+(PL.x|0)]===2;const bob=fly?-.55-.08*Math.sin(t*3):sit?-.35-.1*Math.sin(t*2):PL.moving?-.06*Math.abs(Math.sin(PL.anim*Math.PI/2)):0;if(fly)drawFlySword(t);
 ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(sx(PL.x),sy(PL.y),(sit?.7:.4)*TS*cam.z,.18*TS*cam.z,0,0,6.28);ctx.fill();
 if(p.r>=3||sit){ctx.save();ctx.globalCompositeOperation='lighter';glowDot(sx(PL.x),sy(PL.y+bob)-7*cam.z,(8+Math.min(p.r,12)*.7)*cam.z,rCol(p.r),(sit?.45:.25)+.08*Math.sin(t*3));ctx.restore()}
 const hb=typeof hbOn==='function'&&hbOn();if(hb)hbBack(t,bob);const s0=heroSpr(f),s=hb?cosmicSpr(s0,t):s0;drawSpr(s,PL.x,PL.y+.35+bob,hb?.5/HBK:.5,PL.face[0]<0,PL.invul>0?.5:PL.hurtT>0?.7:1);
 if(PL.swing>0){ctx.save();ctx.globalCompositeOperation='lighter';glowDot(sx(PL.x+PL.face[0]*.9),sy(PL.y+PL.face[1]*.6)-4*cam.z,TS*cam.z*.8,'#e8f8ff',PL.swing*3);ctx.restore()}
 if(S.p.buff.guard>S.t){ctx.strokeStyle='rgba(255,210,122,.7)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(sx(PL.x),sy(PL.y)-6*cam.z,8*cam.z,0,6.28);ctx.stroke()}
 drawExtraMe(t);label(`${S.name} · ${rShort(p.r,p.s)}`,PL.x,PL.y+bob-1.95,rCol(p.r),11,1)}
function drawFoe(e,t){const T=e.T,f=e.moving&&Math.floor(e.f)%2?1:0,sc=e.boss?1.6:e.king?1.9:e.lord?1.15:e.chief?1.25:1;
 if(e.sea)drawRipple(e.x,e.y,sc,t);else{ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(sx(e.x),sy(e.y),.45*TS*cam.z*sc,.2*TS*cam.z*sc,0,0,6.28);ctx.fill()}
 const s=T.sp==='man'?humSpr(e.robe||T.pal&&T.pal[0]||'#5a2a2a',e.lord?'#e6bd63':T.pal?T.pal[1]:'#2a1010',e.lord?'#1a1414':'#2a2020',f,e.lord?'hero':'m'):beastSpr(T.sp,T.pal,f,/มังกร|กิเลน|บรรพกาล|เทพ/.test(T.n));
 const lx=e.lunge>0?(PL.x-e.x)*.15:0,ly=e.lunge>0?(PL.y-e.y)*.15:0;
 drawSpr(s,e.x+lx,e.y+.35+ly,sc*.5,!!e.fl,e.flash>0?.55:1);if(e.flash>0){ctx.save();ctx.globalCompositeOperation='lighter';glowDot(sx(e.x),sy(e.y)-s.height*sc*.25*cam.z,s.width*sc*.3*cam.z,'#ffffff',e.flash*4);ctx.restore()}
 if(e.frozen>0){ctx.save();ctx.globalCompositeOperation='lighter';glowDot(sx(e.x),sy(e.y)-s.height*sc*.25*cam.z,s.width*sc*.4*cam.z,'#9fe0ff',.7);ctx.restore()}else if(e.stun>0){ctx.fillStyle='#ffe08a';ctx.font=`${Math.round(4*cam.z)}px serif`;ctx.textAlign='center';ctx.fillText('✦',sx(e.x)+Math.sin(t*8)*3*cam.z,sy(e.y)-s.height*sc*.5*cam.z-2*cam.z)}
 if(e.king){ctx.save();ctx.globalCompositeOperation='lighter';glowDot(sx(e.x),sy(e.y)-s.height*sc*.25*cam.z,s.width*sc*.45*cam.z,'#ff3a2a',.25+.1*Math.sin(t*4));ctx.restore()}
 const gap=e.r-PS.r,col=gap>=1?'#ff4a3a':Lof(e.r,e.s)>PS.L+3?'#ffb35c':Lof(e.r,e.s)<PS.L-3?'#9ab0a6':'#ffe08a';
 const top=e.y+.35-s.height*sc*.5/TS;hpBar(e.x,top-.05,e.hp/e.mhp,e.boss||e.lord||e.king?'#ff6a55':'#ff8a5a',e.boss||e.lord||e.king?48:28);
 label(`${gap>=1?'☠ ':''}${e.king?'👑 ':''}${e.name} · ${rShort(e.r,e.s)}${e.gg?' · '+GRD[e.gg].n+(e.holy?'ศักดิ์สิทธิ์':''):''}${e.oroot?' · 源':''}`,e.x,top-.12,col,e.king?12:10)}
function drawBG(x0,y0,vw,vh,z){if(SC.cv){ctx.drawImage(SC.cv,x0,y0,vw,vh,0,0,cw,ch);return}
 const P=CK*TS,nx=Math.ceil(SC.W/CK),ny=Math.ceil(SC.H/CK),c0=Math.max(0,Math.floor(x0/P)),c1=Math.min(nx-1,Math.floor((x0+vw)/P)),r0=Math.max(0,Math.floor(y0/P)),r1=Math.min(ny-1,Math.floor((y0+vh)/P));
 for(let cy=r0;cy<=r1;cy++)for(let cx=c0;cx<=c1;cx++){const c=worldChunk(SC,cx,cy),X=Math.floor((cx*P-x0)*z),Y=Math.floor((cy*P-y0)*z),X2=Math.floor(((cx+1)*P-x0)*z),Y2=Math.floor(((cy+1)*P-y0)*z);ctx.drawImage(c,X,Y,X2-X,Y2-Y)}}
// minimap: interiors show the whole scene; the big overworld shows a window around the player (tap it for the full map)
const MINI_SPAN=200;
// the overworld minimap is painted from the real tiles around the player (with a margin so it is rebuilt only every few dozen steps)
function miniLocal(sc,vx,vy,w,h){let m=sc.mini;if(m&&vx>=m.x&&vy>=m.y&&vx+w<=m.x+m.w&&vy+h<=m.y+m.h&&m.v===sc.t)return m;const M=40,x0=clamp(vx-M,0,sc.W-w-2*M),y0=clamp(vy-M,0,sc.H-h-2*M),W=w+2*M,H=h+2*M;
 ensureArea(sc,x0,y0,x0+W,y0+H);const c=m&&m.c.width===W&&m.c.height===H?m.c:document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d'),img=g.createImageData(W,H),d=img.data,pal=OPAL[sc.w],t=sc.t;
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const v=t[(y0+y)*sc.W+x0+x],col=pal[v],sh=(hash2(x0+x,y0+y)-.5)*10+(v===4?-14:v===6?-8:0)+(v===0?-8:0),k=(y*W+x)*4;d[k]=clamp(col[0]+sh,0,255);d[k+1]=clamp(col[1]+sh,0,255);d[k+2]=clamp(col[2]+sh,0,255);d[k+3]=255}
 g.putImageData(img,0,0);return sc.mini={c,x:x0,y:y0,w:W,h:H,v:sc.t}}
function drawMini(){if(!SC)return;const W=mini.width,H=mini.height;mctx.setTransform(1,0,0,1,0,0);mctx.fillStyle='#071012';mctx.fillRect(0,0,W,H);mctx.imageSmoothingEnabled=false;
 let k,ox,oy;if(SC.ov){const span=MINI_SPAN,spanY=Math.round(span*H/W);k=W/span;let vx=clamp(Math.round(PL.x-span/2),0,Math.max(0,SC.W-span)),vy=clamp(Math.round(PL.y-spanY/2),0,Math.max(0,SC.H-spanY));ox=-vx*k;oy=-vy*k;const m=miniLocal(SC,vx,vy,span,spanY);mctx.drawImage(m.c,vx-m.x,vy-m.y,span,spanY,0,0,W,H)}
 else{const kk=Math.min(W/(SC.W*TS),H/(SC.H*TS));k=kk*TS;ox=(W-SC.W*k)/2;oy=(H-SC.H*k)/2;mctx.imageSmoothingEnabled=true;mctx.drawImage(SC.cv,ox,oy,SC.W*k,SC.H*k)}
 const mx=x=>ox+x*k,my=y=>oy+y*k;
 for(const o of SC.objs){let c=null,r=2*DPR;if(o.k==='city')c=o.ref.own?'#7fe0a0':'#ffd27a',r=3*DPR;else if(o.k==='sect')c=o.ref.own?'#7fe0a0':'#c39bff',r=2.5*DPR;else if(o.k==='dun')c=o.ref.kind==='rift'?'#c39bff':'#ff8a5a';else if(o.k==='plat')c='#ffffff',r=3*DPR;else if(o.k==='lair')c='#ff3a3a',r=2.5*DPR;else if(o.k==='site')c=SITE[o.ref.kind].c,r=2.2*DPR;else if(o.k==='door')c='#e6bd63';else if(o.k==='array')c='#7fe8d0';if(!c&&o.mc)c=o.mc,r=2.5*DPR;if(!c)continue;const X=mx(o.x),Y=my(o.y);if(X<-4||Y<-4||X>W+4||Y>H+4)continue;mctx.fillStyle=c;mctx.fillRect(X-r,Y-r,r*2,r*2)}
 if(SC.kind==='world')for(const q of S.q)if(q.k==='bounty'&&q.w===SC.w){mctx.strokeStyle='#ff4a3a';mctx.lineWidth=1.5*DPR;mctx.beginPath();mctx.arc(mx(q.x),my(q.y),4*DPR,0,6.28);mctx.stroke()}
 mctx.fillStyle='#ff5a4a';for(const e of SC.foes)if(e.boss||e.lord||e.chief||e.raid)mctx.fillRect(mx(e.x)-1.5*DPR,my(e.y)-1.5*DPR,3*DPR,3*DPR);
 mctx.fillStyle='#fff';mctx.beginPath();mctx.arc(mx(PL.x),my(PL.y),3*DPR,0,6.28);mctx.fill();mctx.strokeStyle='#e2533f';mctx.lineWidth=1.5*DPR;mctx.stroke()}

// sea: ripples under sea monsters, whirlpool secret realms, the hero riding a flying sword over water
function drawRipple(x,y,k,t){const X=sx(x),Y=sy(y),z=TS*cam.z*k;ctx.strokeStyle='rgba(220,240,255,.55)';ctx.lineWidth=1.5;for(let i=0;i<2;i++){const p=(t*.8+i*.5)%1;ctx.globalAlpha=.7*(1-p);ctx.beginPath();ctx.ellipse(X,Y,(.4+p*.5)*z,(.17+p*.2)*z,0,0,6.28);ctx.stroke()}ctx.globalAlpha=1}
function drawWhirl(x,y,t){const X=sx(x),Y=sy(y),z=TS*cam.z;ctx.save();for(let i=0;i<4;i++){ctx.strokeStyle=i%2?'rgba(160,120,255,.8)':'rgba(120,220,255,.8)';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(X,Y,(1.5-i*.32)*z,(.8-i*.17)*z,0,t*(2+i)+i,t*(2+i)+i+4.2);ctx.stroke()}
 ctx.globalCompositeOperation='lighter';glowDot(X,Y,1.1*z,'#9a7aff',.5+.15*Math.sin(t*4));ctx.restore()}
function drawFlySword(t){const X=sx(PL.x),Y=sy(PL.y),z=TS*cam.z,c=rCol(S.p.r);ctx.save();ctx.translate(X,Y-.25*z);ctx.rotate(PL.face[0]<0?Math.PI:0);
 ctx.fillStyle='rgba(255,255,255,.35)';ctx.fillRect(-1.6*z,-.04*z,.7*z,.08*z);ctx.fillStyle='#dfe8f0';ctx.beginPath();ctx.moveTo(-.9*z,-.1*z);ctx.lineTo(.8*z,-.07*z);ctx.lineTo(1.05*z,0);ctx.lineTo(.8*z,.07*z);ctx.lineTo(-.9*z,.1*z);ctx.closePath();ctx.fill();
 ctx.fillStyle='#e6bd63';ctx.fillRect(-1.1*z,-.16*z,.22*z,.32*z);ctx.globalCompositeOperation='lighter';glowDot(0,0,.9*z,c,.35);ctx.restore();if(PL.moving)drawRipple(PL.x,PL.y+.1,.9,t)}
