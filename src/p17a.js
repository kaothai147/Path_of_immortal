// ── คัมภีร์ต่อสู้ผู้สรรสร้าง (ชำรุด): restores from ธรรมดา (1) to สรรสร้าง (10), unlocking seven skills. Drawn in a 960×540 stage, target at (730,385).
const CRX=(()=>{let c=null;const VW=960,VH=540,P={x:250,y:370},TX=730,TY=385,EN=[[640,330],[720,385],[800,335],[690,440],[830,430]];
const SK=[
 {n:'อักษรปฐมกาล',g:1,c:'#c9d1cb',T:2.6,d:'ปลายนิ้วเขียนอักษร「始」กลางอากาศ อักษรพุ่งเข้าหาศัตรูแล้วกางเป็นตราผนึกระเบิดรอบตัว'},
 {n:'ปัญจธาตุก่อกำเนิด',g:3,c:'#c39bff',T:3.4,d:'สร้างลูกแก้วห้าธาตุ 金木水火土 หมุนรอบกายเป็นดาวห้าแฉก พุ่งโค้งเข้าศัตรูคนละลูก ระเบิดตามธาตุ ทั้งใบมีด เถาวัลย์ คลื่นน้ำ เปลวไฟ หนามหิน แล้วดาวห้าแฉกเชื่อมศัตรูทั้งห้าระเบิดพร้อมกัน'},
 {n:'กระบี่ก่อกำเนิด',g:4,c:'#ffc04d',T:3.6,d:'ร่างกระบี่หกเล่มจากเส้นแสงเหนือศัตรูเป็นรูปดาวหกแฉก กระบี่ปักลงทีละเล่ม แล้วตราดาวหกแฉกระเบิดเป็นเสาแสง'},
 {n:'ขุนเขาแรกสร้าง',g:5,c:'#ff7a6b',T:3.8,d:'อักษรรูนแผ่ใต้พื้น เทือกเขาสามยอดผุดจากพื้นพร้อมฝุ่นตลบ ยอดปกคลุมหิมะ สายแร่ทองเรืองแสงไต่ขึ้นสู่ยอด มงกุฎแสงบนยอดเขาสาดลำแสงขึ้นฟ้า แล้วทั้งเทือกเขาแตกเป็นหินยักษ์ขอบทองร่วงกระหน่ำ'},
 {n:'ดาราจุติ',g:6,c:'#ff5fd0',T:4.2,d:'ฟ้ามืดลง ดวงดาวถูกสร้างขึ้นทีละดวงเชื่อมเป็นกลุ่มดาว แล้วร่วงเป็นอุกกาบาต ปิดท้ายด้วยกลุ่มดาวรวมเป็นดาวยักษ์ดวงเดียว'},
 {n:'วงล้อแห่งการสร้าง',g:8,c:'#fff7a8',T:4.8,d:'วงล้ออักษร 天地玄黃宇宙洪荒 กางใต้สนามและบนฟ้า เสาแสงแปดต้นพุ่งตามซี่ล้อ แล้วแกนกลางปะทุเป็นลำแสงเชื่อมฟ้าดิน'},
 {n:'ผู้สรรสร้าง · กำเนิดจักรวาล',g:10,c:'#ffffff',T:9.4,d:'ทุกสิ่งดับเป็นความว่างเปล่า เหลือแสงเพียงจุดเดียว แล้วบิกแบงระเบิด ดาราจักรก่อตัวหมุนรอบสนาม ดาวเคราะห์ถือกำเนิดกลางศัตรู ก่อนถูกบีบเป็นจุดแสงและระเบิดสร้างโลกใหม่'}];
const H=(i,k=0)=>{const h=Math.sin(i*12.9898+k*78.233)*43758.5453;return h-Math.floor(h)};
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),eo=q=>1-Math.pow(1-cl(q),3),ez=q=>{q=cl(q);return q*q*(3-2*q)},lerp=(a,b,q)=>a+(b-a)*q,seg=(t,a,b)=>cl((t-a)/(b-a));
const GOLD='rgba(255,205,100,A)',WH='rgba(255,248,225,A)',AZ='rgba(120,170,255,A)',VI='rgba(170,120,255,A)';
function glow(x,y,r,col,a){if(r<=0||a<=0)return;const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col.replace('A',Math.min(1,a)));g.addColorStop(1,col.replace('A',0));c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)}
function add(f){c.save();c.globalCompositeOperation='lighter';f();c.restore()}
function ring(x,y,r,col,a,lw,sq=.38){if(a<=0||r<=0)return;c.save();c.globalCompositeOperation='lighter';c.strokeStyle=col.replace('A',Math.min(1,a));c.lineWidth=lw;c.beginPath();c.ellipse(x,y,r,r*sq,0,0,6.283);c.stroke();c.restore()}
function bolt(x1,y1,x2,y2,seed,jit,col,lw){const n=12;c.beginPath();c.moveTo(x1,y1);for(let i=1;i<n;i++){const q=i/n;c.lineTo(lerp(x1,x2,q)+(H(i,seed)-.5)*jit,lerp(y1,y2,q)+(H(i,seed+1)-.5)*jit)}c.lineTo(x2,y2);c.strokeStyle=col;c.lineWidth=lw;c.stroke()}
function glyph(ch,x,y,s,a,col,blur){if(a<=0)return;c.save();c.font=`900 ${s}px "Noto Serif TC","Noto Serif SC",serif`;c.textAlign='center';c.textBaseline='middle';c.globalCompositeOperation='lighter';c.shadowColor=col||'#ffcc66';c.shadowBlur=blur||18;c.fillStyle=`rgba(255,236,180,${Math.min(1,a)})`;c.fillText(ch,x,y);c.restore()}
function pillar(x,y,w,h,a){if(a<=0)return;add(()=>{const g=c.createLinearGradient(0,y-h,0,y);g.addColorStop(0,'rgba(255,220,140,0)');g.addColorStop(.6,`rgba(255,215,130,${.55*a})`);g.addColorStop(1,`rgba(255,250,230,${.95*a})`);c.fillStyle=g;c.fillRect(x-w/2,y-h,w,h);c.fillStyle=`rgba(255,255,245,${.8*a})`;c.fillRect(x-w*.12,y-h,w*.24,h);glow(x,y,w*1.6,GOLD,a)})}
function shards(x,y,n,q,seed,col){for(let i=0;i<n;i++){const an=H(i,seed)*6.283,sp=60+H(i,seed+1)*260,px=x+Math.cos(an)*sp*q,py=y+Math.sin(an)*sp*q*.6-120*q+300*q*q*(.4+H(i,seed+2));c.save();c.translate(px,py);c.rotate(q*8*(H(i,seed+3)-.5));const s=5+H(i,seed+4)*9;c.fillStyle=col.replace('A',1-q);c.beginPath();c.moveTo(-s,-s*.4);c.lineTo(s*.2,-s);c.lineTo(s,s*.5);c.lineTo(-s*.3,s*.8);c.closePath();c.fill();c.restore()}}
// sword made of light; prog draws the outline, fill solidifies it
function sword(x,y,ang,L,prog,fill,a=1){c.save();c.translate(x,y);c.rotate(ang);const w=L*.075,pts=[[0,0],[w,-L*.12],[w,-L*.78],[w*3,-L*.8],[w*3,-L*.84],[w*.9,-L*.84],[w*.9,-L],[-w*.9,-L],[-w*.9,-L*.84],[-w*3,-L*.84],[-w*3,-L*.8],[-w,-L*.78],[-w,-L*.12]];
 c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();
 if(fill>0){const g=c.createLinearGradient(-w,0,w,0);g.addColorStop(0,`rgba(255,200,90,${fill*a})`);g.addColorStop(.5,`rgba(255,255,240,${fill*a})`);g.addColorStop(1,`rgba(220,150,50,${fill*a})`);c.fillStyle=g;c.fill()}
 c.setLineDash([L*3*prog,L*3]);c.globalCompositeOperation='lighter';c.strokeStyle=`rgba(255,230,160,${a})`;c.lineWidth=2;c.shadowColor='#ffc860';c.shadowBlur=14;c.stroke();c.restore()}
