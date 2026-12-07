// ── คัมภีร์กระบี่ทลายพิภพ: hidden in the ancient sea palace of the human world. Grows from ล้ำค่า (3) to เหนือดาราจักร (11), seven skills.
// Same stage contract as CRX: 960×540, player P, foes EN, target centre (TX,TY). draw(t) may return {dark,lift,shake}.
const WSX=(()=>{let c=null;const VW=960,VH=540,P={x:250,y:370},TX=730,TY=385,EN=[[640,330],[720,385],[800,335],[690,440],[830,430]],ALL=[0,1,2,3,4];
const SK=[
 {n:'กระบี่แยกปฐพี',g:3,gl:'裂',c:'#c39bff',T:3,d:'ฟันกระบี่ลงพื้น รอยแยกเรืองแสงวิ่งตรงไปหาศัตรู แล้วปะทุเป็นกำแพงแสงตลอดแนวรอยแยก'},
 {n:'กระบี่ทะลวงสามพันลี้',g:4,gl:'穿',c:'#ffc04d',T:3.2,d:'รวมปราณเข้าปลายกระบี่ แทงครั้งเดียวฉีกอากาศเป็นอุโมงค์แสงกระบี่ที่ขยายกว้างทะลุทั้งสนาม แล้วอุโมงค์ระเบิดต่อเนื่องจากใกล้ไปไกล'},
 {n:'เก้ากระบี่ตรึงพิภพ',g:5,gl:'釘',c:'#ff7a6b',T:4.2,d:'กระบี่เก้าเล่มกางเป็นหางนกยูงเรืองแสงเหนือหัว พุ่งตรึงศัตรูทีละเล่มพร้อมเสาแสง ค่ายกลเก้าแฉกล็อกทั้งบนพื้นและบนฟ้า แล้วเสาแสงสวรรค์ยักษ์พุ่งลงกลางค่ายกล เสาแสงทั้งเก้าระเบิดพร้อมกัน'},
 {n:'คลื่นกระบี่ผ่าพิภพ',g:6,gl:'劈',c:'#ff5fd0',T:3.4,d:'ตั้งท่ารวมปราณ ฟันเต็มแรงไปข้างหน้า คมจันทร์เสี้ยวหลุดออกเป็นคลื่นกระบี่ยักษ์พุ่งไปข้างหน้า ไถพื้นเป็นร่องเรืองแสง หินกระเด็นสองข้าง คลื่นลูกที่สองไล่ตามมา แล้วทั้งสองระเบิดที่ปลายสนาม'},
 {n:'กระบี่ตัดมิติ',g:8,gl:'界',c:'#fff7a8',T:4.8,d:'ร่างหายวับ มิติรอบศัตรูถูกกรีดเปิดเป็นรอยแยกห้วงอวกาศนับสิบ ฟันใหญ่สามครั้งจนโลกเลื่อนเหลื่อมเหมือนกระจกร้าว ร่างไปโผล่หลังศัตรูแล้วเก็บกระบี่เข้าฝัก รอยแยกทั้งหมดปิดพร้อมกันแล้วระเบิด'},
 {n:'กระบี่ตัดขอบฟ้า',g:9,gl:'斷',c:'#b48cff',T:4.8,d:'ความมืดปกคลุม เวลาหยุดนิ่ง ชักกระบี่ช้า ๆ แล้วฟันแสงครั้งเดียวขาดทั้งขอบฟ้า โลกครึ่งบนเลื่อนและเอียงหลุด เผยรอยแยกเนบิวลาและดวงดาว ก่อนรอยแยกกระแทกปิดพร้อมคลื่นแสง'},
 {n:'ทลายพิภพ',g:11,gl:'破',c:'#ff3a50',T:9.2,d:'กระบี่นับไม่ถ้วนลอยขึ้นจากผืนดินรวมเป็นกระบี่มหึมา ปักลงกลางสนาม พื้นแตกร้าวเป็นใยแมงมุม แผ่นดินลอยขึ้น แล้วทั้งโลกแตกเป็นเสี่ยงเหมือนกระจก เผยความว่างเปล่าเบื้องหลัง'}];
const H=(i,k=0)=>{const h=Math.sin(i*12.9898+k*78.233)*43758.5453;return h-Math.floor(h)};
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),eo=q=>1-Math.pow(1-cl(q),3),ei=q=>Math.pow(cl(q),3),ez=q=>{q=cl(q);return q*q*(3-2*q)},lerp=(a,b,q)=>a+(b-a)*q,seg=(t,a,b)=>cl((t-a)/(b-a));
const AZ='rgba(130,210,255,A)',WH='rgba(245,250,255,A)',AM='rgba(255,180,90,A)',RD='rgba(255,70,90,A)',VI='rgba(180,130,255,A)';
function glow(x,y,r,col,a){if(r<=0||a<=0)return;const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col.replace('A',Math.min(1,a)));g.addColorStop(1,col.replace('A',0));c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)}
// device-space helpers so the stage works both in the 960×540 preview and scaled into the game view
function full(col){c.save();c.setTransform(1,0,0,1,0,0);c.fillStyle=col;c.fillRect(0,0,c.canvas.width,c.canvas.height);c.restore()}
function TM(){const m=c.getTransform();return m}
function sxr(){const m=TM(),a=(-m.e)/m.a,b=(c.canvas.width-m.e)/m.a,u=(-m.f)/m.d,v=(c.canvas.height-m.f)/m.d;return[Math.min(a,b),Math.max(a,b),Math.min(u,v),Math.max(u,v)]}
function snapC(){const s=document.createElement('canvas');s.width=c.canvas.width;s.height=c.canvas.height;s.getContext('2d').drawImage(c.canvas,0,0);s.T=TM();return s}
function add(f){c.save();c.globalCompositeOperation='lighter';f();c.restore()}
function ring(x,y,r,col,a,lw,sq=.38){if(a<=0||r<=0)return;c.save();c.globalCompositeOperation='lighter';c.strokeStyle=col.replace('A',Math.min(1,a));c.lineWidth=lw;c.beginPath();c.ellipse(x,y,r,r*sq,0,0,6.283);c.stroke();c.restore()}
function glyph(ch,x,y,s,a,col){if(a<=0)return;c.save();c.font=`900 ${s}px "Noto Serif TC",serif`;c.textAlign='center';c.textBaseline='middle';c.globalCompositeOperation='lighter';c.shadowColor=col;c.shadowBlur=20;c.fillStyle=col;c.globalAlpha=Math.min(1,a);c.fillText(ch,x,y);c.restore()}
// steel sword; ang 0 = tip up, (x,y) = hilt end of blade. qi = 0..1 azure aura
function swd(x,y,ang,L,a,qi=0,tint){if(a<=0)return;c.save();c.translate(x,y);c.rotate(ang);c.globalAlpha=Math.min(1,a);const w=Math.max(1.2,L*.045);
 if(qi>0){c.save();c.globalCompositeOperation='lighter';c.shadowColor=tint||'#8fd8ff';c.shadowBlur=L*.25;c.strokeStyle=(tint?tint:'rgba(140,210,255,1)');c.globalAlpha=Math.min(1,a)*qi*.7;c.lineWidth=w*2.2;c.beginPath();c.moveTo(0,0);c.lineTo(0,-L);c.stroke();c.restore();c.globalAlpha=Math.min(1,a)}
 const g=c.createLinearGradient(-w,0,w,0);g.addColorStop(0,'#8a9ab0');g.addColorStop(.5,'#ffffff');g.addColorStop(1,'#6a7890');c.fillStyle=g;c.beginPath();c.moveTo(-w,0);c.lineTo(-w,-L*.86);c.lineTo(0,-L);c.lineTo(w,-L*.86);c.lineTo(w,0);c.closePath();c.fill();
 c.fillStyle='#d8b060';c.fillRect(-w*3,-w*.2,w*6,w*1.1);c.fillStyle='#3a2a1a';c.fillRect(-w*.7,w*.9,w*1.4,L*.16);c.fillStyle='#d8b060';c.beginPath();c.arc(0,w*.9+L*.17,w*.9,0,6.283);c.fill();c.restore()}
