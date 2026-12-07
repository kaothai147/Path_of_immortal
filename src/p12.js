
// ── คัมภีร์เนตรโลหิตหลุดพ้น: secret manual from the blood-eye rift. Grows from ล้ำค่า (3) to เหนือดาราจักร (11), unlocking seven skills.
const BMX=(()=>{let c=null,cv=null;const VW=960,VH=540,P={x:250,y:370},EN=[[640,330],[720,385],[800,335],[690,440],[830,430]];let SPS=2.6;const IMG={h0:null};
const SK=[
 {n:'เนตรโลหิตจ้องมอง',g:'ล้ำค่า',c:'#c39bff',T:3.2,d:'ดวงตาแดงลืมขึ้นตรงหน้า ยิงลำแสงแดงขอบดำเป็นเส้นตรงทะลุศัตรูทั้งแถว'},
 {n:'จันทร์เสี้ยวโลหิต',g:'ตำนาน',c:'#ffc04d',T:4,d:'ฟันจันทร์เสี้ยวสีเลือด 3 ระลอกโค้งพุ่งเข้าหาศัตรู แล้วจันทร์เสี้ยวยักษ์ร่วงจากฟ้าฟันไขว้เป็นกากบาท'},
 {n:'บัวโลหิตบานสะพรั่ง',g:'เซียน',c:'#ff7a6b',T:3.8,d:'บัวโลหิตผลิบานใต้เท้าศัตรู กลีบซ้อนสามชั้นหมุนแล้วระเบิดเป็นเสาแสง กลีบร่วงเป็นใบมีด'},
 {n:'โซ่ตรวนเนตรนรก',g:'เทพ',c:'#ff5fd0',T:3.8,d:'ดวงตาเปิดใต้พื้น โซ่แดงพุ่งออกมามัดศัตรู ดึงรั้งแล้วบีบจนแตกเป็นเปลวไฟดำแดง'},
 {n:'เนตรพันดวง',g:'บรรพกาล',c:'#fff7a8',T:4.4,d:'ฟ้ามืดลง ดวงตานับร้อยลืมขึ้นทั่วฟ้า สาดลำแสงลงมาเป็นห่าฝน ปิดท้ายด้วยเนตรใหญ่ยิงลำแสงหลัก'},
 {n:'ดาราจักรโลหิตกลืนกิน',g:'ดาราจักร',c:'#b48cff',T:7,d:'ดาราจักรสีเลือดก่อตัวเหนือสนาม ดูดศัตรูเข้าใจกลาง แล้วยุบตัวเป็นหลุมดำ จานพลังร้อนแรงหมุนรอบ ลำพลังพุ่งทะลุฟ้า กลืนทุกสิ่งก่อนระเบิดครั้งสุดท้าย'},
 {n:'หลุดพ้น · เนตรสวรรค์ดับสูญ',g:'เหนือดาราจักร',c:'#ff3a50',T:9.6,d:'ร่างธรรมเนตรโลหิตผงาดขึ้นหลังผู้ใช้ ฟ้าแตกร้าวเผยห้วงจักรวาลและเนตรสวรรค์ ลำแสงนับสิบสาดลงมา ฟันมิติขาดสามดาบ แล้วโลกทั้งใบแตกเป็นเสี่ยงก่อนประสานคืน'}];
const H=(i,k=0)=>{const h=Math.sin(i*12.9898+k*78.233)*43758.5453;return h-Math.floor(h)};
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ez=q=>{q=cl(q);return q*q*(3-2*q)},eo=q=>1-Math.pow(1-cl(q),3),lerp=(a,b,q)=>a+(b-a)*q,seg=(t,a,b)=>cl((t-a)/(b-a));
function glow(x,y,r,col,a){if(r<=0||a<=0)return;const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col.replace('A',a));g.addColorStop(1,col.replace('A',0));c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)}
const RED='rgba(255,40,60,A)',HOT='rgba(255,200,205,A)',WHITE='rgba(255,255,255,A)',DARK='rgba(10,0,4,A)';
function add(f){c.save();c.globalCompositeOperation='lighter';f();c.restore()}
function almond(x,y,w,h){c.beginPath();c.moveTo(x-w,y);c.bezierCurveTo(x-w*.45,y-h*1.35,x+w*.45,y-h*1.35,x+w,y);c.bezierCurveTo(x+w*.45,y+h*1.35,x-w*.45,y+h*1.35,x-w,y);c.closePath()}
function eye(x,y,w,o,t,a=1,look=0){if(o<.02)return;c.save();c.globalAlpha=a;c.fillStyle='rgba(14,0,5,.95)';almond(x,y,w*1.35,w*.5);c.fill();c.strokeStyle='#ff3a50';c.lineWidth=Math.max(1,w*.06);c.stroke();
 almond(x,y,w,w*.42*o);const sg=c.createRadialGradient(x,y,0,x,y,w);sg.addColorStop(0,'#fff4ee');sg.addColorStop(1,'#d07080');c.fillStyle=sg;c.fill();c.save();c.clip();const ir=w*.38,ix=x+look*w*.25;
 const ig=c.createRadialGradient(ix,y,0,ix,y,ir);ig.addColorStop(0,'#ffe0e6');ig.addColorStop(.3,'#ff2a40');ig.addColorStop(.75,'#7a0614');ig.addColorStop(1,'#200004');c.fillStyle=ig;c.beginPath();c.arc(ix,y,ir,0,6.283);c.fill();c.restore();
 add(()=>{glow(ix,y,ir*2.2,RED,.8*a);c.fillStyle=`rgba(255,240,240,${.9*a})`;c.beginPath();for(let i=0;i<8;i++){const an=i*.785+t*1.5,r=i%2?ir*.12:ir*.55;c.lineTo(ix+Math.cos(an)*r,y+Math.sin(an)*r)}c.closePath();c.fill()});c.restore()}
// red beam with black sheath and hot centre, round ends
function beam(x1,y1,x2,y2,w,a){if(w<=0||a<=0)return;const L=Math.hypot(x2-x1,y2-y1),an=Math.atan2(y2-y1,x2-x1);c.save();c.translate(x1,y1);c.rotate(an);c.lineCap='round';
 const ln=(lw,col,op)=>{c.globalCompositeOperation=op;c.strokeStyle=col;c.lineWidth=lw;c.beginPath();c.moveTo(0,0);c.lineTo(L,0);c.stroke()};
 ln(w*6,`rgba(255,20,40,${.12*a})`,'lighter');ln(w*3.6,`rgba(255,20,40,${.18*a})`,'lighter');ln(w*2.8,`rgba(4,0,2,${a})`,'source-over');ln(w*1.9,`rgba(150,0,18,${a})`,'source-over');ln(w*1.5,`rgba(255,30,50,${a})`,'lighter');ln(w*.6,`rgba(255,160,170,${a})`,'lighter');ln(w*.22,`rgba(255,245,245,${a})`,'lighter');c.restore()}
