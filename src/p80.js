// ═════════════ v129 (Kao): after reaching the highest realm a secret dimension opens; inside waits the final boss —
// มหาเทพีธาราพหุจักรวาล in her COMPLETE form: whole body, six wings of light, cosmic mandala, galaxy gown, crown of suns.
// Her arena is far grander than ลานเทพี; she casts with a visible charge pose and has five great skills + an ultimate.
const SZF_N='มหาเทพีธาราพหุจักรวาล',SZF_T='ร่างสมบูรณ์';
const SZF_SK=['ดาราจักรกลืนสรรพสิ่ง','สุริยะพันดวงร่วงหล่น','หอกแสงพันเล่มพิพากษา','วงแหวนจักรวาลไร้ทางหนี','ลำแสงสร้างโลก','มหาบิกแบงหวนคืนต้นกำเนิด'];
const SZFA={W:172,H:196,C:{x:86.5,y:74.5},R:45,ST:{x:86.5,y:184.5}};
const szfL=()=>clamp(Lof(38,9),1,wcap('SKY'));
const szfReady=()=>!S.szfT||S.day>=S.szfT;
// ── the rift appears on the golden island once the player stands at the peak
function szfSpot(sc){const D=S.W.SKY;if(!D.szfp){const c=SKI[5],p=nearWalk(sc,c.x,c.y+40);D.szfp={x:Math.round(p.x)+.5,y:Math.round(p.y)+.5}}return D.szfp}
function szfRiftDraw(o,t){const z=TZ(),X=sx(o.x),Y=sy(o.y);if(X<-z*30||X>cw+z*30||Y<-z*40||Y>ch+z*10)return;ctx.save();ctx.globalCompositeOperation='lighter';
 const H=z*16,Wd=z*(2.2+.3*Math.sin(t*2));gDot2(X,Y-H*.5,z*14,'#3a5cff',.25);gDot2(X,Y-H*.5,z*8,'#ffd36a',.25);
 for(let k=0;k<3;k++){ctx.strokeStyle=['rgba(255,214,120,.5)','rgba(140,220,255,.45)','rgba(220,150,255,.4)'][k];ctx.lineWidth=z*.18;ctx.beginPath();ctx.ellipse(X,Y-H*.5,z*(6+k*2.2),z*(2+k*.6),t*(.3+k*.15)*(k%2?-1:1),0,6.283);ctx.stroke()}
 const g=ctx.createLinearGradient(X-Wd,0,X+Wd,0);g.addColorStop(0,'rgba(255,200,100,0)');g.addColorStop(.35,'rgba(255,220,150,.8)');g.addColorStop(.5,'#ffffff');g.addColorStop(.65,'rgba(150,230,255,.8)');g.addColorStop(1,'rgba(120,200,255,0)');ctx.fillStyle=g;
 ctx.beginPath();ctx.moveTo(X,Y-H);for(let k=0;k<=12;k++){const q=k/12;ctx.lineTo(X+Wd*Math.sin(q*Math.PI)*(1+.25*Math.sin(t*5+k)),Y-H+q*H)}for(let k=12;k>=0;k--){const q=k/12;ctx.lineTo(X-Wd*Math.sin(q*Math.PI)*(1+.25*Math.sin(t*4+k*1.3)),Y-H+q*H)}ctx.fill();
 for(let i=0;i<24;i++){const q=(t*.3+i/24)%1,a=i*2.4,r=z*(1+q*9);gDot2(X+Math.cos(a+t)*r,Y-H*.5+Math.sin(a+t)*r*.5,z*.5*(1-q),i%2?'#ffe6a8':'#9ff0ff',.8*(1-q))}
 ctx.restore()}
function gDot2(X,Y,r,c,a){if(r<=0)return;glowDot(X,Y,r,c,a)}
function openSzf(){let h=headH('源',`รอยแยกมิติลับต้นกำเนิด`,`ดาราจักรทองคำ · ${SZF_N} ${SZF_T}`,'#ffd36a');
 if(!szfReady())h+=`<p>เบื้องหลังรอยแยกยังสงบนิ่ง ร่างของนางกำลังรวมตัวขึ้นใหม่ · อีก ${S.szfT-S.day} วัน</p>`;
 else h+=`<p>เมื่อท่านยืนอยู่บนจุดสูงสุดของเส้นทาง รอยแยกนี้จึงเปิดออก ข้างในคือห้วงต้นกำเนิดที่${SZF_N}ประทับอยู่ในร่างสมบูรณ์ ไม่มีสิ่งใดในจักรวาลที่เหนือกว่านี้</p><p class="note">${S.szFinal?'เคยปราบแล้ว '+S.szFinal+' ครั้ง · ':''}เตรียมตัวให้พร้อม · หนีออกได้ทางประตูที่จุดเริ่มต้น</p><button class="go" data-a="szfgo">ก้าวเข้าสู่มิติลับ</button>`;
 modal(h)}
{const _r=refreshWorldObjsOf;refreshWorldObjsOf=function(sc){const r=_r.apply(this,arguments);try{if(sc&&sc.objs&&sc.kind==='world'&&sc.w==='SKY'&&S.W.SKY){sc.objs=sc.objs.filter(o=>o.k!=='szfr');if(S.p.r>=MAXR||S.szfOpen){const p=szfSpot(sc);sc.objs.push({k:'szfr',x:p.x,y:p.y,r:3,mc:'#ffffff',lab:'รอยแยกมิติลับต้นกำเนิด',use:openSzf,draw:szfRiftDraw})}}}catch(e){console.error(e)}return r}}
{let last=-1;const _u=update;update=function(dt){_u(dt);try{if(!S||!SC)return;if(S.p.r>=MAXR&&!S.szfOpen){S.szfOpen=1;banner('มิติลับต้นกำเนิดเปิดออก',`ณ ดาราจักรทองคำ ทางใต้ของเกาะกลาง · ${SZF_N}รอท่านอยู่`,'#ffd36a',4.5,1);log(`มิติลับต้นกำเนิดเปิดที่ดาราจักรทองคำ: ${SZF_N} (${SZF_T}) รออยู่ข้างใน`,'gold');if(SC.w==='SKY'&&SC.kind==='world')refreshWorldObjsOf(SC);save()}}catch(e){console.error(e)}}}
// ── caches: mandala rings, galaxy disc
let SZFM=null;function szfMandala(){if(SZFM)return SZFM;const N=640,c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d'),C=N/2;x.translate(C,C);x.globalCompositeOperation='lighter';
 const ring=(r,w,col)=>{x.strokeStyle=col;x.lineWidth=w;x.beginPath();x.arc(0,0,r,0,6.283);x.stroke()};ring(310,4,'rgba(255,214,120,.9)');ring(296,1.5,'rgba(140,220,255,.8)');ring(240,3,'rgba(255,214,120,.8)');ring(180,2,'rgba(140,220,255,.7)');ring(120,3,'rgba(255,230,170,.8)');
 x.font='bold 26px "Noto Serif TC",serif';x.textAlign='center';x.textBaseline='middle';const G='源天律神光聖環歸一星海萬界道始終';for(let k=0;k<36;k++){const a=k/36*6.283;x.save();x.rotate(a);x.fillStyle=k%2?'rgba(255,230,160,.95)':'rgba(160,230,255,.9)';x.fillText(G[k%G.length],0,-268);x.restore()}
 for(let k=0;k<72;k++){const a=k/72*6.283,l=k%6?10:24;x.strokeStyle='rgba(255,220,150,.8)';x.lineWidth=k%6?1.5:3;x.beginPath();x.moveTo(Math.cos(a)*(240-l),Math.sin(a)*(240-l));x.lineTo(Math.cos(a)*240,Math.sin(a)*240);x.stroke()}
 for(let k=0;k<12;k++){const a=k/12*6.283;x.strokeStyle='rgba(160,230,255,.55)';x.lineWidth=2;x.beginPath();x.moveTo(Math.cos(a)*120,Math.sin(a)*120);x.lineTo(Math.cos(a+.52)*240,Math.sin(a+.52)*240);x.lineTo(Math.cos(a+1.05)*120,Math.sin(a+1.05)*120);x.stroke()}
 for(let k=0;k<6;k++){const a=k/6*6.283;x.strokeStyle='rgba(255,214,120,.6)';x.lineWidth=2.5;x.beginPath();x.moveTo(Math.cos(a)*180,Math.sin(a)*180);x.lineTo(Math.cos(a+2.09)*180,Math.sin(a+2.09)*180);x.stroke()}
 for(let k=0;k<12;k++){const a=k/12*6.283;const g=x.createRadialGradient(Math.cos(a)*296,Math.sin(a)*296,0,Math.cos(a)*296,Math.sin(a)*296,14);g.addColorStop(0,'#fff');g.addColorStop(.4,'#ffd36a');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(Math.cos(a)*296-14,Math.sin(a)*296-14,28,28)}
 return SZFM=c}