// jagged fissure with glowing core; q = how far it has run (0..1)
function fissure(x0,y0,x1,y1,seed,q,w,a,col=AM){if(q<=0||a<=0)return;const n=26,pts=[];for(let i=0;i<=n;i++){const u=i/n;if(u>q)break;const j=i&&i<n?(H(i,seed)-.5)*w*1.3+Math.sin(i*1.7+seed)*w*.5:0;pts.push([lerp(x0,x1,u),lerp(y0,y1,u)+j])}
 c.save();c.lineCap='round';c.lineJoin='round';c.strokeStyle=`rgba(20,12,10,${.9*a})`;c.lineWidth=w*1.8;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke();
 c.globalCompositeOperation='lighter';c.shadowColor=col.replace('A',1);c.shadowBlur=18;c.strokeStyle=col.replace('A',a);c.lineWidth=w*.8;c.stroke();c.strokeStyle=`rgba(255,250,235,${a})`;c.lineWidth=w*.3;c.stroke();c.restore();return pts}
function crescent(x,y,r,a0,a1,q,a,col=AZ,th=14){if(a<=0||q<=0)return;add(()=>{const e=lerp(a0,a1,eo(q));c.shadowColor=col.replace('A',1);c.shadowBlur=20;c.fillStyle=col.replace('A',a*.8);c.beginPath();c.arc(x,y,r,a0,e);c.arc(x+Math.cos((a0+e)/2)*th,y+Math.sin((a0+e)/2)*th*.5,r-th,e,a0,true);c.closePath();c.fill();c.strokeStyle=`rgba(255,255,255,${a})`;c.lineWidth=2;c.beginPath();c.arc(x,y,r,a0,e);c.stroke()})}
function pillar(x,y,w,h,a,col=AZ){if(a<=0)return;add(()=>{const g=c.createLinearGradient(0,y-h,0,y);g.addColorStop(0,col.replace('A',0));g.addColorStop(.6,col.replace('A',.6*a));g.addColorStop(1,`rgba(255,255,255,${a})`);c.fillStyle=g;c.fillRect(x-w/2,y-h,w,h);glow(x,y,w*1.6,col,a)})}
function rock(x,y,s,rot,a,seed){if(a<=0)return;c.save();c.translate(x,y);c.rotate(rot);c.globalAlpha=Math.min(1,a);c.fillStyle='#5a4c42';c.beginPath();for(let i=0;i<7;i++){const an=i/7*6.283,r=s*(.7+H(i,seed)*.5);c.lineTo(Math.cos(an)*r,Math.sin(an)*r)}c.closePath();c.fill();c.fillStyle='#7a6a5a';c.beginPath();c.arc(-s*.2,-s*.25,s*.4,0,6.283);c.fill();c.restore()}
function dust(x,y,n,q,seed,col='rgba(150,130,110,A)'){if(q<=0||q>=1)return;for(let i=0;i<n;i++){const an=-Math.PI*H(i,seed),v=30+H(i,seed+1)*90;glow(x+Math.cos(an)*v*q*1.4,y+Math.sin(an)*v*q*.5-10*q,14+20*q,col,.35*(1-q))}}
function stars(a,seed=3){add(()=>{for(let i=0;i<120;i++){const x=H(i,seed)*960,y=H(i,seed+1)*540,s=.6+H(i,seed+2)*1.6;c.fillStyle=`rgba(255,255,255,${a*(.4+.6*H(i,seed+4))})`;c.fillRect(x,y,s,s)}})}
const DO=[
// 1 กระบี่แยกปฐพี — overhead cut, fissure runs to the foes and erupts as a wall of light
{hits:[[1.05,[3],380],[1.2,[1],380],[1.55,[1,3,4],620,1]],draw(t){const up=seg(t,.05,.55),sw=seg(t,.55,.75),run=seg(t,.72,1.25),ers=seg(t,1.3,2.4);
 const hx=P.x+18,hy=P.y-50,ang=lerp(-.4,2.2,ez(sw));if(t<1)swd(hx,hy,ang,70,1,up);
 if(up>0&&sw<1)add(()=>glow(hx+Math.sin(ang)*70,hy-Math.cos(ang)*70,30*up,AZ,.8*up));
 if(sw>0&&sw<1)crescent(hx,hy,74,-1.9,1.1,sw,1-sw*.6);
 const ex=TX+120,ey=TY+30,pts=fissure(P.x+60,P.y+6,ex,ey,7,run,10,1-seg(t,2.4,3));
 if(run>0&&run<1){const x=lerp(P.x+60,ex,run),y=lerp(P.y+6,ey,run);dust(x,y,6,(t*6)%1,Math.floor(t*6));add(()=>glow(x,y,40,AM,.9))}
 if(ers>0&&pts)for(let i=0;i<pts.length;i+=2){const[x,y]=pts[i],k=seg(ers,i/pts.length*.4,i/pts.length*.4+.35),h=180*Math.sin(Math.PI*cl(k));pillar(x,y,22,h,(1-ers)*1.1,i%4?AZ:AM);if(k>0&&k<1)rock(x+(H(i,2)-.5)*40,y-h*.8,6+H(i,3)*6,k*6,1-k,i)}
 return{shake:t>.72&&t<1.3?4:ers>0&&ers<.3?10:0}}},
// 2 กระบี่ทะลวงสามพันลี้ — qi gathers to the tip; one thrust tears a widening tunnel of sword light through the field, then it detonates end to end
{hits:[[.98,ALL,700],[1.35,ALL,350],[1.7,ALL,350]].concat(EN.map(([x],k)=>[2.05+(x-600)/260*.45,[k],1300,1])),draw(t){const gat=seg(t,.05,.85),th=seg(t,.85,1),hold=seg(t,1,1.95),col=seg(t,1.95,2.1),det=seg(t,2.05,2.9);
 const ox=P.x+30,oy=P.y-44,ex=1000,ey=TY-20,ang=Math.atan2(ey-oy,ex-ox),len=Math.hypot(ex-ox,ey-oy),wEnd=150*(1-ez(col));
 const pt=u=>[lerp(ox,ex,u),lerp(oy,ey,u)];
 // gather: streaks converge on the sword tip, a compressed ring
 if(t<1.05){swd(ox-30+18*th,oy+8,Math.PI/2-.12,62,1,gat);add(()=>{for(let i=0;i<26;i++){const an=H(i,1)*6.283,r=(1-((t*1.6+H(i,2))%1))*170*(1-th),x=ox+40+Math.cos(an)*r,y=oy+Math.sin(an)*r*.7;c.strokeStyle=`rgba(170,225,255,${.7*gat})`;c.lineWidth=2;c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(an)*18,y+Math.sin(an)*13);c.stroke()}glow(ox+40,oy,40*gat+20*Math.sin(t*30),AZ,gat);glow(ox+40,oy,14*gat,WH,1)});ring(ox+40,oy,60*(1-gat)+8,AZ,gat,2,1)}
 // the tunnel: a cone of light from tip to the far edge
 if(th>0&&det<1){const reach=ez(th),a=det>0?1-det:1;c.save();c.translate(ox,oy);c.rotate(ang);c.globalCompositeOperation='lighter';
  const g=c.createLinearGradient(0,0,len*reach,0);g.addColorStop(0,`rgba(255,255,255,${a})`);g.addColorStop(.3,`rgba(160,220,255,${.75*a})`);g.addColorStop(1,`rgba(90,150,255,${.25*a})`);c.fillStyle=g;c.beginPath();c.moveTo(0,-6);c.lineTo(len*reach,-wEnd/2*reach);c.lineTo(len*reach,wEnd/2*reach);c.lineTo(0,6);c.closePath();c.fill();
  c.fillStyle=`rgba(255,255,255,${.9*a})`;c.beginPath();c.moveTo(0,-2.5);c.lineTo(len*reach,-wEnd*.08*reach);c.lineTo(len*reach,wEnd*.08*reach);c.lineTo(0,2.5);c.fill();
  // spiral rings travelling down the tunnel
  for(let k=0;k<9;k++){const u=((t*1.4+k/9)%1)*reach,w=6+(wEnd/2-6)*u;c.strokeStyle=`rgba(200,240,255,${.75*a*(1-u*.5)})`;c.lineWidth=2.5;c.beginPath();c.ellipse(len*u,0,w*.22,w,0,0,6.283);c.stroke()}
  // torn air streaks
  for(let k=0;k<30;k++){const u=H(k,3)*reach,s=(H(k,4)-.5)*(6+(wEnd/2)*u)*2.2,run=(t*900+H(k,5)*900)%len;c.strokeStyle=`rgba(230,248,255,${.5*a})`;c.lineWidth=1.2;c.beginPath();c.moveTo(run,s);c.lineTo(run+40+60*u,s);c.stroke()}
  c.restore();
  // ghost sword head flying ahead of the beam
  if(th<1||hold<.3){const[hx,hy]=pt(Math.min(1,ez(th)*1.02));swd(hx-Math.cos(ang)*90,hy-Math.sin(ang)*90,ang+Math.PI/2,120,1-hold*3,1)}
  add(()=>glow(ox+20,oy,70*a,WH,.8*a))}
 // detonation: a chain of bursts running from near to far
 if(det>.5&&det<1){const q=seg(det,.5,1);ring(TX+120,TY,60+eo(q)*420,WH,1-q,8,.4);add(()=>glow(TX+120,TY-40,320*(1-q*.4),AZ,1-q))}if(det>0&&det<1)for(let k=0;k<10;k++){const u=.12+k*.09,q=seg(det,k*.06,k*.06+.45);if(q<=0||q>=1)continue;const[x,y]=pt(u),r=30+eo(q)*(60+u*150);ring(x,y,r,AZ,1-q,5,.9);if(q<.6)pillar(x,y+20,30+u*40,260*Math.sin(q/.6*Math.PI),1-q);ring(x,y,r*.6,WH,1-q,2,.9);add(()=>glow(x,y,r*1.3,AZ,(1-q)*.8));for(let s=0;s<5;s++){const an=H(k,s)*6.283,d=eo(q)*(40+u*60);swd(x+Math.cos(an)*d,y+Math.sin(an)*d*.7,an+Math.PI/2,16,1-q,.6)}}
 return{shake:th>0&&th<1?14:det>0&&det<.6?9:gat>.5&&th<=0?2:0}}},