function ring(x,y,r,col,a,lw,sq=.38){if(a<=0)return;c.save();c.globalCompositeOperation='lighter';c.strokeStyle=col.replace('A',a);c.lineWidth=lw;c.beginPath();c.ellipse(x,y,r,r*sq,0,0,6.283);c.stroke();c.restore()}
function bolt(x1,y1,x2,y2,seed,jit,col,lw){const n=12;c.beginPath();c.moveTo(x1,y1);for(let i=1;i<n;i++){const q=i/n;c.lineTo(lerp(x1,x2,q)+(H(i,seed)-.5)*jit,lerp(y1,y2,q)+(H(i,seed+1)-.5)*jit)}c.lineTo(x2,y2);c.strokeStyle=col;c.lineWidth=lw;c.stroke()}
const fmt=n=>Math.round(n).toLocaleString('en-US');
const ALL=[0,1,2,3,4];
const DO=[
// 1 เนตรโลหิตจ้องมอง
{hits:[[1.0,ALL,1240],[1.25,ALL,1310],[1.5,ALL,1280],[1.75,ALL,2860,1]],draw(t){const ex=P.x+70,ey=P.y-40,o=eo(seg(t,.1,.7)),fire=seg(t,.9,1.0)*(1-seg(t,1.9,2.3)),ch=seg(t,.5,.95);
 add(()=>{for(let i=0;i<10;i++){const an=i*.628+t*2,r=60*(1-((t*1.6+i*.1)%1))*ch;glow(ex+Math.cos(an)*r,ey+Math.sin(an)*r*.6,6,RED,.8*ch*(1-fire))}});
 // sigil rings behind the eye
 c.save();c.translate(ex,ey);c.rotate(t*.8);c.strokeStyle=`rgba(255,60,80,${.6*o})`;c.lineWidth=1.5;c.beginPath();c.arc(0,0,44*o,0,6.283);c.stroke();c.setLineDash([6,5]);c.beginPath();c.arc(0,0,36*o,0,6.283);c.stroke();c.setLineDash([]);c.restore();
 eye(ex,ey,30*o,o,t,1,.6);
 if(fire>0){const w=(9+3*Math.sin(t*70))*fire;beam(ex+10,ey,VW+40,ey+20,w,fire);add(()=>{glow(ex+10,ey,60*fire,RED,.8);for(let k=0;k<3;k++){const q=(t*2+k/3)%1;ring(lerp(ex,VW,q),lerp(ey,ey+20,q),14+q*10,RED,.6*fire,2,1.6)}})}
 return{shake:fire*4}}},
// 2 จันทร์เสี้ยวโลหิต
{hits:[[.95,ALL,2100],[1.3,ALL,2650],[1.65,ALL,3300],[2.35,ALL,9800,1],[2.75,ALL,4200]],draw(t){let sk=0;const MX=300,MY=120,rise=eo(seg(t,0,.6)),drop=seg(t,1.8,2.3),gone=seg(t,1.8,1.95);
 // three crescents curve out from the cultivator
 for(let k=0;k<3;k++){const t0=.45+k*.35,q=seg(t,t0,t0+.8);if(q<=0||q>=1)continue;const sc=1+k*.3,R0=92*sc,dir=k%2?-1:1,path=u=>[lerp(P.x+30,VW+160,eo(u)),P.y-40+Math.sin(u*Math.PI)*-70*dir+(k-1)*20],a=1-seg(q,.75,1);
  for(let j=14;j>=1;j--){const qq=Math.max(0,q-j*.018);const[xx,yy]=path(qq);crescent(xx,yy,R0*(1-j*.015),dir,.08*(1-j/14)*a,true)}
  const[x,y]=path(q);crescent(x,y,R0,dir,a);
  // blood droplets flung off the blade edge
  add(()=>{for(let i=0;i<14;i++){const u=Math.max(0,q-H(i,k)*.15),[px,py]=path(u),an=(H(i,k+4)-.5)*2.4,d=(q-u)*900;glow(px-R0*.2+Math.cos(an)*d*.3,py+Math.sin(an)*d*.4+d*d*.002,3+H(i,k+6)*3,i%3?RED:HOT,.9*a)}});
  if(q>.25&&q<.6)sk=3+k*2;
  // a scar of light left hanging after each pass
  const sa=seg(t,t0+.32,t0+.42)*(1-seg(t,t0+1.1,t0+1.8));if(sa>0){c.save();c.globalCompositeOperation='lighter';c.shadowColor='#ff2040';c.shadowBlur=14;c.strokeStyle=`rgba(255,90,110,${sa*.85})`;c.lineWidth=3;c.beginPath();c.moveTo(600,y-60*sc*dir);c.quadraticCurveTo(720,y+10,860,y+50*sc*dir);c.stroke();c.strokeStyle=`rgba(255,240,240,${sa*.7})`;c.lineWidth=1;c.stroke();c.restore()}}
 // the moon falls as one colossal crescent, cutting an X across the enemies
 if(drop>0){const q=eo(drop),x=lerp(MX,740,q),y=lerp(MY,330,q),R0=lerp(80,290,q),a=1-seg(t,2.4,2.7);c.save();c.translate(x,y);c.rotate(lerp(-.6,.5,q));crescent(-R0*.92,0,R0,1,a);c.restore();if(drop<1)add(()=>glow(x,y,R0*1.3,RED,.4*a));sk=Math.max(sk,drop>.8?14:4)}
 const xs=seg(t,2.3,2.45)*(1-seg(t,3.2,4));if(xs>0){c.save();c.globalCompositeOperation='lighter';c.shadowColor='#ff2040';c.shadowBlur=30;for(const[x1,y1,x2,y2]of[[560,200,920,470],[560,470,920,200]]){const L=seg(t,2.3,2.45);c.strokeStyle=`rgba(255,60,80,${xs})`;c.lineWidth=10;c.beginPath();c.moveTo(x1,y1);c.lineTo(lerp(x1,x2,L),lerp(y1,y2,L));c.stroke();c.strokeStyle=`rgba(255,245,245,${xs})`;c.lineWidth=3;c.stroke()}c.restore();
  const bq=seg(t,2.35,3.2);add(()=>{glow(740,335,300*(1-bq),HOT,.8*(1-bq));for(let k=0;k<3;k++)ring(740,390,40+bq*(260+k*70),RED,1-bq,4-k)});
  // petals of blood burst from the cross
  for(let i=0;i<30;i++){const an=H(i,71)*6.283,v=120+H(i,72)*260,px=740+Math.cos(an)*v*bq,py=335+Math.sin(an)*v*bq*.6+200*bq*bq;c.save();c.globalAlpha=1-bq;c.translate(px,py);c.rotate(an+bq*8);petalShape(14,1);c.restore()}}
 return{shake:sk,dark:.25*rise*(1-seg(t,3,4))}}},
// 3 บัวโลหิต
{hits:[[1.7,ALL,8800,1],[2.2,ALL,1900],[2.5,ALL,2100],[2.8,ALL,2000]],draw(t){const X=725,Y=385,o=eo(seg(t,.2,1.5)),burst=seg(t,1.6,1.75),fade=1-seg(t,2.8,3.6);
 add(()=>glow(X,Y,240*o,RED,.35*fade));
 // ground sigil
 c.save();c.translate(X,Y);c.scale(1,.38);c.rotate(t*.6);c.strokeStyle=`rgba(255,60,80,${.7*o*fade})`;c.lineWidth=2.5;for(const r of[200,170]){c.beginPath();c.arc(0,0,r*o,0,6.283);c.stroke()}c.font='700 26px serif';c.fillStyle=`rgba(255,180,190,${.8*o*fade})`;c.textAlign='center';for(let i=0;i<8;i++){c.save();c.rotate(i*.785);c.fillText('血蓮綻放滅魂歸寂'[i],0,-185*o);c.restore()}c.restore();
 // three layers of petals opening, then flying apart
 if(burst<1)for(const[L,n,sz,sp]of[[0,8,95,.4],[1,8,70,-.6],[2,6,45,.9]]){for(let i=0;i<n;i++){const an=i/n*6.283+t*sp+L*.4,open=o*(.4+.6*o);petal(X,Y-10,an,sz*open,open,L)}}
 if(burst>0){const q=seg(t,1.6,2.8);add(()=>{glow(X,Y-60,260*(1-q),HOT,.9*(1-q));const pw=70*(1-q*.7);const g=c.createLinearGradient(X-pw,0,X+pw,0);g.addColorStop(0,'rgba(255,30,50,0)');g.addColorStop(.5,`rgba(255,220,225,${.9*(1-q)})`);g.addColorStop(1,'rgba(255,30,50,0)');c.fillStyle=g;c.fillRect(X-pw,0,pw*2,Y);for(let k=0;k<3;k++)ring(X,Y,40+q*(260+k*60),RED,.8*(1-q),4-k)});
  for(let i=0;i<22;i++){const an=H(i)*6.283,v=200+H(i,1)*260,px=X+Math.cos(an)*v*q,py=Y-30+Math.sin(an)*v*q*.5-260*q+300*q*q;c.save();c.globalAlpha=1-q;c.translate(px,py);c.rotate(an+q*9);petalShape(22,1);c.restore()}}
 return{shake:burst>0&&t<2?14:0}}},
// 4 โซ่ตรวนเนตรนรก
{hits:[[1.15,ALL,3200],[2.05,ALL,12600,1]],draw(t){const open=eo(seg(t,.05,.5)),shoot=seg(t,.5,1.1),tight=seg(t,1.4,1.95),boom=seg(t,2.0,3.2);const pull=[730,385,.25*tight];
 for(let i=0;i<5;i++){const[x,y]=EN[i];const ex=lerp(x,pull[0],pull[2]),ey=lerp(y,pull[1],pull[2]);if(boom<.05)eye(ex,ey+4,22*open,open*(1-boom),t,1,0);
  if(boom<.3)for(let k=0;k<4;k++){const an=k*1.571+.6+i,sx0=ex+Math.cos(an)*120,sy0=ey+Math.sin(an)*50,tx=ex+Math.cos(an)*10*(1-tight),ty=ey-30+Math.sin(an)*12;const q=eo(shoot);chain(sx0,sy0,lerp(sx0,tx,q),lerp(sy0,ty,q),t,1-seg(t,2,2.3),tight)}}
 if(boom>0){const q=boom;add(()=>{glow(730,360,320*(1-q),RED,.9*(1-q));glow(730,360,140*(1-q),HOT,1-q)});for(let i=0;i<40;i++){const an=H(i,4)*6.283,r=40+q*(120+H(i,5)*220),x=730+Math.cos(an)*r,y=360+Math.sin(an)*r*.55-q*80;c.fillStyle=i%3?`rgba(255,60,70,${1-q})`:`rgba(10,0,4,${1-q})`;c.beginPath();c.arc(x,y,8*(1-q)+2,0,6.283);c.fill()}
  // hell eye sigil flashes above
  eye(730,200,90*(1-q*.5),1-seg(t,2.6,3.2),t,1-seg(t,2.6,3.2),0);for(let k=0;k<3;k++)ring(730,385,30+q*(200+k*70),RED,1-q,4)}
 return{shake:boom>0&&boom<.3?16:shoot>0&&shoot<.2?5:0,pull}}},
// 5 เนตรพันดวง
{hits:(()=>{const h=[];for(let i=0;i<26;i++)h.push([1.4+i*.055,[i%5],900+((i*37)%400)]);h.push([3.35,ALL,24800,1]);return h})(),draw(t){const dk=seg(t,0,.8)*(1-seg(t,3.8,4.4));
 const N=60;for(let i=0;i<N;i++){const x=40+H(i,1)*880,y=30+H(i,2)*180,o=eo(seg(t,.2+H(i,3)*.9,.5+H(i,3)*.9))*(1-seg(t,3.8,4.3));eye(x,y,10+H(i,4)*12,o,t+i,1,0)}
 for(let i=0;i<26;i++){const tf=1.35+i*.055,q=seg(t,tf,tf+.25);if(q<=0||q>=1)continue;const s=i*7%N,x=40+H(s,1)*880,y=30+H(s,2)*180,[ex,ey]=EN[i%5];beam(x,y,ex,ey-30,4*(1-q),1-q)}
 const big=seg(t,2.9,3.3),bf=seg(t,3.3,3.4)*(1-seg(t,3.8,4.2));eye(730,130,70*eo(big),eo(big),t,1,0);if(bf>0){beam(730,140,730,380,26*bf,bf);add(()=>{glow(730,380,200*bf,RED,.9);for(let k=0;k<3;k++)ring(730,385,60+(t-3.3)*(300+k*80),RED,bf,4)})}
 return{dark:.55*dk,shake:t>1.4&&t<2.9?3:bf>0?14:0}}},
// 6 ดาราจักรโลหิต
{hits:(()=>{const h=[];for(let i=0;i<8;i++)h.push([1.2+i*.2,ALL,1500]);h.push([3.35,ALL,68000]);for(let i=0;i<5;i++)h.push([3.9+i*.32,ALL,9000]);h.push([6.05,ALL,240000,1]);return h})(),draw(t){const X=730,Y=t<3.3?300:lerp(300,215,eo(seg(t,3.3,3.9))),o=eo(seg(t,0,1.2)),col=seg(t,2.9,3.3),form=seg(t,3.3,3.9),live=t>=3.3&&t<6.05,end=seg(t,6.05,7);
 const pull=[730,330,t<3.3?.5*seg(t,1,3.2):lerp(.5,.92,seg(t,3.3,5.2))];
 if(t<3.3){c.save();c.translate(X,Y);c.scale(1,.45);const R0=330*o*(1-col*.95);for(let i=0;i<900;i++){const arm=i%3,q=H(i,1),r=R0*Math.pow(q,.8),an=arm*2.094+q*5.5+t*(1.2+col*6)+(H(i,2)-.5)*.6;const x=Math.cos(an)*r,y=Math.sin(an)*r,s=1+H(i,3)*2.4;c.fillStyle=i%9===0?'rgba(255,240,240,.9)':i%2?`rgba(255,${40+H(i,4)*80|0},70,${.75*(1-q*.5)})`:'rgba(120,0,30,.8)';c.fillRect(x-s/2,y-s/2,s,s)}
  add(()=>{glow(0,0,R0*.5,RED,.6);glow(0,0,R0*.18,HOT,.9)});c.restore();
  add(()=>{for(let i=0;i<30;i++){const q=(t*.7+H(i,8))%1,an=H(i,9)*6.283+q*3,r=(1-q)*420;glow(X+Math.cos(an)*r,Y+Math.sin(an)*r*.5,4,HOT,o*q)}})}
 if(t>=3.3&&end<1){const R=82*eo(form)*(1+.04*Math.sin(t*9))*(1-end*.9),a=1-end;blackHole(X,Y,R,t,a,form);
  // collapse flash when the hole is born
  const fl=1-seg(t,3.3,3.8);if(fl>0)add(()=>{glow(X,Y,560*fl,HOT,fl);glow(X,Y,800*fl,RED,.6*fl)});for(let k=0;k<3;k++){const q=seg(t,3.3+k*.12,4.4+k*.12);if(q>0&&q<1)ring(X,Y+40,40+q*(560+k*80),RED,1-q,6-k*1.5)}}
 if(end>0){const q=end;add(()=>{glow(X,Y,700*eo(Math.min(1,q*4))*(1-q),HOT,1-q);glow(X,Y,420*(1-q),RED,1-q)});for(let k=0;k<4;k++)ring(X,Y+40,40+q*(620+k*90),RED,1-q,6-k);
  for(let i=0;i<50;i++){const an=H(i,21)*6.283,r=q*(200+H(i,22)*460),x=X+Math.cos(an)*r,y=Y+Math.sin(an)*r*.55;add(()=>glow(x,y,6+8*(1-q),i%3?RED:HOT,1-q))}}
 return{pull:end>0?null:pull,vanish:t>=4.2?seg(t,4.2,5.6):null,shake:end>0&&end<.25?28:fl6(t)?24:live?5:col>0?6:2*o}}},
// 7 หลุดพ้น · เนตรสวรรค์ดับสูญ
{hits:[[3.35,ALL,2400000],[3.6,ALL,2600000],[3.85,ALL,2500000],[4.1,ALL,2700000],[4.5,ALL,88000000,1],[4.8,ALL,91000000,1],[5.1,ALL,99000000,1],[6.5,ALL,'∞ หลุดพ้น',1]],draw(t){
 const dk=seg(t,0,1)*(1-seg(t,8.6,9.6)),ca=eo(seg(t,.2,1.2))*(1-seg(t,8,9)),av=eo(seg(t,.8,2.2))*(1-seg(t,7.4,8.4)),crk=seg(t,1.0,1.7),open=eo(seg(t,1.5,2.4))*(1-seg(t,7.6,8.6)),ch=seg(t,2.4,3.2),fire=seg(t,3.2,3.3)*(1-seg(t,4.1,4.4));
 const EX=730,EY=120;
 // runic circle under the cultivator and a pillar of blood light
 if(ca>0){c.save();c.translate(P.x,P.y);c.scale(1,.34);for(const[r,sp,dash]of[[150,.4,0],[124,-.7,1],[96,1,0]]){c.save();c.rotate(t*sp);c.strokeStyle=`rgba(255,50,70,${.8*ca})`;c.lineWidth=3;if(dash)c.setLineDash([14,8]);c.beginPath();c.arc(0,0,r*ca,0,6.283);c.stroke();c.restore()}
  c.rotate(-t*.4);c.font='900 30px serif';c.textAlign='center';c.textBaseline='middle';c.fillStyle=`rgba(255,190,200,${.9*ca})`;for(let i=0;i<8;i++){c.save();c.rotate(i*.785);c.fillText('眼開天裂萬界歸無'[i],0,-137*ca);c.restore()}
  c.strokeStyle=`rgba(255,80,100,${.6*ca})`;c.lineWidth=2;c.beginPath();for(let i=0;i<=6;i++){const an=i*2*2.094;c.lineTo(Math.cos(an)*96*ca,Math.sin(an)*96*ca)}c.stroke();c.restore();
  add(()=>{const g=c.createLinearGradient(P.x-40,0,P.x+40,0);g.addColorStop(0,'rgba(255,20,40,0)');g.addColorStop(.5,`rgba(255,120,130,${.5*ca})`);g.addColorStop(1,'rgba(255,20,40,0)');c.fillStyle=g;c.fillRect(P.x-40,0,80,P.y)})}
 // a colossal blood-aura avatar in the cultivator's own shape rises behind them (like the heavenly body, but red-black)
 if(av>0)drawAvatar(P.x,P.y+Math.round(Math.sin(t*2)*2-6*eo(av)),SPS,t,av);
 // cracks race across the sky
 if(crk>0&&open<.98){c.save();c.globalCompositeOperation='lighter';c.shadowColor='#ff2040';c.shadowBlur=10;for(let i=0;i<16;i++){const an=-Math.PI+i/15*Math.PI+(H(i,51)-.5)*.2,L=(220+H(i,52)*420)*eo(crk);bolt(EX,EY,EX+Math.cos(an)*L,EY+Math.sin(an)*L*.6+40,i,40,`rgba(255,200,205,${(1-open)*.9})`,2)}c.restore()}
 // the tear opens onto a crimson cosmos and the eye of heaven
 if(open>0){const tear=()=>{c.beginPath();c.moveTo(EX-470*open,EY);for(let i=0;i<=18;i++){const u=i/18;c.lineTo(EX-470*open+u*940*open,EY-90*open*(1-Math.abs(u-.5)*1.6)+(H(i,3)-.5)*20)}for(let i=18;i>=0;i--){const u=i/18;c.lineTo(EX-470*open+u*940*open,EY+90*open*(1-Math.abs(u-.5)*1.6)+(H(i,4)-.5)*24)}c.closePath()};
  c.save();tear();c.fillStyle='#050008';c.fill();c.clip();add(()=>{glow(EX-150,EY,260,'rgba(160,0,60,A)',.7);glow(EX+180,EY+10,220,'rgba(255,40,60,A)',.45);for(let i=0;i<160;i++){const x=EX-470+H(i,61)*940,y=EY-90+H(i,62)*180,tw=.5+.5*Math.sin(t*3+i);c.fillStyle=`rgba(255,${200+H(i,63)*55|0},${200+H(i,64)*55|0},${.4+.6*tw})`;c.fillRect(x,y,1.5+H(i,65)*1.5,1.5+H(i,65)*1.5)}});c.restore();
  c.save();tear();c.strokeStyle='rgba(255,80,100,.95)';c.lineWidth=3;c.shadowColor='#ff2040';c.shadowBlur=26;c.stroke();c.restore();
  eye(EX,EY,140*open,open,t,1,0);for(let i=0;i<12;i++){const u=(i<6?-1:1)*(.36+(i%6)*.1),v=(i%2?-1:1)*.5;eye(EX+u*470*open,EY+v*80*open,15*open,eo(seg(t,1.9+i*.05,2.2+i*.05)),t,1,0)}}
 // charge: rings collapse into the pupil, the world bleeds toward it
 if(ch>0&&fire<=0){for(let k=0;k<4;k++){const q=(t*1.5+k/4)%1;ring(EX,EY,(1-q)*320,RED,ch*q,3,.6)}add(()=>{for(let i=0;i<60;i++){const q=(t*1.6+H(i))%1,an=H(i,1)*6.283,r=(1-q)*620;glow(EX+Math.cos(an)*r,EY+Math.sin(an)*r*.6,5,i%3?RED:HOT,ch*q)}glow(EX,EY,150*ch,RED,.9)})}
 // the great beam and a dozen lesser beams converge
 if(fire>0){const w=56*fire*(1+.08*Math.sin(t*80));beam(EX,EY+10,EX,395,w,fire);for(let i=0;i<12;i++){const u=(i<6?-1:1)*(.36+(i%6)*.1),v=(i%2?-1:1)*.5;beam(EX+u*470,EY+v*80,730+(H(i,71)-.5)*120,395,9*fire,fire)}
  add(()=>{glow(EX,395,420*fire,RED,.9);glow(EX,395,160*fire,HOT,fire);for(let k=0;k<4;k++)ring(EX,395,80+((t-3.3)*500+k*110)%560,RED,fire,6)})}
 // the three world-severing cuts are applied after drawing, see post
 for(const[tc,x1,y1,x2,y2]of CUTS){const q=seg(t,tc-.12,tc);if(q>0&&t<tc+.2){c.save();c.globalCompositeOperation='lighter';c.strokeStyle='#fff';c.lineWidth=7;c.shadowColor='#ff2040';c.shadowBlur=30;c.beginPath();c.moveTo(x1,y1);c.lineTo(lerp(x1,x2,q),lerp(y1,y2,q));c.stroke();c.restore()}}
 // reality cracks like glass before shattering
 const gl=seg(t,5.6,6.4);if(gl>0&&t<6.4){c.save();c.globalCompositeOperation='lighter';c.shadowColor='#ff2040';c.shadowBlur=8;for(let i=0;i<SH.ang.length;i++){const an=SH.ang[i];bolt(SH.x,SH.y,SH.x+Math.cos(an)*900*eo(gl),SH.y+Math.sin(an)*900*eo(gl),i+80,30,'rgba(255,230,235,.9)',2)}for(const r of SH.rad){c.beginPath();for(let i=0;i<=SH.ang.length;i++){const an=SH.ang[i%SH.ang.length],rr=r*eo(gl)*(1+(H(i,r)-.5)*.2);c.lineTo(SH.x+Math.cos(an)*rr,SH.y+Math.sin(an)*rr)}c.strokeStyle='rgba(255,200,210,.7)';c.lineWidth=1.5;c.stroke()}c.restore()}
 return{dark:.82*dk,vanish:t>=5.2?1:null,shake:fire>0?12:(t>4.35&&t<5.4)?24:(t>6.4&&t<6.9)?30:ch>0?4:0,post:true}}}];