let SZFG=null;function szfGalaxy(){if(SZFG)return SZFG;const N=512,c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d'),C=N/2;x.globalCompositeOperation='lighter';
 let g=x.createRadialGradient(C,C,0,C,C,C);g.addColorStop(0,'rgba(255,240,200,.95)');g.addColorStop(.12,'rgba(255,200,120,.6)');g.addColorStop(.45,'rgba(90,120,255,.25)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,N,N);
 let sd=11;const rr=()=>(sd=(sd*16807)%2147483647)/2147483647;for(let arm=0;arm<4;arm++)for(let i=0;i<500;i++){const s=rr(),a=arm/4*6.283+s*5.2+(rr()-.5)*.5,r=s*C*.95,px=C+Math.cos(a)*r,py=C+Math.sin(a)*r,sz=1+rr()*2.4*(1-s);x.fillStyle=['rgba(255,230,180,.7)','rgba(150,200,255,.7)','rgba(230,160,255,.6)','rgba(255,255,255,.9)'][(i+arm)%4];x.fillRect(px,py,sz,sz)}
 return SZFG=c}
// ── the complete goddess
function szfWings(X,Y,u,t,ph2,al,front){const n=3;for(let side of[-1,1])for(let i=0;i<n;i++){const base=-.3-i*.42+Math.sin(t*1.1+i)*.08,ang=side<0?Math.PI-base:base;if(front!==(i===n-1))continue;
 const L=(70+i*16)*u,W=(14+i*3)*u,sx0=X+side*6*u,sy0=Y-74*u;szx.save();szx.translate(sx0,sy0);szx.rotate(ang);const g=szx.createLinearGradient(0,0,L,0);
 g.addColorStop(0,ph2?`rgba(255,170,100,${.95*al})`:`rgba(255,232,170,${.95*al})`);g.addColorStop(.55,ph2?`rgba(255,90,90,${.6*al})`:`rgba(120,210,255,${.6*al})`);g.addColorStop(1,'rgba(200,140,255,0)');szx.fillStyle=g;
 szx.beginPath();szx.moveTo(0,0);for(let k=0;k<=8;k++){const q=k/8;szx.lineTo(q*L,-W*(Math.sin(q*Math.PI)*.9+.1)-(k%2?W*.35:0))}szx.lineTo(L,0);for(let k=8;k>=0;k--){const q=k/8;szx.lineTo(q*L,W*.35*Math.sin(q*Math.PI))}szx.closePath();szx.fill();
 szx.strokeStyle=`rgba(255,250,230,${.7*al})`;szx.lineWidth=Math.max(1,u*.35);szx.beginPath();szx.moveTo(0,0);szx.lineTo(L,0);szx.stroke();
 for(let k=1;k<7;k++){const q=k/7;szx.strokeStyle=`rgba(255,240,200,${.35*al})`;szx.lineWidth=Math.max(1,u*.2);szx.beginPath();szx.moveTo(q*L,0);szx.lineTo(q*L+W*.6,-W*Math.sin(q*Math.PI)*.85);szx.stroke()}
 szx.restore()}}
function szfGown(X,Y,u,t,al){const top=Y-40*u,bot=Y+16*u;szx.save();szx.globalCompositeOperation='lighter';
 const g=szx.createLinearGradient(0,top,0,bot);g.addColorStop(0,`rgba(40,60,180,${.0})`);g.addColorStop(.3,`rgba(50,70,200,${.45*al})`);g.addColorStop(.8,`rgba(130,90,230,${.5*al})`);g.addColorStop(1,'rgba(255,200,140,0)');szx.fillStyle=g;
 szx.beginPath();szx.moveTo(X-9*u,top);for(let k=0;k<=14;k++){const q=k/14;szx.lineTo(X-9*u-q*q*26*u+Math.sin(t*1.5+q*6)*2.5*u*q,top+q*(bot-top))}
 for(let k=14;k>=0;k--){const q=k/14;szx.lineTo(X+11*u+q*q*30*u+Math.sin(t*1.3+q*5+1)*2.5*u*q,top+q*(bot-top))}szx.closePath();szx.fill();
 for(let i=0;i<40;i++){const q=((i*.137+t*.05)%1),px=X+(Math.sin(i*3.7)*(9+q*q*26))*u,py=top+q*(bot-top);szx.fillStyle=i%3?'rgba(255,240,200,.8)':'rgba(160,230,255,.8)';szx.globalAlpha=al*(.4+.6*Math.abs(Math.sin(t*3+i)));szx.fillRect(px,py,u*.7,u*.7)}
 szx.restore()}
function szfCrown(X,Y,u,t,al){const cx=X+3*u,cy=Y-99*u;szx.save();szx.globalCompositeOperation='lighter';for(let i=0;i<9;i++){const a=-Math.PI/2+(i-4)*.26,L=(i%2?7:12)*u*(1+.08*Math.sin(t*3+i)),bx=cx+Math.cos(a)*5*u,by=cy+Math.sin(a)*3*u;
 const g=szx.createLinearGradient(bx,by,bx+Math.cos(a)*L,by+Math.sin(a)*L);g.addColorStop(0,`rgba(255,240,190,${al})`);g.addColorStop(1,'rgba(255,200,100,0)');szx.strokeStyle=g;szx.lineWidth=u*(i%2?.6:1);szx.beginPath();szx.moveTo(bx,by);szx.lineTo(bx+Math.cos(a)*L,by+Math.sin(a)*L);szx.stroke();
 if(i%2===0)gDot(bx+Math.cos(a)*L,by+Math.sin(a)*L,u*2.2,'#ffd36a',.8*al)}szx.restore()}
// v130 (Kao: no wings, just more beautiful): a great golden halo of fine rays behind her head, a river of stars that circles
// her body (behind and in front), drifting petals of light; phase 2 turns the light rose-gold.
function szfHalo(X,Y,u,t,ph2){const cx=X+3*u,cy=Y-94*u;szx.save();szx.globalCompositeOperation='lighter';const c1=ph2?'255,150,110':'255,220,150',c2=ph2?'255,110,140':'150,225,255';
 gDot(cx,cy,34*u,ph2?'#ff9a6a':'#ffd36a',.28);
 szx.lineCap='round';for(let i=0;i<64;i++){const a=i/64*6.283+t*.05,r0=17*u,r1=(i%4?27:33)*u*(1+.04*Math.sin(t*2+i));szx.strokeStyle=`rgba(${c1},${i%4?.35:.6})`;szx.lineWidth=Math.max(1,u*(i%4?.25:.45));szx.beginPath();szx.moveTo(cx+Math.cos(a)*r0,cy+Math.sin(a)*r0);szx.lineTo(cx+Math.cos(a)*r1,cy+Math.sin(a)*r1);szx.stroke()}
 for(const[r,w,c,al]of[[16.5,1.1,c1,.95],[20,.4,c2,.7],[30,.6,c1,.6],[35,.3,c2,.45]]){szx.strokeStyle=`rgba(${c},${al})`;szx.lineWidth=Math.max(1,u*w);szx.beginPath();szx.arc(cx,cy,r*u,0,6.283);szx.stroke()}
 for(let i=0;i<8;i++){const a=i/8*6.283-t*.3;gDot(cx+Math.cos(a)*30*u,cy+Math.sin(a)*30*u,u*1.8,i%2?`rgb(${c2})`:`rgb(${c1})`,.9)}
 szx.restore()}
function szfRiver(X,Y,u,t,ph2,front){szx.save();szx.globalCompositeOperation='lighter';const cy=Y-52*u,RX=34*u,RY=9*u,tilt=-.22;
 for(let i=0;i<90;i++){const a=i/90*6.283+t*.5,z=Math.sin(a);if((z>0)!==front)continue;const px=X+Math.cos(a)*RX,py=cy+z*RY+Math.cos(a)*RX*tilt+Math.sin(i*1.7+t*3)*u*.8;
  const c=i%3===0?'#ffffff':i%3===1?(ph2?'#ffb08a':'#ffe6a8'):(ph2?'#ff8ab0':'#9ff0ff');gDot(px,py,u*(.9+.6*Math.sin(t*4+i)),c,front?.95:.55)}
 szx.strokeStyle=front?`rgba(255,236,190,.35)`:`rgba(150,210,255,.22)`;szx.lineWidth=u*1.6;szx.beginPath();let on=0;for(let k=0;k<=80;k++){const a=k/80*6.283+t*.5,z=Math.sin(a);if((z>0)!==front){on=0;continue}const px=X+Math.cos(a)*RX,py=cy+z*RY+Math.cos(a)*RX*tilt;on?szx.lineTo(px,py):szx.moveTo(px,py);on=1}szx.stroke();
 szx.restore()}
function szfPetals(X,Y,u,t,ph2){szx.save();szx.globalCompositeOperation='lighter';for(let i=0;i<18;i++){const q=(t*.12+i/18)%1,px=X+(Math.sin(i*2.9)*40+Math.sin(t*.7+i)*6)*u,py=Y-(110-q*120)*u,rot=t*1.5+i,al=Math.sin(q*Math.PI)*.8;
 szx.save();szx.translate(px,py);szx.rotate(rot);szx.fillStyle=ph2?`rgba(255,160,170,${al})`:i%2?`rgba(255,226,160,${al})`:`rgba(180,235,255,${al})`;szx.beginPath();szx.ellipse(0,0,u*1.6,u*.6,0,0,6.283);szx.fill();szx.restore()}szx.restore()}
function szfFigure(X,Y,u,t,K,face,ph2){const al=1;szx.save();
 // mandala + aura behind
 szx.globalCompositeOperation='lighter';gDot(X,Y-62*u,110*u,ph2?'#ff6a4a':'#3a6cff',.22);gDot(X,Y-62*u,60*u,'#ffd36a',.18);
 const M=szfMandala();for(const[s,sp,a]of[[1.55,.08,.28],[1.05,-.15,.4]]){szx.save();szx.translate(X,Y-64*u);szx.rotate(t*sp);szx.globalAlpha=a*(ph2?1:.85);const R=70*u*s;szx.drawImage(M,-R,-R,R*2,R*2);szx.restore()}
 // ring of suns
 for(let i=0;i<12;i++){const a=i/12*6.283+t*.25,px=X+Math.cos(a)*52*u,py=Y-64*u+Math.sin(a)*52*u;gDot(px,py,u*(3+1.5*Math.sin(t*2+i)),i%3?'#ffd36a':'#9ff0ff',.85)}
 szx.restore();
 // galaxy disc under her
 {const G=szfGalaxy();szx.save();szx.globalCompositeOperation='lighter';szx.translate(X,Y+4*u);szx.scale(1,.32);szx.rotate(t*.2);szx.globalAlpha=.35;const R=46*u;szx.drawImage(G,-R,-R,R*2,R*2);szx.restore()}
 szfHalo(X,Y,u,t,ph2);szfRiver(X,Y,u,t,ph2,false);for(let i=14;i<20;i++)szgRibbon(X,Y,u,i,t,0,.8);
 szgDrawFigure(X,Y,u,t,K,1,face,true);
 szx.save();szx.translate(X,Y);szx.scale(face,1);szx.translate(-X,-Y);szfGown(X,Y,u,t,1);szfCrown(X,Y,u,t,1);szx.restore();
 for(let i=20;i<24;i++)szgRibbon(X,Y,u,i,t,1,.75);szfRiver(X,Y,u,t,ph2,true);szfPetals(X,Y,u,t,ph2);
 if(K>0){szx.save();szx.globalCompositeOperation='lighter';const R=(26+K*20)*u;szx.translate(X,Y);szx.scale(1,.35);szx.rotate(t*1.5);szx.globalAlpha=K;szx.drawImage(szfMandala(),-R,-R,R*2,R*2);szx.restore();
  for(let i=0;i<10;i++){const q=(t*1.2+i/10)%1;gDot(X+Math.sin(i*2.3)*24*u,Y-q*70*u,u*1.6,i%2?'#ffe6a8':'#9ff0ff',K*(1-q))}}}
function szfDraw(e,t){const z=TZ(),X=sx(e.x),Y=sy(e.y),HT=z*24,u=HT/100;if(X<-HT*1.6||X>cw+HT*1.6||Y<-z*4||Y>ch+HT*1.6)return;
 const bob=Math.sin(t*1.1)*u*1.6,C=e.szfC,K=C?Math.min(1,C.t/C.dur):0,face=PL.x>e.x?-1:1,ph2=e.hp<e.mhp*.5;
 if(e.szfZz){ctx.save();ctx.globalAlpha=.55+.15*Math.sin(t);szfFigure(X,Y-4*u+bob,u,t*.4,0,1,false);ctx.restore();ctx.globalAlpha=1}else szfFigure(X,Y-4*u+bob,u,t,K,face,ph2);
 if(!e.dead){const top=e.y-25;hpBar(e.x,top-.05,e.hp/e.mhp,ph2?'#ff9a6a':'#ffd36a',140);label(`☠ ${SZF_N} (${SZF_T}) · ${rShort(e.r,e.s)} · ${GRD[e.gg]?GRD[e.gg].n:''}`,e.x,top-.12,'#fff1c8',14)}}
{const _df=drawFoe;drawFoe=function(e,t){if(!e.T||!e.T.szf)return _df.apply(this,arguments);const tf=ctx.getTransform();try{szfDraw(e,t)}catch(err){console.error(err)}finally{ctx.setTransform(tf);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'}}}
{const _cc=clampCam;clampCam=function(snap){const b=SC&&SC.szfa&&SC.foes&&SC.foes.find(e=>e.T&&e.T.szf&&!e.dead);if(!b)return _cc.apply(this,arguments);const d=hyp(b.x-PL.x,b.y-PL.y);if(d>55)return _cc.apply(this,arguments);
 const k=clamp((55-d)/14,0,1),z=baseZ()*(1-.64*k);cam.z=z;const vw=cw/z,vh=ch/z,W=SC.W*TS,H=SC.H*TS;let tx=(PL.x+(b.x-PL.x)*.5*k)*TS,ty=(PL.y+(b.y-11-PL.y)*.7*k)*TS;
 tx=W<=vw?W/2:clamp(tx,vw/2,W-vw/2);ty=H<=vh?H/2:clamp(ty,vh/2,H-vh/2);if(snap){cam.x=tx;cam.y=ty}else{cam.x+=(tx-cam.x)*.2;cam.y+=(ty-cam.y)*.2}}}
// ── the arena: a vast mandala floor floating over a galaxy, rings of floating isles, colossal pillars
function szfArena(sp){const{W,H,C,R:AR,ST}=SZFA,sc=mkScene('dun',W,H);sc.ref={w:'SKY',x:sp.x,y:sp.y+4,L:szfL(),kind:'rift',name:'ห้วงต้นกำเนิด',cs:888,id:'szfa'};sc.w='SKY';sc.szfa=1;
 const t=sc.t,I=(x,y)=>y*W+x,inb=(x,y)=>x>1&&y>1&&x<W-2&&y<H-3;t.fill(7);const old=seed;seed=31337;
 const blob=(cx,cy,r,v,nz)=>{for(let y=Math.floor(cy-r-2);y<=cy+r+2;y++)for(let x=Math.floor(cx-r-2);x<=cx+r+2;x++){if(!inb(x,y))continue;if(hyp(x+.5-cx,y+.5-cy)+(rand()-.5)*(nz||0)<r&&((v!==11&&v!==9)||t[I(x,y)]===7))t[I(x,y)]=v}};
 const bridge=(x0,y0,x1,y1,w)=>{const L=hyp(x1-x0,y1-y0),n=Math.ceil(L*2);for(let k=0;k<=n;k++){const q=k/n;blob(x0+(x1-x0)*q,y0+(y1-y0)*q,w,2,0)}};
 const isl=[{x:ST.x,y:ST.y,r:7},{x:ST.x-8,y:ST.y-17,r:5},{x:ST.x+7,y:ST.y-33,r:5},{x:ST.x-3,y:ST.y-48,r:4.5},{x:ST.x+2,y:ST.y-60,r:4}];
 for(const a of isl)blob(a.x,a.y,a.r,9,2);blob(C.x,C.y,AR,11,1);for(let k=1;k<isl.length;k++)bridge(isl[k-1].x,isl[k-1].y,isl[k].x,isl[k].y,1.6);bridge(isl[4].x,isl[4].y,C.x,C.y+AR-1,2.2);
 const deco=[];for(let k=0;k<9;k++){const a=k/9*6.283+.2;if(Math.abs(a-Math.PI/2)<.5)continue;const r=AR+11+rand()*4;const p={x:C.x+Math.cos(a)*r,y:C.y+Math.sin(a)*r*.95,r:3+rand()*2.5};if(inb(p.x|0,p.y|0)){blob(p.x,p.y,p.r,9,2);deco.push(p)}}
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const d=hyp(x+.5-C.x,y+.5-C.y);if(t[I(x,y)]===7)continue;if(d<AR+.5&&d>AR-1.3)t[I(x,y)]=0;else if(d<15)t[I(x,y)]=8}
 for(let i=0;i<W*H;i++)sc.walk[i]=IWALK[t[i]];
 sc.pal={7:[3,4,14],9:[70,62,100],10:[20,16,34],11:[26,32,84],2:[200,190,230],0:[230,190,90],8:[60,52,120],12:[40,52,110]};
 sc.bossAt={x:C.x,y:C.y-3};sc.start={x:ST.x,y:ST.y};seed=old;sc.name='ห้วงต้นกำเนิด';bakeInterior(sc);
 const c=sc.cv.getContext('2d'),S8=TS;c.save();
 // the galaxy beneath everything, nebulae, stars
 c.globalCompositeOperation='lighter';{const G=szfGalaxy(),tc=document.createElement('canvas');tc.width=sc.cv.width;tc.height=sc.cv.height;const q=tc.getContext('2d');q.translate(C.x*S8,(C.y+10)*S8);q.scale(1,.55);q.rotate(.4);q.globalAlpha=.9;const R=(AR+40)*S8;q.drawImage(G,-R,-R,R*2,R*2);q.setTransform(1,0,0,1,0,0);for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(t[I(x,y)]!==7)q.clearRect(x*S8,y*S8,S8,S8);c.drawImage(tc,0,0)}
 const neb=(X,Y,r,col,a)=>{const g=c.createRadialGradient(X,Y,0,X,Y,r);g.addColorStop(0,`rgba(${col},${a})`);g.addColorStop(1,`rgba(${col},0)`);c.fillStyle=g;c.fillRect(X-r,Y-r,r*2,r*2)};
 for(let k=0;k<14;k++)neb(hash2(k,7)*W*S8,hash2(7,k)*H*S8,S8*(16+hash2(k,k)*22),['80,140,255','255,200,110','200,120,255','90,230,255','255,140,200'][k%5],.09);
 c.globalCompositeOperation='source-over';
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const v=t[I(x,y)];if(v!==7)continue;const h=hash2(x*7+3,y*13+1);if(h<.12){c.fillStyle=h<.02?'#ffffff':h<.06?'#ffe6a8':'#8ac8ff';c.globalAlpha=.4+h*5;c.fillRect(x*S8+hash2(x,y)*S8,y*S8+hash2(y,x)*S8,h<.025?2:1,h<.025?2:1)}
  if(y>0&&t[I(x,y-1)]!==7){c.globalAlpha=1;const g=c.createLinearGradient(0,y*S8,0,(y+2.4)*S8);g.addColorStop(0,'#2e2c52');g.addColorStop(1,'rgba(8,8,24,0)');c.fillStyle=g;const dp=S8*(1.2+hash2(x,y)*1.4);c.beginPath();c.moveTo(x*S8,y*S8);c.lineTo((x+1)*S8,y*S8);c.lineTo((x+.5+(hash2(y,x)-.5)*.6)*S8,y*S8+dp);c.fill()}}
 c.globalAlpha=1;
 const o2=szx;szx=c;try{for(const[px,py,r,c1,c2]of[[14,20,11,'#ffe6a8','#6a2a18'],[156,26,8,'#bff6ff','#2a4cff'],[18,150,6,'#ffd6f0','#8a2a9a'],[154,140,9,'#fff0b0','#b06a10'],[30,90,4,'#c8ffd8','#1a7a50'],[146,86,5,'#ffd0b0','#9a3a20']])szgPlanet(px*S8,py*S8,r*S8,0,1,c1,c2,.95)}finally{szx=o2}
 // floor: water light, the great mandala, star chart, lotus
 const X=C.x*S8,Y=C.y*S8;c.globalCompositeOperation='lighter';neb(X,Y,AR*S8,'90,160,255',.2);neb(X,Y,AR*.5*S8,'255,210,120',.12);
 c.lineCap='round';for(let k=0;k<40;k++){const a0=hash2(k,9)*6.283,r=(4+hash2(9,k)*(AR-5))*S8;c.strokeStyle=k%3?'rgba(120,220,255,.2)':'rgba(255,214,140,.24)';c.lineWidth=2+hash2(k,k)*4;c.beginPath();c.arc(X,Y,r,a0,a0+.5+hash2(k,2)*1.8);c.stroke()}
 {const M=szfMandala();c.globalAlpha=.45;const R=AR*.98*S8;c.drawImage(M,X-R,Y-R,R*2,R*2);c.globalAlpha=.5;const R2=AR*.42*S8;c.save();c.translate(X,Y);c.rotate(.26);c.drawImage(M,-R2,-R2,R2*2,R2*2);c.restore()}
 c.globalAlpha=.55;for(let k=0;k<16;k++){const a=k/16*6.283;c.fillStyle=k%2?'rgba(255,214,140,.5)':'rgba(140,220,255,.45)';c.beginPath();c.ellipse(X+Math.cos(a)*11*S8,Y+Math.sin(a)*11*S8,5.5*S8,1.8*S8,a,0,6.283);c.fill()}
 c.globalAlpha=.8;for(let k=0;k<60;k++){const a=hash2(k,3)*6.283,r=(16+hash2(3,k)*(AR-20))*S8;const px=X+Math.cos(a)*r,py=Y+Math.sin(a)*r;c.fillStyle='#fff6d8';c.fillRect(px-1.5,py-1.5,3,3);if(k%3===0&&k<57){const b=k+3,a2=hash2(b,3)*6.283,r2=(16+hash2(3,b)*(AR-20))*S8;c.strokeStyle='rgba(255,240,200,.25)';c.lineWidth=1;c.beginPath();c.moveTo(px,py);c.lineTo(X+Math.cos(a2)*r2,Y+Math.sin(a2)*r2);c.stroke()}}
 c.globalCompositeOperation='source-over';c.globalAlpha=.4;c.fillStyle='#ffe6a8';c.font=`bold ${S8*7}px "Noto Serif TC",serif`;c.textAlign='center';c.textBaseline='middle';c.fillText('源',X,Y);c.restore();
 sc.objs.push({k:'exit',x:ST.x,y:ST.y+4,r:1.3,portal:1});
 for(let k=0;k<12;k++){const a=k/12*6.283+.13,o={k:'mxcol',x:C.x+Math.cos(a)*(AR-3),y:C.y+Math.sin(a)*(AR-3),r:0,i:k,draw:(o,tt)=>{const z=TZ();MXV.set(ctx);MXV.setGA(1);const tf=ctx.getTransform();try{MXV.pillar(sx(o.x),sy(o.y)+.3*z,z*1.7,z*(7+(o.i%3)*2),o.i%2?'150,225,255':'255,211,106',tt,.95)}catch(e){}finally{ctx.setTransform(tf);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'}
  ctx.save();ctx.globalCompositeOperation='lighter';glowDot(sx(o.x),sy(o.y)-z*(9+(o.i%3)*2),z*2.4,o.i%2?'#9ff0ff':'#ffd36a',.6+.25*Math.sin(tt*2+o.i));ctx.restore()}};sc.objs.push(o)}
 for(const p of deco){const o={k:'szfisle',x:p.x,y:p.y,r:0,draw:(o,tt)=>{const z=TZ();ctx.save();ctx.globalCompositeOperation='lighter';glowDot(sx(o.x),sy(o.y)-z*3-Math.sin(tt+o.x)*z*.6,z*2.6,'#ffe6a8',.5);ctx.restore()}};sc.objs.push(o)}
 // the living floor: two rings of light turning over the mandala
 fxAdd({layer:'g',T:1e9,x:C.x,y:C.y,draw(f){if(!SC||!SC.szfa)return;const z=TZ(),X=sx(C.x),Y=sy(C.y),t=performance.now()/1000,b=SC.foes.find(e=>e.T&&e.T.szf&&!e.dead),ph2=b&&b.hp<b.mhp*.5;ctx.save();ctx.globalCompositeOperation='lighter';
  ctx.lineWidth=z*.35;for(let k=0;k<3;k++){const R=z*AR*(.33+k*.22),a0=t*(k%2?-.25:.18);ctx.strokeStyle=ph2?`rgba(255,${130+k*30},90,.55)`:k%2?'rgba(140,230,255,.5)':'rgba(255,214,120,.55)';for(let s=0;s<6;s++){ctx.beginPath();ctx.arc(X,Y,R,a0+s*1.047,a0+s*1.047+.7);ctx.stroke()}}
  ctx.restore()}});
 return sc}
// motes, slow meteors and a vignette over the arena
{const _n=nightFx;nightFx=function(t){_n.apply(this,arguments);if(!SC||!SC.szfa)return;const z=TZ();ctx.save();try{ctx.setTransform(DPR,0,0,DPR,0,0);ctx.globalCompositeOperation='lighter';
 const st=SC.szfm||(SC.szfm=[...Array(70)].map(()=>({x:Math.random(),y:Math.random(),v:.01+Math.random()*.03,r:.5+Math.random()*1.5,p:Math.random()*9,c:Math.random()<.5?'#ffe6a8':'#9ff0ff'})));
 for(const m of st){m.y-=m.v*.016;if(m.y<0)m.y=1;glowDot(m.x*cw,m.y*ch,z*m.r*.6,m.c,.25+.2*Math.sin(t*2+m.p))}
 const q=(t*.13)%1,mx=cw*(1.1-q*1.4),my=ch*(-.1+q*.7);ctx.strokeStyle='rgba(255,240,210,.5)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(mx,my);ctx.lineTo(mx+cw*.12,my-ch*.06);ctx.stroke();glowDot(mx,my,z*.8,'#ffffff',.7);
 const b=SC.foes.find(e=>e.T&&e.T.szf&&!e.dead);if(b&&b.hp<b.mhp*.5){ctx.globalCompositeOperation='source-over';const g=ctx.createRadialGradient(cw/2,ch/2,Math.min(cw,ch)*.4,cw/2,ch/2,Math.max(cw,ch)*.75);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(120,20,10,.22)');ctx.fillStyle=g;ctx.fillRect(0,0,cw,ch)}
 }catch(e){}finally{ctx.restore();ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'}}}
function szfGo(test){closeModal&&closeModal();if(!test&&(SC.w!=='SKY'||SC.kind!=='world'||!szfReady()))return;const sp=S.W.SKY&&SC.w==='SKY'&&SC.kind==='world'?szfSpot(SC):(S.W.SKY&&S.W.SKY.szfp)||{x:SKI[5].x,y:SKI[5].y+40};
 loading('ห้วงต้นกำเนิด',`${SZF_N} · ${SZF_T}`,()=>{const sc=szfArena(sp),B=sc.bossAt;
  const e=mkFoe(szfL(),'SKY',B.x,B.y,{boss:1,T:{n:SZF_N,sp:'man',hum:1,pal:['#221c34','#ffd36a'],hp:6,at:2.2,df:2,szf:1},name:SZF_N});e.mhp*=8;e.hp=e.mhp;e.gg=22;e.mxtg=22;e.szfS=999;e.szfI=-1;e.aggro=false;e.szfSp=e.spd||0;e.spd=0;e.szfZz=1;sc.foes.push(e);
  setScene(sc,sc.start.x,sc.start.y-1);banner('ห้วงต้นกำเนิด','จุดกำเนิดของสรรพสิ่ง · นางประทับอยู่กลางมณฑล','#ffd36a',3,1)})}
// waking: she rises when the player sets foot on the mandala
{const _u=update;update=function(dt){_u(dt);try{if(!SC||!SC.szfa)return;const e=SC.foes.find(f=>f.T&&f.T.szf&&!f.dead);if(!e)return;if(e.szfZz){e.aggro=false;
 if(hyp(PL.x-SZFA.C.x,PL.y-SZFA.C.y)<SZFA.R-1){e.szfZz=0;e.aggro=true;e.spd=e.szfSp*.4;e.szfS=4;szgStage(4.5,1,true);szgName('ร่างสมบูรณ์ตื่นขึ้น',true);banner(SZF_N,`${SZF_T} · ผู้อยู่เหนือสรรพสิ่ง`,'#ffd36a',4,1);shake(24);dsFlash(1,.9,'255,236,190');
  for(let i=0;i<6;i++)shock(e.x,e.y,SZG_C[i],12+i*5,1.2,.1*i,8);sparks(e.x,e.y-12,'#ffe8a0',160,1,10);sparks(e.x,e.y-12,'#7ae8ff',120,1,9)}return}
 if(!e.ph2&&e.hp<e.mhp*.5){e.ph2=1;szgStage(3.6,1,true);szgName('แสงแห่งต้นกำเนิดลุกโชน',true);dsFlash(.8,.8,'255,170,120');shake(18);for(let i=0;i<5;i++)shock(e.x,e.y,['#ff9a6a','#ffd36a','#ff6a6a','#fff1c8','#ffb070'][i],14+i*5,1,.08*i,8)}
 if(e.szfC){const C=e.szfC;C.t+=dt;if(C.t>=C.dur){e.szfC=null;szfDo(e,C.k)}}}catch(x){console.error(x)}}}
{const _ai=foeAI;foeAI=function(e,dt){if(e.T&&e.T.szf&&e.szfC)return;const r=_ai.apply(this,arguments);try{if(e.T&&e.T.szf&&!e.dead&&e.aggro&&!e.szfZz){e.fsk=9;e.szfS-=dt;if(e.szfS<=0&&hyp(PL.x-e.x,PL.y-e.y)<60){const ph2=e.hp<e.mhp*.5;e.szfS=ph2?3.4+Math.random()*1:4.4+Math.random()*1.2;szfCast(e)}}}catch(err){console.error(err)}return r}}
function szfCast(e){e.szfI=(e.szfI+1)%5;const ult=e.hp<e.mhp*.7&&(e.szfU=(e.szfU|0)+1)%4===0,k=ult?5:e.szfI;e.szfC={k,t:0,dur:ult?1.6:1.05};
 szgName(SZF_SK[k],ult||k===4);szgWarn(e.x,e.y,9,e.szfC.dur,'rgba(255,236,170,.9)',.5);sparks(e.x-9,e.y-20,'#9ff0ff',30,1,4);if(ult)szgPaint(2,.5)}
function szfDo(e,k){if(!SC||e.dead)return;const big=k===5||k===4;szgStage(k===5?6.4:3.6,k===5?1:.8,big||e.hp<e.mhp*.5);
 [szfDevour,szfSuns,szfSpears,szfRings,szfBeam,szfBang][k](e);if(k!==5&&Math.random()<.3)setTimeout(()=>szfBlink(e),2600)}
function szfBlink(e){if(!SC||e.dead||e.szfC)return;const C=SZFA.C,a=Math.random()*6.283,r=6+Math.random()*16,p=nearWalk(SC,C.x+Math.cos(a)*r,C.y+Math.sin(a)*r);shock(e.x,e.y,'#fff1c8',6,.5,0,6);e.x=p.x;e.y=p.y;shock(e.x,e.y,'#ffd36a',8,.6,0,6);sparks(e.x,e.y-12,'#ffe8a0',50,1,6)}
// 0) a galaxy forms around the prey, drags them in and collapses
function szfDevour(e){const x=PL.x,y=PL.y,T=3.4;szgWarn(x,y,7,1.2,'rgba(200,160,255,.9)');szgGalaxies(3.2);
 szFx({layer:'g',T,x,y,draw(f){const z=TZ(),X=sx(f.x),Y=sy(f.y),t=f.t,g=Math.min(1,t/1.2),col=t>2.8?Math.max(0,1-(t-2.8)/.4):1,R=z*16*g*(t>2.8?col:1);szx.save();szx.globalCompositeOperation='lighter';
  const G=szfGalaxy();szx.translate(X,Y);szx.save();szx.scale(1,.5);szx.rotate(-t*2.2);szx.globalAlpha=.85*col;szx.drawImage(G,-R,-R,R*2,R*2);szx.restore();
  for(let arm=0;arm<5;arm++){szx.strokeStyle=SZG_C[arm%SZG_C.length];szx.globalAlpha=.6*col;szx.lineWidth=z*.8;szx.beginPath();for(let q=0;q<=40;q++){const s=q/40,a=arm/5*6.283+s*6-t*3,r=s*R;q?szx.lineTo(Math.cos(a)*r,Math.sin(a)*r*.5):szx.moveTo(Math.cos(a)*r,Math.sin(a)*r*.5)}szx.stroke()}
  gDot(0,0,z*3*g,'#fff6d8',.9*col);szx.restore();
  if(t>1.2&&t<2.8){const dx=f.x-PL.x,dy=f.y-PL.y,d=hyp(dx,dy);if(d>.6){const st=Math.min(d,.05*(t-1)),nx=PL.x+dx/d*st,ny=PL.y+dy/d*st;if(canAt(SC,nx,ny,.2)){PL.x=nx;PL.y=ny}}}
  if(t>=2.8&&!f.b){f.b=1;szgSplash(f.x,f.y,3.2);szgCrater(f.x,f.y,6);dsFlash(.6,.8,'220,180,255');shake(18);for(let i=0;i<4;i++)shock(f.x,f.y,SZG_C[i+2],7+i*3,.8,.07*i,7);if(hyp(PL.x-f.x,PL.y-f.y)<5)hurtMe(e,2.4)}}})}
// 1) a thousand suns fall
function szfSuns(e){const n=10+(e.hp<e.mhp*.5?4:0);szfSkySun(3.4);for(let i=0;i<n;i++){const x=PL.x+(i?(Math.random()-.5)*20:0),y=PL.y+(i?(Math.random()-.5)*14:0),d=.16*i,T=1.3,R0=3.4;
 szgWarn(x,y,R0,T+d,'rgba(255,170,90,.9)');
 szFx({layer:'a',T:T+d+.1,x,y,draw(f){if(f.t<d)return;const z=TZ(),p=Math.min(1,(f.t-d)/T),q=p*p,X=sx(f.x),Y=sy(f.y),hx=X+z*(16-16*q),hy=Y-z*(36-36*q),R=z*(1.8+1.6*q);szx.save();szx.globalCompositeOperation='lighter';
  const g=szx.createLinearGradient(hx+z*16,hy-z*36,hx,hy);g.addColorStop(0,'rgba(255,140,50,0)');g.addColorStop(1,'rgba(255,200,120,.45)');szx.strokeStyle=g;szx.lineWidth=R*.9;szx.lineCap='round';szx.beginPath();szx.moveTo(hx+z*8*(1-q*.4),hy-z*18*(1-q*.4));szx.lineTo(hx,hy);szx.stroke();
  gDot(hx,hy,R*2.6,'#ff6a2a',.45);gDot(hx,hy,R*1.4,'#ffb050',.8);gDot(hx,hy,R*.7,'#fff6d8',.95);
  for(let k=0;k<8;k++){const a=k/8*6.283+f.t*3;szx.strokeStyle='rgba(255,200,120,.6)';szx.lineWidth=z*.2;szx.beginPath();szx.moveTo(hx+Math.cos(a)*R,hy+Math.sin(a)*R);szx.lineTo(hx+Math.cos(a)*R*2.2,hy+Math.sin(a)*R*2.2);szx.stroke()}szx.restore()}});
 setTimeout(()=>{if(!SC||e.dead)return;szgSplash(x,y,2.2);szgCrater(x,y,R0);shock(x,y,'#ff9a4a',R0*1.6,.6,0,6);shake(8);if(hyp(PL.x-x,PL.y-y)<R0)hurtMe(e,1.6)},(T+d)*1000)}}
function szfSkySun(T){fxAdd({layer:'g',T,x:PL.x,y:PL.y,draw(f,p){const al=p<.15?p/.15:p>.85?(1-p)/.15:1;dsFull((W,H)=>{const R=H*.28,X=W*.3,Y=-R*.2+p*H*.12;ctx.globalCompositeOperation='lighter';glowDot(X,Y,R*2.4,'#ff7a2a',.35*al);glowDot(X,Y,R*1.2,'#ffc860',.6*al);glowDot(X,Y,R*.6,'#fff6d8',.9*al)})}})}
// 2) the halo above her rains spears of judgement
function szfSpears(e){const n=e.hp<e.mhp*.5?4:3;for(let v=0;v<n;v++)setTimeout(()=>{if(!SC||e.dead)return;for(let i=0;i<12;i++){const x=PL.x+(Math.random()-.5)*9,y=PL.y+(Math.random()-.5)*7,d=.05*i+.6;
 const ox=e.x+(Math.random()-.5)*30,oy=e.y-28;szgWarn(x,y,1.3,d,'rgba(255,250,220,.95)');
 szFx({layer:'a',T:d+.35,x,y,draw(f){const z=TZ(),X=sx(f.x),Y=sy(f.y),OX=sx(ox),OY=sy(oy);if(f.t<d){const q=f.t/d;szx.save();szx.globalCompositeOperation='lighter';szx.strokeStyle=`rgba(255,240,200,${.15+.25*q})`;szx.lineWidth=1;szx.beginPath();szx.moveTo(OX,OY);szx.lineTo(X,Y);szx.stroke();gDot(OX,OY,z*1.2,'#ffd36a',.7);szx.restore();return}
  const q=Math.min(1,(f.t-d)/.12),al=1-Math.max(0,(f.t-d-.12)/.23);const hx=OX+(X-OX)*q,hy=OY+(Y-OY)*q,a=Math.atan2(Y-OY,X-OX);szx.save();szx.globalCompositeOperation='lighter';szx.translate(hx,hy);szx.rotate(a);
  const g=szx.createLinearGradient(-z*9,0,0,0);g.addColorStop(0,'rgba(255,220,140,0)');g.addColorStop(1,`rgba(255,255,240,${al})`);szx.fillStyle=g;szx.beginPath();szx.moveTo(0,0);szx.lineTo(-z*9,-z*.35);szx.lineTo(-z*9,z*.35);szx.closePath();szx.fill();szx.restore();
  if(q>=1&&!f.b){f.b=1;shock(f.x,f.y,'#fff4d6',1.8,.35,0,4);sparks(f.x,f.y,'#ffe6a8',6,1,4);if(hyp(PL.x-f.x,PL.y-f.y)<1.3)hurtMe(e,.9)}}})}},v*900)}
// 3) rings of the universe with only two gaps each
function szfRings(e){const n=e.hp<e.mhp*.5?5:4;for(let w=0;w<n;w++){const d0=w*.75,gaps=[Math.random()*6.283,Math.random()*6.283],gw=.32;
 szFx({layer:'s',T:d0+4.4,x:e.x,y:e.y,hit:0,draw(f){const t=f.t-d0;if(t<0)return;const z=TZ(),X=sx(f.x),Y=sy(f.y),r=t*10,al=t>3.6?Math.max(0,(4.4-t)/.8):1;szx.save();szx.globalCompositeOperation='lighter';
  const ing=a=>gaps.some(g=>Math.abs(((a-g+Math.PI*3)%(Math.PI*2))-Math.PI)<gw);
  for(const[lw,c]of[[z*2.6,`rgba(120,200,255,${.25*al})`],[z*1.3,`rgba(255,214,120,${.55*al})`],[z*.45,`rgba(255,255,240,${al})`]]){szx.strokeStyle=c;szx.lineWidth=lw;szx.beginPath();let on=false;for(let a=0;a<=6.3;a+=.03){const g=ing(a),px=X+Math.cos(a)*z*r,py=Y+Math.sin(a)*z*r;if(g){on=false;continue}on?szx.lineTo(px,py):szx.moveTo(px,py);on=true}szx.stroke()}
  for(const g of gaps)for(const s of[-1,1]){const a=g+s*gw;gDot(X+Math.cos(a)*z*r,Y+Math.sin(a)*z*r,z*1.2,'#9ff0ff',.8*al)}szx.restore();
  if(!f.hit&&t<3.6){const d=hyp(PL.x-f.x,PL.y-f.y),a=Math.atan2(PL.y-f.y,PL.x-f.x);if(Math.abs(d-r)<.9&&!ing(a)){f.hit=1;hurtMe(e,1.5);shock(PL.x,PL.y,'#ffd36a',2,.4,0,4)}}}})}shake(6)}
// 4) the creation beam sweeps across the arena
function szfBeam(e){const ox=e.x,oy=e.y-16,a0=Math.atan2(PL.y-oy,PL.x-ox),dir=Math.random()<.5?-1:1,sw=2.6,T=3.2,L=60,warm=.9;
 szFx({layer:'s',T,x:ox,y:oy,hitT:0,draw(f){const t=f.t,z=TZ(),OX=sx(ox),OY=sy(oy);const a=a0-dir*sw/2+dir*sw*Math.max(0,Math.min(1,(t-warm)/(T-warm-.3)));const ex=ox+Math.cos(a)*L,ey=oy+Math.sin(a)*L,EX=sx(ex),EY=sy(ey);szx.save();szx.globalCompositeOperation='lighter';szx.lineCap='round';
  if(t<warm){szx.strokeStyle=`rgba(255,240,200,${.3+.5*t/warm})`;szx.lineWidth=2;szx.setLineDash([z,z*.6]);szx.beginPath();szx.moveTo(OX,OY);szx.lineTo(EX,EY);szx.stroke();szx.setLineDash([]);gDot(OX,OY,z*4*t/warm,'#fff1c8',.8);szx.restore();return}
  const al=t>T-.3?(T-t)/.3:1;for(const[lw,c]of[[z*7,`rgba(120,180,255,${.22*al})`],[z*4,`rgba(255,200,110,${.4*al})`],[z*2,`rgba(255,240,200,${.8*al})`],[z*.8,`rgba(255,255,255,${al})`]]){szx.strokeStyle=c;szx.lineWidth=lw;szx.beginPath();szx.moveTo(OX,OY);szx.lineTo(EX,EY);szx.stroke()}
  for(let i=0;i<14;i++){const q=(t*2+i/14)%1;gDot(OX+(EX-OX)*q+Math.sin(i*5+t*9)*z,OY+(EY-OY)*q+Math.cos(i*4+t*8)*z,z*1.1,i%2?'#9ff0ff':'#ffe6a8',.8*al)}gDot(OX,OY,z*6,'#fff1c8',.9*al);szx.restore();
  if(t>warm&&t<T-.3){if(Math.random()<.5)sparks(ex,ey,'#ffe6a8',3,1,5);if(t-f.hitT>.4&&segD(PL.x,PL.y-.5,ox,oy,ex,ey)<1.7){f.hitT=t;hurtMe(e,1.2);shock(PL.x,PL.y,'#ffd36a',2,.4,0,4)}}}});shake(10)}
// 5) ultimate: the universe collapses into her and is born again — stand inside a guardian star or be unmade
function szfBang(e){const C=SZFA.C,st=[];const a0=Math.random()*6.283;for(let i=0;i<4;i++){const a=a0+i*1.571,p=nearWalk(SC,C.x+Math.cos(a)*20,C.y+Math.sin(a)*20);st.push(p)}const T=6.2,boom=4.4;
 szgGalaxies(5.5);dsFlash(.4,.5,'40,30,80');
 fxAdd({layer:'g',T,x:e.x,y:e.y,draw(f){const t=f.t;dsFull((W,H)=>{const a=t<boom?Math.min(.6,t/boom*.7):Math.max(0,.6-(t-boom)*.5);ctx.fillStyle=`rgba(2,2,10,${a})`;ctx.fillRect(0,0,W,H)})}});
 szFx({layer:'s',T,x:e.x,y:e.y,draw(f){const z=TZ(),X=sx(f.x),Y=sy(f.y)-z*14,t=f.t;szx.save();szx.globalCompositeOperation='lighter';
  if(t<boom){const q=t/boom;for(let i=0;i<60;i++){const a=i*2.39,r=z*(50*(1-((t*.6+i/60)%1)));gDot(X+Math.cos(a)*r,Y+Math.sin(a)*r*.6,z*.7,SZG_C[i%SZG_C.length],.8)}gDot(X,Y,z*(2+q*6),'#ffffff',.9);gDot(X,Y,z*(6+q*14),'#ffd36a',.4)}
  else{const q=(t-boom)/(T-boom);for(let k=0;k<6;k++){szx.strokeStyle=SZG_C[k%SZG_C.length];szx.globalAlpha=Math.max(0,1-q)*.8;szx.lineWidth=z*(3-k*.35);szx.beginPath();szx.arc(X,Y+z*14,z*(q*70+k*3),0,6.283);szx.stroke()}}
  szx.restore()}});
 fxAdd({layer:'a',T,x:C.x,y:C.y,draw(f){const z=TZ(),t=f.t,al=t>T-.6?(T-t)/.6:Math.min(1,t/.5);ctx.save();ctx.globalCompositeOperation='lighter';for(const p of st){const X=sx(p.x),Y=sy(p.y);glowDot(X,Y-z*2,z*4,'#9ff0ff',.6*al);glowDot(X,Y-z*2,z*1.6,'#ffffff',.9*al);ctx.strokeStyle=`rgba(160,230,255,${al})`;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(X,Y,z*2.6,z*1.1,0,0,6.283);ctx.stroke();
  for(let k=0;k<5;k++){const a=-Math.PI/2+k*1.2566,b=a+.628;ctx.fillStyle=`rgba(200,240,255,${.5*al})`;ctx.beginPath();ctx.moveTo(X,Y-z*2);ctx.lineTo(X+Math.cos(a)*z*2.4,Y-z*2+Math.sin(a)*z*2.4);ctx.lineTo(X+Math.cos(b)*z*1,Y-z*2+Math.sin(b)*z*1);ctx.fill()}}ctx.restore();
  if(t<boom-.3){const dx=e.x-PL.x,dy=e.y-PL.y,d=hyp(dx,dy);if(d>3&&!st.some(p=>hyp(PL.x-p.x,PL.y-p.y)<2.6)){const s=Math.min(.05,.01*(1+t)),nx=PL.x+dx/d*s,ny=PL.y+dy/d*s;if(canAt(SC,nx,ny,.2)){PL.x=nx;PL.y=ny}}}
  if(t>=boom&&!f.b){f.b=1;const safe=st.some(p=>hyp(PL.x-p.x,PL.y-p.y)<2.6);dsFlash(1.4,1,'255,250,235');shake(30);for(let i=0;i<7;i++)shock(e.x,e.y,SZG_C[i%SZG_C.length],18+i*6,1.4,.08*i,10);szgSplash(e.x,e.y,6);
   if(!safe)hurtMe(e,4.2);else floatTxt(PL.x,PL.y-1.6,'ดวงดาวคุ้มกัน!','#bff6ff')}}});
 shake(12)}
// ── defeat
{const _kf=killFoe;killFoe=function(e){const b=e&&e.T&&e.T.szf&&!e.dead;const r=_kf.apply(this,arguments);try{if(b){const first=!S.szFinal;S.szFinal=(S.szFinal|0)+1;S.szfT=S.day+5;dsFlash(1.6,1,'255,246,220');szgStage(5,1,true);szgName('ต้นกำเนิดสงบลง',true);
 banner(`ปราบ${SZF_N} (${SZF_T})`,first?'ท่านคือผู้อยู่เหนือสรรพสิ่งเพียงหนึ่งเดียว':'ร่างสมบูรณ์สลายกลับสู่ต้นกำเนิดอีกครั้ง','#ffd36a',5,1);log(`ปราบ${SZF_N} (${SZF_T}) ครั้งที่ ${S.szFinal}`,'gold');save()}}catch(x){console.error(x)}return r}}
{const _bd=bossDown;bossDown=function(e){if(e&&e.T&&e.T.szf){for(let i=0;i<5;i++){const c=nearWalk(SC,e.x+(i-2)*2.6,e.y+2);SC.items.push({k:'chest',x:c.x,y:c.y})}const p=nearWalk(SC,e.x,e.y+7);SC.objs.push({k:'exit',x:p.x,y:p.y,r:1.3,portal:1});return}return _bd.apply(this,arguments)}}
{const _ax=actX;actX=function(k,v){if(k==='szfgo'){szfGo();return true}if(k==='mxd'&&v==='szf'&&!window.MX_MAIN){const p=S.p;p.r=MAXR;p.s=9;S.mxGod=1;S.szfT=0;PS=pst();p.hp=PS.mhp;szfGo(1);return true}return _ax.apply(this,arguments)}}
{const _mp=mxPanel;mxPanel=function(){_mp.apply(this,arguments);try{const el=document.getElementById('mxdemo');if(el&&!el.querySelector('[data-a="mxd:szf"]')&&!window.MX_MAIN){const b=document.createElement('button');b.className='sbtn';b.dataset.a='mxd:szf';b.textContent='源 บอสสุดท้าย (ทดสอบ)';el.appendChild(b)}}catch(e){}}}
setTimeout(()=>{if(window.__G)Object.assign(window.__G,{szfGo,szfDo:(e,k)=>szfDo(e,k),szfArena})},0);
