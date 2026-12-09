// ═════════════ v176 (Kao, preview first): แท่นพิธีโบราณต้นกำเนิด on the centre island of แดนต้นกำเนิดเส้นทางสวรรค์.
// Inside: a luminous dais floating in a cosmic void (planets, eclipse, dark crescent). Boss เทพต้นกำเนิดเกศาดารา (r31 s9) after Kao's
// reference: dark slender god, a black eclipse halo, an ocean of white hair spilling into a gown, a golden ribbon; two shadow attendants
// (horned dark swordsman, pale wraith) join at half HP.
const OAN='เทพต้นกำเนิดเกศาดารา',OAS='แท่นพิธีโบราณต้นกำเนิด',OAG={W:112,H:134,C:{x:56,y:54},R:25,ST:{x:56,y:124}};
const OAA=[{n:'ขุนพลเงาเขาทมิฬ',k:1},{n:'วิญญาณขาวไร้หน้า',k:2}];
function oaSt(){if(!S.mxoa)S.mxoa={kills:0,until:0};return S.mxoa}
const oaReady=()=>S.day>=(oaSt().until|0);
// ── world altar on the centre island
function oaPlace(sc){const D=S.W[sc.w];if(D.oap)return D.oap;const p=nearWalk(sc,1600,1196);D.oap={x:p.x,y:p.y};return D.oap}
{const _r=refreshWorldObjsOf;refreshWorldObjsOf=function(sc){const r=_r(sc);try{if(sc&&sc.kind==='world'&&sc.w==='MX'&&S.W.MX){const p=oaPlace(sc);sc.objs=sc.objs.filter(o=>o.k!=='mxoa');sc.objs.push({k:'mxoa',x:p.x,y:p.y,r:4,mc:'#fff1c8',lab:OAS,use:oaOpen,draw:oaAltarDraw})}}catch(e){mxErr(e)}return r}}
function oaAltarDraw(o,t){const z=TZ(),X=sx(o.x),Y=sy(o.y),on=oaReady()?1:.35;ctx.save();
 ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(X,Y+z*.4,z*6.2,z*2.5,0,0,6.283);ctx.fill();
 // stepped round dais
 for(const[r,c,h]of[[6,'#bdb3cc',.9],[4.8,'#d8d0e4',.7],[3.5,'#efe8f6',.55]]){ctx.fillStyle='#7a7090';ctx.beginPath();ctx.ellipse(X,Y-z*h+z*.35,z*r,z*r*.42,0,0,6.283);ctx.fill();ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(X,Y-z*h,z*r,z*r*.42,0,0,6.283);ctx.fill()}
 ctx.globalCompositeOperation='lighter';const Yt=Y-z*.55;
 ctx.strokeStyle=`rgba(255,215,140,${.55*on})`;ctx.lineWidth=1.5;for(const r of[3.1,2.3]){ctx.beginPath();ctx.ellipse(X,Yt,z*r,z*r*.42,0,0,6.283);ctx.stroke()}
 ctx.beginPath();for(let i=0;i<16;i++){const a=i/16*6.283+t*.2,c=Math.cos(a),s=Math.sin(a);ctx.moveTo(X+c*z*2.3,Yt+s*z*2.3*.42);ctx.lineTo(X+c*z*3.1,Yt+s*z*3.1*.42)}ctx.stroke();
 glowDot(X,Yt,z*4,'#ffe6a8',.35*on);ctx.globalCompositeOperation='source-over';
 // 8 white obelisks, back half first
 const ob=[];for(let i=0;i<8;i++){const a=i/8*6.283+.2;ob.push({a,x:X+Math.cos(a)*z*5.3,y:Y-z*.8+Math.sin(a)*z*5.3*.42})}ob.sort((a,b)=>a.y-b.y);
 for(const b of ob){const h=z*(3.2+.8*Math.sin(b.a*3));ctx.fillStyle='#4a4260';ctx.fillRect(b.x-z*.42,b.y-h,z*.84,h);ctx.fillStyle='#e8e2f2';ctx.fillRect(b.x-z*.42,b.y-h,z*.6,h);ctx.beginPath();ctx.moveTo(b.x-z*.42,b.y-h);ctx.lineTo(b.x,b.y-h-z*.6);ctx.lineTo(b.x+z*.42,b.y-h);ctx.fill();
  ctx.globalCompositeOperation='lighter';ctx.fillStyle=`rgba(255,210,130,${(.5+.4*Math.sin(t*2+b.a*2))*on})`;for(let k=0;k<3;k++)ctx.fillRect(b.x-z*.12,b.y-h+z*(.5+k*.8),z*.24,z*.4);ctx.globalCompositeOperation='source-over'}
 // floating eclipse with white corona and silk ribbons
 const ey=Y-z*8.5+Math.sin(t*.8)*z*.3,er=z*2.2;ctx.globalCompositeOperation='lighter';glowDot(X,ey,er*2.6,'#fff1d0',.55*on);
 for(let i=0;i<10;i++){const a=i/10*6.283+t*.15;ctx.strokeStyle=`rgba(255,245,225,${.35*on})`;ctx.lineWidth=z*.18;ctx.beginPath();ctx.moveTo(X+Math.cos(a)*er,ey+Math.sin(a)*er);ctx.quadraticCurveTo(X+Math.cos(a+.5)*er*2,ey+Math.sin(a+.5)*er*2,X+Math.cos(a+.9)*er*(2.4+.3*Math.sin(t+i)),ey+Math.sin(a+.9)*er*(2.4+.3*Math.sin(t+i)));ctx.stroke()}
 ctx.globalCompositeOperation='source-over';ctx.fillStyle='#07050d';ctx.beginPath();ctx.arc(X,ey,er,0,6.283);ctx.fill();ctx.strokeStyle=`rgba(255,250,235,${.9*on})`;ctx.lineWidth=z*.16;ctx.stroke();
 // light pillar down to the dais
 ctx.globalCompositeOperation='lighter';const g=ctx.createLinearGradient(0,ey,0,Yt);g.addColorStop(0,`rgba(255,240,210,${.0})`);g.addColorStop(1,`rgba(255,230,180,${.35*on})`);ctx.fillStyle=g;ctx.fillRect(X-z*.5,ey+er,z,Yt-ey-er);
 for(let i=0;i<6;i++){const p=((t*.25+i/6)%1),sx0=X+Math.sin(i*2.3+t)*z*3;oaSpark(sx0,Yt-p*z*7,z*.35*(1-p),.8*(1-p)*on)}
 ctx.restore()}
function oaSpark(X,Y,r,a){ctx.fillStyle=`rgba(255,250,235,${a})`;ctx.beginPath();ctx.moveTo(X,Y-r*2);ctx.quadraticCurveTo(X,Y,X+r*2,Y);ctx.quadraticCurveTo(X,Y,X,Y+r*2);ctx.quadraticCurveTo(X,Y,X-r*2,Y);ctx.quadraticCurveTo(X,Y,X,Y-r*2);ctx.fill()}
function oaOpen(){const s=oaSt(),[r,ss]=rsOf(Lof(31,9));
 modal(headH('祭',OAS,'กลางเกาะต้นกำเนิด · ใต้สุริยคราสนิรันดร์','#c8a860')+`<p>แท่นหินขาวโบราณสามชั้น ล้อมด้วยเสาหินแปดต้นสลักอักษรทอง เหนือแท่นมีสุริยคราสสีดำลอยนิ่ง รัศมีขาวไหลลงมาราวเส้นผม ผู้เฒ่ากล่าวว่านี่คือที่ซึ่ง<b style="color:#fff1c8">${OAN}</b>เคยทอเส้นทางสวรรค์ขึ้นจากความว่างเปล่า</p>
 <p class="note">ผู้รอคอยภายใน: ${OAN} · ${rName(r,ss)} · บอสระดับมหาจักรพรรดิ · เมื่อพลังเหลือครึ่งจะอัญเชิญเงาสองตน</p>`+
 (oaReady()?`<div class="bs"><button class="sbtn hot" data-a="oago">ก้าวขึ้นแท่นพิธี</button></div>`:`<p class="note">แท่นพิธีกำลังฟื้นพลัง · เปิดอีกครั้งวันที่ ${s.until}</p>`))}
{const _ax=actX;actX=function(k,v,x){if(k==='oago'){oaGo();return true}if(k==='mxd'&&v==='oa'){oaGo(1);return true}return _ax.apply(this,arguments)}}
function oaGo(test){closeModal&&closeModal();if(!test&&!oaReady())return;const from=SC&&SC.w==='MX'&&SC.kind==='world'?{x:PL.x,y:PL.y+3}:(()=>{const p=S.W.MX&&S.W.MX.oap;return p?{x:p.x,y:p.y+4}:{x:1600,y:1200}})();
 loading(OAS,'ก้าวขึ้นสู่ความว่างเปล่าเหนือดวงดาว...',()=>{const sc=oaScene(from);setScene(sc,sc.start.x,sc.start.y);S.p.where={k:'dun',id:'mxoa',w:'MX'};sc.oaT=performance.now()/1000})}
// ── the arena
function oaScene(from){const{W,H,C,R:RR,ST}=OAG,sc=mkScene('dun',W,H);sc.ref={w:'MX',x:from.x,y:from.y,L:Lof(31,9),kind:'rift',name:OAS,cs:7171,id:'mxoa'};sc.w='MX';sc.oa=1;
 const t=sc.t,I=(x,y)=>y*W+x;t.fill(7);
 for(let y=2;y<H-2;y++)for(let x=2;x<W-2;x++){const d=hyp(x+.5-C.x,y+.5-C.y);if(d<RR)t[I(x,y)]=d<5.5?11:9}
 for(let y=Math.floor(C.y+RR-2);y<H-8;y++)for(let x=Math.floor(C.x-2);x<=C.x+1;x++)t[I(x,y)]=2;
 for(let y=H-14;y<H-2;y++)for(let x=Math.floor(C.x-7);x<=C.x+6;x++)if(hyp(x+.5-ST.x,y+.5-(ST.y-1))<5.6)t[I(x,y)]=9;
 for(let i=0;i<W*H;i++)sc.walk[i]=IWALK[t[i]];
 sc.pal={7:[4,3,12],9:[64,56,92],11:[120,100,80],2:[96,86,140],0:[40,36,48]};
 sc.start={x:ST.x,y:ST.y};sc.bossAt={x:C.x,y:C.y-2};sc.name=OAS;bakeInterior(sc);oaPaint(sc);
 sc.objs.push({k:'exit',x:ST.x,y:ST.y+4,r:1.3,portal:1});
 for(let i=0;i<12;i++){const a=i/12*6.283+.13;sc.objs.push({k:'oacol',x:C.x+Math.cos(a)*(RR-1.2),y:C.y+Math.sin(a)*(RR-1.2),r:.7,i,h:6+3*hash2(i,7),draw:oaColDraw})}
 MXFT=4;const e=mkFoe(Lof(31,9),'MX',sc.bossAt.x,sc.bossAt.y,{boss:1,T:{n:OAN,sp:'man',hum:1,pal:['#0a0814','#fff1d0'],hp:4,at:1.8,df:1.7,oa:1},name:OAN});MXFT=null;
 e.oaB=1;e.mhp*=1000;e.hp=e.mhp;e.oaW=0;e.stun=1e9;e.fsk=1e9;e.mxtg=15;e.dark=2;if(e.spd)e.spd*=.3;e.oaS=3;e.oaI=-1;sc.foes.push(e);return sc}
function oaPaint(sc){const{W,H,C,R:RR}=OAG,c=sc.cv.getContext('2d'),S8=TS,X=C.x*S8,Y=C.y*S8,t=sc.t;c.save();
 // void: nebula + stars
 c.globalCompositeOperation='lighter';for(const[x,y,r,col]of[[.2,.25,.35,'110,60,200'],[.8,.3,.3,'60,80,210'],[.5,.85,.4,'150,70,190'],[.15,.75,.25,'70,110,220'],[.85,.8,.3,'120,60,180']]){const g=c.createRadialGradient(x*W*S8,y*H*S8,0,x*W*S8,y*H*S8,r*W*S8);g.addColorStop(0,`rgba(${col},.32)`);g.addColorStop(1,`rgba(${col},0)`);c.fillStyle=g;c.fillRect(0,0,W*S8,H*S8)}
 for(let i=0;i<W*H*.9;i++){const x=hash2(i,3)*W,y=hash2(7,i)*H;if(t[(y|0)*W+(x|0)]!==7)continue;const b=hash2(i,i+1);c.fillStyle=`rgba(${b<.2?'255,220,200':b<.5?'210,220,255':'255,255,255'},${.25+b*.6})`;c.fillRect(x*S8,y*S8,b>.93?2:1,b>.93?2:1)}
 // dais: golden glow, rune rings, silk strands, sparkles
 const g=c.createRadialGradient(X,Y,0,X,Y,RR*S8);g.addColorStop(0,'rgba(255,220,160,.28)');g.addColorStop(.6,'rgba(160,140,230,.08)');g.addColorStop(1,'rgba(160,140,220,0)');c.fillStyle=g;c.beginPath();c.arc(X,Y,RR*S8,0,6.283);c.fill();
 c.globalCompositeOperation='source-over';c.strokeStyle='rgba(70,60,100,.55)';c.lineWidth=S8*.6;c.beginPath();c.arc(X,Y,(RR-.3)*S8,0,6.283);c.stroke();
 c.globalCompositeOperation='lighter';for(const[r,a]of[[RR-2,.5],[17,.45],[11,.5],[5.5,.7]]){c.strokeStyle=`rgba(255,210,130,${a})`;c.lineWidth=2;c.beginPath();c.arc(X,Y,r*S8,0,6.283);c.stroke();c.beginPath();for(let k=0;k<Math.round(r*4);k++){const q=k/(r*4)*6.283;c.moveTo(X+Math.cos(q)*(r-.6)*S8,Y+Math.sin(q)*(r-.6)*S8);c.lineTo(X+Math.cos(q)*(r-(k%4?.3:1))*S8,Y+Math.sin(q)*(r-(k%4?.3:1))*S8)}c.stroke()}
 c.font=`${Math.round(S8*1.4)}px serif`;c.textAlign='center';c.textBaseline='middle';c.fillStyle='rgba(255,220,150,.5)';const gl='源天道祭星神命元';for(let k=0;k<24;k++){const q=k/24*6.283;c.save();c.translate(X+Math.cos(q)*14*S8,Y+Math.sin(q)*14*S8);c.rotate(q+Math.PI/2);c.fillText(gl[k%gl.length],0,0);c.restore()}
 for(let k=0;k<90;k++){const q=hash2(k,4)*6.283,r0=4+hash2(4,k)*4,r1=RR*(.7+hash2(k,k)*.32);let x=X+Math.cos(q)*r0*S8,y=Y+Math.sin(q)*r0*S8;c.strokeStyle=`rgba(255,252,240,${.06+hash2(k,9)*.12})`;c.lineWidth=1+hash2(k,2)*2.5;c.beginPath();c.moveTo(x,y);const bend=(hash2(k,5)-.5)*1.4;c.bezierCurveTo(X+Math.cos(q+bend*.3)*r1*.45*S8,Y+Math.sin(q+bend*.3)*r1*.45*S8,X+Math.cos(q+bend*.7)*r1*.8*S8,Y+Math.sin(q+bend*.7)*r1*.8*S8,X+Math.cos(q+bend)*r1*S8,Y+Math.sin(q+bend)*r1*S8);c.stroke()}
 for(let k=0;k<60;k++){const q=hash2(k,11)*6.283,r=hash2(11,k)*(RR-1),x=X+Math.cos(q)*r*S8,y=Y+Math.sin(q)*r*S8,s=1+hash2(k,13)*2.5;c.fillStyle=`rgba(255,250,235,${.4+hash2(k,1)*.5})`;c.beginPath();c.moveTo(x,y-s*2);c.quadraticCurveTo(x,y,x+s*2,y);c.quadraticCurveTo(x,y,x,y+s*2);c.quadraticCurveTo(x,y,x-s*2,y);c.quadraticCurveTo(x,y,x,y-s*2);c.fill()}
 oaVoid(c,S8);
 // light bridge
 const bx=(C.x-2)*S8,by0=(C.y+RR-2)*S8,by1=(H-8)*S8;const bg=c.createLinearGradient(bx,0,bx+4*S8,0);bg.addColorStop(0,'rgba(200,180,255,0)');bg.addColorStop(.5,'rgba(230,220,255,.35)');bg.addColorStop(1,'rgba(200,180,255,0)');c.fillStyle=bg;c.fillRect(bx,by0,4*S8,by1-by0);
 c.restore()}