const CUTS=[[4.45,-40,560,1000,-20],[4.75,-40,-20,1000,560],[5.05,-40,300,1000,240]];
const SH=(()=>{const ang=[];for(let i=0;i<14;i++)ang.push(i/14*6.283+(H(i,90)-.5)*.3);return{x:730,y:330,ang,rad:[90,200,340,520,800]}})();
let buf=null;
function voidFill(t,a){c.save();c.setTransform(1,0,0,1,0,0);c.fillStyle='#040006';c.fillRect(0,0,cv.width,cv.height);c.restore();add(()=>{glow(VW/2,VH/2,640,'rgba(150,0,40,A)',.55*a);for(let i=0;i<220;i++){c.fillStyle=`rgba(255,${190+H(i,7)*60|0},210,${.3+.6*H(i,8)})`;c.fillRect(H(i,5)*VW,H(i,6)*VH,1.6,1.6)}})}
function grab(){if(!buf){buf=document.createElement('canvas')}if(buf.width!==cv.width||buf.height!==cv.height){buf.width=cv.width;buf.height=cv.height}const b=buf.getContext('2d');b.setTransform(1,0,0,1,0,0);b.clearRect(0,0,buf.width,buf.height);b.drawImage(cv,0,0)}
function blitPoly(pts,dx,dy,rot,cx,cy,al){// draw a piece of the grabbed frame, clipped to a polygon (logical coords), moved and rotated
 const m=c.getTransform();c.save();c.translate(cx+dx,cy+dy);c.rotate(rot);c.translate(-cx,-cy);c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.save();c.clip();c.globalAlpha=al;const sc=m.a;c.drawImage(buf,-m.e/sc,-m.f/sc,buf.width/sc,buf.height/sc);c.restore();c.globalCompositeOperation='lighter';c.strokeStyle=`rgba(255,80,100,${al})`;c.lineWidth=2;c.stroke();c.restore()}
