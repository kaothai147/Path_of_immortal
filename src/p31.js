
// ═════════════ v124: แดนวิญญาณเทพ — hidden realm in แดนเทพ behind a shrine gate, eight-armed guardian, two crafting scriptures
const GSRN='แดนวิญญาณเทพ',GSRB_N='อสูรแปดกรวิญญาณเทพ',GSA_N='คัมภีร์โอสถวิญญาณเทพ',GSF_N='คัมภีร์หลอมศัสตราวิญญาณเทพ';
const GS_MAX=11,GS_NEEDR={1:0,2:12,3:12,4:13,5:13,6:14,7:14,8:15,9:15,10:16,11:22};
const GSGN=['','ธรรมดา','หายาก','ล้ำค่า','ตำนาน','เซียน','เทพ','โกลาหล','บรรพกาล','ดาราจักร','สรรสร้าง','เหนือดาราจักร'],GSGC=['','#c9d1cb','#6cb9ff','#c39bff','#ffc04d','#ff7a6b','#ff5fd0','#7df9ff','#fff7a8','#b48cff','#ffffff','#ffd36a'];
const gsNeed=g=>Math.round(60*Math.pow(2.1,g-1));
function gsS(){return S.gsr||(S.gsr={boss:0,a:null,f:null,seen:0})}
DECO.sptree=[["..LLLL..",".LlLLLL.","LllLLLLL","LlLLLLDL","LLLLLLDL",".LLLLDD.","..DDDD..","...tt...","...tt..."],{L:'#2f8f9a',l:'#8fe8de',D:'#1d5a70',t:'#3a4a52'},'#0c2a38'];
DECO.spbloss=[["..LLLL..",".LlLLwL.","LllLLLLL","LwLLLLDL","LLLLwLDL",".LLLLDD.","..DDDD..","...tt...","...tt..."],{L:'#5fc0d0',l:'#c8fff6',D:'#2f7a8a',w:'#ffffff',t:'#3a4a52'},'#0c2a38'];

// ── where the gate stands in แดนเทพ: on open land well away from the first city
function gsrPlace(){const D=S.W.g;if(!D)return null;if(D.gsr)return D.gsr;const t=getTerr('g'),c0=D.cities[0]||D.plat;let p=null;
 const ok=(x,y)=>{for(let dy=-3;dy<=3;dy++)for(let dx=-3;dx<=3;dx++)if(!wWalkT(t,x+dx,y+dy))return false;return D.cities.concat(D.sects).every(o=>hyp(o.x-x,o.y-y)>18)};
 for(let rad=140;rad<1400&&!p;rad+=10)for(let k=0;k<32&&!p;k++){const a=k/32*6.283+rad*.61,x=Math.round(c0.x+Math.cos(a)*rad),y=Math.round(c0.y+Math.sin(a)*rad);if(x<20||y<20||x>WW-20||y>WH-20)continue;if(ok(x,y))p={x:x+.5,y:y+.5}}
 if(!p)p={x:D.plat.x+9,y:D.plat.y+4};D.gsr={id:uid(),w:'g',x:p.x,y:p.y,L:Lof(15,9),kind:'gsr',name:GSRN,cs:(Math.random()*1e9)|0};return D.gsr}