function oaColDraw(o,t){const z=TZ(),X=sx(o.x),Y=sy(o.y),h=z*o.h,w=z*.9;ctx.save();ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(X,Y+z*.2,w*1.1,w*.45,0,0,6.283);ctx.fill();
 const g=ctx.createLinearGradient(X-w/2,0,X+w/2,0);g.addColorStop(0,'#8a80a0');g.addColorStop(.45,'#f2eef8');g.addColorStop(1,'#a69cba');ctx.fillStyle=g;ctx.fillRect(X-w/2,Y-h,w,h);ctx.fillStyle='#fff8e8';ctx.fillRect(X-w*.65,Y-h-z*.3,w*1.3,z*.3);ctx.fillRect(X-w*.65,Y-z*.3,w*1.3,z*.3);
 ctx.globalCompositeOperation='lighter';ctx.fillStyle=`rgba(255,200,110,${.45+.35*Math.sin(t*1.7+o.i)})`;ctx.font=`bold ${Math.round(z*.7)}px serif`;ctx.textAlign='center';ctx.textBaseline='middle';for(let k=0;k<3;k++)ctx.fillText('源天祭'[k],X,Y-h+z*(1.2+k*1.1));
 const b=Math.sin(t*1.2+o.i)*z*.25;glowDot(X,Y-h-z*1.2+b,z*1.1,'#ffe6a8',.6);oaSpark(X,Y-h-z*1.2+b,z*.22,.9);ctx.restore()}
// ── sky: one cached backdrop (eclipse, planets, dark crescent ribbon) drawn with gentle parallax + live sparkles
function oaVoid(c,S8){const{C,R:RR}=OAG,X=C.x*S8,Y=C.y*S8;c.save();
 // dark crescent ribbon wrapping the west and north of the dais, starry inside
 c.beginPath();c.ellipse(X-2*S8,Y-3*S8,(RR+17)*S8,(RR+19)*S8,0,Math.PI*.62,Math.PI*1.55);c.ellipse(X+1*S8,Y-1*S8,(RR+6)*S8,(RR+8)*S8,0,Math.PI*1.55,Math.PI*.62,true);c.closePath();c.fillStyle='rgba(2,1,6,.95)';c.fill();c.save();c.clip();
 for(let i=0;i<900;i++){const b=Math.random();c.fillStyle=`rgba(${b<.3?'190,170,255':'255,255,255'},${.3+b*.7})`;c.fillRect(Math.random()*OAG.W*S8,Math.random()*OAG.H*S8,b>.95?2:1,b>.95?2:1)}
 for(const[x,y,r,col]of[[-30,-10,10,'120,90,255'],[-20,-34,9,'255,130,180'],[10,-40,8,'90,160,255']]){const gr=c.createRadialGradient(X+x*S8,Y+y*S8,0,X+x*S8,Y+y*S8,r*S8);gr.addColorStop(0,`rgba(${col},.45)`);gr.addColorStop(1,`rgba(${col},0)`);c.fillStyle=gr;c.fillRect(0,0,OAG.W*S8,OAG.H*S8)}c.restore();
 c.fillStyle='rgba(2,1,6,.9)';for(let i=0;i<46;i++){const a=Math.PI*(.64+i/46*.9),x=X-2*S8+Math.cos(a)*(RR+17.5)*S8,y=Y-3*S8+Math.sin(a)*(RR+19.5)*S8;c.save();c.translate(x,y);c.rotate(a+Math.random()*.8);c.beginPath();c.moveTo(0,0);c.lineTo(S8*(1+Math.random()*2),-S8*.4);c.lineTo(S8*.3,S8*.6);c.fill();c.restore()}
 // planets drifting in the void
 for(const[x,y,r,c1,c2,ring]of[[-40,30,3.4,'#a888d8','#2a1c48',0],[38,-30,4.2,'#e8c8a0','#4a2a30',1],[44,22,2.6,'#9fd0ff','#142850',0],[-44,-22,2.2,'#ffb08a','#3a1828',1],[30,52,2.8,'#c0b0ff','#24184a',0],[-14,-44,1.6,'#ffe0b0','#503020',0]]){const px=X+x*S8,py=Y+y*S8,R0=r*S8,gr=c.createRadialGradient(px-R0*.35,py-R0*.35,R0*.1,px,py,R0);gr.addColorStop(0,c1);gr.addColorStop(1,c2);
  if(ring){c.strokeStyle='rgba(230,210,190,.55)';c.lineWidth=R0*.14;c.beginPath();c.ellipse(px,py,R0*2,R0*.5,-.3,Math.PI,6.283);c.stroke()}c.fillStyle=gr;c.beginPath();c.arc(px,py,R0,0,6.283);c.fill();if(ring){c.beginPath();c.ellipse(px,py,R0*2,R0*.5,-.3,0,Math.PI);c.stroke()}}
 // eclipse hanging north of the dais
 const ex=X,ey=Y-(RR+13)*S8,er=8*S8;let gr=c.createRadialGradient(ex,ey,er*.9,ex,ey,er*2.3);gr.addColorStop(0,'rgba(255,245,230,.7)');gr.addColorStop(.3,'rgba(210,190,255,.22)');gr.addColorStop(1,'rgba(150,120,220,0)');c.fillStyle=gr;c.fillRect(ex-er*2.4,ey-er*2.4,er*4.8,er*4.8);
 c.fillStyle='#030207';c.beginPath();c.arc(ex,ey,er,0,6.283);c.fill();c.strokeStyle='rgba(255,252,240,.95)';c.lineWidth=3;c.stroke();
 c.globalCompositeOperation='lighter';for(let i=0;i<40;i++){const a=i/40*6.283;c.strokeStyle=`rgba(255,248,230,${.12+Math.random()*.2})`;c.lineWidth=1+Math.random()*3;c.beginPath();c.moveTo(ex+Math.cos(a)*er,ey+Math.sin(a)*er);c.quadraticCurveTo(ex+Math.cos(a+.4)*er*1.6,ey+Math.sin(a+.4)*er*1.6,ex+Math.cos(a+.7)*er*(1.9+Math.random()*.5),ey+Math.sin(a+.7)*er*(1.9+Math.random()*.5));c.stroke()}
 c.restore()}
let OASKY=null;
function oaSkySpr(W,H){if(OASKY&&OASKY.W===W&&OASKY.H===H)return OASKY.c;const q=.5,c=document.createElement('canvas');c.width=Math.ceil(W*q*1.2);c.height=Math.ceil(H*q*1.2);const g=c.getContext('2d'),w=c.width,h=c.height;
 // dark crescent ribbon (black with stars inside) sweeping around the top-left
 g.save();g.beginPath();g.ellipse(w*.42,h*.42,w*.62,h*.6,-.25,Math.PI*1.02,Math.PI*1.92);g.ellipse(w*.47,h*.47,w*.53,h*.5,-.25,Math.PI*1.92,Math.PI*1.02,true);g.closePath();g.fillStyle='rgba(4,2,10,.92)';g.fill();g.clip();
 for(let i=0;i<500;i++){const b=Math.random();g.fillStyle=`rgba(${b<.3?'190,170,255':'255,255,255'},${.3+b*.7})`;g.fillRect(Math.random()*w,Math.random()*h,b>.95?2:1,b>.95?2:1)}
 for(const[x,y,r,col]of[[.2,.15,.12,'120,90,255'],[.55,.05,.1,'255,130,180'],[.85,.25,.09,'90,160,255']]){const gr=g.createRadialGradient(x*w,y*h,0,x*w,y*h,r*w);gr.addColorStop(0,`rgba(${col},.5)`);gr.addColorStop(1,`rgba(${col},0)`);g.fillStyle=gr;g.fillRect(0,0,w,h)}g.restore();
 // tattered flecks along the ribbon edge
 g.fillStyle='rgba(4,2,10,.85)';for(let i=0;i<40;i++){const a=Math.PI*(1.05+i/40*.85),r=1.0+Math.random()*.06,x=w*.42+Math.cos(a)*w*.62*r,y=h*.42+Math.sin(a)*h*.6*r;g.save();g.translate(x,y);g.rotate(a+Math.random());g.beginPath();g.moveTo(0,0);g.lineTo(w*.02*(1+Math.random()),-h*.01);g.lineTo(w*.006,h*.012);g.fill();g.restore()}
 // planets
 const pl=[[.08,.18,.035,'#a888d8','#3a2860',0],[.3,.1,.05,'#e8c8a0','#5a3a40',1],[.7,.12,.028,'#9fd0ff','#1a3060',0],[.9,.4,.04,'#ffb08a','#4a2030',1],[.06,.55,.03,'#c0b0ff','#30205a',0]];
 for(const[x,y,r,c1,c2,ring]of pl){const X=x*w,Y=y*h,R=r*w,gr=g.createRadialGradient(X-R*.35,Y-R*.35,R*.1,X,Y,R);gr.addColorStop(0,c1);gr.addColorStop(1,c2);if(ring){g.strokeStyle='rgba(230,210,190,.5)';g.lineWidth=R*.12;g.beginPath();g.ellipse(X,Y,R*1.9,R*.5,-.3,Math.PI,6.283);g.stroke()}g.fillStyle=gr;g.beginPath();g.arc(X,Y,R,0,6.283);g.fill();if(ring){g.beginPath();g.ellipse(X,Y,R*1.9,R*.5,-.3,0,Math.PI);g.stroke()}}
 // crescent moons
 for(const[x,y,r]of[[.62,.2,.02],[.78,.06,.015]]){g.fillStyle='rgba(255,200,170,.9)';g.beginPath();g.arc(x*w,y*h,r*w,0,6.283);g.fill();g.globalCompositeOperation='destination-out';g.beginPath();g.arc(x*w+r*w*.4,y*h-r*w*.2,r*w*.9,0,6.283);g.fill();g.globalCompositeOperation='source-over'}
 // big eclipse with soft corona
 const ex=w*.5,ey=h*.22,er=h*.13;let gr=g.createRadialGradient(ex,ey,er*.9,ex,ey,er*2.4);gr.addColorStop(0,'rgba(255,245,230,.75)');gr.addColorStop(.3,'rgba(210,190,255,.25)');gr.addColorStop(1,'rgba(150,120,220,0)');g.fillStyle=gr;g.fillRect(0,0,w,h);
 g.fillStyle='#030207';g.beginPath();g.arc(ex,ey,er,0,6.283);g.fill();g.strokeStyle='rgba(255,252,240,.95)';g.lineWidth=2;g.stroke();
 OASKY={W,H,c};return c}