function post7(t){
 // severing cuts: each one shears the frame along its line
 for(const[tc,x1,y1,x2,y2]of CUTS){const q=seg(t,tc,tc+.5)*(1-seg(t,5.5,6.3));if(q<=0||t>=6.4)continue;const off=eo(q)*22,dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy),nx=-dy/L,ny=dx/L,far=2000;grab();voidFill(t,1);
  const A=[[x1-dx*2,y1-dy*2],[x2+dx*2,y2+dy*2],[x2+dx*2+nx*far,y2+dy*2+ny*far],[x1-dx*2+nx*far,y1-dy*2+ny*far]],B=[[x1-dx*2,y1-dy*2],[x2+dx*2,y2+dy*2],[x2+dx*2-nx*far,y2+dy*2-ny*far],[x1-dx*2-nx*far,y1-dy*2-ny*far]];
  blitPoly(A,nx*off+dx/L*off*.6,ny*off+dy/L*off*.6,0,0,0,1);blitPoly(B,-nx*off-dx/L*off*.6,-ny*off-dy/L*off*.6,0,0,0,1);
  c.save();c.globalCompositeOperation='lighter';c.strokeStyle=`rgba(255,60,80,${1-q*.5})`;c.lineWidth=4+off*.4;c.shadowColor='#ff2040';c.shadowBlur=30;c.beginPath();c.moveTo(x1-dx,y1-dy);c.lineTo(x2+dx,y2+dy);c.stroke();c.restore()}
 // glass shatter: the whole frame breaks into shards that fly out and fall away, revealing the void
 const q=seg(t,6.4,7.8);if(q>0&&q<1){grab();voidFill(t,1);const n=SH.ang.length,R=[0,...SH.rad];for(let i=0;i<n;i++)for(let k=0;k<R.length-1;k++){const a1=SH.ang[i],a2=SH.ang[(i+1)%n],r1=R[k],r2=R[k+1],pts=[[SH.x+Math.cos(a1)*r1,SH.y+Math.sin(a1)*r1],[SH.x+Math.cos(a1)*r2,SH.y+Math.sin(a1)*r2],[SH.x+Math.cos(a2)*r2,SH.y+Math.sin(a2)*r2],[SH.x+Math.cos(a2)*r1,SH.y+Math.sin(a2)*r1]];
   const am=(a1+a2)/2+(a2<a1?Math.PI:0),rm=(r1+r2)/2,cx=SH.x+Math.cos(am)*rm,cy=SH.y+Math.sin(am)*rm,d=eo(Math.min(1,q*1.6))*(60+rm*.35+H(i,k)*80),fall=q*q*500*(.5+H(k,i)),rot=(H(i,k+9)-.5)*3*q;blitPoly(pts,Math.cos(am)*d,Math.sin(am)*d+fall,rot,cx,cy,1-seg(q,.5,1))}
  add(()=>glow(SH.x,SH.y,700*(1-q),HOT,.9*(1-seg(q,0,.25))))}
 // reality knits back: white-red wash
 const hl=seg(t,7.8,8.4)*(1-seg(t,8.4,9.4));if(hl>0)add(()=>{c.fillStyle=`rgba(255,200,205,${.5*hl})`;c.fillRect(-50,-50,VW+100,VH+100)})}

const fl6=t=>t>3.3&&t<3.6;
// black hole: lensed far side of the disk arcing over the top, event horizon, photon ring, near side of the disk in front, jets
function blackHole(X,Y,R,t,a,form){if(R<1)return;c.save();
 // gravity well darkening the space around it
 {const g=c.createRadialGradient(X,Y,R,X,Y,R*7);g.addColorStop(0,`rgba(0,0,0,${.75*a})`);g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(X-R*7,Y-R*7,R*14,R*14)}
 // relativistic jets
 add(()=>{const jl=360*form,f=.75+.25*Math.sin(t*40);for(const sd of[-1,1]){const g=c.createLinearGradient(X,Y,X,Y+sd*jl);g.addColorStop(0,`rgba(255,235,240,${.9*a*f})`);g.addColorStop(.3,`rgba(255,40,60,${.6*a*f})`);g.addColorStop(1,'rgba(255,0,30,0)');c.fillStyle=g;c.beginPath();c.moveTo(X-R*.12,Y);c.lineTo(X-R*.4,Y+sd*jl);c.lineTo(X+R*.4,Y+sd*jl);c.lineTo(X+R*.12,Y);c.fill();
  for(let k=0;k<4;k++){const q=(t*1.8+k/4)%1;glow(X,Y+sd*jl*q,R*.5*(1-q*.5),HOT,.7*a*(1-q))}}});
 const disk=(front)=>{for(let i=0;i<700;i++){const q=H(i,31),rr=R*(1.35+q*q*2.6),sp=2.6/Math.sqrt(rr/R),an=H(i,32)*6.283+t*sp,sn=Math.sin(an);if(front?sn<0:sn>=0)continue;
   const x=X+Math.cos(an)*rr,y=Y+sn*rr*.24,dop=.55+.45*-Math.cos(an),hot=1-q;const col=hot>.75?`rgba(255,245,235,${a*dop})`:hot>.45?`rgba(255,${120+hot*100|0},90,${a*dop})`:`rgba(255,${30+hot*60|0},50,${a*dop*.9})`;const s=1.2+hot*2.4;c.fillStyle=col;c.fillRect(x-s,y-s*.5,s*2,s)}
  // smooth glowing band
  c.save();c.globalCompositeOperation='lighter';c.lineWidth=R*.5;const g=c.createLinearGradient(X-R*4,0,X+R*4,0);g.addColorStop(0,`rgba(255,200,180,${.55*a})`);g.addColorStop(.5,`rgba(255,60,70,${.35*a})`);g.addColorStop(1,`rgba(160,0,20,${.25*a})`);c.strokeStyle=g;c.beginPath();c.ellipse(X,Y,R*2,R*2*.24,0,front?0:Math.PI,front?Math.PI:6.283);c.stroke();c.restore()};
 c.globalCompositeOperation='lighter';disk(false);
 // far side of the disk bent over the hole by gravity
 c.save();c.lineWidth=R*.32;const lg=c.createLinearGradient(X-R*1.6,0,X+R*1.6,0);lg.addColorStop(0,`rgba(255,235,225,${.85*a})`);lg.addColorStop(.5,`rgba(255,80,90,${.7*a})`);lg.addColorStop(1,`rgba(200,10,30,${.55*a})`);c.strokeStyle=lg;c.shadowColor='#ff2040';c.shadowBlur=R*.8;c.beginPath();c.ellipse(X,Y,R*1.45,R*1.25,0,Math.PI*1.04,Math.PI*1.96);c.stroke();c.lineWidth=R*.18;c.beginPath();c.ellipse(X,Y,R*1.4,R*1.15,0,Math.PI*.06,Math.PI*.94);c.globalAlpha=.45;c.stroke();c.restore();
 // event horizon and photon ring
 c.globalCompositeOperation='source-over';c.fillStyle=`rgba(0,0,0,${a})`;c.beginPath();c.arc(X,Y,R,0,6.283);c.fill();
 c.globalCompositeOperation='lighter';c.strokeStyle=`rgba(255,230,230,${.9*a})`;c.lineWidth=2;c.shadowColor='#ff3050';c.shadowBlur=16;c.beginPath();c.arc(X,Y,R*1.04,0,6.283);c.stroke();c.shadowBlur=0;
 disk(true);
 // matter being torn into streaks as it spirals in
 for(let i=0;i<18;i++){const q=(t*.5+H(i,41))%1,an=H(i,42)*6.283+q*7,r0=R*(1.2+(1-q)*6);c.strokeStyle=`rgba(255,${80+H(i,43)*120|0},110,${a*q*.8})`;c.lineWidth=1.6;c.beginPath();for(let k=0;k<8;k++){const aa=an-k*.12,rr=r0+k*R*.12;const x=X+Math.cos(aa)*rr,y=Y+Math.sin(aa)*rr*.3;k?c.lineTo(x,y):c.moveTo(x,y)}c.stroke()}
 c.restore()}