function hexa(x,y,r,a,rot){if(a<=0)return;c.save();c.translate(x,y);c.scale(1,.4);c.rotate(rot);c.globalCompositeOperation='lighter';c.strokeStyle=`rgba(255,215,120,${a})`;c.lineWidth=3;c.shadowColor='#ffc040';c.shadowBlur=16;
 for(const o of[0,Math.PI]){c.beginPath();for(let i=0;i<=3;i++){const an=o+i*2.094-1.571;c.lineTo(Math.cos(an)*r,Math.sin(an)*r)}c.stroke()}c.beginPath();c.arc(0,0,r,0,6.283);c.stroke();c.beginPath();c.arc(0,0,r*1.12,0,6.283);c.setLineDash([10,8]);c.stroke();c.restore()}
const EL5=[['金','#fff3b0','255,228,130'],['木','#a8f08a','130,230,110'],['水','#9fd8ff','110,190,255'],['火','#ffa070','255,120,60'],['土','#e8c080','220,165,90']];
function pentOrder(){const cx=EN.reduce((s,p)=>s+p[0],0)/5,cy=EN.reduce((s,p)=>s+p[1],0)/5,o=[0,1,2,3,4].sort((a,b)=>Math.atan2(EN[a][1]-cy,EN[a][0]-cx)-Math.atan2(EN[b][1]-cy,EN[b][0]-cx));return[0,2,4,1,3].map(k=>o[k])}
function orb(x,y,r,E,t,a){add(()=>{glow(x,y,r*3,`rgba(${E[2]},A)`,.6*a);const g=c.createRadialGradient(x-r*.3,y-r*.3,0,x,y,r);g.addColorStop(0,'#ffffff');g.addColorStop(.45,E[1]);g.addColorStop(1,`rgba(${E[2]},.2)`);c.fillStyle=g;c.globalAlpha=a;c.beginPath();c.arc(x,y,r,0,6.283);c.fill();c.globalAlpha=1;
 c.strokeStyle=`rgba(${E[2]},${.8*a})`;c.lineWidth=1.2;c.beginPath();c.ellipse(x,y,r*1.6,r*.5,t*2,0,6.283);c.stroke()});glyph(E[0],x,y+1,r*1.15,a,E[1],8)}
function elemHit(i,x,y,q,t){const a=1-q,E=EL5[i];add(()=>glow(x,y-10,70*(1-q*.5),`rgba(${E[2]},A)`,a));
 if(i===0){add(()=>{c.strokeStyle=`rgba(255,250,220,${a})`;c.lineWidth=3;c.lineCap='round';for(let k=0;k<8;k++){const an=k*.785+.2,r1=10+q*20,r2=30+eo(q)*55;c.beginPath();c.moveTo(x+Math.cos(an)*r1,y-14+Math.sin(an)*r1*.7);c.lineTo(x+Math.cos(an)*r2,y-14+Math.sin(an)*r2*.7);c.stroke()}})}
 else if(i===1){c.save();c.globalAlpha=a;c.strokeStyle='#4f9a3a';c.lineWidth=4;c.lineCap='round';for(let k=0;k<4;k++){c.beginPath();const b=k*1.57;for(let s=0;s<=16;s++){const u=s/16*eo(Math.min(1,q*2)),r=14+u*8;c.lineTo(x+Math.cos(b+u*7)*r,y-u*70)}c.stroke()}c.fillStyle='#8ee070';for(let k=0;k<10;k++){const an=H(k,i)*6.283,r=q*60*H(k,9);c.save();c.translate(x+Math.cos(an)*r,y-30-q*30+Math.sin(an)*r*.5);c.rotate(an+q*4);c.beginPath();c.ellipse(0,0,6,2.5,0,0,6.283);c.fill();c.restore()}c.restore()}
 else if(i===2){ring(x,y,10+eo(q)*60,`rgba(${E[2]},A)`,a,4);ring(x,y,eo(q)*40,'rgba(230,245,255,A)',a,2);add(()=>{for(let k=0;k<12;k++){const an=-.3-H(k,4)*2.5,v=60+H(k,5)*60,px=x+Math.cos(an)*v*q,py=y-10+Math.sin(an)*v*q+180*q*q;glow(px,py,5,'rgba(190,230,255,A)',a)}})}
 else if(i===3){add(()=>{for(let k=0;k<9;k++){const ox=(k-4)*7,h=(40+H(k,7)*50)*Math.sin(Math.min(1,q*1.6)*Math.PI*.9),w=8;c.beginPath();c.moveTo(x+ox-w,y);c.quadraticCurveTo(x+ox-w*.3+Math.sin(t*20+k)*4,y-h*.6,x+ox+Math.sin(t*14+k)*5,y-h);c.quadraticCurveTo(x+ox+w*.3,y-h*.5,x+ox+w,y);c.closePath();const g=c.createLinearGradient(0,y,0,y-h);g.addColorStop(0,`rgba(255,240,180,${a})`);g.addColorStop(.4,`rgba(255,130,50,${a})`);g.addColorStop(1,'rgba(200,30,10,0)');c.fillStyle=g;c.fill()}})}
 else{const up=eo(Math.min(1,q*3))*(1-seg(q,.6,1));for(let k=0;k<7;k++){const ox=(k-3)*11+(H(k,3)-.5)*6,h=(26+H(k,8)*34)*up;c.fillStyle=`rgba(${150+H(k,2)*50|0},${110+H(k,3)*40|0},70,${Math.min(1,a*1.5)})`;c.beginPath();c.moveTo(x+ox-7,y+4);c.lineTo(x+ox+(H(k,4)-.5)*6,y+4-h);c.lineTo(x+ox+7,y+4);c.closePath();c.fill();c.strokeStyle=`rgba(255,220,150,${a*.7})`;c.lineWidth=1;c.stroke()}if(q>.55)shards(x,y-20,10,(q-.55)/.45,i*7,'rgba(200,150,90,A)')}}