// 3 เก้ากระบี่ตรึงพิภพ — nine radiant swords fan out like a peacock tail, pin the foes, a twin formation (ground + sky) locks, and heaven's pillar drives down through it
{hits:[[1.35,[0],520],[1.47,[2],520],[1.59,[1],520],[1.71,[4],520],[1.83,[3],520],[3.05,ALL,2400,1],[3.35,ALL,900]],draw(t){const fan=seg(t,.15,.9),link=seg(t,2,2.7),sky=seg(t,2.3,2.95),boom=seg(t,3,3.9),ord=[0,2,1,4,3,0,1,2,3],pin=[],cx=TX,cy=TY+10;
 if(fan>0&&t<2)add(()=>{glow(P.x+10,P.y-90,150*fan,AZ,.35*fan);c.save();c.translate(P.x+10,P.y-70);c.scale(1,.9);c.strokeStyle=`rgba(170,225,255,${.4*fan})`;c.lineWidth=2;c.beginPath();c.arc(0,0,125*eo(fan),-2.8,-.35);c.stroke();c.restore()});
 for(let i=0;i<9;i++){const an=-1.2+i*.3,ox=P.x+10+Math.sin(an)*125*eo(fan),oy=P.y-70-Math.cos(an)*125*eo(fan),lt=1+i*.12,lq=seg(t,lt,lt+.3),k=ord[i],[ex,ey]=EN[k],px=ex+(i>4?(i-6)*16:0)+(i>4?14:-10),py=ey+(i>4?8:4);pin.push([px,py]);
  if(lq<=0){if(fan>0){swd(ox,oy,an,66,fan,1);add(()=>glow(ox+Math.sin(an)*66,oy-Math.cos(an)*66,16*fan,WH,.9*fan))}}
  else if(lq<1){const x=lerp(ox,px,ez(lq)),y=lerp(oy,py-60,ez(lq))-Math.sin(lq*Math.PI)*90,a2=Math.atan2(py-oy,px-ox)+Math.PI/2;add(()=>{c.strokeStyle='rgba(150,215,255,.5)';c.lineWidth=5;c.shadowColor='#9fd8ff';c.shadowBlur=14;c.beginPath();c.moveTo(ox,oy);c.quadraticCurveTo((ox+x)/2,Math.min(oy,y)-70,x,y);c.stroke()});swd(x,y,a2,66,1,1)}
  else if(boom<.5){const st=seg(t,lt+.3,lt+.7);swd(px,py+4,Math.PI+.25*(H(i,1)-.5),66,1-boom*2,1);if(st<1){ring(px,py+4,10+50*eo(st),AZ,1-st,4);pillar(px,py+4,14,120*(1-st),1-st);dust(px,py,6,st,i)}add(()=>glow(px,py,30,AZ,.5*(1-boom*2)))}}
 // ground formation
 if(link>0&&boom<1){const a=1-boom;add(()=>{c.save();c.translate(cx,cy);c.scale(1,.38);c.rotate(t*.6);c.strokeStyle=`rgba(150,215,255,${a})`;c.shadowColor='#8fd8ff';c.shadowBlur=18;c.lineWidth=3.5;c.beginPath();for(let i=0;i<=9*link;i++){const an=i*4*6.283/9;c.lineTo(Math.cos(an)*190,Math.sin(an)*190)}c.stroke();
   for(const r of[200,230,262]){c.lineWidth=r===230?1.5:3;c.setLineDash(r===230?[12,10]:[]);c.beginPath();c.arc(0,0,r,0,6.283*link);c.stroke()}c.setLineDash([]);c.restore();
   for(let i=0;i<9;i++){const an=t*.6+i*6.283/9;glyph('天地玄黃宇宙洪荒釘'[i],cx+Math.cos(an)*246,cy+Math.sin(an)*246*.38,20,link*a,'#bfe6ff')}
   for(const[px,py]of pin){c.strokeStyle=`rgba(180,230,255,${.6*link*a})`;c.lineWidth=2;c.beginPath();c.moveTo(px,py);c.lineTo(cx,cy);c.stroke()}})}
 // sky mirror formation descending
 if(sky>0&&boom<1){const a=(1-boom)*sky,sy=lerp(-40,120,ez(sky));add(()=>{c.save();c.translate(cx,sy);c.scale(1,.3);c.rotate(-t*.8);c.strokeStyle=`rgba(200,235,255,${a})`;c.shadowColor='#bfe6ff';c.shadowBlur=20;c.lineWidth=4;c.beginPath();for(let i=0;i<=9;i++){const an=i*4*6.283/9;c.lineTo(Math.cos(an)*240,Math.sin(an)*240)}c.stroke();c.beginPath();c.arc(0,0,260,0,6.283);c.stroke();c.restore();glow(cx,sy,200,AZ,.5*a)})}
 // heaven's pillar + nine pillars
 if(boom>0&&boom<1){const w=lerp(40,190,eo(seg(boom,0,.3)))*(1-seg(boom,.6,1));pillar(cx,cy,w,cy+60,1.2*(1-boom));add(()=>{c.fillStyle=`rgba(240,250,255,${.9*(1-seg(boom,0,.25))})`;c.fillRect(cx-w/4,-40,w/2,cy+40)});
  for(const[px,py]of pin)pillar(px,py,30,420*eo(boom),1-boom);ring(cx,cy,60+eo(boom)*420,WH,1-boom,7);ring(cx,cy,30+eo(boom)*300,AZ,1-boom,4);add(()=>glow(cx,cy-60,320*(1-boom*.5),AZ,1-boom));
  for(let k=0;k<12;k++){const q=seg(boom,.1,.9);if(q<1)rock(cx+(H(k,1)-.5)*200*eo(q)*2,cy-180*Math.sin(q*Math.PI)*(0.6+H(k,2)),5+H(k,3)*8,q*6,1-q,k)}}
 return{dark:.35*link*(1-boom),shake:boom>0&&boom<.35?20:t>1.3&&t<1.9?4:sky>0&&boom<=0?3:0}}},