// silhouette of the cultivator (feet at 0,0, ~62 units tall), shared by the avatar
function figPath(g,t){const b=0;g.beginPath();g.moveTo(-20,0);g.quadraticCurveTo(-16,-34,-9,-46);g.lineTo(9,-46);g.quadraticCurveTo(16,-34,22,0);g.closePath();
 g.moveTo(-9,-42);g.quadraticCurveTo(-36,-30+Math.sin(t*3)*3,-31,-12);g.lineTo(-13,-24);g.closePath();g.moveTo(9,-42);g.quadraticCurveTo(36,-36+Math.cos(t*3)*3,40,-22);g.lineTo(13,-26);g.closePath();
 g.moveTo(8.5,-55);g.arc(0,-55,8.5,0,6.283);g.moveTo(-6,-58);g.quadraticCurveTo(-24,-40+Math.sin(t*2.4)*3,-28,-24);g.lineTo(-4,-50);g.closePath()}
let AVC=null,AVB=null;
function drawAvatar(X,Y,S,t,a){const im=IMG.h0;if(!im||!im.width)return;const K=6,W=im.width*K,Hh=im.height*K,O=4;if(!AVC){AVC=document.createElement('canvas');AVB=document.createElement('canvas')}AVC.width=W+O*2;AVC.height=Hh+O*2;AVB.width=W;AVB.height=Hh;
 // body: black-red void with swirling crimson aura, smoke, a blood spiral in the chest, embers
 const g=AVB.getContext('2d');g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.fillStyle='#0a0004';g.fillRect(0,0,W,Hh);g.globalCompositeOperation='lighter';
 for(let i=0;i<6;i++){const x=W*(.5+.45*Math.sin(t*.6+i*1.7)),y=Hh*(.5+.45*Math.cos(t*.43+i*2.3)),r=W*(.5+.2*Math.sin(t+i)),q=g.createRadialGradient(x,y,0,x,y,r),cl=['200,0,30','110,0,20','255,40,60','80,0,24','255,20,50','150,0,40'][i];q.addColorStop(0,`rgba(${cl},.85)`);q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(0,0,W,Hh)}
 g.globalCompositeOperation='source-over';for(let i=0;i<14;i++){const x=W*H(i,101),ph=(t*.35+H(i,102))%1,y=Hh*(1-ph),r=W*(.12+.12*H(i,103));const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,`rgba(0,0,0,${.65*(1-ph)})`);q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2)}
 g.globalCompositeOperation='lighter';const cx=W*.5,cy=Hh*.56;for(let k=0;k<70;k++){const q=k/70,an=t*1.8+q*7,r=q*W*.3;g.fillStyle=`rgba(255,${120+80*(1-q)|0},130,${(1-q)*.9})`;g.fillRect(cx+Math.cos(an)*r,cy+Math.sin(an)*r*.6,3,3);g.fillRect(cx-Math.cos(an)*r,cy-Math.sin(an)*r*.6,3,3)}
 {const q=g.createRadialGradient(cx,cy,0,cx,cy,W*.14);q.addColorStop(0,'rgba(255,230,230,.95)');q.addColorStop(1,'rgba(255,30,50,0)');g.fillStyle=q;g.fillRect(0,0,W,Hh)}
 for(let i=0;i<40;i++){const x=W*H(i,111),y=((Hh*H(i,112)-t*30*(.5+H(i,113)))%Hh+Hh)%Hh,tw=.4+.6*Math.abs(Math.sin(t*3+i));g.fillStyle=`rgba(255,${90+H(i,114)*120|0},110,${tw})`;g.fillRect(x,y,K,K)}
 g.globalCompositeOperation='destination-in';g.imageSmoothingEnabled=false;g.drawImage(im,0,0,W,Hh);
 // a whisper of the sprite's own shading so the figure still reads
 g.globalCompositeOperation='source-atop';g.globalAlpha=.2;g.drawImage(im,0,0,W,Hh);g.globalAlpha=1;
 // rim: the silhouette stamped around in burning red, then the body on top
 const o=AVC.getContext('2d');o.setTransform(1,0,0,1,0,0);o.clearRect(0,0,AVC.width,AVC.height);o.imageSmoothingEnabled=false;
 for(const[dx,dy]of[[-K,0],[K,0],[0,-K],[0,K],[-K,-K],[K,K],[-K,K],[K,-K]])o.drawImage(im,O+dx*.7,O+dy*.7,W,Hh);o.globalCompositeOperation='source-in';const rg=o.createLinearGradient(0,0,0,AVC.height);rg.addColorStop(0,'#ffd0d6');rg.addColorStop(.5,'#ff3a50');rg.addColorStop(1,'#a0081c');o.fillStyle=rg;o.fillRect(0,0,AVC.width,AVC.height);o.globalCompositeOperation='source-over';o.drawImage(AVB,O,O);
 const dw=im.width*S,dh=im.height*S,dx=Math.round(X-dw/2),dy=Math.round(Y-dh+4),f=S/K;
 c.save();c.globalAlpha=a;
 // aura: red glow and flames licking up around the body, dark flame tongues between them
 add(()=>{glow(X,Y-dh*.5,dh*1.1,RED,.45*a);glow(X,Y-dh*.5,dh*.45,HOT,.2*a);for(let i=0;i<60;i++){const ph=(t*.9+H(i,121))%1,side=H(i,122)<.5?-1:1,hx=X+side*(dw*.2+H(i,123)*dw*.45)*(1-ph*.5)+Math.sin(t*4+i)*2,hy=Y-ph*dh*1.25-H(i,124)*8;glow(hx,hy,(4+H(i,125)*7)*(1-ph),i%4?RED:HOT,.85*a*(1-ph))}});
 for(let i=0;i<14;i++){const ph=(t*.8+H(i,131))%1,hx=X+(H(i,132)-.5)*dw*.9,hy=Y-dh*.2-ph*dh,r=(8+H(i,133)*8)*(1-ph);const q=c.createRadialGradient(hx,hy,0,hx,hy,r);q.addColorStop(0,`rgba(10,0,4,${.6*a*(1-ph)})`);q.addColorStop(1,'rgba(10,0,4,0)');c.fillStyle=q;c.fillRect(hx-r,hy-r,r*2,r*2)}
 c.save();c.shadowColor='#ff2040';c.shadowBlur=18;c.imageSmoothingEnabled=false;c.drawImage(AVC,dx-O*f,dy-O*f,AVC.width*f,AVC.height*f);c.restore();
 // burning eyes
 add(()=>{const ey=dy+dh*.24;glow(X-dw*.08,ey,5,RED,a);glow(X+dw*.08,ey,5,RED,a)});
 c.restore()}
function crescent(x,y,R0,dir,a,ghost){if(a<=0)return;c.save();c.translate(x,y);c.scale(dir,1);const sh=()=>{c.beginPath();c.arc(0,0,R0,-1.3,1.3);c.arc(-R0*.32,0,R0*.94,1.18,-1.18,true);c.closePath()};
 if(ghost){add(()=>{sh();c.fillStyle=`rgba(255,40,60,${a})`;c.fill()});c.restore();return}
 add(()=>{c.shadowColor='#ff2040';c.shadowBlur=40;sh();c.fillStyle=`rgba(255,30,50,${.5*a})`;c.fill()});
 sh();const g=c.createRadialGradient(-R0*.3,0,R0*.5,0,0,R0*1.02);g.addColorStop(0,`rgba(10,0,4,${.9*a})`);g.addColorStop(.75,`rgba(120,0,20,${.95*a})`);g.addColorStop(.93,`rgba(255,50,70,${a})`);g.addColorStop(1,`rgba(255,230,235,${a})`);c.fillStyle=g;c.fill();
 add(()=>{c.strokeStyle=`rgba(255,235,240,${a})`;c.lineWidth=3;c.beginPath();c.arc(0,0,R0,-1.3,1.3);c.stroke();c.strokeStyle=`rgba(255,80,100,${.7*a})`;c.lineWidth=8;c.beginPath();c.arc(0,0,R0*1.01,-1.1,1.1);c.stroke();
  for(let i=0;i<9;i++){const an=-1.2+i*.3,tw=.5+.5*Math.sin(performance.now()/90+i*2);glow(Math.cos(an)*R0,Math.sin(an)*R0,6+6*tw,HOT,a*tw)}
  // bright tips
  glow(Math.cos(1.3)*R0,Math.sin(1.3)*R0,14,HOT,a);glow(Math.cos(-1.3)*R0,Math.sin(-1.3)*R0,14,HOT,a)});c.restore()}