function sparkle(x,y,s,a,rot){if(a<=0||s<=0)return;add(()=>{glow(x,y,s*3.2,GOLD,.35*a);glow(x,y,s*1.4,WH,.8*a);c.save();c.translate(x,y);c.rotate(rot);c.fillStyle=`rgba(255,252,240,${a})`;for(let k=0;k<4;k++){c.rotate(1.5708);c.beginPath();c.moveTo(0,-s*2.6);c.lineTo(s*.16,0);c.lineTo(0,s*.0);c.lineTo(-s*.16,0);c.closePath();c.fill()}
 c.rotate(.785);c.fillStyle=`rgba(255,230,180,${.7*a})`;for(let k=0;k<4;k++){c.rotate(1.5708);c.beginPath();c.moveTo(0,-s*1.1);c.lineTo(s*.12,0);c.lineTo(-s*.12,0);c.closePath();c.fill()}c.fillStyle=`rgba(255,255,255,${a})`;c.beginPath();c.arc(0,0,s*.32,0,6.283);c.fill();c.restore()})}
let PTEX=null,PCV=null;
function ptex(){if(PTEX)return PTEX;const W=512,Hh=256,d=new Uint8ClampedArray(W*Hh*4),cl=new Float32Array(W*Hh);
 const vn=(x,y,s)=>{const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf),h=(a,b)=>H(((a%s)+s)%s*131+b*977,s);return lerp(lerp(h(xi,yi),h(xi+1,yi),u),lerp(h(xi,yi+1),h(xi+1,yi+1),u),v)};
 const fbm=(x,y,o,b)=>{let s=0,a=.5,f=1;for(let i=0;i<o;i++){s+=a*vn(x*f,y*f,b*f);a*=.5;f*=2}return s};
 for(let y=0;y<Hh;y++)for(let x=0;x<W;x++){const u=x/W*8,v=y/Hh*4,n=fbm(u,v,5,8),lat=Math.abs(y/Hh-.5)*2,i=(y*W+x)*4;let r,g,b;
  if(lat>.9||(lat>.8&&n>.55)){r=240;g=246;b=255}else if(n<.585){const k=n/.585;r=8+40*k*k;g=30+110*k*k;b=90+130*k}else if(n<.6){r=214;g=200;b=150}else if(n<.67){const k=(n-.6)/.07;r=80-25*k;g=160-40*k;b=70-15*k}else if(n<.72){r=130;g=112;b=74}else{r=180;g=170;b=160}
  d[i]=r;d[i+1]=g;d[i+2]=b;d[i+3]=255;cl[y*W+x]=Math.max(0,fbm(u*2+20,v*3,4,16)-.56)*2.6}
 return PTEX={W,Hh,d,cl}}
function sphere(X,Y,R,rot,t){const T=ptex(),S2=Math.ceil(R)*2;if(!PCV)PCV=document.createElement('canvas');if(PCV.width!==S2){PCV.width=S2;PCV.height=S2}const g=PCV.getContext('2d'),img=g.createImageData(S2,S2),o=img.data;
 const Lx=-.55,Ly=-.6,Lz=.58,crot=t*.05;
 for(let py=0;py<S2;py++){const ny=(py-S2/2+.5)/R;for(let px=0;px<S2;px++){const nx=(px-S2/2+.5)/R,q=nx*nx+ny*ny;if(q>1)continue;const nz=Math.sqrt(1-q),lat=Math.asin(-ny),lon=Math.atan2(nx,nz)+rot;
  const tx=((lon/6.283%1)+1)%1*T.W|0,ty=Math.min(T.Hh-1,(.5-lat/Math.PI)*T.Hh|0),ti=(ty*T.W+tx)*4,cx=((((lon+crot)/6.283%1)+1)%1*T.W|0),cv=Math.min(1,T.cl[ty*T.W+cx]);
  let dif=nx*Lx+ny*Ly+nz*Lz;const li=Math.max(.05,dif)*1.15+.03,rim=Math.pow(1-nz,3);
  let r=lerp(T.d[ti],255,cv)*li,gg=lerp(T.d[ti+1],255,cv)*li,b=lerp(T.d[ti+2],255,cv)*li;
  if(dif<.05&&T.d[ti+2]<150&&T.d[ti+1]>100&&cv<.3&&H(tx,ty)>.93){r=255;gg=200;b=110}
  r+=rim*90*Math.max(0,dif+.4);gg+=rim*150*Math.max(0,dif+.4);b+=rim*255*Math.max(0,dif+.4);
  const k=(py*S2+px)*4;o[k]=r;o[k+1]=gg;o[k+2]=b;o[k+3]=255*Math.min(1,(1-q)*R*.5)}}
 g.putImageData(img,0,0);c.drawImage(PCV,X-S2/2,Y-S2/2)}
