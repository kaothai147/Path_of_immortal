// ═════ แดนมิติลับสรรสร้าง: drawing module (generated from pv/gods.html by pv/mkmxv.py)
const MXV=(function(){
const cv=document.createElement('canvas');let X=cv.getContext('2d');
const TAU=Math.PI*2,PI=Math.PI,sin=Math.sin,cos=Math.cos,hyp=Math.hypot;
let W=0,H=0,DPR=1,GY=0,BG=null,shk=0,flash=0,flashC='255,255,255',GA=1,dark=0;
let sd=1;const R=()=>(sd=sd*16807%2147483647)/2147483647;
const rnd=(a,b)=>a+Math.random()*(b-a);
const ease=k=>k<0?0:k>1?1:k*k*(3-2*k);
const GL={};
function glow(c){let g=GL[c];if(g)return g;g=document.createElement('canvas');g.width=g.height=64;const x=g.getContext('2d'),r=x.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,`rgba(${c},1)`);r.addColorStop(.18,`rgba(${c},.55)`);r.addColorStop(.45,`rgba(${c},.16)`);r.addColorStop(1,`rgba(${c},0)`);x.fillStyle=r;x.fillRect(0,0,64,64);return GL[c]=g}
function G(x,y,r,c,a=1){if(a<=0||r<=0)return;X.globalAlpha=Math.min(1,a)*GA;X.drawImage(glow(c),x-r,y-r,r*2,r*2);X.globalAlpha=GA}
function al(a){X.globalAlpha=a*GA}
function add(){X.globalCompositeOperation='lighter'}
function nrm(){X.globalCompositeOperation='source-over'}
/* ---------- glyphs ---------- */
const GLY=[];sd=99;for(let i=0;i<36;i++){const s=[];const n=3+(R()*3|0);for(let j=0;j<n;j++){const x=R()*8-4,y=R()*8-4,k=R();s.push(k<.45?[x,y,x+R()*8-3,y]:k<.85?[x,y,x,y+R()*8-3]:[x,y,x+R()*5-2.5,y+R()*5])}GLY.push(s)}
function glyph(x,y,z,i){const n=GLY.length,s=GLY[(((Math.floor(i)||0)%n)+n)%n];for(const l of s){X.moveTo(x+l[0]*z/8,y+l[1]*z/8);X.lineTo(x+l[2]*z/8,y+l[3]*z/8)}}
function runeRing(cx,cy,r,n,z,rot,c,a,sy=1){if(r<=1||a<=0)return;X.save();X.translate(cx,cy);X.scale(1,sy);X.strokeStyle=`rgba(${c},${a})`;X.lineWidth=Math.max(1,z*.12);X.beginPath();X.arc(0,0,r+z*.9,0,TAU);X.stroke();X.beginPath();X.arc(0,0,Math.max(1,r-z*.9),0,TAU);X.stroke();for(let i=0;i<n;i++){const an=rot+i/n*TAU;X.save();X.translate(cos(an)*r,sin(an)*r);X.rotate(an+PI/2);X.beginPath();glyph(0,0,z,i*7+3);X.stroke();X.restore()}X.restore()}
/* ---------- sprites ---------- */
const SPR={};
function galSpr(){if(SPR.gal)return SPR.gal;const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');x.globalCompositeOperation='lighter';sd=5;
 const cg=x.createRadialGradient(256,256,0,256,256,90);cg.addColorStop(0,'rgba(255,245,220,.9)');cg.addColorStop(.3,'rgba(255,200,140,.35)');cg.addColorStop(1,'rgba(160,90,255,0)');x.fillStyle=cg;x.fillRect(0,0,512,512);
 for(let i=0;i<3200;i++){const arm=i%3,u=Math.pow(R(),.7),an=arm*TAU/3+u*4.6+(R()-.5)*.6*(1-u*.4),rd=u*235+R()*8;const px=256+cos(an)*rd,py=256+sin(an)*rd;const c2=u<.25?'255,230,190':u<.6?(R()<.5?'190,140,255':'140,180,255'):(R()<.3?'255,140,200':'120,150,255');const s=1+R()*R()*7;x.globalAlpha=.25+R()*.5;x.drawImage(glow(c2),px-s,py-s,s*2,s*2)}
 return SPR.gal=c}
function crescSpr(){if(SPR.cr)return SPR.cr;const c=document.createElement('canvas');c.width=c.height=420;const x=c.getContext('2d');
 let g=x.createRadialGradient(210,210,120,210,210,210);g.addColorStop(0,'rgba(200,220,255,.0)');g.addColorStop(.88,'rgba(170,200,255,.35)');g.addColorStop(1,'rgba(170,200,255,0)');x.fillStyle=g;x.fillRect(0,0,420,420);
 g=x.createRadialGradient(170,170,10,210,210,180);g.addColorStop(0,'#ffffff');g.addColorStop(.6,'#dfe8ff');g.addColorStop(1,'#8aa6e8');x.fillStyle=g;x.beginPath();x.arc(210,210,180,0,TAU);x.fill();
 x.globalCompositeOperation='destination-out';x.beginPath();x.arc(268,168,170,0,TAU);x.fill();
 return SPR.cr=c}
let starPat=null;function cosPat(){if(starPat)return starPat;const c=document.createElement('canvas');c.width=c.height=160;const x=c.getContext('2d');x.fillStyle='#120838';x.fillRect(0,0,160,160);sd=31;x.globalCompositeOperation='lighter';for(let i=0;i<14;i++){const px=R()*160,py=R()*160,r=10+R()*30;const g=x.createRadialGradient(px,py,0,px,py,r);g.addColorStop(0,R()<.5?'rgba(150,80,255,.35)':'rgba(60,120,255,.3)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(px-r,py-r,2*r,2*r)}for(let i=0;i<120;i++){x.fillStyle=`rgba(255,255,255,${.3+R()*.7})`;const s=R()<.9?1:2;x.fillRect(R()*160,R()*160,s,s)}starPat=X.createPattern(c,'repeat');return starPat}
/* ---------- layout ---------- */
const Lo={};
function lay(){const port=W<H*.95;Lo.port=port;Lo.bx=W*(port?.56:.6);Lo.px=W*(port?.12:.2);
 Lo.s=Math.min((GY-20)/490,W*(port?.74:.6)/440);Lo.wy=GY-112*Lo.s-6;Lo.ss=Math.min((GY-20)/600,W*(port?.8:.62)/480);Lo.swy=GY-215*Lo.ss;Lo.ms=Math.min((GY-40)/330,W*(port?.46:.3)/190)}
function rs(){DPR=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=Math.round(W*DPR);cv.height=Math.round(H*DPR);GY=Math.round(Math.min(H*.79,H-128));BG=null;lay()}
/* ---------- background ---------- */
let ISL=[],MOTES=[],CLD=[];
function buildBg(){const c=document.createElement('canvas');c.width=cv.width;c.height=cv.height;const b=c.getContext('2d');b.scale(DPR,DPR);
 let g=b.createLinearGradient(0,0,0,GY);[[0,'#04021a'],[.38,'#160b3c'],[.66,'#40205c'],[.86,'#9c5068'],[1,'#f2b27a']].forEach(s=>g.addColorStop(s[0],s[1]));b.fillStyle=g;b.fillRect(0,0,W,GY+2);
 sd=11;b.globalCompositeOperation='lighter';const M=Math.max(W,H);
 const neb=['120,60,200','40,110,210','210,80,170','240,160,80'];
 for(let i=0;i<36;i++){const x=R()*W,y=R()*GY*.75,r=(70+R()*240)*M/1400,cc=neb[i%4];const rg=b.createRadialGradient(x,y,0,x,y,r);rg.addColorStop(0,`rgba(${cc},.12)`);rg.addColorStop(1,`rgba(${cc},0)`);b.fillStyle=rg;b.fillRect(x-r,y-r,2*r,2*r)}
 const ns=Math.min(1100,W*H/700);for(let i=0;i<ns;i++){const x=R()*W,y=R()*GY*.92,a=R()*R();b.fillStyle=`rgba(255,${230+R()*25|0},${200+R()*55|0},${a})`;const s=R()<.97?1:2;b.fillRect(x,y,s,s)}
 // galaxy band
 b.save();b.translate(W*.5,GY*.32);b.rotate(-.35);b.scale(1,.18);b.globalAlpha=.35;b.drawImage(galSpr(),-M*.5,-M*.5,M,M);b.restore();b.globalAlpha=1;
 b.globalCompositeOperation='source-over';
 // great ringed planet
 const pr=Math.min(W,H)*.085,px=W*.86,py=GY*.2;
 g=b.createRadialGradient(px-pr*.4,py-pr*.4,pr*.1,px,py,pr);g.addColorStop(0,'#f3e4ff');g.addColorStop(.5,'#9d7ad8');g.addColorStop(1,'#2a1550');b.fillStyle=g;b.beginPath();b.arc(px,py,pr,0,TAU);b.fill();
 b.strokeStyle='rgba(255,220,190,.45)';b.lineWidth=pr*.08;b.beginPath();b.ellipse(px,py,pr*1.9,pr*.42,-.3,0,TAU);b.stroke();b.strokeStyle='rgba(255,220,190,.2)';b.lineWidth=pr*.04;b.beginPath();b.ellipse(px,py,pr*2.25,pr*.5,-.3,0,TAU);b.stroke();
 const pr2=pr*.35,px2=W*.68,py2=GY*.1;g=b.createRadialGradient(px2-pr2*.3,py2-pr2*.3,1,px2,py2,pr2);g.addColorStop(0,'#fff6e0');g.addColorStop(1,'#c0805a');b.fillStyle=g;b.beginPath();b.arc(px2,py2,pr2,0,TAU);b.fill();
 // giant statues
 const st=(x,hh,flip)=>{b.save();b.translate(x,GY);const z=hh/100;b.scale(z*(flip?-1:1),z);b.fillStyle='#1b0f30';b.strokeStyle='rgba(255,190,110,.35)';b.lineWidth=1.2/z;b.beginPath();
  b.moveTo(-46,0);b.lineTo(46,0);b.lineTo(40,-10);b.bezierCurveTo(44,-22,30,-26,22,-27);b.lineTo(18,-55);b.quadraticCurveTo(16,-62,8,-64);b.lineTo(5,-68);b.arc(0,-75,8,PI*.35,PI*.65+TAU-.0,true);b.lineTo(-5,-68);b.lineTo(-8,-64);b.quadraticCurveTo(-16,-62,-18,-55);b.lineTo(-22,-27);b.bezierCurveTo(-30,-26,-44,-22,-40,-10);b.closePath();b.fill();b.stroke();
  b.beginPath();b.moveTo(-6,-82);b.lineTo(-3,-93);b.lineTo(0,-86);b.lineTo(3,-93);b.lineTo(6,-82);b.fill();b.stroke();
  b.strokeStyle='rgba(255,200,120,.22)';b.lineWidth=2/z;b.beginPath();b.arc(0,-74,17,0,TAU);b.stroke();b.beginPath();b.arc(0,-52,34,PI*1.08,PI*1.92);b.stroke();b.restore()};
 // mountains
 const mt=(k,base,amp,col,rim)=>{sd=40+k*13;const ph=[R()*9,R()*9,R()*9];b.beginPath();b.moveTo(0,GY);for(let x=0;x<=W+8;x+=8){const y=base-amp*(.55*Math.abs(sin(x*.004+ph[0]))+.3*sin(x*.011+ph[1])+.15*sin(x*.031+ph[2]));b.lineTo(x,y)}b.lineTo(W,GY);b.closePath();b.fillStyle=col;b.fill();b.strokeStyle=rim;b.lineWidth=1.5;b.stroke()};
 mt(0,GY*.82,GY*.28,'#3a1d52','rgba(255,170,140,.25)');
 st(W*.07,GY*.62,0);st(W*.93,GY*.62,1);
 mt(1,GY*.92,GY*.2,'#24123a','rgba(255,180,120,.18)');
 // floating islands
 sd=77;ISL=[];const nI=Lo.port?4:6;
 for(let i=0;i<nI;i++){const x=W*(.08+.84*(i+.5)/nI)+(R()-.5)*W*.06,y=GY*(.22+R()*.3),w=(30+R()*60)*M/1200;ISL.push({x,y,w,wf:R()<.7});
  b.save();b.translate(x,y);g=b.createLinearGradient(0,0,0,w*1.6);g.addColorStop(0,'#5b3a6a');g.addColorStop(1,'rgba(30,15,40,0)');b.fillStyle=g;b.beginPath();b.moveTo(-w,0);for(let j=0;j<=8;j++){const u=j/8;b.lineTo(-w+u*2*w,(sin(u*PI))*w*(1.1+R()*.5)+R()*w*.2)}b.lineTo(w,0);b.closePath();b.fill();
  b.fillStyle='#2f6a5a';b.beginPath();b.ellipse(0,0,w,w*.16,0,0,TAU);b.fill();b.fillStyle='rgba(160,255,200,.25)';b.beginPath();b.ellipse(0,-w*.03,w*.9,w*.08,0,0,TAU);b.fill();
  for(let j=0;j<5;j++){const tx=(R()-.5)*w*1.5;b.fillStyle='#1f4a40';b.beginPath();b.arc(tx,-w*.12,w*.09+R()*w*.06,0,TAU);b.fill()}
  if(R()<.75){const pz=w*.012;b.fillStyle='#2a1030';for(let k=0;k<3;k++){const yy=-w*.12-k*9*pz,ww=(14-k*3.5)*pz;b.beginPath();b.moveTo(-ww-4*pz,yy);b.quadraticCurveTo(0,yy-6*pz,ww+4*pz,yy);b.lineTo(ww*.7,yy-5*pz);b.lineTo(-ww*.7,yy-5*pz);b.closePath();b.fill();b.fillStyle='rgba(255,200,120,.7)';b.fillRect(-1.5*pz,yy-4*pz,3*pz,3*pz);b.fillStyle='#2a1030'}}
  b.restore()}
 // ground
 g=b.createLinearGradient(0,GY,0,H);g.addColorStop(0,'#3a2242');g.addColorStop(.25,'#21122c');g.addColorStop(1,'#0a0510');b.fillStyle=g;b.fillRect(0,GY,W,H-GY);
 b.strokeStyle='rgba(255,200,130,.07)';b.lineWidth=1;const vx=W*.5,vy=GY-H*.35;for(let i=-24;i<=24;i++){const x=W*.5+i*W*.08;b.beginPath();const k=(GY-vy)/(H-vy);b.moveTo(vx+(x-vx)*k,GY);b.lineTo(x,H);b.stroke()}
 for(let i=1;i<12;i++){const y=GY+(H-GY)*Math.pow(i/12,1.7);b.beginPath();b.moveTo(0,y);b.lineTo(W,y);b.stroke()}
 g=b.createLinearGradient(0,GY-30,0,GY+8);g.addColorStop(0,'rgba(255,190,120,0)');g.addColorStop(.8,'rgba(255,190,120,.25)');g.addColorStop(1,'rgba(255,190,120,0)');b.fillStyle=g;b.fillRect(0,GY-30,W,38);
 BG=c;
 MOTES=[];for(let i=0;i<80;i++)MOTES.push({x:Math.random()*W,y:Math.random()*H,v:6+Math.random()*22,r:1+Math.random()*2.5,p:Math.random()*9});
 CLD=[];for(let i=0;i<9;i++)CLD.push({x:Math.random()*W,y:GY*(.7+Math.random()*.25),r:(60+Math.random()*120)*M/1200,v:4+Math.random()*8})}
function drawWorld(t,acc){X.drawImage(BG,0,0,W,H);add();
 // aurora curtains
 for(let k=0;k<3;k++){const y0=GY*(.12+k*.09),hh=GY*.2,cc=['80,255,200','170,120,255','255,150,200'][k];X.beginPath();for(let x=0;x<=W;x+=W/48){const y=y0+sin(x*.005+t*.25+k*2)*GY*.05+sin(x*.013-t*.4+k)*GY*.02;x?X.lineTo(x,y):X.moveTo(x,y)}for(let x=W;x>=0;x-=W/48){const y=y0+hh+sin(x*.005+t*.25+k*2)*GY*.05;X.lineTo(x,y)}X.closePath();const g=X.createLinearGradient(0,y0-GY*.05,0,y0+hh);g.addColorStop(0,`rgba(${cc},0)`);g.addColorStop(.25,`rgba(${cc},${.07+.03*sin(t*.7+k)})`);g.addColorStop(1,`rgba(${cc},0)`);X.fillStyle=g;X.fill()}
 // waterfalls
 X.lineWidth=2;for(const s of ISL){if(!s.wf)continue;const x=s.x+s.w*.55,len=GY*.5;const g=X.createLinearGradient(0,s.y,0,s.y+len);g.addColorStop(0,'rgba(190,230,255,.55)');g.addColorStop(1,'rgba(190,230,255,0)');X.strokeStyle=g;X.setLineDash([7,9]);X.lineDashOffset=-t*70;X.beginPath();X.moveTo(x,s.y);X.lineTo(x+2,s.y+len);X.stroke();X.lineDashOffset=-t*55+5;X.beginPath();X.moveTo(x+3,s.y);X.lineTo(x+5,s.y+len*.8);X.stroke();X.setLineDash([]);G(x+2,s.y+3,s.w*.25,'200,230,255',.25)}
 for(const c of CLD){c.x+=c.v*0.016;if(c.x>W+c.r)c.x=-c.r;G(c.x,c.y,c.r,'255,190,170',.12);G(c.x+c.r*.5,c.y+c.r*.1,c.r*.7,'255,200,190',.08)}
 nrm()}
function drawMotes(t,dt,acc){add();for(const m of MOTES){m.y-=m.v*dt;m.x+=sin(t+m.p)*.2;if(m.y<-10){m.y=H+10;m.x=Math.random()*W}G(m.x,m.y,m.r*3,acc,.35+.25*sin(t*3+m.p))}nrm()}
/* ---------- boss pillars ---------- */
function pillar(x,base,w,h,acc,t,lit){const g=X.createLinearGradient(x-w/2,0,x+w/2,0);g.addColorStop(0,'#2a2036');g.addColorStop(.35,'#6d5a78');g.addColorStop(.6,'#4a3c58');g.addColorStop(1,'#1c1426');X.fillStyle=g;X.fillRect(x-w/2,base-h,w,h);
 X.fillStyle='#5c4a68';X.fillRect(x-w*.62,base-h-w*.18,w*1.24,w*.2);X.fillRect(x-w*.62,base-w*.2,w*1.24,w*.2);X.fillStyle='#3a2c48';X.fillRect(x-w*.55,base-h-w*.3,w*1.1,w*.12);
 X.strokeStyle='rgba(0,0,0,.35)';X.lineWidth=1;for(let i=1;i<6;i++){const y=base-h*i/6;X.beginPath();X.moveTo(x-w/2,y);X.lineTo(x+w/2,y);X.stroke()}
 add();const pu=.5+.5*sin(t*2+x);X.strokeStyle=`rgba(${acc},${.35+.5*pu*lit})`;X.lineWidth=Math.max(1.2,w*.05);const n=Math.max(4,h/(w*.55)|0);for(let i=0;i<n;i++){X.beginPath();glyph(x,base-h*.08-i*(h*.84/n),w*.42,i*5+(x|0));X.stroke()}
 G(x,base-h-w*.45,w*(.8+.2*pu),acc,.7*lit+.2);G(x,base-h*.5,w*1.6,acc,.08*lit);nrm()}
/* ---------- primitives ---------- */
function limb(x1,y1,x2,y2,w1,w2,cA,cB){const dx=x2-x1,dy=y2-y1,l=hyp(dx,dy)||1,nx=-dy/l,ny=dx/l,tn=Math.atan2(ny,nx);X.beginPath();X.moveTo(x1+nx*w1/2,y1+ny*w1/2);X.lineTo(x2+nx*w2/2,y2+ny*w2/2);X.arc(x2,y2,w2/2,tn,tn-PI,true);X.lineTo(x1-nx*w1/2,y1-ny*w1/2);X.arc(x1,y1,w1/2,tn+PI,tn,true);X.closePath();
 if(cB){const g=X.createLinearGradient(x1+nx*w1/2,y1+ny*w1/2,x1-nx*w1/2,y1-ny*w1/2);g.addColorStop(0,cA);g.addColorStop(.42,cB);g.addColorStop(1,cA);X.fillStyle=g}else X.fillStyle=cA;X.fill()}
function disc(x,y,r){X.beginPath();X.arc(x,y,r,0,TAU);X.fill()}
function gem(x,y,r,acc){X.fillStyle='#fff';disc(x,y,r);add();G(x,y,r*4,acc,.9);nrm();X.fillStyle=`rgba(${acc},.9)`;disc(x,y,r*.6)}
/* ---------- god figure (origin = waist, units ~ 1/420 of height) ---------- */
function haloBack(B,t){const cy=-150;add();G(0,cy,270,B.acc,.32);
 switch(B.halo){
 case'sun':{X.save();X.translate(0,cy);X.rotate(t*.04);for(let i=0;i<48;i++){X.rotate(TAU/48);const l=i%2?175:235+10*sin(t*2+i);X.fillStyle=`rgba(${B.acc},${i%2?.07:.13})`;X.beginPath();X.moveTo(0,-7);X.lineTo(l,0);X.lineTo(0,7);X.fill()}X.restore();
  const g=X.createRadialGradient(0,cy,0,0,cy,150);g.addColorStop(0,'rgba(255,250,230,.55)');g.addColorStop(.55,`rgba(${B.acc},.22)`);g.addColorStop(.9,`rgba(${B.acc},.45)`);g.addColorStop(1,`rgba(${B.acc},0)`);X.fillStyle=g;disc(0,cy,150);
  X.save();X.translate(0,cy);for(let i=0;i<40;i++){const a=i/40*TAU+t*.15,f=12+8*sin(t*5+i*2.3);X.fillStyle=`rgba(255,${150+i%3*30},60,.35)`;X.beginPath();X.moveTo(cos(a-.06)*146,sin(a-.06)*146);X.quadraticCurveTo(cos(a)*(150+f*1.4),sin(a)*(150+f*1.4),cos(a+.09)*(152+f*2),sin(a+.09)*(152+f*2));X.lineTo(cos(a+.06)*146,sin(a+.06)*146);X.fill()}X.restore();
  runeRing(0,cy,124,30,11,-t*.12,B.acc,.6);runeRing(0,cy,96,22,8,t*.18,'255,240,200',.4);break}
 case'moon':{const s=crescSpr();X.save();X.translate(0,cy-6);X.rotate(-.5+sin(t*.3)*.05);al(.95);X.drawImage(s,-175,-175,350,350);X.restore();al(1);
  for(let i=0;i<14;i++){const a=t*.25+i/14*TAU;G(cos(a)*190,cy+sin(a)*70-20,6+3*sin(t*3+i),'200,220,255',.9)}
  runeRing(0,cy,150,34,10,t*.08,'180,210,255',.45,.9);break}
 case'gal':{X.save();X.translate(0,cy);X.rotate(t*.06);X.scale(1,.92);al(.95);const s=galSpr();X.drawImage(s,-250,-250,500,500);X.restore();al(1);
  runeRing(0,cy,170,40,11,t*.1,'230,200,255',.55);runeRing(0,cy,132,28,9,-t*.16,'255,230,180',.45);
  X.save();X.translate(0,cy);X.rotate(-t*.2);X.strokeStyle='rgba(255,235,200,.35)';X.lineWidth=2;for(let i=0;i<12;i++){X.rotate(TAU/12);X.beginPath();X.moveTo(60,0);X.lineTo(118,0);X.stroke()}X.restore();break}
 case'dragon':{const g=X.createRadialGradient(0,cy,100,0,cy,200);g.addColorStop(0,'rgba(255,200,80,0)');g.addColorStop(.8,'rgba(255,170,60,.3)');g.addColorStop(1,'rgba(255,120,40,0)');X.fillStyle=g;disc(0,cy,200);runeRing(0,cy,150,32,11,t*.1,'255,210,120',.55);break}
 case'titan':{G(0,-300,200,B.acc,.25);break}}
 nrm();
 if(B.halo==='dragon'){for(let k=0;k<9;k++){const base=k/9*TAU+t*.3,pts=[];for(let j=0;j<24;j++){const a=base-j*.055,r=180+sin(j*.45-t*3+k)*12;pts.push([cos(a)*r*1.08,cy+sin(a)*r*.92])}pts.reverse();serp(pts,10,k%3?'#ffd36a':'#ff9a3a','#7a3a10','255,200,90',1)}}}
function mandorla(B,t){add();for(let k=0;k<2;k++){X.beginPath();const n=72;for(let i=0;i<=n;i++){const a=i/n*TAU;const r=1+.06*sin(a*7+t*4+k*2)+.04*sin(a*13-t*6);let x=cos(a)*128*B.bw*r,y=-70+sin(a)*190*r;if(sin(a)<-.55)y-=(-sin(a)-.55)*110*(1+.35*sin(t*3+a*5+k));i?X.lineTo(x,y):X.moveTo(x,y)}X.closePath();const g=X.createRadialGradient(0,-90,30,0,-90,240);g.addColorStop(0,`rgba(${B.acc},0)`);g.addColorStop(.72,`rgba(${B.acc},${.08-k*.03})`);g.addColorStop(1,`rgba(${B.acc},.28)`);X.fillStyle=g;X.fill()}nrm()}
function ribbon(B,t,side,front){const pts=[];const n=26;for(let i=0;i<=n;i++){const u=i/n;let x,y;if(front){x=-55*side+u*200*side+sin(u*5-t*1.7)*10;y=18+u*50+sin(u*6-t*1.9)*14}else{x=side*(55+u*175)+sin(u*5+t*1.6+side)*22;y=-105-u*70+sin(u*4.5-t*1.3+side)*34}pts.push([x,y,(front?8:11)*(1-u*.8)])}
 X.beginPath();for(let i=0;i<=n;i++){const p=pts[i],q=pts[Math.min(n,i+1)],r=pts[Math.max(0,i-1)];const dx=q[0]-r[0],dy=q[1]-r[1],l=hyp(dx,dy)||1;X.lineTo(p[0]-dy/l*p[2],p[1]+dx/l*p[2])}for(let i=n;i>=0;i--){const p=pts[i],q=pts[Math.min(n,i+1)],r=pts[Math.max(0,i-1)];const dx=q[0]-r[0],dy=q[1]-r[1],l=hyp(dx,dy)||1;X.lineTo(p[0]+dy/l*p[2],p[1]-dx/l*p[2])}X.closePath();
 const g=X.createLinearGradient(pts[0][0],pts[0][1],pts[n][0],pts[n][1]);g.addColorStop(0,B.rib);g.addColorStop(1,B.rib2||'rgba(255,255,255,.15)');X.fillStyle=g;X.fill();X.strokeStyle=B.trim;X.lineWidth=1.2;X.stroke()}
function robeLow(B,t){const bw=B.bw,w=t*1.4;X.beginPath();X.moveTo(-40*bw,-6);X.bezierCurveTo(-62*bw,30,-92*bw,70,-104*bw,108);const hem=[];for(let i=0;i<=12;i++){const x=(-104+i*208/12)*bw,y=108+sin(w+i*.9)*5+(i%2?7:0);hem.push([x,y]);X.lineTo(x,y)}X.bezierCurveTo(92*bw,70,62*bw,30,40*bw,-6);X.closePath();
 if(B.cos){X.fillStyle=cosPat();X.fill();const g=X.createLinearGradient(0,0,0,110);g.addColorStop(0,'rgba(60,20,120,.2)');g.addColorStop(1,'rgba(0,0,0,.45)');X.fillStyle=g;X.fill()}else{const g=X.createLinearGradient(-100*bw,0,100*bw,0);g.addColorStop(0,B.robeD);g.addColorStop(.45,B.robe);g.addColorStop(1,B.robeD);X.fillStyle=g;X.fill();const g2=X.createLinearGradient(0,0,0,112);g2.addColorStop(0,'rgba(0,0,0,0)');g2.addColorStop(1,'rgba(0,0,0,.35)');X.fillStyle=g2;X.fill()}
 X.strokeStyle='rgba(0,0,0,.25)';X.lineWidth=2;for(let i=-3;i<=3;i++){if(!i)continue;X.beginPath();X.moveTo(i*9*bw,4);X.quadraticCurveTo(i*20*bw+sin(w+i)*4,60,i*30*bw,104);X.stroke()}
 X.strokeStyle=B.trim;X.lineWidth=4;X.beginPath();hem.forEach((p,i)=>i?X.lineTo(p[0],p[1]-3):X.moveTo(p[0],p[1]-3));X.stroke();
 // apron
 X.beginPath();X.moveTo(-15*bw,-4);X.lineTo(15*bw,-4);X.lineTo(26*bw,104);X.quadraticCurveTo(0,114,-26*bw,104);X.closePath();X.fillStyle=B.apron||B.robeD;X.fill();X.strokeStyle=B.trim;X.lineWidth=2.5;X.stroke();
 add();X.strokeStyle=`rgba(${B.acc},.55)`;X.lineWidth=1.5;for(let i=0;i<4;i++){X.beginPath();glyph(0,14+i*22,12,i*3+1);X.stroke()}nrm();
 if(B.armor){for(const s of[-1,1])for(let i=0;i<3;i++){X.save();X.translate(s*(26+i*14)*bw,8+i*3);X.rotate(s*(.12+i*.1));const g=X.createLinearGradient(-9,0,9,0);g.addColorStop(0,'#7a5a1a');g.addColorStop(.5,'#f3d27a');g.addColorStop(1,'#7a5a1a');X.fillStyle=g;X.beginPath();X.moveTo(-9,0);X.lineTo(9,0);X.lineTo(8,46);X.quadraticCurveTo(0,54,-8,46);X.closePath();X.fill();X.strokeStyle='#4a320a';X.lineWidth=1;X.stroke();X.restore()}}
 // cloud seat
 add();for(let i=-6;i<=6;i++){const x=i*20*bw+sin(t*.8+i)*6,y=116+sin(t+i*1.7)*4;G(x,y,40+8*sin(t*1.3+i),B.cloud||'255,235,215',.22)}nrm();
 X.fillStyle='rgba(255,245,235,.12)';for(let i=-4;i<=4;i++){X.beginPath();X.ellipse(i*28*bw+sin(t*.6+i)*5,120,30,10,0,0,TAU);X.fill()}}
function torso(B,t,br){const bw=B.bw;X.beginPath();X.moveTo(-38*bw,0);X.bezierCurveTo(-44*bw,-50,-50*bw,-90,-60*bw,-112);X.quadraticCurveTo(-56*bw,-127+br,-30*bw,-129+br);X.lineTo(30*bw,-129+br);X.quadraticCurveTo(56*bw,-127+br,60*bw,-112);X.bezierCurveTo(50*bw,-90,44*bw,-50,38*bw,0);X.closePath();
 let g=X.createLinearGradient(-60*bw,0,60*bw,0);
 if(B.stone){g.addColorStop(0,'#2c2a34');g.addColorStop(.45,'#8a8494');g.addColorStop(1,'#2a2632')}else if(B.armor){g.addColorStop(0,'#6a4a12');g.addColorStop(.4,'#f6dc8a');g.addColorStop(.6,'#c9952e');g.addColorStop(1,'#5a3c0c')}else if(B.cos){X.fillStyle=cosPat();X.fill();g.addColorStop(0,'rgba(0,0,0,.5)');g.addColorStop(.5,'rgba(120,60,220,.15)');g.addColorStop(1,'rgba(0,0,0,.5)')}else{g.addColorStop(0,B.robeD);g.addColorStop(.45,B.robe);g.addColorStop(1,B.robeD)}
 X.fillStyle=g;X.fill();
 if(B.chest){X.beginPath();X.moveTo(-24*bw,-128);X.lineTo(0,-70);X.lineTo(24*bw,-128);X.closePath();const sg=X.createLinearGradient(0,-128,0,-70);sg.addColorStop(0,B.skin);sg.addColorStop(1,B.skinD);X.fillStyle=sg;X.fill()}
 if(B.armor){X.strokeStyle='#5a3c0c';X.lineWidth=2;X.beginPath();X.moveTo(-40*bw,-100);X.quadraticCurveTo(0,-80,40*bw,-100);X.moveTo(-36*bw,-70);X.quadraticCurveTo(0,-56,36*bw,-70);for(let i=0;i<3;i++){X.moveTo(-26*bw,-48+i*14);X.quadraticCurveTo(0,-42+i*14,26*bw,-48+i*14)}X.moveTo(0,-128);X.lineTo(0,-60);X.stroke();
  X.fillStyle='#ffe9a8';X.beginPath();X.moveTo(-14,-110);X.quadraticCurveTo(0,-122,14,-110);X.quadraticCurveTo(0,-96,-14,-110);X.fill()}
 if(B.stone){add();X.strokeStyle=`rgba(${B.acc},${.6+.3*sin(t*2)})`;X.lineWidth=2.2;X.beginPath();for(const c of CRK){X.moveTo(c[0][0]*bw,c[0][1]);for(let i=1;i<c.length;i++)X.lineTo(c[i][0]*bw,c[i][1])}X.stroke();X.strokeStyle=`rgba(${B.acc},.25)`;X.lineWidth=6;X.stroke();nrm()}
 if(!B.armor&&!B.stone){X.strokeStyle=B.trim;X.lineWidth=7;X.beginPath();X.moveTo(-27*bw,-128);X.lineTo(B.chest?-2:10,B.chest?-70:-40);X.moveTo(27*bw,-128);X.lineTo(B.chest?2:-4,B.chest?-70:-50);X.stroke();X.strokeStyle='rgba(0,0,0,.3)';X.lineWidth=1;X.stroke()}
 // necklace
 X.strokeStyle=B.trim;X.lineWidth=3;X.beginPath();X.moveTo(-22*bw,-126);X.quadraticCurveTo(0,-96,22*bw,-126);X.stroke();for(let i=-3;i<=3;i++){X.fillStyle=B.trim;disc(i*6,-108+Math.abs(i)*-3+ (i*i)*.2,2.4)}gem(0,-100,4.5,B.acc);
 // belt
 const bg=X.createLinearGradient(0,-12,0,6);bg.addColorStop(0,'#f6dc8a');bg.addColorStop(1,'#8a6018');X.fillStyle=bg;X.beginPath();X.moveTo(-40*bw,-12);X.quadraticCurveTo(0,-4,40*bw,-12);X.lineTo(40*bw,2);X.quadraticCurveTo(0,10,-40*bw,2);X.closePath();X.fill();gem(0,-2,5,B.acc)}
function armOf(B,t,i,s){const A=B.arms[i],ph=t*.9+i*1.3+(s<0?.6:0);let a1=A[0]+sin(ph)*.05,a2=A[1]+sin(ph+.7)*.08;if(B.atkPose&&A[3]){a1+=B.atkPose*-.6;a2+=B.atkPose*-.7}if(s<0){a1=PI-a1;a2=PI-a2}const front=A[3];const sx=s*(front?54:44)*B.bw,sy=front?-114:-108,l1=B.l1||52,l2=B.l2||48;const ex=sx+cos(a1)*l1,ey=sy+sin(a1)*l1,hx=ex+cos(a2)*l2,hy=ey+sin(a2)*l2;return{sx,sy,ex,ey,hx,hy,a1,a2,front,it:Array.isArray(A[2])?A[2][s>0?0:1]:A[2]}}
function arm(B,t,i,s){const a=armOf(B,t,i,s);
 if(B.armor){limb(a.sx,a.sy,a.ex,a.ey,22,18,'#6a4a12','#e9c870')}else if(B.stone){limb(a.sx,a.sy,a.ex,a.ey,26,22,'#3a3644','#8d8798')}else{limb(a.sx,a.sy,a.ex,a.ey,20,32,B.robeD,B.robe);X.strokeStyle=B.trim;X.lineWidth=3;X.beginPath();const dx=a.ex-a.sx,dy=a.ey-a.sy,l=hyp(dx,dy),nx=-dy/l,ny=dx/l;X.moveTo(a.ex-nx*16,a.ey-ny*16);X.lineTo(a.ex+nx*16,a.ey+ny*16);X.stroke()}
 if(B.stone)limb(a.ex,a.ey,a.hx,a.hy,20,16,'#34303e','#9a94a6');else limb(a.ex,a.ey,a.hx,a.hy,13,10,B.skinD,B.skin);
 X.strokeStyle=B.trim;X.lineWidth=3.2;X.beginPath();const wx=a.ex+(a.hx-a.ex)*.78,wy=a.ey+(a.hy-a.ey)*.78,dx=a.hx-a.ex,dy=a.hy-a.ey,l=hyp(dx,dy)||1;X.moveTo(wx-dy/l*6,wy+dx/l*6);X.lineTo(wx+dy/l*6,wy-dx/l*6);X.stroke();
 X.fillStyle=B.stone?'#7d7788':B.skin;disc(a.hx,a.hy,B.stone?10:7.5);
 if(B.armor&&a.front){X.save();X.translate(a.sx,a.sy);X.scale(s,1);const g=X.createLinearGradient(-6,-20,20,10);g.addColorStop(0,'#fff2c0');g.addColorStop(1,'#8a6018');X.fillStyle=g;X.beginPath();X.moveTo(-14,-6);X.quadraticCurveTo(6,-26,24,-8);X.lineTo(34,-22);X.lineTo(28,4);X.quadraticCurveTo(10,10,-10,6);X.closePath();X.fill();X.strokeStyle='#4a320a';X.lineWidth=1;X.stroke();gem(10,-6,2.6,B.acc);X.restore()}
 item(B,a.it,a.hx,a.hy,a.a2,t,s)}
function item(B,k,x,y,a,t,s){if(!k)return;X.save();X.translate(x,y);switch(k){
 case'sword':{X.rotate(a);add();G(55,0,46,B.acc,.45);nrm();X.fillStyle=B.trim;X.fillRect(-14,-2.5,16,5);X.fillRect(2,-10,5,20);const g=X.createLinearGradient(8,0,110,0);g.addColorStop(0,'#ffffff');g.addColorStop(1,`rgba(${B.acc},.9)`);X.fillStyle=g;X.beginPath();X.moveTo(8,-4.5);X.lineTo(98,-3);X.lineTo(112,0);X.lineTo(98,3);X.lineTo(8,4.5);X.closePath();X.fill();break}
 case'halberd':{X.rotate(a-PI/2);X.fillStyle='#5a3a1a';X.fillRect(-2.5,-120,5,190);X.fillStyle=B.trim;X.beginPath();X.moveTo(0,-150);X.lineTo(6,-118);X.lineTo(-6,-118);X.closePath();X.fill();X.beginPath();X.moveTo(3,-118);X.quadraticCurveTo(34,-128,30,-96);X.quadraticCurveTo(18,-108,3,-102);X.closePath();X.fill();add();G(0,-128,26,B.acc,.5);nrm();X.fillStyle='#c02020';X.beginPath();X.moveTo(-2,-100);X.quadraticCurveTo(-18,-86,-10,-70);X.lineTo(-2,-90);X.fill();break}
 case'wheel':{X.rotate(t*1.6*s);add();G(0,0,36,B.acc,.6);nrm();X.strokeStyle=B.trim;X.lineWidth=3.2;X.beginPath();X.arc(0,0,16,0,TAU);X.stroke();X.lineWidth=1.8;X.beginPath();for(let i=0;i<8;i++){const q=i/8*TAU;X.moveTo(cos(q)*4,sin(q)*4);X.lineTo(cos(q)*19,sin(q)*19)}X.stroke();X.fillStyle='#fff';disc(0,0,3.5);break}
 case'bell':{X.rotate(sin(t*2)*.2);X.fillStyle=B.trim;X.beginPath();X.moveTo(-3,-14);X.lineTo(3,-14);X.lineTo(4,-8);X.quadraticCurveTo(12,-6,13,10);X.lineTo(-13,10);X.quadraticCurveTo(-12,-6,-4,-8);X.closePath();X.fill();X.strokeStyle='#6a4a10';X.lineWidth=1;X.stroke();add();G(0,4,22,B.acc,.4);nrm();break}
 case'lotus':{add();G(0,-6,30,'255,150,200',.6);nrm();for(let i=0;i<7;i++){const q=-PI/2+(i-3)*.42;X.save();X.rotate(q+PI/2);const g=X.createLinearGradient(0,0,0,-20);g.addColorStop(0,'#ff6fa8');g.addColorStop(1,'#ffe4f0');X.fillStyle=g;X.beginPath();X.moveTo(0,0);X.quadraticCurveTo(8,-10,0,-22);X.quadraticCurveTo(-8,-10,0,0);X.fill();X.restore()}break}
 case'orb':{add();G(0,-10,34,B.acc,.9);nrm();const g=X.createRadialGradient(-3,-14,1,0,-10,10);g.addColorStop(0,'#fff');g.addColorStop(1,`rgba(${B.acc},.7)`);X.fillStyle=g;disc(0,-10,10);break}
 case'flame':{add();for(let i=0;i<5;i++){const f=sin(t*9+i*2)*3;G(f*.6,-8-i*6,16-i*2.4,i<2?'255,240,200':'255,140,40',.7)}nrm();break}
 case'mirror':{X.fillStyle=B.trim;disc(0,-12,15);const g=X.createRadialGradient(-4,-16,1,0,-12,12);g.addColorStop(0,'#ffffff');g.addColorStop(1,'#9ab8e8');X.fillStyle=g;disc(0,-12,12);add();G(0,-12,34,'200,230,255',.45);nrm();break}
 case'moon':{X.rotate(-.4);add();G(0,-10,30,'190,215,255',.6);nrm();X.drawImage(crescSpr(),-18,-28,36,36);break}
 case'mudra':{add();G(0,0,18,B.acc,.6);nrm();break}
 }X.restore()}
function head(B,t,br){X.save();X.translate(0,br);const hy=-168;
 // hair back
 X.fillStyle=B.hair;X.beginPath();X.ellipse(0,hy-2,30,36,0,0,TAU);X.fill();
 if(B.longHair){for(const s of[-1,1]){X.beginPath();X.moveTo(s*24,hy-12);X.bezierCurveTo(s*48,hy+30,s*(40+sin(t*1.2)*8),hy+90,s*(56+sin(t*1.3+s)*10),hy+150);X.lineTo(s*(40+sin(t*1.3+s)*8),hy+150);X.bezierCurveTo(s*30,hy+90,s*22,hy+30,s*10,hy-14);X.closePath();X.fill()}}
 if(B.faces3){for(const s of[-1,1]){X.save();X.translate(s*27,hy+2);X.rotate(s*.55);X.scale(.82,.9);faceShape(B);eyes(B,t,.8);X.fillStyle=B.trim;X.fillRect(-16,-34,32,5);X.restore()}}
 // neck
 limb(0,-146,0,-124,17,22,B.skinD,B.skin);
 X.save();X.translate(0,hy);faceShape(B);
 // ears + earrings
 X.fillStyle=B.skinD;X.beginPath();X.ellipse(-23,2,4,8,0,0,TAU);X.ellipse(23,2,4,8,0,0,TAU);X.fill();
 if(!B.stone){X.strokeStyle=B.trim;X.lineWidth=1.6;X.beginPath();X.moveTo(-23,9);X.lineTo(-24,28);X.moveTo(23,9);X.lineTo(24,28);X.stroke();gem(-24,30,2.6,B.acc);gem(24,30,2.6,B.acc)}
 eyes(B,t,1);
 // nose & mouth
 X.strokeStyle='rgba(60,20,10,.35)';X.lineWidth=1.2;X.beginPath();X.moveTo(0,-2);X.quadraticCurveTo(2,8,-1,11);X.stroke();X.fillStyle=B.stone?'#3a3644':B.lip||'#b04848';X.beginPath();X.moveTo(-6,19);X.quadraticCurveTo(0,16,6,19);X.quadraticCurveTo(0,23,-6,19);X.fill();
 // third eye
 if(B.eye3!==false){add();G(0,-17,14,B.acc,.8+.2*sin(t*3));nrm();X.fillStyle='#fff';X.beginPath();X.moveTo(0,-23);X.quadraticCurveTo(2.6,-17,0,-11);X.quadraticCurveTo(-2.6,-17,0,-23);X.fill()}
 // front hair
 if(!B.stone&&B.crown!=='helm'){X.fillStyle=B.hair;X.beginPath();X.moveTo(-26,-6);X.quadraticCurveTo(-28,-30,0,-32);X.quadraticCurveTo(28,-30,26,-6);X.quadraticCurveTo(18,-24,0,-26);X.quadraticCurveTo(-18,-24,-26,-6);X.fill()}
 X.restore();crown(B,t,hy);X.restore()}
function faceShape(B){X.beginPath();X.moveTo(0,-30);X.bezierCurveTo(25,-30,26,-2,22,10);X.bezierCurveTo(18,26,8,32,0,33);X.bezierCurveTo(-8,32,-18,26,-22,10);X.bezierCurveTo(-26,-2,-25,-30,0,-30);const g=X.createRadialGradient(-6,-4,4,0,0,34);if(B.stone){g.addColorStop(0,'#a49eb0');g.addColorStop(1,'#3a3644')}else{g.addColorStop(0,B.skin);g.addColorStop(1,B.skinD)}X.fillStyle=g;X.fill()}
function eyes(B,t,z){const bl=(t%5)<.12?.2:1;for(const s of[-1,1]){X.strokeStyle=B.stone?'#2a2630':'rgba(40,20,10,.8)';X.lineWidth=1.8;X.beginPath();X.moveTo(s*4,-10);X.quadraticCurveTo(s*10,-14,s*17,-10);X.stroke();X.fillStyle=B.stone?`rgba(${B.acc},1)`:'#fff7e6';X.beginPath();X.moveTo(s*3.5,-3);X.quadraticCurveTo(s*10,-7*bl,s*16,-3);X.quadraticCurveTo(s*10,1*bl,s*3.5,-3);X.fill();add();G(s*10,-3.5,7*z,B.acc,.75);nrm();X.fillStyle=`rgba(${B.eyeC||B.acc},1)`;disc(s*10,-3.5,1.8*bl)}}
function crown(B,t,hy){const c=B.crown;add();G(0,hy-40,40,B.acc,.4);nrm();
 const leafG=(y0,y1)=>{const g=X.createLinearGradient(0,y0,0,y1);g.addColorStop(0,'#fff3c0');g.addColorStop(.5,'#f0c050');g.addColorStop(1,'#8a5a10');return g};
 if(c==='tall'||c==='cosmic'){const L=[[-21,16],[-11,26],[0,40],[11,26],[21,16]];for(const[x,h]of L){X.fillStyle=leafG(hy-28-h,hy-28);X.beginPath();X.moveTo(x-7,hy-26);X.quadraticCurveTo(x-8,hy-28-h*.6,x,hy-28-h);X.quadraticCurveTo(x+8,hy-28-h*.6,x+7,hy-26);X.fill();X.strokeStyle='#6a4008';X.lineWidth=.8;X.stroke();gem(x,hy-30-h*.38,2.2,B.acc)}X.fillStyle=leafG(hy-32,hy-22);X.fillRect(-25,hy-32,50,8);gem(0,hy-28,3,B.acc);
  if(c==='cosmic'){add();for(let i=0;i<9;i++){const a=t*.8+i/9*TAU;G(cos(a)*34,hy-62+sin(a)*7,5,'255,240,220',.9)}X.strokeStyle='rgba(230,210,255,.4)';X.lineWidth=1;X.beginPath();X.ellipse(0,hy-62,34,7,0,0,TAU);X.stroke();nrm()}}
 else if(c==='moon'){X.fillStyle=leafG(hy-50,hy-24);X.beginPath();X.arc(0,hy-38,16,PI*.15,PI*.85,true);X.arc(0,hy-46,13,PI*.8,PI*.2,false);X.fill();gem(0,hy-34,3,'190,215,255');for(const s of[-1,1]){X.strokeStyle='#e8d8a8';X.lineWidth=1.6;X.beginPath();X.moveTo(s*14,hy-26);X.lineTo(s*34,hy-46);X.stroke();gem(s*34,hy-46,2.4,'190,215,255')}}
 else if(c==='helm'){X.fillStyle=leafG(hy-50,hy-10);X.beginPath();X.moveTo(-28,hy-4);X.quadraticCurveTo(-30,hy-46,0,hy-50);X.quadraticCurveTo(30,hy-46,28,hy-4);X.lineTo(20,hy-18);X.quadraticCurveTo(0,hy-28,-20,hy-18);X.closePath();X.fill();X.strokeStyle='#5a3a08';X.lineWidth=1;X.stroke();
  for(const s of[-1,1]){X.fillStyle=leafG(hy-100,hy-30);X.beginPath();X.moveTo(s*14,hy-40);X.bezierCurveTo(s*30,hy-70,s*20,hy-90,s*44,hy-108);X.bezierCurveTo(s*30,hy-86,s*40,hy-66,s*24,hy-36);X.closePath();X.fill();X.stroke();X.beginPath();X.moveTo(s*26,hy-20);X.quadraticCurveTo(s*48,hy-30,s*52,hy-12);X.quadraticCurveTo(s*40,hy-22,s*26,hy-12);X.fill()}
  gem(0,hy-34,4,B.acc);add();G(0,hy-34,20,B.acc,.6);nrm()}
 else if(c==='stone'){for(let i=-3;i<=3;i++){const h=18+(3-Math.abs(i))*10;X.fillStyle=i%2?'#5a5468':'#7a748a';X.beginPath();X.moveTo(i*8-6,hy-24);X.lineTo(i*9,hy-24-h);X.lineTo(i*8+6,hy-24);X.fill();add();G(i*9,hy-24-h*.6,7,B.acc,.6);nrm()}}}
function godDraw(B,t){const br=sin(t*1.3)*1.6;haloBack(B,t);mandorla(B,t);ribbon(B,t,1,0);ribbon(B,t,-1,0);
 for(let i=0;i<B.arms.length;i++){if(B.arms[i][3])continue;arm(B,t,i,1);arm(B,t,i,-1)}
 robeLow(B,t);torso(B,t,br);
 for(let i=0;i<B.arms.length;i++){if(!B.arms[i][3])continue;arm(B,t,i,1);arm(B,t,i,-1)}
 head(B,t,br);ribbon(B,t,1,1);if(B.front)B.front(B,t)}
/* ---------- serpent / dragon ---------- */
function serp(P,w,cb,cd,acc,hs=1,stars){const n=P.length;add();for(let i=0;i<n;i+=3)G(P[i][0],P[i][1],w*2.6,acc,.16);nrm();
 for(let i=0;i<n;i++){const k=i/(n-1),r=w*(.22+.78*Math.min(1,k*2.4));const x=P[i][0],y=P[i][1];const g=X.createRadialGradient(x-r*.35,y-r*.35,r*.1,x,y,r);g.addColorStop(0,cb);g.addColorStop(1,cd);X.fillStyle=g;X.beginPath();X.arc(x,y,r,0,TAU);X.fill();
  if(i%2===0&&i<n-3&&i>2){const q=P[i+1],dx=q[0]-x,dy=q[1]-y,l=hyp(dx,dy)||1;const nx=-dy/l,ny=dx/l,sg=ny<0?1:-1;X.fillStyle=`rgba(${acc},.85)`;X.beginPath();X.moveTo(x+nx*sg*r*.6-dx/l*r*.3,y+ny*sg*r*.6-dy/l*r*.3);X.lineTo(x+nx*sg*r*1.6,y+ny*sg*r*1.6);X.lineTo(x+nx*sg*r*.6+dx/l*r*.5,y+ny*sg*r*.6+dy/l*r*.5);X.fill()}
  if(stars&&i%3===1){add();G(x,y,r*.9,'200,220,255',.9);nrm()}}
 if(stars){add();X.strokeStyle='rgba(180,210,255,.45)';X.lineWidth=1;X.beginPath();for(let i=1;i<n;i+=3)i===1?X.moveTo(P[i][0],P[i][1]):X.lineTo(P[i][0],P[i][1]);X.stroke();nrm()}
 const[hx,hy]=P[n-1],[px,py]=P[n-3];const a=Math.atan2(hy-py,hx-px);X.save();X.translate(hx,hy);X.rotate(a);if(cos(a)<0)X.scale(1,-1);const z=hs*w/10;X.scale(z,z);
 add();G(14,-2,30,acc,.35);nrm();
 X.fillStyle=cd;X.beginPath();X.moveTo(-6,4);X.quadraticCurveTo(14,14,28,8);X.lineTo(30,4);X.quadraticCurveTo(14,8,-4,0);X.fill();
 const g=X.createLinearGradient(0,-12,0,8);g.addColorStop(0,cb);g.addColorStop(1,cd);X.fillStyle=g;X.beginPath();X.moveTo(-10,-8);X.quadraticCurveTo(4,-16,18,-8);X.quadraticCurveTo(28,-6,34,0);X.quadraticCurveTo(26,4,10,4);X.quadraticCurveTo(-6,6,-10,-8);X.fill();
 X.strokeStyle='#f6dc8a';X.lineWidth=2.2;X.beginPath();X.moveTo(0,-10);X.bezierCurveTo(-8,-22,-18,-20,-26,-30);X.moveTo(6,-12);X.bezierCurveTo(0,-26,-8,-28,-14,-38);X.stroke();
 const tt=performance.now()/1000;X.strokeStyle=`rgba(${acc},.8)`;X.lineWidth=1.2;X.beginPath();X.moveTo(30,2);X.bezierCurveTo(40,10+sin(tt*3)*5,30,24,44,30+sin(tt*2)*6);X.moveTo(28,-2);X.bezierCurveTo(38,-12,26,-24+sin(tt*3)*4,42,-30);X.stroke();
 add();for(let i=0;i<5;i++)G(-8-i*5,-6+sin(tt*6+i)*3,8-i,acc,.5);G(12,-6,6,'255,255,255',1);G(12,-6,10,acc,.8);nrm();X.restore()}
/* ---------- monsters (origin = ground, facing left) ---------- */
function mLion(M,t){const st=t*2.4,b=sin(st*2)*1.5,atk=M.atk;
 add();G(0,-4,110,'80,255,200',.12);nrm();
 // tail
 X.strokeStyle='#2f8f74';X.lineWidth=7;X.lineCap='round';X.beginPath();X.moveTo(52,-66+b);X.bezierCurveTo(80,-70,78,-104,94+sin(t*2)*6,-112);X.stroke();X.lineCap='butt';add();for(let i=0;i<6;i++)G(94+sin(t*2)*6+sin(t*8+i)*4,-112-i*6,14-i*1.6,i<2?'220,255,240':'60,240,180',.6);nrm();
 const leg=(x,ph,far)=>{const sw=sin(st+ph)*7*(1-atk),lift=Math.max(0,sin(st+ph))*5;limb(x,-56+b,x+sw*.5,-30,far?17:19,14,far?'#145a4a':'#1e7a62',far?'#2a8a70':'#49c49c');limb(x+sw*.5,-30,x+sw,-6-lift,14,12,far?'#145a4a':'#1e7a62',far?'#2a8a70':'#49c49c');X.fillStyle=far?'#1a5a48':'#e9c870';X.beginPath();X.ellipse(x+sw-3,-4-lift,11,6,0,0,TAU);X.fill();add();G(x+sw,-4-lift,14,'80,255,200',.4);nrm()};
 leg(38,PI,1);leg(-30,0,1);
 const g=X.createLinearGradient(0,-92,0,-28);g.addColorStop(0,'#6fe0bc');g.addColorStop(.6,'#219474');g.addColorStop(1,'#0e4a3c');X.fillStyle=g;X.beginPath();X.ellipse(8,-60+b,58,30,0,0,TAU);X.fill();
 X.strokeStyle='#e9c870';X.lineWidth=2;for(let i=0;i<5;i++){X.beginPath();X.arc(-14+i*16,-70+b,6,PI*.2,PI*1.6);X.stroke()}
 leg(30,0,0);leg(-38,PI,0);
 // head + mane
 const hx=-58,hy=-92+b+(atk?-4:0);X.save();X.translate(hx,hy);X.rotate(atk*-.15);
 for(let i=0;i<16;i++){const a=i/16*TAU+sin(t)*.05,r=31;const x=cos(a)*r,y=sin(a)*r*.95;const gg=X.createRadialGradient(x-2,y-2,1,x,y,11);gg.addColorStop(0,'#fff0b0');gg.addColorStop(.6,'#e0a830');gg.addColorStop(1,'#7a4a08');X.fillStyle=gg;disc(x,y,11);X.strokeStyle='#7a4a08';X.lineWidth=1;X.beginPath();X.arc(x,y,5,0,PI*1.5);X.stroke()}
 const fg=X.createRadialGradient(-6,-6,2,0,0,28);fg.addColorStop(0,'#9ff0d4');fg.addColorStop(1,'#1e7a62');X.fillStyle=fg;X.beginPath();X.ellipse(0,0,25,23,0,0,TAU);X.fill();
 X.fillStyle='#e9c870';X.beginPath();X.moveTo(-14,-12);X.quadraticCurveTo(-4,-20,4,-12);X.lineTo(2,-9);X.quadraticCurveTo(-4,-14,-12,-8);X.fill();X.beginPath();X.moveTo(6,-12);X.quadraticCurveTo(14,-18,20,-10);X.lineTo(18,-7);X.quadraticCurveTo(12,-12,6,-9);X.fill();
 add();G(-8,-5,9,'255,200,60',1);G(12,-5,9,'255,200,60',1);nrm();X.fillStyle='#fff6c0';disc(-8,-5,2.4);disc(12,-5,2.4);
 X.fillStyle='#0e3a30';X.beginPath();X.ellipse(-14,6,6,4,0,0,TAU);X.fill();
 X.fillStyle='#3a0a0a';X.beginPath();X.ellipse(-8,13+atk*4,12,3+atk*7,0,0,TAU);X.fill();X.fillStyle='#fff';for(const fx of[-16,0]){X.beginPath();X.moveTo(fx,10);X.lineTo(fx+2,16+atk*3);X.lineTo(fx+4,10);X.fill()}
 X.fillStyle='#e9c870';X.beginPath();X.moveTo(2,-22);X.quadraticCurveTo(0,-44,-10,-52);X.quadraticCurveTo(4,-42,8,-22);X.fill();add();G(-10,-52,10,'80,255,200',.8);nrm();
 X.restore()}
function mPhoenix(M,t){const by=-170+sin(t*2)*8,f=sin(t*3.2)*.45-M.atk*.3;
 const tail=[];for(let k=0;k<5;k++){const pts=[];for(let j=0;j<22;j++){const u=j/21;pts.push([30+u*150+sin(u*4-t*2+k)*12,by+20+u*(40+k*22)+sin(u*5-t*2.4+k)*10])}tail.push(pts)}
 add();for(const p of tail){X.beginPath();p.forEach((q,i)=>i?X.lineTo(q[0],q[1]):X.moveTo(q[0],q[1]));X.strokeStyle='rgba(255,120,40,.35)';X.lineWidth=10;X.stroke();X.strokeStyle='rgba(255,220,120,.8)';X.lineWidth=2.5;X.stroke();const e=p[p.length-1];G(e[0],e[1],18,'255,170,60',.8);G(e[0],e[1],7,'90,180,255',1)}nrm();
 const wing=(side,far)=>{const sx=6,sy=by-8;for(let i=0;i<15;i++){const u=i/14;const base=side<0?(-PI/2-.25-u*1.15):(-PI/2+.25+u*1.15);const a=base+f*(side<0?-1:1)*(.6+u*.6);const len=70+60*sin(u*PI*.8+.3);const r0=10+u*10;const x0=sx+cos(a)*r0,y0=sy+sin(a)*r0;const x1=sx+cos(a)*(r0+len),y1=sy+sin(a)*(r0+len);X.save();X.translate(x0,y0);X.rotate(a);const g=X.createLinearGradient(0,0,len,0);g.addColorStop(0,far?'#8a1a10':'#c8281a');g.addColorStop(.6,far?'#c8601a':'#ff8a20');g.addColorStop(1,'#ffe080');X.fillStyle=g;X.beginPath();X.moveTo(0,-5);X.quadraticCurveTo(len*.6,-10,len,0);X.quadraticCurveTo(len*.6,8,0,5);X.fill();X.restore();add();G(x1,y1,12,'255,200,90',.5);nrm()}};
 wing(1,1);
 const g=X.createRadialGradient(-6,by-6,2,0,by,34);g.addColorStop(0,'#ffe0a0');g.addColorStop(.5,'#ff6a20');g.addColorStop(1,'#8a1408');X.fillStyle=g;X.beginPath();X.moveTo(-26,by-8);X.quadraticCurveTo(-10,by-26,22,by-6);X.quadraticCurveTo(40,by+6,34,by+20);X.quadraticCurveTo(0,by+18,-20,by+4);X.closePath();X.fill();
 X.strokeStyle='#ff9a30';X.lineWidth=11;X.lineCap='round';X.beginPath();X.moveTo(-18,by-6);X.quadraticCurveTo(-34,by-30,-30,by-50);X.stroke();X.lineCap='butt';
 X.fillStyle='#ffb040';X.beginPath();X.ellipse(-32,by-56,11,9,-.3,0,TAU);X.fill();X.fillStyle='#ffe080';X.beginPath();X.moveTo(-42,by-58);X.lineTo(-58,by-54+M.atk*3);X.lineTo(-41,by-51);X.fill();
 add();G(-36,by-58,8,'255,255,220',1);nrm();
 X.strokeStyle='#ffd060';X.lineWidth=2;for(let i=0;i<3;i++){X.beginPath();X.moveTo(-28,by-64);X.bezierCurveTo(-20+i*4,by-84-i*6,0+i*6,by-80-i*8,8+i*10+sin(t*3+i)*4,by-96-i*6);X.stroke();add();G(8+i*10+sin(t*3+i)*4,by-96-i*6,7,'255,220,120',.9);nrm()}
 wing(-1,0);
 add();for(let i=0;i<3;i++)G(0,by+30+i*14,30-i*6,'255,140,40',.25);nrm()}
function mWraith(M,t){const by=-140+sin(t*1.6)*10;X.save();al(.92);
 add();G(0,by,120,'80,255,220',.2);nrm();
 for(let i=0;i<9;i++){X.beginPath();const x0=-34+i*8.5;X.moveTo(x0,by+20);for(let j=1;j<=10;j++){X.lineTo(x0+sin(t*2+i+j*.6)*6+j*1.5,by+20+j*12)}X.strokeStyle=`rgba(70,230,210,${.5-i%3*.12})`;X.lineWidth=7-(i%3)*2;X.stroke()}
 const g=X.createLinearGradient(0,by-80,0,by+60);g.addColorStop(0,'#2a6a7a');g.addColorStop(1,'rgba(20,80,90,.2)');X.fillStyle=g;X.beginPath();X.moveTo(0,by-80);X.bezierCurveTo(40,by-80,44,by-30,48,by+10);X.quadraticCurveTo(52,by+50,30,by+70);X.lineTo(-30,by+70);X.quadraticCurveTo(-52,by+50,-48,by+10);X.bezierCurveTo(-44,by-30,-40,by-80,0,by-80);X.fill();
 X.fillStyle='#04121a';X.beginPath();X.ellipse(-4,by-42,20,24,0,0,TAU);X.fill();add();G(-12,by-44,9,'120,255,230',1);G(4,by-44,9,'120,255,230',1);G(-4,by-30,22,'40,180,180',.25);nrm();
 X.strokeStyle='#e8d090';X.lineWidth=2;X.beginPath();X.moveTo(-36,by-20);X.quadraticCurveTo(-4,by-6,30,by-20);X.stroke();
 for(let i=0;i<5;i++){const a=t*.9+i/5*TAU,lx=cos(a)*84,ly=by-10+sin(a)*30;X.strokeStyle='rgba(230,210,150,.5)';X.lineWidth=1;X.beginPath();X.moveTo(0,by-10);X.lineTo(lx,ly-12);X.stroke();add();G(lx,ly,26,i%2?'255,120,80':'100,255,220',.55);nrm();X.fillStyle=i%2?'#d03a20':'#1e8a7a';X.beginPath();X.ellipse(lx,ly,9,12,0,0,TAU);X.fill();X.fillStyle='#e8d090';X.fillRect(lx-7,ly-14,14,3);X.fillRect(lx-7,ly+11,14,3);X.strokeStyle='#e8d090';X.beginPath();X.moveTo(lx,ly+14);X.lineTo(lx,ly+24+sin(t*4+i)*2);X.stroke()}
 X.restore()}
function mSerpent(M,t){const pts=[];const n=64;for(let j=0;j<n;j++){const u=j/(n-1),a=u*TAU*1.7+t*.4;pts.push([cos(a)*58*(1-u*.55)+u*-20,-8-u*190+sin(a)*16])}
 const h=pts[n-1];for(let j=1;j<=8;j++)pts.push([h[0]-j*6+M.atk*-4*j,h[1]-j*3+sin(t*2+j*.5)*2]);
 add();G(0,-100,140,'90,130,255',.2);nrm();serp(pts,20,'#3a5ad0','#070c30','140,180,255',1.15,1)}
const MON=[
 {n:'สิงห์หยกผู้พิทักษ์',sub:'ทวีปหยกสวรรค์ · ขอบเขตตื่นรู้',d:'สิงห์หินหยกเฝ้าประตูวิหารเทพโบราณ แผงคอทองคำ ลมหายใจเป็นเปลวหยก',draw:mLion,h:120,acc:'80,255,200',mx:-62,my:-90,sk:[['คำรามหยกสะเทือนฟ้า','roar'],['กรงเล็บหยกฉีกมิติ','claw']]},
 {n:'หงส์เพลิงอรุณ',sub:'ทวีปเพลิงอรุณ · ขอบเขตก่อเกิดจิตวิญญาณเทพ',d:'วิหคเพลิงแห่งรุ่งอรุณ หางห้าสายลุกโชน ปีกกระพือเป็นพายุไฟ',draw:mPhoenix,h:230,acc:'255,150,50',mx:-50,my:-225,sk:[['ขนเพลิงพันดอก','feathers'],['เสาเพลิงอรุณ','fire']]},
 {n:'ขุนพลเทพโบราณ',sub:'ทวีปกลาง · ขอบเขตแปรเปลี่ยน',d:'ขุนพลผู้เฝ้าวังของเทพโบราณ สวมเกราะทองคำ ทวนเดียวผ่าคลื่นมิติ',god:1,h:230,acc:'255,200,110',mx:-40,my:-140,sk:[['ทวนผ่าคลื่นมิติ','wave'],['ผนึกทัพสวรรค์','seal']]},
 {n:'อสรพิษดารา',sub:'ทวีปน้ำแข็งดารา · ขอบเขตเหนือสรรพสิ่ง',d:'อสรพิษที่ร่างเป็นกลุ่มดาว ขดตัวเฝ้าทะเลน้ำแข็ง พ่นลำแสงดารา',draw:mSerpent,h:240,acc:'140,180,255',mx:-70,my:-210,sk:[['ลำแสงดาราพ่น','beam'],['ดาวตกเกล็ดน้ำแข็ง','meteor']]},
 {n:'ภูตโคมวิญญาณ',sub:'ทวีปป่าวิญญาณ · ขอบเขตก่อเกิดจิตวิญญาณเทพ',d:'วิญญาณผู้ถือโคมนำทางวิญญาณหลงทาง โคมแต่ละดวงกักวิญญาณผู้กล้าไว้',draw:mWraith,h:230,acc:'100,255,220',mx:-4,my:-180,sk:[['โคมวิญญาณกลืนกิน','lanterns'],['ผนึกโคมนรก','seal']]}];
const GEN={bw:.95,skin:'#e2b080',skinD:'#8a5432',robe:'#7a1a1a',robeD:'#2a0606',trim:'#f0c860',acc:'255,200,110',hair:'#140a06',rib:'rgba(200,40,30,.8)',crown:'helm',armor:1,halo:'none',eye3:false,arms:[[1.3,-1.25,['halberd','mudra'],1]]};
/* ---------- bosses ---------- */
const CRK=[];sd=314;for(let i=0;i<9;i++){let x=(R()-.5)*90,y=-R()*120;const c=[[x,y]];for(let j=0;j<5;j++){x+=(R()-.5)*22;y+=(R()-.3)*20;c.push([x,y])}CRK.push(c)}
/* ---------- spectral ancient gods (faceless, tattered, thorn halos) ---------- */
const PF={};function puffS(c){let g=PF[c];if(g)return g;g=document.createElement('canvas');g.width=g.height=64;const x=g.getContext('2d'),r=x.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,`rgba(${c},.55)`);r.addColorStop(.5,`rgba(${c},.25)`);r.addColorStop(1,`rgba(${c},0)`);x.fillStyle=r;x.fillRect(0,0,64,64);return PF[c]=g}
function puff(x,y,r,c,a){al(a);X.drawImage(puffS(c),x-r,y-r,r*2,r*2);al(1)}
function seedOf(B){if(B._s)return B._s;sd=B.seed||7;const S={str:[],th:[],br:[],wg:[],ws:[]};
 const st=B.str;for(let i=0;i<st.n;i++){const side=i%2?1:-1,u=R();const x0=side*(10+R()*42),y0=-120+R()*70;let ang=PI/2+side*(st.spread*.62*(.1+.9*u))+(R()-.5)*.25;S.str.push({x0,y0,ang,L:st.L*(.6+R()*.6),w:st.w*1.35*(.5+R()*.8),ph:R()*9,amp:20+R()*40})}
 for(const h of B.halos||[]){const a=[];for(let k=0;k<(h.th||0);k++)a.push([k/h.th*TAU+(R()-.5)*.08,(R()*.8+.4)*h.tl,R()<.25?-1:1]);S.th.push(a)}
 if(B.branches)for(let i=0;i<B.branches;i++){const side=i%2?1:-1,b={side,a:-PI/2+side*(.25+R()*1.35),L:110+R()*150,c:(R()-.5)*2.2,sp:[]};for(let k=0;k<6;k++)b.sp.push([.25+R()*.7,(R()-.5)*1.8,10+R()*24]);S.br.push(b)}
 if(B.wings)for(let i=0;i<B.wings;i++){S.wg.push({a:-1.25+i/(B.wings-1)*2.1+(R()-.5)*.2,L:170+R()*110,c:.6+R()*.8,w:16+R()*12,ph:R()*9})}
 for(let i=0;i<14;i++)S.ws.push({r:60+R()*150,a:R()*TAU,sp:(R()<.5?-1:1)*(.3+R()*.6),y:-200+R()*320,l:.8+R()*1.6});
 return B._s=S}
function taper(pts,cA,cB){const n=pts.length-1;X.beginPath();for(let i=0;i<=n;i++){const p=pts[i],q=pts[Math.min(n,i+1)],r=pts[Math.max(0,i-1)];const dx=q[0]-r[0],dy=q[1]-r[1],l=hyp(dx,dy)||1;X.lineTo(p[0]-dy/l*p[2],p[1]+dx/l*p[2])}for(let i=n;i>=0;i--){const p=pts[i],q=pts[Math.min(n,i+1)],r=pts[Math.max(0,i-1)];const dx=q[0]-r[0],dy=q[1]-r[1],l=hyp(dx,dy)||1;X.lineTo(p[0]+dy/l*p[2],p[1]-dx/l*p[2])}X.closePath();if(cB){const g=X.createLinearGradient(pts[0][0],pts[0][1],pts[n][0],pts[n][1]);g.addColorStop(0,cA);g.addColorStop(1,cB);X.fillStyle=g}else X.fillStyle=cA;X.fill()}
function strands(B,t,front){const S=seedOf(B),st=B.str;S.str.forEach((s,i)=>{if((i%5===0)!==!!front)return;const pts=[],n=16;for(let j=0;j<=n;j++){const u=j/n,dx=cos(s.ang),dy=sin(s.ang),w=sin(u*3.4-t*1.5+s.ph)*s.amp*u;const lift=st.wind?st.wind*u*u*s.L*.25:0;pts.push([s.x0+dx*u*s.L-dy*w+lift,s.y0+dy*u*s.L+dx*w-Math.abs(lift)*.3,s.w*Math.pow(1-u,.75)*(.75+.35*sin(u*11+s.ph))+.4])}taper(pts,st.cA,st.cB);if(st.edge){X.strokeStyle=st.edge;X.lineWidth=1;X.stroke()}})}
function halosS(B,t){const S=seedOf(B);(B.halos||[]).forEach((h,hi)=>{X.save();X.translate(0,h.y);X.rotate((h.rot||0)*t+(h.tilt||0));X.scale(1,h.sy||1);const lit=h.light;if(lit)add();const col=h.col;
 X.strokeStyle=`rgba(${col},${h.a||1})`;X.lineWidth=h.w;X.beginPath();if(h.arc)X.arc(0,0,h.r,h.arc[0],h.arc[1]);else X.arc(0,0,h.r,0,TAU);X.stroke();if(h.r2){X.lineWidth=h.w*.6;X.beginPath();X.arc(0,0,h.r2,0,TAU);X.stroke()}
 X.fillStyle=`rgba(${col},${h.a||1})`;for(const[a,l,d]of S.th[hi]){const r0=d>0?h.r:h.r2||h.r,ca=cos(a),sa=sin(a),wd=h.w*1.4+l*.06;X.beginPath();X.moveTo(ca*r0-sa*wd,sa*r0+ca*wd);X.lineTo(ca*(r0+d*l),sa*(r0+d*l));X.lineTo(ca*r0+sa*wd,sa*r0-ca*wd);X.fill()}
 if(h.spike){X.beginPath();X.moveTo(-h.w*1.2,h.r*.2);X.lineTo(0,-h.spike);X.lineTo(h.w*1.2,h.r*.2);X.fill()}
 if(lit){G(0,-h.r,h.w*8,col,.35);nrm()}X.restore()})}
function branchesS(B,t){const S=seedOf(B);const cx=0,cy=-195;add();G(cx,cy,120,B.acc,.4);nrm();for(const b of S.br){const pts=[];const n=14;for(let j=0;j<=n;j++){const u=j/n,a=b.a+b.c*u*u+sin(t*.6+b.L)*.04*u;const prev=pts[j-1]||[cx,cy];pts.push([prev[0]+cos(a)*b.L/n,prev[1]+sin(a)*b.L/n,7*(1-u)+1])}
 X.save();add();for(const p of pts)G(p[0],p[1],14,B.acc,.08);nrm();X.restore();taper(pts,B.thornC||'#eae6f2',B.thornD||'#9a90b4');
 for(const[u,da,l]of b.sp){const i=Math.floor(u*n),p=pts[i],q=pts[i+1];const a=Math.atan2(q[1]-p[1],q[0]-p[0])+da;X.fillStyle=B.thornC||'#eae6f2';X.beginPath();X.moveTo(p[0]-2,p[1]);X.lineTo(p[0]+cos(a)*l,p[1]+sin(a)*l);X.lineTo(p[0]+2,p[1]+2);X.fill()}}}
function wingsS(B,t){const S=seedOf(B);for(const sgn of[-1,1])for(const w of S.wg){const pts=[];const n=18;let x=sgn*30,y=-118,a=w.a;for(let j=0;j<=n;j++){const u=j/n;const aa=(sgn>0?a:PI-a)-sgn*w.c*u*u*1.4+sin(t*.9+w.ph+u*3)*.08*sgn;x+=cos(aa)*w.L/n;y+=sin(aa)*w.L/n;pts.push([x,y,w.w*(1-u*.85)])}
 taper(pts,B.wingC||'#0c0b10',B.wingD||'#2a2830');if(B.wingRim){X.strokeStyle=B.wingRim;X.lineWidth=1.2;X.stroke()}
 X.fillStyle=B.wingC||'#0c0b10';for(let j=3;j<n;j+=3){const p=pts[j],q=pts[j+1];const a2=Math.atan2(q[1]-p[1],q[0]-p[0])-sgn*1.2;X.beginPath();X.moveTo(p[0],p[1]-3);X.quadraticCurveTo(p[0]+cos(a2)*14,p[1]+sin(a2)*14,p[0]+cos(a2-sgn*.6)*24,p[1]+sin(a2-sgn*.6)*24);X.lineTo(p[0],p[1]+3);X.fill()}
 const e=pts[n],d=pts[n-1],ea=Math.atan2(e[1]-d[1],e[0]-d[0]);X.save();X.translate(e[0],e[1]);X.rotate(ea);X.beginPath();X.moveTo(0,-4);X.quadraticCurveTo(26,-4,30,-28*sgn*-1*-1);X.quadraticCurveTo(20,-6,0,4);X.fill();X.restore();
 if(B.wingGlow){add();G(e[0],e[1],16,B.acc,.6);nrm()}}}
function bodyS(B,t){const L=B.len||230;X.beginPath();X.moveTo(-46,-124);X.quadraticCurveTo(-56,-80,-34,-40);X.quadraticCurveTo(-24,-10,-30,20);X.bezierCurveTo(-40,90,-22,L*.7,0,L);X.bezierCurveTo(22,L*.7,40,90,30,20);X.quadraticCurveTo(24,-10,34,-40);X.quadraticCurveTo(56,-80,46,-124);X.quadraticCurveTo(0,-136,-46,-124);X.closePath();
 if(B.cos){X.fillStyle=cosPat();X.fill();const g=X.createLinearGradient(-50,0,50,0);g.addColorStop(0,'rgba(0,0,20,.55)');g.addColorStop(.5,`rgba(${B.acc},.18)`);g.addColorStop(1,'rgba(0,0,20,.55)');X.fillStyle=g;X.fill()}else{const g=X.createLinearGradient(-50,0,50,0);g.addColorStop(0,B.bodyD);g.addColorStop(.45,B.bodyA);g.addColorStop(1,B.bodyD);X.fillStyle=g;X.fill()}
 if(B.plates){const g=X.createLinearGradient(0,-130,0,40);g.addColorStop(0,'#ffffff');g.addColorStop(1,'#c8d0e8');X.fillStyle=g;X.beginPath();X.moveTo(-40,-122);X.quadraticCurveTo(-44,-84,-14,-62);X.lineTo(0,-50);X.lineTo(14,-62);X.quadraticCurveTo(44,-84,40,-122);X.quadraticCurveTo(0,-132,-40,-122);X.fill();for(let i=0;i<4;i++){X.beginPath();X.moveTo(-26+i*2,-40+i*16);X.quadraticCurveTo(0,-30+i*16,26-i*2,-40+i*16);X.lineTo(22-i*2,-30+i*16);X.quadraticCurveTo(0,-22+i*16,-22+i*2,-30+i*16);X.fill()}
  X.beginPath();X.moveTo(-14,40);X.lineTo(14,40);X.lineTo(8,170);X.lineTo(0,196);X.lineTo(-8,170);X.closePath();X.fill()}
 if(B.panel){X.fillStyle=B.panel;X.beginPath();X.moveTo(-16,-4);X.lineTo(16,-4);X.lineTo(20,L*.78);X.lineTo(0,L*.84);X.lineTo(-20,L*.78);X.closePath();X.fill();X.strokeStyle=`rgba(${B.acc},.8)`;X.lineWidth=2;X.beginPath();X.ellipse(0,L*.45,8,16,0,0,TAU);X.stroke();add();G(0,L*.45,16,B.acc,.5);nrm()}
 if(B.fil){X.strokeStyle=B.fil;X.lineWidth=1.6;X.beginPath();for(const s of[-1,1]){X.moveTo(s*36,-118);X.bezierCurveTo(s*20,-100,s*34,-80,s*12,-66);X.moveTo(s*24,-20);X.bezierCurveTo(s*8,0,s*30,20,s*10,50);X.moveTo(s*10,70);X.bezierCurveTo(s*24,110,s*4,140,s*8,180)}X.stroke();add();G(0,-80,10,B.acc,.9);G(0,-2,8,B.acc,.8);nrm()}}
function shawlS(B,t){X.beginPath();X.moveTo(-26,-150);X.quadraticCurveTo(-70,-128,-74,-96);const n=12;for(let i=0;i<=n;i++){const u=i/n,x=-74+u*148,y=-96+sin(u*PI)*44+(i%2?18+8*sin(t*2+i):0)+sin(t*1.4+i*.7)*4;X.lineTo(x,y)}X.quadraticCurveTo(70,-128,26,-150);X.closePath();const g=X.createLinearGradient(0,-150,0,-40);g.addColorStop(0,B.shawl);g.addColorStop(1,B.shawlD||'#8a8a96');X.fillStyle=g;X.fill()}
function armS(B,t,A,s){const ph=t*.9+(s>0?0:1.4);let a1=A[0]+sin(ph)*.05,a2=A[1]+sin(ph+.7)*.07;if(B.atkPose&&A[3]==='sword'){a1-=B.atkPose*.5;a2-=B.atkPose*.8}if(s<0){a1=PI-a1;a2=PI-a2}const sx=s*44,sy=-120,l1=58,l2=54;const ex=sx+cos(a1)*l1,ey=sy+sin(a1)*l1,hx=ex+cos(a2)*l2,hy=ey+sin(a2)*l2;
 limb(sx,sy,ex,ey,24,30,B.slvD,B.slv);limb(ex,ey,hx,hy,22,14,B.slvD,B.slv);
 // tattered sleeve drape
 const pts=[];for(let j=0;j<=10;j++){const u=j/10;pts.push([ex+(hx-ex)*.3+sin(u*3-t*1.6+s)*10*u+s*u*12,ey+(hy-ey)*.3+u*90,13*(1-u)+1])}taper(pts,B.slv,'rgba(255,255,255,0)');
 X.fillStyle=B.handC||'#d8d8e0';disc(hx,hy,7);return{hx,hy,a2,it:A[2]}}
function itemS(B,t,h,s){const{hx,hy,a2,it}=h;X.save();X.translate(hx,hy);if(it==='magic'){add();G(0,0,34,B.acc,.9);G(0,0,12,'255,255,255',1);for(let i=0;i<7;i++){const a=t*3+i*.9,r=14+10*sin(t*5+i);G(cos(a)*r,sin(a)*r,4,B.acc,.9)}X.strokeStyle=`rgba(${B.acc},.8)`;X.lineWidth=1.2;X.beginPath();for(let i=0;i<5;i++){const a=i/5*TAU+t;X.moveTo(0,0);X.lineTo(cos(a)*26,sin(a)*26)}X.stroke();nrm()}
 else if(it==='star'){add();G(0,0,60,B.acc,.8);G(0,0,20,'255,255,255',1);X.strokeStyle='rgba(255,255,255,.9)';X.lineWidth=1.5;X.beginPath();for(let i=0;i<4;i++){const a=i*PI/2+t*.3,l=i%2?34:56;X.moveTo(-cos(a)*l,-sin(a)*l);X.lineTo(cos(a)*l,sin(a)*l)}X.stroke();nrm()}
 else if(it==='sword'||it==='spear'){const ang=s>0?(B.wAng!=null?B.wAng:a2):PI-(B.wAng2!=null?B.wAng2:a2);X.rotate(ang);const L=B.wl||330;add();const g=X.createLinearGradient(0,0,L,0);g.addColorStop(0,`rgba(${B.acc},.0)`);g.addColorStop(.2,`rgba(${B.acc},.45)`);g.addColorStop(1,`rgba(${B.acc},.1)`);X.strokeStyle=g;X.lineWidth=16;X.beginPath();X.moveTo(-L*.15,0);X.lineTo(L,0);X.stroke();nrm();
  X.fillStyle=B.trimS||'#e8d8a8';X.fillRect(-26,-3,26,6);X.fillRect(-2,-11,5,22);const g2=X.createLinearGradient(0,-4,0,4);g2.addColorStop(0,'#ffffff');g2.addColorStop(.5,'#f4f6ff');g2.addColorStop(1,'#b8c0d8');X.fillStyle=g2;X.beginPath();X.moveTo(4,-4);X.lineTo(L-14,-2.2);X.lineTo(L,0);X.lineTo(L-14,2.2);X.lineTo(4,4);X.closePath();X.fill();
  if(it==='spear'){X.fillStyle=B.trimS||'#e8d8a8';X.beginPath();X.moveTo(-L*.4,0);X.lineTo(-L*.4-22,-8);X.lineTo(-L*.4-34,0);X.lineTo(-L*.4-22,8);X.fill();X.fillRect(-L*.4,-2,L*.4,4)}}
 X.restore()}
function headS(B,t){const hy=-170;if(B.hood){X.beginPath();X.moveTo(-34,-118);X.bezierCurveTo(-42,-160,-30,-196,0,-224);X.bezierCurveTo(30,-196,42,-160,34,-118);X.quadraticCurveTo(0,-132,-34,-118);const g=X.createLinearGradient(-34,0,34,0);g.addColorStop(0,B.hoodD||'#000');g.addColorStop(.45,B.hoodC);g.addColorStop(1,B.hoodD||'#000');X.fillStyle=g;X.fill();X.fillStyle='#020104';X.beginPath();X.ellipse(0,hy+6,17,27,0,0,TAU);X.fill();if(B.eyes){add();for(const s of[-1,1])G(s*7,hy,7+sin(t*3)*1,B.eyes,1),G(s*7,hy,2.5,'255,255,255',1);nrm()}}
 else if(B.headGlow){add();G(0,hy,110,B.acc,.6);G(0,hy,46,'255,255,255',.95);nrm();const g=X.createRadialGradient(-4,hy-6,2,0,hy,24);g.addColorStop(0,'#ffffff');g.addColorStop(1,'#cfdcff');X.fillStyle=g;X.beginPath();X.ellipse(0,hy,18,24,0,0,TAU);X.fill();X.strokeStyle='rgba(255,255,255,.9)';X.lineWidth=1.5;X.beginPath();X.moveTo(0,hy-50-sin(t*2)*4);X.lineTo(0,hy-22);X.stroke();if(B.hair){for(let i=0;i<9;i++){const pts=[];for(let j=0;j<=8;j++){const u=j/8;pts.push([(i-4)*4+u*(i-4)*8+sin(u*4-t*1.3+i)*8*u,hy-10+u*90,4*(1-u)+.5])}taper(pts,'rgba(240,244,255,.9)','rgba(200,215,255,0)')}}}
 else{const g=X.createRadialGradient(0,hy-8,2,0,hy,30);g.addColorStop(0,B.headC||'#1a1440');g.addColorStop(1,'#04020c');X.fillStyle=g;X.beginPath();X.ellipse(0,hy,20,27,0,0,TAU);X.fill();add();X.strokeStyle=`rgba(${B.acc},.7)`;X.lineWidth=1.5;X.stroke();nrm()}}
function wispsS(B,t){const S=seedOf(B);add();for(const w of S.ws){const a0=w.a+t*w.sp;X.strokeStyle=`rgba(${B.wisp||'255,255,255'},${.09})`;X.lineWidth=1.6;X.beginPath();for(let j=0;j<=12;j++){const a=a0+j*.09*w.l,r=w.r*(1+.15*sin(j*.5+t));const x=cos(a)*r,y=w.y+sin(a)*r*.35;j?X.lineTo(x,y):X.moveTo(x,y)}X.stroke()}nrm()}
function cloakS(B,t){const cw=B.cloakW||150,L=B.cloakL||235;X.beginPath();X.moveTo(-46,-126);X.bezierCurveTo(-90,-80,-cw*.8,40,-cw,L-20);const n=16;for(let i=0;i<=n;i++){const u=i/n,x=-cw+u*2*cw+sin(t*1.3+i)*6,y=L-20+sin(u*PI)*26+(i%2?28+12*sin(t*1.7+i*1.3):0);X.lineTo(x,y)}X.bezierCurveTo(cw*.8,40,90,-80,46,-126);X.closePath();const g=X.createLinearGradient(0,-120,0,L+20);g.addColorStop(0,B.str.cA);g.addColorStop(.75,B.cloakM||B.str.cA);g.addColorStop(1,B.str.cB);X.fillStyle=g;X.fill();
 X.strokeStyle=B.cloakFold||'rgba(0,0,0,.25)';X.lineWidth=2;X.beginPath();for(let i=-3;i<=3;i++){if(!i)continue;X.moveTo(i*12,-60);X.quadraticCurveTo(i*30+sin(t+i)*6,80,i*cw*.28,L)}X.stroke()}
function specDraw(B,t){add();G(0,-110,360,B.acc,.3);if(B.bloom)G(0,-150,260,B.bloom,.55);nrm();
 if(B.dark){add();for(let i=0;i<10;i++){const a=i*1.9+t*.08;G(cos(a)*200,-120+sin(a)*140,220,B.bloom||'230,230,240',.16)}nrm();for(let i=0;i<16;i++){const a=i*2.4+t*.12,r=130+70*sin(i*1.7+t*.3);puff(cos(a)*r*1.25,-70+sin(a)*r,110+40*sin(i+t*.5),B.smoke||'8,6,14',.5)}}
 else{add();for(let i=0;i<12;i++){const a=i*2.4+t*.1,r=140+60*sin(i*1.3+t*.25);G(cos(a)*r*1.3,-60+sin(a)*r,110,B.mist||'200,220,255',.12)}nrm()}
 if(B.star){add();G(0,-200,180,B.acc,.6);G(0,-200,70,'255,255,255',1);X.strokeStyle='rgba(255,255,255,.85)';X.lineWidth=2;X.beginPath();for(let i=0;i<4;i++){const a=i*PI/2+.785*(i%2),l=i%2?60:140;X.moveTo(-cos(a)*l,-200-sin(a)*l);X.lineTo(cos(a)*l,-200+sin(a)*l)}X.stroke();nrm()}
 if(B.gal){X.save();X.translate(0,-180);X.rotate(t*.05);X.scale(1,.8);add();al(.9);X.drawImage(galSpr(),-300,-300,600,600);al(1);nrm();X.restore()}
 if(B.wings)wingsS(B,t);
 halosS(B,t);if(B.branches)branchesS(B,t);
 strands(B,t,0);cloakS(B,t);
 const hands=(B.armsS||[]).map((A,i)=>armS(B,t,A,A[4]||1));
 bodyS(B,t);if(B.shawl)shawlS(B,t);headS(B,t);if(B.shawl){X.save();X.scale(.6,.55);X.translate(0,-120);shawlS(B,t);X.restore()}
 hands.forEach((h,i)=>itemS(B,t,h,B.armsS[i][4]||1));
 strands(B,t,1);wispsS(B,t);
 if(B.dark){for(let i=0;i<9;i++){const x=(i-4)*45+sin(t*.5+i)*14;puff(x,200+sin(t+i)*10,90,B.smoke||'8,6,14',.6)}add();for(let i=0;i<6;i++)G((i-2.5)*60,214,70,B.mistF||'230,230,240',.12);nrm()}
 else{add();for(let i=0;i<9;i++)G((i-4)*45+sin(t*.6+i)*12,210,80,B.mist||'200,220,255',.22);nrm()}}
function drawBoss(B,t){if(B.spec)specDraw(B,t);else godDraw(B,t)}
/* ---------- new boss roster (from Kao's references) ---------- */
const BOSS=[
 {spec:1,seed:11,n:'เทพเงาหมอกไร้นาม',sub:'แท่งหินขั้นตื่นรู้ · ไม่มีจิตวิญญาณ',d:'เงาไร้หน้าใต้ผ้าคลุมดำ วงรัศมีเดียวเหนือเศียร กระบี่ยาวสีขาวกรีดผ่านหมอก ใช้คัมภีร์เหนือดาราจักรขั้นสูงสุด',tags:['วิถีสวรรค์ 9 ชั้น','กฎ 8 ธาตุเต็ม','เต๋าเต็ม','เกราะเกรดตื่นรู้'],
  dark:1,acc:'225,228,240',bloom:'235,235,245',hood:1,hoodC:'#1a1820',hoodD:'#050408',bodyA:'#1e1c24',bodyD:'#060508',slv:'#1a1820',slvD:'#050408',handC:'#2a2830',
  halos:[{y:-176,r:62,w:3,col:'250,245,235',light:1,spike:175}],cloakW:165,cloakFold:'rgba(255,255,255,.08)',str:{n:34,L:300,w:26,spread:1.3,cA:'rgba(14,12,18,.95)',cB:'rgba(90,90,100,0)',wind:.5},
  armsS:[[-.55,-.65,'sword',0,1],[.9,.4,'magic',0,-1]],wAng:-.62,wl:360,sk:[['ฟันเงาพันสาย','slash'],['กระบี่หมอกผ่าฟ้า','sword'],['หมื่นกระบี่เงา','judge']]},
 {spec:1,seed:23,n:'เทพดาราขาวผู้ส่องสว่าง',sub:'แท่งหินขั้นก่อเกิดจิตวิญญาณเทพ · ดรอปจิตวิญญาณ',d:'เทพแห่งแสงดาวในชุดเกราะขาวลายทอง ใบหน้าเป็นแสงบริสุทธิ์ ถือดาวไว้ในมือ ทวนยาวชี้ลงพิภพ',tags:['วิถีสวรรค์ 9 ชั้น','กฎ 8 ธาตุเต็ม','เต๋าเต็ม','วิชาเกรดก่อเกิดจิตวิญญาณเทพ'],
  acc:'140,195,255',mist:'170,210,255',headGlow:1,hair:1,plates:1,fil:'#e8c870',cos:1,slv:'#eef2ff',slvD:'#9aa8d0',handC:'#ffffff',trimS:'#f0d890',
  halos:[{y:-172,r:66,w:2.5,col:'255,250,235',light:1,arc:[-2.6,-.2]},{y:-160,r:150,w:2,col:'240,230,200',light:1,arc:[-2.9,-.9],rot:.05},{y:-150,r:118,w:1.5,col:'180,215,255',light:1,arc:[.4,2.4],rot:-.07}],
  cloakW:170,cloakM:'rgba(190,210,255,.8)',cloakFold:'rgba(90,120,200,.25)',str:{n:36,L:330,w:30,spread:1.5,cA:'rgba(248,250,255,.95)',cB:'rgba(110,160,255,0)',wind:.7},
  armsS:[[-.2,-.35,'star',0,1],[1.15,.95,'spear',0,-1]],wAng2:.9,wl:380,sk:[['ดาวจรัสระเบิดฟ้า','nova'],['ทวนดาราผ่าพิภพ','sword'],['ฝนดาราตก','meteor']]},
 {spec:1,seed:37,n:'เทพมรณะผ้าคลุมขาว',sub:'แท่งหินขั้นแปรเปลี่ยน · ดรอปจิตวิญญาณ',d:'ผู้เก็บเกี่ยววิญญาณของเทพที่ล่มสลาย ผ้าคลุมขาวขาดวิ่น วงล้อหนามหมุนเหนือเศียร หนวดมืดแผ่เป็นปีก',tags:['วิถีสวรรค์ 9 ชั้น','กฎ 8 ธาตุเต็ม','เต๋าเต็ม','วิชาเกรดแปรเปลี่ยน'],
  dark:1,acc:'170,120,255',bloom:'225,225,235',eyes:'190,140,255',hood:1,hoodC:'#e4e4ea',hoodD:'#8a8a96',shawl:'#ececf2',shawlD:'#7a7a88',bodyA:'#18161c',bodyD:'#050407',slv:'#16141a',slvD:'#040306',handC:'#2a2234',wings:6,wingC:'#0d0c12',wingD:'#26242c',wingRim:'rgba(200,200,210,.25)',
  halos:[{y:-180,r:92,r2:70,w:5,col:'20,18,24',th:46,tl:34},{y:-180,r:52,w:3,col:'20,18,24',th:20,tl:16,rot:-.15}],cloakW:160,cloakFold:'rgba(255,255,255,.08)',str:{n:30,L:290,w:30,spread:1.1,cA:'rgba(16,14,20,.95)',cB:'rgba(60,60,70,0)',wind:.4},
  armsS:[[.35,.65,'magic',0,1],[.35,.65,'magic',0,-1]],sk:[['หนวดมรณะกลืนวิญญาณ','tendrils'],['ผนึกวงล้อหนาม','seal'],['เคียวเงาเก็บวิญญาณ','slash']]},
 {spec:1,seed:53,n:'เทพหนามดาราจักร',sub:'แท่งหินขั้นเหนือสรรพสิ่ง · ดรอปจิตวิญญาณ',d:'กายเป็นห้วงดาราจักร ผ้าคลุมขาวขาดวิ่นพลิ้วไปในห้วงอวกาศ มงกุฎหนามสีเงินแผ่ล้อมดาวที่ส่องอยู่หลังเศียร',tags:['วิถีสวรรค์ 9 ชั้น','กฎ 8 ธาตุเต็ม','เต๋าเต็ม','เกราะเกรดเหนือสรรพสิ่ง'],
  acc:'170,130,255',mist:'150,120,255',star:1,branches:16,thornC:'#ecebf4',thornD:'#8a84a8',cos:1,panel:'#e8e8f0',slv:'#eeeef4',slvD:'#8a88a0',handC:'#cfd0e0',headC:'#1a1060',
  halos:[{y:-160,r:210,w:4,col:'236,234,244',th:22,tl:46,light:0,sy:.8,tilt:-.08,rot:.02}],cloakM:'rgba(200,190,240,.8)',cloakFold:'rgba(110,90,180,.3)',str:{n:30,L:340,w:34,spread:1.6,cA:'rgba(240,240,248,.95)',cB:'rgba(150,130,230,0)',wind:.9,edge:'rgba(120,110,170,.4)'},
  armsS:[[.55,.15,'magic',0,1],[.55,.15,'magic',0,-1]],cloakW:175,sk:[['หนามดาราทะลวง','thorns'],['ดาราจักรพิพากษา','domain'],['จันทร์เสี้ยวหนาม','moon']]},
 {spec:1,seed:71,n:'มหาเทพเหนือเส้นทางสวรรค์',sub:'บอสทวีปกลาง · ขั้นมหาจักรพรรดิผู้เหนือเส้นทางสวรรค์',d:'ผู้เดินพ้นเส้นทางสวรรค์ก่อนกาลเวลา ร่างแสงบริสุทธิ์ในเกราะทอง ดาราจักรหมุนอยู่หลังเศียร ปีกแสงพันสายและกระบี่สองเล่ม',tags:['วิถีสวรรค์ 9 ชั้น','ร่างสวรรค์','กฎและเต๋าเต็ม','ทุกอย่างเกรดสูงสุด'],
  acc:'255,215,140',mist:'255,220,170',bloom:'255,240,210',headGlow:1,hair:1,plates:1,fil:'#f6d070',cos:1,gal:1,slv:'#fff8ec',slvD:'#c8a878',handC:'#ffffff',trimS:'#f6d070',wings:7,wingC:'rgba(255,236,190,.85)',wingD:'rgba(255,200,120,.05)',wingGlow:1,
  halos:[{y:-170,r:70,w:3,col:'255,230,170',light:1,th:24,tl:22,rot:.1},{y:-168,r:130,r2:118,w:2.5,col:'255,240,200',light:1,th:36,tl:30,rot:-.05}],
  cloakW:175,cloakM:'rgba(255,220,160,.8)',cloakFold:'rgba(200,140,60,.25)',str:{n:34,L:330,w:30,spread:1.5,cA:'rgba(255,250,240,.95)',cB:'rgba(255,190,110,0)',wind:.6},
  armsS:[[-.5,-.7,'sword',0,1],[-.5,-.7,'sword',0,-1]],wAng:-.75,wAng2:-.75,wl:340,sk:[['ดาราจักรพิพากษา','domain'],['กายธรรมเหนือสวรรค์','avatar'],['สวรรค์แยก หมื่นกระบี่','judge']]}];
function skyDisc(B,t){const y=-300;add();G(0,y,180,B.acc,.3);nrm();X.fillStyle='#2a2434';X.beginPath();X.ellipse(0,y+10,170,40,0,0,PI);X.lineTo(-170,y+10);X.fill();X.beginPath();X.moveTo(-170,y+10);for(let i=0;i<=14;i++){X.lineTo(-170+i*340/14,y+10+40*sin(i/14*PI)+(i%2?22:6))}X.closePath();X.fillStyle='#1e1a26';X.fill();
 const g=X.createRadialGradient(0,y,10,0,y,170);g.addColorStop(0,'#3a6a9a');g.addColorStop(1,'#141a3a');X.fillStyle=g;X.beginPath();X.ellipse(0,y,170,36,0,0,TAU);X.fill();X.strokeStyle='#8d8798';X.lineWidth=4;X.stroke();
 sd=8;add();X.strokeStyle='rgba(180,230,255,.5)';X.lineWidth=1;X.beginPath();let px=0,py=0;for(let i=0;i<14;i++){const x=(R()-.5)*300,yy=y+(R()-.5)*56;const sx=x*.95,sy=yy;if(i%4)X.lineTo(sx,sy);else X.moveTo(sx,sy);G(sx,sy,5+R()*4,'200,240,255',.9)}X.stroke();
 for(let i=0;i<5;i++){const x=-140+i*70+sin(t+i)*4;const fy=(t*60+i*37)%80;G(x,y+40+fy,4,'150,220,255',.7*(1-fy/80))}nrm()}
/* ---------- particles & fx ---------- */
const P=[],FX=[],TXT=[];
function part(x,y,vx,vy,l,r,c,g=0){P.push({x,y,vx,vy,l,m:l,r,c,g})}
function fx(d,draw,ev,back){const f={t:0,d,draw,ev:ev||[],back};FX.push(f);return f}
let hitT=0;
function boom(x,y,c,sz=1){shk=Math.min(26,shk+10*sz);hitT=.35;flash=Math.min(.6,flash+.18*sz);flashC=c;for(let i=0;i<40*sz;i++){const a=Math.random()*TAU,v=rnd(60,420)*sz;part(x,y,cos(a)*v,sin(a)*v*.6-rnd(0,180),rnd(.4,1.1),rnd(3,9)*sz,Math.random()<.4?'255,255,240':c,300)}
 fx(.7,(p)=>{add();X.lineWidth=6*(1-p)*sz;X.strokeStyle=`rgba(${c},${1-p})`;X.beginPath();X.ellipse(x,y,(30+p*260)*sz,(10+p*70)*sz,0,0,TAU);X.stroke();G(x,y-20*sz,(80+p*120)*sz,c,(1-p)*.8);G(x,y-10,40*sz,'255,255,255',(1-p));nrm()});
 if(sz<.5)return;const n=(rnd(1,9.99)).toFixed(2)+'e'+(80+(Math.random()*30|0));TXT.push({x:x+rnd(-20,20),y:y-60,t:0,s:'-'+n,c})}
const tgt=()=>[Lo.px,Lo.py!=null?Lo.py:GY-4];
function srcB(){return[Lo.bx,Lo.swy-170*Lo.ss]}
function hand(){const s=Lo.s;return[Lo.bx-70*s,Lo.wy-110*s]}
function drawPalm(x,y,S,c,a,rot){X.save();X.translate(x,y);X.rotate(rot||0);X.scale(S,S);add();al(a);const fill=`rgba(${c},.28)`;X.fillStyle=fill;X.strokeStyle=`rgba(${c},.95)`;X.lineWidth=.012;
 const F=[[-.22,.42],[-.075,.5],[.075,.48],[.22,.38]];X.beginPath();X.ellipse(0,0,.3,.33,0,0,TAU);X.fill();X.stroke();for(const[fx2,l]of F){X.beginPath();X.ellipse(fx2,-.25-l/2,.065,l/2,fx2*.25,0,TAU);X.fill();X.stroke()}X.beginPath();X.ellipse(-.33,-.02,.07,.2,-.8,0,TAU);X.fill();X.stroke();
 al(a);G(0,0,.45,c,.6*a);G(0,-.4,.4,c,.3*a);X.restore();X.save();X.translate(x,y);X.rotate(rot||0);runeRing(0,0,S*.2,18,S*.04,performance.now()/700,c,.8*a);X.restore();al(1);nrm()}
const SK={
 palm(B){const[tx,ty]=tgt(),S=Math.min(W,H)*.55,c=B.stone?'120,230,255':B.acc;fx(1.5,p=>{const k=ease(p/.42);const y=-S*.6+(ty-S*.25+S*.6)*k;drawPalm(tx,y,S,c,p<.42?.9:Math.max(0,1-(p-.42)/.58),0);if(p<.42){add();for(let i=0;i<6;i++)G(tx+rnd(-S*.3,S*.3),y+S*.3,20,c,.3);nrm()}},[[.63,()=>{boom(tx,ty,c,2.2);for(let i=0;i<5;i++)crack(tx,ty,c)}]])},
 sunray(B){const[sx,sy]=srcB(),[tx,ty]=tgt();const n=9;for(let i=0;i<n;i++){const ex=tx+(i-4)*W*.035,dl=i*.09;fx(1.3,(p,t)=>{const q=(t-dl)/.9;if(q<0||q>1)return;const w=sin(q*PI)*22*Lo.s+2;add();X.lineCap='round';X.strokeStyle=`rgba(${B.acc},.35)`;X.lineWidth=w*2.4;X.beginPath();X.moveTo(sx,sy);X.lineTo(ex,ty);X.stroke();X.strokeStyle='rgba(255,250,230,.9)';X.lineWidth=w*.6;X.stroke();X.lineCap='butt';G(ex,ty,w*4,B.acc,.8);nrm()},[[dl+.3,()=>{for(let j=0;j<8;j++)part(ex,ty,rnd(-160,160),rnd(-260,-40),.6,5,B.acc,400);shk+=3}]])}fx(1.4,()=>{},[[1.0,()=>boom(tx,ty,B.acc,1.6)]])},
 avatar(B){const[tx,ty]=tgt();fx(2.6,(p)=>{const a=p<.2?p/.2:p>.8?(1-p)/.2:1;GA=.38*a;X.save();add();X.translate(Lo.bx,Lo.swy-90*Lo.ss*(1+p*.3));const z=Lo.ss*1.7;X.scale(z,z);drawBoss(B,performance.now()/1000);X.restore();GA=1;nrm()},[[.9,()=>SK.palm(B)]],1);flash=.4;flashC=B.acc},
 moon(B){const[tx,ty]=tgt();const[sx,sy]=srcB();for(let i=0;i<7;i++){const dl=i*.12,a0=i/7*TAU;let tr=[];fx(1.5,(p,t)=>{const q=(t-dl)/1.1;if(q<0||q>1)return;const k=ease(q);const ox=sx+cos(a0+q*6)*140*Lo.s*(1-k),oy=sy+sin(a0+q*6)*80*Lo.s*(1-k);const x=ox+(tx-ox)*k,y=oy+(ty-30-oy)*k-sin(k*PI)*80;tr.push([x,y]);if(tr.length>12)tr.shift();add();for(let j=0;j<tr.length;j++)G(tr[j][0],tr[j][1],14*Lo.s*j/12+4,'170,205,255',.25);X.save();X.translate(x,y);X.rotate(t*14);const z=28*Lo.s+8;X.drawImage(crescSpr(),-z*1.15,-z*1.15,z*2.3,z*2.3);X.restore();G(x,y,z*1.5,'170,205,255',.5);nrm()},[[dl+1.1,()=>boom(tx,ty,'170,205,255',.6)]])}},
 seal(B,col){const[tx,ty]=tgt(),c=col||B.acc;const R0=Math.min(W,H)*.22;fx(2.1,(p,t)=>{const g=ease(p/.3),f=p>.8?(1-p)/.2:1;add();runeRing(tx,ty,R0*g,26,R0*.09,t*1.4,c,.9*f,.3);runeRing(tx,ty,R0*.68*g,18,R0*.07,-t*2,c,.7*f,.3);X.save();X.translate(tx,ty);X.scale(1,.3);X.rotate(t);X.strokeStyle=`rgba(${c},${.8*f})`;X.lineWidth=2;X.beginPath();for(let i=0;i<=6;i++){const a=i*TAU*2/6;i?X.lineTo(cos(a)*R0*.62*g,sin(a)*R0*.62*g):X.moveTo(cos(a)*R0*.62*g,sin(a)*R0*.62*g)}X.stroke();X.restore();
  if(p>.45){const q=(p-.45)/.55,hh=H*(.9*ease(q/.2));for(let i=0;i<7;i++){const a=i/7*TAU+t*.5,x=i===6?tx:tx+cos(a)*R0*.75,y=i===6?ty:ty+sin(a)*R0*.75*.3,w=(i===6?40:18)*Lo.s+6;const gg=X.createLinearGradient(x-w,0,x+w,0);gg.addColorStop(0,`rgba(${c},0)`);gg.addColorStop(.5,`rgba(255,255,255,${.85*f})`);gg.addColorStop(1,`rgba(${c},0)`);X.fillStyle=gg;X.fillRect(x-w,y-hh,w*2,hh);G(x,y,w*2.5,c,.6*f)}}nrm()},[[.98,()=>boom(tx,ty,c,1.8)]])},
 domain(B){const[tx,ty]=tgt(),c=B.acc,cx=W*.5,cy=Math.min(H*.2,GY*.28),RR=Math.min(W,H)*.22,gal=B.halo==='gal';fx(3,(p,t)=>{const f=p<.15?p/.15:p>.85?(1-p)/.15:1;dark=Math.max(dark,.6*f);add();if(gal){X.save();X.translate(cx,cy);X.rotate(t*.6);al(f);X.drawImage(galSpr(),-RR*1.8,-RR*1.8,RR*3.6,RR*3.6);X.restore();al(1);runeRing(cx,cy,RR*1.15,40,RR*.08,t*.4,c,.8*f);runeRing(cx,cy,RR*.85,30,RR*.06,-t*.6,'255,230,180',.6*f);G(cx,cy,RR*.5,'255,255,255',.7*f)}
  else{G(cx,cy,RR*2,c,.6*f);nrm();X.fillStyle=`rgba(0,0,0,${.95*f})`;disc(cx,cy,RR*.8);add();X.strokeStyle=`rgba(220,235,255,${f})`;X.lineWidth=4;X.beginPath();X.arc(cx,cy,RR*.82,0,TAU);X.stroke();for(let i=0;i<40;i++){const a=i/40*TAU+t*.2,l=RR*(.9+.25*sin(t*3+i*1.7));X.strokeStyle=`rgba(${c},${.35*f})`;X.lineWidth=3;X.beginPath();X.moveTo(cx+cos(a)*RR*.84,cy+sin(a)*RR*.84);X.lineTo(cx+cos(a)*l,cy+sin(a)*l);X.stroke()}runeRing(cx,cy,RR*1.3,36,RR*.08,t*.3,c,.7*f)}
  if(p>.55&&p<.92){const q=(p-.55)/.37,w=(sin(q*PI)*60+10)*Lo.s;X.lineCap='round';X.strokeStyle=`rgba(${c},.45)`;X.lineWidth=w*2;X.beginPath();X.moveTo(cx,cy);X.lineTo(tx,ty);X.stroke();X.strokeStyle='rgba(255,255,255,.95)';X.lineWidth=w*.5;X.stroke();X.lineCap='butt';G(tx,ty,w*3,c,.9)}nrm()},[[1.75,()=>boom(tgt()[0],tgt()[1],c,1.6)],[2.3,()=>boom(tgt()[0],tgt()[1],c,2.2)]],1)},
 meteor(B,small){const[tx,ty]=tgt(),c=B.stone?'255,150,70':'150,200,255',n=small?7:14;for(let i=0;i<n;i++){const dl=i*(small?.12:.09),x0=tx+rnd(W*.3,W*.8),y0=-60,x1=tx+rnd(-70,70),y1=ty+rnd(-6,10),z=(small?10:rnd(14,26))*Lo.s+4;fx(dl+.6,(p,t)=>{const q=(t-dl)/.6;if(q<0)return;const x=x0+(x1-x0)*q,y=y0+(y1-y0)*q;add();const g=X.createLinearGradient(x,y,x+(x0-x1)*.25,y+(y0-y1)*.25);g.addColorStop(0,`rgba(${c},.9)`);g.addColorStop(1,`rgba(${c},0)`);X.strokeStyle=g;X.lineWidth=z;X.lineCap='round';X.beginPath();X.moveTo(x,y);X.lineTo(x+(x0-x1)*.25,y+(y0-y1)*.25);X.stroke();X.lineCap='butt';G(x,y,z*2.2,c,.9);G(x,y,z*.8,'255,255,255',1);nrm();if(!small&&B.stone){X.fillStyle='#3a3040';disc(x,y,z*.45)}},[[dl+.6,()=>boom(x1,y1,c,small?.5:.7)]])}},
 quake(B){const[tx,ty]=tgt(),c=B.acc,x0=Lo.bx,y0=GY+6;const pts=[];let x=x0,y=y0;const n=16;for(let i=0;i<=n;i++){pts.push([x0+(tx-x0)*i/n+(i&&i<n?rnd(-10,10):0),y0+(ty+8-y0)*i/n+(i&&i<n?rnd(-8,10):0)])}
  fx(2,(p,t)=>{const g=Math.min(1,p/.35),m=Math.max(1,Math.floor(g*n));add();X.strokeStyle=`rgba(${c},${p>.8?(1-p)*5:1})`;X.lineWidth=5;X.beginPath();for(let i=0;i<=m;i++)i?X.lineTo(pts[i][0],pts[i][1]):X.moveTo(pts[i][0],pts[i][1]);X.stroke();X.lineWidth=14;X.strokeStyle=`rgba(${c},.25)`;X.stroke();
   if(p>.3){for(let i=1;i<=n;i++){const q=(p-.3-i*.025)/.3;if(q<0||q>1)continue;const hh=sin(q*PI)*(40+i*5)*Lo.s*2,[px2,py2]=pts[i];nrm();X.fillStyle='#5a5068';X.beginPath();X.moveTo(px2-10,py2);X.lineTo(px2+2,py2-hh);X.lineTo(px2+10,py2);X.fill();add();G(px2,py2-hh*.6,hh*.5,c,.6)}}nrm()},[[.3,()=>shk+=12],[.95,()=>boom(tx,ty,c,1.7)]])},
 dragons(B){const[tx,ty]=tgt();for(let k=0;k<3;k++){const dl=k*.35,x0=Lo.bx+(k-1)*W*.25,y0=-80,cx=Lo.bx-W*.15+k*W*.1,cy=H*.15+k*30,col=k===1?['#ffe08a','#8a4a10']:['#ff9a3a','#6a2008'];
  const bez=u=>{const a=1-u;return[a*a*x0+2*a*u*cx+u*u*tx,a*a*y0+2*a*u*cy+u*u*(ty-10)]};fx(dl+1.3,(p,t)=>{const q=(t-dl)/1.1;if(q<0)return;const h=Math.min(1,ease(q));const pts=[];for(let j=22;j>=0;j--){const u=h-j*.028;if(u<0)continue;const b=bez(u);const o=sin(u*14+t*8)*10;pts.push([b[0]+o,b[1]])}if(pts.length>3)serp(pts,16*Lo.s+4,col[0],col[1],'255,200,90',1.2)},[[dl+1.1,()=>boom(tx,ty,'255,200,90',1.1)]])}},
 sword(B){const[tx,ty]=tgt(),c=B.acc,L=H*.62,w=Math.min(W,H)*.06;fx(1.8,(p)=>{const k=ease(p/.4),y=-L*1.1+(ty+10-(-L*1.1))*k,f=p>.75?(1-p)/.25:1;add();X.save();X.translate(tx,y);const g=X.createLinearGradient(-w,0,w,0);g.addColorStop(0,`rgba(${c},0)`);g.addColorStop(.5,`rgba(255,255,240,${.95*f})`);g.addColorStop(1,`rgba(${c},0)`);X.fillStyle=g;X.beginPath();X.moveTo(0,0);X.lineTo(w*.55,-w*1.4);X.lineTo(w*.45,-L);X.lineTo(-w*.45,-L);X.lineTo(-w*.55,-w*1.4);X.closePath();X.fill();G(0,-L*.5,w*4,c,.5*f);X.fillStyle=`rgba(255,215,120,${f})`;X.fillRect(-w*1.6,-L-w*.3,w*3.2,w*.5);X.fillRect(-w*.25,-L-w*2,w*.5,w*1.8);G(0,-L,w*2,c,.8*f);X.restore();if(p>.4){const q=(p-.4)/.6;X.strokeStyle=`rgba(${c},${1-q})`;X.lineWidth=4;X.beginPath();X.moveTo(tx-W*.5*ease(q),ty);X.lineTo(tx+W*.5*ease(q),ty);X.moveTo(tx,ty-H*.5*ease(q));X.lineTo(tx,ty);X.stroke()}nrm()},[[.72,()=>{boom(tx,ty,c,2.4);for(let i=0;i<6;i++)crack(tx,ty,c)}]])},
 judge(B){const[tx,ty]=tgt(),c=B.acc;fx(3.4,(p,t)=>{dark=Math.max(dark,.5*(p<.1?p/.1:p>.9?(1-p)/.1:1));const g=Math.min(1,p/.25),f=p>.85?(1-p)/.15:1;add();X.strokeStyle=`rgba(255,250,240,${f})`;X.lineWidth=3;X.beginPath();let x=W*.5,y=0;X.moveTo(x,y);sd=21;while(y<GY*.55*g){y+=14;x+=(R()-.5)*26;X.lineTo(x,y)}X.stroke();X.strokeStyle=`rgba(${c},${.4*f})`;X.lineWidth=26*g;X.stroke();G(W*.5,GY*.25,W*.3*g,c,.35*f);nrm()},[[3.0,()=>{boom(tx,ty,'255,255,255',2.8)}]],1);
  for(let i=0;i<26;i++){const dl=.7+i*.07,x1=tx+rnd(-W*.12,W*.12),y1=ty+rnd(-8,8),x0=x1+rnd(-40,40);fx(dl+.4,(p,t)=>{const q=(t-dl)/.4;if(q<0)return;const y=-40+(y1+40)*ease(q),x=x0+(x1-x0)*q,L=70*Lo.s+30;add();X.save();X.translate(x,y);X.rotate(Math.atan2(y1+40,x1-x0)-PI/2);X.fillStyle='rgba(255,250,235,.95)';X.beginPath();X.moveTo(0,0);X.lineTo(4,-12);X.lineTo(3,-L);X.lineTo(-3,-L);X.lineTo(-4,-12);X.closePath();X.fill();X.fillStyle=`rgba(${c},.9)`;X.fillRect(-10,-L,20,4);G(0,-L*.4,L*.5,c,.35);X.restore();nrm()},[[dl+.4,()=>{boom(x1,y1,c,.35)}]])}
  fx(3.4,(p)=>{if(p<.82)return;const q=(p-.82)/.18,w=(1-q)*W*.08+4;add();const g=X.createLinearGradient(tx-w,0,tx+w,0);g.addColorStop(0,`rgba(${c},0)`);g.addColorStop(.5,'rgba(255,255,255,1)');g.addColorStop(1,`rgba(${c},0)`);X.fillStyle=g;X.fillRect(tx-w,0,w*2,ty);nrm()})},
 roar(B,M){const[sx,sy]=monMouth(),[tx,ty]=tgt();M.atkT=1;fx(1.2,(p)=>{add();for(let i=0;i<4;i++){const q=p*1.4-i*.15;if(q<0||q>1)continue;const r=q*hyp(sx-tx,sy-ty)*1.05;X.strokeStyle=`rgba(${M.acc},${(1-q)*.8})`;X.lineWidth=8*(1-q)+2;X.beginPath();X.arc(sx,sy,r,PI*.82,PI*1.18);X.stroke()}G(sx,sy,60*Lo.ms,M.acc,(1-p)*.7);nrm()},[[.55,()=>boom(tx,ty,M.acc,.9)]])},
 claw(B,M){const[tx,ty]=tgt();M.atkT=1;for(let i=0;i<3;i++){const dl=.25+i*.12;fx(dl+.6,(p,t)=>{const q=(t-dl)/.6;if(q<0)return;const L=90*Lo.ms+40,k=Math.min(1,q*3),f=1-q;add();X.lineCap='round';X.strokeStyle=`rgba(${M.acc},${f*.5})`;X.lineWidth=16;const x0=tx-L*.5+i*14,y0=ty-L-10+i*6;X.beginPath();X.moveTo(x0,y0);X.lineTo(x0+L*k,y0+L*k);X.stroke();X.strokeStyle=`rgba(255,255,255,${f})`;X.lineWidth=4;X.stroke();X.lineCap='butt';nrm()},[[dl+.12,()=>boom(tx,ty-30,M.acc,.5)]])}},
 feathers(B,M){const[sx,sy]=monMouth(),[tx,ty]=tgt();M.atkT=1;for(let i=0;i<12;i++){const dl=i*.07,cx=sx+rnd(-120,80),cy=sy-rnd(80,200),x1=tx+rnd(-40,40),y1=ty-rnd(0,20);let tr=[];fx(dl+.9,(p,t)=>{const q=(t-dl)/.9;if(q<0)return;const k=ease(q),a=1-k;const x=a*a*sx+2*a*k*cx+k*k*x1,y=a*a*sy+2*a*k*cy+k*k*y1;tr.push([x,y]);if(tr.length>10)tr.shift();add();tr.forEach((r,j)=>G(r[0],r[1],4+j*1.4,'255,150,50',.35));G(x,y,14,'255,230,150',.9);nrm()},[[dl+.9,()=>boom(x1,y1,'255,150,50',.45)]])}},
 fire(B,M){const[tx,ty]=tgt();M.atkT=1;fx(2,(p,t)=>{const f=p<.15?p/.15:p>.8?(1-p)/.2:1,w=70*Lo.ms+30;add();const g=X.createLinearGradient(tx-w,0,tx+w,0);g.addColorStop(0,'rgba(255,90,20,0)');g.addColorStop(.5,`rgba(255,200,90,${.8*f})`);g.addColorStop(1,'rgba(255,90,20,0)');X.fillStyle=g;X.fillRect(tx-w,0,w*2,ty);for(let i=0;i<5;i++)part(tx+rnd(-w*.6,w*.6),ty,rnd(-30,30),rnd(-500,-200),rnd(.4,.9),rnd(6,14),i%2?'255,120,30':'255,220,120',-200);runeRing(tx,ty,w*1.3,16,w*.12,t*2,'255,150,50',f,.3);nrm()},[[.3,()=>boom(tx,ty,'255,150,50',1)],[1.2,()=>boom(tx,ty,'255,200,90',1)]])},
 wave(B,M){const[tx,ty]=tgt(),sx=Lo.bx-40*Lo.ms,sy=GY-60*Lo.ms;M.atkT=1;fx(1.2,(p)=>{const k=ease(p/.7),x=sx+(tx-sx)*k,R1=(90+60*k)*Lo.ms+30,f=p>.7?(1-p)/.3:1;add();X.save();X.translate(x,sy+(ty-30-sy)*k);X.strokeStyle=`rgba(255,240,200,${f})`;X.lineWidth=6;X.beginPath();X.arc(R1*.5,0,R1,PI*.62,PI*1.38);X.stroke();X.strokeStyle=`rgba(${M.acc},${.4*f})`;X.lineWidth=26;X.stroke();X.restore();nrm()},[[.7,()=>boom(tx,ty,M.acc,1)]])},
 beam(B,M){const[sx,sy]=monMouth(),[tx,ty]=tgt();M.atkT=1;fx(1.8,(p,t)=>{if(p<.2){add();G(sx,sy,40*p*5+5,M.acc,.9);nrm();return}const f=p>.85?(1-p)/.15:1,w=(16+6*sin(t*30))*Lo.ms*1.5+6;add();X.lineCap='round';X.strokeStyle=`rgba(${M.acc},${.4*f})`;X.lineWidth=w*2.2;X.beginPath();X.moveTo(sx,sy);X.lineTo(tx,ty-20);X.stroke();X.strokeStyle=`rgba(255,255,255,${f})`;X.lineWidth=w*.5;X.stroke();X.lineCap='butt';for(let i=0;i<5;i++){const u=((t*2+i/5)%1),x=sx+(tx-sx)*u,y=sy+(ty-20-sy)*u;X.strokeStyle=`rgba(${M.acc},${.6*f})`;X.lineWidth=2;X.beginPath();X.ellipse(x,y,w*.6,w*1.3,Math.atan2(ty-sy,tx-sx),0,TAU);X.stroke()}G(tx,ty-20,w*3,M.acc,.8*f);nrm()},[[.5,()=>boom(tx,ty-10,M.acc,.6)],[.9,()=>boom(tx,ty-10,M.acc,.6)],[1.3,()=>boom(tx,ty-10,M.acc,.9)]])},
 lanterns(B,M){const[sx,sy]=monMouth(),[tx,ty]=tgt();M.atkT=1;for(let i=0;i<5;i++){const dl=i*.16,cx=sx+rnd(-160,60),cy=sy-rnd(40,180),col=i%2?'255,120,80':'100,255,220';fx(dl+1,(p,t)=>{const q=(t-dl)/1;if(q<0)return;const k=ease(q),a=1-k;const x=a*a*sx+2*a*k*cx+k*k*tx,y=a*a*sy+2*a*k*cy+k*k*(ty-20);add();G(x,y,30,col,.6);nrm();X.fillStyle=i%2?'#d03a20':'#1e8a7a';X.beginPath();X.ellipse(x,y,9,12,0,0,TAU);X.fill()},[[dl+1,()=>boom(tx,ty-10,col,.6)]])}}};
/* ---------- new skills for spectral gods ---------- */
Object.assign(SK,{
 slash(B){const[tx,ty]=tgt(),c=B.acc,dk=B.dark;const L=Math.min(W,H)*.75;const cuts=[[-.7,0],[.55,.18],[-.15,.36],[.9,.5]];B.atkPose=1;
  cuts.forEach(([ang,dl],i)=>{const cy=ty-L*.22;fx(dl+1,(p,t)=>{const q=(t-dl)/1;if(q<0)return;const k=Math.min(1,q/.12),f=q<.12?1:Math.max(0,1-(q-.12)/.88);X.save();X.translate(tx,cy);X.rotate(ang);const x0=-L*.5,x1=x0+L*k;
   if(dk){X.fillStyle=`rgba(4,3,8,${.95*f})`;X.beginPath();X.moveTo(x0,0);X.quadraticCurveTo((x0+x1)/2,-L*.06,x1,0);X.quadraticCurveTo((x0+x1)/2,L*.02,x0,0);X.fill()}
   add();X.strokeStyle=`rgba(255,255,255,${f})`;X.lineWidth=3;X.beginPath();X.moveTo(x0,0);X.quadraticCurveTo((x0+x1)/2,-L*.05,x1,0);X.stroke();X.strokeStyle=`rgba(${c},${.45*f})`;X.lineWidth=18*f+2;X.stroke();G(x1,0,40,c,f*.8);nrm();X.restore()},[[dl+.12,()=>boom(tx,ty,dk?'230,230,240':c,.9)]])})},
 nova(B){const[tx,ty]=tgt(),[hx,hy]=bossHand(B),c=B.acc;B.atkPose=1;fx(2.4,(p,t)=>{const g=Math.min(1,p/.35),f=p>.85?(1-p)/.15:1;add();G(hx,hy,(30+120*g)*Lo.ss*2,c,.8*f);G(hx,hy,(14+50*g)*Lo.ss*2,'255,255,255',f);X.strokeStyle=`rgba(255,255,255,${.85*f})`;X.lineWidth=2;X.beginPath();for(let i=0;i<8;i++){const a=i*PI/4+t*.6,l=(i%2?90:200)*g*Lo.ss*2;X.moveTo(hx,hy);X.lineTo(hx+cos(a)*l,hy+sin(a)*l)}X.stroke();
  if(p>.4&&p<.9){const q=(p-.4)/.5,w=(sin(q*PI)*55+8)*Lo.ss*2;X.lineCap='round';X.strokeStyle=`rgba(${c},.45)`;X.lineWidth=w*2;X.beginPath();X.moveTo(hx,hy);X.lineTo(tx,ty-10);X.stroke();X.strokeStyle='rgba(255,255,255,.95)';X.lineWidth=w*.5;X.stroke();X.lineCap='butt';G(tx,ty,w*3,c,.9)}nrm()},[[1.1,()=>boom(tx,ty,c,1.2)],[1.8,()=>boom(tx,ty,c,1.8)]])},
 tendrils(B){const[tx,ty]=tgt(),c=B.acc,n=8;for(let i=0;i<n;i++){const dl=i*.08,bx=tx+(i-n/2+.5)*Math.min(W,H)*.035,h=Math.min(W,H)*rnd(.22,.4),cv2=rnd(-1,1);fx(dl+1.8,(p,t)=>{const q=(t-dl)/1.8;if(q<0)return;const gr=ease(q/.25),f=q>.75?(1-q)/.25:1;const pts=[];const m=14;for(let j=0;j<=m;j++){const u=j/m*gr;pts.push([bx+sin(u*3+t*3+i)*14*u+cv2*u*u*h*.5,ty-u*h,(10*(1-u)+2)*Lo.ss*2.4])}X.save();al(f);taper(pts,'#08070c','#2a2632');X.restore();al(1);const e=pts[m];add();G(e[0],e[1],18,c,.7*f);G(bx,ty,36,c,.4*f);nrm()},[[dl+.45,()=>{if(i===n-1)boom(tx,ty,c,1.5)}]])}
  fx(2,(p)=>{add();X.save();X.translate(tx,ty);X.scale(1,.25);const g=X.createRadialGradient(0,0,0,0,0,Math.min(W,H)*.25);g.addColorStop(0,`rgba(0,0,0,0)`);g.addColorStop(.7,`rgba(${c},${.35*(1-p)})`);g.addColorStop(1,'rgba(0,0,0,0)');X.fillStyle=g;disc(0,0,Math.min(W,H)*.25);X.restore();nrm()})},
 thorns(B){const[tx,ty]=tgt(),c=B.acc,x0=Lo.bx,n=14;B.atkPose=1;for(let i=1;i<=n;i++){const u=i/n,x=x0+(tx-x0)*u+rnd(-14,14),y=GY+4+(ty-GY)*u,dl=u*.6,hh=Math.min(W,H)*(.08+.22*u)*rnd(.8,1.2),lean=rnd(-.4,.4);fx(dl+1.3,(p,t)=>{const q=(t-dl)/1.3;if(q<0)return;const g=ease(q/.15),f=q>.7?(1-q)/.3:1;const pts=[];for(let j=0;j<=8;j++){const v=j/8;pts.push([x+lean*v*v*hh,y-v*hh*g,(9*(1-v)+.5)*(1+hh/200)])}X.save();al(f);taper(pts,'#f2f0fa','#9a92c0');X.restore();al(1);add();G(x,y-hh*g*.5,hh*.4,c,.35*f);nrm()},[[dl+.1,()=>{if(i===n)boom(tx,ty,c,1.6);else shk+=1.5}]])}}});
function bossHand(B){return[Lo.bx-95*Lo.ss,Lo.swy-120*Lo.ss]}
/* ---------- map monsters v2 (Kao's references): black-hole lord, cosmic walker, thorn knight ---------- */
function bhDraw(x,y,r,tilt,t,c1='170,110,255',c2='238,220,255'){X.save();X.translate(x,y);X.rotate(tilt);add();G(0,0,r*2.8,c1,.5);
 const disk=(a0,a1)=>{for(const[lw,col,ra]of[[r*.8,`rgba(${c1},.22)`,2.4],[r*.38,`rgba(${c1},.6)`,2.05],[r*.13,`rgba(${c2},.95)`,1.75]]){X.strokeStyle=col;X.lineWidth=lw;X.beginPath();X.ellipse(0,0,r*ra,r*ra*.27,0,a0,a1);X.stroke()}};
 disk(PI,TAU);nrm();X.fillStyle='#030108';disc(0,0,r);add();X.strokeStyle=`rgba(${c2},.95)`;X.lineWidth=r*.15;X.beginPath();X.arc(0,0,r*1.05,0,TAU);X.stroke();X.strokeStyle=`rgba(${c1},.5)`;X.lineWidth=r*.4;X.beginPath();X.arc(0,0,r*1.25,0,TAU);X.stroke();
 for(let i=0;i<5;i++){const a=t*2.2+i*1.26;G(cos(a)*r*1.9,sin(a)*r*.5,r*.2,c2,.85)}disk(0,PI);nrm();X.restore()}
function capeStr(x0,y0,n,L,w,cA,cB,t,seed,spread,wind){sd=seed;for(let i=0;i<n;i++){const side=i%2?1:-1,u=R();const ang=PI/2+side*spread*(.1+.9*u)+(R()-.5)*.2,l=L*(.6+R()*.5),ww=w*(.5+R()*.8),ph=R()*9,amp=12+R()*26,xs=x0+side*R()*26;const pts=[];for(let j=0;j<=14;j++){const v=j/14,dx=cos(ang),dy=sin(ang),wv=sin(v*3.2-t*1.6+ph)*amp*v;pts.push([xs+dx*v*l-dy*wv+wind*v*v*l*.3,y0+dy*v*l+dx*wv,ww*Math.pow(1-v,.7)*(.8+.3*sin(v*10+ph))+.4])}taper(pts,cA,cB)}}
function spikes(pts,len,col,dir){X.fillStyle=col;for(const[x,y,a]of pts){const l=len*(.7+.3*sin(x*3+y)),aa=a+(dir||0);X.beginPath();X.moveTo(x+cos(aa+1.4)*3,y+sin(aa+1.4)*3);X.lineTo(x+cos(aa)*l,y+sin(aa)*l);X.lineTo(x+cos(aa-1.4)*3,y+sin(aa-1.4)*3);X.fill()}}
function flames(pts,t,c,s=1){add();for(const[x,y]of pts)for(let i=0;i<3;i++){const f=sin(t*9+x+i*2);G(x+f*2,y-i*7*s-4,(10-i*2.5)*s,i?c:'255,235,255',.55)}nrm()}
function mBHLord(M,t){const by=sin(t*1.4)*6;X.save();X.translate(0,by);X.scale(1.22,1);const acc=M.acc;
 add();G(0,-150,200,'120,60,220',.35);G(0,-150,90,'200,140,255',.2);nrm();
 const orb=[];for(let i=0;i<6;i++){const a=t*.35+i/6*TAU;orb.push([cos(a)*150,-150+sin(a)*60,9+(i%3)*4,sin(a)])}
 orb.filter(o=>o[3]<0).forEach(o=>bhDraw(o[0],o[1],o[2],-.2,t));
 capeStr(0,-170,30,250,36,'rgba(130,70,210,.95)','rgba(40,10,80,0)',t,41,.95,.3);capeStr(0,-160,14,200,30,'rgba(30,12,50,.95)','rgba(20,6,40,0)',t,43,.7,.2);
 // legs
 for(const s of[-1,1]){limb(s*14,-70,s*20,-36,22,18,'#140a22','#3a2058');limb(s*20,-36,s*16,-2,18,12,'#140a22','#3a2058');spikes([[s*22,-44,s>0?0:PI],[s*20,-20,s>0?.2:PI-.2]],12,'#2a1840')}
 // torso
 X.beginPath();X.moveTo(-34,-160);X.quadraticCurveTo(-40,-120,-18,-74);X.lineTo(18,-74);X.quadraticCurveTo(40,-120,34,-160);X.quadraticCurveTo(0,-172,-34,-160);const g=X.createLinearGradient(-34,0,34,0);g.addColorStop(0,'#0e0618');g.addColorStop(.5,'#3c1e5e');g.addColorStop(1,'#0e0618');X.fillStyle=g;X.fill();
 add();X.strokeStyle=`rgba(${acc},.7)`;X.lineWidth=1.5;X.beginPath();X.moveTo(0,-160);X.lineTo(0,-80);X.moveTo(-24,-140);X.lineTo(-6,-120);X.moveTo(24,-140);X.lineTo(6,-120);X.stroke();G(0,-120,12,acc,.8);nrm();
 // arms: left raised claw, right lowered
 limb(-34,-156,-62,-140,18,15,'#140a22','#3a2058');limb(-62,-140,-78,-176,15,11,'#140a22','#4a2a70');X.strokeStyle='#2a1840';X.lineWidth=3;X.beginPath();for(let i=0;i<4;i++){X.moveTo(-78,-176);X.quadraticCurveTo(-84-i*3,-192,-76-i*6,-200+i*2)}X.stroke();flames([[-78,-180]],t,acc);
 limb(34,-156,52,-118,18,15,'#140a22','#3a2058');limb(52,-118,58,-82,15,11,'#140a22','#3a2058');
 spikes([[-34,-160,-2.2],[-30,-166,-1.9],[34,-160,-.9],[30,-166,-1.2],[-60,-142,-2.4],[60,-122,-.6]],18,'#1e0e30');
 // spiky mane + flames
 for(let i=0;i<14;i++){const a=-PI+i/13*PI,l=36+14*sin(i*2.1);X.fillStyle=i%2?'#2a1444':'#160a26';X.beginPath();X.moveTo(cos(a-.15)*16,-182+sin(a-.15)*12);X.lineTo(cos(a)*(16+l),-182+sin(a)*(12+l*.9));X.lineTo(cos(a+.15)*16,-182+sin(a+.15)*12);X.fill()}
 X.fillStyle='#120820';X.beginPath();X.ellipse(0,-180,20,22,0,0,TAU);X.fill();add();X.strokeStyle=`rgba(${acc},.6)`;X.lineWidth=2;X.beginPath();for(let i=0;i<3;i++)X.arc(0,-180,5+i*5,t*2+i,t*2+i+4);X.stroke();nrm();
 flames([[-24,-196],[-10,-206],[8,-206],[24,-196],[-34,-168],[34,-168]],t,acc,1.4);
 bhDraw(0,-232,22,-.12,t);
 // energy swirl
 add();for(let k=0;k<2;k++){X.strokeStyle=k?'rgba(120,170,255,.55)':'rgba(200,140,255,.55)';X.lineWidth=4-k*1.5;X.beginPath();for(let j=0;j<=60;j++){const a=j/60*TAU*1.2+t*(1+k*.4)+k;const x=cos(a)*(110+sin(a*3+t)*12),y=-130+sin(a)*36+sin(a*5+t*2)*5;j?X.lineTo(x,y):X.moveTo(x,y)}X.stroke()}nrm();
 orb.filter(o=>o[3]>=0).forEach(o=>bhDraw(o[0],o[1],o[2],-.2,t));
 X.restore()}
function mCosmic(M,t){const sw=sin(t*1.2)*3,acc=M.acc;X.save();X.scale(1.2,1);
 add();X.save();X.translate(30,-200);X.rotate(t*.04);al(.55);X.drawImage(galSpr(),-170,-170,340,340);al(1);X.restore();G(20,-180,180,'150,100,255',.3);nrm();
 // scarf
 capeStr(10,-196,14,230,34,'rgba(225,238,255,.95)','rgba(150,180,255,0)',t,61,.0,1.8);
 const pale=(x1,y1,x2,y2,w1,w2)=>{limb(x1,y1,x2,y2,w1,w2,'#1a1050','#4a30a0');const dx=x2-x1,dy=y2-y1,l=hyp(dx,dy),nx=-dy/l,ny=dx/l;X.fillStyle='#dfe9ff';X.beginPath();X.moveTo(x1-nx*w1*.5,y1-ny*w1*.5);for(let i=1;i<=6;i++){const u=i/6,j=(i%2?.1:.35);X.lineTo(x1+dx*u-nx*w1*(.5-j*u),y1+dy*u-ny*w1*(.5-j*u))}X.lineTo(x2+nx*w2*.1,y2+ny*w2*.1);for(let i=5;i>=0;i--){const u=i/6,j=(i%2?.0:.25);X.lineTo(x1+dx*u+nx*w1*(.1+j),y1+dy*u+ny*w1*(.1+j))}X.closePath();X.fill();add();X.strokeStyle='rgba(200,140,255,.35)';X.lineWidth=1;X.stroke();nrm()};
 // legs
 for(const s of[-1,1]){pale(s*14,-96,s*22,-50,26,20);pale(s*22,-50,s*18,-4,20,14);X.fillStyle='#e6f0ff';X.beginPath();X.ellipse(s*20,-2,12,5,0,0,TAU);X.fill()}
 // torso galaxy + plates
 X.beginPath();X.moveTo(-42,-188);X.quadraticCurveTo(-48,-140,-26,-100);X.lineTo(26,-100);X.quadraticCurveTo(48,-140,42,-188);X.quadraticCurveTo(0,-200,-42,-188);X.fillStyle=cosPat();X.fill();
 const pg=X.createLinearGradient(-40,0,40,0);pg.addColorStop(0,'#9ab0e0');pg.addColorStop(.5,'#f2f7ff');pg.addColorStop(1,'#9ab0e0');X.fillStyle=pg;
 for(const s of[-1,1]){X.beginPath();X.moveTo(s*4,-186);X.lineTo(s*40,-184);X.lineTo(s*36,-160);X.lineTo(s*14,-150);X.lineTo(s*6,-160);X.closePath();X.fill();for(let i=0;i<3;i++){X.beginPath();X.moveTo(s*4,-146+i*15);X.lineTo(s*(22-i*2),-144+i*15);X.lineTo(s*(18-i*2),-134+i*15);X.lineTo(s*4,-136+i*15);X.fill()}}
 add();X.strokeStyle=`rgba(${acc},.9)`;X.lineWidth=2;X.beginPath();X.moveTo(0,-182);X.lineTo(-8,-166);X.lineTo(4,-156);X.lineTo(-2,-140);X.stroke();G(0,-168,20,acc,.8);nrm();
 // shoulders + arms
 for(const s of[-1,1]){X.fillStyle=pg;X.beginPath();X.moveTo(s*34,-196);X.quadraticCurveTo(s*64,-200,s*66,-172);X.lineTo(s*44,-170);X.closePath();X.fill();
  const ex=s*70,ey=-140+sw*s,hx=s*84,hy=-100+sw*s;pale(s*50,-182,ex,ey,22,18);pale(ex,ey,hx,hy,18,14);
  X.strokeStyle='#cfdcff';X.lineWidth=2.5;X.beginPath();for(let i=0;i<4;i++){X.moveTo(hx,hy);X.quadraticCurveTo(hx+s*(2+i*2),hy+10,hx+s*(i*4-4),hy+22)}X.stroke();
  bhDraw(hx+s*4,hy-18,11,s*.25,t)}
 // hood + black hole head
 X.fillStyle=pg;X.beginPath();X.moveTo(-26,-196);X.quadraticCurveTo(-30,-226,0,-244);X.quadraticCurveTo(30,-226,26,-196);X.quadraticCurveTo(0,-206,-26,-196);X.fill();
 bhDraw(0,-226,20,-.28,t);X.restore()}
function mKnight(M,t){const acc=M.acc;const br=sin(t*1.6)*2;X.save();X.scale(1.25,1);
 // bat wings
 for(const s of[-1,1]){const sx=s*26,sy=-180;const bones=[];for(let i=0;i<5;i++){const a=-PI/2+s*(.2+i*.36)+sin(t*1.4+i)*.04*s,l=165-i*16;bones.push([sx+cos(a)*l,sy+sin(a)*l+i*10,a])}
  const wg=X.createRadialGradient(sx,sy,10,sx,sy,170);wg.addColorStop(0,'rgba(20,10,30,.95)');wg.addColorStop(.6,'rgba(120,60,190,.85)');wg.addColorStop(1,'rgba(60,20,100,.7)');X.fillStyle=wg;X.beginPath();X.moveTo(sx,sy);bones.forEach((b,i)=>{if(i){const p=bones[i-1];const mx=(p[0]+b[0])/2,my=(p[1]+b[1])/2;X.lineTo(mx-s*4+6,my+10);X.lineTo(mx-s*14,my+30);X.lineTo(mx+s*4,my+18);X.lineTo(b[0],b[1])}else X.lineTo(b[0],b[1])});X.lineTo(sx+s*20,sy+120);X.closePath();X.fill();
  X.strokeStyle='#0c0810';X.lineWidth=7;X.lineCap='round';X.beginPath();for(const b of bones){X.moveTo(sx,sy);X.quadraticCurveTo((sx+b[0])/2+s*10,(sy+b[1])/2-14,b[0],b[1])}X.stroke();X.lineCap='butt';spikes(bones.map(b=>[b[0],b[1],b[2]]),22,'#0c0810');
  add();for(let i=0;i<4;i++)G(sx+s*(40+i*20),sy+30+i*10,24,acc,.15);nrm()}
 // legs
 for(const s of[-1,1]){limb(s*14,-92,s*22,-48,24,20,'#08060c','#3a3442');limb(s*22,-48,s*18,-4,20,16,'#08060c','#3a3442');spikes([[s*24,-60,s>0?.3:PI-.3],[s*22,-30,s>0?.1:PI-.1],[s*14,-10,s>0?0:PI]],14,'#0c0a10')}
 flames([[-18,0],[18,0],[0,4]],t,acc,1.6);
 // torso armor
 X.beginPath();X.moveTo(-40,-184+br);X.lineTo(-30,-100);X.lineTo(-20,-90);X.lineTo(20,-90);X.lineTo(30,-100);X.lineTo(40,-184+br);X.quadraticCurveTo(0,-196+br,-40,-184+br);const g=X.createLinearGradient(-40,0,40,0);g.addColorStop(0,'#060408');g.addColorStop(.5,'#2a2632');g.addColorStop(1,'#060408');X.fillStyle=g;X.fill();
 X.fillStyle='#c8c8d2';X.beginPath();X.moveTo(-8,-180);X.lineTo(16,-178);X.lineTo(20,-160);X.lineTo(6,-150);X.lineTo(-6,-160);X.closePath();X.fill();X.fillStyle='#8a8a98';X.beginPath();X.moveTo(-26,-150);X.lineTo(-12,-146);X.lineTo(-16,-132);X.closePath();X.fill();
 add();X.fillStyle=`rgba(${acc},.6)`;for(const[x,y]of[[-20,-160],[22,-140],[-10,-120],[14,-110]]){X.beginPath();X.ellipse(x,y,5,3,.5,0,TAU);X.fill()}nrm();
 spikes([[-40,-184,-2.3],[-44,-176,-2.7],[40,-184,-.8],[44,-176,-.4],[-30,-120,PI],[30,-120,0],[0,-92,PI/2]],20,'#0a080e');
 // skirt tatters
 capeStr(0,-100,12,80,12,'rgba(10,8,14,.95)','rgba(60,30,90,0)',t,83,.5,.1);
 // arms: right holds greatsword pointing down-left, left claw
 limb(40,-176,56,-136,20,16,'#08060c','#3a3442');limb(56,-136,30,-110,16,13,'#08060c','#3a3442');
 limb(-40,-176,-58,-140,20,16,'#08060c','#3a3442');limb(-58,-140,-64,-104,16,13,'#08060c','#3a3442');flames([[-64,-100]],t,acc);
 X.save();X.translate(30,-110);X.rotate(2.55+sin(t)*.02);const L=230;add();const gl=X.createLinearGradient(0,0,L,0);gl.addColorStop(0,`rgba(${acc},.6)`);gl.addColorStop(1,`rgba(${acc},.1)`);X.strokeStyle=gl;X.lineWidth=22;X.beginPath();X.moveTo(0,0);X.lineTo(L,0);X.stroke();nrm();
 X.fillStyle='#0a080e';X.fillRect(-30,-4,30,8);X.beginPath();X.moveTo(0,-16);X.lineTo(6,-6);X.lineTo(6,6);X.lineTo(0,16);X.lineTo(-4,0);X.fill();X.fillStyle='#14101a';X.beginPath();X.moveTo(6,-7);X.lineTo(L-20,-3);X.lineTo(L,0);X.lineTo(L-20,3);X.lineTo(6,7);X.closePath();X.fill();add();X.strokeStyle=`rgba(${acc},.95)`;X.lineWidth=2;X.beginPath();X.moveTo(6,-6);X.lineTo(L-18,-2.5);X.lineTo(L,0);X.stroke();nrm();spikes([[20,-6,-1.6],[50,-5,-1.6],[80,-5,-1.6]],10,'#0a080e');X.restore();
 // horned helm
 X.fillStyle='#0a080e';X.beginPath();X.moveTo(-18,-186);X.quadraticCurveTo(-20,-216,0,-222);X.quadraticCurveTo(20,-216,18,-186);X.quadraticCurveTo(0,-180,-18,-186);X.fill();X.fillStyle='#d0d0da';X.beginPath();X.moveTo(-12,-206);X.lineTo(12,-206);X.lineTo(6,-196);X.lineTo(-6,-196);X.closePath();X.fill();add();G(-5,-200,5,acc,1);G(5,-200,5,acc,1);nrm();
 for(const s of[-1,1]){X.fillStyle='#0a080e';X.beginPath();X.moveTo(s*10,-214);X.bezierCurveTo(s*26,-240,s*8,-262,s*22,-290);X.bezierCurveTo(s*14,-258,s*34,-238,s*16,-206);X.closePath();X.fill()}
 flames([[-30,-190],[30,-190],[0,-226]],t,acc,1.2);X.restore()}
const MON2=[
 {n:'อสูรหลุมดำโกลาหล',sub:'มอนทั่วแผนที่ · ทวีปแก่นมิติ',d:'ร่างหนามม่วงลุกเป็นไฟ ศีรษะเป็นหลุมดำ หลุมดำเล็กโคจรรอบกาย กลืนแสงทุกสิ่งที่เข้าใกล้',draw:mBHLord,h:280,acc:'190,120,255',mx:0,my:-232,tags:['วิถีสวรรค์ 9 ชั้น','กฎและเต๋าเต็ม','ใช้วิชาระดับใหม่'],sk:[['หลุมดำกลืนกิน','bhpull'],['ฝนหลุมดำ','meteor']]},
 {n:'ผู้พเนจรห้วงดารา',sub:'มอนทั่วแผนที่ · ทวีปน้ำแข็งดารา',d:'กายเป็นห้วงดาราจักรใต้เกราะผิวขาว ศีรษะเป็นหลุมดำมีวงแหวน ฝ่ามือทั้งสองเปิดหลุมดำได้',draw:mCosmic,h:280,acc:'200,140,255',mx:0,my:-226,tags:['วิถีสวรรค์ 9 ชั้น','กฎและเต๋าเต็ม','ใช้วิชาระดับใหม่'],sk:[['ฝ่ามือหลุมดำคู่','beam'],['ดาวแตกสลาย','bhpull']]},
 {n:'อัศวินมารหนามม่วง',sub:'มอนทั่วแผนที่ · ทวีปป่าวิญญาณ',d:'อัศวินเกราะหนามดำ ปีกม่วงขาดวิ่น เขาคู่โค้งสูง กระบี่ยักษ์ขอบเพลิงม่วงฟันผ่าพื้นปฐพี',draw:mKnight,h:290,acc:'190,110,255',mx:0,my:-200,tags:['วิถีสวรรค์ 9 ชั้น','กฎและเต๋าเต็ม','สวมเกราะเกรดตื่นรู้ขึ้นไป'],sk:[['ฟันกระบี่มารม่วง','wave'],['คมหนามทะลุพื้น','thorns']]}];
SK.bhpull=function(B,M){const[tx,ty]=tgt();M.atkT=1;const r0=Math.min(W,H)*.06;fx(2.2,(p,t)=>{const g=Math.min(1,p/.3),f=p>.85?(1-p)/.15:1;bhDraw(tx,ty-r0*1.6,r0*g*f+1,-.15,t);add();for(let i=0;i<10;i++){const a=t*3+i*.63,d=(1-((t*1.5+i*.1)%1))*r0*5;G(tx+cos(a)*d,ty-r0*1.6+sin(a)*d*.5,5,M.acc,.8*f)}nrm()},[[.6,()=>boom(tx,ty-20,M.acc,.6)],[1.2,()=>boom(tx,ty-20,M.acc,.6)],[1.8,()=>boom(tx,ty-20,M.acc,1.3)]])};
/* ---------- map monsters v3: anatomical bodies, rim light, flame tongues ---------- */
function rimL(x1,y1,x2,y2,w1,w2,c,a,side){const dx=x2-x1,dy=y2-y1,l=hyp(dx,dy)||1,nx=-dy/l*side,ny=dx/l*side;add();X.strokeStyle=`rgba(${c},${a})`;X.lineWidth=2.2;X.beginPath();X.moveTo(x1+nx*w1*.46,y1+ny*w1*.46);X.lineTo(x2+nx*w2*.46,y2+ny*w2*.46);X.stroke();X.strokeStyle=`rgba(${c},${a*.3})`;X.lineWidth=7;X.stroke();nrm()}
function flameT(x,y,h,w,t,c,ph){const pts=[];for(let j=0;j<=10;j++){const u=j/10;pts.push([x+sin(u*5-t*9+ph)*w*.5*u+sin(t*3+ph)*u*u*w,y-u*h,w*(1-u)*(1-u*.3)+.3])}add();taper(pts,'rgba(255,240,255,.9)',`rgba(${c},0)`);const p2=pts.map(p=>[p[0],p[1],p[2]*1.9]);taper(p2,`rgba(${c},.45)`,`rgba(${c},0)`);nrm()}
function claw(x,y,a,L,col,n=4){for(let i=0;i<n;i++){const aa=a+(i-(n-1)/2)*.32,pts=[];for(let j=0;j<=6;j++){const u=j/6;pts.push([x+cos(aa+u*u*.7)*L*u,y+sin(aa+u*u*.7)*L*u,3.2*(1-u)+.3])}taper(pts,col)}}
const VB={};function veinSet(key,n,box){if(VB[key])return VB[key];sd=key.length*97+n;const a=[];for(let i=0;i<n;i++){const cx=box[0]+R()*(box[2]-box[0]),cy=box[1]+R()*(box[3]-box[1]),rx=4+R()*12,ry=6+R()*20,rot=(R()-.5)*1.2,pts=[];for(let k=0;k<9;k++){const an=k/9*TAU,rr=.55+R()*.6;pts.push([cos(an)*rx*rr,sin(an)*ry*rr])}a.push({cx,cy,rot,pts})}return VB[key]=a}
function veins(V,acc){for(const v of V){X.save();X.translate(v.cx,v.cy);X.rotate(v.rot);X.beginPath();v.pts.forEach((p,i)=>i?X.lineTo(p[0],p[1]):X.moveTo(p[0],p[1]));X.closePath();X.fillStyle=cosPat();X.fill();add();X.strokeStyle=`rgba(${acc},.65)`;X.lineWidth=1.3;X.stroke();nrm();X.restore()}}
function body3(P,t){const C=P.skin==='pale'?['#6d7fb8','#f2f6ff']:P.skin==='armor'?['#040305','#3e3848']:['#0b0514','#4c2c78'],acc=P.acc,br=sin(t*1.6)*1.5;
 const legs=[];for(const s of[-1,1]){const hip=[s*17,-100],kn=[s*25,-54],ft=[s*21,-6];legs.push([hip,kn,ft,s]);limb(hip[0],hip[1],kn[0],kn[1],32,19,C[0],C[1]);limb(kn[0],kn[1],ft[0],ft[1],21,11,C[0],C[1]);X.fillStyle=C[1];X.beginPath();X.ellipse(kn[0],kn[1]+2,10,12,0,0,TAU);X.fill();X.fillStyle=C[0];X.beginPath();X.moveTo(ft[0]-s*8,ft[1]-6);X.lineTo(ft[0]+s*16,ft[1]+4);X.lineTo(ft[0]-s*10,ft[1]+5);X.fill();rimL(hip[0],hip[1],kn[0],kn[1],32,19,acc,.55,-1);rimL(kn[0],kn[1],ft[0],ft[1],21,11,acc,.5,-1)}
 // torso
 X.beginPath();X.moveTo(-48,-186+br);X.bezierCurveTo(-56,-166,-50,-140,-30,-120);X.quadraticCurveTo(-22,-108,-28,-96);X.lineTo(28,-96);X.quadraticCurveTo(22,-108,30,-120);X.bezierCurveTo(50,-140,56,-166,48,-186+br);X.quadraticCurveTo(0,-198+br,-48,-186+br);const g=X.createLinearGradient(-50,0,50,0);g.addColorStop(0,C[0]);g.addColorStop(.42,C[1]);g.addColorStop(1,C[0]);X.fillStyle=g;X.fill();
 X.strokeStyle=P.skin==='pale'?'rgba(80,60,150,.5)':'rgba(0,0,0,.6)';X.lineWidth=1.6;X.beginPath();X.moveTo(-36,-174);X.quadraticCurveTo(-18,-150,0,-156);X.quadraticCurveTo(18,-150,36,-174);X.moveTo(0,-182);X.lineTo(0,-100);for(let i=0;i<3;i++){X.moveTo(-18,-140+i*13);X.quadraticCurveTo(-8,-136+i*13,0,-140+i*13);X.quadraticCurveTo(8,-136+i*13,18,-140+i*13)}X.stroke();
 add();X.strokeStyle=`rgba(${acc},.55)`;X.lineWidth=2.2;X.beginPath();X.moveTo(-48,-186);X.bezierCurveTo(-56,-166,-50,-140,-30,-120);X.stroke();nrm();
 // neck
 limb(0,-200,0,-184,18,24,C[0],C[1]);
 const hands=[];for(const s of[-1,1]){const A=P.arms[s>0?1:0];const sh=[s*46,-180+br],el=[s*A[0],A[1]+br],hd=[s*A[2],A[3]+br];limb(sh[0],sh[1],el[0],el[1],27,15,C[0],C[1]);limb(el[0],el[1],hd[0],hd[1],20,10,C[0],C[1]);X.fillStyle=C[1];X.beginPath();X.ellipse(sh[0]+s*2,sh[1]+4,16,13,s*.4,0,TAU);X.fill();rimL(sh[0],sh[1],el[0],el[1],27,15,acc,.6,s>0?1:-1);rimL(el[0],el[1],hd[0],hd[1],20,10,acc,.55,s>0?1:-1);hands.push({s,sh,el,hd,a:Math.atan2(hd[1]-el[1],hd[0]-el[0])})}
 if(P.skin==='pale'){veins(veinSet('torso',9,[-40,-178,40,-104]),acc);for(const h of hands){const k='arm'+h.s;veins(veinSet(k,3,[0,0,0,0]).map((v,i)=>({...v,cx:h.el[0]+(h.hd[0]-h.el[0])*(.3+i*.25),cy:h.el[1]+(h.hd[1]-h.el[1])*(.3+i*.25)})),acc)}for(const L of legs){veins(veinSet('leg'+L[3],3,[0,0,0,0]).map((v,i)=>({...v,cx:L[0][0]+(L[1][0]-L[0][0])*(.3+i*.3),cy:L[0][1]+(L[1][1]-L[0][1])*(.3+i*.3)})),acc)}}
 return{hands,legs}}
function mBHLord(M,t){const by=sin(t*1.4)*6,acc=M.acc;X.save();X.translate(0,by);
 add();G(0,-150,220,'120,60,220',.35);G(0,-160,100,'200,140,255',.25);nrm();
 const orb=[];for(let i=0;i<6;i++){const a=t*.35+i/6*TAU;orb.push([cos(a)*165,-150+sin(a)*64,9+(i%3)*4,sin(a)])}orb.filter(o=>o[3]<0).forEach(o=>bhDraw(o[0],o[1],o[2],-.2,t));
 capeStr(0,-176,30,260,38,'rgba(130,70,210,.95)','rgba(40,10,80,0)',t,41,.95,.3);capeStr(0,-170,14,210,30,'rgba(28,10,48,.95)','rgba(20,6,40,0)',t,43,.7,.2);
 const b=body3({skin:'dark',acc,arms:[[70,-176,86,-214],[64,-136,74,-96]]},t);
 for(const h of b.hands)if(h.s<0){claw(h.hd[0],h.hd[1],h.a-.2,20,'#2a1444');for(let i=0;i<3;i++)flameT(h.hd[0]+i*4-4,h.hd[1]-6,30+i*6,7,t,acc,i)}else claw(h.hd[0],h.hd[1],h.a,16,'#2a1444');
 spikes([[-46,-184,-2.2],[-52,-176,-2.6],[46,-184,-.9],[52,-176,-.5],[-62,-196,-2.0],[62,-150,-.4],[-24,-100,PI*.7],[24,-100,PI*.3],[-25,-60,PI],[25,-60,0]],20,'#1a0c2c');
 for(let i=0;i<16;i++){const a=-PI*1.05+i/15*PI*1.1,l=40+16*sin(i*2.1);X.fillStyle=i%2?'#2a1444':'#120820';X.beginPath();X.moveTo(cos(a-.14)*18,-206+sin(a-.14)*14);X.lineTo(cos(a)*(18+l),-206+sin(a)*(14+l*.9));X.lineTo(cos(a+.14)*18,-206+sin(a+.14)*14);X.fill()}
 for(let i=0;i<9;i++){const a=-PI+(i+.5)/9*PI;flameT(cos(a)*34,-214+sin(a)*24,40+12*sin(i*1.7),9,t,acc,i*1.3)}
 X.fillStyle='#0c0616';X.beginPath();X.ellipse(0,-204,20,22,0,0,TAU);X.fill();add();X.strokeStyle=`rgba(${acc},.7)`;X.lineWidth=2;X.beginPath();for(let i=0;i<3;i++)X.arc(0,-204,5+i*5,t*2+i,t*2+i+4);X.stroke();nrm();
 bhDraw(0,-258,24,-.12,t);
 add();for(let k=0;k<2;k++){X.strokeStyle=k?'rgba(120,170,255,.6)':'rgba(200,140,255,.6)';X.lineWidth=5-k*2;X.beginPath();for(let j=0;j<=70;j++){const a=j/70*TAU*1.25+t*(1+k*.4)+k;const x=cos(a)*(120+sin(a*3+t)*14),y=-140+sin(a)*40+sin(a*5+t*2)*6;j?X.lineTo(x,y):X.moveTo(x,y)}X.stroke()}nrm();
 orb.filter(o=>o[3]>=0).forEach(o=>bhDraw(o[0],o[1],o[2],-.2,t));X.restore()}
function mCosmic(M,t){const sw=sin(t*1.2)*3,acc=M.acc;
 add();X.save();X.translate(40,-210);X.rotate(t*.04);al(.6);X.drawImage(galSpr(),-190,-190,380,380);al(1);X.restore();G(20,-180,200,'150,100,255',.3);nrm();
 capeStr(16,-200,16,250,36,'rgba(228,240,255,.95)','rgba(150,180,255,0)',t,61,.0,1.9);
 const b=body3({skin:'pale',acc,arms:[[74,-138+sw,86,-96+sw],[74,-138-sw,86,-96-sw]]},t);
 for(const h of b.hands){claw(h.hd[0],h.hd[1],h.a+.15*h.s,22,'#dfe9ff',5);bhDraw(h.hd[0]+h.s*2,h.hd[1]-22,12,h.s*.3,t)}
 add();X.strokeStyle=`rgba(${acc},.95)`;X.lineWidth=2.4;X.beginPath();X.moveTo(0,-184);X.lineTo(-9,-168);X.lineTo(5,-158);X.lineTo(-3,-142);X.stroke();G(0,-168,24,acc,.9);nrm();
 const pg=X.createLinearGradient(-40,0,40,0);pg.addColorStop(0,'#8a9ed4');pg.addColorStop(.5,'#f4f8ff');pg.addColorStop(1,'#8a9ed4');X.fillStyle=pg;
 X.beginPath();X.moveTo(-50,-186);X.quadraticCurveTo(-46,-214,-20,-224);X.quadraticCurveTo(0,-250,20,-224);X.quadraticCurveTo(46,-214,50,-186);X.quadraticCurveTo(26,-198,0,-190);X.quadraticCurveTo(-26,-198,-50,-186);X.fill();X.fillStyle='#04020c';X.beginPath();X.ellipse(0,-212,14,18,0,0,TAU);X.fill();
 bhDraw(0,-226,22,-.3,t)}
function mKnight(M,t){const acc=M.acc;X.save();X.scale(1.08,1);
 for(const s of[-1,1]){const sx=s*28,sy=-186;const bones=[];for(let i=0;i<5;i++){const a=-PI/2+s*(.16+i*.36)+sin(t*1.4+i)*.04*s,l=175-i*16;bones.push([sx+cos(a)*l,sy+sin(a)*l+i*10,a])}
  const wg=X.createRadialGradient(sx,sy,10,sx,sy,180);wg.addColorStop(0,'rgba(14,8,22,.97)');wg.addColorStop(.55,'rgba(110,52,180,.88)');wg.addColorStop(1,'rgba(70,24,120,.75)');X.fillStyle=wg;X.beginPath();X.moveTo(sx,sy);bones.forEach((bn,i)=>{if(i){const p=bones[i-1];const mx=(p[0]+bn[0])/2,my=(p[1]+bn[1])/2;X.lineTo(mx+s*2,my+12);X.lineTo(mx-s*12,my+34);X.lineTo(mx+s*6,my+22);X.lineTo(bn[0],bn[1])}else X.lineTo(bn[0],bn[1])});X.lineTo(sx+s*60,sy+150);X.lineTo(sx+s*30,sy+120);X.lineTo(sx+s*18,sy+150);X.closePath();X.fill();
  for(const bn of bones){const pts=[];for(let j=0;j<=10;j++){const u=j/10;pts.push([sx+(bn[0]-sx)*u+s*sin(u*PI)*12,sy+(bn[1]-sy)*u-sin(u*PI)*16,6*(1-u)+1.2])}taper(pts,'#0a0710');spikes([[pts[4][0],pts[4][1],bn[2]-s*.9],[pts[7][0],pts[7][1],bn[2]-s*.9]],12,'#0a0710')}
  add();X.strokeStyle=`rgba(${acc},.45)`;X.lineWidth=1.5;X.beginPath();bones.forEach(bn=>{X.moveTo(sx,sy);X.quadraticCurveTo((sx+bn[0])/2+s*12,(sy+bn[1])/2-16,bn[0],bn[1])});X.stroke();nrm()}
 const b=body3({skin:'armor',acc,arms:[[64,-140,40,-112],[66,-142,74,-104]]},t);
 for(let i=0;i<5;i++)flameT(-20+i*10,-2,26+10*sin(i*2),8,t,acc,i);
 for(const s of[-1,1]){X.save();X.translate(s*48,-186);X.scale(s,1);X.fillStyle='#0a080e';X.beginPath();X.moveTo(-14,8);X.quadraticCurveTo(-4,-22,24,-14);X.lineTo(38,-34);X.lineTo(32,-8);X.lineTo(46,-12);X.lineTo(30,10);X.quadraticCurveTo(8,22,-14,8);X.fill();X.fillStyle='#bfbfca';X.beginPath();X.moveTo(0,-6);X.lineTo(18,-10);X.lineTo(14,2);X.closePath();X.fill();add();X.strokeStyle=`rgba(${acc},.6)`;X.lineWidth=1.5;X.beginPath();X.moveTo(-14,8);X.quadraticCurveTo(-4,-22,24,-14);X.stroke();nrm();X.restore()}
 X.fillStyle='#c8c8d4';X.beginPath();X.moveTo(-10,-184);X.lineTo(18,-182);X.lineTo(22,-162);X.lineTo(6,-150);X.lineTo(-8,-162);X.closePath();X.fill();X.fillStyle='#7a7a88';X.beginPath();X.moveTo(-30,-152);X.lineTo(-14,-148);X.lineTo(-18,-132);X.closePath();X.fill();
 add();X.fillStyle=`rgba(${acc},.55)`;for(const[x,y]of[[-22,-166],[24,-140],[-12,-124],[16,-112]]){X.beginPath();X.ellipse(x,y,6,3.5,.5,0,TAU);X.fill()}nrm();
 spikes([[-30,-120,PI],[30,-120,0],[0,-96,PI/2],[-28,-60,PI],[28,-60,0],[-24,-30,PI*.9],[24,-30,.1],[-70,-130,PI*.8],[76,-130,.2]],18,'#08060c');
 capeStr(0,-104,14,90,14,'rgba(8,6,12,.95)','rgba(70,30,110,0)',t,83,.5,.1);
 for(const h of b.hands)if(h.s<0){claw(h.hd[0],h.hd[1],h.a,16,'#0a080e');for(let i=0;i<3;i++)flameT(h.hd[0]-4+i*4,h.hd[1]-4,26,6,t,acc,i)}
 const hh=b.hands.find(h=>h.s>0);X.save();X.translate(hh.hd[0],hh.hd[1]);X.rotate(2.5+sin(t)*.02);const L=250;add();const gl=X.createLinearGradient(0,0,L,0);gl.addColorStop(0,`rgba(${acc},.6)`);gl.addColorStop(1,`rgba(${acc},.1)`);X.strokeStyle=gl;X.lineWidth=24;X.beginPath();X.moveTo(0,0);X.lineTo(L,0);X.stroke();nrm();
 X.fillStyle='#0a080e';X.fillRect(-32,-4,32,8);X.beginPath();X.moveTo(0,-18);X.lineTo(7,-6);X.lineTo(7,6);X.lineTo(0,18);X.lineTo(-5,0);X.fill();X.fillStyle='#16121c';X.beginPath();X.moveTo(7,-8);X.lineTo(L-22,-3.5);X.lineTo(L,0);X.lineTo(L-22,3.5);X.lineTo(7,8);X.closePath();X.fill();add();X.strokeStyle=`rgba(${acc},.95)`;X.lineWidth=2.4;X.beginPath();X.moveTo(7,-7);X.lineTo(L-20,-3);X.lineTo(L,0);X.stroke();G(L*.6,-2,20,acc,.4);nrm();spikes([[24,-7,-1.6],[54,-6,-1.6],[84,-5,-1.6],[114,-5,-1.6]],11,'#0a080e');X.restore();
 X.fillStyle='#0a080e';X.beginPath();X.moveTo(-19,-188);X.quadraticCurveTo(-22,-220,0,-228);X.quadraticCurveTo(22,-220,19,-188);X.quadraticCurveTo(0,-182,-19,-188);X.fill();X.fillStyle='#d4d4de';X.beginPath();X.moveTo(-13,-212);X.lineTo(13,-212);X.lineTo(7,-200);X.lineTo(-7,-200);X.closePath();X.fill();add();G(-6,-205,6,acc,1);G(6,-205,6,acc,1);nrm();
 for(const s of[-1,1]){X.fillStyle='#0a080e';X.beginPath();X.moveTo(s*10,-220);X.bezierCurveTo(s*30,-248,s*6,-272,s*24,-304);X.bezierCurveTo(s*14,-268,s*38,-244,s*18,-210);X.closePath();X.fill();add();X.strokeStyle=`rgba(${acc},.5)`;X.lineWidth=1.2;X.stroke();nrm()}
 for(let i=0;i<4;i++)flameT(-24+i*16,-226,30,7,t,acc,i*2);X.restore()}
MON.length=0;MON.push(...MON2);
function crack(x,y,c){const a=rnd(-PI,0)*0+rnd(0,TAU),pts=[[x,y]];let px=x,py=y;for(let i=0;i<7;i++){px+=cos(a)*rnd(14,30)+rnd(-8,8);py+=sin(a)*rnd(4,9)+rnd(-3,3);pts.push([px,py])}fx(2.4,(p)=>{add();X.strokeStyle=`rgba(${c},${1-p})`;X.lineWidth=3;X.beginPath();pts.forEach((q,i)=>i?X.lineTo(q[0],q[1]):X.moveTo(q[0],q[1]));X.stroke();nrm()})}
/* ---------- state ---------- */
let mode='boss',cur=0,emT=0,auto=1,autoT=2.2,shatterDone=0,FRG=[];
function curE(){return mode==='boss'?BOSS[cur]:MON[cur]}
function monMouth(){const M=MON[cur],z=Lo.ms;if(M.god)return[Lo.bx-40*z,GY-150*z];return[Lo.bx+M.mx*z,GY+M.my*z]}
function cast(i){const E=curE();const k=E.sk[i][1];if(mode==='boss'){E.atkPose=1;SK[k](E)}else SK[k](Object.assign({},GEN,{acc:E.acc}),E);toastSk(E.sk[i][0])}
let skName='',skT=0;function toastSk(s){skName=s;skT=2.2}
function select(m,i){mode=m;cur=i;emT=0;shatterDone=0;FRG=[];FX.length=0;P.length=0;TXT.length=0;dark=0;autoT=2.4;ui()}
/* ---------- player dummy ---------- */
function drawPlayer(t){const x=Lo.px,y=GY,z=Math.max(.7,Lo.s*1.1),h=hitT>0;X.save();X.translate(x+(h?rnd(-3,3):0),y);X.scale(z,z);add();G(0,-30,40,'120,180,255',.25);nrm();X.fillStyle='rgba(0,0,0,.35)';X.beginPath();X.ellipse(0,0,16,4,0,0,TAU);X.fill();
 X.fillStyle=h?'#fff':'#e8eef8';X.beginPath();X.moveTo(-11,0);X.lineTo(11,0);X.lineTo(6,-34);X.lineTo(-6,-34);X.closePath();X.fill();X.fillStyle=h?'#fff':'#3a5aa0';X.fillRect(-7,-24,14,3);X.fillStyle=h?'#fff':'#f0d0b0';disc(0,-41,7);X.fillStyle='#1a1018';X.beginPath();X.arc(0,-43,7.4,PI,0);X.fill();disc(0,-51,3.4);
 X.strokeStyle='#c8d8ff';X.lineWidth=2;X.beginPath();X.moveTo(-8,-46);X.lineTo(10,-12);X.stroke();X.restore()}
/* ---------- main ---------- */
let last=performance.now();
function frame(){requestAnimationFrame(frame);const nowT=performance.now(),dt=Math.min(.05,(nowT-last)/1000);last=nowT;const t=nowT/1000;
 if(!BG)buildBg();const E=curE();const acc=E.acc;emT+=dt;
 X.setTransform(DPR,0,0,DPR,0,0);X.globalAlpha=1;nrm();
 const sx=shk?rnd(-shk,shk):0,sy=shk?rnd(-shk,shk)*.6:0;shk=Math.max(0,shk-dt*40);X.translate(sx,sy);
 drawWorld(t,acc);
 // dark overlay for domain skills (behind figures)
 if(dark>0){X.fillStyle=`rgba(4,0,12,${dark})`;X.fillRect(-30,-30,W+60,H+60)}dark=Math.max(0,dark-dt*2);
 for(const f of FX)if(f.back)f.draw(f.t/f.d,f.t);
 // side pillars + array
 const s=mode==='boss'?Lo.s:Lo.ms*1.25;const pw=Math.max(14,Math.min(W,H)*.045);pillar(Lo.bx-Math.min(W*.42,250*Lo.s*1.2),GY,pw,GY*.62,acc,t,1);pillar(Lo.bx+Math.min(W*.42,250*Lo.s*1.2),GY,pw,GY*.62,acc,t,1);
 add();runeRing(Lo.bx,GY+4,Math.min(W*.4,(mode==='boss'?170:120)*s),36,Math.min(W,H)*.025,t*.25,acc,.65,.22);runeRing(Lo.bx,GY+4,Math.min(W*.28,(mode==='boss'?110:80)*s),24,Math.min(W,H)*.02,-t*.4,'255,240,210',.4,.22);G(Lo.bx,GY,Math.min(W,H)*.25,acc,.25);nrm();
 // figure with emerge
 const em=emT,showA=ease((em-.9)/.7);
 if(em<1.6){const pw2=Math.min(W*.22,140*s),ph=GY*.72,lit=Math.min(1,em/.9);if(em<1.05){X.save();X.translate(em>.75?rnd(-4,4):0,0);pillar(Lo.bx,GY,pw2,ph,acc,t,lit);add();X.strokeStyle=`rgba(255,255,240,${lit})`;X.lineWidth=2.5;sd=17;X.beginPath();for(let i=0;i<10*lit;i++){let x=Lo.bx+(R()-.5)*pw2*.8,y=GY-R()*ph;X.moveTo(x,y);for(let j=0;j<4;j++){x+=(R()-.5)*pw2*.4;y+=(R()-.5)*50;X.lineTo(x,y)}}X.stroke();G(Lo.bx,GY-ph*.5,pw2*2*lit,acc,.4*lit);nrm();X.restore()}
  else if(!shatterDone){shatterDone=1;shk+=16;flash=.7;flashC=acc;for(let i=0;i<46;i++)FRG.push({x:Lo.bx+rnd(-pw2/2,pw2/2),y:GY-rnd(0,ph),vx:rnd(-520,520),vy:rnd(-520,80),r:rnd(.0,6),va:rnd(-8,8),s:rnd(6,20)*Math.max(.6,s)});for(let i=0;i<60;i++)part(Lo.bx+rnd(-pw2/2,pw2/2),GY-rnd(0,ph),rnd(-300,300),rnd(-300,100),rnd(.6,1.4),rnd(4,10),acc,0)}
  if(em>.85&&em<1.6){const q=(em-.85)/.75,w=Math.min(W*.3,200*s)*(1-q);add();const g=X.createLinearGradient(Lo.bx-w,0,Lo.bx+w,0);g.addColorStop(0,`rgba(${acc},0)`);g.addColorStop(.5,`rgba(255,255,245,${(1-q)})`);g.addColorStop(1,`rgba(${acc},0)`);X.fillStyle=g;X.fillRect(Lo.bx-w,0,w*2,GY);nrm()}}
 for(let i=FRG.length-1;i>=0;i--){const f=FRG[i];f.vy+=900*dt;f.x+=f.vx*dt;f.y+=f.vy*dt;f.r+=f.va*dt;if(f.y>GY+40){FRG.splice(i,1);continue}X.save();X.translate(f.x,f.y);X.rotate(f.r);X.fillStyle='#5c4a68';X.fillRect(-f.s/2,-f.s/3,f.s,f.s*.66);X.strokeStyle=`rgba(${acc},.8)`;X.lineWidth=1;X.strokeRect(-f.s/2,-f.s/3,f.s,f.s*.66);X.restore()}
 if(showA>0){if(E.atkPose)E.atkPose=Math.max(0,E.atkPose-dt*1.2);if(E.atkT)E.atkT=Math.max(0,E.atkT-dt*1.5);E.atk=ease(E.atkT||0);
  GA=showA;X.save();if(mode==='boss'){const bob=sin(t*.8)*8*Lo.ss,z=Lo.ss*(.9+.1*showA);X.translate(Lo.bx,Lo.swy+bob+(1-showA)*40);X.scale(z,z);drawBoss(E,t)}
  else if(E.god){const z=Lo.ms*.62;X.translate(Lo.bx,GY-125*z);X.scale(z,z);GEN.atkPose=E.atk;godDraw(GEN,t)}
  else{X.translate(Lo.bx,GY);X.scale(Lo.ms,Lo.ms);E.draw(E,t)}X.restore();GA=1;X.globalAlpha=1}
 drawPlayer(t);hitT=Math.max(0,hitT-dt);
 for(const f of FX)if(!f.back)f.draw(f.t/f.d,f.t);
 for(let i=FX.length-1;i>=0;i--){const f=FX[i];f.t+=dt;for(const e of f.ev)if(!e.done&&f.t>=e[0]){e.done=1;e[1]()}if(f.t>=f.d)FX.splice(i,1)}
 add();for(let i=P.length-1;i>=0;i--){const p=P[i];p.l-=dt;if(p.l<=0){P.splice(i,1);continue}p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=.98;G(p.x,p.y,p.r*(p.l/p.m)*1.8,p.c,p.l/p.m)}nrm();
 drawMotes(t,dt,acc);
 X.font=`bold ${Math.round(16+Lo.s*8)}px system-ui,sans-serif`;X.textAlign='center';for(let i=TXT.length-1;i>=0;i--){const q=TXT[i];q.t+=dt;if(q.t>1.4){TXT.splice(i,1);continue}const a=q.t>1?1-(q.t-1)/.4:1;X.globalAlpha=a;X.lineWidth=4;X.strokeStyle='rgba(30,0,0,.85)';X.strokeText(q.s,q.x,q.y-q.t*50);X.fillStyle=`rgb(${q.c})`;X.fillText(q.s,q.x,q.y-q.t*50);X.globalAlpha=1}
 X.setTransform(DPR,0,0,DPR,0,0);
 if(flash>0){add();X.fillStyle=`rgba(${flashC},${flash*.5})`;X.fillRect(0,0,W,H);nrm();flash=Math.max(0,flash-dt*1.6)}
 const vg=X.createRadialGradient(W/2,H*.45,Math.min(W,H)*.35,W/2,H*.5,Math.max(W,H)*.8);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.55)');X.fillStyle=vg;X.fillRect(0,0,W,H);
 if(skT>0){skT-=dt;const a=Math.min(1,skT*2,(2.2-skT)*4);X.globalAlpha=a;X.font=`bold ${Math.round(Math.min(34,W*.06))}px system-ui,sans-serif`;X.textAlign='center';X.lineWidth=5;X.strokeStyle='rgba(20,5,0,.8)';const ty=Math.min(H*.3,GY*.36);X.strokeText(skName,W/2,ty);const g=X.createLinearGradient(0,ty-26,0,ty+6);g.addColorStop(0,'#fff6d8');g.addColorStop(1,'#f0b040');X.fillStyle=g;X.fillText(skName,W/2,ty);X.globalAlpha=1}
 if(auto&&emT>1.8){autoT-=dt;if(autoT<=0&&FX.length===0){autoT=mode==='boss'?2.6:1.8;cast(Math.random()*E.sk.length|0)}}}

// ---- game bridge: run preview skills inside the game, anchored to the camera at cast time
let CA=null;const ON={};const CAST=new Set();
{const f0=fx;fx=function(d,dr,ev,b){const f=f0(d,dr,ev,b);f.a=CA;return f}}
{const p0=part;part=function(){p0.apply(null,arguments);P[P.length-1].a=CA}}
{const b0=boom;boom=function(x,y,c,sz=1){b0(x,y,c,sz);TXT.length=0;if(ON.boom&&CA)try{ON.boom(x,y,sz,CA)}catch(e){}}}
function gEnv(e){W=e.W;H=e.H;GY=e.gy;Object.assign(Lo,e.Lo);if(e.cur!=null)cur=e.cur}
function gCast(B,isMon,key,env,anchor){gEnv(env);CA=anchor;if(!SK[key])return;if(isMon){B.atkT=1;CAST.add(B);SK[key](Object.assign({},GEN,{acc:B.acc}),B)}else{B.atkPose=1;CAST.add(B);SK[key](B)}}
function gTick(ctx,dt,cam,base,env){X=ctx;GA=1;gEnv(env);const tr=a=>{ctx.setTransform(base);if(!a)return;const r=cam.z/a.z;ctx.translate(W/2+(a.x-cam.x)*cam.z,H/2+(a.y-cam.y)*cam.z);ctx.scale(r,r);ctx.translate(-W/2,-H/2)};
 for(const B of CAST){if(B.atkPose)B.atkPose=Math.max(0,B.atkPose-dt*1.2);if(B.atkT)B.atkT=Math.max(0,B.atkT-dt*1.5);B.atk=ease(B.atkT||0);if(!B.atkPose&&!B.atkT)CAST.delete(B)}
 ctx.setTransform(base);if(dark>0){ctx.globalAlpha=1;nrm();ctx.fillStyle=`rgba(4,0,12,${Math.min(.7,dark)})`;ctx.fillRect(0,0,W,H)}dark=Math.max(0,dark-dt*2);
 for(const pass of[1,0])for(const f of FX)if(!!f.back===!!pass){tr(f.a);try{f.draw(f.t/f.d,f.t)}catch(e){}ctx.globalAlpha=1;nrm()}
 for(let i=FX.length-1;i>=0;i--){const f=FX[i];f.t+=dt;for(const e of f.ev)if(!e.done&&f.t>=e[0]){e.done=1;CA=f.a;try{e[1]()}catch(er){}}if(f.t>=f.d)FX.splice(i,1)}
 add();for(let i=P.length-1;i>=0;i--){const p=P[i];p.l-=dt;if(p.l<=0){P.splice(i,1);continue}p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=.98;tr(p.a);G(p.x,p.y,p.r*(p.l/p.m)*1.8,p.c,p.l/p.m)}nrm();
 for(let i=FRG.length-1;i>=0;i--)FRG.splice(i,1);TXT.length=0;
 ctx.setTransform(base);if(flash>0){add();ctx.globalAlpha=1;ctx.fillStyle=`rgba(${flashC},${Math.min(.3,flash*.45)})`;ctx.fillRect(0,0,W,H);nrm()}flash=Math.max(0,flash-dt*1.6);
 ctx.globalAlpha=1;nrm();if(P.length>900)P.splice(0,P.length-900);const s=shk;shk=Math.max(0,shk-dt*40);return s}
function gClear(){FX.length=0;P.length=0;TXT.length=0;dark=0;flash=0;shk=0;CAST.clear()}

return {gCast,gTick,gClear,ON,get nFX(){return FX.length},GL,SPR,set(c){X=c},setGA(v){GA=v},specDraw,drawBoss,mBHLord,mCosmic,mKnight,BOSS,MON2,bhDraw,pillar,runeRing,G,galSpr}})();