function petalShape(s,a){c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(s*.45,-s*.5,0,-s);c.quadraticCurveTo(-s*.45,-s*.5,0,0);const g=c.createLinearGradient(0,0,0,-s);g.addColorStop(0,`rgba(90,0,16,${a})`);g.addColorStop(.6,`rgba(255,40,60,${a})`);g.addColorStop(1,`rgba(255,200,205,${a})`);c.fillStyle=g;c.fill();c.strokeStyle=`rgba(255,120,130,${a})`;c.lineWidth=1;c.stroke()}
function petal(X,Y,an,s,open,L){c.save();c.translate(X,Y);c.scale(1,.55+.25*L);c.rotate(an);c.rotate(0);const tilt=(1-open)*1.2;c.scale(1,1-tilt*.5);petalShape(s,.92);c.restore();if(L===2)add(()=>glow(X,Y-10,30*open,HOT,.6))}
function chain(x1,y1,x2,y2,t,a,tight){if(a<=0)return;const L=Math.hypot(x2-x1,y2-y1),n=Math.max(2,L/14|0),an=Math.atan2(y2-y1,x2-x1);for(let i=0;i<n;i++){const q=i/n,x=lerp(x1,x2,q),y=lerp(y1,y2,q)+Math.sin(q*9+t*6)*4*(1-tight);c.save();c.translate(x,y);c.rotate(an+(i%2?1.571:0)*.0);c.strokeStyle=`rgba(${tight>.5?255:200},${40+tight*60|0},60,${a})`;c.lineWidth=3;c.beginPath();c.ellipse(0,0,8,i%2?2:5,0,0,6.283);c.stroke();c.restore()}add(()=>{c.strokeStyle=`rgba(255,40,60,${.25*a})`;c.lineWidth=10;c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke()})}
 function run(i,f,t){c=ctx;cv=ctx.canvas;IMG.h0=heroSpr(0);const k=TZ()/30,fl=f.fl,Ps=[sx(PL.x),sy(PL.y)],Ts=[sx(f.tx),sy(f.ty)];P.x=730+(Ps[0]-Ts[0])/(fl*k);P.y=385+(Ps[1]-Ts[1])/k;SPS=cam.z*.5/k;
  if(f.dk>0){c.save();c.fillStyle=`rgba(0,0,0,${f.dk})`;c.fillRect(0,0,cw,ch);c.restore()}
  c.save();c.translate(Ts[0],Ts[1]);c.scale(fl*k,k);c.translate(-730,-385);let r={};try{r=DO[i].draw(t)||{};if(r.post)post7(t)}catch(e){console.error(e)}c.restore();f.dk=r.dark||0;if(r.shake&&(f.shk=(f.shk||0)+1)%6===0)shake(Math.min(14,r.shake*.5))}
 return{SK,DO,run}})();
const BMG=[3,4,5,6,7,8,9,10,11],BMR={3:0,4:5,5:8,6:11,7:14,8:17,9:21,10:23,11:25},BMS=[[3,'bm1'],[4,'bm2'],[5,'bm3'],[6,'bm4'],[8,'bm5'],[9,'bm6'],[11,'bm7']];
const bmGN=g=>g<=10?GRD[g].n:'เหนือดาราจักร',bmGC=g=>g<=10?GRD[g].c:'#ff3a50',bmNeed=g=>Math.round(400*Math.pow(3.2,g-3));
[['bm1','眼',6,6,20,.0],['bm2','月',9,8,28],['bm3','蓮',14,10,36],['bm4','鎖',20,12,46],['bm5','瞳',30,16,60],['bm6','噬',45,20,80],['bm7','滅',80,40,120]].forEach(([k,g,m,cd,sp],i)=>{TT[k]={n:BMX.SK[i].n,g,ty:k,m,cd,sp,bm:i+1,d:BMX.SK[i].d+' (คัมภีร์เนตรโลหิตหลุดพ้น)'}});
const bmOn=()=>!!(S&&S.bm&&S.bm.on);
function bmPow(){return bmOn()?1+.08*(S.bm.g-2):1}
function bmCult(){return bmOn()?1+.4*(S.bm.g-2):1}
function bmSync(){if(!S||!S.bm)return;for(const[g,k]of BMS)if(S.bm.g>=g&&!S.p.techs.some(t=>t.t===k))S.p.techs.push({id:uid(),t:k,el:'ไฟ',g:Math.min(10,S.bm.g),lv:1,bm:1});for(const t of S.p.techs)if(TT[t.t]&&TT[t.t].bm)t.g=Math.min(10,S.bm.g)}
function bmGive(){if(S.bm)return;S.bm={g:3,xp:0,on:1,prev:S.p.as.cult||null};S.p.as.cult=null;bmSync();PS=pst();setTimeout(()=>banner('คัมภีร์เนตรโลหิตหลุดพ้น','ตำราลับเหนือแดนดาราจักร · สภาพไม่สมบูรณ์','#ff3a50',3.4,1),1800);log('พบตำราลับคัมภีร์เนตรโลหิตหลุดพ้นในรอยแยก ตำรายังไม่สมบูรณ์ ต้องบำเพ็ญจึงจะฟื้นคืน (ดูที่หน้าตัวละคร)','gold');dirty=1}
function bmXp(n){const B=S.bm;if(!B||!B.on||B.g>=11)return;B.xp+=n*RMx();const nx=B.g+1;if(S.p.r<BMR[nx]){B.xp=Math.min(B.xp,bmNeed(B.g));return}
 while(B.g<11&&B.xp>=bmNeed(B.g)&&S.p.r>=BMR[B.g+1]){B.xp-=bmNeed(B.g);B.g++;const sk=BMS.find(x=>x[0]===B.g);bmSync();PS=pst();banner('คัมภีร์เนตรโลหิต',`ฟื้นคืนสู่ขั้น${bmGN(B.g)}${sk?' · ปลด '+TT[sk[1]].n:''}`,bmGC(B.g),3,1);log(`คัมภีร์เนตรโลหิตหลุดพ้นฟื้นคืนสู่ขั้น${bmGN(B.g)}${sk?` ปลดสกิล ${TT[sk[1]].n}`:''}`,'gold');if(SC)pillar(PL.x,PL.y,'#ff3a50',1.4,.8)}dirty=1}
function bmTick(dt){if(S&&S.bm&&S.bm.on&&S.p.as.cult){S.bm.prev=S.p.as.cult;S.p.as.cult=null;PS=pst();dirty=1}if(bmOn()&&PL.med)bmXp(dt*3*Math.pow(1+S.p.r,2))}
function bmToggle(){if(!S.bm)return;S.bm.on=S.bm.on?0:1;if(S.bm.on){if(S.p.as.cult)S.bm.prev=S.p.as.cult;S.p.as.cult=null}else if(!S.p.as.cult&&S.bm.prev&&artOf(S.bm.prev))S.p.as.cult=S.bm.prev;PS=pst();toast(S.bm.on?'สวมคัมภีร์เนตรโลหิตหลุดพ้น':'ถอดคัมภีร์เนตรโลหิตหลุดพ้น',S.bm.on?'gold':'');dirty=1}
function bmCast(t,m,tg,dx,dy){if(!tg&&typeof nearestFoe==='function')tg=nearestFoe(12);if(tg){const q=hyp(tg.x-PL.x,tg.y-PL.y)||1;dx=(tg.x-PL.x)/q;dy=(tg.y-PL.y)/q}const i=TT[t.t].bm-1,K=BMX.SK[i],D=BMX.DO[i],x=tg?tg.x:PL.x+dx*5,y=tg?tg.y:PL.y+dy*5;const tot=D.hits.reduce((a,h)=>a+(typeof h[2]==='number'?h[2]:Math.max(...D.hits.filter(q=>typeof q[2]==='number').map(q=>q[2]))*2),0);const R0=i===6?9:i>=4?6:5;
 fxAdd({layer:'s',T:K.T,x:PL.x,y:PL.y,tx:x,ty:y,fl:i<2&&x<PL.x?-1:1,dk:0,hi:0,upd(f,dt){while(f.hi<D.hits.length&&f.t>=D.hits[f.hi][0]){const h=D.hits[f.hi++],w=(typeof h[2]==='number'?h[2]:tot/D.hits.length*2)/tot;bmAoe(i,f,m*w,t.el)}},draw(f,p){BMX.run(i,f,f.t)}})}
// damage follows the drawn shape: beams hit along their whole line, big skills cover what they paint
function segD(px,py,ax,ay,bx,by){const vx=bx-ax,vy=by-ay,L=vx*vx+vy*vy||1,q=clamp(((px-ax)*vx+(py-ay)*vy)/L,0,1);return hyp(px-ax-vx*q,py-ay-vy*q)}
function bmAoe(i,f,m,el){const sx0=PL.x,sy0=PL.y,dx=f.tx-sx0,dy=f.ty-sy0,dl=hyp(dx,dy)||1,ux=dx/dl,uy=dy/dl,L=Math.max(dl+4,13),ex=sx0+ux*L,ey=sy0+uy*L;
 const C=[0,7.5,5.5,6.5,10,9,15][i];for(const e of SC.foes){if(e.dead||e.civ&&!e.aggro)continue;const ey2=e.y-.4;let hit=false;
  if(i===0)hit=segD(e.x,ey2,sx0,sy0,ex,ey)<1.5;else{hit=hyp(e.x-f.tx,ey2-f.ty)<C;if(!hit&&i===1)hit=segD(e.x,ey2,sx0,sy0,f.tx,f.ty)<1.6}
  if(hit)hurtFoe(e,m,el)}}
{const _ot=outerTick;outerTick=function(dt){_ot(dt);if(S)bmTick(dt)}}
{const _kf=killFoe;killFoe=function(e){_kf(e);if(bmOn())bmXp((e.boss||e.king||e.lord?40:3)*(1+(e.L||1)*.1))}}
function bmPanel(){if(!S.bm)return`<h3>ตำราลับ</h3><p class="sub">ว่ากันว่าในรอยแยกเนตรโลหิตมีตำราลับระดับเหนือแดนดาราจักรซ่อนอยู่</p>`;const B=S.bm,f=B.g>=11?1:B.xp/bmNeed(B.g),nx=B.g+1,gate=B.g<11&&S.p.r<BMR[nx];
 let h=`<h3>คัมภีร์เนตรโลหิตหลุดพ้น <small style="color:${bmGC(B.g)}">ขั้น${bmGN(B.g)}${B.g<11?` · ไม่สมบูรณ์ ${B.g-2}/9`:' · สมบูรณ์'}</small></h3><p class="note">ตำราลับจากรอยแยกเนตรโลหิต ${B.on?'<b style="color:#ff6a7a">กำลังสวมอยู่</b>':'ยังไม่ได้สวม'} · บำเพ็ญ ×${bmCult().toFixed(1)} · พลังทุกด้าน ×${bmPow().toFixed(2)} (เมื่อสวม) · ฟื้นคืนด้วยการนั่งสมาธิและสังหารศัตรูขณะสวม</p>
 <div class="bar" style="grid-template-columns:1fr auto"><div class="t"><i style="width:${Math.round(f*100)}%;background:${bmGC(B.g)}"></i></div><b>${B.g>=11?'สมบูรณ์':`${nf(B.xp)}/${nf(bmNeed(B.g))}`}</b></div>${gate?`<p class="note" style="color:#ff8a78">ขั้นถัดไปต้องถึงขอบเขต${REALM[BMR[nx]].n}</p>`:''}
 <div class="card" style="padding:6px 10px">${BMS.map(([g,k])=>`<div class="row"><span style="color:${B.g>=g?bmGC(g):'#6a5a60'}">${TT[k].g} ${TT[k].n}</span><small style="color:var(--muted)">${B.g>=g?'ปลดแล้ว · ตั้งเป็นสกิลได้ในรายการวิชา':`ขั้น${bmGN(g)}`}</small></div>`).join('')}</div>
 <button class="go" style="background:${B.on?'#4a2030':'#a01828'};color:#fff" data-a="bmon">${B.on?'ถอดตำรา':'สวมตำรา'}</button>`;return h}