// the shrine gate on the world map (and at the realm's entrance)
function drawTorii(X,Y,z,t,big){const s=big||1,pw=z*.34*s,gw=z*4.6*s,gh=z*5*s;ctx.save();
 ctx.globalCompositeOperation='lighter';glowDot(X,Y-gh*.42,gw*.55,'#c8f4ff',.45+.12*Math.sin(t*2));for(let i=0;i<10;i++){const a=i/10*6.283+t*.6,r=gw*(.12+.22*((i*.37+t*.25)%1));glowDot(X+Math.cos(a)*r*.6,Y-gh*.42+Math.sin(a)*r,z*.25,'#9af0ff',.5)}ctx.globalCompositeOperation='source-over';
 for(const sd of[-1,1]){const x=X+sd*gw*.36,g=ctx.createLinearGradient(x-pw,0,x+pw,0);g.addColorStop(0,'#a93516');g.addColorStop(.45,'#ff7a3d');g.addColorStop(1,'#a93516');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(x-pw*.45,Y-gh*.84);ctx.lineTo(x+pw*.45,Y-gh*.84);ctx.lineTo(x+pw*.6+sd*z*.08,Y);ctx.lineTo(x-pw*.6+sd*z*.08,Y);ctx.fill();ctx.fillStyle='#2a2a2a';ctx.fillRect(x-pw*.7,Y-z*.18,pw*1.4,z*.18)}
 ctx.fillStyle='#e2562a';ctx.fillRect(X-gw*.47,Y-gh*.7,gw*.94,gh*.05);
 ctx.fillStyle='#f06a35';ctx.beginPath();ctx.moveTo(X-gw*.6,Y-gh*.95);ctx.quadraticCurveTo(X,Y-gh*.86,X+gw*.6,Y-gh*.95);ctx.lineTo(X+gw*.56,Y-gh*.86);ctx.quadraticCurveTo(X,Y-gh*.79,X-gw*.56,Y-gh*.86);ctx.fill();
 ctx.fillStyle='#3a1a12';ctx.beginPath();ctx.moveTo(X-gw*.62,Y-gh*.98);ctx.quadraticCurveTo(X,Y-gh*.9,X+gw*.62,Y-gh*.98);ctx.lineTo(X+gw*.6,Y-gh*.945);ctx.quadraticCurveTo(X,Y-gh*.865,X-gw*.6,Y-gh*.945);ctx.fill();
 const plw=gw*.13,plh=gh*.17;ctx.fillStyle='#3a2a20';ctx.fillRect(X-plw/2-2,Y-gh*.86,plw+4,plh+4);ctx.fillStyle='#ffd36a';ctx.font=`700 ${Math.max(6,plw*.6)|0}px "Noto Serif TC",serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('神',X,Y-gh*.86+2+plh*.3);ctx.fillText('靈',X,Y-gh*.86+2+plh*.74);
 for(const sd of[-1,1])stoneLan(X+sd*gw*.72,Y+z*.2,z*.9*s,t);ctx.restore()}
function stoneLan(x,y,s,t){const R2=(a,b,w,h,col)=>{ctx.fillStyle=col;ctx.fillRect(x+a*s-w*s/2,y+b*s,w*s,h*s)};R2(0,-.18,1,.18,'#6f7b72');R2(0,-.7,.36,.52,'#86928a');R2(0,-.82,.8,.14,'#7d8a80');
 ctx.save();ctx.globalCompositeOperation='lighter';glowDot(x,y-1.05*s,s*1.2,'#ffd27a',.35+.1*Math.sin(t*3+x));ctx.restore();R2(0,-1.25,.62,.43,'#93a097');ctx.fillStyle='#ffe29a';ctx.fillRect(x-.18*s,y-1.18*s,.36*s,.28*s);
 ctx.fillStyle='#6b776e';ctx.beginPath();ctx.moveTo(x-.62*s,y-1.25*s);ctx.quadraticCurveTo(x,y-1.62*s,x+.62*s,y-1.25*s);ctx.closePath();ctx.fill()}
function drawGSRw(o,t){const z=TZ();ctx.save();ctx.fillStyle='rgba(0,20,30,.3)';ctx.beginPath();ctx.ellipse(sx(o.x),sy(o.y)+z*.2,z*3.4,z*.8,0,0,6.28);ctx.fill();ctx.restore();drawTorii(sx(o.x),sy(o.y),z,t);label(`神 ${GSRN}`,o.x,o.y-5.6,'#9af0ff',12,1)}
function openGSR(o){const d=o.ref||gsrPlace(),s=gsS(),[r,ss]=rsOf(d.L);
 modal(headH('神',GSRN,'ประตูศาลเจ้าโบราณกลางป่าแดนเทพ','#1d5a70')+`<p>ลอดประตูแดงเข้าไปคือป่าวิญญาณสีครามที่ไม่เคยมีแสงอาทิตย์ส่องถึง อสูรวิญญาณข้างในอยู่ขอบเขต<b style="color:${rCol(14)}">${REALM[14].n}</b>ถึง<b style="color:${rCol(15)}">${REALM[15].n}</b> · ผู้เฝ้าแดน <b style="color:${rCol(r)}">${GSRB_N} · ${rName(r,ss)}</b> · ${dangerH(r,ss)}</p>
 <p class="note">${s.boss?`${GSRB_N}ถูกปราบแล้ว · คัมภีร์สองเล่มเป็นของท่าน`:`ว่ากันว่า${GSRB_N}ถือ<b>${GSA_N}</b>และ<b>${GSF_N}</b>ไว้`}</p><button class="go" data-a="gsr:go">ลอดประตูเข้าไป</button>`)}
{const _r=refreshWorldObjsOf;refreshWorldObjsOf=function(sc){const r=_r(sc);try{if(sc.w==='g'&&S.W.g){const d=gsrPlace();if(d)sc.objs.push({k:'gsr',ref:d,x:d.x,y:d.y,r:3,mc:'#e2562a',lab:`เข้า${GSRN}`,use:openGSR,draw:drawGSRw})}}catch(x){console.error(x)}return r}}

// ── the realm (v2): a spirit forest with the guardian sealed inside a barrier at the centre; four seals in the corners, each held by a lesser guardian
const GRW=150,GRH=150,GSSTART={x:75.5,y:143.5},GSBOSS={x:75.5,y:70.5},GSBR_R=15;
const GSEAL=[{x:27.5,y:27.5,n:'ผนึกบูรพา',c:'#7fe8ff'},{x:123.5,y:27.5,n:'ผนึกอุดร',c:'#ffd36a'},{x:23.5,y:110.5,n:'ผนึกปัจฉิม',c:'#ff8fc8'},{x:127.5,y:110.5,n:'ผนึกทักษิณ',c:'#8affb0'}];
const GSMB=[{n:'จิ้งจอกเก้าหางเฝ้าผนึก',sp:'wolf',pal:['#f4fbff','#7fd0ff'],hp:1.3,at:1.2,df:1},{n:'กิเลนทองเฝ้าผนึก',sp:'ape',pal:['#ffe29a','#a87a20'],hp:1.6,at:1.05,df:1.3},{n:'หงส์โลหิตเฝ้าผนึก',sp:'bird',pal:['#ffd6ea','#d0306a'],hp:1.1,at:1.35,df:.9,rng:1},{n:'พญางูหยกเฝ้าผนึก',sp:'snake',pal:['#a8ffd0','#1f7a50'],hp:1.4,at:1.15,df:1.1}];
const gsRoadX=y=>75+Math.sin(y/9)*6+Math.sin(y/23)*3;
const gsSl=()=>{const s=gsS();if(!s.sl)s.sl=[0,0,0,0];return s.sl};
const gsSealed=()=>!gsS().boss&&gsSl().some(v=>!v);
function gsrScene(d){const W=GRW,H=GRH,sc=mkScene('dun',W,H);sc.ref=d;sc.w='g';sc.gsr=1;const old=seed;seed=d.cs;const t=sc.t,I=(x,y)=>y*W+x,inb=(x,y)=>x>1&&y>1&&x<W-2&&y<H-2;
 sc.pal={0:[150,168,178],1:[36,112,124],2:[186,200,206],5:[44,128,196],6:[14,52,72],11:[206,214,222],9:[52,140,140]};
 t.fill(6);const blob=(cx,cy,r,v,noise)=>{for(let y=Math.floor(cy-r-2);y<=cy+r+2;y++)for(let x=Math.floor(cx-r-2);x<=cx+r+2;x++){if(!inb(x,y))continue;const dd=hyp(x-cx,y-cy)+(rand()-.5)*(noise||0);if(dd<r&&(v!==1||t[I(x,y)]===6||t[I(x,y)]===5))t[I(x,y)]=v}};
 const stone=(x,y)=>{for(let dx=-1;dx<=1;dx++){const X=Math.round(x+dx),Y=Math.round(y);if(inb(X,Y)&&t[I(X,Y)]!==11)t[I(X,Y)]=2}};
 const C=GSBOSS,path=(x0,y0,x1,y1,w,st)=>{const L=hyp(x1-x0,y1-y0),n=Math.ceil(L*2),ph=rand()*6;for(let k=0;k<=n;k++){const q=k/n,wob=Math.sin(q*Math.PI)*Math.sin(q*9+ph)*4,nx=-(y1-y0)/L,ny=(x1-x0)/L,x=x0+(x1-x0)*q+nx*wob,y=y0+(y1-y0)*q+ny*wob;blob(x,y,w,1,1.8);if(st)stone(x,y)}};
 // main road up from the gate, the ring road round the barrier, a road to each seal
 for(let y=GSSTART.y+2;y>=C.y+GSBR_R;y-=.5)blob(gsRoadX(y),y,5,1,2.2);
 for(let a=0;a<6.283;a+=.03)blob(C.x+Math.cos(a)*27,C.y+Math.sin(a)*27,3.6,1,1.6);
 sc.sides=[];for(const[i,s]of GSEAL.entries()){const a=Math.atan2(s.y-C.y,s.x-C.x),x0=C.x+Math.cos(a)*27,y0=C.y+Math.sin(a)*27;path(x0,y0,s.x,s.y,3.2,1);blob(s.x,s.y,11,1,2.5);
  // two side glades with pools hang off each seal road
  for(const q of[.35,.68]){const mx=x0+(s.x-x0)*q,my=y0+(s.y-y0)*q,sd=(i+q*3)%2<1?1:-1,nx=-(s.y-y0),ny=s.x-x0,L=hyp(nx,ny),px=mx+nx/L*sd*(10+rand()*5),py=my+ny/L*sd*(10+rand()*5);if(!inb(px|0,py|0))continue;path(mx,my,px,py,2.2,0);const r=5+rand()*3;blob(px,py,r,1,2.5);if(rand()<.7)blob(px+(rand()-.5)*r*.6,py+(rand()-.5)*r*.6,1.6+rand()*1.6,5,.8);sc.sides.push({x:px,y:py,r})}}
 for(let y=GSSTART.y+2;y>=C.y+GSBR_R-2;y-=.5)stone(gsRoadX(y),y);
 for(let a=0;a<6.283;a+=.02)stone(C.x+Math.cos(a)*27,C.y+Math.sin(a)*27);
 // the guardian's plaza inside the barrier
 blob(C.x,C.y,GSBR_R+3,1,1.2);for(let y=C.y-13;y<=C.y+13;y++)for(let x=C.x-13;x<=C.x+13;x++){const X=Math.floor(x),Y=Math.floor(y),dd=hyp(X+.5-C.x,Y+.5-C.y);if(inb(X,Y)&&dd<12.5)t[I(X,Y)]=dd>11.6?0:11}
 for(const s of GSEAL)for(let y=-5;y<=5;y++)for(let x=-5;x<=5;x++){const X=Math.floor(s.x+x),Y=Math.floor(s.y+y),dd=hyp(x,y);if(inb(X,Y)&&dd<4.6)t[I(X,Y)]=dd>3.8?0:11}
 blob(GSSTART.x,GSSTART.y,6,1,1);
 for(let i=0;i<W*H;i++){const x=i%W,y=(i/W)|0;if(t[i]===1&&rand()<.03&&Math.abs(x-gsRoadX(y))>4&&hyp(x-C.x,y-C.y)>GSBR_R+4&&Math.abs(hyp(x-C.x,y-C.y)-27)>4&&GSEAL.every(s=>hyp(x-s.x,y-s.y)>7)&&hyp(x-GSSTART.x,y-GSSTART.y)>5)t[i]=6}
 for(let i=0;i<W*H;i++)sc.walk[i]=IWALK[t[i]];
 // the barrier ring: these tiles stay closed until all four seals are broken
 sc.bar=[];for(let y=C.y-GSBR_R-2;y<=C.y+GSBR_R+2;y++)for(let x=C.x-GSBR_R-2;x<=C.x+GSBR_R+2;x++){const X=Math.floor(x),Y=Math.floor(y),dd=hyp(X+.5-C.x,Y+.5-C.y);if(inb(X,Y)&&dd>=GSBR_R-1&&dd<=GSBR_R+.6&&sc.walk[I(X,Y)])sc.bar.push(I(X,Y))}
 if(gsSealed())for(const i of sc.bar)sc.walk[i]=0;
 for(let y=2;y<H-2;y++)for(let x=2;x<W-2;x++){const i=I(x,y);if(t[i]!==6)continue;const edge=sc.walk[i-1]||sc.walk[i+1]||sc.walk[i-W]||sc.walk[i+W];if(edge?rand()<.55:rand()<.06)sc.deco.push([rand()<.2?'spbloss':'sptree',x,y])}
 sc.lan=[];for(let y=GSSTART.y-4;y>C.y+GSBR_R+12;y-=7)for(const sd of[-1,1]){const x=Math.round(gsRoadX(y)+sd*3.2);if(sc.walk[I(x,Math.round(y))])sc.lan.push({x:x+.5,y:Math.round(y)+.5})}
 for(let a=0;a<12;a++){const x=C.x+Math.cos(a/12*6.283+.26)*30.5,y=C.y+Math.sin(a/12*6.283+.26)*30.5;if(sc.walk[I(x|0,y|0)])sc.lan.push({x,y})}
 for(let k=0;k<700;k++){const x=2+Math.floor(rand()*(W-4)),y=2+Math.floor(rand()*(H-4));if(t[I(x,y)]===1)sc.deco.push([rand()<.6?'flower':'bush',x,y])}
 seed=old;sc.name=GSRN;bakeInterior(sc);gsrPaint(sc);
 sc.start=GSSTART;sc.objs.push({k:'exit',x:GSSTART.x,y:GSSTART.y+3.4,r:1.3,portal:1});
 sc.objs.push({k:'gsrgate',x:GSSTART.x,y:GSSTART.y+1.2,r:0,draw:(o,tt)=>drawTorii(sx(o.x),sy(o.y),TZ(),tt,.9)});
 for(const l of sc.lan)sc.objs.push({k:'gslan',x:l.x,y:l.y,r:0,draw:(o,tt)=>stoneLan(sx(o.x),sy(o.y),TZ()*.85,tt)});
 GSEAL.forEach((s,i)=>sc.objs.push({k:'gseal',i,x:s.x,y:s.y,r:2.6,mc:s.c,get lab(){return gsSl()[i]?`${s.n} · ถูกทำลายแล้ว`:`ทำลาย${s.n}`},use:gsBreak,draw:drawSeal}));
 sc.gw=[];sc.crk=GSEAL.map((s,i)=>{const a0=Math.atan2(s.y-C.y,s.x-C.x),L=[];let a=a0,r=1;for(let k=0;k<7;k++){const a2=a+(R()-.5)*.35,r2=r-.1-R()*.06;L.push([a,r,a2,r2]);if(R()<.5)L.push([a2,r2,a2+(R()-.5)*.9,r2-.12]);a=a2;r=r2}return L});return sc}
// mandalas on the plaza and under each seal, painted into the baked map
function gsrPaint(sc){const c=sc.cv.getContext('2d'),S8=TS;c.save();const ring=(X,Y,R,k)=>{for(const[r,col,w]of[[R*.92,'#5a7a8a',3],[R*.78,'#c8a060',2],[R*.63,'#5a7a8a',2],[R*.36,'#c8a060',2]]){c.strokeStyle=col;c.lineWidth=w*k;c.beginPath();c.arc(X,Y,r*S8,0,6.283);c.stroke()}
  c.fillStyle='rgba(60,90,100,.55)';for(let i=0;i<16;i++){const a=i/16*6.283;c.beginPath();c.ellipse(X+Math.cos(a)*R*.7*S8,Y+Math.sin(a)*R*.7*S8,S8*R*.08,S8*R*.04,a,0,6.283);c.fill()}};
 ring(GSBOSS.x*S8,GSBOSS.y*S8,11,1);c.fillStyle='rgba(200,160,96,.8)';c.font=`bold ${S8*2.4}px "Noto Serif TC",serif`;c.textAlign='center';c.textBaseline='middle';c.fillText('神',GSBOSS.x*S8,GSBOSS.y*S8);
 for(const s of GSEAL)ring(s.x*S8,s.y*S8,3.8,.6);c.restore()}

// ── the four seals: a rune pillar with a floating talisman; its guardian must fall before it can be broken
function drawSeal(o,t){const z=TZ(),X=sx(o.x),Y=sy(o.y),s=GSEAL[o.i],br=gsSl()[o.i],c=ctx;c.save();
 if(br){c.fillStyle='#3a4448';for(let k=0;k<7;k++){const a=k*.9,r=z*(.5+k%3*.4);c.beginPath();c.moveTo(X+Math.cos(a)*r,Y+Math.sin(a)*r*.5);c.lineTo(X+Math.cos(a)*r+z*.5,Y+Math.sin(a)*r*.5-z*.2);c.lineTo(X+Math.cos(a)*r+z*.2,Y+Math.sin(a)*r*.5+z*.25);c.fill()}
  c.fillStyle='#4c585c';c.fillRect(X-z*.55,Y-z*.9,z*1.1,z*.9);c.fillStyle='#2a3236';c.beginPath();c.moveTo(X-z*.55,Y-z*.9);c.lineTo(X-z*.1,Y-z*1.5);c.lineTo(X+z*.2,Y-z*1.05);c.lineTo(X+z*.55,Y-z*1.3);c.lineTo(X+z*.55,Y-z*.9);c.fill();c.restore();return}
 const g=gsGuard(o.i),free=!g,P=.5+.5*Math.sin(t*2.2+o.i);
 // rune circle on the ground
 c.save();c.translate(X,Y);c.scale(1,.5);c.rotate(t*.4*(o.i%2?1:-1));c.globalCompositeOperation='lighter';c.strokeStyle=s.c;c.globalAlpha=.55+.25*P;c.lineWidth=z*.08;c.beginPath();c.arc(0,0,z*3.3,0,6.283);c.stroke();c.lineWidth=z*.05;c.beginPath();c.arc(0,0,z*2.7,0,6.283);c.stroke();
 c.font=`700 ${z*.7|0}px "Noto Serif TC",serif`;c.fillStyle=s.c;c.textAlign='center';c.textBaseline='middle';const RN='封印鎮魂禁天';for(let k=0;k<12;k++){c.save();c.rotate(k/12*6.283);c.translate(0,-z*3);c.fillText(RN[k%6],0,0);c.restore()}
 c.beginPath();for(let k=0;k<6;k++){const a=k/6*6.283;c.lineTo(Math.cos(a)*z*2.5,Math.sin(a)*z*2.5)}c.closePath();c.stroke();c.restore();
 // the pillar
 const h=z*4.2,w=z*.75;c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(X,Y,z*1.1,z*.35,0,0,6.283);c.fill();
 const pg=c.createLinearGradient(X-w,0,X+w,0);pg.addColorStop(0,'#1d262a');pg.addColorStop(.5,'#4a5a60');pg.addColorStop(1,'#151c20');c.fillStyle=pg;c.beginPath();c.moveTo(X-w,Y);c.lineTo(X-w*.8,Y-h);c.lineTo(X,Y-h-z*.6);c.lineTo(X+w*.8,Y-h);c.lineTo(X+w,Y);c.fill();
 c.fillStyle='#2a3438';c.fillRect(X-w*1.3,Y-z*.35,w*2.6,z*.35);
 c.globalCompositeOperation='lighter';c.fillStyle=s.c;c.font=`700 ${z*.55|0}px "Noto Serif TC",serif`;c.textAlign='center';c.textBaseline='middle';for(let k=0;k<4;k++){c.globalAlpha=.5+.5*Math.sin(t*3-k*.8+o.i);c.fillText('封鎮禁印'[k],X,Y-h*.2-k*z*.85)}c.globalAlpha=1;
 glowDot(X,Y-h-z*.3,z*(1.6+.4*P),s.c,.7);
 // talismans circling the tip
 c.globalCompositeOperation='source-over';for(let k=0;k<3;k++){const a=t*1.4+k*2.094,tx=X+Math.cos(a)*z*1.4,ty=Y-h-z*.6+Math.sin(a)*z*.45-z*.4;c.save();c.translate(tx,ty);c.rotate(Math.sin(t*2+k)*.25);c.fillStyle='#f6e7b0';c.fillRect(-z*.22,-z*.45,z*.44,z*.9);c.fillStyle='#c4261c';c.font=`700 ${z*.32|0}px "Noto Serif TC",serif`;c.fillText('勅',0,-z*.18);c.fillText('令',0,z*.18);c.restore()}
 c.restore();if(free)label('ผู้เฝ้าล่มแล้ว · กดทำลายผนึก',o.x,o.y-5.4,'#fff',11,1);else label(`${s.n} · ผู้เฝ้ายังอยู่`,o.x,o.y-5.4,s.c,11,1)}
const gsGuard=i=>SC&&SC.foes.find(e=>e.gsM===i+1&&!e.dead&&e.hp>0);
function gsBreak(o){const s=GSEAL[o.i],sl=gsSl();if(sl[o.i]){toast(`${s.n}ถูกทำลายไปแล้ว`,'');return}if(gsGuard(o.i)){toast(`ต้องปราบ${GSMB[o.i].n}ก่อนจึงจะทำลาย${s.n}ได้`,'war');return}
 sl[o.i]=1;pillar(o.x,o.y,s.c,1.6,1.2);shock(o.x,o.y,s.c,7,.8,0,10);sparks(o.x,o.y-3,s.c,50,1,6);shake(10);dirty=1;
 const n=sl.filter(Boolean).length;if(n<4){banner(`ทำลาย${s.n}`,`ผนึกเหลืออีก ${4-n} แห่ง · ม่านกลางแดนเริ่มร้าว`,s.c,3);log(`ทำลาย${s.n} · เหลืออีก ${4-n} แห่ง`,'gold')}else{SC.gshat={t:0};banner('ผนึกทั้งสี่แตกสลาย',`ม่านกลางแดนกำลังพังทลาย · ${GSRB_N}ตื่นขึ้นแล้ว`,'#ff8fc8',4.5);log(`ทำลายผนึกครบทั้งสี่ · ม่านกลาง${GSRN}แตก ${GSRB_N}ตื่นขึ้น`,'gold')}save()}

// ── foes: spirit beasts from เทพจักรพรรดิ to เทพบรรพกาล, four seal guardians, and the eight-armed guardian
const GSFT=[{n:'จิ้งจอกวิญญาณ',sp:'wolf',pal:['#e8f7ff','#5fb8e8'],hp:1,at:1.15,df:.9},{n:'กวางเมฆวิญญาณ',sp:'wolf',pal:['#e9fff4','#4fae8a'],hp:1.1,at:1,df:1},{n:'กิเลนหยกวิญญาณ',sp:'ape',pal:['#9af0c0','#2f7a5a'],hp:1.5,at:1,df:1.4},{n:'วิหคเพลิงขาว',sp:'bird',pal:['#fffaf0','#e8b850'],hp:.8,at:1.25,df:.8,rng:1},{n:'งูหยกวิญญาณ',sp:'snake',pal:['#7fe8d0','#1d5a70'],hp:1,at:1.1,df:1}];
const GSBT={n:GSRB_N,sp:'man',pal:['#e6e4da','#121214'],hp:5,at:1.5,df:1.4,hum:1};
function gsrSpawn(sc){const s=gsS(),sl=gsSl(),W=sc.W,C=GSBOSS,cells=(f)=>{const o=[];for(let y=2;y<sc.H-2;y++)for(let x=2;x<W-2;x++){const i=y*W+x;if(sc.walk[i]&&f(x,y))o.push({x:x+.5,y:y+.5})}return o};
 const put=(list,n,L0,L1,o)=>{for(let k=0;k<n&&list.length;k++){const p=list.splice(Math.floor(R()*list.length),1)[0];sc.foes.push(mkFoe(ri(L0,L1),'g',p.x,p.y,Object.assign({T:pick(GSFT)},o||{})))}};
 const ok=(x,y)=>hyp(x-GSSTART.x,y-GSSTART.y)>10&&hyp(x-C.x,y-C.y)>GSBR_R+2&&GSEAL.every(q=>hyp(x-q.x,y-q.y)>6);
 put(cells((x,y)=>ok(x,y)&&y>110),14,Lof(14,1),Lof(14,5));put(cells((x,y)=>ok(x,y)&&y<=110&&hyp(x-C.x,y-C.y)>34),20,Lof(14,5),Lof(15,3));put(cells((x,y)=>ok(x,y)&&hyp(x-C.x,y-C.y)<=34),14,Lof(15,2),Lof(15,7));
 GSEAL.forEach((q,i)=>{if(sl[i]||s.boss)return;const p=nearWalk(sc,q.x+(i%2?-4:4),q.y+(i<2?4:-4)),e=mkFoe(Lof(15,7+(i>>1)),'g',p.x,p.y,{chief:1,T:GSMB[i],name:GSMB[i].n});e.gsM=i+1;e.mhp*=3;e.hp=e.mhp;e.atk*=1.25;sc.foes.push(e)});
 if(!s.boss){const b=mkFoe(Lof(15,9),'g',C.x,C.y,{boss:1,name:GSRB_N,T:GSBT,robe:'#121214'});b.gsrB=1;b.gT=3;b.gk=0;b.spd*=.6;sc.foes.push(b)}
 for(const sd of sc.sides){for(let k=0;k<3;k++){const p=nearWalk(sc,sd.x+(R()-.5)*sd.r,sd.y+(R()-.5)*sd.r*.6);sc.items.push({k:R()<.55?'herb':'ore',x:p.x,y:p.y,L:ri(Lof(14,1),Lof(15,9)),site:1,locked:0})}}}
function goGSR(){const d=gsrPlace();if(!d)return;closeModal();loading(GSRN,`อสูรวิญญาณขั้น${REALM[14].n}ถึง${REALM[15].n}`,()=>{const sc=gsrScene(d);gsrSpawn(sc);setScene(sc,GSSTART.x,GSSTART.y);S.p.where={k:'world',w:'g',x:d.x,y:d.y+2};
 const s=gsS(),n=gsSl().filter(v=>!v).length;setTimeout(()=>{if(s.boss)return;banner(GSRN,n?`${GSRB_N}ถูกผนึกอยู่กลางแดน · ผนึกเหลือ ${n} แห่งตามมุมแดน แต่ละแห่งมีผู้เฝ้า`:`ม่านแตกแล้ว · ${GSRB_N}รออยู่กลางแดน`,'#9af0ff',4.5)},600)})}
{const _ax=actX;actX=function(k,v,x){if(k==='gsr'){goGSR();return true}return _ax(k,v,x)}}
// seal guardians are drawn large, with an aura in their seal's colour
{const _df=drawFoe;drawFoe=function(e,t){if(!e.gsM)return _df(e,t);const z=TZ(),X=sx(e.x),Y=sy(e.y),col=GSEAL[e.gsM-1].c;ctx.save();ctx.globalCompositeOperation='lighter';glowDot(X,Y-z*.6,z*2.6,col,.35+.1*Math.sin(t*3));ctx.restore();
 ctx.save();ctx.strokeStyle=col;ctx.globalAlpha=.6;ctx.lineWidth=z*.08;ctx.beginPath();ctx.ellipse(X,Y,z*1.6,z*.55,0,0,6.283);ctx.stroke();ctx.restore();
 ctx.save();ctx.translate(X,Y);ctx.scale(1.9,1.9);ctx.translate(-X,-Y);_df(e,t);ctx.restore()}}
// sealed guardian cannot be harmed and does not move
{const _hf=hurtFoe;hurtFoe=function(e,m,el,np){if(e&&e.gsrB&&SC&&SC.gsr&&gsSealed()){if(!e.sealT||S.t-e.sealT>.6){e.sealT=S.t;floatTxt(e.x,e.y-3,'ม่านผนึกกั้นอยู่','#9af0ff')}return}return _hf.apply(this,arguments)}}

// ── the guardian (v2): floating eight-armed deity — sun mandala and flame aureole behind, three burning eyes, a crown of white fire, a weapon in every hand
const GSW8=['sword','trident','wheel','bell','vajra','lotus','axe','orb'];
function gsItem(c,k,x,y,a,u,now){c.save();c.translate(x,y);c.rotate(a);const L=u;
 if(k==='sword'){const g=c.createLinearGradient(0,0,L*.32,0);g.addColorStop(0,'#fff');g.addColorStop(1,'#9ad8ff');c.fillStyle=g;c.beginPath();c.moveTo(L*.03,-L*.012);c.lineTo(L*.3,-L*.006);c.lineTo(L*.34,0);c.lineTo(L*.3,L*.006);c.lineTo(L*.03,L*.012);c.fill();c.fillStyle='#d8b060';c.fillRect(-L*.005,-L*.03,L*.02,L*.06);c.globalCompositeOperation='lighter';glowDot(L*.18,0,L*.09,'#9ad8ff',.5)}
 else if(k==='trident'){c.strokeStyle='#d8b060';c.lineWidth=L*.012;c.beginPath();c.moveTo(-L*.12,0);c.lineTo(L*.3,0);c.stroke();c.strokeStyle='#f4e2a8';c.beginPath();c.moveTo(L*.3,0);c.lineTo(L*.38,0);c.moveTo(L*.28,-L*.045);c.quadraticCurveTo(L*.3,0,L*.28,L*.045);c.moveTo(L*.28,-L*.045);c.lineTo(L*.35,-L*.05);c.moveTo(L*.28,L*.045);c.lineTo(L*.35,L*.05);c.stroke()}
 else if(k==='wheel'){c.translate(L*.07,0);c.rotate(now/300);c.strokeStyle='#ffd36a';c.lineWidth=L*.01;c.beginPath();c.arc(0,0,L*.065,0,6.283);c.stroke();for(let i=0;i<8;i++){c.rotate(.785);c.beginPath();c.moveTo(0,0);c.lineTo(L*.065,0);c.stroke();c.beginPath();c.moveTo(L*.065,-L*.012);c.lineTo(L*.09,0);c.lineTo(L*.065,L*.012);c.fill()}c.globalCompositeOperation='lighter';glowDot(0,0,L*.1,'#ffd36a',.5)}
 else if(k==='bell'){c.rotate(-a+Math.sin(now/200)*.3);c.fillStyle='#c8a050';c.beginPath();c.moveTo(-L*.03,L*.0);c.quadraticCurveTo(-L*.035,L*.05,-L*.05,L*.07);c.lineTo(L*.05,L*.07);c.quadraticCurveTo(L*.035,L*.05,L*.03,0);c.closePath();c.fill();c.fillStyle='#f4e2a8';c.fillRect(-L*.006,-L*.03,L*.012,L*.03)}
 else if(k==='vajra'){c.fillStyle='#ffd36a';for(const sd of[-1,1]){c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(sd*L*.04,-L*.03,sd*L*.08,0);c.quadraticCurveTo(sd*L*.04,L*.03,0,0);c.fill()}c.globalCompositeOperation='lighter';glowDot(0,0,L*.07,'#fff2b0',.6)}
 else if(k==='lotus'){c.rotate(-a);for(let i=0;i<7;i++){const q=(i-3)*.38;c.fillStyle=i%2?'#ff9ac8':'#ffc0dc';c.beginPath();c.ellipse(Math.sin(q)*L*.03,-L*.03-Math.cos(q)*L*.02,L*.016,L*.04,q,0,6.283);c.fill()}c.globalCompositeOperation='lighter';glowDot(0,-L*.04,L*.07,'#ff8fc8',.5)}
 else if(k==='axe'){c.strokeStyle='#5a4030';c.lineWidth=L*.012;c.beginPath();c.moveTo(-L*.08,0);c.lineTo(L*.22,0);c.stroke();c.fillStyle='#e8eef0';c.beginPath();c.moveTo(L*.17,0);c.quadraticCurveTo(L*.2,-L*.08,L*.26,-L*.09);c.quadraticCurveTo(L*.23,0,L*.26,L*.09);c.quadraticCurveTo(L*.2,L*.08,L*.17,0);c.fill()}
 else{c.globalCompositeOperation='lighter';glowDot(L*.04,0,L*.09+L*.015*Math.sin(now/90),'#ffffff',.9);glowDot(L*.04,0,L*.14,'#9af0ff',.5)}
 c.restore()}
function drawEight(fx,fy,u,now,sw,sealed){const c=ctx,bob=Math.sin(now/650)*u*.018,by=fy-u*.05+bob,P=(Math.sin(now/400)+1)/2;
 const Y=k=>by-u*k,hx=fx,hcy=Y(.72),cy=Y(.62);
 // sun mandala
 c.save();c.globalCompositeOperation='lighter';const sg=c.createRadialGradient(hx,cy,0,hx,cy,u*.5);sg.addColorStop(0,'rgba(255,250,230,.55)');sg.addColorStop(.35,'rgba(255,200,120,.25)');sg.addColorStop(.7,'rgba(255,80,80,.12)');sg.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=sg;c.beginPath();c.arc(hx,cy,u*.5,0,6.283);c.fill();c.restore();
 c.save();c.translate(hx,cy);c.rotate(now/7000);c.strokeStyle='rgba(255,210,120,.9)';c.lineWidth=u*.009;for(const r of[.22,.3,.4])c.beginPath(),c.arc(0,0,u*r,0,6.283),c.stroke();
 c.fillStyle='rgba(40,70,64,.9)';for(let i=0;i<24;i++){c.rotate(6.283/24);c.beginPath();c.moveTo(u*.3,0);c.quadraticCurveTo(u*.35,-u*.035,u*.4,0);c.quadraticCurveTo(u*.35,u*.035,u*.3,0);c.fill()}
 c.rotate(-now/3500);c.font=`700 ${u*.035|0}px "Noto Serif TC",serif`;c.fillStyle='rgba(255,220,150,.85)';c.textAlign='center';c.textBaseline='middle';const MT='唵嘛呢叭咪吽';for(let i=0;i<18;i++){c.save();c.rotate(i/18*6.283);c.translate(0,-u*.26);c.fillText(MT[i%6],0,0);c.restore()}c.restore();
 // flame aureole
 c.save();c.globalCompositeOperation='lighter';for(let i=0;i<26;i++){const a=-Math.PI*(-.08+i*.045),r=u*.41,x=hx+Math.cos(a)*r,y=cy+Math.sin(a)*r,h=u*(.13+.07*Math.sin(i*2.3))*(1+.3*Math.sin(now/150+i*1.3)),ux=Math.cos(a)*.7,uy=Math.sin(a)-.7,L=Math.hypot(ux,uy),dx=ux/L,dy=uy/L,f=Math.sin(now/120+i*2)*u*.02;
  const lg=c.createLinearGradient(x,y,x+dx*h,y+dy*h);lg.addColorStop(0,'rgba(230,40,40,.75)');lg.addColorStop(.5,'rgba(255,110,60,.55)');lg.addColorStop(1,'rgba(255,200,120,0)');c.fillStyle=lg;c.beginPath();c.moveTo(x-dy*u*.03,y+dx*u*.03);c.quadraticCurveTo(x+dx*h*.5-dy*f,y+dy*h*.5+dx*f,x+dx*h+f,y+dy*h);c.quadraticCurveTo(x+dx*h*.5+dy*u*.02,y+dy*h*.5-dx*u*.02,x+dy*u*.03,y-dx*u*.03);c.fill()}c.restore();
 // robe trailing into mist
 const rg=c.createLinearGradient(0,Y(.5),0,by+u*.02);rg.addColorStop(0,'#15151a');rg.addColorStop(.7,'#1c1c26');rg.addColorStop(1,'rgba(30,40,60,0)');c.fillStyle=rg;c.beginPath();c.moveTo(fx-u*.07,Y(.47));
 for(let k=0;k<=8;k++){const q=k/8,x=fx-u*.2+q*u*.4,w=Math.sin(now/300+k*1.4)*u*.015;c.lineTo(x+w,by-u*.02+(k%2?u*.04:0))}c.lineTo(fx+u*.07,Y(.47));c.fill();
 c.strokeStyle='#c8a050';c.lineWidth=u*.006;c.beginPath();c.moveTo(fx-u*.07,Y(.47));c.quadraticCurveTo(fx-u*.14,Y(.25),fx-u*.18,Y(.05));c.moveTo(fx+u*.07,Y(.47));c.quadraticCurveTo(fx+u*.14,Y(.25),fx+u*.18,Y(.05));c.stroke();
 // sashes
 c.lineCap='round';for(const[sd,col]of[[-1,'#d0303a'],[1,'#e8a040']]){c.strokeStyle=col;c.lineWidth=u*.016;c.beginPath();c.moveTo(fx+sd*u*.06,Y(.5));c.bezierCurveTo(fx+sd*u*.2,Y(.44),fx+sd*u*.26+Math.sin(now/500)*u*.03,Y(.3),fx+sd*u*.34,Y(.22)+Math.sin(now/420+sd)*u*.04);c.stroke()}
 // arms
 const sh=[];for(let i=0;i<4;i++)for(const sd of[-1,1]){const base=[-1.15,-.55,.05,.6][i]+sw*[-.35,-.3,-.25,-.2][i],a1=sd>0?base+Math.sin(now/900+i*1.7)*.08:Math.PI-base-Math.sin(now/900+i*1.7+1)*.08,a2=a1+(sd>0?-1:1)*(.9-i*.15)+Math.sin(now/600+i)*.1*sd,
  ox=fx+sd*u*.1,oy=Y(.62-i*.03),L1=u*(.16-i*.008),ex=ox+Math.cos(a1)*L1,ey=oy+Math.sin(a1)*L1,hx2=ex+Math.cos(a2)*L1*.95,hy2=ey+Math.sin(a2)*L1*.95;
  c.strokeStyle='#121216';c.lineWidth=u*.055;c.beginPath();c.moveTo(ox,oy);c.quadraticCurveTo((ox+ex)/2,(oy+ey)/2-u*.02,ex,ey);c.stroke();c.lineWidth=u*.042;c.beginPath();c.moveTo(ex,ey);c.lineTo(hx2,hy2);c.stroke();
  c.strokeStyle='#c8a050';c.lineWidth=u*.008;c.beginPath();c.arc(ex,ey,u*.018,0,6.283);c.stroke();c.strokeStyle='#d9dcd2';c.lineWidth=u*.02;c.beginPath();c.moveTo(hx2-Math.cos(a2)*u*.03,hy2-Math.sin(a2)*u*.03);c.lineTo(hx2,hy2);c.stroke();
  sh.push({x:hx2,y:hy2,a:a2,k:GSW8[i*2+(sd>0?1:0)]})}
 // torso armour
 c.fillStyle='#e6e4da';c.beginPath();c.moveTo(fx-u*.08,Y(.47));c.quadraticCurveTo(fx-u*.12,Y(.56),fx-u*.11,Y(.64));c.quadraticCurveTo(fx,Y(.675),fx+u*.11,Y(.64));c.quadraticCurveTo(fx+u*.12,Y(.56),fx+u*.08,Y(.47));c.fill();
 c.strokeStyle='rgba(60,60,60,.55)';c.lineWidth=u*.004;for(let k=0;k<3;k++){c.beginPath();c.moveTo(fx-u*.045,Y(.53-k*.025));c.quadraticCurveTo(fx,Y(.525-k*.025),fx+u*.045,Y(.53-k*.025));c.stroke()}
 c.fillStyle='#17171b';for(const sd of[-1,1]){c.beginPath();c.moveTo(fx+sd*u*.06,Y(.665));c.quadraticCurveTo(fx+sd*u*.17,Y(.67),fx+sd*u*.19,Y(.6));c.lineTo(fx+sd*u*.21,Y(.65));c.lineTo(fx+sd*u*.2,Y(.7));c.quadraticCurveTo(fx+sd*u*.14,Y(.715),fx+sd*u*.05,Y(.69));c.fill()}
 c.fillStyle='#c8a050';c.fillRect(fx-u*.08,Y(.48),u*.16,u*.018);c.strokeStyle='#c8a050';c.lineWidth=u*.007;c.beginPath();c.moveTo(fx-u*.06,Y(.65));c.quadraticCurveTo(fx,Y(.57),fx+u*.06,Y(.65));c.stroke();
 c.save();c.globalCompositeOperation='lighter';glowDot(fx,Y(.585),u*.05*(1+.3*P),sealed?'#6a8aa0':'#ff5a7a',.8);c.restore();c.fillStyle=sealed?'#6a8aa0':'#ff3a5a';c.beginPath();c.arc(fx,Y(.585),u*.016,0,6.283);c.fill();
 // head: dark face, three eyes, crown of white fire
 c.fillStyle='#101014';c.beginPath();c.moveTo(fx-u*.045,hcy-u*.01);c.quadraticCurveTo(fx-u*.05,hcy+u*.05,fx,hcy+u*.07);c.quadraticCurveTo(fx+u*.05,hcy+u*.05,fx+u*.045,hcy-u*.01);c.quadraticCurveTo(fx,hcy-u*.05,fx-u*.045,hcy-u*.01);c.fill();
 c.save();c.globalCompositeOperation='lighter';const eo=sealed?.25:.9;for(const[ex,ey,r]of[[-u*.018,hcy+u*.012,u*.012],[u*.018,hcy+u*.012,u*.012],[0,hcy-u*.018,u*.01]]){glowDot(fx+ex,ey,r*3.5,'#ff5a5a',eo*(.7+.3*P));c.fillStyle=sealed?'rgba(255,120,120,.4)':'#fff4f0';c.beginPath();c.ellipse(fx+ex,ey,r,r*(ex?0.45:1.3),0,0,6.283);c.fill()}
 glowDot(fx,hcy-u*.07,u*.16,'#fffaf0',.5);for(let k=0;k<11;k++){const a=(k-5)*.26,f=Math.sin(now/110+k*1.7)*u*.014,h=u*(.11+.08*(1-Math.abs(k-5)/5))+(k===5?u*.07:0),bx2=fx+Math.sin(a)*u*.04,by2=hcy-u*.03;
  const fg=c.createLinearGradient(bx2,by2,bx2,by2-h);fg.addColorStop(0,'rgba(255,255,255,.95)');fg.addColorStop(.6,'rgba(220,245,255,.7)');fg.addColorStop(1,'rgba(160,220,255,0)');c.fillStyle=fg;c.beginPath();c.moveTo(bx2-u*.015,by2);c.quadraticCurveTo(bx2+Math.sin(a)*u*.06+f,by2-h*.5,bx2+Math.sin(a)*h*.35+f*2,by2-h);c.quadraticCurveTo(bx2+Math.sin(a)*u*.02,by2-h*.4,bx2+u*.015,by2);c.fill()}c.restore();
 // weapons in hands
 for(const h of sh)gsItem(c,h.k,h.x,h.y,h.a,u*1.3,now);
 // drifting peony petals
 for(let i=0;i<10;i++){const q=((now/4000+i*.1)%1),a=i*2.4+now/2500,x=hx+Math.cos(a)*u*(.2+q*.3),y=cy-u*.1+q*u*.55;c.globalAlpha=Math.sin(q*Math.PI)*.85;c.fillStyle=i%2?'#ff9ac8':'#ffc8e0';c.beginPath();c.ellipse(x,y,u*.012,u*.006,a,0,6.283);c.fill()}c.globalAlpha=1;
 // golden chains while sealed (one per unbroken seal)
 if(sealed){const sl=gsSl();c.lineWidth=u*.008;GSEAL.forEach((s,i)=>{const a=Math.atan2(s.y-GSBOSS.y,s.x-GSBOSS.x),tx=fx+Math.cos(a)*u*.5,ty=Y(.5)+Math.sin(a)*u*.32;if(sl[i])return;c.strokeStyle='#e8c060';c.setLineDash([u*.02,u*.012]);c.beginPath();c.moveTo(fx,Y(.55));c.quadraticCurveTo((fx+tx)/2,(Y(.55)+ty)/2+u*.06,tx,ty);c.stroke();c.setLineDash([]);c.save();c.globalCompositeOperation='lighter';glowDot(tx,ty,u*.04,s.c,.7);c.restore()})}
 return sh}
{const _df=drawFoe;drawFoe=function(e,t){if(!e.gsrB)return _df(e,t);const z=TZ(),u=z*15,X=sx(e.x),Y=sy(e.y),now=performance.now(),sealed=gsSealed();
 ctx.save();ctx.translate(X,Y);ctx.scale(1,.42);ctx.rotate(now/5000);ctx.globalCompositeOperation='lighter';ctx.strokeStyle='rgba(255,90,120,.5)';ctx.lineWidth=z*.15;ctx.beginPath();ctx.arc(0,0,z*3.2,0,6.283);ctx.stroke();ctx.setLineDash([z*.5,z*.3]);ctx.beginPath();ctx.arc(0,0,z*3.8,0,6.283);ctx.stroke();ctx.setLineDash([]);ctx.restore();
 ctx.save();ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(X,Y,z*2.4,z*.7,0,0,6.283);ctx.fill();const A=SC&&SC.ga&&SC.ga.k===0?SC.ga:null,sw=A?Math.sin(Math.min(1,A.t/(A.T+.4))*Math.PI):0;
 if(e.flash>0)ctx.filter='brightness(1.8)';if(sealed)ctx.globalAlpha=.8;e.hands=drawEight(X,Y,u,now,sw,sealed);ctx.globalAlpha=1;ctx.filter='none';ctx.restore();
 if(!sealed){const w=z*7,hp=Math.max(0,e.hp/e.mhp),hy=Y-u*1.02;ctx.fillStyle='rgba(0,0,0,.6)';ctx.fillRect(X-w/2,hy,w,z*.35);ctx.fillStyle='#ff5a7a';ctx.fillRect(X-w/2,hy,w*hp,z*.35)}
 label(`${GSRB_N} · ${rName(e.r,e.s)}${sealed?' · ถูกผนึก':''}`,e.x,e.y-u*1.02/z-.3,'#ffd6f0',13,1)}}
// three telegraphed attacks: the eight arms sweep out in eight lines, a white flame beam, a blooming peony burst on the player's spot
const gsSeg=(px,py,x0,y0,x1,y1)=>{const dx=x1-x0,dy=y1-y0,L=dx*dx+dy*dy||1,q=clamp(((px-x0)*dx+(py-y0)*dy)/L,0,1);return hyp(px-(x0+dx*q),py-(y0+dy*q))};
function gsAtkStart(b){const k=b.gk++%3,a0=Math.atan2(PL.y-b.y,PL.x-b.x);SC.ga={k,t:0,T:[1.1,1.1,1.25][k],b,x0:b.x,y0:b.y-1,tx:PL.x,ty:PL.y,a0,hit:0};
 toast(['อสูรแปดกรยกแขนทั้งแปด!','เปลวไฟขาวรวมตัวที่ศีรษะอสูร!','บุปผาโลหิตกำลังเบ่งบานใต้เท้าท่าน!'][k],'war')}
function gsAtkHit(){const A=SC.ga,b=A.b;let hit=false;
 if(A.k===0){for(let i=0;i<8;i++){const a=A.a0+i*Math.PI/4;if(gsSeg(PL.x,PL.y,A.x0,A.y0,A.x0+Math.cos(a)*16,A.y0+Math.sin(a)*16)<1.2)hit=true}}
 else if(A.k===1){const a=Math.atan2(A.ty-A.y0,A.tx-A.x0);if(gsSeg(PL.x,PL.y,A.x0,A.y0,A.x0+Math.cos(a)*20,A.y0+Math.sin(a)*20)<1.7)hit=true}
 else if(hyp(PL.x-A.tx,PL.y-A.ty)<3.6)hit=true;
 shake(A.k===2?12:9);if(hit)hurtMe(b,[2.2,2.6,3][A.k])}
{const _u=update;update=function(dt){_u(dt);if(!SC||!SC.gsr)return;const b=SC.foes.find(e=>e.gsrB&&e.hp>0&&!e.dead),sealed=gsSealed();
 // guardians fall → their seal can be broken
 for(let i=0;i<4;i++){if(gsSl()[i]||gsS().boss)continue;const free=!gsGuard(i);if(free&&!SC['gf'+i]){SC['gf'+i]=1;const s=GSEAL[i];banner(`ปราบ${GSMB[i].n}`,`${s.n}ไร้ผู้เฝ้าแล้ว · เข้าไปทำลายผนึก`,s.c,3)}}
 if(SC.gshat){const H=SC.gshat;H.t+=dt;if(!H.open&&H.t>1.2){H.open=1;for(const i of SC.bar)SC.walk[i]=1;shake(22);shock(GSBOSS.x,GSBOSS.y,'#9af0ff',GSBR_R+8,1.2,0,14);sparks(GSBOSS.x,GSBOSS.y,'#c8f4ff',90,1,12);if(b){b.gT=2.5}}if(H.t>3)SC.gshat=null}
 if(b&&sealed){b.x=GSBOSS.x;b.y=GSBOSS.y;b.aggro=false;b.cd=Math.max(b.cd||0,1);b.fsk=Math.max(b.fsk||0,1);SC.ga=null;return}
 if(SC.ga){const A=SC.ga;A.t+=dt;if(!A.hit&&A.t>=A.T){A.hit=1;try{gsAtkHit()}catch(e){console.error(e)}}if(A.t>A.T+.7||!b)SC.ga=null}
 else if(b&&hyp(PL.x-b.x,PL.y-b.y)<18){b.gT-=dt;if(b.gT<=0){b.gT=3.6+R()*1.4;gsAtkStart(b)}}}}
// light shafts, golden wisps, the barrier dome and seal beams, a blue tint, and the attack telegraphs, over the scene
function gsrBarrier(t){const z=TZ(),C=GSBOSS,X=sx(C.x),Y=sy(C.y),R0=GSBR_R*z,sl=gsSl(),H=SC.gshat;if(!gsSealed()&&!H)return;
 if(X+R0<-50||X-R0>cw+50||Y+R0<-50||Y-R0-R0*.6>ch+50){}else if(!H||H.t<1.2){const crack=sl.filter(Boolean).length,shk=H?(Math.random()-.5)*z*H.t*.8:0;ctx.save();ctx.translate(shk,0);
  const g=ctx.createRadialGradient(X,Y,R0*.2,X,Y,R0);g.addColorStop(0,'rgba(120,220,255,.04)');g.addColorStop(.8,'rgba(120,220,255,.13)');g.addColorStop(1,'rgba(200,250,255,.32)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(X,Y,R0,0,6.283);ctx.fill();
  ctx.save();ctx.beginPath();ctx.arc(X,Y,R0,0,6.283);ctx.clip();ctx.globalCompositeOperation='lighter';ctx.strokeStyle='rgba(150,235,255,.13)';ctx.lineWidth=1;const hs=z*1.6,off=(t*8)%(hs*1.5);
  for(let yy=Y-R0;yy<Y+R0;yy+=hs*.866)for(let xx=X-R0-off;xx<X+R0;xx+=hs*1.5){const ox=((Math.round((yy-Y)/(hs*.866))&1)?hs*.75:0);ctx.beginPath();for(let k=0;k<6;k++){const a=k/6*6.283;ctx.lineTo(xx+ox+Math.cos(a)*hs*.5,yy+Math.sin(a)*hs*.5)}ctx.closePath();ctx.stroke()}ctx.restore();
  ctx.globalCompositeOperation='lighter';ctx.strokeStyle=`rgba(200,250,255,${.55+.2*Math.sin(t*3)})`;ctx.lineWidth=z*.18;ctx.beginPath();ctx.arc(X,Y,R0,0,6.283);ctx.stroke();
  ctx.font=`700 ${z*.8|0}px "Noto Serif TC",serif`;ctx.fillStyle='rgba(200,250,255,.6)';ctx.textAlign='center';ctx.textBaseline='middle';for(let k=0;k<24;k++){const a=k/24*6.283+t*.15;ctx.fillText('封鎮禁印天神'[k%6],X+Math.cos(a)*(R0+z*.8),Y+Math.sin(a)*(R0+z*.8))}
  // cracks spread from the side of each broken seal
  ctx.strokeStyle='rgba(255,255,255,.85)';ctx.lineWidth=z*.12;sl.forEach((b,i)=>{if(!b&&!H)return;for(const[a,r,a2,r2]of SC.crk[i]){ctx.beginPath();ctx.moveTo(X+Math.cos(a)*r*R0,Y+Math.sin(a)*r*R0);ctx.lineTo(X+Math.cos(a2)*r2*R0,Y+Math.sin(a2)*r2*R0);ctx.stroke()}});
  if(H){glowDot(X,Y,R0*1.2,'#c8f4ff',H.t/1.2*.7)}ctx.restore()}
 // shards when it breaks
 if(H&&H.t>=1.2){const q=(H.t-1.2)/1.8;if(!H.sh){H.sh=[];for(let k=0;k<70;k++){const a=R()*6.283,r=R();H.sh.push({a,r,v:.6+R()*1.4,s:.3+R()*.9,rot:R()*6})}}ctx.save();ctx.globalCompositeOperation='lighter';
  for(const s of H.sh){const d=(s.r+q*s.v*2.2)*R0,x=X+Math.cos(s.a)*d,y=Y+Math.sin(s.a)*d-q*q*z*2;ctx.save();ctx.translate(x,y);ctx.rotate(s.rot+q*8);ctx.fillStyle=`rgba(190,245,255,${(1-q)*.8})`;ctx.beginPath();ctx.moveTo(0,-z*s.s);ctx.lineTo(z*s.s*.6,z*s.s*.5);ctx.lineTo(-z*s.s*.5,z*s.s*.4);ctx.fill();ctx.restore()}
  if(q<.3)glowDot(X,Y,R0*1.5,'#ffffff',(1-q/.3)*.8);ctx.restore()}
 // beams from each unbroken seal into the dome
 if(gsSealed()){ctx.save();ctx.globalCompositeOperation='lighter';GSEAL.forEach((s,i)=>{if(sl[i])return;const a=Math.atan2(s.y-C.y,s.x-C.x),x0=sx(s.x),y0=sy(s.y)-z*4.5,x1=X+Math.cos(a)*R0,y1=Y+Math.sin(a)*R0;ctx.strokeStyle=s.c;ctx.globalAlpha=.25;ctx.lineWidth=z*.5;ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);ctx.stroke();ctx.globalAlpha=.8;ctx.lineWidth=z*.1;ctx.stroke();
  for(let k=0;k<6;k++){const q=((t*.35+k/6)%1);glowDot(x0+(x1-x0)*q,y0+(y1-y0)*q,z*.5,s.c,.8)}});ctx.globalAlpha=1;ctx.restore()}}
function gsrOverlay(t){const z=TZ();ctx.save();ctx.globalCompositeOperation='source-over';ctx.fillStyle='rgba(10,50,110,.14)';ctx.fillRect(0,0,cw,ch);
 ctx.globalCompositeOperation='lighter';for(let i=0;i<6;i++){const x0=((i*cw/5+t*25)%(cw+500))-250,g=ctx.createLinearGradient(x0,0,x0-300,ch);g.addColorStop(0,'rgba(255,250,215,.10)');g.addColorStop(1,'rgba(255,250,215,0)');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(x0,0);ctx.lineTo(x0+80,0);ctx.lineTo(x0-220,ch);ctx.lineTo(x0-300,ch);ctx.fill()}
 const W2=SC.gw;while(W2.length<26)W2.push({x:PL.x+(R()-.5)*30,y:PL.y+(R()-.5)*20,ph:R()*6,tr:[]});
 for(const w of W2){w.ph+=.016;w.x+=Math.sin(w.ph*1.3)*.04;w.y-=.02+Math.cos(w.ph*.9)*.02;if(hyp(w.x-PL.x,w.y-PL.y)>22){w.x=PL.x+(R()-.5)*30;w.y=PL.y+8+R()*6;w.tr=[]}const X=sx(w.x),Y=sy(w.y);w.tr.unshift([X,Y]);if(w.tr.length>14)w.tr.pop();
  ctx.lineCap='round';for(let i=1;i<w.tr.length;i++){const a=1-i/w.tr.length;ctx.strokeStyle=`rgba(255,${190+40*a|0},90,${a*.7})`;ctx.lineWidth=z*.12*a+.5;ctx.beginPath();ctx.moveTo(w.tr[i-1][0],w.tr[i-1][1]);ctx.lineTo(w.tr[i][0],w.tr[i][1]);ctx.stroke()}glowDot(X,Y,z*.45,'#ffe29a',.8)}
 ctx.restore();ctx.save();try{gsrBarrier(t)}catch(e){console.error(e)}ctx.restore();ctx.save();
 const A=SC.ga;if(A){const p=Math.min(1,A.t/A.T),post=A.t>A.T,fade=post?Math.max(0,1-(A.t-A.T)/.7):1,X0=sx(A.x0),Y0=sy(A.y0);ctx.globalCompositeOperation='lighter';
  if(A.k===0){for(let i=0;i<8;i++){const a=A.a0+i*Math.PI/4,X1=sx(A.x0+Math.cos(a)*16),Y1=sy(A.y0+Math.sin(a)*16);ctx.strokeStyle=post?`rgba(255,240,220,${fade})`:`rgba(255,80,90,${.25+.45*p})`;ctx.lineWidth=post?z*1.2*fade+1:z*(.2+1.1*p);ctx.beginPath();ctx.moveTo(X0,Y0);ctx.lineTo(X1,Y1);ctx.stroke()}}
  else if(A.k===1){const a=Math.atan2(A.ty-A.y0,A.tx-A.x0),X1=sx(A.x0+Math.cos(a)*20),Y1=sy(A.y0+Math.sin(a)*20);if(!post){ctx.strokeStyle=`rgba(255,80,90,${.2+.4*p})`;ctx.lineWidth=z*3.4*p;ctx.beginPath();ctx.moveTo(X0,Y0);ctx.lineTo(X1,Y1);ctx.stroke();glowDot(sx(A.b.x),sy(A.b.y)-z*15*.78,z*3*p,'#ffffff',.8*p)}
   else{for(let k=0;k<26;k++){const q=k/26,X=X0+(X1-X0)*q+Math.sin(k*3+t*20)*z*.6,Y=Y0+(Y1-Y0)*q;glowDot(X,Y,z*(1+2*q),'#fffaf0',.8*fade)}}}
  else{const X=sx(A.tx),Y=sy(A.ty);if(!post){ctx.strokeStyle=`rgba(255,110,170,${.3+.5*p})`;ctx.lineWidth=z*.18;ctx.beginPath();ctx.ellipse(X,Y,z*3.6,z*3.6*.55,0,0,6.283);ctx.stroke();ctx.fillStyle=`rgba(255,110,170,${.08+.2*p})`;ctx.beginPath();ctx.ellipse(X,Y,z*3.6*p,z*3.6*.55*p,0,0,6.283);ctx.fill()}
   else{const q=1-fade;for(let r=0;r<3;r++){ctx.strokeStyle=`rgba(255,110,170,${fade*.8})`;ctx.lineWidth=z*.4*fade+1;ctx.beginPath();ctx.ellipse(X,Y,z*(3.6+q*5-r),z*(3.6+q*5-r)*.55,0,0,6.283);ctx.stroke()}for(let i=0;i<22;i++){const a=i/22*6.283+q*3,r=z*(1+q*7);ctx.save();ctx.translate(X+Math.cos(a)*r,Y+Math.sin(a)*r*.55);ctx.rotate(a+q*9);ctx.fillStyle=`rgba(255,150,200,${fade})`;ctx.beginPath();ctx.ellipse(0,0,z*.5,z*.2,0,0,6.283);ctx.fill();ctx.restore()}}}}
 ctx.restore()}
{const _n=nightFx;nightFx=function(t){_n(t);if(SC&&SC.gsr)try{gsrOverlay(t)}catch(e){console.error(e)}}}
// sword riding inside the realm: faster, and the sword flies over the forest (not through the barrier)
{const _tr=toggleRide;toggleRide=function(){if(!(SC&&SC.gsr))return _tr.apply(this,arguments);
 if(!PL.ride){if(S.p.r<SEA_R){toast(`ต้องถึงขั้น${REALM[SEA_R].n}จึงจะขี่กระบี่เหาะได้`,'war');return}PL.ride=true;PL.med=false;sparks(PL.x,PL.y,rCol(S.p.r),16,1,2.5);toast('御劍 ขี่กระบี่เหาะ · บินข้ามป่าวิญญาณได้','gold')}
 else{if(!SC.walk[(PL.y|0)*SC.W+(PL.x|0)]){toast('ลงจอดบนพื้นโล่งก่อน','war');return}PL.ride=false;toast('ลงจากกระบี่','')}updSkbar()}}
{const _mm=mvMul;mvMul=function(){const m=_mm();return SC&&SC.gsr&&PL.ride?m*1.7:m}}
const gsFly=(x,y)=>{x|=0;y|=0;if(x<2||y<2||x>=SC.W-2||y>=SC.H-2)return false;if(gsSealed()){const d=hyp(x+.5-GSBOSS.x,y+.5-GSBOSS.y);if(d<GSBR_R+.8)return false}return true};
{const _me=moveEnt;moveEnt=function(o,dx,dy,r){if(!(o===PL&&PL.ride&&SC&&SC.gsr))return _me.apply(this,arguments);let mv=false;if(dx&&gsFly(o.x+dx,o.y)){o.x+=dx;mv=true}if(dy&&gsFly(o.x,o.y+dy)){o.y+=dy;mv=true}return mv}}
// guardian falls: both scriptures, a chest and the way out
{const _bd=bossDown;bossDown=function(e){if(!(SC&&SC.gsr&&e.gsrB))return _bd(e);const s=gsS();s.boss=1;SC.ga=null;
 let got=[];if(!s.a){s.a={g:1,xp:0};got.push(GSA_N)}if(!s.f){s.f={g:1,xp:0};got.push(GSF_N)}
 banner(`ปราบ${GSRB_N}`,got.length?`ได้รับ${got.join(' และ ')}`:'แดนวิญญาณเทพสงบลง','#9af0ff',4);log(`ปราบ${GSRB_N} ผู้เฝ้า${GSRN}${got.length?' · ได้รับ'+got.join(' และ '):''} · คัมภีร์ทั้งสองเริ่มที่ขั้น 1 ใส่ไว้ในหอปรุงยาและโรงหลอมได้ทันที`,'gold');
 pillar(e.x,e.y,'#9af0ff',2.2,1.4);sparks(e.x,e.y-2,'#ffd6f0',60,1,6);shake(16);const c=nearWalk(SC,e.x,e.y+2);SC.items.push({k:'chest',x:c.x,y:c.y});const p=nearWalk(SC,e.x+3,e.y+3);SC.objs.push({k:'exit',x:p.x,y:p.y,r:1.3,portal:1});dirty=1;save()}}

// ── the two scriptures: they live in the alchemy hall and the forge, and grow from the craft they are named for
function gsQOdds(g){const fl=Math.min(4,Math.floor(g/2)),w=[30,30,22,11,5,1.6,.4].map((v,i)=>i<fl?0:v);if(g>=8)w[5]+=8*(g-7);if(g>=9)w[6]+=3*(g-8);if(g>=6)w[4]+=4*(g-5);const s=w.reduce((a,b)=>a+b,0);return w.map(v=>v/s)}
function gsPOdds(g){const fl=Math.min(3,Math.floor(g/2)),w=[40,30,17,9,3,1].map((v,i)=>i<fl?0:v);if(g>=8)w[4]+=7*(g-7);if(g>=9)w[5]+=3*(g-8);if(g>=6)w[3]+=4*(g-5);const s=w.reduce((a,b)=>a+b,0);return w.map(v=>v/s)}
const gsRoll=P=>{let x=R();for(let i=0;i<P.length;i++){x-=P[i];if(x<=0)return i}return P.length-1};
function gsXp(k,v){const C=gsS()[k];if(!C||C.g>=GS_MAX)return;C.xp+=v;const nm=k==='a'?GSA_N:GSF_N;
 while(C.g<GS_MAX&&C.xp>=gsNeed(C.g)){if(S.p.r<GS_NEEDR[C.g+1]){C.xp=gsNeed(C.g);break}C.xp-=gsNeed(C.g);C.g++;banner(nm,`ตื่นขึ้นสู่ขั้น ${C.g} · ${GSGN[C.g]}`,GSGC[C.g],3,1);log(`${nm}ตื่นขึ้นสู่ขั้น ${C.g} ${GSGN[C.g]}`,'gold');if(SC)pillar(PL.x,PL.y,GSGC[C.g],1.4,.8)}dirty=1}
let GSBR=0,GSBG=0,GSFO=0;
{const _pc=profChance;profChance=function(lv,g){let c=_pc(lv,g);const s=S&&S.gsr;if(GSBR&&s&&s.a)c+=.04*s.a.g;if(GSFO&&s&&s.f)c+=.04*s.f.g;return Math.min(1,c)}}
{const _b=brewPill;brewPill=function(k,g){GSBR=S.gsr&&S.gsr.a?1:0;GSBG=g;try{return _b.apply(this,arguments)}finally{GSBR=0}}}
{const _q=rollQ;rollQ=function(g){let q=_q.apply(this,arguments);if(GSBR){let s=gsRoll(gsQOdds(S.gsr.a.g));if(g<9)s=Math.min(s,4);q=Math.max(q,s)}return q}}
{const _p=plAdd;plAdd=function(k,g,q,n){if(GSBR&&n>0){const G=S.gsr.a.g;if(R()<.05*G){n+=1;floatTxt(PL.x,PL.y-1.6,'+1 เม็ด (คัมภีร์โอสถ)','#9af0ff')}gsXp('a',Math.pow(Math.max(1,g),1.6)*QM[q]);GSBR=2}return _p(k,g,q,n)}}
{const _f=doForge;doForge=function(sl){const s=gsS(),on=!!s.f;GSFO=on?1:0;const before=new Set(S.inv.map(i=>i.id)),g0=FSEL;let r;try{r=_f.apply(this,arguments)}finally{GSFO=0}if(!on)return r;
 const it=S.inv.find(i=>!before.has(i.id));if(!it)return r;const G=s.f.g,P=gsRoll(gsPOdds(G)),p0=it.pot==null?-1:it.pot;
 if(P>p0){it.pot=P;it.val=Math.round((it.val||1)*POT[P].m/(p0>=0?POT[p0].m:1))}const m=1+.03*G;for(const k of['pw','gd','hp','sp','bk','cr'])if(it[k])it[k]=+(it[k]*m).toFixed(3);
 const back=Math.floor((FCOST[sl]||0)*Math.min(.3,.03*G)+R());if(back>0)S.mat.o[g0]=(S.mat.o[g0]||0)+back;gsXp('f',Math.pow(Math.max(1,g0),1.6)*POT[it.pot||0].m);
 floatTxt(PL.x,PL.y-1.6,`${GSF_N.slice(0,12)}… ${POT[it.pot||0].n}`,'#9af0ff');if(typeof openBld==='function')openBld('smith');return r}}
function gsCard(k){const C=gsS()[k];if(!C)return'';const g=C.g,nm=k==='a'?GSA_N:GSF_N,need=gsNeed(g),nx=g<GS_MAX?GS_NEEDR[g+1]:0,blocked=g<GS_MAX&&S.p.r<nx;
 const fx=k==='a'?`คุณภาพขั้นต่ำ <b>${QN[Math.min(4,Math.floor(g/2))]}</b> · โอกาสยาเพิ่ม 1 เม็ด <b>${g*5}%</b> · ปรุงสำเร็จ <b>+${g*4}%</b>${g>=8?' · สมุนไพรขั้น 9+ มีลุ้นฟ้าดินและเทพสูงขึ้นมาก':''}`:`ศักยภาพขั้นต่ำ <b>${POT[Math.min(3,Math.floor(g/2))].n}</b> · พลังของที่หลอม <b>+${g*3}%</b> · คืนแร่ <b>${Math.min(30,g*3)}%</b> · หลอมสำเร็จ <b>+${g*4}%</b>${g>=9?' · มีลุ้นศักดิ์สิทธิ์':''}`;
 return`<div class="card" style="border-color:${GSGC[g]};margin:8px 0"><b style="color:${GSGC[g]}">神 ${nm} · ขั้น ${g} ${GSGN[g]}</b><div class="bar" style="height:6px;background:#1a2a36;border-radius:3px;margin:6px 0"><i style="display:block;height:100%;width:${g>=GS_MAX?100:Math.min(100,C.xp/need*100)}%;background:${GSGC[g]};border-radius:3px"></i></div><p class="note">${g>=GS_MAX?'ขั้นสูงสุดแล้ว':`ค่าประสบการณ์ ${nf(Math.floor(C.xp))}/${nf(need)}${blocked?` · ต้องถึงขอบเขต${REALM[nx].n}ก่อนจึงขึ้นขั้นถัดไป`:''}`}</p><p class="note">${fx}</p><p class="note">ได้ค่าประสบการณ์จาก${k==='a'?'การปรุงยา':'การหลอมอาวุธและชุดเกราะ'} · ยิ่งวัตถุดิบขั้นสูงและผลออกมาดี ยิ่งได้มาก</p></div>`}
{const _fh=forgeH;forgeH=function(st){return gsCard('f')+_fh.apply(this,arguments)}}
{const _ah=alchH;alchH=function(st,lv){return gsCard('a')+_ah.apply(this,arguments)}}
setTimeout(()=>{if(window.__G)Object.assign(window.__G,{gsrPlace,goGSR,gsS,gsXp,gsQOdds,gsPOdds})},0);
// camera: near the guardian, pull back and lean toward it so the whole body fits on screen
{const _cc=clampCam;clampCam=function(snap){const b=SC&&SC.gsr&&SC.foes&&SC.foes.find(e=>e.gsrB&&!e.dead);if(!b)return _cc.apply(this,arguments);
 const d=hyp(b.x-PL.x,b.y-PL.y);if(d>28)return _cc.apply(this,arguments);const k=clamp((28-d)/10,0,1),z=baseZ()*(1-.45*k);cam.z=z;
 const vw=cw/z,vh=ch/z,W=SC.W*TS,H=SC.H*TS;let tx=(PL.x+(b.x-PL.x)*.5*k)*TS,ty=(PL.y+(b.y-9-PL.y)*.55*k)*TS;
 tx=W<=vw?W/2:clamp(tx,vw/2,W-vw/2);ty=H<=vh?H/2:clamp(ty,vh/2,H-vh/2);if(snap){cam.x=tx;cam.y=ty}else{cam.x+=(tx-cam.x)*.2;cam.y+=(ty-cam.y)*.2}}}