// a living world: ocean, drifting continents on a turning sphere, ice caps, clouds, night side with first lights, atmosphere rim, rings and a moon
function planet(X,Y,R,t,a){if(R<2)return;const rot=t*.35,tilt=-.32;
 const ringB=(front)=>{c.save();c.translate(X,Y);c.rotate(tilt);for(let k=0;k<5;k++){const rr=R*(1.45+k*.13),w=R*(.05+.03*H(k,3));c.strokeStyle=`rgba(${230-k*12},${200-k*14},${150-k*10},${(.55-k*.07)*a})`;c.lineWidth=w;c.beginPath();c.ellipse(0,0,rr,rr*.22,0,front?0:Math.PI,front?Math.PI:Math.PI*2);c.stroke()}c.restore()};
 ringB(false);
 add(()=>{glow(X,Y,R*1.9,'rgba(90,150,255,A)',.45*a);glow(X-R*.3,Y-R*.3,R*1.3,'rgba(160,210,255,A)',.25*a)});
 c.save();c.globalAlpha=a;sphere(X,Y,R,rot,t);c.restore();
 c.save();c.globalAlpha=a;c.globalCompositeOperation='lighter';c.lineWidth=R*.06;c.strokeStyle='rgba(140,200,255,.8)';c.beginPath();c.arc(X,Y,R*1.01,Math.PI*.8,Math.PI*1.75);c.stroke();c.lineWidth=R*.15;c.strokeStyle='rgba(90,160,255,.25)';c.beginPath();c.arc(X,Y,R*1.05,Math.PI*.7,Math.PI*1.85);c.stroke();c.restore();
 ringB(true);
 const ma=t*.9,mx=X+Math.cos(ma)*R*2.2,my=Y+Math.sin(ma)*R*.55-R*.25;if(Math.sin(ma)>-.2||true){const mr=R*.13;c.save();c.globalAlpha=a;const mg=c.createRadialGradient(mx-mr*.4,my-mr*.4,0,mx,my,mr);mg.addColorStop(0,'#f4f0e6');mg.addColorStop(1,'#6a6a78');c.fillStyle=mg;c.beginPath();c.arc(mx,my,mr,0,6.283);c.fill();c.restore()}}
// faceted mountain: lit faces facing the light (upper left), shadowed faces, strata, snow, glowing veins
function ridge(n,seed,main){const p=[];for(let i=0;i<=n;i++){const u=i/n,env=Math.pow(Math.sin(u*Math.PI),main?1.3:1.1),v=i===0||i===n?0:env*(.62+.38*H(i,seed))*(i%2?1:.78);p.push([u-.5,main&&i===Math.round(n/2)?1:Math.min(1,v)])}return p}
function mountainLayer(X,BY,w,h,n,dim,seed,t,vg,main){const P=ridge(n,seed,main).map(([u,v])=>[X+u*w,BY-v*h]);
 const tone=(a,b,c2,k)=>`rgb(${a*k|0},${b*k|0},${c2*k|0})`;
 for(let i=0;i<n;i++){const[a,b]=[P[i],P[i+1]],lit=b[1]<a[1],cx=(a[0]+b[0])/2;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.lineTo(b[0]+(lit?-1:1)*w*.02,BY);c.lineTo(a[0],BY);c.closePath();
  const g=c.createLinearGradient(0,Math.min(a[1],b[1]),0,BY);if(lit){g.addColorStop(0,tone(255,236,190,dim));g.addColorStop(.25,tone(226,178,98,dim));g.addColorStop(1,tone(92,62,34,dim))}else{g.addColorStop(0,tone(150,120,140,dim));g.addColorStop(.3,tone(104,72,62,dim));g.addColorStop(1,tone(40,26,22,dim))}c.fillStyle=g;c.fill();
  // inner facet split for depth
  const mx=lerp(a[0],b[0],.5+(H(i,seed+5)-.5)*.3),my=lerp(a[1],b[1],.5)+h*.12;c.beginPath();c.moveTo(lit?b[0]:a[0],lit?b[1]:a[1]);c.lineTo(mx,my);c.lineTo(mx+(lit?-1:1)*w*.04,BY);c.lineTo(lit?b[0]:a[0],BY);c.closePath();c.fillStyle=lit?`rgba(255,240,200,${.12*dim})`:`rgba(0,0,0,${.18})`;c.fill()}
 c.save();c.beginPath();c.moveTo(P[0][0],BY);for(const p of P)c.lineTo(p[0],p[1]);c.lineTo(P[n][0],BY);c.closePath();c.clip();
 c.strokeStyle=`rgba(40,24,16,${.35*dim})`;c.lineWidth=1.5;for(let k=0;k<7;k++){const y=BY-h*(.12+k*.12);c.beginPath();for(let x=X-w/2;x<=X+w/2;x+=16)c.lineTo(x,y+Math.sin(x*.05+k*2+seed)*5+(H(k,x|0)-.5)*3);c.stroke()}
 for(let i=1;i<n;i++){const[x,y]=P[i];if(BY-y<h*.6)continue;c.fillStyle=`rgba(255,250,240,${.92*dim})`;c.beginPath();c.moveTo(x,y);c.lineTo(x+w*.05,y+h*.13);c.lineTo(x+w*.015,y+h*.1);c.lineTo(x-w*.01,y+h*.15);c.lineTo(x-w*.045,y+h*.11);c.closePath();c.fill()}
 if(main||vg>0){c.globalCompositeOperation='lighter';c.shadowColor='#ffd060';c.shadowBlur=14;c.lineWidth=1.8;for(let k=0;k<(main?6:3);k++){const pk=P[1+Math.floor(H(k,seed+9)*(n-1))];let x=X+(H(k,seed+3)-.5)*w*.6,y=BY;c.strokeStyle=`rgba(255,${210+H(k,1)*40|0},140,${(.25+.75*vg)*(.6+.4*Math.sin(t*6+k))*dim})`;c.beginPath();c.moveTo(x,y);for(let s=1;s<=7;s++){const q=s/7;x=lerp(x,pk[0],q*.5)+(H(k,s+20)-.5)*18;y=lerp(BY,pk[1]+h*.08,q);c.lineTo(x,y)}c.stroke()}}
 c.restore();
 c.save();c.globalCompositeOperation='lighter';c.strokeStyle=`rgba(255,235,190,${.55*dim})`;c.lineWidth=1.6;c.beginPath();for(let i=0;i<=n;i++){const p=P[i];i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])}c.stroke();c.restore()}