// 4 คลื่นกระบี่ผ่าพิภพ — a two-handed forward cut; the crescent tears free and ploughs ahead as a towering sword wave, a second wave crosses it, and both detonate at the far edge
{hits:EN.map(([x],k)=>[.85+(x-300)/560*1.1,[k],1100]).concat(EN.map(([x],k)=>[1.25+(x-300)/600*1,[k],1100]),[[2.35,ALL,2800,1]]),draw(t){const st=seg(t,.05,.55),cut=seg(t,.55,.72),w1=seg(t,.7,2.05),w2=seg(t,1.1,2.25),end=seg(t,2.25,3.1);
 const gy=P.y+20,X0=P.x+60,XE=1010;
 // stance: ground lines converge into the blade
 if(t<.75){swd(P.x+18,P.y-46,lerp(-.9,-1.6,st)+(cut>0?lerp(0,3.1,ez(cut)):0),78,1,st);add(()=>{for(let i=0;i<14;i++){const q=(t*2+H(i,1))%1,x=lerp(P.x-160+H(i,2)*320,P.x+18,q),y=lerp(gy+60*(H(i,3)-.3),P.y-60,q);glow(x,y,6,AZ,st*(1-q))}glow(P.x+18,P.y-110,50*st,WH,st)})}
 if(cut>0&&cut<1)crescent(P.x+20,P.y-40,90,-2.2,1.4,cut,1,WH,22);
 // a forward sword wave: tall crescent of light ploughing a trench, rocks flung to both sides
 const wave=(q,sc,col,seed)=>{if(q<=0||q>=1.0001)return;const x=lerp(X0,XE,ez(q)),h=(110+170*q)*sc,a=q>.9?(1-q)/.1:1;
  {const ta=(1-end)*.95;c.save();c.fillStyle=`rgba(15,10,8,${.85*ta})`;c.fillRect(X0,gy-7*sc,x-X0,14*sc);c.globalCompositeOperation='lighter';const tg=c.createLinearGradient(0,gy-7*sc,0,gy+7*sc);tg.addColorStop(0,'rgba(255,150,60,0)');tg.addColorStop(.5,`rgba(255,220,150,${ta})`);tg.addColorStop(1,'rgba(255,150,60,0)');c.fillStyle=tg;c.fillRect(X0,gy-7*sc,x-X0,14*sc);c.restore()}
  add(()=>{c.save();c.translate(x,gy-h*.45);const g=c.createLinearGradient(-60,0,30,0);g.addColorStop(0,col.replace('A',0));g.addColorStop(.7,col.replace('A',.6*a));g.addColorStop(1,`rgba(255,255,255,${a})`);c.fillStyle=g;c.shadowColor=col.replace('A',1);c.shadowBlur=30;
   c.beginPath();c.moveTo(-10,-h*.6);c.quadraticCurveTo(40,0,-10,h*.6);c.quadraticCurveTo(6,0,-10,-h*.6);c.fill();c.strokeStyle=`rgba(255,255,255,${a})`;c.lineWidth=3;c.beginPath();c.moveTo(-10,-h*.6);c.quadraticCurveTo(40,0,-10,h*.6);c.stroke();
   for(let k=0;k<4;k++){c.strokeStyle=col.replace('A',.5*a);c.lineWidth=2;c.beginPath();c.ellipse(-30-k*28,0,10+k*2,h*(.5-k*.08),0,0,6.283);c.stroke()}c.restore();
   for(let k=0;k<20;k++){const s=(H(k,seed)-.5)*h,trail=((t*700+H(k,seed+1)*300)%300);c.strokeStyle=`rgba(220,240,255,${.45*a})`;c.lineWidth=1.5;c.beginPath();c.moveTo(x-trail,gy-h*.45+s);c.lineTo(x-trail-50,gy-h*.45+s);c.stroke()}glow(x,gy-h*.4,h*.9,col,.45*a)});
  for(let k=0;k<6;k++){const side=k%2?1:-1,q2=(t*3+H(k,seed+3))%1;rock(x-20-q2*60,gy+side*q2*40-Math.sin(q2*Math.PI)*90,4+H(k,seed+4)*7,q2*8,a*(1-q2),k+seed)}
  dust(x,gy,6,(t*4)%1,Math.floor(t*4)+seed)};
 wave(w1,1,AZ,3);wave(w2,1.25,'rgba(200,170,255,A)',9);
 if(end>0&&end<1){const x=XE-60;ring(x,TY,40+eo(end)*500,WH,1-end,9,.6);ring(x,TY,20+eo(end)*320,AZ,1-end,4,.6);add(()=>{glow(x,TY-60,380*(1-end*.4),AZ,1-end);full(`rgba(240,248,255,${.7*(1-seg(end,0,.25))})`)});for(let i=0;i<40;i++){const an=Math.PI+(H(i,1)-.5)*2.6,d=eo(end)*(100+H(i,2)*400);swd(x+Math.cos(an)*d,TY-60+Math.sin(an)*d*.6,an+Math.PI/2,26,1-end,1)}}
 return{shake:cut>0&&cut<1?10:(w1>0&&w1<1)||(w2>0&&w2<1)?9:end>0&&end<.35?22:0}}},