// v55: the manual sits in the cultivation-art slot (氣) instead of a separate panel
function bmCard(eq){const B=S.bm,f=B.g>=11?1:B.xp/bmNeed(B.g),nx=B.g+1,gate=B.g<11&&S.p.r<BMR[nx],C=ARTC.cult,gc=bmGC(B.g);
 return`<div class="it art ${eq?'on':''}" style="--gc:${gc}"><span class="g" style="color:#ff4a60">眼</span><div><b style="color:${gc}">คัมภีร์เนตรโลหิตหลุดพ้น <span class="sub">ขั้น${bmGN(B.g)}${B.g<11?` · ไม่สมบูรณ์ ${B.g-2}/9`:' · สมบูรณ์'}</span></b><small>บำเพ็ญ +${Math.round(bmM()*100)}% · โจมตี/ป้องกัน/โลหิต +${Math.round(bmM()*25)}% · แล้วคูณเพิ่ม บำเพ็ญ ×${(1+.4*(B.g-2)).toFixed(1)} พลังทุกด้าน ×${(1+.08*(B.g-2)).toFixed(2)} · ฟื้นคืนด้วยการนั่งสมาธิและสังหารศัตรู</small>
 <div class="bar" style="grid-template-columns:1fr auto"><div class="t"><i style="width:${Math.round(f*100)}%;background:${gc}"></i></div><b>${B.g>=11?'สมบูรณ์':`${nf(B.xp)}/${nf(bmNeed(B.g))}`}</b></div>${gate?`<small style="color:#ff8a78">ขั้นถัดไปต้องถึงขอบเขต${REALM[BMR[nx]].n}</small>`:''}
 ${BMS.map(([g,k])=>`<div class="spx ${B.g>=g?'on':''}"><i>${TT[k].g}</i>${TT[k].n} <span class="sub">${B.g>=g?'':`· ขั้น${bmGN(g)}`}</span></div>`).join('')}</div>
 <div class="bs">${eq?'<span class="sub">ใช้อยู่</span>':'<button class="sbtn" data-a="bmon">ใช้</button>'}</div></div>`}
{const _ap=artsPanel;artsPanel=function(){let h=_ap();if(!S.bm)return h;
 if(bmOn()){const empty=`<div class="it"><span class="g" style="color:${ARTC.cult.c}">${ARTC.cult.g}</span><div><b>${ARTC.cult.n} · ว่าง</b>`;const i=h.indexOf(empty);if(i>=0){const j=h.indexOf('</div></div>',i)+12;h=h.slice(0,i)+bmCard(1)+h.slice(j)}}
 else{const k=h.indexOf('<h3>เคล็ดวิชาที่มี');const card=bmCard(0);if(k>=0){const e=h.indexOf('</h3>',k)+5;h=h.slice(0,e)+card+h.slice(e)}else h+=`<h3>เคล็ดวิชาที่มี</h3>`+card}
 return h}}
bmPanel=function(){return S.bm?'':`<h3>ตำราลับ</h3><p class="sub">ว่ากันว่าในรอยแยกเนตรโลหิตมีตำราลับระดับเหนือแดนดาราจักรซ่อนอยู่</p>`};
// v57: hold the เนตรโลหิตจ้องมอง skill to channel a sweeping beam. Steer with joystick/WASD (the body stays put); drains spirit power each second, no cooldown.
let BMH=null;
function bmhSlot(i){const t=techOf(S.p.on[i]);return t&&t.t==='bm1'?t:null}
function bmhPress(i,kb){const t=bmhSlot(i);if(!t||!bmOn())return false;BMH={i,t,t0:performance.now(),on:0,held:1,pid:kb?null:BMPID,ang:Math.atan2((PL.face||[1,0])[1],(PL.face||[1,0])[0]),tick:0,fx:null};
 const tg=nearestFoe(12);if(tg)BMH.ang=Math.atan2(tg.y-.4-PL.y,tg.x-PL.x);return true}
function bmhRelease(){if(!BMH)return;const B=BMH;BMH=null;if(!B.on)cast(B.i);else{if(B.fx)B.fx.T=B.fx.t+.25;toast('หยุดลำแสงเนตรโลหิต','')}}
function bmhAim(mx,my,dt){const B=BMH;if(!B)return false;if(!B.on){if(performance.now()-B.t0<260)return false;bmhStart()}if(!BMH)return false;
 const a0=B.ang;if(mx||my){const ta=Math.atan2(my,mx);let d=ta-B.ang;d=Math.atan2(Math.sin(d),Math.cos(d));B.ang+=clamp(d,-dt*4.2,dt*4.2)}PL.face=[Math.cos(B.ang),Math.sin(B.ang)];
 const cost=Math.max(8,PS.msp*.09)*dt;if(S.p.sp<cost){S.p.sp=0;toast('พลังปราณหมด','war');bmhRelease();return true}S.p.sp-=cost;PL.med=false;
 // mark every foe the beam touched this frame, including everything inside the arc it swept since last frame
 const ox=PL.x,oy=PL.y-.5,L=14,da=Math.atan2(Math.sin(B.ang-a0),Math.cos(B.ang-a0));B.hitL=B.hitL||new Set();
 for(const e of SC.foes){if(e.dead||e.civ&&!e.aggro)continue;const vx=e.x-ox,vy=e.y-.4-oy,dd=hyp(vx,vy);if(dd>L+1)continue;
  const w=Math.atan2(1.3,Math.max(dd,.5));const ea=Math.atan2(vy,vx);let q=Math.atan2(Math.sin(ea-a0),Math.cos(ea-a0));
  const lo=Math.min(0,da)-w,hi=Math.max(0,da)+w;if(q>=lo&&q<=hi||dd<1.4)B.hitL.add(e)}
 B.tick-=dt;B.burn=(B.burn||0)-dt;if(B.tick<=0){B.tick=.12;const m=techM(B.t)*(1+PS.A.skm)*.16;
  for(const e of B.hitL){if(e.dead)continue;hurtFoe(e,m,B.t.el);if(R()<.45){sparks(e.x,e.y-.5,'#ff3a50',4,1,4);sparks(e.x,e.y-.5,'#2a0008',2,1,3)}if(!e.bmF||S.t-e.bmF>.5){e.bmF=S.t;shock(e.x,e.y-.4,'#ff2a48',1.1,.3,0,3)}}
  B.hitL.clear();const ex=ox+Math.cos(B.ang)*L,ey=oy+Math.sin(B.ang)*L;sparks(ex,ey,'#ff4a60',3,1,3)}
 if(B.burn<=0){B.burn=.05;const q=.3+R()*.7,bx=ox+Math.cos(B.ang)*14*q,by=oy+.5+Math.sin(B.ang)*14*q;if(walkable(SC,bx,by))fxAdd({layer:'g',T:1.4+R(),x:bx,y:by,s:.25+R()*.35,draw(f,p){const z=TZ(),X=sx(f.x),Y=sy(f.y);ctx.save();ctx.globalAlpha=(1-p)*.75;ctx.fillStyle='#1a0006';ctx.beginPath();ctx.ellipse(X,Y,z*f.s,z*f.s*.5,0,0,6.283);ctx.fill();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=(1-p)*(1-p);ctx.fillStyle='#ff2a40';ctx.beginPath();ctx.ellipse(X,Y,z*f.s*.45,z*f.s*.22,0,0,6.283);ctx.fill();ctx.restore()}})}
 SHAKE=Math.max(SHAKE,1.6);return true}
function bmhStart(){const B=BMH;if(S.p.sp<10){toast('พลังปราณไม่พอ','war');BMH=null;return}B.on=1;B.st=S.t;
 B.fx=fxAdd({layer:'a',T:9999,x:PL.x,y:PL.y,upd(f){if(BMH&&BMH.fx===f)f.T=f.t+1},draw(f,p,t){drawBmBeam(f,t)}});
 B.gfx=fxAdd({layer:'g',T:9999,x:PL.x,y:PL.y,upd(f){if(BMH&&BMH.fx===B.fx)f.T=f.t+1;else if(!f.end2){f.end2=1;f.T=f.t+.3}},draw(f,p,t){drawBmGround(f,t)}});
 B.sfx=fxAdd({layer:'s',T:9999,x:0,y:0,upd(f){if(BMH&&BMH.fx===B.fx)f.T=f.t+1;else if(!f.end2){f.end2=1;f.T=f.t+.3}},draw(f,p,t){const live=BMH&&BMH.fx===B.fx,a=live?Math.min(1,f.t*3):Math.max(0,(f.T-f.t)/.3);const W=cw,H=ch,g=ctx.createRadialGradient(W/2,H/2,Math.min(W,H)*.35,W/2,H/2,Math.max(W,H)*.75);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.7,`rgba(60,0,10,${.25*a})`);g.addColorStop(1,`rgba(120,0,20,${.45*a*(.85+.15*Math.sin(t*9))})`);ctx.fillStyle=g;ctx.fillRect(0,0,W,H)}});
 floatTxt(PL.x,PL.y-1.8,'เนตรโลหิตจ้องมอง','#ff4a60');shock(PL.x,PL.y,'#ff2a48',2.4,.45,0,6);sparks(PL.x,PL.y-.6,'#ff3a50',20,1,5)}