function rock(x,y,s,r0,a,i){if(a<=0)return;c.save();c.translate(x,y);c.rotate(r0);c.globalAlpha=a;const n=6,pts=[];for(let k=0;k<n;k++){const an=k/n*6.283,r=s*(.7+.3*H(k,i));pts.push([Math.cos(an)*r,Math.sin(an)*r*.8])}
 c.beginPath();pts.forEach((p,k)=>k?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fillStyle='#5a3e24';c.fill();c.beginPath();c.moveTo(pts[3][0],pts[3][1]);c.lineTo(pts[4][0],pts[4][1]);c.lineTo(pts[5][0],pts[5][1]);c.lineTo(pts[0][0],pts[0][1]);c.lineTo(0,0);c.closePath();c.fillStyle='#d8a858';c.fill();
 c.strokeStyle='rgba(255,220,140,.9)';c.lineWidth=1.4;c.beginPath();pts.forEach((p,k)=>k?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.stroke();c.restore()}
const ALL=[0,1,2,3,4];
const DO=[
// 1 อักษรปฐมกาล
{hits:[[1.32,[1],420,1],[1.6,ALL,260]],draw(t){const hx=P.x+22,hy=P.y-46,rx=P.x+95,ry=P.y-80,wr=seg(t,.1,.9),fly=seg(t,.95,1.3),boom=seg(t,1.3,2.3);
 if(t<1.3){add(()=>glow(hx,hy,16+6*Math.sin(t*20),GOLD,.9*(1-fly)));
  if(fly<=0){ring(rx,ry,44*eo(wr),GOLD,.7*wr,2,1);glyph('始',rx,ry,58,wr,'#ffcc66',22);const an=wr*12.5,bx=rx+Math.cos(an)*30*(1-wr*.3),by=ry+Math.sin(an*1.3)*26;add(()=>{glow(bx,by,14,WH,1);c.strokeStyle='rgba(255,220,140,.8)';c.lineWidth=3;c.beginPath();c.moveTo(hx,hy);c.quadraticCurveTo((hx+bx)/2,hy-30,bx,by);c.stroke()})}
  else{const x=lerp(rx,TX,eo(fly)),y=lerp(ry,TY-30,eo(fly))-Math.sin(fly*3.14)*50;for(let k=1;k<6;k++){const q=Math.max(0,fly-k*.05);glyph('始',lerp(rx,TX,eo(q)),lerp(ry,TY-30,eo(q))-Math.sin(q*3.14)*50,40-k*5,.5-k*.08,'#ffcc66',10)}glyph('始',x,y,46,1,'#ffcc66',26);add(()=>glow(x,y,40,GOLD,.8))}}
 if(boom>0&&boom<1){const r=30+eo(boom)*130,a=1-boom;ring(TX,TY,r,GOLD,a,4);ring(TX,TY,r*.7,WH,a,2);c.save();c.translate(TX,TY);c.scale(1,.38);c.rotate(boom*2);for(let i=0;i<8;i++){c.save();c.rotate(i*.785);c.translate(0,-r*.85);c.scale(1,1/.38);glyph('始天地玄黃宇宙洪'[i],0,0,20,a,'#ffcc66',8);c.restore()}c.restore();
  glyph('始',TX,TY-30-boom*20,46+boom*80,a*.9,'#ffcc66',30);add(()=>glow(TX,TY-20,120*(1-boom*.6),GOLD,a))}
 return{shake:t>1.3&&t<1.5?6:0}}},
// 2 ปัญจธาตุก่อกำเนิด
{hits:[[1.45,[0],1500],[1.55,[1],1500],[1.65,[2],1500],[1.75,[3],1500],[1.85,[4],1500],[2.62,ALL,5600,1]],draw(t){const O=[P.x+10,P.y-40],star=pentOrder(),gone=seg(t,2.9,3.4);
 for(let i=0;i<5;i++){const E=EL5[i],ap=eo(seg(t,.1+i*.14,.45+i*.14)),an=t*1.6+i*1.2566-1.571,ox=O[0]+Math.cos(an)*62,oy=O[1]+Math.sin(an)*30,ft=1.1+i*.1,fq=seg(t,ft,ft+.35),[ex,ey]=EN[i],hit=seg(t,ft+.35,ft+1.0);
  if(fq<=0&&ap>0)orb(ox,oy,14*ap,E,t,ap);
  else if(fq<1){const x=lerp(ox,ex,ez(fq)),y=lerp(oy,ey-24,ez(fq))-Math.sin(fq*Math.PI)*110;add(()=>{for(let k=1;k<8;k++){const q=Math.max(0,fq-k*.035);glow(lerp(ox,ex,ez(q)),lerp(oy,ey-24,ez(q))-Math.sin(q*Math.PI)*110,12-k,`rgba(${E[2]},A)`,.5-k*.05)}});orb(x,y,13,E,t,1)}
  if(hit>0&&hit<1)elemHit(i,ex,ey,hit,t)}
 // pentagram over the orbs while they circle, then on the ground through the five foes
 const pa=seg(t,.85,1.05)*(1-seg(t,1.1,1.3));if(pa>0){const pts=[0,1,2,3,4].map(i=>{const an=t*1.6+i*1.2566-1.571;return[O[0]+Math.cos(an)*62,O[1]+Math.sin(an)*30]});add(()=>{c.strokeStyle=`rgba(255,230,170,${pa})`;c.lineWidth=2;c.shadowColor='#ffd27a';c.shadowBlur=12;c.beginPath();for(let k=0;k<=5;k++){const p=pts[(k*2)%5];k?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])}c.stroke()})}
 const gd=seg(t,2.1,2.55),gf=seg(t,2.6,3.3);if(gd>0&&gf<1){const PX=EN.reduce((s,p)=>s+p[0],0)/5,PY=EN.reduce((s,p)=>s+p[1],0)/5+6,pts=[0,1,2,3,4].map(k=>{const an=-1.571+k*2*1.2566+t*.15;return[PX+Math.cos(an)*150,PY+Math.sin(an)*150*.42]}),a=1-gf;add(()=>{c.lineCap='round';for(const[lw,col]of[[14,`rgba(255,200,110,${.25*a})`],[5,`rgba(255,230,160,${.9*a})`],[2,`rgba(255,255,245,${a})`]]){c.strokeStyle=col;c.lineWidth=lw*(1+gf*2*(lw>5?1:0));c.beginPath();const n=5*gd;for(let k=0;k<=Math.ceil(n);k++){const q=Math.min(1,n-k+1),p0=pts[k%5],p1=pts[(k+1)%5];if(k===0)c.moveTo(p0[0],p0[1]);if(k<5&&n>k)c.lineTo(lerp(p0[0],p1[0],Math.min(1,n-k)),lerp(p0[1],p1[1],Math.min(1,n-k)))}c.stroke()}
   if(gf>0){const cx=EN.reduce((s,p)=>s+p[0],0)/5,cy=EN.reduce((s,p)=>s+p[1],0)/5;glow(cx,cy,260*(1-gf*.4),WH,a);for(let i=0;i<5;i++){const[x,y]=EN[i];glow(x,y,70*a,`rgba(${EL5[i][2]},A)`,a)}}});
  if(gf>0){const cx=EN.reduce((s,p)=>s+p[0],0)/5,cy=EN.reduce((s,p)=>s+p[1],0)/5;for(let k=0;k<3;k++)ring(cx,cy,40+eo(seg(gf,k*.1,1))*(300+k*60),GOLD,1-gf,5-k);glyph('生',cx,cy-60-gf*30,60+gf*50,(1-gf),'#ffcc66',30)}}
 return{shake:(t>2.6&&t<2.95)?14:(t>1.45&&t<2.1)?4:0}}},
// 3 กระบี่ก่อกำเนิด
{hits:(()=>{const h=[];for(let i=0;i<6;i++)h.push([1.5+i*.14,[i%5],900]);h.push([2.55,ALL,4200,1]);return h})(),draw(t){const R=140,hx=seg(t,.1,.7)*(1-seg(t,2.9,3.5));hexa(TX,TY,R*eo(seg(t,.1,.7)),.8*hx,t*.3);
 for(let i=0;i<6;i++){const an=i*1.047-1.571+.52,gx=TX+Math.cos(an)*R*.8,gy=TY+Math.sin(an)*R*.8*.4,sx=gx,sy=gy-190-H(i,3)*30,dr=seg(t,.15+i*.12,.6+i*.12),sf=seg(t,.75+i*.08,1.15+i*.08),dn=seg(t,1.36+i*.14,1.5+i*.14),gone=seg(t,2.5,3.1);
  if(dn<=0){const bob=Math.sin(t*4+i)*4;sword(sx,sy+bob,0,120,dr,sf,1);if(sf>0)add(()=>glow(sx,sy+bob-50,30,GOLD,.4*sf))}
  else if(gone<1){const y=lerp(sy,gy+14,ez(dn));sword(gx,y,0,120,1,1,1-gone);if(dn>=1&&t<1.5+i*.14+.4){const q=seg(t,1.5+i*.14,1.9+i*.14);ring(gx,gy,10+q*70,GOLD,1-q,3);add(()=>glow(gx,gy,60*(1-q),WH,1-q))}}}
 const fin=seg(t,2.5,3.4);if(fin>0&&fin<1){pillar(TX,TY,180*(1-fin*.5),600,1-fin);for(let k=0;k<3;k++)ring(TX,TY,40+eo(seg(fin,k*.1,1))*(300+k*60),GOLD,1-fin,5-k)}
 return{shake:t>2.5&&t<2.8?14:(t>1.5&&t<2.3)?4:0}}},
// 4 ขุนเขาแรกสร้าง
{hits:[[1.0,ALL,2400],[1.25,ALL,2600],[2.55,ALL,7800,1],[2.8,ALL,3000]],draw(t){const BY=468,rn=seg(t,0,.7)*(1-seg(t,2.4,2.7)),up=eo(seg(t,.75,1.35)),br=seg(t,2.45,3.7),vg=seg(t,1.3,2.2),sh=t>.75&&t<1.35?Math.sin(t*90)*3:0;
 // rune circle and cracks
 if(rn>0){c.save();c.translate(TX,TY+10);c.scale(1,.36);c.rotate(t*.6);c.globalCompositeOperation='lighter';c.shadowColor='#ffb040';c.shadowBlur=14;c.strokeStyle=`rgba(255,200,110,${.85*rn})`;c.lineWidth=3;c.beginPath();c.arc(0,0,200*rn,0,6.283);c.stroke();c.setLineDash([12,10]);c.beginPath();c.arc(0,0,170*rn,0,6.283);c.stroke();c.setLineDash([]);
  c.beginPath();for(let i=0;i<=8;i++){const an=i*2.356;c.lineTo(Math.cos(an)*170*rn,Math.sin(an)*170*rn)}c.stroke();c.restore();
  for(let i=0;i<8;i++){const an=i*.785+t*.6;glyph('山岳創始土石乾坤'[i],TX+Math.cos(an)*186*rn,TY+10+Math.sin(an)*186*.36*rn,20,rn,'#ffaa44',10)}
  for(let i=0;i<9;i++)bolt(TX,TY+10,TX+Math.cos(i*.7+.2)*230*rn,TY+10+Math.sin(i*.7+.2)*80*rn,i,18,`rgba(255,${170+i*8},90,${.75*rn})`,2.2)}
 if(up>0&&br<.12){const lift=(1-up)*320,ox=sh;
  c.save();c.beginPath();c.rect(-60,-60,VW+120,BY+4+60);c.clip();c.translate(ox,lift);
  mountainLayer(TX-150,BY,250,200*up+20,6,.62,11,t,vg);mountainLayer(TX+170,BY,230,180*up+20,6,.6,23,t,vg);
  mountainLayer(TX,BY,380,320*up+30,9,1,1,t,vg,true);
  c.restore();
  // pebbles sliding down, dust rolling out at the base
  add(()=>{for(let i=0;i<30;i++){const q=(t*1.2+H(i,20))%1,x=TX+(H(i,21)-.5)*420,y=BY-6-q*24;glow(x+(H(i,22)-.5)*40*q,y,26*(.5+q),'rgba(190,150,100,A)',.28*(1-q)*Math.min(1,up*2))}});
  for(let i=0;i<14;i++){const q=(t*1.6+H(i,30))%1,s=H(i,31)>.5?1:-1,x=TX+s*(20+q*170),y=BY-300*up*(1-q)*.9+q*q*20;c.fillStyle=`rgba(120,90,60,${(1-q)*.9})`;c.fillRect(x,y,3+H(i,32)*3,3+H(i,32)*3)}
  // crown of light on the summit
  if(vg>0){const px=TX+ox,py=BY-320*up-30+lift;add(()=>{glow(px,py,90*vg,WH,.7*vg);glow(px,py,200*vg,GOLD,.35*vg);c.fillStyle=`rgba(255,240,200,${.3*vg})`;c.fillRect(px-3,py-600,6,600)});sparkle(px,py,10*vg,vg,t)}}
 if(br>0&&br<1){add(()=>glow(TX,BY-160,360*(1-br),GOLD,1-br));for(let k=0;k<3;k++)ring(TX,TY,40+eo(br)*(330+k*70),GOLD,1-br,5-k);
  for(let i=0;i<26;i++){const an=-Math.PI*(.1+.8*H(i,50)),sp=120+H(i,51)*320,x=TX+(H(i,52)-.5)*260+Math.cos(an)*sp*br,y=BY-140-H(i,53)*160+Math.sin(an)*sp*br+520*br*br,s=10+H(i,54)*22,r0=br*6*(H(i,55)-.5);rock(x,y,s,r0,1-seg(br,.6,1),i);
   add(()=>glow(x,y,s*1.1,GOLD,.35*(1-br)))}
  shards(TX,BY-150,40,br,11,'rgba(220,170,90,A)')}
 return{shake:(t>.75&&t<1.35)?10:(t>2.45&&t<2.8)?16:rn>0?2:0,lift:up*(1-seg(t,2.45,2.9))}}},
// 5 ดาราจุติ
{hits:(()=>{const h=[];for(let i=0;i<7;i++)h.push([1.55+i*.16,[i%5],2600]);h.push([3.15,ALL,16000,1]);return h})(),draw(t){const dk=seg(t,0,.7)*(1-seg(t,3.6,4.2));const ST=[[560,70],[640,110],[720,60],[800,100],[880,70],[600,170],[860,160]];
 add(()=>{for(let i=0;i<70;i++){c.fillStyle=`rgba(255,250,235,${dk*H(i,2)*.8})`;c.fillRect(H(i,3)*VW,H(i,4)*220,1.5,1.5)}});
 const lines=[[0,1],[1,2],[2,3],[3,4],[1,5],[3,6],[5,6]],cn=seg(t,.9,1.4)*(1-seg(t,2.9,3.1));
 add(()=>{c.strokeStyle=`rgba(255,220,160,${.6*cn})`;c.lineWidth=1.5;c.shadowColor='#ffd27a';c.shadowBlur=8;for(const[a,b]of lines){const q=cn;c.beginPath();c.moveTo(ST[a][0],ST[a][1]);c.lineTo(lerp(ST[a][0],ST[b][0],q),lerp(ST[a][1],ST[b][1],q));c.stroke()}});
 for(let i=0;i<7;i++){const ig=seg(t,.15+i*.1,.35+i*.1),fall=seg(t,1.4+i*.16,1.55+i*.16),[sx,sy]=ST[i],[ex,ey]=EN[i%5];
  if(fall<=0){const tw=.7+.3*Math.sin(t*12+i);sparkle(sx,sy,9*eo(ig)*tw,ig,t*.4+i)}
  else if(fall<1){const x=lerp(sx,ex,fall*fall),y=lerp(sy,ey-10,fall*fall);add(()=>{const g=c.createLinearGradient(sx,sy,x,y);g.addColorStop(0,'rgba(255,200,120,0)');g.addColorStop(1,'rgba(255,250,230,.95)');c.strokeStyle=g;c.lineWidth=7;c.lineCap='round';c.beginPath();c.moveTo(lerp(sx,x,.6),lerp(sy,y,.6));c.lineTo(x,y);c.stroke();glow(x,y,30,WH,1)})}
  else{const q=seg(t,1.55+i*.16,2.05+i*.16);if(q<1){ring(ex,ey,10+q*80,GOLD,1-q,4);add(()=>glow(ex,ey,70*(1-q),WH,1-q))}}}
 const big=seg(t,2.9,3.15),bq=seg(t,3.15,4.0),bx=720,by=lerp(90,TY,big*big);
 if(t>2.75&&big<1){const f=seg(t,2.75,2.9);add(()=>{glow(bx,90,80*f,WH,f);glow(bx,90,160*f,GOLD,.6*f)});if(big>0)add(()=>{c.strokeStyle='rgba(255,240,200,.9)';c.lineWidth=26;c.lineCap='round';c.beginPath();c.moveTo(bx,90);c.lineTo(bx,by);c.stroke();glow(bx,by,90,WH,1)})}
 if(bq>0&&bq<1){add(()=>{glow(TX,TY,420*(1-bq*.5),WH,1-bq);glow(TX,TY,260,GOLD,1-bq)});for(let k=0;k<4;k++)ring(TX,TY,40+eo(seg(bq,k*.08,1))*(360+k*60),GOLD,1-bq,6-k)}
 return{dark:.55*dk,shake:(t>3.15&&t<3.5)?20:(t>1.55&&t<2.7)?4:0}}},
// 6 วงล้อแห่งการสร้าง
{hits:(()=>{const h=[];for(let i=0;i<8;i++)h.push([1.3+i*.15,ALL,3600]);h.push([3.05,ALL,42000,1]);h.push([3.45,ALL,18000]);return h})(),draw(t){const op=eo(seg(t,0,1))*(1-seg(t,4,4.8)),R=270,rot=t*.5*(1+seg(t,2.4,3)*3),CH='天地玄黃宇宙洪荒';
 const wheel=(X,Y,sc,a,dir)=>{if(a<=0)return;c.save();c.translate(X,Y);c.scale(1,.36);c.rotate(rot*dir);c.globalCompositeOperation='lighter';c.shadowColor='#ffd060';c.shadowBlur=14;
  for(const[r,lw,ds]of[[R*sc,4,0],[R*.86*sc,2,1],[R*.55*sc,3,0],[R*.3*sc,2,1]]){c.strokeStyle=`rgba(255,215,130,${a})`;c.lineWidth=lw;c.setLineDash(ds?[14,10]:[]);c.beginPath();c.arc(0,0,r,0,6.283);c.stroke()}c.setLineDash([]);
  for(let i=0;i<8;i++){const an=i*.785;c.strokeStyle=`rgba(255,230,170,${.7*a})`;c.lineWidth=2;c.beginPath();c.moveTo(Math.cos(an)*R*.3*sc,Math.sin(an)*R*.3*sc);c.lineTo(Math.cos(an)*R*sc,Math.sin(an)*R*sc);c.stroke()}
  c.font=`900 ${30*sc}px "Noto Serif TC",serif`;c.textAlign='center';c.textBaseline='middle';c.fillStyle=`rgba(255,240,200,${a})`;for(let i=0;i<8;i++){c.save();c.rotate(i*.785+.39);c.translate(0,-R*.93*sc);c.rotate(-(i*.785+.39));c.scale(1,1/.36);c.rotate(-rot*dir);c.fillText(CH[i],0,0);c.restore()}
  // yin-yang style core
  c.fillStyle=`rgba(255,250,235,${.8*a})`;c.beginPath();c.arc(0,0,R*.12*sc,0,3.14);c.fill();c.fillStyle=`rgba(40,30,80,${.8*a})`;c.beginPath();c.arc(0,0,R*.12*sc,3.14,6.283);c.fill();c.restore()};
 wheel(TX,TY+5,1,op,1);wheel(TX,96,.75,.7*op*seg(t,.6,1.4),-1);
 for(let i=0;i<8;i++){const an=i*.785+rot,px=TX+Math.cos(an)*R*.93,py=TY+5+Math.sin(an)*R*.93*.36,q=seg(t,1.2+i*.15,1.35+i*.15),f=1-seg(t,2.6,3.0);if(q>0)pillar(px,py,26,(py-96)*eo(q)+20,f*(.7+.3*Math.sin(t*20+i)))}
 const er=seg(t,2.95,3.1),ef=1-seg(t,3.3,4.4);if(er>0){pillar(TX,TY+5,240*er*ef+20,700,ef);add(()=>{glow(TX,TY,380*ef,WH,ef);glow(TX,96,200*ef,GOLD,ef)});for(let k=0;k<4;k++){const q=seg(t,3+k*.1,4.2+k*.1);if(q>0&&q<1)ring(TX,TY+5,R*.3+q*(380+k*60),GOLD,1-q,6-k)}}
 return{dark:.35*op,shake:(t>3&&t<3.5)?20:(t>1.3&&t<2.5)?3:0}}},
// 7 ผู้สรรสร้าง · กำเนิดจักรวาล
{hits:(()=>{const h=[[2.3,ALL,880000,1]];for(let i=0;i<10;i++)h.push([2.8+i*.24,ALL,260000]);h.push([5.6,ALL,2400000]);h.push([7.35,ALL,'∞ สรรสร้าง',1]);return h})(),draw(t){
 const vd=seg(t,0,.9)*(1-seg(t,7.3,8.6)),pt=seg(t,1,1.5)*(1-seg(t,2.2,2.25)),bang=seg(t,2.2,2.6),cool=seg(t,2.4,5.2),gal=seg(t,2.8,4)*(1-seg(t,6.4,7.2)),pl=seg(t,4.6,5.8)*(t<7.3?1:0),cr=seg(t,6.5,7.3),ex=seg(t,7.3,9.2);
 if(vd>0){c.save();c.fillStyle=`rgba(2,1,8,${.98*vd})`;c.fillRect(-60,-60,VW+120,VH+120);c.restore();
  // the creator: golden silhouette of the player, the only light left
  add(()=>{glow(P.x,P.y-30,70,GOLD,.5*vd);c.fillStyle=`rgba(255,215,130,${.55*vd})`;c.beginPath();c.moveTo(P.x-18,P.y);c.quadraticCurveTo(P.x-12,P.y-36,P.x-7,P.y-48);c.lineTo(P.x+7,P.y-48);c.quadraticCurveTo(P.x+12,P.y-36,P.x+18,P.y);c.closePath();c.fill();c.beginPath();c.arc(P.x,P.y-56,8,0,6.283);c.fill();c.strokeStyle=`rgba(255,235,180,${.8*vd})`;c.lineWidth=3;c.beginPath();c.moveTo(P.x+6,P.y-44);c.lineTo(P.x+28,P.y-70+Math.sin(t*3)*2);c.stroke()});
  glyph('創世',VW/2,120,64,.5*vd*(1-seg(t,2.1,2.3))*seg(t,.4,1.2),'#ffcc66',30)}
 if(pt>0){const p=.7+.3*Math.sin(t*16);add(()=>{glow(TX,TY-40,10+12*pt*p,WH,1);glow(TX,TY-40,50*pt,GOLD,.6*pt)})}
 if(bang>0&&cool<1){const q=bang;add(()=>{glow(TX,TY-40,900*eo(q),WH,1-seg(t,2.3,3.3))});for(let k=0;k<3;k++)ring(TX,TY-40,eo(seg(t,2.2+k*.1,3.2+k*.1))*(700+k*200),WH,1-seg(t,2.2+k*.1,3.2+k*.1),8-k*2,.6)}
 if(t>2.2&&t<7.3){const q=eo(seg(t,2.2,3.4)),fade=(1-gal*.85)*(1-seg(t,6.4,7.1));add(()=>{for(let i=0;i<500;i++){const an=H(i,1)*6.283,r=q*(60+H(i,2)*700)*(1+.1*(t-2.2)),x=TX+Math.cos(an)*r,y=TY-40+Math.sin(an)*r*.55,hot=1-cool,s=1+H(i,3)*2;
   c.fillStyle=hot>.5?`rgba(255,255,245,${fade})`:H(i,4)<.5?`rgba(255,${190+H(i,5)*60|0},120,${fade*.9})`:`rgba(140,${170+H(i,6)*60|0},255,${fade*.9})`;c.fillRect(x,y,s,s)}})}
 if(gal>0){const GS=[[220,150,90,1,'rgba(150,170,255,A)'],[520,90,70,-1,'rgba(255,190,120,A)'],[880,170,80,1,'rgba(220,150,255,A)'],[120,430,60,-1,'rgba(255,220,160,A)']];
  for(const[gx,gy,gr,dir,col]of GS){c.save();c.translate(gx,gy);c.scale(1,.5);add(()=>{glow(0,0,gr*1.3*gal,col,.5*gal);glow(0,0,gr*.3*gal,WH,.9*gal);for(let i=0;i<260;i++){const arm=i%2,q=H(i,gx),r=gr*gal*Math.pow(q,.7),an=arm*3.14+q*5+t*dir*.9;c.fillStyle=col.replace('A',.8*gal*(1-q*.6));c.fillRect(Math.cos(an)*r,Math.sin(an)*r,2,2)}});c.restore()}}
 if(pl>0){const R=110*eo(pl)*(1-ez(cr)),X=TX,Y=TY-50;planet(X,Y,R,t,1);if(R>1)add(()=>{for(let i=0;i<40;i++){const q=(t*.6+H(i,30))%1,an=H(i,31)*6.283;glow(X+Math.cos(an)*R*(1.6+(1-q)*3),Y+Math.sin(an)*R*(1.6+(1-q)*3)*.5,4,GOLD,q*pl)}});
  if(cr>0){add(()=>{glow(X,Y,40+cr*60,WH,cr);for(let i=0;i<14;i++){const an=i*.449+t;c.strokeStyle=`rgba(255,240,200,${cr*.8})`;c.lineWidth=2;c.beginPath();c.moveTo(X+Math.cos(an)*300*(1-cr),Y+Math.sin(an)*170*(1-cr));c.lineTo(X+Math.cos(an)*(320*(1-cr)+40),Y+Math.sin(an)*(180*(1-cr)+20));c.stroke()}})}}
 if(ex>0&&ex<1){add(()=>{c.fillStyle=`rgba(255,250,235,${(1-seg(ex,0,.6))})`;c.fillRect(-60,-60,VW+120,VH+120);glow(TX,TY-50,900*eo(ex),GOLD,1-ex)});for(let k=0;k<5;k++){const q=seg(ex,k*.06,1);ring(TX,TY-50,eo(q)*(900+k*150),GOLD,1-q,10-k*1.5,.6)}
  if(ex>.3)glyph('創',TX,TY-160,120,(1-ex)*1.4,'#ffcc66',40)}
 return{shake:(t>2.2&&t<2.9)?26:(t>7.3&&t<7.9)?30:cr>0?8:gal>0?3:0,hide:t>.6&&t<7.6,dark:.97*vd}}}];
return{SK,DO,P,TX,TY,EN,VW,VH,setCtx(x){c=x}}})();