// 5 กระบี่ตัดมิติ — the cultivator vanishes; space around the foes is slit open again and again, three great cuts shear the world out of alignment, a figure behind them sheathes the blade, and every rift snaps shut
{hits:[[.9,ALL,350],[1.2,ALL,350],[1.5,ALL,350],[1.8,ALL,350],[2.35,ALL,1600],[3.55,ALL,6400,1]],draw(t){const go=seg(t,.25,.5),small=seg(t,.6,2.1),big=seg(t,2.15,2.5),sh=seg(t,2.6,3.45),snap=seg(t,3.45,3.6),boom=seg(t,3.55,4.6),cx=TX,cy=TY-30;
 const VO='rgba(190,120,255,A)';
 // rift: lens-shaped slit of void with stars and glowing lips
 const rift=(x,y,an,len,op,a,seed,th=.09)=>{if(op<=0||a<=0)return;const w=Math.min(len*th,34)*op;c.save();c.translate(x,y);c.rotate(an);c.beginPath();c.moveTo(-len/2,0);c.quadraticCurveTo(0,-w*2,len/2,0);c.quadraticCurveTo(0,w*2,-len/2,0);c.closePath();c.save();c.clip();c.fillStyle='#030108';c.fillRect(-len/2,-w*2,len,w*4);c.globalCompositeOperation='lighter';
   for(let i=0;i<18;i++){c.fillStyle=`rgba(255,255,255,${a*(.4+.6*H(i,seed))})`;c.fillRect((H(i,seed+1)-.5)*len,(H(i,seed+2)-.5)*w*2,1.6,1.6)}const g=c.createLinearGradient(-len/2,0,len/2,0);g.addColorStop(0,'rgba(120,60,255,0)');g.addColorStop(.5,`rgba(200,120,255,${.5*a})`);g.addColorStop(1,'rgba(90,160,255,0)');c.fillStyle=g;c.fillRect(-len/2,-w*2,len,w*4);c.restore();
   c.globalCompositeOperation='lighter';c.shadowColor='#d0a0ff';c.shadowBlur=16;c.strokeStyle=`rgba(245,230,255,${a})`;c.lineWidth=2;c.stroke();c.restore()};
 // vanish: afterimages streak from the player into the foes
 if(go>0&&go<1)add(()=>{for(let k=0;k<6;k++){const q=Math.max(0,go-k*.08),x=lerp(P.x,cx-60,ez(q)),y=lerp(P.y,cy+40,ez(q));c.fillStyle=`rgba(210,190,255,${.4*(1-k/6)*(1-go)})`;c.beginPath();c.ellipse(x,y-26,12,28,0,0,6.283);c.fill()}c.strokeStyle=`rgba(255,255,255,${1-go})`;c.lineWidth=3;c.beginPath();c.moveTo(P.x,P.y-30);c.lineTo(lerp(P.x,cx-60,ez(go)),cy+10);c.stroke()});
 const dk=.55*Math.max(seg(t,.3,.8),0)*(1-seg(boom,.2,1));
 // dozens of small slits flicker open around the foes
 const NS=16,SL=[];for(let i=0;i<NS;i++){const k=i%5,[ex,ey]=EN[k],ap=.6+i*.09;SL.push([ex+(H(i,1)-.5)*120,ey-40+(H(i,2)-.5)*90,(H(i,3)-.5)*2.6,70+H(i,4)*80,ap,i])}
 for(const[x,y,an,len,ap,i]of SL){const q=seg(t,ap,ap+.12),open=snap>0?1-ez(snap):eo(seg(t,ap+.08,ap+.4));if(q<=0)continue;if(q<1)add(()=>{c.strokeStyle='rgba(255,255,255,1)';c.lineWidth=2.5;c.beginPath();c.moveTo(x-Math.cos(an)*len/2,y-Math.sin(an)*len/2);c.lineTo(x-Math.cos(an)*len/2+Math.cos(an)*len*q,y-Math.sin(an)*len/2+Math.sin(an)*len*q);c.stroke()});rift(x,y,an,len,open,1-seg(boom,0,.2),i*3)}
 // three great cuts across the whole group shear space out of alignment
 const BC=[[-.32,0],[.26,1],[-.05,2]];
 if(big>0&&boom<.3){if(!DO[4]._snap||t<DO[4]._st)DO[4]._snap=snapC();DO[4]._st=t;const S=DO[4]._snap,M=TM();
  for(const[an,j]of BC){const q=seg(big,j*.3,j*.3+.25);if(q<=0)continue;const off=(snap>0?1-ez(snap):1)*16*eo(q),nx=-Math.sin(an),ny=Math.cos(an),bx=cx,by=cy+20+(j-1)*30;
   c.save();c.beginPath();c.moveTo(bx-Math.cos(an)*700,by-Math.sin(an)*700);c.lineTo(bx+Math.cos(an)*700,by+Math.sin(an)*700);c.lineTo(bx+Math.cos(an)*700+nx*700,by+Math.sin(an)*700+ny*700);c.lineTo(bx-Math.cos(an)*700+nx*700,by-Math.sin(an)*700+ny*700);c.closePath();c.clip();c.setTransform(1,0,0,1,0,0);c.drawImage(S,M.a*Math.cos(an)*off,M.d*(Math.sin(an)*off+off*.3));c.restore();
   rift(bx,by,an,900*eo(q),snap>0?1-ez(snap):1,1,40+j,.03)}}
 // the swordsman behind them sheathes the blade
 if(sh>0&&boom<.5){const a=Math.min(1,sh*3)*(1-seg(boom,0,.5)),gx=900,gy=400;add(()=>{glow(gx,gy-40,70,VO,.5*a)});c.save();c.globalAlpha=a;c.translate(gx,gy);c.scale(-1,1);c.fillStyle='#e9e1cc';c.beginPath();c.moveTo(-17,0);c.quadraticCurveTo(-13,-30,-8,-44);c.lineTo(8,-44);c.quadraticCurveTo(13,-30,17,0);c.closePath();c.fill();c.fillStyle='#f0d2b0';c.beginPath();c.arc(0,-52,8,0,6.283);c.fill();c.fillStyle='#1a1414';c.beginPath();c.arc(0,-55,8.5,3.3,6.1);c.fill();c.restore();
  swd(gx-14,gy-24,lerp(-2.2,-1.75,ez(sh)),lerp(64,4,ez(seg(sh,.55,1))),a,.8,'rgba(200,150,255,1)');if(snap>0&&snap<1)add(()=>{glow(gx-14,gy-24,40,WH,1-snap);c.font='900 30px "Noto Serif TC",serif';c.fillStyle=`rgba(255,255,255,${1-snap})`;c.textAlign='center';c.fillText('鏘',gx-40,gy-80)})}
 if(snap>0&&snap<1)add(()=>{full(`rgba(10,0,20,${.5*(1-snap)})`)});
 // implosion -> explosion of folded space
 if(boom>0&&boom<1){const imp=seg(boom,0,.25),ex=seg(boom,.2,1);if(imp<1)add(()=>{glow(cx,cy,200*(1-imp)+20,VO,1);ring(cx,cy,260*(1-imp),WH,imp,6,.5)});
  if(ex>0){ring(cx,cy,40+eo(ex)*620,VO,1-ex,12,.45);ring(cx,cy,20+eo(ex)*420,WH,1-ex,5,.45);add(()=>{glow(cx,cy,420*(1-ex*.4),VO,1-ex);full(`rgba(250,240,255,${.85*(1-seg(ex,0,.2))})`)});
   for(let i=0;i<30;i++){const an=H(i,5)*6.283,d=eo(ex)*(80+H(i,6)*420);rift(cx+Math.cos(an)*d,cy+Math.sin(an)*d*.6,an,40+H(i,7)*40,.6,1-ex,60+i)}}}
 return{dark:dk,shake:big>0&&big<1?10:snap>0&&boom<.35?24:small>0&&small<1?3:0}}},