function drawBmGround(f,t){const live=BMH&&BMH.fx&&BMH.gfx===f,a=live?Math.min(1,f.t*4):Math.max(0,(f.T-f.t)/.3);if(a<=0)return;const z=TZ(),X=sx(PL.x),Y=sy(PL.y),R0=z*2.1;
 ctx.save();ctx.translate(X,Y);ctx.scale(1,.5);ctx.globalAlpha=a;ctx.globalCompositeOperation='lighter';
 const g=ctx.createRadialGradient(0,0,0,0,0,R0*1.3);g.addColorStop(0,'rgba(255,30,60,.35)');g.addColorStop(1,'rgba(120,0,20,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,R0*1.3,0,6.283);ctx.fill();ctx.globalCompositeOperation='source-over';
 ctx.strokeStyle='rgba(30,0,8,.85)';ctx.lineWidth=4;ctx.beginPath();ctx.arc(0,0,R0,0,6.283);ctx.stroke();ctx.strokeStyle='rgba(255,40,70,.95)';ctx.lineWidth=2.2;ctx.beginPath();ctx.arc(0,0,R0,0,6.283);ctx.stroke();ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(0,0,R0*.78,0,6.283);ctx.stroke();
 ctx.save();ctx.rotate(t*1.4);for(let k=0;k<24;k++){ctx.rotate(6.283/24);ctx.fillStyle=k%3?'rgba(255,60,90,.8)':'rgba(255,220,225,.95)';ctx.fillRect(R0*.8,-1,R0*.16,2)}ctx.restore();
 ctx.save();ctx.rotate(-t*2.1);ctx.strokeStyle='rgba(255,40,70,.8)';ctx.lineWidth=1.5;ctx.beginPath();for(let k=0;k<=6;k++){const q=k*2*6.283/6*1.5;const px=Math.cos(q)*R0*.74,py=Math.sin(q)*R0*.74;k?ctx.lineTo(px,py):ctx.moveTo(px,py)}ctx.closePath();ctx.stroke();ctx.restore();
 ctx.restore();ctx.save();ctx.globalAlpha=a;ctx.globalCompositeOperation='lighter';
 // red-black flame aura on the body
 for(let k=0;k<10;k++){const ph=(t*1.6+k*.137)%1,ang=k*2.4+Math.sin(t+k)*.3,rx=Math.cos(ang)*z*.45*(1-ph*.4),fy=Y-z*.2-ph*z*1.6,rr=z*(.32*(1-ph)+.06);glowDot(X+rx,fy,rr*2,k%3?'#ff2a48':'#ff9aa8',.35*(1-ph))}
 ctx.globalCompositeOperation='source-over';for(let k=0;k<6;k++){const ph=(t*1.2+k*.21)%1,rx=Math.sin(k*1.7+t*2)*z*.5,fy=Y-z*.1-ph*z*1.4;ctx.globalAlpha=a*.45*(1-ph);ctx.fillStyle='#14000a';ctx.beginPath();ctx.arc(X+rx,fy,z*.13*(1-ph*.5),0,6.283);ctx.fill()}
 ctx.restore()}
function drawBmBeam(f,t){const live=BMH&&BMH.fx===f,a=live?BMH.ang:(f.la||0);f.la=a;const fade=live?Math.min(1,f.t*5):Math.max(0,(f.T-f.t)*4);if(fade<=0)return;
 const z=TZ(),cs=Math.cos(a),sn=Math.sin(a),nx=-sn,ny=cs,X0=sx(PL.x)+cs*z*.75,Y0=sy(PL.y)-z*.5+sn*z*.75,L=14*z,X1=X0+cs*L,Y1=Y0+sn*L,pul=.5+.5*Math.sin(t*26),w=z*(.32+.06*pul),grow=live?Math.min(1,f.t*6):1,Xe=X0+(X1-X0)*grow,Ye=Y0+(Y1-Y0)*grow;
 ctx.save();ctx.globalAlpha=fade;ctx.lineCap='round';
 const line=(lw,col,op)=>{ctx.globalCompositeOperation=op||'lighter';ctx.strokeStyle=col;ctx.lineWidth=lw;ctx.beginPath();ctx.moveTo(X0,Y0);ctx.lineTo(Xe,Ye);ctx.stroke()};
 line(w*9,'rgba(255,20,50,.10)');line(w*5.5,'rgba(255,30,60,.18)');line(w*4,'rgba(10,0,4,.95)','source-over');
 // dark spiral coils wrapping the beam
 ctx.globalCompositeOperation='source-over';for(let s2=0;s2<2;s2++){ctx.strokeStyle=s2?'rgba(40,0,10,.9)':'rgba(255,40,70,.75)';ctx.lineWidth=s2?2.4:1.4;ctx.beginPath();for(let k=0;k<=60;k++){const q=k/60*grow,ph=q*L/(z*.9)*3.1-t*18+s2*3.14,j=Math.sin(ph)*w*2.3;const px=X0+(X1-X0)*q+nx*j,py=Y0+(Y1-Y0)*q+ny*j;k?ctx.lineTo(px,py):ctx.moveTo(px,py)}ctx.stroke()}
 line(w*2,`rgba(255,30,60,${.85+.15*pul})`);line(w*1.1,'rgba(255,120,140,.9)');line(w*.45,'rgba(255,245,245,1)');
 // energy rings rushing outward along the beam
 ctx.globalCompositeOperation='lighter';for(let k=0;k<6;k++){const q=((t*1.8+k/6)%1)*grow,X=X0+(X1-X0)*q,Y=Y0+(Y1-Y0)*q;ctx.save();ctx.translate(X,Y);ctx.rotate(a);ctx.strokeStyle=`rgba(255,70,100,${.7*(1-q)})`;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(0,0,w*.6,w*(2.6-q),0,0,6.283);ctx.stroke();ctx.restore()}
 // forked lightning off the beam
 for(let k=0;k<3;k++){const q=((Math.sin(t*13+k*2.1)*.5+.5)*.9+.05)*grow,bx=X0+(X1-X0)*q,by=Y0+(Y1-Y0)*q,sd=(k%2?1:-1);ctx.strokeStyle=k%2?'rgba(255,60,90,.8)':'rgba(30,0,8,.9)';ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(bx,by);let px=bx,py=by;for(let n=1;n<=4;n++){px+=cs*z*.35+nx*sd*z*(.25+.2*Math.sin(t*40+n+k));py+=sn*z*.35+ny*sd*z*(.25+.2*Math.sin(t*40+n+k));ctx.lineTo(px,py)}ctx.stroke()}
 // impact flare at the tip
 {const r=w*(5+2*pul),g=ctx.createRadialGradient(Xe,Ye,0,Xe,Ye,r);g.addColorStop(0,'rgba(255,240,240,.95)');g.addColorStop(.25,'rgba(255,40,70,.75)');g.addColorStop(1,'rgba(120,0,20,0)');ctx.fillStyle=g;ctx.fillRect(Xe-r,Ye-r,r*2,r*2);
  ctx.strokeStyle='rgba(255,80,110,.6)';ctx.lineWidth=1.5;for(let k=0;k<6;k++){const ra=t*3+k*1.047,l=r*(.9+.4*Math.sin(t*20+k));ctx.beginPath();ctx.moveTo(Xe,Ye);ctx.lineTo(Xe+Math.cos(ra)*l,Ye+Math.sin(ra)*l*.6);ctx.stroke()}}
 // muzzle: flare + eye
 {const r=w*6,g=ctx.createRadialGradient(X0,Y0,0,X0,Y0,r);g.addColorStop(0,'rgba(255,200,210,.9)');g.addColorStop(.3,'rgba(255,30,60,.55)');g.addColorStop(1,'rgba(100,0,20,0)');ctx.fillStyle=g;ctx.fillRect(X0-r,Y0-r,r*2,r*2)}
 ctx.globalCompositeOperation='source-over';ctx.save();ctx.translate(X0,Y0);ctx.rotate(a+Math.PI/2);const ew=z*.95,eh=z*.46;
 ctx.fillStyle='#0c0006';ctx.beginPath();ctx.moveTo(-ew*1.1,0);ctx.quadraticCurveTo(0,-eh*1.9,ew*1.1,0);ctx.quadraticCurveTo(0,eh*1.9,-ew*1.1,0);ctx.fill();
 ctx.fillStyle='#fff0f0';ctx.beginPath();ctx.moveTo(-ew,0);ctx.quadraticCurveTo(0,-eh*1.6,ew,0);ctx.quadraticCurveTo(0,eh*1.6,-ew,0);ctx.fill();
 const ig=ctx.createRadialGradient(0,0,0,0,0,eh);ig.addColorStop(0,'#ff8a9a');ig.addColorStop(.6,'#ff1a3a');ig.addColorStop(1,'#5a0010');ctx.fillStyle=ig;ctx.beginPath();ctx.arc(0,0,eh*.98,0,6.283);ctx.fill();
 ctx.strokeStyle='rgba(20,0,6,.8)';ctx.lineWidth=1;ctx.beginPath();ctx.arc(0,0,eh*.65,0,6.283);ctx.stroke();ctx.fillStyle='#000';ctx.beginPath();ctx.ellipse(0,0,eh*.18,eh*.78,0,0,6.283);ctx.fill();
 ctx.fillStyle='rgba(255,255,255,.85)';ctx.beginPath();ctx.arc(-eh*.35,-eh*.35,eh*.14,0,6.283);ctx.fill();ctx.restore();
 ctx.restore()}
let BMPID=null;addEventListener('pointerdown',e=>{BMPID=e.pointerId},true);const bmhUp=e=>{if(BMH&&BMH.pid!=null&&e.pointerId===BMH.pid)bmhRelease()};addEventListener('pointerup',bmhUp);addEventListener('pointercancel',bmhUp);addEventListener('blur',()=>{if(BMH)bmhRelease()});
addEventListener('keyup',e=>{if(BMH&&(e.key===String(BMH.i+1)||e.code==='Digit'+(BMH.i+1)))bmhRelease()});

// v59: the manual also counts as a fully trained cultivation art of its grade (base cult 1.0, atk/def/hp .25 each — far above any shop art), on top of its own multipliers
function bmM(){return S&&S.bm?(1+.45*(S.bm.g-1))*(1+.14*8):0}
{const _ag=artAgg;artAgg=function(){const o=_ag();if(bmOn()){const M=bmM();o.cult+=M;o.atk+=.25*M;o.def+=.25*M;o.hp+=.25*M}return o}}