function oaSky(t){ctx.save();ctx.setTransform(1,0,0,1,0,0);const W=ctx.canvas.width,H=ctx.canvas.height;
 const v=ctx.createRadialGradient(W/2,H*.55,Math.min(W,H)*.3,W/2,H*.55,Math.max(W,H)*.75);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(20,8,40,.55)');ctx.fillStyle=v;ctx.fillRect(0,0,W,H);
  ctx.globalCompositeOperation='lighter';const P=SC.oaP||(SC.oaP=[...Array(40)].map(()=>({x:Math.random(),y:Math.random(),v:.01+Math.random()*.03,s:.5+Math.random(),p:Math.random()*9})));const z=TZ()*(W/cw);
 for(const m of P){m.y-=m.v*.016;if(m.y<0)m.y=1;oaSpark(m.x*W+Math.sin(t*.5+m.p)*z,m.y*H,z*.12*m.s,.5+.4*Math.sin(t*2+m.p))}
 ctx.restore()}
{const _n=nightFx;nightFx=function(t){_n.apply(this,arguments);if(!(SC&&SC.oa))return;const tf=ctx.getTransform();try{oaSky(t);oaTick(t)}catch(e){mxErr(e)}finally{ctx.setTransform(tf);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'}}}
{const _cc=clampCam;clampCam=function(snap){if(!(SC&&SC.oa))return _cc.apply(this,arguments);const D=window.__oaCam;if(D){cam.z=baseZ()*D.z*(1+.06*OAPUNCH);cam.x=D.x*TS;cam.y=D.y*TS;return}const{C}=OAG,d=hyp(C.x-PL.x,C.y-PL.y);if(d>34)return _cc.apply(this,arguments);const k=clamp((34-d)/14,0,1),z=baseZ()*(1-.32*k)*(1+.06*OAPUNCH);cam.z=z;
 const vw=cw/z,vh=ch/z,W=SC.W*TS,H=SC.H*TS;let tx=(PL.x+(C.x-PL.x)*.4*k)*TS,ty=(PL.y+(C.y-8-PL.y)*.55*k)*TS;tx=W<=vw?W/2:clamp(tx,vw/2,W-vw/2);ty=H<=vh?H/2:clamp(ty,vh/2,H-vh/2);if(snap){cam.x=tx;cam.y=ty}else{cam.x+=(tx-cam.x)*.15;cam.y+=(ty-cam.y)*.15}}}
// ── boss wake + phases
function oaBoss(){return SC&&SC.oa?SC.foes.find(e=>e.oaB&&!e.dead):null}
function oaTick(t){const e=oaBoss();if(!e)return;e.fsk=1e9;
 if(!e.oaW){if(hyp(PL.x-e.x,PL.y-e.y)<17){e.oaW=1;e.stun=0;e.aggro=true;e.oaS=2.5;banner(OAN,'ผู้ทอเส้นทางสวรรค์ลืมตาขึ้นจากความว่างเปล่า','#fff1c8',3.4,1,1);shake(16);oaFlash(.9,'255,245,225');sparks(e.x,e.y-6,'#fff1d0',90,1,9)}return}
 if(!e.oaH&&e.hp<e.mhp*.5){e.oaH=1;oaSummon(e)}}
function oaFlash(a,c){fxAdd({layer:'s',T:.9,x:PL.x,y:PL.y,draw(f,p){ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.globalCompositeOperation='lighter';ctx.fillStyle=`rgba(${c},${a*(1-p)*(1-p)})`;ctx.fillRect(0,0,ctx.canvas.width,ctx.canvas.height);ctx.restore()}})}
function oaSummon(e){oaName(e,'อัญเชิญเงาคู่');shake(14);oaFlash(.6,'200,180,255');
 for(const[i,dx]of[[0,-7],[1,7]]){const p=nearWalk(SC,e.x+dx,e.y+3);MXFT=4;const a=mkFoe(Lof(31,6),'MX',p.x,p.y,{T:{n:OAA[i].n,sp:'man',hum:1,pal:i?['#f4f2fa','#ffffff']:['#0a0812','#b8a0ff'],hp:1.4,at:1.4,df:1.3,oaA:i+1},name:OAA[i].n});MXFT=null;a.oaA=i+1;a.aggro=true;a.dark=2;a.mxtg=14;SC.foes.push(a);pillar(p.x,p.y,i?'#ffffff':'#7a5aff',1.4,1);sparks(p.x,p.y-2,i?'#ffffff':'#8a6aff',50,1,6)}}
// boss AI: rotating skills every 3.8-5.4 s
const OAK=['ม่านเกศาสวรรค์','โซ่ทองผูกดารา','ดาวเคราะห์ร่วง','สุริยคราสต้นกำเนิด','จันทร์เสี้ยวทมิฬกลืนฟ้า','เส้นทางสวรรค์ต้นกำเนิด'];
{const _ai=foeAI;foeAI=function(e,dt){if(e.oaB&&!e.oaW)return;const r=_ai.apply(this,arguments);try{if(e.oaB&&!e.dead&&e.oaW){e.fsk=1e9;const B=SC.bossAt,d=hyp(e.x-B.x,e.y-B.y);if(d>7){e.x=B.x+(e.x-B.x)/d*7;e.y=B.y+(e.y-B.y)/d*7}e.oaS-=dt;if(e.oaS<=0&&hyp(PL.x-e.x,PL.y-e.y)<30){e.oaS=3.8+Math.random()*1.6;oaCast(e)}}
 if(e.oaA&&!e.dead&&e.aggro){e.oaK=(e.oaK==null?2+Math.random()*2:e.oaK)-dt;if(e.oaK<=0&&hyp(PL.x-e.x,PL.y-e.y)<14){e.oaK=4+Math.random()*2;e.fsk=1e9;(e.oaA===1?oaSlash:oaWail)(e)}}}catch(err){mxErr(err)}return r}}
function oaCast(e,k){if(k==null){if(e.hp<e.mhp*.35&&((e.oaU=(e.oaU||0)+1)%3===1))k=5;else k=e.oaI=((e.oaI||0)+1)%5}if(k===5)e.oaS=Math.max(e.oaS||0,6.5);e.oaCA={k,s:null};oaCine(e,k);setTimeout(()=>{OAPUNCH=1},OAREL[k]*1000);oaName(e,OAK[k]);[oaVeil,oaChain,oaPlanets,oaEclipse,oaCrescent,oaUlt][k](e)}

// ── cinematic frame for every cast: giant avatar of the god behind her, a vast vertical rune wheel, letterbox + colour grade
const OACOL=['255,244,225','255,214,130','255,190,150','240,236,255','200,160,255','255,226,160'];
function oaCine(e,k){const T=OACD[k]+.4,col=OACOL[k],big=k===5||k===3;
 fxAdd({layer:'g',T,x:e.x,y:e.y,draw(f){const z=TZ(),t=f.t,P=oaSprite(),X=sx(e.x),Y=sy(e.y),al=ez(Math.min(1,t/.5))*Math.min(1,(T-t)/.6);if(al<=0)return;ctx.save();
  // avatar: the hair+moon layer projected huge and luminous behind the boss
  const S=z*OABH/1150*(big?2.6:2),face=PL.x<e.x?-1:1;ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.22*al;ctx.translate(X,Y-z*4);ctx.scale(S*face,S);ctx.drawImage(P.c,-P.OX,-P.OY);ctx.restore();
  ctx.save();ctx.globalCompositeOperation='lighter';const cy=Y-z*15;oaRune(X,cy,z*(big?20:15)*ez(Math.min(1,t/.6)),1,t*.5,.55*al,`rgba(${col},1)`,12);oaRune(X,cy,z*(big?13:9),1,-t*.8,.45*al,`rgba(${col},1)`,8);
  oaRays(X,cy,18,z*(big?36:26),.03,col,.18*al,t*.1);ctx.restore()}});
 fxAdd({layer:'s',T,x:e.x,y:e.y,draw(f){const t=f.t,al=ez(Math.min(1,t/.4))*Math.min(1,(T-t)/.5);if(al<=0)return;ctx.save();ctx.setTransform(1,0,0,1,0,0);const W=ctx.canvas.width,H=ctx.canvas.height,bh=H*.085*al;
  const g=ctx.createRadialGradient(W/2,H/2,Math.min(W,H)*.3,W/2,H/2,Math.max(W,H)*.75);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,`rgba(6,0,18,${.55*al})`);ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  ctx.globalCompositeOperation='soft-light';ctx.fillStyle=`rgba(${col},${.25*al})`;ctx.fillRect(0,0,W,H);ctx.globalCompositeOperation='source-over';
  ctx.fillStyle='#000';ctx.fillRect(0,0,W,bh);ctx.fillRect(0,H-bh,W,bh);ctx.fillStyle=`rgba(${col},${.6*al})`;ctx.fillRect(0,bh,W,1.5);ctx.fillRect(0,H-bh-1.5,W,1.5);ctx.restore()}})}
function oaName(e,n){floatTxt(e.x,e.y-17,n+'!','#fff1c8');fxAdd({layer:'s',T:1.9,x:e.x,y:e.y,draw(f,p){const a=p<.15?p/.15:p>.7?(1-p)/.3:1;ctx.save();ctx.setTransform(1,0,0,1,0,0);const W=ctx.canvas.width,H=ctx.canvas.height,fs=Math.round(Math.min(W*.045,H*.06));ctx.globalAlpha=Math.max(0,a);ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=`bold ${fs}px serif`;ctx.fillStyle='rgba(30,16,60,.55)';ctx.fillText(n,W/2+2,H*.16+3);ctx.fillStyle='#fffaf0';ctx.fillText(n,W/2,H*.16);ctx.font=`${Math.round(fs*.38)}px serif`;ctx.fillStyle='#ffd890';ctx.fillText('— '+OAN+' —',W/2,H*.16+fs*.95);ctx.restore()}})}
const oaHead=e=>({x:e.x,y:e.y-9.5}),oaHand=e=>({x:e.x+4.2,y:e.y-7.2});
// ── grand skill fx helpers
const OAGL='天地玄黃宇宙洪荒日月盈昃辰宿列張';
function oaRune(X,Y,r,sq,t,al,col,n){if(r<2)return;ctx.save();ctx.translate(X,Y);ctx.scale(1,sq);ctx.globalAlpha=Math.max(0,Math.min(1,al));ctx.strokeStyle=col;ctx.fillStyle=col;ctx.lineWidth=Math.max(1,r*.014);
 for(const k of[1,.86,.5]){ctx.beginPath();ctx.arc(0,0,r*k,0,6.283);ctx.stroke()}
 n=n||8;ctx.beginPath();for(let i=0;i<=n;i++){const a=t*.3+i*(6.283/n)*3;i?ctx.lineTo(Math.cos(a)*r*.86,Math.sin(a)*r*.86):ctx.moveTo(Math.cos(a)*r*.86,Math.sin(a)*r*.86)}ctx.stroke();
 ctx.beginPath();for(let i=0;i<=6;i++){const a=-t*.5+i/6*6.283;i?ctx.lineTo(Math.cos(a)*r*.5,Math.sin(a)*r*.5):ctx.moveTo(Math.cos(a)*r*.5,Math.sin(a)*r*.5)}ctx.stroke();
 ctx.font=`${Math.max(8,Math.round(r*.1))}px serif`;ctx.textAlign='center';ctx.textBaseline='middle';for(let i=0;i<16;i++){const a=-t*.5+i/16*6.283;ctx.save();ctx.translate(Math.cos(a)*r*.93,Math.sin(a)*r*.93);ctx.rotate(a+1.57);ctx.fillText(OAGL[i],0,0);ctx.restore()}
 ctx.restore()}
function oaScreen(col,a){if(a<=0)return;ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.globalCompositeOperation='source-over';ctx.fillStyle=`rgba(${col},${Math.min(1,a)})`;ctx.fillRect(0,0,ctx.canvas.width,ctx.canvas.height);ctx.restore()}
function oaRays(X,Y,n,len,w,col,al,rot){if(al<=0)return;ctx.save();ctx.globalCompositeOperation='lighter';for(let i=0;i<n;i++){const a=rot+i/n*6.283+hash2(i,4)*.25,l=len*(.55+.45*hash2(i,8)),g=ctx.createLinearGradient(X,Y,X+Math.cos(a)*l,Y+Math.sin(a)*l);g.addColorStop(0,`rgba(${col},${al})`);g.addColorStop(1,`rgba(${col},0)`);ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(X,Y);ctx.lineTo(X+Math.cos(a-w)*l,Y+Math.sin(a-w)*l);ctx.lineTo(X+Math.cos(a+w)*l,Y+Math.sin(a+w)*l);ctx.closePath();ctx.fill()}ctx.restore()}
function oaFlare(X,Y,s,al){ctx.save();ctx.globalCompositeOperation='lighter';glowDot(X,Y,s*1.2,'#ffffff',al);ctx.strokeStyle=`rgba(255,252,240,${al})`;ctx.lineCap='round';for(const[a,l]of[[0,3],[1.571,2.2],[.785,1],[2.356,1]]){ctx.lineWidth=s*.08;ctx.beginPath();ctx.moveTo(X-Math.cos(a)*s*l,Y-Math.sin(a)*s*l);ctx.lineTo(X+Math.cos(a)*s*l,Y+Math.sin(a)*s*l);ctx.stroke()}ctx.restore()}
// 1. heavenly hair veil: a tide of white hair surges out from the god in a 145° fan
function oaVeil(e){const a0=Math.atan2(PL.y-e.y,PL.x-e.x),R1=24,half=1.25;let hit=0;shake(6);
 setTimeout(()=>{if(!SC||!SC.oa||e.dead)return;const x0=PL.x,y0=PL.y;OAPUNCH=1;shake(14);
  fxAdd({layer:'g',T:1.2,x:x0,y:y0,draw(f){const z=TZ(),X=sx(f.x),Y=sy(f.y),al=Math.max(0,1-f.t/1.2);ctx.save();ctx.globalCompositeOperation='lighter';oaRune(X,Y,z*5,.45,f.t*3,.8*al,'rgba(255,245,225,1)',8);glowDot(X,Y,z*6,'#fff4e0',.4*al);ctx.restore()}});
  for(let i=0;i<22;i++){const a=i/22*6.283+hash2(i,2),r=1+hash2(i,7)*4.5,x=x0+Math.cos(a)*r,y=y0+Math.sin(a)*r*.7,h=5+hash2(i,3)*7,c=Math.cos(a)*(.6+hash2(i,5)),d=hash2(i,9)*.25;
   fxAdd({layer:'s',T:1.5+d,x,y,draw(f){const tt=f.t-d;if(tt<0)return;const z=TZ(),X=sx(f.x),Y=sy(f.y),p=ez(Math.min(1,tt/.22)),al=tt>.9?Math.max(0,(1.5-tt)/.6):1;ctx.save();ctx.globalCompositeOperation='lighter';ctx.lineCap='round';
    for(let s2=0;s2<6;s2++){ctx.strokeStyle=`rgba(255,${248-s2*4},${236-s2*6},${(.18+.13*s2)*al})`;ctx.lineWidth=z*(.55-s2*.07);ctx.beginPath();ctx.moveTo(X+(s2-2.5)*z*.22,Y);ctx.bezierCurveTo(X+(s2-2.5)*z*.15,Y-z*h*p*.4,X+c*z*2.2,Y-z*h*p*.7,X+c*z*3.2+(s2-2.5)*z*.08,Y-z*h*p)}ctx.stroke();oaSpark(X+c*z*3.2,Y-z*h*p,z*.3,al);ctx.restore()}})}
  if(hyp(PL.x-x0,PL.y-y0)<4.5)hurtMe(e,1.2)},1950)
 fxAdd({layer:'g',T:1.25,x:e.x,y:e.y,draw(f){const z=TZ(),t=f.t,X=sx(f.x),Y=sy(f.y),p=Math.min(1,t/1.2);ctx.save();ctx.globalCompositeOperation='lighter';oaRune(X,Y,z*6,.45,t*2,.5+.4*p,'rgba(255,232,180,1)');
  ctx.fillStyle=`rgba(255,240,210,${.05+.12*p})`;ctx.strokeStyle=`rgba(255,230,180,${.3+.5*p})`;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(X,Y);ctx.ellipse(X,Y,z*R1,z*R1*.8,0,a0-half,a0+half);ctx.closePath();ctx.fill();ctx.stroke();
  for(let k=1;k<=3;k++){ctx.beginPath();ctx.ellipse(X,Y,z*R1*k/3*p,z*R1*.8*k/3*p,0,a0-half,a0+half);ctx.stroke()}ctx.restore()}});
 fxAdd({layer:'s',T:3,x:e.x,y:e.y,draw(f){const t=f.t-1.2;if(t<0)return;const z=TZ(),X=sx(f.x),Y=sy(f.y),q=ez(Math.min(1,t/.7)),al=t>1.1?Math.max(0,(1.8-t)/.7):1,rf=R1*q;
  if(!f.b){f.b=1;shake(16);oaFlash(.35,'255,248,235')}
  ctx.save();ctx.globalCompositeOperation='lighter';
  for(let i=0;i<130;i++){const u=i/129,a=a0-half+u*half*2+Math.sin(t*3+i)*.025,len=rf*(.72+.28*hash2(i,3)),ex=X+Math.cos(a)*z*len,ey=Y+Math.sin(a)*z*len*.8,mx=X+Math.cos(a-.3)*z*len*.5,my=Y-z*8+Math.sin(a-.3)*z*len*.3;
   ctx.strokeStyle=`rgba(255,${246-(i%4)*8},${232-(i%5)*10},${(.12+.3*hash2(i,9))*al})`;ctx.lineWidth=z*(.12+hash2(i,7)*.4);ctx.beginPath();ctx.moveTo(X,Y-z*9);ctx.quadraticCurveTo(mx,my,ex,ey);ctx.stroke()}
  for(const[lw,c]of[[z*4,`rgba(200,180,255,${.22*al})`],[z*1.4,`rgba(255,250,240,${.7*al})`],[z*.35,`rgba(255,255,255,${al})`]]){ctx.strokeStyle=c;ctx.lineWidth=lw;ctx.beginPath();ctx.ellipse(X,Y,z*rf,z*rf*.8,0,a0-half,a0+half);ctx.stroke()}
  for(let i=0;i<30;i++){const a=a0-half+hash2(i,1)*half*2,r=rf*(.88+.16*hash2(i,2));oaSpark(X+Math.cos(a)*z*r,Y+Math.sin(a)*z*r*.8-z*hash2(i,5)*2.5*(1+t),z*(.2+.35*hash2(i,6)),.9*al)}
  ctx.restore();
  if(!hit&&t<1){const d=hyp(PL.x-f.x,PL.y-f.y),pa=Math.atan2(PL.y-f.y,PL.x-f.x),da=Math.abs(((pa-a0+Math.PI)%6.283+6.283)%6.283-Math.PI);if(d<rf+.5&&da<half){hit=1;hurtMe(e,2.2);PL.slow=1.2;floatTxt(PL.x,PL.y-2,'ถูกม่านเกศากลืน!','#fff1c8')}}}})}
// 2. golden star chains: 3 chains lash from the hand + 4 seal portals in the sky drop chains onto the marked spot
function oaChain(e){setTimeout(()=>{if(!SC||!SC.oa||e.dead)return;const x0=PL.x,y0=PL.y;let hit=0;
  fxAdd({layer:'s',T:2,x:x0,y:y0,draw(f){const z=TZ(),t=f.t,X=sx(f.x),Y=sy(f.y),p=ez(Math.min(1,t/.7)),al=t>1.3?Math.max(0,(2-t)/.7):1;ctx.save();ctx.globalCompositeOperation='lighter';
   const cy=Y-z*26*(1-p),sq=1-.55*p;oaRune(X,cy,z*8,sq,t*2,.95*al,'rgba(255,214,120,1)',12);oaRune(X,cy,z*5,sq,-t*3,.8*al,'rgba(255,240,200,1)',8);glowDot(X,cy,z*9,'#ffcf70',.35*al);
   if(p>=1){if(!f.b){f.b=1;OAPUNCH=1;shake(20);oaFlash(.5,'255,220,150');pillar(x0,y0,'#ffd27a',3,1.2,0);shock(x0,y0,'#ffe0a0',9,.7,0,7);sparks(x0,y0,'#ffd27a',90,1,12)}
    const q=Math.min(1,(t-.7)/.5);oaRays(X,Y,24,z*22*q,.05,'255,214,120',.5*al,t*.3);if(!hit&&hyp(PL.x-x0,PL.y-y0)<8){hit=1;hurtMe(e,1.4);PL.lock=Math.max(PL.lock||0,1.2);floatTxt(PL.x,PL.y-3,'ตราผนึกสวรรค์!','#ffd27a')}}
   ctx.restore()}})},2300);
 const h=oaHand(e),base=Math.atan2(PL.y-h.y,PL.x-h.x);for(let i=-1;i<=1;i++){const a=base+i*.32,L=26,d0=Math.abs(i)*.18;let hit=0;
 fxAdd({layer:'s',T:2.3+d0,x:h.x,y:h.y,draw(f){const t=f.t-d0;if(t<0)return;const z=TZ(),X=sx(f.x),Y=sy(f.y),ex=X+Math.cos(a)*z*L,ey=Y+Math.sin(a)*z*L;ctx.save();ctx.globalCompositeOperation='lighter';ctx.lineCap='round';
  if(t<1){ctx.strokeStyle=`rgba(255,210,120,${.25+.45*t})`;ctx.lineWidth=z*.9*t;ctx.beginPath();ctx.moveTo(X,Y);ctx.lineTo(ex,ey);ctx.stroke();ctx.setLineDash([z*.5,z*.5]);ctx.lineWidth=1.5;ctx.strokeStyle='rgba(255,240,200,.8)';ctx.stroke();ctx.setLineDash([])}
  else{const p=Math.min(1,(t-1)/.25),al=t>1.9?Math.max(0,(2.3-t)/.4):1,px=X+(ex-X)*p,py=Y+(ey-Y)*p;
   for(const[lw,c]of[[z*2,`rgba(255,170,50,${.3*al})`],[z*.7,`rgba(255,225,140,${.9*al})`],[z*.18,`rgba(255,255,240,${al})`]]){ctx.strokeStyle=c;ctx.lineWidth=lw;ctx.beginPath();ctx.moveTo(X,Y);for(let k=1;k<=24;k++){const u=k/24;ctx.lineTo(X+(px-X)*u+Math.sin(u*18+t*30)*z*.35*(1-u),Y+(py-Y)*u+Math.cos(u*18+t*30)*z*.35*(1-u))}ctx.stroke()}
   for(let k=1;k<14;k++){const u=k/14;if(u>p)break;ctx.strokeStyle=`rgba(255,230,160,${.8*al})`;ctx.lineWidth=z*.16;ctx.beginPath();ctx.ellipse(X+(px-X)*u,Y+(py-Y)*u,z*.5,z*.3,a+(k%2)*1.57,0,6.283);ctx.stroke()}
   glowDot(px,py,z*3,'#ffd27a',.9*al);oaFlare(px,py,z*1.2,.8*al);
   if(!hit&&p>.4){const s1={x:f.x+Math.cos(a)*L*p,y:f.y+Math.sin(a)*L*p};if(segD(PL.x,PL.y-.4,f.x,f.y,s1.x,s1.y)<1.1){hit=1;hurtMe(e,1.4);PL.lock=Math.max(PL.lock||0,.6);floatTxt(PL.x,PL.y-2,'ถูกผูกมัด!','#ffd27a')}}}
  ctx.restore()}})}
 const tx=PL.x,ty=PL.y;let sealHit=0;
 fxAdd({layer:'g',T:2.9,x:tx,y:ty,draw(f){const z=TZ(),t=f.t,X=sx(f.x),Y=sy(f.y),al=t>2.4?Math.max(0,(2.9-t)/.5):Math.min(1,t/.5);ctx.save();ctx.globalCompositeOperation='lighter';oaRune(X,Y,z*3.6,.45,-t*2,.85*al,'rgba(255,210,120,1)',8);if(t>1.35)glowDot(X,Y,z*5,'#ffd27a',.5*al);ctx.restore()}});
 for(let i=0;i<4;i++){const a=i/4*6.283+.6,px=tx+Math.cos(a)*8,py=ty+Math.sin(a)*5.5;
  fxAdd({layer:'s',T:2.9,x:px,y:py,draw(f){const z=TZ(),t=f.t,X=sx(f.x),Y=sy(f.y)-z*11,TX=sx(tx),TY=sy(ty);ctx.save();ctx.globalCompositeOperation='lighter';const op=ez(Math.min(1,t/.5)),al=t>2.4?Math.max(0,(2.9-t)/.5):1;
   oaRune(X,Y,z*2.6*op,.55,t*3,.9*al,'rgba(255,215,130,1)',8);glowDot(X,Y,z*3.5,'#ffcf70',.5*al);
   if(t>1.1){const p=Math.min(1,(t-1.1)/.25),cx=X+(TX-X)*p,cy=Y+(TY-Y)*p,an=Math.atan2(TY-Y,TX-X);ctx.lineCap='round';
    for(const[lw,c]of[[z*1.6,`rgba(255,170,60,${.35*al})`],[z*.55,`rgba(255,225,140,${.95*al})`],[z*.15,`rgba(255,255,240,${al})`]]){ctx.strokeStyle=c;ctx.lineWidth=lw;ctx.beginPath();ctx.moveTo(X,Y);for(let k=1;k<=20;k++){const u=k/20;ctx.lineTo(X+(cx-X)*u+Math.sin(u*14+t*25)*z*.3*(1-u),Y+(cy-Y)*u)}ctx.stroke()}
    for(let k=1;k<10;k++){const u=k/10;if(u>p)break;ctx.strokeStyle=`rgba(255,230,160,${.8*al})`;ctx.lineWidth=z*.12;ctx.beginPath();ctx.ellipse(X+(cx-X)*u,Y+(cy-Y)*u,z*.42,z*.26,an+(k%2)*1.57,0,6.283);ctx.stroke()}
    if(p>=1&&!f.b){f.b=1;sparks(tx,ty,'#ffd27a',24,1,6);if(i===3){shake(10);pillar(tx,ty,'#ffd27a',1.2,.9,0)}if(!sealHit&&hyp(PL.x-tx,PL.y-ty)<1.9){sealHit=1;hurtMe(e,1.2);PL.lock=Math.max(PL.lock||0,1);floatTxt(PL.x,PL.y-2.5,'ผนึกดารา!','#ffd27a')}}}
   ctx.restore()}})}}
// 3. falling planets: the sky tears open and 7 worlds crash down, leaving glowing craters
function oaPlanets(e){const C=['#a888d8','#e8c8a0','#9fd0ff','#ffb08a','#c0f0d0','#f0a0c8','#ffe08a'],N=7,T=1.6,R=4;shake(5);
 {const B=SC.bossAt||{x:e.x,y:e.y},gx=(PL.x+B.x)/2,gy=(PL.y+B.y)/2+4,GT=3.8,GR=11;let hit=0;
  fxAdd({layer:'g',T:GT,x:gx,y:gy,draw(f){if(f.t<1.6)return;const z=TZ(),X=sx(f.x),Y=sy(f.y),p=(f.t-1.6)/(GT-1.6);ctx.save();ctx.globalCompositeOperation='lighter';ctx.fillStyle=`rgba(255,120,80,${.15*p})`;ctx.beginPath();ctx.ellipse(X,Y,z*GR,z*GR*.45,0,0,6.283);ctx.fill();oaRune(X,Y,z*GR,.45,f.t,.7*p,'rgba(255,190,140,1)',12);ctx.restore()}});
  fxAdd({layer:'s',T:GT+.1,x:gx,y:gy,draw(f){if(f.t<1.6||f.t>GT)return;const z=TZ(),X=sx(f.x),Y=sy(f.y),p=(f.t-1.6)/(GT-1.6),q=p*p,r=z*(6+8*q),hx=X-z*30*(1-q),hy=Y-z*60*(1-q)-r*.4;ctx.save();
   ctx.globalCompositeOperation='lighter';glowDot(hx,hy,r*2.2,'#ff9a60',.55);const tr=ctx.createLinearGradient(hx+z*30,hy-z*60,hx,hy);tr.addColorStop(0,'rgba(255,100,40,0)');tr.addColorStop(1,'rgba(255,180,120,.35)');ctx.strokeStyle=tr;ctx.lineWidth=r*1.6;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(hx+z*30,hy-z*60);ctx.lineTo(hx,hy);ctx.stroke();
   ctx.globalCompositeOperation='source-over';const g=ctx.createRadialGradient(hx-r*.4,hy-r*.4,r*.1,hx,hy,r);g.addColorStop(0,'#ffd8b0');g.addColorStop(.35,'#c07a9a');g.addColorStop(.75,'#4a2a6a');g.addColorStop(1,'#0e0618');ctx.fillStyle=g;ctx.beginPath();ctx.arc(hx,hy,r,0,6.283);ctx.fill();
   ctx.save();ctx.clip();ctx.strokeStyle='rgba(255,220,200,.18)';for(let k=0;k<7;k++){ctx.lineWidth=r*(.05+.04*(k%3));ctx.beginPath();ctx.ellipse(hx,hy-r*.8+k*r*.26,r*1.1,r*.09,.05,0,6.283);ctx.stroke()}ctx.restore();
   ctx.strokeStyle='rgba(255,230,210,.7)';ctx.lineWidth=r*.06;ctx.beginPath();ctx.ellipse(hx,hy,r*2.1,r*.5,-.25,Math.PI*.05,Math.PI*.95,true);ctx.stroke();ctx.restore()}});
  setTimeout(()=>{if(!SC||!SC.oa||e.dead)return;OAPUNCH=1;shake(30);oaFlash(.55,'255,220,190');for(const[c,r,T0,d]of[['#ffffff',GR,.5,0],['#ffb080',GR*1.6,.9,.08],['#c890ff',GR*2.2,1.3,.16]])shock(gx,gy,c,r,T0,d,8);sparks(gx,gy,'#ffd0a0',160,1,16);pillar(gx,gy,'#fff0d0',2,1.4,0);
   fxAdd({layer:'g',T:4,x:gx,y:gy,draw(f){const z=TZ(),X=sx(f.x),Y=sy(f.y),al=Math.max(0,1-f.t/4);ctx.save();ctx.globalCompositeOperation='lighter';glowDot(X,Y,z*GR*1.2,'#ff8040',.45*al);ctx.strokeStyle=`rgba(255,170,100,${.8*al})`;ctx.lineWidth=z*.25;for(let k=0;k<16;k++){const a=k/16*6.283,l=z*GR*(1.1+hash2(k,3)*.9);ctx.beginPath();ctx.moveTo(X,Y);let px=X,py=Y;for(let j=1;j<=4;j++){px=X+Math.cos(a+(hash2(k,j)-.5)*.3)*l*j/4;py=Y+Math.sin(a+(hash2(j,k)-.5)*.3)*l*j/4*.45;ctx.lineTo(px,py)}ctx.stroke()}ctx.restore()}});
   if(!hit&&hyp(PL.x-gx,PL.y-gy)<GR){hit=1;hurtMe(e,2.2)}},GT*1000)}
 fxAdd({layer:'s',T:N*.22+T+.6,x:PL.x,y:PL.y,draw(f){const t=f.t,T0=N*.22+T+.6,al=t<.4?t/.4:t>T0-.6?Math.max(0,(T0-t)/.6):1;oaScreen('12,4,30',.32*al);
  ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.globalCompositeOperation='lighter';const W=ctx.canvas.width;for(let i=0;i<5;i++){const x=W*(.15+.18*i),g=ctx.createRadialGradient(x,0,0,x,0,W*.14);g.addColorStop(0,`rgba(255,200,240,${.35*al})`);g.addColorStop(1,'rgba(160,90,255,0)');ctx.fillStyle=g;ctx.fillRect(x-W*.14,0,W*.28,W*.14)}
  ctx.strokeStyle=`rgba(255,235,255,${.8*al})`;ctx.lineWidth=3;ctx.beginPath();for(let k=0;k<=40;k++){const x=W*k/40,y=8+Math.abs(Math.sin(k*1.7))*18*al;k?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.stroke();ctx.restore()}});
 for(let i=0;i<N;i++){const x=PL.x+(i?(Math.random()-.5)*18:0),y=PL.y+(i?(Math.random()-.5)*12:0),d=.22*i,col=C[i];
 fxAdd({layer:'g',T:T+d,x,y,draw(f){if(f.t<d)return;const z=TZ(),p=(f.t-d)/T,X=sx(f.x),Y=sy(f.y);ctx.save();ctx.globalCompositeOperation='lighter';ctx.strokeStyle=`rgba(255,240,210,${.4+.5*p})`;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(X,Y,z*R,z*R*.45,0,0,6.283);ctx.stroke();ctx.fillStyle=`rgba(255,200,150,${.2*p})`;ctx.beginPath();ctx.ellipse(X,Y,z*R*p,z*R*.45*p,0,0,6.283);ctx.fill();oaRune(X,Y,z*R*.9,.45,f.t*2,.5*p,'rgba(255,220,170,1)',8);ctx.restore()}});
 fxAdd({layer:'s',T:T+d,x,y,draw(f){if(f.t<d)return;const z=TZ(),p=(f.t-d)/T,q=p*p,X=sx(f.x),Y=sy(f.y),hx=X-z*9*(1-q),hy=Y-z*40*(1-q),r=z*(1.8+2.4*q);ctx.save();
  ctx.globalCompositeOperation='lighter';const tr=ctx.createLinearGradient(hx+z*10,hy-z*30,hx,hy);tr.addColorStop(0,'rgba(255,110,40,0)');tr.addColorStop(.75,'rgba(255,150,80,.18)');tr.addColorStop(1,'rgba(255,220,180,.4)');ctx.fillStyle=tr;
  const an=Math.atan2(-30,10)+Math.PI,nx=-Math.sin(an),ny=Math.cos(an);ctx.beginPath();ctx.moveTo(hx+nx*r*1.1,hy+ny*r*1.1);ctx.lineTo(hx+z*10+nx*r*.2,hy-z*30+ny*r*.2);ctx.lineTo(hx+z*10-nx*r*.2,hy-z*30-ny*r*.2);ctx.lineTo(hx-nx*r*1.1,hy-ny*r*1.1);ctx.fill();
  glowDot(hx,hy,r*2.6,'#ffb070',.55);glowDot(hx,hy,r*1.8,col,.7);
  ctx.globalCompositeOperation='source-over';const g=ctx.createRadialGradient(hx-r*.35,hy-r*.35,r*.1,hx,hy,r);g.addColorStop(0,col);g.addColorStop(.7,'#4a2c66');g.addColorStop(1,'#140a20');ctx.fillStyle=g;ctx.beginPath();ctx.arc(hx,hy,r,0,6.283);ctx.fill();
  ctx.strokeStyle='rgba(255,230,200,.25)';ctx.lineWidth=r*.08;for(let k=0;k<3;k++){ctx.beginPath();ctx.ellipse(hx,hy+r*(k-1)*.4,r*.95*Math.sqrt(1-((k-1)*.4)**2),r*.12,0,0,6.283);ctx.stroke()}
  if(i%2){ctx.strokeStyle='rgba(240,220,200,.75)';ctx.lineWidth=r*.12;ctx.beginPath();ctx.ellipse(hx,hy,r*1.9,r*.45,-.3,0,6.283);ctx.stroke()}ctx.restore()}});
 setTimeout(()=>{if(!SC||!SC.oa||e.dead)return;shock(x,y,'#ffffff',R*1.2,.4,0,7);shock(x,y,col,R*1.8,.8,.06,5);shock(x,y,'#ffb070',R*2.4,1,.12,3);sparks(x,y,col,60,1,9);sparks(x,y,'#ffd0a0',30,1,12);pillar(x,y,'#fff1d0',.9,1.6,0);shake(10);if(i===N-1)oaFlash(.4,'255,230,210');
  fxAdd({layer:'g',T:3,x,y,draw(f){const z=TZ(),X=sx(f.x),Y=sy(f.y),al=Math.max(0,1-f.t/3);ctx.save();ctx.globalCompositeOperation='lighter';glowDot(X,Y,z*R*1.3,'#ff9050',.5*al);ctx.strokeStyle=`rgba(255,200,140,${.8*al})`;ctx.lineWidth=z*.15;for(let k=0;k<9;k++){const a=k/9*6.283+hash2(k,i),l=z*R*(1+hash2(i,k)*.8);ctx.beginPath();ctx.moveTo(X,Y);ctx.lineTo(X+Math.cos(a)*l*.5+z*.4,Y+Math.sin(a)*l*.22);ctx.lineTo(X+Math.cos(a)*l,Y+Math.sin(a)*l*.45);ctx.stroke()}ctx.restore()}});
  if(hyp(PL.x-x,PL.y-y)<R)hurtMe(e,2)},(T+d)*1000)}}
// 4. origin eclipse: the world goes black, a vast black sun descends, the diamond ring flashes, then the corona bursts
function oaEclipse(e){const x=PL.x,y=PL.y,R=9;let hit=0;shake(4);
 fxAdd({layer:'g',T:3.6,x,y,draw(f){const z=TZ(),t=f.t,X=sx(f.x),Y=sy(f.y),al=t<2.2?Math.min(1,t/.6):Math.max(0,1-(t-2.2)/1.4);ctx.save();ctx.globalCompositeOperation='lighter';oaRune(X,Y,z*R,.45,t,.8*al,'rgba(255,240,215,1)',12);oaRune(X,Y,z*R*.6,.45,-t*1.6,.6*al,'rgba(220,200,255,1)',8);ctx.restore()}});
 fxAdd({layer:'s',T:3.6,x,y,draw(f){const z=TZ(),t=f.t,X=sx(f.x),Y=sy(f.y);
  const dim=t<2.2?Math.min(1,t/1.2):Math.max(0,1-(t-2.2)/1.2);oaScreen('2,0,8',.78*dim);ctx.save();
  const h=t<2?z*(24-14*ez(t/2)):z*10*(1-ez(Math.min(1,(t-2)/.25))),er=z*5.5,cy=Y-h-er*.8;ctx.globalCompositeOperation='lighter';
  if(t<2.25){oaRays(X,cy,28,er*5,.05,'255,240,220',.25*Math.min(1,t),t*.15);glowDot(X,cy,er*3.2,'#fff4dc',.65);
   for(let i=0;i<22;i++){const a=i/22*6.283+t*.35,l=1.6+hash2(i,3)*1.4;ctx.strokeStyle=`rgba(255,245,230,${.25+.25*hash2(i,5)})`;ctx.lineWidth=z*(.12+.2*hash2(i,6));ctx.beginPath();ctx.moveTo(X+Math.cos(a)*er,cy+Math.sin(a)*er);ctx.bezierCurveTo(X+Math.cos(a+.4)*er*1.6,cy+Math.sin(a+.4)*er*1.6,X+Math.cos(a+.8)*er*l*1.4,cy+Math.sin(a+.8)*er*l*1.4,X+Math.cos(a+1.1)*er*(l+1),cy+Math.sin(a+1.1)*er*(l+1));ctx.stroke()}
   ctx.globalCompositeOperation='source-over';ctx.fillStyle='#010004';ctx.beginPath();ctx.arc(X,cy,er,0,6.283);ctx.fill();ctx.strokeStyle='#fffaf0';ctx.lineWidth=z*.22;ctx.stroke();ctx.globalCompositeOperation='lighter';
   if(t>1.75){const k=Math.sin(Math.min(1,(t-1.75)/.5)*Math.PI);oaFlare(X+er*.7,cy-er*.7,z*3*k,k)}
   for(let i=0;i<5;i++){const a=i/5*6.283+t*1.2,ox=X+Math.cos(a)*er*2.8,oy=cy+Math.sin(a)*er*1.2,rr=er*.3;glowDot(ox,oy,rr*2.6,'#fff4dc',.5);ctx.globalCompositeOperation='source-over';ctx.fillStyle='#010004';ctx.beginPath();ctx.arc(ox,oy,rr,0,6.283);ctx.fill();ctx.strokeStyle='#fffaf0';ctx.lineWidth=z*.1;ctx.stroke();ctx.globalCompositeOperation='lighter'}}
  if(t>=2){const q=ez(Math.min(1,(t-2)/.5)),al=Math.max(0,1-(t-2)/1.6);oaRays(X,Y,36,z*60*q,.04,'255,250,235',.55*al,0);
   for(let k=0;k<3;k++){const qq=Math.max(0,q-k*.15);for(const[lw,c]of[[z*3.5,`rgba(255,235,200,${.35*al})`],[z*1,`rgba(255,250,240,${.9*al})`]]){ctx.strokeStyle=c;ctx.lineWidth=lw;ctx.beginPath();ctx.ellipse(X,Y,z*R*qq*1.3,z*R*qq*.58,0,0,6.283);ctx.stroke()}}
   for(let i=0;i<28;i++){const a=i/28*6.283,px=X+Math.cos(a)*z*R*q*1.2,py=Y+Math.sin(a)*z*R*q*.54;oaSpark(px,py-z*2*(1-al),z*.45,al)}
   if(!f.b){f.b=1;OAPUNCH=1;shake(24);oaFlash(.7,'255,248,235');sparks(x,y,'#ffffff',110,1,11);pillar(x,y,'#ffffff',2.4,1.2,0);
    fxAdd({layer:'s',T:2.2,x,y,draw(g2){const z=TZ(),X2=sx(g2.x),Y2=sy(g2.y),al=Math.max(0,1-g2.t/2.2);ctx.save();ctx.lineCap='round';for(const[lw,c]of[[z*.9,`rgba(140,90,255,${.35*al})`],[z*.28,`rgba(10,0,20,${.95*al})`]]){ctx.globalCompositeOperation=lw>z*.5?'lighter':'source-over';ctx.strokeStyle=c;ctx.lineWidth=lw;for(let k=0;k<12;k++){const a=k/12*6.283+hash2(k,1)*.4;let px=X2,py=Y2;ctx.beginPath();ctx.moveTo(px,py);for(let j=1;j<=7;j++){const aa=a+(hash2(k,j)-.5)*.9,l=z*R*1.9/7;px+=Math.cos(aa)*l;py+=Math.sin(aa)*l*.5;ctx.lineTo(px,py)}ctx.stroke()}}ctx.restore()}})}if(!hit&&hyp(PL.x-x,PL.y-y)<R){hit=1;hurtMe(e,3)}}
  ctx.restore()}})}
// 5. devouring dark crescent: a vast starry black crescent with a nebula heart sweeps through, leaving afterimages
function oaCrescent(e,da,sub){if(!sub){setTimeout(()=>{if(SC&&SC.oa&&!e.dead)oaCrescent(e,.75,1)},550);setTimeout(()=>{if(SC&&SC.oa&&!e.dead)oaCrescent(e,-.75,1)},1100)}const a=Math.atan2(PL.y-e.y,PL.x-e.x)+(da||0),nx=-Math.sin(a),ny=Math.cos(a),side=Math.random()<.5?-1:1,W0=6,L=46,cx=PL.x,cy=PL.y;let hit=0;
 const shape=(P,off,al,z,main)=>{ctx.beginPath();for(let k=0;k<=36;k++){const u=-L/2+L*k/36,b=Math.sin(k/36*Math.PI);const[X,Y]=P(u,off-b*W0*1.25);k?ctx.lineTo(X,Y):ctx.moveTo(X,Y)}for(let k=36;k>=0;k--){const u=-L/2+L*k/36,b=Math.sin(k/36*Math.PI);const[X,Y]=P(u,off+b*W0*.35);ctx.lineTo(X,Y)}ctx.closePath();
  if(!main){ctx.fillStyle=`rgba(60,30,120,${.25*al})`;ctx.fill();return}
  const[mx,my]=P(0,off-W0*.4),g=ctx.createRadialGradient(mx,my,0,mx,my,z*L*.45);g.addColorStop(0,`rgba(90,40,150,${.95*al})`);g.addColorStop(.4,`rgba(30,10,60,${.95*al})`);g.addColorStop(1,`rgba(3,1,10,${.95*al})`);ctx.fillStyle=g;ctx.fill();
  ctx.save();ctx.globalCompositeOperation='lighter';for(const[lw,c]of[[z*1.6,`rgba(150,90,255,${.35*al})`],[z*.5,`rgba(210,180,255,${.8*al})`],[z*.14,`rgba(255,255,255,${al})`]]){ctx.strokeStyle=c;ctx.lineWidth=lw;ctx.stroke()}ctx.restore();
  ctx.save();ctx.clip();ctx.globalCompositeOperation='lighter';for(let k=0;k<90;k++){const[X,Y]=P(-L/2+hash2(k,2)*L,off+(hash2(2,k)-.65)*W0*1.7);ctx.fillStyle=`rgba(${k%3?'255,255,255':'190,160,255'},${(.4+.6*hash2(k,5))*al})`;ctx.fillRect(X,Y,k%7?2:3,k%7?2:3)}
   for(let k=0;k<5;k++){const[X,Y]=P(-L/3+k*L/6,off-W0*.5),g2=ctx.createRadialGradient(X,Y,0,X,Y,z*5);g2.addColorStop(0,`rgba(${k%2?'255,120,200':'120,140,255'},${.25*al})`);g2.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g2;ctx.fillRect(X-z*5,Y-z*5,z*10,z*10)}ctx.restore()};
 fxAdd({layer:'s',T:3.2,x:cx,y:cy,draw(f){const z=TZ(),t=f.t;const P=(u,o)=>[sx(cx+Math.cos(a)*u+nx*o),sy(cy+Math.sin(a)*u+ny*o)];ctx.save();
  if(t<1.3){const p=t/1.3;ctx.globalCompositeOperation='lighter';ctx.fillStyle=`rgba(180,140,255,${.06+.12*p})`;ctx.strokeStyle=`rgba(200,170,255,${.3+.5*p})`;ctx.lineWidth=2;ctx.beginPath();const q=[P(-L/2,-W0),P(L/2,-W0),P(L/2,W0),P(-L/2,W0)];ctx.moveTo(...q[0]);for(const v of q.slice(1))ctx.lineTo(...v);ctx.closePath();ctx.fill();ctx.stroke();
   const[X0,Y0]=P(0,side*16);oaRune(X0,Y0,z*4*p,.6,t*2,.7*p,'rgba(200,170,255,1)',8)}
  else{const p=Math.min(1,(t-1.3)/.8),al=t>2.5?Math.max(0,(3.2-t)/.7):1,off=side*(1-2*p)*18;oaScreen('20,6,40',.35*al);
   if(!f.b){f.b=1;shake(14)}
   for(let k=3;k>=1;k--)shape(P,side*(1-2*Math.max(0,p-k*.07))*18,al*(1-k*.25),z,0);shape(P,off,al,z,1);
   ctx.globalCompositeOperation='lighter';for(let k=0;k<16;k++){const u=-L/2+hash2(k,9)*L,o=off+side*(2+hash2(k,3)*6)*(1-p*.5),[X,Y]=P(u,o);oaSpark(X,Y,z*(.15+.25*hash2(k,4)),.7*al)}
   if(!hit&&t<2.1){const pu=(PL.x-cx)*Math.cos(a)+(PL.y-cy)*Math.sin(a),po=(PL.x-cx)*nx+(PL.y-cy)*ny;if(Math.abs(pu)<L/2&&Math.abs(po-off)<W0){hit=1;hurtMe(e,2.6);floatTxt(PL.x,PL.y-2,'ถูกกลืน!','#c8a8ff')}}}
  ctx.restore()}});shake(6)}
// 6. ultimate (below 35% hp): origin of the heavenly path — the arena becomes a vast rune array and pillars of origin light rain down
function oaUlt(e){const B=SC.bossAt||{x:e.x,y:e.y},T=5.2;shake(10);oaFlash(.6,'255,240,220');banner('เส้นทางสวรรค์ต้นกำเนิด','เทพต้นกำเนิดเกศาดาราทอแสงแห่งเส้นทางสวรรค์ทั้งปวง','#ffe2a0',3,1,1);
 fxAdd({layer:'g',T,x:B.x,y:B.y,draw(f){const z=TZ(),t=f.t,X=sx(f.x),Y=sy(f.y),al=t<.6?t/.6:t>T-.8?Math.max(0,(T-t)/.8):1;ctx.save();ctx.globalCompositeOperation='lighter';
  oaRune(X,Y,z*22,.45,t*.6,.75*al,'rgba(255,226,160,1)',12);oaRune(X,Y,z*15,.45,-t*.9,.6*al,'rgba(230,210,255,1)',8);oaRune(X,Y,z*8,.45,t*1.4,.7*al,'rgba(255,245,225,1)',8);ctx.restore()}});
 fxAdd({layer:'s',T,x:e.x,y:e.y,draw(f){const z=TZ(),t=f.t,X=sx(f.x),Y=sy(f.y)-z*10,al=t<.6?t/.6:t>T-.8?Math.max(0,(T-t)/.8):1;oaScreen('4,0,14',.6*al);ctx.save();ctx.globalCompositeOperation='lighter';
  oaRays(X,Y,24,z*40,.035,'255,236,200',.3*al,t*.2);
  for(const[lw,c]of[[z*.8,`rgba(255,190,90,${.22*al})`],[z*.22,`rgba(255,230,160,${.8*al})`]]){ctx.strokeStyle=c;ctx.lineWidth=lw;ctx.beginPath();for(let i=0;i<=120;i++){const u=i/120,a=u*14+t*2,r=z*(2+u*20);i?ctx.lineTo(X+Math.cos(a)*r,Y+Math.sin(a)*r*.45+z*8*u):ctx.moveTo(X+Math.cos(a)*r,Y+Math.sin(a)*r*.45)}ctx.stroke()}
  for(let i=0;i<30;i++){const p=((t*.4+i/30)%1),a=i*2.4,r=z*22*(1-p);oaSpark(X+Math.cos(a)*r,Y+Math.sin(a)*r*.45+z*6,z*(.2+.3*p),al*p)}ctx.restore()}});
 const spots=[];for(let i=0;i<18;i++){const a=Math.random()*6.283,r=3+Math.random()*16;spots.push({x:B.x+Math.cos(a)*r,y:B.y+Math.sin(a)*r*.8,d:.5+i*.2})}for(let i=0;i<4;i++)spots.push({pl:1,d:.9+i*.95});
 for(const s of spots){setTimeout(()=>{if(!SC||!SC.oa||e.dead)return;const x=s.pl?PL.x:s.x,y=s.pl?PL.y:s.y,R=2.4;
  fxAdd({layer:'g',T:1.5,x,y,draw(f){const z=TZ(),t=f.t,X=sx(f.x),Y=sy(f.y);ctx.save();ctx.globalCompositeOperation='lighter';if(t<.9){const p=t/.9;oaRune(X,Y,z*R*1.1,.45,t*4,.5+.5*p,'rgba(255,230,170,1)',8);ctx.fillStyle=`rgba(255,230,170,${.2*p})`;ctx.beginPath();ctx.ellipse(X,Y,z*R*p,z*R*.45*p,0,0,6.283);ctx.fill()}else{const al=Math.max(0,1-(t-.9)/.6);glowDot(X,Y,z*R*1.6,'#ffe0a0',.7*al)}ctx.restore()}});
  setTimeout(()=>{if(!SC||!SC.oa||e.dead)return;pillar(x,y,'#fff4d8',1.3,1,0);shock(x,y,'#ffe0a0',R*1.4,.5,0,5);sparks(x,y,'#fff1d0',26,1,8);shake(5);if(hyp(PL.x-x,PL.y-y)<R)hurtMe(e,1.8)},900)},s.d*1000)}
 setTimeout(()=>{if(!SC||!SC.oa||e.dead)return;shake(26);oaFlash(1,'255,246,230');shock(B.x,B.y,'#ffffff',20,1,0,8);shock(B.x,B.y,'#ffd890',26,1.3,.1,5);sparks(B.x,B.y,'#ffffff',140,1,14);if(hyp(PL.x-B.x,PL.y-B.y)<12)hurtMe(e,2.4)},(T-.6)*1000)}
// attendant moves
function oaSlash(e){const a=Math.atan2(PL.y-e.y,PL.x-e.x);let hit=0;floatTxt(e.x,e.y-4,'ดาบเงาผ่าฟ้า!','#b8a0ff');
 fxAdd({layer:'s',T:1.4,x:e.x,y:e.y,draw(f){const z=TZ(),t=f.t,X=sx(f.x),Y=sy(f.y)-z;ctx.save();ctx.globalCompositeOperation='lighter';if(t<.6){ctx.strokeStyle=`rgba(150,110,255,${.3+t})`;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(X,Y,z*7,z*5,0,a-.9,a+.9);ctx.stroke()}
  else{const q=Math.min(1,(t-.6)/.2),al=Math.max(0,1-(t-.8)/.6);for(const[lw,c]of[[z*1.6,`rgba(90,50,220,${.5*al})`],[z*.5,`rgba(220,200,255,${al})`]]){ctx.strokeStyle=c;ctx.lineWidth=lw;ctx.beginPath();ctx.ellipse(X,Y,z*6.5,z*4.6,0,a-.9,a-.9+1.8*q);ctx.stroke()}
   if(!hit&&q>.5){const d=hyp(PL.x-f.x,PL.y-f.y),da=Math.abs(((Math.atan2(PL.y-f.y,PL.x-f.x)-a+Math.PI)%6.283+6.283)%6.283-Math.PI);if(d<7&&da<1){hit=1;hurtMe(e,1.3)}}}ctx.restore()}})}
function oaWail(e){const x=PL.x,y=PL.y;floatTxt(e.x,e.y-4,'เสียงคร่ำครวญขาวซีด!','#ffffff');
 fxAdd({layer:'g',T:1.6,x,y,draw(f){const z=TZ(),t=f.t,X=sx(f.x),Y=sy(f.y);ctx.save();ctx.globalCompositeOperation='lighter';if(t<1){ctx.strokeStyle=`rgba(255,255,255,${.3+.5*t})`;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(X,Y,z*4,z*1.8,0,0,6.283);ctx.stroke()}
  else{const q=(t-1)/.6;for(let k=0;k<3;k++){ctx.strokeStyle=`rgba(255,255,255,${(1-q)*.8})`;ctx.lineWidth=z*.3;ctx.beginPath();ctx.ellipse(X,Y,z*4*(q+k*.2),z*1.8*(q+k*.2),0,0,6.283);ctx.stroke()}if(!f.b){f.b=1;if(hyp(PL.x-x,PL.y-y)<4)hurtMe(e,1.2)}}ctx.restore()}})}
// ── rewards + cooldown
{const _bd=bossDown;bossDown=function(e){if(!(SC&&SC.oa&&e.oaB))return _bd(e);const s=oaSt();s.kills=(s.kills|0)+1;s.until=S.day+3;
 for(const a of SC.foes)if(a.oaA&&!a.dead){a.hp=0;a.dead=1}
 const got=[];for(let i=0;i<2;i++){try{const it=mkItem(15,['wpn','arm','acc'][Math.floor(Math.random()*3)]);it.pot=Math.max(it.pot|0,4);S.inv.push(it);got.push(it.n)}catch(x){}}
 const D=dkS();D.osh=(D.osh|0)+10;got.push('ผลึกทมิฬต้นกำเนิด ×10');
 banner(`ปราบ${OAN}`,'สุริยคราสเหนือแท่นพิธีดับลง · '+got.slice(0,2).join(', '),'#fff1c8',4,1);log(`ปราบ${OAN} ที่${OAS} · ได้รับ ${got.join(', ')} · แท่นพิธีเปิดอีกครั้งวันที่ ${s.until}`,'gold');
 oaFlash(1,'255,248,230');pillar(e.x,e.y,'#fff1d0',2.6,1.6);sparks(e.x,e.y-4,'#fff1d0',120,1,10);shake(20);
 const c=nearWalk(SC,e.x,e.y+2);SC.items.push({k:'chest',x:c.x,y:c.y});const p=nearWalk(SC,e.x+3,e.y+4);SC.objs.push({k:'exit',x:p.x,y:p.y,r:1.3,portal:1});dirty=1;save()}}
// test panel button (test build only; hidden in main by MX_MAIN like the rest of the panel)
{const _mp=mxPanel;mxPanel=function(){_mp.apply(this,arguments);try{const el=document.getElementById('mxdemo');if(el&&!el.querySelector('[data-a="mxd:oa"]')){const b=document.createElement('button');b.dataset.a='mxd:oa';b.textContent='☀ แท่นพิธีโบราณต้นกำเนิด';b.style.cssText='font:600 13px Anuphan,sans-serif;padding:7px 10px;border-radius:8px;border:1px solid #c8a860;background:rgba(40,30,10,.88);color:#fff1c8;text-align:left;cursor:pointer';el.appendChild(b)}}catch(e){}}}
setTimeout(()=>{if(window.__G)Object.assign(window.__G,{oaGo,hurtMeD:(e,m)=>hurtMe(e,m),oaCast:k=>{const e=oaBoss();if(e){e.oaW=1;e.stun=0;e.aggro=true;oaCast(e,k)}},oaBoss,oaSprite,oaAttSpr,oaSummon:()=>{const e=oaBoss();if(e)oaSummon(e)},oaSt})},0);
// ── boss look: pre-rendered sprite (body, eclipse halo, hair ocean) + live ribbon, sparkles, sway
let OASPR=null;
function oaLimb(g,x0,y0,x1,y1,w0,w1){const a=Math.atan2(y1-y0,x1-x0),nx=-Math.sin(a),ny=Math.cos(a);g.beginPath();g.moveTo(x0+nx*w0,y0+ny*w0);g.lineTo(x1+nx*w1,y1+ny*w1);g.lineTo(x1-nx*w1,y1-ny*w1);g.lineTo(x0-nx*w0,y0-ny*w0);g.closePath();g.fill();g.beginPath();g.arc(x0,y0,w0,0,6.283);g.arc(x1,y1,w1,0,6.283);g.fill()}
function oaLock(g,P,w0,w1,col,n){// tapered ribbon along a cubic bezier P=[x0,y0,c1x,c1y,c2x,c2y,x1,y1]
 const pt=t=>{const u=1-t;return[u*u*u*P[0]+3*u*u*t*P[2]+3*u*t*t*P[4]+t*t*t*P[6],u*u*u*P[1]+3*u*u*t*P[3]+3*u*t*t*P[5]+t*t*t*P[7]]},L=[],Rr=[];n=n||28;
 for(let i=0;i<=n;i++){const t=i/n,[x,y]=pt(t),[x2,y2]=pt(Math.min(1,t+.01)),[x0,y0]=pt(Math.max(0,t-.01)),a=Math.atan2(y2-y0,x2-x0),w=w0+(w1-w0)*t;L.push([x-Math.sin(a)*w,y+Math.cos(a)*w]);Rr.push([x+Math.sin(a)*w,y-Math.cos(a)*w])}
 g.fillStyle=col;g.beginPath();g.moveTo(...L[0]);for(const p of L)g.lineTo(...p);for(let i=Rr.length-1;i>=0;i--)g.lineTo(...Rr[i]);g.closePath();g.fill()}
// v2 model: silky ribbon hair, rim-lit cosmic body, nebula moon + eclipse, gown flare
function oaRib(g,P,wm,fill,n){// ribbon along cubic bezier, width rises then tapers to a point; returns centre points
 const pt=t=>{const u=1-t;return[u*u*u*P[0]+3*u*u*t*P[2]+3*u*t*t*P[4]+t*t*t*P[6],u*u*u*P[1]+3*u*u*t*P[3]+3*u*t*t*P[5]+t*t*t*P[7]]};n=n||40;const L=[],Rr=[],C=[];
 for(let i=0;i<=n;i++){const t=i/n,[x,y]=pt(t),[x2,y2]=pt(Math.min(1,t+.01)),[x0,y0]=pt(Math.max(0,t-.01)),a=Math.atan2(y2-y0,x2-x0),w=wm*(.12+.88*Math.min(1,t/.3))*Math.pow(1-t,.55);
  C.push([x,y,a,w]);L.push([x-Math.sin(a)*w,y+Math.cos(a)*w]);Rr.push([x+Math.sin(a)*w,y-Math.cos(a)*w])}
 const p=new Path2D();p.moveTo(...L[0]);for(const q of L)p.lineTo(...q);for(let i=Rr.length-1;i>=0;i--)p.lineTo(...Rr[i]);p.closePath();if(fill){g.fillStyle=fill;g.fill(p)}return{p,C}}
function oaErode(src,r){const c=document.createElement('canvas');c.width=src.width;c.height=src.height;const g=c.getContext('2d');g.drawImage(src,0,0);g.globalCompositeOperation='destination-in';for(let i=0;i<12;i++){const a=i/12*6.283;g.drawImage(src,Math.cos(a)*r,Math.sin(a)*r)}return c}
function oaSprite(){if(OASPR)return OASPR;const W=1700,H=1560,OX=850,OY=1500,c=document.createElement('canvas');c.width=W;c.height=H;let g=c.getContext('2d');const R=(a,b)=>{const x=Math.sin(a*12.9898+b*78.233)*43758.5453;return x-Math.floor(x)};
 const hx=OX+30,hy=OY-800,ex=hx+10,ey=hy-40,er=150;
 // pale nebula moon behind (left), then the black eclipse
 {const mx=hx-170,my=hy-110,mr=330;g.save();g.beginPath();g.arc(mx,my,mr,0,6.283);g.clip();let gr=g.createRadialGradient(mx+60,my-40,20,mx,my,mr);gr.addColorStop(0,'rgba(236,226,255,.55)');gr.addColorStop(.6,'rgba(170,140,220,.32)');gr.addColorStop(1,'rgba(110,80,170,.18)');g.fillStyle=gr;g.fillRect(mx-mr,my-mr,mr*2,mr*2);
  for(let i=0;i<46;i++){const x=mx+(R(i,1)-.5)*mr*1.8,y=my+(R(i,2)-.5)*mr*1.8,r=30+R(i,3)*90,cl=R(i,4)<.5?'255,220,245':'200,190,255';gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,`rgba(${cl},${.08+R(i,5)*.12})`);gr.addColorStop(1,`rgba(${cl},0)`);g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2)}
  for(let i=0;i<90;i++){g.fillStyle=`rgba(255,255,255,${.3+R(i,6)*.6})`;g.fillRect(mx+(R(i,7)-.5)*mr*2,my+(R(i,8)-.5)*mr*2,1.5,1.5)}g.restore();
  g.strokeStyle='rgba(235,225,255,.35)';g.lineWidth=2;g.beginPath();g.arc(mx,my,mr,0,6.283);g.stroke()}
 {let gr=g.createRadialGradient(ex,ey,er*.9,ex,ey,er*2.1);gr.addColorStop(0,'rgba(255,250,240,.75)');gr.addColorStop(.12,'rgba(230,215,255,.35)');gr.addColorStop(1,'rgba(170,140,240,0)');g.fillStyle=gr;g.beginPath();g.arc(ex,ey,er*2.1,0,6.283);g.fill();
  g.fillStyle='#020106';g.beginPath();g.arc(ex,ey,er,0,6.283);g.fill();g.strokeStyle='rgba(255,252,242,.95)';g.lineWidth=3;g.stroke();g.strokeStyle='rgba(255,240,220,.35)';g.lineWidth=9;g.stroke()}
 // hair v3: clumps of fine strands along wavy Catmull-Rom spines, over a soft luminous mass
 const crs=(pts,n)=>{const o=[],P=[pts[0],...pts,pts[pts.length-1]];for(let s=1;s<P.length-2;s++){const p0=P[s-1],p1=P[s],p2=P[s+1],p3=P[s+2];for(let i=0;i<n;i++){const t=i/n,t2=t*t,t3=t2*t,f=k=>.5*(2*p1[k]+(-p0[k]+p2[k])*t+(2*p0[k]-5*p1[k]+4*p2[k]-p3[k])*t2+(-p0[k]+3*p1[k]-3*p2[k]+p3[k])*t3);o.push([f(0),f(1)])}}o.push(pts[pts.length-1]);return o};
 const HS=10,mass=document.createElement('canvas');mass.width=Math.ceil(W/HS);mass.height=Math.ceil(H/HS);const mg=mass.getContext('2d');mg.scale(1/HS,1/HS);mg.fillStyle='#fff';
 const clGeo=(pts,wm,seed)=>{const S=crs(pts,16),N=S.length,amp=10+R(seed,1)*22,fr=1.2+R(seed,2)*1.6,ph=R(seed,3)*6.3,sp=[];
  for(let i=0;i<N;i++){const t=i/(N-1),A=S[Math.min(N-1,i+1)],B=S[Math.max(0,i-1)],a=Math.atan2(A[1]-B[1],A[0]-B[0]),nx=-Math.sin(a),ny=Math.cos(a),wv=Math.sin(t*fr*6.283+ph)*amp*t,w=wm*(.18+.82*Math.min(1,t/.2))*Math.pow(1-t,.45);sp.push([S[i][0]+nx*wv,S[i][1]+ny*wv,nx,ny,w,t])}
  const p=new Path2D();sp.forEach(([x,y,nx,ny,w],i)=>i?p.lineTo(x+nx*w,y+ny*w):p.moveTo(x+nx*w,y+ny*w));for(let i=N-1;i>=0;i--){const[x,y,nx,ny,w]=sp[i];p.lineTo(x-nx*w,y-ny*w)}p.closePath();return{sp,p,N}};
 const clDraw=(C,wm,d,seed,front)=>{const{sp,p,N}=C,mix=(a,b)=>Math.round(a+(b-a)*d),r=mix(160,255),gg=mix(150,250),bb=mix(206,242);
  g.fillStyle=`rgba(${r},${gg},${bb},${front?.12:.16+d*.16})`;g.fill(p);
  // shadow along one edge for roundness
  g.save();g.clip(p);g.strokeStyle=`rgba(${r-70},${gg-80},${bb-30},${.12+(1-d)*.12})`;g.lineWidth=wm*.6;g.beginPath();sp.forEach(([x,y,nx,ny,w],i)=>{const X=x+nx*w*.8,Y=y+ny*w*.8;i?g.lineTo(X,Y):g.moveTo(X,Y)});g.stroke();g.restore();
  const ns=front?14:Math.round(12+wm*.7);g.lineCap='round';
  for(let k=0;k<ns;k++){const q=seed*13+k,o=(R(q,4)-.5)*1.9,te=.74+R(q,5)*.26,ph2=R(q,6)*6.3,lt=R(q,7),col=lt<.16?`rgba(${r-60},${gg-66},${bb-26},`:lt>.82?'rgba(255,255,255,':`rgba(${Math.min(255,r+10)},${Math.min(255,gg+10)},${Math.min(255,bb+10)},`;
   g.strokeStyle=col+((front?.18:.14+d*.34)+R(q,8)*.34)+')';g.lineWidth=.5+R(q,9)*1.5;g.beginPath();let st=0;
   for(let i=0;i<N;i++){const[x,y,nx,ny,w,t]=sp[i];if(t>te)break;const off=w*o+Math.sin(t*10+ph2)*2.5*t;st?g.lineTo(x+nx*off,y+ny*off):(g.moveTo(x+nx*off,y+ny*off),st=1)}g.stroke()}
  g.save();g.globalCompositeOperation='lighter';g.strokeStyle=`rgba(255,248,230,${front?.06:.05+d*.1})`;g.lineWidth=wm*.5;g.beginPath();let st=0;for(const[x,y,nx,ny,w,t]of sp){if(t>.85)break;const X=x-nx*w*.35,Y=y-ny*w*.35;st?g.lineTo(X,Y):(g.moveTo(X,Y),st=1)}g.stroke();g.restore()};
 const J=(i,k)=>R(i*3.7+k*.91,k*1.3+i);
 const CL=[];
 // natural long hair: roots on the scalp, falls behind the shoulders to the floor, gentle waves, lower part drifts left in a breeze
 for(let i=0;i<64;i++){const j=k=>J(i+100,k),a=-Math.PI*(.06+.88*j(0)),s=Math.cos(a)<0?-1:1,f=j(1),wd=j(2)*j(2)*260,rx=hx+Math.cos(a)*20,ry=hy-2+Math.sin(a)*27;
  CL.push({pts:[[rx,ry],[hx+s*(26+f*8),hy+20],[hx+s*(62+f*36),hy+150],[hx+s*(70+f*70)-wd*.15,hy+380],[hx+s*(80+f*110)-wd*.5,hy+600],[hx+s*(90+f*170)-wd,OY-30],[hx+s*(120+f*240)-wd*1.4-40,OY-6]],wm:12+j(3)*18,d:j(4)*.85})}
 CL.forEach((c,i)=>{c.seed=i+1;c.G=clGeo(c.pts,c.wm,c.seed);mg.fill(c.G.p)});CL.sort((a,b)=>a.d-b.d);
 // soft mass behind (cheap blur by upscaling the low-res fill), tinted lavender
 {const m2=document.createElement('canvas');m2.width=mass.width;m2.height=mass.height;const q=m2.getContext('2d');q.drawImage(mass,0,0);q.globalCompositeOperation='source-in';q.fillStyle='rgb(214,206,246)';q.fillRect(0,0,m2.width,m2.height);
  g.save();g.imageSmoothingEnabled=true;g.globalAlpha=.2;g.drawImage(m2,-HS*1.5,-HS*1.5,W+HS*3,H+HS*3);g.globalAlpha=.14;g.drawImage(m2,0,0,W,H);g.restore()}
 for(const c of CL)clDraw(c.G,c.wm,c.d,c.seed);
 // gown glow pool at the feet
 {let gr=g.createRadialGradient(hx-60,OY-10,10,hx-60,OY-10,560);gr.addColorStop(0,'rgba(255,236,180,.7)');gr.addColorStop(.3,'rgba(255,226,170,.28)');gr.addColorStop(1,'rgba(255,210,150,0)');g.fillStyle=gr;g.beginPath();g.ellipse(hx-60,OY-10,620,140,0,0,6.283);g.fill()}
 // front layer (body, ornaments, front hair): legs are drawn live between the two layers
 const c2=document.createElement('canvas');c2.width=W;c2.height=H;g=c2.getContext('2d');
 // body silhouette on its own canvas
 const sil=document.createElement('canvas');sil.width=W;sil.height=H;{const b=sil.getContext('2d');b.fillStyle='#000';
  const tor=new Path2D();tor.moveTo(hx-12,hy+36);tor.quadraticCurveTo(hx-36,hy+58,hx-58,hy+70);tor.bezierCurveTo(hx-66,hy+110,hx-50,hy+170,hx-30,hy+232);tor.bezierCurveTo(hx-44,hy+262,hx-48,hy+292,hx-42,hy+318);tor.lineTo(hx+42,hy+318);tor.bezierCurveTo(hx+48,hy+292,hx+44,hy+262,hx+30,hy+232);tor.bezierCurveTo(hx+50,hy+170,hx+64,hy+110,hx+58,hy+70);tor.quadraticCurveTo(hx+36,hy+58,hx+12,hy+36);tor.closePath();b.fill(tor);
  // legs (long, close together), pointed feet
  const leg=(s,kx,fx)=>{oaLimb(b,hx+s*24,hy+300,hx+s*kx,hy+540,22,12);oaLimb(b,hx+s*kx,hy+540,hx+s*fx,OY-26,12,6);b.beginPath();b.moveTo(hx+s*fx-7,OY-30);b.lineTo(hx+s*(fx+16),OY-4);b.lineTo(hx+s*fx+6,OY-30);b.fill()};
  // left arm down, right arm out holding the ribbon
  b.fillRect(hx-10,hy+14,20,30);b.beginPath();b.ellipse(hx,hy,22,29,-.08,0,6.283);b.fill();
  }
 // shade the silhouette: navy body, faint violet inner light, stars in the skin, rim light from the eclipse
 const body=document.createElement('canvas');body.width=W;body.height=H;{const b=body.getContext('2d');b.drawImage(sil,0,0);b.globalCompositeOperation='source-in';let gr=b.createLinearGradient(hx-80,hy-60,hx+90,OY);gr.addColorStop(0,'#1a1430');gr.addColorStop(.35,'#0d0a1c');gr.addColorStop(1,'#07060f');b.fillStyle=gr;b.fillRect(0,0,W,H);
  b.globalCompositeOperation='source-atop';gr=b.createRadialGradient(hx,hy+150,10,hx,hy+150,160);gr.addColorStop(0,'rgba(120,90,220,.35)');gr.addColorStop(1,'rgba(120,90,220,0)');b.fillStyle=gr;b.fillRect(0,0,W,H);
  for(let i=0;i<120;i++){b.fillStyle=`rgba(220,210,255,${.25+R(i,70)*.6})`;b.fillRect(hx-90+R(i,71)*330,hy-40+R(i,72)*(OY-hy),1.4,1.4)}
  const rim=document.createElement('canvas');rim.width=W;rim.height=H;const rg=rim.getContext('2d');rg.drawImage(sil,0,0);rg.globalCompositeOperation='destination-out';rg.drawImage(oaErode(sil,3.5),0,0);rg.globalCompositeOperation='source-in';gr=rg.createLinearGradient(0,hy-80,0,OY);gr.addColorStop(0,'rgba(255,246,230,.95)');gr.addColorStop(.4,'rgba(190,160,255,.8)');gr.addColorStop(1,'rgba(150,120,240,.35)');rg.fillStyle=gr;rg.fillRect(0,0,W,H);
  b.globalCompositeOperation='source-over';b.drawImage(rim,0,0)}
 g.save();g.shadowColor='rgba(150,110,255,.8)';g.shadowBlur=26;g.drawImage(body,0,0);g.restore();
 // gold: choker + pendant, arm cuffs, waist chain with hanging tassel, thigh/ankle bands, sash ends
 g.lineCap='round';const gold=(w,a)=>{g.strokeStyle=`rgba(240,200,120,${a||1})`;g.lineWidth=w};
 gold(3);g.beginPath();g.arc(hx,hy+40,17,.3,Math.PI-.3);g.stroke();g.fillStyle='#ffe7a8';g.beginPath();g.moveTo(hx,hy+56);g.lineTo(hx+5,hy+66);g.lineTo(hx,hy+80);g.lineTo(hx-5,hy+66);g.fill();
 gold(4);g.beginPath();g.moveTo(hx-36,hy+240);g.quadraticCurveTo(hx,hy+262,hx+36,hy+240);g.stroke();gold(2,.85);g.beginPath();g.moveTo(hx-38,hy+252);g.quadraticCurveTo(hx-4,hy+286,hx+40,hy+256);g.stroke();
 gold(2.5);g.beginPath();g.moveTo(hx+4,hy+258);g.bezierCurveTo(hx+10,hy+320,hx-6,hy+380,hx+8,hy+450);g.stroke();g.fillStyle='#ffe7a8';g.beginPath();g.arc(hx+8,hy+454,5,0,6.283);g.fill();
 // face: pale slit eye (3/4 view) + faint glow
 g.save();g.globalCompositeOperation='lighter';g.fillStyle='rgba(255,250,235,1)';g.beginPath();g.ellipse(hx+8,hy-2,7,1.6,-.1,0,6.283);g.fill();let gr=g.createRadialGradient(hx+8,hy-2,0,hx+8,hy-2,22);gr.addColorStop(0,'rgba(255,240,210,.5)');gr.addColorStop(1,'rgba(255,240,210,0)');g.fillStyle=gr;g.fillRect(hx-20,hy-30,60,60);g.restore();
 // front locks: soft translucent streams over the shoulders and down the gown
 // hair over the head: from the parting, smoothly over the scalp, framing the face, down in front of the shoulders
 for(let i=0;i<16;i++){const j=k=>J(i+400,k),s=i%2?1:-1,f=j(1),pts=[[hx+2+s*2,hy-31],[hx+s*(14+f*6),hy-26],[hx+s*(23+f*4),hy-4],[hx+s*(27+f*6),hy+40],[hx+s*(34+f*22),hy+170],[hx+s*(40+f*40),hy+330+j(2)*120]],wm=6+j(3)*6;clDraw(clGeo(pts,wm,500+i),wm,.95,500+i,1)}
 {const m2=document.createElement('canvas');m2.width=mass.width;m2.height=mass.height;const q=m2.getContext('2d');q.drawImage(mass,0,0);q.globalCompositeOperation='source-in';q.fillStyle='rgb(255,246,226)';q.fillRect(0,0,m2.width,m2.height);g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.05;g.drawImage(m2,0,0,W,H);g.restore()}
 // sparkles: white four-point stars + a few black ones like the reference
 const star=(x,y,s,col)=>{g.fillStyle=col;g.beginPath();g.moveTo(x,y-s*2.4);g.quadraticCurveTo(x,y,x+s*2.4,y);g.quadraticCurveTo(x,y,x,y+s*2.4);g.quadraticCurveTo(x,y,x-s*2.4,y);g.quadraticCurveTo(x,y,x,y-s*2.4);g.fill()};
 for(let k=0;k<70;k++){const x=OX+(R(k,31)-.5)*1500,y=OY-R(k,32)*1000;star(x,y,2+R(k,33)*5,`rgba(255,252,240,${.5+R(k,34)*.5})`)}
 for(let k=0;k<14;k++){const x=OX+(R(k,41)-.5)*1300,y=OY-40-R(k,42)*700;star(x,y,5+R(k,43)*8,'rgba(8,6,20,.9)')}
 OASPR={c,c2,W,H,OX,OY,hx,hy,ex,ey,er,hand:{x:hx+236,y:hy+130}};return OASPR}
const OABH=26;// boss height in tiles
// walking legs drawn live (two-bone IK, knees bend forward), rim light + gold bands
function oaLegs(e,P){const hx=P.hx-P.OX,hy=P.hy-P.OY,wk=e._wk||0,ph=e._ph||0,l1=241,l2=226;
 const legs=[[-1,0,32],[1,Math.PI,48]].map(([s,o,fx])=>{const sw=Math.sin(ph+o)*wk,lift=Math.max(0,Math.cos(ph+o))*wk,H={x:hx+s*24,y:hy+300},F={x:hx+s*fx+sw*95,y:-26-lift*46};
  let dx=F.x-H.x,dy=F.y-H.y,d=Math.hypot(dx,dy);if(d>l1+l2-2){const m=(l1+l2-2)/d;dx*=m;dy*=m;d=l1+l2-2;F.x=H.x+dx;F.y=H.y+dy}
  const a=Math.atan2(dy,dx),b=Math.acos(Math.max(-1,Math.min(1,(l1*l1+d*d-l2*l2)/(2*l1*d)))),K={x:H.x+Math.cos(a-b)*l1,y:H.y+Math.sin(a-b)*l1};return{H,K,F,lift,z:Math.cos(ph+o)}});
 legs.sort((p,q)=>p.z-q.z);
 for(const L of legs){const{H,K,F,lift}=L,toe={x:F.x+14+lift*8,y:F.y+24-lift*4};
  const shape=(w,col)=>{ctx.fillStyle=col;oaLimb(ctx,H.x,H.y,K.x,K.y,22+w,12+w);oaLimb(ctx,K.x,K.y,F.x,F.y,12+w,6+w);ctx.beginPath();ctx.moveTo(F.x-7-w,F.y-4);ctx.lineTo(toe.x+w,toe.y+w);ctx.lineTo(F.x+6+w,F.y-4);ctx.fill()};
  ctx.save();ctx.shadowColor='rgba(150,110,255,.7)';ctx.shadowBlur=18;shape(3,'rgba(200,175,255,.75)');ctx.restore();shape(0,'#0a0816');
  ctx.strokeStyle='#f0c878';ctx.lineWidth=3;ctx.lineCap='round';for(const[A,B,u,w]of[[H,K,.35,13],[K,F,.3,10],[K,F,.86,8]]){const x=A.x+(B.x-A.x)*u,y=A.y+(B.y-A.y)*u,an=Math.atan2(B.y-A.y,B.x-A.x)+1.571;ctx.beginPath();ctx.moveTo(x-Math.cos(an)*w,y-Math.sin(an)*w+3);ctx.lineTo(x+Math.cos(an)*w,y+Math.sin(an)*w-3);ctx.stroke()}}}
// arms drawn live: idle pose, plus a casting pose per skill (blended in/out)
const OAARM={L:{s:[-56,80],u:122,f:112,a:[1.768,1.482]},R:{s:[56,80],u:100,f:84,a:[.616,.048]}};
const OACD=[2.1,2.1,2.7,3.1,2.5,5.2];
function oaPose(k,ct){const p=(a,b)=>Math.max(0,Math.min(1,(ct-a)/(b-a))),E=ez;
 switch(k){
  case 0:{const q=E(p(1.05,1.35));return{L:[3.9-q*.4,3.7-q*.3],R:[-1.9+q*1.6,-2.3+q*2.1],lift:.3,lean:.06*q-.04*(1-q)}}// wind up behind the head, fling forward
  case 1:{const q=E(p(.8,1.05));return{L:[2.3,2.1],R:[-.9+q*.95,-1.1+q*1.1],lift:.2,lean:.05*q}}// raise then thrust the chain hand forward
  case 2:return{L:[4.45,4.6],R:[-1.3,-1.55],lift:.6,lean:-.03};// both arms up calling the worlds down
  case 3:{const q=E(p(1.6,2.05));return{L:[4.55-q*1.3,4.85-q*1.5],R:[-1.42+q*1.3,-1.75+q*1.5],lift:1-q*.4,lean:0}}// hands meet above the head, then open wide as the sun bursts
  case 4:{const q=E(p(1.05,1.5));return{L:[2.6,2.4],R:[-2.1+q*3.2,-2.2+q*3.4],lift:.3,lean:.07*q-.05*(1-q)}}// big sweeping slash
  default:return{L:[3.3+Math.sin(ct*2)*.05,3.45],R:[-.15-Math.sin(ct*2)*.05,-.3],lift:1.2,lean:0}}}// arms spread, rising
const OAREL=[1.2,1.0,.9,1.95,1.3,1.0];let OAPUNCH=0;
function oaArmPos(e,P,t){const hx=P.hx-P.OX,hy=P.hy-P.OY,C=e.oaCA;let w=0,po=null,ct=0;
 if(C){if(C.s==null)C.s=t;ct=t-C.s;const T=OACD[C.k]||2;if(ct>T)e.oaCA=null;else{w=ez(Math.min(1,ct/.4))*ez(Math.min(1,(T-ct)/.6));po=oaPose(C.k,ct)}}
 const dt=e._dt||0,sm=e._am||(e._am={});const r={w,ct,k:C?C.k:-1,lift:po?po.lift*w:0,lean:po?po.lean*w:0};
 for(const sd of['L','R']){const A=OAARM[sd],t1=A.a[0]+(po?(po[sd][0]-A.a[0])*w:0)+Math.sin(t*1.3+(sd==='L'?0:2))*.035,t2=A.a[1]+(po?(po[sd][1]-A.a[1])*w:0)+Math.sin(t*1.7+(sd==='L'?1:3))*.05;
  let c=sm[sd];if(!c)c=sm[sd]={a:[t1,t2],v:[0,0]};
  for(const i of[0,1]){const tg=i?t2:t1,K=i?60:90,D=i?11:15;c.v[i]+=((tg-c.a[i])*K-c.v[i]*D)*dt;c.a[i]+=c.v[i]*dt}// springs: the forearm overshoots a little and settles
  const a1=c.a[0],a2=c.a[1],S={x:hx+A.s[0],y:hy+A.s[1]},El={x:S.x+Math.cos(a1)*A.u,y:S.y+Math.sin(a1)*A.u},H={x:El.x+Math.cos(a2)*A.f,y:El.y+Math.sin(a2)*A.f};
  const hs=e._hs||(e._hs={L:[],R:[]});if(dt>0){hs[sd].unshift({x:H.x,y:H.y});if(hs[sd].length>16)hs[sd].pop()}r[sd]={S,E:El,H,a2,hist:hs[sd],sd}}return r}
// flowing silk sleeve that trails behind the forearm (uses the hand's recent path, droops with gravity)
function oaSleeve(A,t){const{E,H,hist}=A;if(!hist||hist.length<3)return;const pts=[[E.x,E.y]];const n=hist.length;
 for(let i=0;i<n;i++){const h=hist[i],u=i/(n-1);pts.push([h.x+(E.x-H.x)*.5+Math.sin(t*3+i*.7)*8*u,h.y+(E.y-H.y)*.5+i*14+Math.cos(t*2.4+i)*6*u])}
 const L=[],Rr=[];for(let i=0;i<pts.length;i++){const p=pts[i],q=pts[Math.min(pts.length-1,i+1)],o=pts[Math.max(0,i-1)],a=Math.atan2(q[1]-o[1],q[0]-o[0]),u=i/(pts.length-1),w=(10+26*Math.sin(Math.PI*Math.min(1,u*1.3)))*(1-u*.6);L.push([p[0]-Math.sin(a)*w,p[1]+Math.cos(a)*w]);Rr.push([p[0]+Math.sin(a)*w,p[1]-Math.cos(a)*w])}
 ctx.save();const pa=new Path2D();pa.moveTo(...L[0]);for(const p of L)pa.lineTo(...p);for(let i=Rr.length-1;i>=0;i--)pa.lineTo(...Rr[i]);pa.closePath();
 const g=ctx.createLinearGradient(E.x,E.y,pts[pts.length-1][0],pts[pts.length-1][1]);g.addColorStop(0,'rgba(250,246,255,.55)');g.addColorStop(1,'rgba(210,190,255,.05)');ctx.fillStyle=g;ctx.fill(pa);
 ctx.globalCompositeOperation='lighter';ctx.strokeStyle='rgba(255,250,240,.35)';ctx.lineWidth=1.5;for(const off of[-.5,0,.5]){ctx.beginPath();pts.forEach((p,i)=>{const X=p[0]+(L[i][0]-p[0])*off,Y=p[1]+(L[i][1]-p[1])*off;i?ctx.lineTo(X,Y):ctx.moveTo(X,Y)});ctx.stroke()}
 ctx.strokeStyle='rgba(240,200,120,.7)';ctx.lineWidth=2.5;ctx.beginPath();L.forEach((p,i)=>i?ctx.lineTo(...p):ctx.moveTo(...p));ctx.stroke();ctx.restore()}
// energy gathering into the hands before release, burst at release
function oaCharge(A,AR,t){if(AR.w<=0||AR.k<0)return;const rel=OAREL[AR.k],H=A.H;ctx.save();ctx.globalCompositeOperation='lighter';
 if(AR.ct<rel){const f=AR.ct/rel;for(let i=0;i<16;i++){const ph=((t*1.6+i/16)%1),a=i*2.4+t*2,r=260*(1-ph)*(1.2-f*.5);oaSpark(H.x+Math.cos(a)*r,H.y+Math.sin(a)*r,4+6*ph,.9*ph*AR.w)}glowDot(H.x,H.y,40+120*f,'#fff0c8',.35+.4*f);
  ctx.strokeStyle=`rgba(255,235,190,${.5*f})`;ctx.lineWidth=3;ctx.beginPath();ctx.arc(H.x,H.y,30+50*f+10*Math.sin(t*12),0,6.283);ctx.stroke()}
 else{const q=Math.min(1,(AR.ct-rel)/.5);if(q<1){glowDot(H.x,H.y,80+300*q,'#ffffff',.7*(1-q));ctx.strokeStyle=`rgba(255,250,235,${.8*(1-q)})`;ctx.lineWidth=6*(1-q)+1;ctx.beginPath();ctx.arc(H.x,H.y,40+360*q,0,6.283);ctx.stroke()}}
 ctx.restore()}
function oaArm(A,w,AR,t){oaSleeve(A,t);const{S,E,H,a2}=A,shape=(o,col)=>{ctx.fillStyle=col;oaLimb(ctx,S.x,S.y,E.x,E.y,14+o,9+o);oaLimb(ctx,E.x,E.y,H.x,H.y,9+o,5.5+o);for(let f=0;f<4;f++){const fa=a2-.45+f*.3;oaLimb(ctx,H.x,H.y,H.x+Math.cos(fa)*(20+o),H.y+Math.sin(fa)*(20+o),3.2+o*.5,1.6+o*.3)}};
 ctx.save();ctx.shadowColor='rgba(150,110,255,.7)';ctx.shadowBlur=16;shape(3,'rgba(200,175,255,.75)');ctx.restore();shape(0,'#0a0816');
 ctx.strokeStyle='#f0c878';ctx.lineWidth=5;ctx.lineCap='round';for(const[A0,B0,u]of[[S,E,.55],[E,H,.85]]){const x=A0.x+(B0.x-A0.x)*u,y=A0.y+(B0.y-A0.y)*u,an=Math.atan2(B0.y-A0.y,B0.x-A0.x)+1.571;ctx.beginPath();ctx.moveTo(x-Math.cos(an)*9,y-Math.sin(an)*9);ctx.lineTo(x+Math.cos(an)*9,y+Math.sin(an)*9);ctx.stroke()}
 if(AR)oaCharge(A,AR,t)}
function oaDraw(e,t){e._dt=Math.min(.05,Math.max(0,t-(e._lt==null?t:e._lt)));e._lt=t;OAPUNCH=Math.max(0,OAPUNCH-e._dt*2.2);if(e._px==null){e._px=e.x;e._py=e.y}{const mv=hyp(e.x-e._px,e.y-e._py);e._px=e.x;e._py=e.y;if(mv<2){e._ph=(e._ph||0)+mv*2.4;e._wk=(e._wk||0)+((mv>.003?1:0)-(e._wk||0))*.08}}
 const z=TZ(),X=sx(e.x),Y=sy(e.y),P=oaSprite(),AR=oaArmPos(e,P,t),k=z*OABH/1150,bob=Math.sin(t*1.1)*z*.25-Math.abs(Math.sin(e._ph||0))*z*.35*(e._wk||0)-AR.lift*z*2.2,face=PL.x<e.x?-1:1,wake=e.oaW?1:.8;ctx.save();
 ctx.globalCompositeOperation='lighter';glowDot(X,Y,z*7,'#fff0d0',.18*wake);ctx.globalCompositeOperation='source-over';
 ctx.translate(X,Y+bob);ctx.scale(k*face,k);const sway=Math.sin(t*.7)*.012+Math.sin(e._ph||0)*.018*(e._wk||0)+AR.lean;ctx.transform(1,0,sway,1,-sway*P.OY,0);ctx.globalAlpha=wake;
 if(AR.w>0){ctx.save();ctx.globalCompositeOperation='lighter';glowDot(P.hx-P.OX,P.hy-P.OY+200,520,'#e8d8ff',.22*AR.w);ctx.restore()}
 ctx.drawImage(P.c,-P.OX,-P.OY);oaArm(AR.L,AR.w,AR,t);oaLegs(e,P);ctx.drawImage(P.c2,-P.OX,-P.OY);oaArm(AR.R,AR.w,AR,t);ctx.globalAlpha=1;
 if(AR.w>0){ctx.save();ctx.globalCompositeOperation='lighter';const hx=P.hx-P.OX,hy=P.hy-P.OY;glowDot(hx+8,hy-2,34,'#fff4d8',.9*AR.w);ctx.restore()}
 // breathing corona on the eclipse
 const ex=P.ex-P.OX,ey=P.ey-P.OY,er=P.er;ctx.globalCompositeOperation='lighter';ctx.strokeStyle=`rgba(255,250,235,${.3+.2*Math.sin(t*1.6)})`;ctx.lineWidth=5;ctx.beginPath();ctx.arc(ex,ey,er+8+5*Math.sin(t*1.6),0,6.283);ctx.stroke();
 for(let i=0;i<20;i++){const a=i/20*6.283+t*.08,r=er+10,l=26+22*Math.sin(t*2.6+i*2.3);ctx.strokeStyle='rgba(255,246,228,.22)';ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(ex+Math.cos(a)*r,ey+Math.sin(a)*r);ctx.lineTo(ex+Math.cos(a)*(r+l),ey+Math.sin(a)*(r+l));ctx.stroke()}
 // golden ribbon: flat twisting band from the raised hand, spiralling up above the head
 const hX=AR.R.H.x,hY=AR.R.H.y,pts=[];for(let i=0;i<=70;i++){const u=i/70,a=u*6.6+t*.5,r=40+u*150;pts.push([hX-u*200+Math.cos(a)*r*.55,hY-u*420+Math.sin(a)*r*.3+Math.sin(u*8+t*1.8)*12,1+7*Math.abs(Math.cos(u*14-t*2))*(1-u*.4)])}
 ctx.globalCompositeOperation='source-over';for(const[mul,col]of[[2.6,'rgba(255,190,90,.18)'],[1,'rgba(246,206,120,.95)']]){ctx.fillStyle=col;ctx.beginPath();for(let i=0;i<pts.length;i++){const[x,y,w]=pts[i],[x2,y2]=pts[Math.min(pts.length-1,i+1)],[x0,y0]=pts[Math.max(0,i-1)],a=Math.atan2(y2-y0,x2-x0);i?ctx.lineTo(x-Math.sin(a)*w*mul,y+Math.cos(a)*w*mul):ctx.moveTo(x-Math.sin(a)*w*mul,y+Math.cos(a)*w*mul)}for(let i=pts.length-1;i>=0;i--){const[x,y,w]=pts[i],[x2,y2]=pts[Math.min(pts.length-1,i+1)],[x0,y0]=pts[Math.max(0,i-1)],a=Math.atan2(y2-y0,x2-x0);ctx.lineTo(x+Math.sin(a)*w*mul,y-Math.cos(a)*w*mul)}ctx.closePath();ctx.fill()}
 ctx.globalCompositeOperation='lighter';ctx.strokeStyle='rgba(255,252,235,.85)';ctx.lineWidth=1.3;ctx.beginPath();pts.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke();
 for(let i=0;i<10;i++){const j=Math.floor(((t*.12+i/10)%1)*70),[x,y]=pts[j];oaSpark(x,y,6,.9*(1-j/70))}
 // drifting hair-light motes rising
 for(let i=0;i<16;i++){const p=((t*.18+i/16)%1),x=Math.sin(i*7.1)*520,y=-p*950;oaSpark(x,y,4+4*(1-p),.75*(1-p))}
 ctx.restore();
 if(e.flash>0){ctx.save();ctx.globalCompositeOperation='lighter';glowDot(X,Y-z*8,z*7,'#ffffff',e.flash*2);ctx.restore()}
 const top=e.y-OABH*.82;hpBar(e.x,top-.05,e.hp/e.mhp,'#ffd27a',90);label(`☠ ${e.name} · ${rShort(e.r,e.s)} · วิชา${MXGN[(e.mxtg||15)-11]}${e.oaW?'':' · หลับใหล'}`,e.x,top-.12,'#fff1c8',13)}
// attendants
const OAASP={};
function oaAttSpr(k){if(OAASP[k])return OAASP[k];const W=560,H=580,OX=280,OY=560,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');const R=(a,b)=>{const x=Math.sin(a*12.9898+b*78.233)*43758.5453;return x-Math.floor(x)};
 const sl=document.createElement('canvas');sl.width=W;sl.height=H;const b=sl.getContext('2d');
 const shade=(top,bot,rimA,rimB,glow,blur)=>{const body=document.createElement('canvas');body.width=W;body.height=H;const q=body.getContext('2d');q.drawImage(sl,0,0);q.globalCompositeOperation='source-in';let gr=q.createLinearGradient(0,60,0,OY);gr.addColorStop(0,top);gr.addColorStop(1,bot);q.fillStyle=gr;q.fillRect(0,0,W,H);
  const rim=document.createElement('canvas');rim.width=W;rim.height=H;const rg=rim.getContext('2d');rg.drawImage(sl,0,0);rg.globalCompositeOperation='destination-out';rg.drawImage(oaErode(sl,2.5),0,0);rg.globalCompositeOperation='source-in';gr=rg.createLinearGradient(0,60,0,OY);gr.addColorStop(0,rimA);gr.addColorStop(1,rimB);rg.fillStyle=gr;rg.fillRect(0,0,W,H);
  q.globalCompositeOperation='source-over';q.drawImage(rim,0,0);g.save();g.shadowColor=glow;g.shadowBlur=blur;g.drawImage(body,0,0);g.restore()};
 const rib=(P,wm,col,a)=>{const{p,C}=oaRib(g,P,wm,col);g.save();g.clip(p);g.strokeStyle=`rgba(255,255,255,${a})`;for(let s=0;s<4;s++){g.lineWidth=.8+s*.3;g.beginPath();C.forEach(([x,y,an,w],j)=>{const o=(s/3-.5)*1.4,X=x-Math.sin(an)*w*o,Y=y+Math.cos(an)*w*o;j?g.lineTo(X,Y):g.moveTo(X,Y)});g.stroke()}g.restore()};
 if(k===1){// horned dark swordsman: hunched, armoured, grey mane, masked, long black blade held low, claw raised
  const hx=OX+40,hy=OY-320;
  // tattered cape + grey mane behind
  b.fillStyle='#000';b.beginPath();b.moveTo(hx-70,hy+50);b.quadraticCurveTo(hx-170,hy+200,hx-190,OY-40);for(let i=0;i<9;i++)b.lineTo(hx-190+i*30+15,OY-10-(i%2?60+R(i,1)*50:0));b.lineTo(hx+90,hy+260);b.quadraticCurveTo(hx+80,hy+120,hx+70,hy+50);b.fill();
  {const cap=document.createElement('canvas');}
  for(let i=0;i<18;i++){const v=130+R(i,1)*70|0;rib([hx-6+R(i,2)*14,hy-24,hx-80-R(i,3)*30,hy-10+R(i,4)*30,hx-150-R(i,5)*50,hy+140,hx-170-R(i,6)*90,hy+250+R(i,7)*150],5+R(i,8)*9,`rgba(${v},${v},${v+12},${.55+R(i,9)*.35})`,.12)}
  // body
  const t=new Path2D();t.moveTo(hx-24,hy+28);t.bezierCurveTo(hx-80,hy+34,hx-112,hy+60,hx-104,hy+104);t.bezierCurveTo(hx-80,hy+160,hx-54,hy+190,hx-40,hy+232);t.lineTo(hx+44,hy+232);t.bezierCurveTo(hx+58,hy+190,hx+86,hy+160,hx+108,hy+104);t.bezierCurveTo(hx+114,hy+60,hx+84,hy+34,hx+24,hy+28);t.closePath();b.fill(t);
  for(const s of[-1,1]){b.beginPath();b.ellipse(hx+s*88,hy+66,46,32,s*.35,0,6.283);b.fill();for(let j=0;j<3;j++){b.beginPath();b.moveTo(hx+s*(70+j*20),hy+44);b.lineTo(hx+s*(84+j*26),hy+4-j*6);b.lineTo(hx+s*(92+j*20),hy+44);b.fill()}}
  oaLimb(b,hx-30,hy+226,hx-74,hy+304,26,19);oaLimb(b,hx-74,hy+304,hx-82,OY-10,19,14);oaLimb(b,hx+36,hy+226,hx+84,hy+300,26,19);oaLimb(b,hx+84,hy+300,hx+100,OY-10,19,14);
  for(const[s,x]of[[-1,-82],[1,100]]){b.beginPath();b.ellipse(hx+x+s*10,OY-8,28,10,0,0,6.283);b.fill()}
  oaLimb(b,hx-96,hy+86,hx-128,hy+170,18,15);oaLimb(b,hx-128,hy+170,hx-104,hy+238,15,13);
  oaLimb(b,hx+96,hy+86,hx+150,hy+160,18,15);oaLimb(b,hx+150,hy+160,hx+162,hy+66,15,12);for(let f=0;f<5;f++)oaLimb(b,hx+162,hy+66,hx+150+f*9,hy+18-Math.abs(f-2)*6,5,1.2);
  b.beginPath();b.ellipse(hx,hy,32,38,0,0,6.283);b.fill();
  for(const s of[-1,1]){const P=[hx+s*18,hy-24,hx+s*70,hy-60,hx+s*84,hy-120,hx+s*48,hy-170];oaRib(b,P,14,'#000');}
  // sword: long black blade from the hands down-left to the ground
  b.beginPath();b.moveTo(hx-100,hy+236);b.lineTo(hx-290,OY-2);b.lineTo(hx-302,OY-14);b.lineTo(hx-110,hy+226);b.fill();b.save();b.translate(hx-104,hy+232);b.rotate(.85);b.fillRect(-26,-5,52,10);b.fillRect(-5,-34,10,34);b.restore();
  shade('#1d1830','#06050b','rgba(200,170,255,.95)','rgba(140,100,240,.6)','rgba(140,100,255,.85)',18);
  // mask details: glowing eye slits + stitched mouth; blade edge highlight
  g.save();g.globalCompositeOperation='lighter';g.strokeStyle='rgba(235,220,255,.95)';g.lineWidth=3;g.lineCap='round';for(const s of[-1,1]){g.beginPath();g.moveTo(hx+s*6,hy-6);g.lineTo(hx+s*20,hy-12);g.stroke()}
  g.lineWidth=2;g.beginPath();g.moveTo(hx-16,hy+16);g.lineTo(hx+16,hy+16);for(let i=-2;i<=2;i++){g.moveTo(hx+i*7,hy+11);g.lineTo(hx+i*7,hy+21)}g.stroke();
  g.strokeStyle='rgba(200,180,255,.8)';g.lineWidth=1.6;g.beginPath();g.moveTo(hx-112,hy+232);g.lineTo(hx-296,OY-8);g.stroke();g.restore()}
 else{// pale faceless wraith: lithe, lunging forward, flame-like white hair streaming up and back, thin blade forward
  const hx=OX+40,hy=OY-300;
  g.save();for(let i=0;i<34;i++){const v=225+R(i,1)*30|0;rib([hx-4+R(i,2)*16,hy-22,hx+20+R(i,3)*50,hy-80-R(i,4)*40,hx+90+R(i,5)*80,hy-130-R(i,6)*60,hx+130+R(i,7)*130,hy-60-R(i,8)*170],5+R(i,9)*10,`rgba(${v},${v},255,${.35+R(i,10)*.4})`,.3)}g.restore();
  for(let i=0;i<10;i++)rib([hx+10,hy+170,hx+60+R(i,1)*40,hy+200,hx+120+R(i,2)*60,hy+230+R(i,3)*40,hx+170+R(i,4)*90,hy+180+R(i,5)*120],5+R(i,6)*6,`rgba(235,235,255,${.3+R(i,7)*.3})`,.25);
  b.fillStyle='#000';const t=new Path2D();t.moveTo(hx-20,hy+28);t.bezierCurveTo(hx-52,hy+40,hx-62,hy+80,hx-50,hy+120);t.bezierCurveTo(hx-40,hy+160,hx-26,hy+190,hx-22,hy+214);t.lineTo(hx+30,hy+214);t.bezierCurveTo(hx+36,hy+180,hx+52,hy+150,hx+56,hy+110);t.bezierCurveTo(hx+58,hy+70,hx+48,hy+40,hx+20,hy+28);t.closePath();b.fill(t);
  oaLimb(b,hx-16,hy+208,hx-80,hy+266,17,12);oaLimb(b,hx-80,hy+266,hx-74,OY-12,12,8);oaLimb(b,hx+24,hy+208,hx+70,hy+290,17,12);oaLimb(b,hx+70,hy+290,hx+128,OY-14,12,8);
  b.beginPath();b.moveTo(hx-80,OY-16);b.lineTo(hx-104,OY-4);b.lineTo(hx-66,OY-6);b.fill();b.beginPath();b.moveTo(hx+124,OY-18);b.lineTo(hx+150,OY-6);b.lineTo(hx+118,OY-6);b.fill();
  oaLimb(b,hx-44,hy+66,hx-126,hy+96,12,9);oaLimb(b,hx-126,hy+96,hx-200,hy+72,9,6);for(let f=0;f<4;f++)oaLimb(b,hx-200,hy+72,hx-226-f*3,hy+56+f*9,3.5,1.4);
  oaLimb(b,hx+46,hy+66,hx+84,hy+146,12,9);oaLimb(b,hx+84,hy+146,hx+120,hy+200,9,7);
  b.beginPath();b.ellipse(hx,hy,26,32,.12,0,6.283);b.fill();
  // thin pale blade from the reaching hand
  b.beginPath();b.moveTo(hx-214,hy+66);b.lineTo(hx-262,hy+40);b.lineTo(hx-408,hy+140);b.lineTo(hx-252,hy+62);b.fill();
  shade('#ffffff','#cfcbe6','rgba(255,255,255,1)','rgba(190,210,255,.8)','rgba(220,230,255,.95)',22);
  g.fillStyle='rgba(60,50,90,.75)';g.beginPath();g.ellipse(hx-2,hy-2,18,2.6,.1,0,6.283);g.fill();
  g.strokeStyle='rgba(150,140,190,.35)';g.lineWidth=1.5;for(let i=0;i<6;i++){g.beginPath();g.moveTo(hx-28+i*10,hy+62);g.quadraticCurveTo(hx-26+i*10,hy+130,hx-24+i*9,hy+196);g.stroke()}}
 return OAASP[k]={c,OX,OY}}
function oaAttDraw(e,t){const z=TZ(),X=sx(e.x),Y=sy(e.y),P=oaAttSpr(e.oaA),k=z*5.6/500,face=PL.x<e.x?-1:1,bob=Math.sin(t*2+e.oaA)*z*.12;ctx.save();ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(X,Y+z*.1,z*1.6,z*.5,0,0,6.283);ctx.fill();
 ctx.translate(X,Y+bob);ctx.scale(k*face,k);if(e.flash>0)ctx.globalAlpha=.6;ctx.drawImage(P.c,-P.OX,-P.OY);ctx.restore();
 const top=e.y-5.8;hpBar(e.x,top-.05,e.hp/e.mhp,'#ff6a55',50);label(`${e.name} · ${rShort(e.r,e.s)}`,e.x,top-.12,e.oaA===1?'#c8b0ff':'#ffffff',11)}
{const _df=drawFoe;drawFoe=function(e,t){if(!e.oaB&&!e.oaA)return _df(e,t);const tf=ctx.getTransform();try{(e.oaB?oaDraw:oaAttDraw)(e,t)}catch(err){mxErr(err)}finally{ctx.setTransform(tf);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';ctx.shadowBlur=0}}}
// ── MX scripture halls sell new-grade arts (ตื่นรู้+ by island) and new-grade skills
{const _ss=sutraStock;sutraStock=function(st){if(!(st&&st.w==='MX'))return _ss.apply(this,arguments);let T=11;try{T=clamp(cityTier(st),11,15)}catch(e){}
 const r=sR(st),o={},M=g=>Math.pow(3,g-10)*10,gr=()=>clamp(T-(R()<.4?1:0)+(R()<.1?1:0),11,15);
 o.arts=MXAC.map(c=>{const g=gr(),a=mkArt(g,c,MXAK[c]+g);delete a.tr;a.val=Math.round(260*V(r)*M(g));return a});
 const L=MXSK.filter(s=>s[4]<=T&&!S.p.techs.some(t=>t.t===s[0])),pk=[];while(pk.length<3&&L.length)pk.push(L.splice(Math.floor(R()*L.length),1)[0]);
 o.techs=pk.map(s=>{const g=TT[s[0]].mxg;return{id:uid(),t:s[0],el:pick(EL),g,lv:1,val:Math.round(90*V(r)*M(g))}});
 if(o.techs.length<3)o.techs.push(...[0,1,2].slice(o.techs.length).map(()=>{const t=mkTech(10);t.val=Math.round(90*V(r)*10);return t}));return o}}
setTimeout(()=>{if(window.__G)Object.assign(window.__G,{sutraStockD:st=>sutraStock(st),sutraHD:st=>sutraH(st),allStD:()=>allSt()})},0);
// v188 (Kao: altar boss hits far too hard): boss + attendants' hits on the player are capped at m×6% max HP per hit and 30% max HP per second (def/dr/guard/shield still reduce it further)
let OAHB=[];{const _dc=dmgCalc;dmgCalc=function(A,D,m){const r=_dc.apply(this,arguments);try{if(A&&((A.oaB||A.oaA)&&SC&&SC.oa||A.uaB&&SC&&SC.ua||(A.uvB||A.uvM)&&SC&&SC.uv)&&D&&D.def===PS.def){const H=PS.mhp||1,t=performance.now()/1000;OAHB=OAHB.filter(h=>t-h.t<1);const used=OAHB.reduce((s,h)=>s+h.d,0);let d=Math.min(r[0],H*.06*(m||1)*(A.oaA?.7:1)*(r[1]?1.3:1),Math.max(H*.02,H*.3-used));r[0]=d;OAHB.push({t,d})}}catch(e){}return r}}