// 6 กระบี่ตัดขอบฟ้า — darkness, a slow draw, one flash: the horizon is cut; the upper world slides and tilts away over a rift of nebula and stars, then slams shut
{hits:[[1.42,ALL,5200,1],[3.75,ALL,2600]],draw(t){const draw0=seg(t,.1,1.3),cut=seg(t,1.3,1.44),slide=seg(t,1.46,2.7),close=seg(t,3.45,3.75),flash=seg(t,3.72,4.6),Y=TY-70;
 const dark=.6*eo(draw0)*(1-flash);
 if(t<1.44){const gx=P.x+28,gy=P.y-32;swd(gx-14*draw0,gy,1.4,72,1,draw0);add(()=>{const sx=gx+64*draw0;glow(sx,gy-10,40*draw0,'rgba(200,170,255,A)',draw0);c.strokeStyle=`rgba(255,255,255,${draw0})`;c.lineWidth=1.5;c.beginPath();c.moveTo(sx-60*draw0,gy-10);c.lineTo(sx+60*draw0,gy-10);c.moveTo(sx,gy-40*draw0);c.lineTo(sx,gy+20*draw0);c.stroke()});
  add(()=>{for(let i=0;i<40;i++){const x=H(i,1)*960,y=(H(i,2)*540+t*30*(1-draw0))%540;c.fillStyle=`rgba(220,210,255,${.5*draw0})`;c.fillRect(x,y,2,2)}})}
 if(cut>0&&close<1){const op=close>0?1-ez(close):1,gap=op*46*eo(slide),sh=130*eo(slide)*op,tl=-.035*eo(slide)*op,x2=lerp(-20,1000,cut);const XR0=sxr();const xs0=Math.min(-20,XR0[0]),xs1=Math.max(1000,XR0[1]);
  const[xL,xR]=sxr();if(slide>0){const M=TM(),W=c.canvas.width,dY=Math.max(1,M.f+M.d*Y);c.save();c.setTransform(1,0,0,1,0,0);c.beginPath();c.rect(0,0,W,dY);c.clip();c.translate(W/2,dY);c.rotate(tl*Math.sign(M.a));c.translate(-W/2,-dY);c.drawImage(c.canvas,0,0,W,dY,M.a*sh,-M.d*gap,W,dY);c.restore();
   c.save();c.beginPath();c.moveTo(xL,Y-gap+Math.tan(tl)*(xL-480));c.lineTo(xR,Y-gap+Math.tan(tl)*(xR-480));c.lineTo(xR,Y+gap*.6);c.lineTo(xL,Y+gap*.6);c.closePath();c.clip();c.fillStyle='#05030c';c.fillRect(xL,Y-gap*2-40,xR-xL,gap*3+80);
    add(()=>{for(let k=0;k<5;k++){const x=((k*230+t*60)%1200)-120;glow(x,Y-gap*.2,90,k%2?'rgba(170,110,255,A)':'rgba(90,170,255,A)',.6)}const g=c.createLinearGradient(xL,0,xR,0);g.addColorStop(0,'rgba(255,120,200,.15)');g.addColorStop(.5,'rgba(190,140,255,.35)');g.addColorStop(1,'rgba(110,200,255,.15)');c.fillStyle=g;c.fillRect(xL,Y-gap*2,xR-xL,gap*3)});stars(1,9);stars(.7,21);c.restore();
   add(()=>{c.shadowColor='#d8b8ff';c.shadowBlur=24;c.strokeStyle=`rgba(255,255,255,${op})`;c.lineWidth=2.5;c.beginPath();c.moveTo(xL,Y-gap+Math.tan(tl)*(xL-480));c.lineTo(xR,Y-gap+Math.tan(tl)*(xR-480));c.moveTo(xL,Y+gap*.6);c.lineTo(xR,Y+gap*.6);c.stroke()});
   for(let k=0;k<16;k++){const q=seg(slide,H(k,3)*.5,H(k,3)*.5+.5);if(q>0&&q<1)rock(H(k,4)*960,Y-gap+q*q*gap*1.4,3+H(k,5)*6,q*6,op*(1-q),k)}}
  // the slash itself: a full-width flat crescent of light
  add(()=>{const a=cut<1?1:Math.max(0,1-slide*2);c.shadowColor='#e0c8ff';c.shadowBlur=40;const g=c.createLinearGradient(0,0,960,0);g.addColorStop(0,`rgba(200,160,255,${a*.2})`);g.addColorStop(.5,`rgba(255,255,255,${a})`);g.addColorStop(1,`rgba(200,160,255,${a*.2})`);c.fillStyle=g;const xx=lerp(xs0,xs1,cut);c.beginPath();c.moveTo(xs0,Y);c.quadraticCurveTo(480,Y-36,xx,Y);c.quadraticCurveTo(480,Y-8,xs0,Y);c.fill();if(cut<1)glow(lerp(xs0,xs1,cut),Y,120,WH,1)})}
 if(slide>0&&slide<1)for(let i=0;i<5;i++)crescent(EN[i][0],EN[i][1]-30,64,-2.7,-.5,seg(slide,i*.07,i*.07+.4),1-slide,VI,9);
 if(close>0&&flash<1){const q=flash;add(()=>{full(`rgba(250,245,255,${.85*(1-q)})`)});ring(480,Y,40+eo(q)*700,VI,1-q,9,.1);ring(480,Y,eo(q)*500,WH,1-q,4,.1)}
 return{dark,shake:cut>0&&cut<1?22:close>.8&&flash<.3?18:slide>0&&slide<.4?6:0}}},
// 7 ทลายพิภพ — the world sword: blades rise from the land, fuse into one colossus, impale the field; the ground webs with cracks, lifts, and shatters like glass
{hits:[[3.95,ALL,9000,1],[4.6,ALL,3000],[5.1,ALL,3000],[6.05,ALL,6000],[7.35,ALL,22000,1]],draw(t){const dk=seg(t,0,1),rise=seg(t,.4,2.6),fuse=seg(t,1.8,3.4),plunge=seg(t,3.55,3.92),web=seg(t,3.92,5.3),lift=seg(t,4.6,5.8),shat=seg(t,5.9,7.2),voidq=seg(t,6.2,7.3),nova=seg(t,7.3,8.2),back=seg(t,8.2,9.2),cx=TX-20,cy=TY+20,L=420;
 // risers: swords lifting off the whole ground and streaming to the forming blade
 if(rise>0&&fuse<1)for(let i=0;i<110;i++){const sx0=H(i,1)*960,sy0=270+H(i,2)*270,q=seg(rise,H(i,3)*.6,H(i,3)*.6+.4),f=seg(fuse,H(i,4)*.5,H(i,4)*.5+.5),tx=cx+(H(i,5)-.5)*40,ty=60+H(i,6)*L*.8;
  if(q<=0)continue;const x=lerp(sx0,tx,ez(f)),y=lerp(sy0-60*eo(q),ty,ez(f));add(()=>{c.strokeStyle=`rgba(255,120,140,${.35*(1-f)})`;c.lineWidth=2;c.beginPath();c.moveTo(x,y+30);c.lineTo(x,y+6);c.stroke()});swd(x,y,f>0?Math.PI*ez(f):0,30,1-f*.6,1,'rgba(255,90,110,1)')}
 if(rise>0&&plunge<1){const a=Math.min(rise,1-plunge);add(()=>{const g=c.createLinearGradient(0,260,0,540);g.addColorStop(0,'rgba(255,40,70,0)');g.addColorStop(1,`rgba(255,60,80,${.35*a})`);c.fillStyle=g;c.fillRect(0,260,960,280);c.save();c.translate(cx,90);c.scale(1,.3);for(let k=0;k<4;k++){c.strokeStyle=`rgba(255,110,130,${.5*a})`;c.lineWidth=3;c.beginPath();c.arc(0,0,120+k*70,t*(1+k*.3)+k,t*(1+k*.3)+k+3.5);c.stroke()}c.restore();glow(cx,90,260*a,RD,.4*a)})}
 const blade=eo(fuse);if(blade>0&&nova<1){const L2=380,hy=lerp(cy-200-L2,cy+30-L2,ez(plunge));c.save();c.globalAlpha=1-shat*.7;add(()=>glow(cx,hy+L2*.5*blade,230*blade*(1+.08*Math.sin(t*9)),RD,.35*blade));swd(cx,hy,Math.PI,L2*blade,1,1,'rgba(255,60,90,1)');for(let k=0;k<5;k++)glyph('破天滅地斬'[k],cx,hy+L2*blade*(.22+k*.13),24,blade*(1-shat),'#ffb0c0');c.restore();if(plunge<1)add(()=>glow(cx,hy+L2,120*blade,RD,.6*blade))}
 // impact flash + crack web over the whole ground
 if(plunge>=1&&back<1){const a=1-back;for(let k=0;k<14;k++){const an=k/14*6.283+H(k,8)*.3,len=(220+H(k,9)*420)*eo(web);fissure(cx,cy,cx+Math.cos(an)*len,cy+Math.sin(an)*len*.42,k*7,1,9-k%3*2,a,k%2?RD:AM)}
  for(let r=1;r<=3;r++){const rr=r*120*eo(seg(web,.2+r*.15,.6+r*.15));if(rr>0){c.save();c.strokeStyle=`rgba(255,120,90,${.7*a})`;c.lineWidth=3;c.globalCompositeOperation='lighter';c.beginPath();for(let k=0;k<=24;k++){const an=k/24*6.283,j=(H(k,r)-.5)*20;c.lineTo(cx+Math.cos(an)*(rr+j),cy+Math.sin(an)*(rr+j)*.42)}c.stroke();c.restore()}}
  if(web<.4)add(()=>{full(`rgba(255,240,240,${.9*(1-web/.4)})`)})}
 // glass shatter: snapshot the frame, cut into shards that fly apart over the void
 if(shat>0&&back<1){if(!DO[6]._snap||t<DO[6]._st)DO[6]._snap=snapC();DO[6]._st=t;const S=DO[6]._snap,ST=S.T,[xL,xR,yT,yB]=sxr();
  full('#020104');stars(voidq,11);add(()=>{c.save();c.translate(cx,cy-120);c.scale(1,.55);for(let arm=0;arm<3;arm++)for(let k=0;k<60;k++){const u=k/60,an=arm*2.094+u*5-t*.8,r=u*360*voidq;glow(Math.cos(an)*r,Math.sin(an)*r,26*(1-u*.6),u<.3?'rgba(255,220,230,A)':'rgba(255,70,100,A)',.22*voidq*(1-u))}c.restore()});add(()=>{glow(cx,cy-120,420*voidq,RD,.35*voidq);glow(cx,cy-120,200*voidq,'rgba(255,220,230,A)',.4*voidq)});
  const g0x=Math.floor(xL/80)*80,g0y=Math.floor(yT/80)*80,C=Math.ceil((xR-g0x)/80),R=Math.ceil((yB-g0y)/80);for(let i=0;i<C;i++)for(let j=0;j<R;j++)for(const tri of[0,1]){const x0=g0x+i*80,y0=g0y+j*80,k=(i*13+j*7+tri)|0,ox=x0+40-cx,oy=y0+40-cy,d=Math.hypot(ox,oy)||1,del=d/900*.35,q=ez(seg(shat,del,del+.65))*(1-ez(back)),mx=ox/d*q*(180+H(k,1)*220),my=oy/d*q*(120+H(k,2)*160)-q*60*H(k,3),rot=q*(H(k,4)-.5)*2.4;
   c.save();c.globalAlpha=1-q*.5;c.translate(x0+40+mx,y0+40+my);c.rotate(rot);c.translate(-x0-40,-y0-40);c.beginPath();if(tri){c.moveTo(x0,y0);c.lineTo(x0+80,y0);c.lineTo(x0+80,y0+80)}else{c.moveTo(x0,y0);c.lineTo(x0,y0+80);c.lineTo(x0+80,y0+80)}c.closePath();c.clip();if(ST.a<0){c.translate(2*x0+80,0);c.scale(-1,1)}c.drawImage(S,ST.e+ST.a*x0,ST.f+ST.d*y0,ST.a*80,ST.d*80,x0,y0,80,80);c.globalCompositeOperation='lighter';c.shadowColor='#ff6080';c.shadowBlur=10*q;c.strokeStyle=`rgba(255,190,205,${q})`;c.lineWidth=2;c.stroke();c.restore()}}
 if(nova>0&&nova<1){ring(cx,cy-80,40+eo(nova)*700,RD,1-nova,10,.5);ring(cx,cy-80,eo(nova)*500,WH,1-nova,4,.5);glyph('破',cx,cy-120,120+nova*200,1-nova,'#ff6080')}
 if(back>0&&back<1)add(()=>{full(`rgba(255,235,240,${Math.sin(back*Math.PI)*.85})`)});
 return{dark:.7*dk*(1-back),lift:.18*eo(lift)*(1-back),shake:plunge>.95&&web<.25?24:shat>0&&shat<.3?12:nova>0&&nova<.3?20:rise>0&&fuse<1?2:0}}}];
return{SK,DO,P,TX,TY,EN,VW,VH,setCtx(x){c=x}}})();
