// ═════════════ v189 (Kao): รอยแยกจักรวาล — at มหาจักรพรรดิผู้เหนือวิถีสวรรค์ (r31) a cosmic rift opens on the galaxy map.
// Inside: a sea of amber clouds; the boss is a colossal golden titan after Kao's reference (crown of dark spikes, six long pale arms,
// a burning orb in the chest, a body that tapers into a blade/trunk of light, a pillar of light through a cloud vortex).
// Victory fuses every galaxy and every star (incl. the origin star) into the player's inner world.
const UAR='รอยแยกจักรวาล',UAS='ทะเลเมฆสุดขอบจักรวาล',UAN='เทพค้ำฟ้าแห่งจักรวาล',UAG={W:120,H:150,C:{x:60,y:64},R:28,ST:{x:60,y:140}};
const uaOpenOK=()=>S&&S.p.r>=31&&S.GX&&!S.GX.uniF;
// ── the rift on the galaxy map
function uaRiftPos(){const G=S.GX;if(G.urp)return G.urp;let best=null,bs=-1e9;for(let x=60;x<=GXW-30;x+=6)for(let y=30;y<=GXH-30;y+=6){let m=1e9;for(const g of G.gals)m=Math.min(m,hyp(g.x-x,g.y-y));const sc=Math.min(m,26)*3-hyp(x-GXW/2,y-GXH/2)*.5;if(sc>bs){bs=sc;best={x,y}}}G.urp=best||{x:GXW/2,y:GXH/2};return G.urp}
{const _g=galMapScene;galMapScene=function(){const sc=_g.apply(this,arguments);try{if(uaOpenOK()){const p=uaRiftPos();sc.objs.push({k:'urift',x:p.x,y:p.y,r:6,mc:'#ffd890',lab:UAR,use:uaOpen,draw:uaRiftDraw})}}catch(e){console.error(e)}return sc}}
function uaRiftDraw(o,t){const z=TZ(),X=sx(o.x),Y=sy(o.y);ctx.save();ctx.globalCompositeOperation='lighter';glowDot(X,Y,z*12,'#ff9a4a',.22+.05*Math.sin(t*1.3));
 for(let i=0;i<16;i++){const r=z*(2+i*.55),a0=t*(.3+(i%4)*.08)+i*1.9;ctx.strokeStyle=['rgba(255,226,180,','rgba(255,170,100,','rgba(180,160,200,'][i%3]+(.22+.2*hash2(i,3))+')';ctx.lineWidth=z*(.25+hash2(i,5)*.5);ctx.beginPath();ctx.ellipse(X,Y-z*2,r,r*.34,0,a0,a0+1.4+hash2(i,9)*1.8);ctx.stroke()}
 const g=ctx.createLinearGradient(X-z*1.2,0,X+z*1.2,0);g.addColorStop(0,'rgba(255,230,180,0)');g.addColorStop(.5,'rgba(255,248,225,.85)');g.addColorStop(1,'rgba(255,230,180,0)');ctx.fillStyle=g;ctx.fillRect(X-z*1.2,Y-z*16,z*2.4,z*22);
 ctx.fillStyle='rgba(255,255,250,.9)';ctx.beginPath();ctx.moveTo(X,Y-z*7);ctx.lineTo(X+z*.5,Y-z*2);ctx.lineTo(X,Y+z*3);ctx.lineTo(X-z*.5,Y-z*2);ctx.fill();
 glowDot(X,Y-z*2.6,z*1.6,'#ff8a2a',.8);for(let i=0;i<8;i++){const p=(t*.4+i/8)%1;oaSpark(X+Math.sin(i*2.1+t)*z*4,Y+z*4-p*z*12,z*.3*(1-p),.8*(1-p))}
 ctx.restore();label('裂 '+UAR,o.x,o.y-8,'#ffe0a8',13,1)}
function uaOpen(){const[r,s]=rsOf(Lof(31,9));
 modal(headH('裂',UAR,'ใจกลางแดนดาราจักร · เปิดเฉพาะมหาจักรพรรดิผู้เหนือวิถีสวรรค์','#e0a050')+`<p>ม่านดาวฉีกขาดออกเป็นรอยยาว เบื้องหลังคือทะเลเมฆสีอำพันสุดขอบจักรวาล เสาแสงสายหนึ่งพุ่งทะลุเมฆลงมาไม่มีที่สิ้นสุด ร่างยักษ์สีทองที่มีแขนนับไม่ถ้วนค้ำมันไว้ราวกับเป็นแกนกลางของสรรพสิ่ง</p>
 <p class="note">ผู้พิทักษ์: ${UAN} · ${rName(r,s)} · หากชนะ ดาราจักรทั้งหมดและดวงดาวทุกดวงจะหลอมรวมเข้าสู่โลกภายในของท่าน</p>`+
 (S.p.r>=31?`<div class="bs"><button class="sbtn hot" data-a="uago">ก้าวเข้าสู่รอยแยก</button></div>`:`<p class="note">ต้องบรรลุ${REALM[31].n}</p>`))}
{const _ax=actX;actX=function(k,v,x){if(k==='uago'){uaGo();return true}if(k==='mxd'&&v==='ua'){uaGo(1);return true}return _ax.apply(this,arguments)}}
function uaGo(test){closeModal&&closeModal();if(!test&&!uaOpenOK())return;if(!S.GX)genGX();const ret=SC&&SC.kind==='galaxy'?{x:PL.x,y:PL.y+3}:(()=>{const p=uaRiftPos();return{x:p.x,y:p.y+7}})();
 loading(UAS,'ก้าวผ่านรอยแยกสู่ขอบจักรวาล...',()=>{const sc=uaScene(ret);setScene(sc,sc.start.x,sc.start.y);toast('เดินขึ้นสะพานเมฆสู่ใจกลาง','war')})}
// ── the arena: cloud island in an amber sky
function uaScene(ret){const{W,H,C,R:RR,ST}=UAG,sc=mkScene('dun',W,H);sc.ref={w:'g',x:ret.x,y:ret.y,L:Lof(31,9),kind:'rift',name:UAS,cs:9191,id:'urift'};sc.w='g';sc.ua=1;
 sc.orift={kind:'ufuse',id:'urift',name:UAS,L:Lof(31,9)};sc.oret={k:'galaxy',x:ret.x,y:ret.y};
 const t=sc.t,I=(x,y)=>y*W+x;t.fill(7);
 for(let y=2;y<H-2;y++)for(let x=2;x<W-2;x++){const d=hyp(x+.5-C.x,(y+.5-C.y)*1.05);if(d<RR)t[I(x,y)]=d<6?11:9}
 for(let y=Math.floor(C.y+RR-2);y<H-8;y++)for(let x=Math.floor(C.x-2);x<=C.x+1;x++)t[I(x,y)]=2;
 for(let y=H-14;y<H-2;y++)for(let x=Math.floor(C.x-7);x<=C.x+6;x++)if(hyp(x+.5-ST.x,y+.5-(ST.y-1))<5.6)t[I(x,y)]=9;
 for(let i=0;i<W*H;i++)sc.walk[i]=IWALK[t[i]];
 sc.pal={7:[232,160,104],9:[250,226,190],11:[246,214,176],2:[246,214,170],0:[120,80,60]};
 sc.start={x:ST.x,y:ST.y};sc.bossAt={x:C.x,y:C.y};sc.name=UAS;bakeInterior(sc);uaPaint(sc);
 sc.objs.push({k:'exit',x:ST.x,y:ST.y+4,r:1.3,portal:1});
 MXFT=4;const e=mkFoe(Lof(31,9),'MX',C.x,C.y,{boss:1,T:{n:UAN,sp:'man',hum:1,pal:['#f3c46e','#fff4dc'],hp:4,at:1.8,df:1.7,ua:1},name:UAN});MXFT=null;
 e.uaB=1;e.mhp*=30000;e.atk*=10;e.hp=e.mhp;e.uaW=0;e.stun=1e9;e.fsk=1e9;e.mxtg=15;e.dark=2;if(e.spd)e.spd*=.2;e.uaS=3;e.uaI=-1;e.uaR=[];sc.foes.push(e);return sc}
function uaPaint(sc){const{W,H,C,R:RR,ST}=UAG,c=sc.cv.getContext('2d'),T8=TS,CW=sc.cv.width,CH=sc.cv.height;let sd=91;const rr=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};c.save();
 let g=c.createLinearGradient(0,0,0,CH);g.addColorStop(0,'#5a4a5c');g.addColorStop(.25,'#c98a68');g.addColorStop(.55,'#f2ae74');g.addColorStop(1,'#e0875a');c.fillStyle=g;c.fillRect(0,0,CW,CH);
 const puff=(x,y,r,col,a)=>{const q=c.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,`rgba(${col},${a})`);q.addColorStop(.6,`rgba(${col},${a*.6})`);q.addColorStop(1,`rgba(${col},0)`);c.fillStyle=q;c.fillRect(x-r,y-r,r*2,r*2)};
 // far cloud sea: shadowed billows
 for(let i=0;i<520;i++){const x=rr()*CW,y=rr()*CH,r=(2+rr()*7)*T8,dark=y<CH*.2;puff(x+r*.25,y+r*.35,r,dark?'60,40,60':'130,70,50',.24);puff(x,y,r*.9,dark?'200,170,170':(rr()<.4?'255,236,210':'246,180,120'),.16+rr()*.12)}
 // the island of cloud
 const X=C.x*T8,Y=C.y*T8;puff(X,Y,RR*T8*1.25,'255,210,160',.3);
 for(let i=0;i<700;i++){const a=rr()*6.283,d=Math.sqrt(rr())*(RR+.5),x=X+Math.cos(a)*d*T8,y=Y+Math.sin(a)*d*T8/1.05,r=(1.4+rr()*3.2)*T8;puff(x+r*.2,y+r*.3,r,'170,110,80',.18);puff(x,y,r,rr()<.45?'255,242,222':rr()<.6?'250,214,168':'236,180,130',.42)}
 for(let y=(C.y+RR-3)*T8;y<(H-8)*T8;y+=T8*1.2){for(let k=0;k<3;k++){const r=(1.6+rr()*1.4)*T8;puff(C.x*T8+(rr()-.5)*4*T8,y,r,rr()<.5?'255,240,214':'236,190,140',.3)}}
 for(let i=0;i<90;i++){const a=rr()*6.283,d=Math.sqrt(rr())*6,r=(1.5+rr()*2.5)*T8;puff(ST.x*T8+Math.cos(a)*d*T8,(ST.y-1)*T8+Math.sin(a)*d*T8,r,rr()<.5?'255,242,220':'240,196,150',.22)}
 // golden rune circles where the pillar meets the clouds
 c.globalCompositeOperation='lighter';puff(X,Y,6*T8,'255,190,110',.1);
 for(const[r,a]of[[RR-2,.45],[19,.4],[12,.5],[6,.7]]){c.strokeStyle=`rgba(255,200,110,${a})`;c.lineWidth=2;c.beginPath();c.ellipse(X,Y,r*T8,r*T8/1.05,0,0,6.283);c.stroke();c.beginPath();for(let k=0;k<Math.round(r*4);k++){const q=k/(r*4)*6.283,l=k%4?.3:1;c.moveTo(X+Math.cos(q)*(r-.6)*T8,Y+Math.sin(q)*(r-.6)*T8/1.05);c.lineTo(X+Math.cos(q)*(r-l)*T8,Y+Math.sin(q)*(r-l)*T8/1.05)}c.stroke()}
 c.font=`${T8*1.6}px serif`;c.textAlign='center';c.textBaseline='middle';c.fillStyle='rgba(255,214,140,.55)';const gl='宇宙洪荒天地玄黃日月星辰萬象歸一';for(let i=0;i<gl.length;i++){const q=i/gl.length*6.283;c.fillText(gl[i],X+Math.cos(q)*15.5*T8,Y+Math.sin(q)*15.5*T8/1.05)}
 c.restore()}
// ── sky overlay + camera
function uaSky(t){ctx.save();ctx.setTransform(1,0,0,1,0,0);const W=ctx.canvas.width,H=ctx.canvas.height;
 const v=ctx.createRadialGradient(W/2,H*.5,Math.min(W,H)*.3,W/2,H*.5,Math.max(W,H)*.75);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(70,30,20,.45)');ctx.fillStyle=v;ctx.fillRect(0,0,W,H);
 ctx.globalCompositeOperation='lighter';const P=SC.uaP||(SC.uaP=[...Array(46)].map(()=>({x:Math.random(),y:Math.random(),v:.05+Math.random()*.12,l:.03+Math.random()*.08,p:Math.random()*9})));
 for(const m of P){m.y+=m.v*.016;if(m.y>1.1)m.y=-.1;const g=ctx.createLinearGradient(0,m.y*H-m.l*H,0,m.y*H);g.addColorStop(0,'rgba(255,240,210,0)');g.addColorStop(1,`rgba(255,244,220,${.35+.25*Math.sin(t*2+m.p)})`);ctx.fillStyle=g;ctx.fillRect(m.x*W,m.y*H-m.l*H,1.5,m.l*H)}
 ctx.restore()}
{const _n=nightFx;nightFx=function(t){_n.apply(this,arguments);if(!(SC&&SC.ua))return;const tf=ctx.getTransform();try{uaSky(t);uaTick(t)}catch(e){mxErr(e)}finally{ctx.setTransform(tf);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'}}}
let UAPUNCH=0;
{const _cc=clampCam;clampCam=function(snap){if(!(SC&&SC.ua))return _cc.apply(this,arguments);const D=window.__uaCam;if(D){cam.z=baseZ()*D.z;cam.x=D.x*TS;cam.y=D.y*TS;return}const{C}=UAG,d=hyp(C.x-PL.x,C.y-PL.y);if(d>44)return _cc.apply(this,arguments);const k=clamp((48-d)/18,0,1),z=baseZ()*(1-.58*k)*(1+.06*UAPUNCH);cam.z=z;
 const vw=cw/z,vh=ch/z,W=SC.W*TS,H=SC.H*TS;let tx=(PL.x+(C.x-PL.x)*.35*k)*TS,ty=(PL.y+(C.y-14-PL.y)*.62*k)*TS;tx=W<=vw?W/2:clamp(tx,vw/2,W-vw/2);ty=clamp(ty,Math.min(vh/2,(C.y-34)*TS),H-vh/2);if(snap){cam.x=tx;cam.y=ty}else{cam.x+=(tx-cam.x)*.15;cam.y+=(ty-cam.y)*.15}}}
// ── boss wake + AI
function uaBoss(){return SC&&SC.ua?SC.foes.find(e=>e.uaB&&!e.dead):null}
function uaTick(t){const e=uaBoss();if(!e)return;e.fsk=1e9;
 if(!e.uaW){if(hyp(PL.x-e.x,PL.y-e.y)<22){e.uaW=1;e.stun=0;e.aggro=true;e.uaS=2.5;banner(UAN,'แกนกลางแห่งจักรวาลลืมตาขึ้น แขนนับไม่ถ้วนยื่นออกจากทะเลเมฆ','#ffe0a8',3.6,1,1);shake(18);oaFlash(.9,'255,236,200');sparks(e.x,e.y-13,'#ffe6b0',100,1,10)}return}
 if(!e.uaH&&e.hp<e.mhp*.5){e.uaH=1;uaName(e,'แสงแห่งจักรวาลทวีคูณ');oaFlash(.7,'255,220,160');shake(14)}}
const UAK=['หัตถ์สรรพจักรวาล','เสาแสงกำเนิด','ดวงตะวันแกนกลาง','พายุเมฆหมุนวน','ดาราจักรหลอมรวม','จักรวาลหลอมเป็นหนึ่ง'];
{const _ai=foeAI;foeAI=function(e,dt){if(e.uaB&&!e.uaW)return;const r=_ai.apply(this,arguments);try{if(e.uaB&&!e.dead&&e.uaW){e.fsk=1e9;const B=SC.bossAt,d=hyp(e.x-B.x,e.y-B.y);if(d>3){e.x=B.x+(e.x-B.x)/d*3;e.y=B.y+(e.y-B.y)/d*3}
 e.uaS-=dt;if(e.uaS<=0&&hyp(PL.x-e.x,PL.y-e.y)<40){e.uaS=(3.6+Math.random()*1.6)*(e.uaH?.82:1);uaCast(e)}}}catch(err){mxErr(err)}return r}}
function uaCast(e,k){if(k==null){if(e.hp<e.mhp*.35&&((e.uaU=(e.uaU||0)+1)%3===1))k=5;else k=e.uaI=((e.uaI||0)+1)%5}if(k===5)e.uaS=Math.max(e.uaS||0,7);e.uaCK={k,t:performance.now()/1000};uaName(e,UAK[k]);[uaHands,uaPillars,uaSun,uaStorm,uaGalaxies,uaUlt][k](e)}
function uaName(e,n){floatTxt(e.x,e.y-30,n+'!','#ffe6b0');fxAdd({layer:'s',T:1.9,x:e.x,y:e.y,draw(f,p){const a=p<.15?p/.15:p>.7?(1-p)/.3:1;ctx.save();ctx.setTransform(1,0,0,1,0,0);const W=ctx.canvas.width,H=ctx.canvas.height,fs=Math.round(Math.min(W*.045,H*.06));ctx.globalAlpha=Math.max(0,a);ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=`bold ${fs}px serif`;ctx.fillStyle='rgba(60,30,10,.55)';ctx.fillText(n,W/2+2,H*.16+3);ctx.fillStyle='#fffaf0';ctx.fillText(n,W/2,H*.16);ctx.font=`${Math.round(fs*.38)}px serif`;ctx.fillStyle='#ffc070';ctx.fillText('— '+UAN+' —',W/2,H*.16+fs*.95);ctx.restore()}})}
const uaOK=e=>SC&&SC.ua&&!e.dead;
const UAORB=13,uaOrb=e=>({x:e.x,y:e.y-UAORB});
function uaTele(x,y,r,T,col,lab){fxAdd({layer:'g',T,x,y,draw(f,p){const z=TZ(),X=sx(f.x),Y=sy(f.y);ctx.save();ctx.globalCompositeOperation='lighter';ctx.fillStyle=`rgba(${col},${.08+.18*p})`;ctx.beginPath();ctx.ellipse(X,Y,z*r,z*r*.5,0,0,6.283);ctx.fill();ctx.strokeStyle=`rgba(${col},${.5+.4*Math.sin(p*20)})`;ctx.lineWidth=2;ctx.stroke();ctx.beginPath();ctx.ellipse(X,Y,z*r*p,z*r*.5*p,0,0,6.283);ctx.stroke();oaRune(X,Y,z*r*.8,.5,f.t*.8,.5*p,`rgba(${col},1)`,8);ctx.restore()}})}
// 0: six arms stretch out and slam the clouds around the player
function uaHands(e){shake(5);const order=[0,1,2,3,4,5].sort(()=>Math.random()-.5);order.forEach((i,n)=>{setTimeout(()=>{if(!uaOK(e))return;const tx=PL.x+(PL.vx||0)*.3+(Math.random()-.5)*2.2,ty=PL.y+(PL.vy||0)*.3+(Math.random()-.5)*1.6;e.uaR[i]={x:tx,y:ty,t0:performance.now()/1000,T:1.5,hit:.8};uaTele(tx,ty,3.2,.8,'255,214,140');
  setTimeout(()=>{if(!uaOK(e))return;shake(9);UAPUNCH=1;shock(tx,ty,'#fff1d0',4.2,.5,0,6);shock(tx,ty,'#ffb860',6,.7,.05,4);sparks(tx,ty,'#ffe6b0',40,1,7);uaDust(tx,ty,3.4);if(hyp(PL.x-tx,PL.y-ty)<3.2)hurtMe(e,1.6)},800)},n*380)})}
function uaDust(x,y,r){fxAdd({layer:'g',T:1.2,x,y,draw(f,p){const z=TZ(),X=sx(f.x),Y=sy(f.y);ctx.save();for(let i=0;i<10;i++){const a=i/10*6.283+hash2(i,2),d=z*r*(.4+p*.9),rr=z*(1+p*1.6);const g=ctx.createRadialGradient(X+Math.cos(a)*d,Y+Math.sin(a)*d*.5,0,X+Math.cos(a)*d,Y+Math.sin(a)*d*.5,rr);g.addColorStop(0,`rgba(255,240,215,${.55*(1-p)})`);g.addColorStop(1,'rgba(255,220,180,0)');ctx.fillStyle=g;ctx.fillRect(X+Math.cos(a)*d-rr,Y+Math.sin(a)*d*.5-rr,rr*2,rr*2)}ctx.restore()}})}
// 1: pillars of genesis light fall from the vortex, then one colossal pillar on the player
function uaBeam(x,y,r,T0,big,e,m){uaTele(x,y,r,T0,'255,226,170');setTimeout(()=>{if(!uaOK(e))return;shake(big?16:6);if(big){UAPUNCH=1;oaFlash(.55,'255,240,210')}shock(x,y,'#fff6dc',r*1.5,.5,0,6);sparks(x,y,'#fff1d0',big?80:26,1,big?10:6);uaDust(x,y,r);if(hyp(PL.x-x,PL.y-y)<r)hurtMe(e,m);
  fxAdd({layer:'s',T:big?1:.65,x,y,draw(f,p){const z=TZ(),X=sx(f.x),Y=sy(f.y),w=z*r*(big?1.1:.8)*(1-p*.6),a=1-p;ctx.save();ctx.globalCompositeOperation='lighter';for(const[k,al]of[[1.6,.25],[1,.5],[.35,1]]){const g=ctx.createLinearGradient(X-w*k,0,X+w*k,0);g.addColorStop(0,'rgba(255,220,160,0)');g.addColorStop(.5,`rgba(255,250,235,${al*a})`);g.addColorStop(1,'rgba(255,220,160,0)');ctx.fillStyle=g;ctx.fillRect(X-w*k,Y-z*70,w*2*k,z*70)}glowDot(X,Y,z*r*1.6,'#fff1d0',.8*a);ctx.restore()}})},T0*1000)}
function uaPillars(e){shake(6);for(let i=0;i<9;i++){const a=Math.random()*6.283,d=3+Math.random()*16,x=clamp(PL.x+Math.cos(a)*d,UAG.C.x-26,UAG.C.x+26),y=clamp(PL.y+Math.sin(a)*d,UAG.C.y-25,UAG.C.y+25);setTimeout(()=>{if(uaOK(e))uaBeam(x,y,2.6,1,0,e,1.4)},i*140)}
 setTimeout(()=>{if(!uaOK(e))return;uaBeam(PL.x,PL.y,5,1.4,1,e,2.2)},1500)}
// 2: the chest sun charges and fires a sweeping beam along the ground
function uaSun(e){const O=uaOrb(e);let a=Math.atan2(PL.y-e.y,PL.x-e.x),hit=0;const T=2.5;e.uaSunT=performance.now()/1000;
 fxAdd({layer:'s',T,x:e.x,y:e.y,draw(f,p){const t=f.t,z=TZ(),OX=sx(e.x),OY=sy(e.y-UAORB);ctx.save();ctx.globalCompositeOperation='lighter';
  if(t<1.1){const q=t/1.1;glowDot(OX,OY,z*(2+q*5),'#ff9a3a',.5+q*.4);for(let i=0;i<14;i++){const an=i/14*6.283+t*2,d=z*(9*(1-((t*1.6+i/14)%1)));oaSpark(OX+Math.cos(an)*d,OY+Math.sin(an)*d,z*.35,.9)}ctx.restore();return}
  if(t<1.15&&!f.b){f.b=1;shake(14);UAPUNCH=1;oaFlash(.5,'255,200,140')}
  const q=(t-1.1)/(T-1.1),aa=a+Math.sin(q*3.14)*.35*(f.dir||(f.dir=Math.random()<.5?-1:1)),L=46,ex=e.x+Math.cos(aa)*L,ey=e.y+Math.sin(aa)*L,al=q>.8?(1-q)/.2:1;
  for(const[w,c]of[[3.2,'255,140,60,.25'],[1.9,'255,200,120,.5'],[.8,'255,252,240,.95']]){ctx.strokeStyle=`rgba(${c.split(',').slice(0,3).join(',')},${c.split(',')[3]*al})`;ctx.lineWidth=z*w;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(OX,OY);ctx.quadraticCurveTo(sx(e.x+Math.cos(aa)*6),sy(e.y+Math.sin(aa)*6),sx(ex),sy(ey));ctx.stroke()}
  glowDot(OX,OY,z*5,'#ffb060',.9*al);for(let k=0;k<6;k++){const d=6+((t*30+k*7)%40);glowDot(sx(e.x+Math.cos(aa)*d),sy(e.y+Math.sin(aa)*d),z*1.4,'#fff1d0',.6*al)}
  if(!hit&&q<.9&&segD(PL.x,PL.y,e.x+Math.cos(aa)*4,e.y+Math.sin(aa)*4,ex,ey)<1.6){hit=1;hurtMe(e,2.6);floatTxt(PL.x,PL.y-2,'ถูกแผดเผา!','#ffb060')}ctx.restore()}})}
// 3: the cloud vortex descends — three spiral arms of cloud blades sweep outward
function uaStorm(e){const T=3,c0=Math.random()*6.283;let hit=0;shake(6);
 fxAdd({layer:'s',T,x:e.x,y:e.y,draw(f,p){const t=f.t,z=TZ();ctx.save();for(let arm=0;arm<3;arm++)for(let k=0;k<16;k++){const s=t*.9-k*.05;if(s<0)continue;const d=2+s*14+k*.25,an=c0+arm*2.094+t*1.6+k*.09,x=e.x+Math.cos(an)*d,y=e.y+Math.sin(an)*d*.95,X=sx(x),Y=sy(y),r=z*(1.1+k*.06),al=Math.min(1,(T-t)/.5);
   const g=ctx.createRadialGradient(X,Y,0,X,Y,r*1.6);g.addColorStop(0,`rgba(255,246,228,${.8*al})`);g.addColorStop(.6,`rgba(240,200,150,${.4*al})`);g.addColorStop(1,'rgba(200,140,100,0)');ctx.fillStyle=g;ctx.fillRect(X-r*1.6,Y-r*1.6,r*3.2,r*3.2);
   if(k%4===0){ctx.globalCompositeOperation='lighter';ctx.strokeStyle=`rgba(255,210,130,${.7*al})`;ctx.lineWidth=z*.18;ctx.beginPath();ctx.arc(sx(e.x),sy(e.y),z*d,an-.3,an+.05);ctx.stroke();ctx.globalCompositeOperation='source-over'}
   if(!hit&&t>.3&&t<T-.4&&hyp(PL.x-x,PL.y-y)<1.5){hit=1;hurtMe(e,1.6);PL.slow=1;floatTxt(PL.x,PL.y-2,'ถูกพายุเมฆ!','#ffe6b0')}}ctx.restore()}})}
// 4: five spiral galaxies gather around the player and collapse into one point
function uaGalaxies(e){const cx=PL.x,cy=PL.y,T=2.1,N=5,a0=Math.random()*6.283;uaTele(cx,cy,4.5,T,'210,170,255');
 fxAdd({layer:'s',T:T+.2,x:cx,y:cy,draw(f,p){const t=f.t,z=TZ(),q=Math.min(1,t/T),qq=q*q;ctx.save();ctx.globalCompositeOperation='lighter';
  for(let i=0;i<N;i++){const an=a0+i/N*6.283+q*2.4,d=12*(1-qq),X=sx(cx+Math.cos(an)*d),Y=sy(cy+Math.sin(an)*d*.9)-z*2*(1-q);ctx.save();ctx.translate(X,Y);ctx.scale(1,.5);ctx.rotate(t*3+i);
   for(let s=0;s<2;s++){ctx.strokeStyle=['rgba(200,170,255,.7)','rgba(255,220,170,.7)'][(i+s)%2];ctx.lineWidth=z*.3;ctx.beginPath();for(let k=0;k<30;k++){const r=z*(.2+k*.11),b=s*3.14+k*.28;k?ctx.lineTo(Math.cos(b)*r,Math.sin(b)*r):ctx.moveTo(Math.cos(b)*r,Math.sin(b)*r)}ctx.stroke()}glowDot(0,0,z*1.2,'#fff4e0',.9);ctx.restore()}
  if(t>=T&&!f.b){f.b=1;shake(18);UAPUNCH=1;oaFlash(.5,'230,200,255');shock(cx,cy,'#ffffff',6,.6,0,7);shock(cx,cy,'#c8a0ff',9,.8,.05,5);sparks(cx,cy,'#e8d0ff',90,1,10);if(hyp(PL.x-cx,PL.y-cy)<4.5)hurtMe(e,2.4)}ctx.restore()}})}
// 5: ultimate — the universe folds into the chest sun; only the shelter of the light pillar is safe
function uaUlt(e){const T=4.6,B=SC.bossAt,SR=6.5;shake(10);oaFlash(.6,'255,236,200');banner('จักรวาลหลอมเป็นหนึ่ง','หลบเข้าใต้เสาแสงใจกลาง!','#ffe0a8',3,1,1);
 fxAdd({layer:'g',T,x:B.x,y:B.y,draw(f,p){const z=TZ(),X=sx(B.x),Y=sy(B.y);ctx.save();ctx.globalCompositeOperation='lighter';ctx.fillStyle=`rgba(255,240,200,${.12+.12*Math.sin(f.t*8)})`;ctx.beginPath();ctx.ellipse(X,Y,z*SR,z*SR*.5,0,0,6.283);ctx.fill();ctx.strokeStyle='rgba(255,250,230,.9)';ctx.lineWidth=3;ctx.stroke();
  ctx.fillStyle=`rgba(255,110,60,${.05+.12*p})`;ctx.beginPath();ctx.ellipse(X,Y,z*28,z*14,0,0,6.283);ctx.ellipse(X,Y,z*SR,z*SR*.5,0,0,6.283,true);ctx.fill('evenodd');oaRune(X,Y,z*26,.5,-f.t*.3,.6,'rgba(255,170,90,1)',24);ctx.restore()}});
 fxAdd({layer:'s',T,x:B.x,y:B.y,draw(f,p){const t=f.t;ctx.save();ctx.setTransform(1,0,0,1,0,0);const W=ctx.canvas.width,H=ctx.canvas.height,OX=W/2,OY=H*.3;ctx.globalCompositeOperation='source-over';ctx.fillStyle=`rgba(20,8,10,${Math.min(.45,t*.3)*(p>.9?(1-p)*10:1)})`;ctx.fillRect(0,0,W,H);ctx.globalCompositeOperation='lighter';
  for(let i=0;i<22;i++){const an=i*2.39+t*(.4+.02*i),d=Math.max(0,1-((t/T)*1.15+hash2(i,4)*.25))*Math.max(W,H)*.7,x=OX+Math.cos(an)*d,y=OY+Math.sin(an)*d*.6,s=Math.max(W,H)*.012*(1+hash2(i,7));if(d<=0)continue;ctx.save();ctx.translate(x,y);ctx.scale(1,.5);ctx.rotate(t*2+i);ctx.strokeStyle=['rgba(255,220,170,.6)','rgba(200,170,255,.6)','rgba(160,200,255,.6)'][i%3];ctx.lineWidth=2;for(let sgn=0;sgn<2;sgn++){ctx.beginPath();for(let k=0;k<24;k++){const r=s*(.1+k*.06),b=sgn*3.14+k*.3;k?ctx.lineTo(Math.cos(b)*r,Math.sin(b)*r):ctx.moveTo(Math.cos(b)*r,Math.sin(b)*r)}ctx.stroke()}ctx.fillStyle='rgba(255,250,235,.9)';ctx.beginPath();ctx.arc(0,0,s*.12,0,6.283);ctx.fill();ctx.restore()}ctx.restore()}});
 setTimeout(()=>{if(!uaOK(e))return;shake(30);UAPUNCH=1;oaFlash(.55,'255,236,210');shock(B.x,B.y,'#ffd890',24,1.1,0,7);shock(B.x,B.y,'#ff9a40',32,1.4,.1,6);sparks(B.x,B.y-8,'#fff1d0',90,1,16);if(hyp(PL.x-B.x,PL.y-B.y)>SR)hurtMe(e,2.8);else floatTxt(PL.x,PL.y-2,'เสาแสงคุ้มกัน','#fff4d0')},T*1000)}
// ── victory: every galaxy and every star is fused
function uaFuseAll(){const G=S.GX;if(!G)return 0;let n=0;for(const g of G.gals){if(g.our)G.ourFused=1;else g.fused=1;n+=galStarsFuse(g)||0}G.oh.found=1;G.oh.fused=1;if(G.ostar){G.ostar.lord=1;G.ostar.own=1}G.uniF=1;S.gmap=1;return n}
{const _f=galFuseFix;galFuseFix=function(){try{if(S&&S.GX&&S.GX.uniF)uaFuseAll()}catch(e){}return _f.apply(this,arguments)}}
{const _bd=bossDown;bossDown=function(e){if(!(SC&&SC.ua&&e.uaB))return _bd(e);const n=uaFuseAll(),ng=S.GX?S.GX.gals.length:0;
 const got=[];for(let i=0;i<3;i++){try{const it=mkItem(15,['wpn','arm','acc'][i]);it.pot=5;S.inv.push(it);got.push(it.n)}catch(x){}}try{const D=dkS();D.osh=(D.osh|0)+30;got.push('ผลึกทมิฬต้นกำเนิด ×30')}catch(x){}
 banner('หลอมจักรวาล',`ดาราจักร ${ng} แห่งและดวงดาวทุกดวงหลอมรวมเป็นหนึ่งเดียวกับท่าน`,'#ffe0a8',5,1);log(`ปราบ${UAN} · หลอมรวมจักรวาล: ดาราจักรทั้ง ${ng} แห่งและดวงดาว${n?` ${n} ดวงที่เหลือ`:'ทุกดวง'}กลายเป็นของท่าน · ได้รับ ${got.join(', ')}`,'gold');
 oaFlash(1,'255,246,230');pillar(e.x,e.y,'#fff1d0',3,2);sparks(e.x,e.y-12,'#fff1d0',160,1,14);shake(26);for(let i=0;i<8;i++)setTimeout(()=>{if(SC&&SC.ua)sparks(PL.x,PL.y,'#ffe6b0',30,1,6)},i*250);
 const c=nearWalk(SC,e.x,e.y+3);SC.items.push({k:'chest',x:c.x,y:c.y});const p=nearWalk(SC,e.x+3,e.y+5);SC.objs.push({k:'exit',x:p.x,y:p.y,r:1.3,portal:1});PS=pst();dirty=1;save()}}
// ── boss look: pre-rendered titan body + live vortex, light pillar, six pale arms, chest sun
let UASPR=null;const UAU=36;
function uaSprite(){if(UASPR)return UASPR;const U=UAU,W=U*26,H=U*31,OX=W/2,OY=H-8,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');let sd=7;const rr=()=>{sd=(sd*16807)%2147483647;return sd/2147483647},P=(x,y)=>[OX+x*U,OY+y*U];
 const pick=()=>{const q=rr();return q<.3?'255,244,220':q<.62?'243,196,110':q<.86?'215,145,63':q<.97?'140,88,40':'46,26,16'};
 const strand=(x0,y0,cx,cy,x1,y1,w,col,a)=>{g.strokeStyle=`rgba(${col},${a})`;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(...P(x0,y0));g.quadraticCurveTo(...P(cx,cy),...P(x1,y1));g.stroke()};
 const twig=(x,y,a,l,w,d)=>{const x1=x+Math.cos(a)*l,y1=y+Math.sin(a)*l;g.strokeStyle='#4a2a14';g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(...P(x,y));g.quadraticCurveTo(...P((x+x1)/2+(rr()-.5)*.3,(y+y1)/2+(rr()-.5)*.3),...P(x1,y1));g.stroke();if(d>0)for(let k=0;k<2;k++)twig(x+(x1-x)*(.5+rr()*.4),y+(y1-y)*(.5+rr()*.4),a+(rr()-.5)*1.3,l*.5,w*.6,d-1)};
 const rib=(x0,y0,c1x,c1y,c2x,c2y,x1,y1,w,ca,cb,hl)=>{const N=22,pt=[];for(let j=0;j<=N;j++){const q=j/N,u=1-q,x=u*u*u*x0+3*u*u*q*c1x+3*u*q*q*c2x+q*q*q*x1,y=u*u*u*y0+3*u*u*q*c1y+3*u*q*q*c2y+q*q*q*y1;pt.push([x,y,w*Math.pow(Math.sin(Math.min(1,q*1.6+.12)*Math.PI*.5),.8)*(1-q*.92)])}
  const side=(sg)=>pt.map((p,j)=>{const a=pt[Math.min(N,j+1)],b=pt[Math.max(0,j-1)],an=Math.atan2(a[1]-b[1],a[0]-b[0]);return P(p[0]-Math.sin(an)*p[2]*sg,p[1]+Math.cos(an)*p[2]*sg)});
  const A=side(1),B=side(-1).reverse(),gg=g.createLinearGradient(...P(x0,y0),...P(x1,y1));gg.addColorStop(0,ca);gg.addColorStop(1,cb);g.fillStyle=gg;g.beginPath();g.moveTo(...A[0]);for(const p of A)g.lineTo(...p);for(const p of B)g.lineTo(...p);g.fill();
  if(hl){g.strokeStyle=hl;g.lineWidth=Math.max(1,w*U*.18);g.lineCap='round';g.beginPath();pt.forEach((p,j)=>{if(j>N*.85)return;const q=P(p[0],p[1]-p[2]*.4);j?g.lineTo(...q):g.moveTo(...q)});g.stroke()}};
 const GC=['#fff3d8','#f8d79a','#efc070','#d99a48','#b87530'],gc=()=>GC[Math.floor(rr()*GC.length)];
 // trunk / blade of light with flowing sheath
 let gr=g.createLinearGradient(0,OY,0,OY-13*U);gr.addColorStop(0,'rgba(255,255,245,.15)');gr.addColorStop(.35,'rgba(255,248,226,.95)');gr.addColorStop(1,'#f0c47a');g.fillStyle=gr;g.beginPath();g.moveTo(...P(-.05,0));g.quadraticCurveTo(...P(-.45,-6),...P(-1.7,-13));g.lineTo(...P(1.7,-13));g.quadraticCurveTo(...P(.45,-6),...P(.05,0));g.fill();
 for(let i=0;i<18;i++){const s=i%2?1:-1,y0=-13+rr()*.6,x0=s*(.2+rr()*1.3);rib(x0,y0,x0*.9,y0+2.5,s*(.3+rr()*.4),-6-rr()*2,s*rr()*.15,-1-rr()*4,.18+rr()*.25,gc(),'rgba(255,240,210,0)','rgba(255,255,245,.6)')}
 g.globalCompositeOperation='lighter';gr=g.createLinearGradient(...P(-.35,0),...P(.35,0));gr.addColorStop(0,'rgba(255,250,230,0)');gr.addColorStop(.5,'rgba(255,255,250,.95)');gr.addColorStop(1,'rgba(255,250,230,0)');g.fillStyle=gr;g.beginPath();g.moveTo(...P(0,0));g.lineTo(...P(-.4,-13));g.lineTo(...P(.4,-13));g.fill();g.globalCompositeOperation='source-over';
 for(let i=0;i<10;i++){const s=i%2?1:-1,h=6+rr()*6.5,ex=s*(.06+1.6*Math.pow(h/13,1.6));twig(ex,-h,s>0?(rr()*.7):(3.14-rr()*.7),.6+rr()*1.4,1.5+rr()*2,1)}
 // lower flames hanging beside the trunk (the "guard" under the chest sun)
 for(let i=0;i<16;i++){const s=i%2?1:-1,x0=s*(.6+rr()*1.2),y0=-12.6-rr()*1.2;rib(x0,y0,s*(1.6+rr()*1.5),y0+.6,s*(2.5+rr()*2),y0+1.5+rr()*2,s*(2.2+rr()*2.6),y0+3+rr()*3,.3+rr()*.3,'#f6d290','#8a5424','rgba(255,248,226,.55)')}
 // torso: sculpted flowing ribbons of molten gold
 gr=g.createRadialGradient(...P(0,-18),U*.5,...P(0,-18),U*7.5);gr.addColorStop(0,'rgba(255,240,200,1)');gr.addColorStop(.5,'rgba(236,182,96,.95)');gr.addColorStop(1,'rgba(170,104,46,0)');g.fillStyle=gr;g.beginPath();g.moveTo(...P(-1.6,-12.8));g.bezierCurveTo(...P(-3.2,-15),...P(-6.5,-17.5),...P(-8.5,-20.2));g.bezierCurveTo(...P(-6.5,-21.6),...P(-3.8,-22),...P(-2,-23.3));g.lineTo(...P(2,-23.3));g.bezierCurveTo(...P(3.8,-22),...P(6.5,-21.6),...P(8.5,-20.2));g.bezierCurveTo(...P(6.5,-17.5),...P(3.2,-15),...P(1.6,-12.8));g.fill();
 const sweep=(n,yA,yB,xr,lift,wr,dark)=>{for(let i=0;i<n;i++){const s=i%2?1:-1,y0=yA+(yB-yA)*rr(),x0=s*rr()*.6,x1=s*(xr[0]+rr()*(xr[1]-xr[0])),y1=y0-lift[0]-rr()*(lift[1]-lift[0]);const dk=rr()<dark;rib(x0,y0,s*Math.abs(x1)*.35,y0+.6,s*Math.abs(x1)*.75,y1+1.2,x1,y1,wr[0]+rr()*(wr[1]-wr[0]),dk?'#6a4220':gc(),dk?'rgba(60,36,18,.5)':['#c07a34','#a8642a','#d8944a'][i%3],dk?null:'rgba(255,252,236,.7)')}};
 sweep(36,-13.2,-17,[2,5.5],[1.5,4],[.5,1.1],.2);sweep(42,-16,-20.5,[4,8.5],[1,3.5],[.55,1.2],.16);sweep(36,-19.5,-21.8,[7,11.5],[.5,3],[.45,1],.14);
 for(let i=0;i<22;i++){const s=i%2?1:-1,y0=-21-rr()*1.6;rib(s*rr()*.5,y0,s*1.2,y0-1.5,s*2.2,y0-2.5,s*(2.2+rr()*2.4),y0-2.5-rr()*2.5,.4+rr()*.4,gc(),'#b06a2c','rgba(255,252,236,.7)')}
 // spine: bright core with a dark cleft
 g.globalCompositeOperation='lighter';gr=g.createLinearGradient(...P(-1,0),...P(1,0));gr.addColorStop(0,'rgba(255,240,200,0)');gr.addColorStop(.5,'rgba(255,248,226,.45)');gr.addColorStop(1,'rgba(255,240,200,0)');g.fillStyle=gr;g.fillRect(...P(-1,-22.5),2*U,9.5*U);g.globalCompositeOperation='source-over';
 for(const s of[-1,1]){strand(s*.18,-13.2,s*.45,-17.5,s*.3,-21.6,U*.06,'40,22,12',.9);rib(s*.5,-13.6,s*1.3,-15.5,s*1.4,-18.5,s*.9,-21.2,.16,'#3a2010','rgba(40,22,10,.2)')}
 for(let i=0;i<6;i++){const s=i%2?1:-1;twig(s*(1+rr()*2),-(15+rr()*5),s>0?-(.3+rr()*.7):-(3.14-.3-rr()*.7),.8+rr()*1.4,1.5+rr()*1.5,1)}
 // head: dark hood with a crown of black spikes
 const HX=0,HY=-24;gr=g.createRadialGradient(...P(HX,HY+.4),U*.2,...P(HX,HY),U*1.8);gr.addColorStop(0,'#5a3a20');gr.addColorStop(.5,'#2a1a0e');gr.addColorStop(1,'#140c08');g.fillStyle=gr;g.beginPath();g.ellipse(...P(HX,HY),U*1.05,U*1.7,0,0,6.283);g.fill();
 for(let i=0;i<13;i++){const q=i/12,a=-Math.PI*(.92-q*.84),L=(i===6?5.4:2.2+3*Math.sin(q*3.14)*(.6+rr()*.5)),bx=HX+Math.cos(a)*.9,by=HY-.6+Math.sin(a)*1.1,tx=HX+Math.cos(a)*(.9+L),ty=HY-.6+Math.sin(a)*(1.1+L),nx=-Math.sin(a)*.32,ny=Math.cos(a)*.32;
  g.fillStyle='#1e120a';g.beginPath();g.moveTo(...P(bx+nx,by+ny));g.quadraticCurveTo(...P((bx+tx)/2+nx*.4,(by+ty)/2+ny*.4-.3),...P(tx,ty));g.quadraticCurveTo(...P((bx+tx)/2-nx*.4,(by+ty)/2-ny*.4-.3),...P(bx-nx,by-ny));g.fill();g.strokeStyle='rgba(240,190,110,.55)';g.lineWidth=1.5;g.stroke()}
 g.fillStyle='#120a06';g.beginPath();g.ellipse(...P(HX,HY-.2),U*.7,U*1.2,0,0,6.283);g.fill();
 for(let i=0;i<40;i++){const s=rr()<.5?-1:1;strand(s*(.3+rr()*.6),-22.4-rr()*.6,s*(1.2+rr()),-(22.6+rr()*1.2),s*(1.8+rr()*2.5),-(21.5+rr()*2),1+rr()*2.5,pick(),.6)}
 {const o=document.createElement('canvas');o.width=W;o.height=H;const og=o.getContext('2d');for(const[dx,dy]of[[-4,0],[4,0],[0,-4],[0,4],[-3,-3],[3,3],[-3,3],[3,-3]])og.drawImage(c,dx,dy);og.globalCompositeOperation='source-in';og.fillStyle='rgba(70,36,14,.85)';og.fillRect(0,0,W,H);og.globalCompositeOperation='source-over';og.drawImage(c,0,0);g.clearRect(0,0,W,H);g.drawImage(o,0,0)}
 {const q=document.createElement('canvas');q.width=W/8;q.height=H/8;const qg=q.getContext('2d');qg.drawImage(c,0,0,q.width,q.height);const q2=document.createElement('canvas');q2.width=W/3;q2.height=H/3;const q2g=q2.getContext('2d');q2g.imageSmoothingEnabled=true;q2g.drawImage(q,0,0,q2.width,q2.height);g.globalCompositeOperation='lighter';g.globalAlpha=.2;g.drawImage(q2,0,0,W,H);g.globalAlpha=1;g.globalCompositeOperation='source-over'}
 return UASPR={c,W,H,OX,OY,U}}
const UAARM=[{s:[-3.6,-21],h:[-13,-27]},{s:[3.6,-21],h:[13,-27]},{s:[-4.6,-19.6],h:[-15.5,-19.5]},{s:[4.6,-19.6],h:[15.5,-19.5]},{s:[-3.4,-17.6],h:[-12.5,-12]},{s:[3.4,-17.6],h:[12.5,-12]}];
function uaArmDraw(X,Y,z,sx0,sy0,hx,hy,side,t,i){const dx=hx-sx0,dy=hy-sy0,L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L,bd=Math.min(3.2,L*.2)*(dy<0?1:-1)*(side<0?1:-1),cx=(sx0+hx)/2+nx*bd,cy=(sy0+hy)/2+ny*bd-.8;
 const N=18,pts=[];for(let j=0;j<=N;j++){const q=j/N,u=1-q,x=u*u*sx0+2*u*q*cx+q*q*hx,y=u*u*sy0+2*u*q*cy+q*q*hy;pts.push([X+x*z,Y+y*z,z*(.5*(1-q)+.15*q+.1*Math.sin(q*3.14*2)*(q<.5?1:0))])}
 const rib=(o,fill)=>{ctx.fillStyle=fill;ctx.beginPath();for(let j=0;j<=N;j++){const a=pts[Math.min(N,j+1)],b=pts[Math.max(0,j-1)],ang=Math.atan2(a[1]-b[1],a[0]-b[0]),w=pts[j][2]+o;const x=pts[j][0]-Math.sin(ang)*w,y=pts[j][1]+Math.cos(ang)*w;j?ctx.lineTo(x,y):ctx.moveTo(x,y)}for(let j=N;j>=0;j--){const a=pts[Math.min(N,j+1)],b=pts[Math.max(0,j-1)],ang=Math.atan2(a[1]-b[1],a[0]-b[0]),w=pts[j][2]+o;ctx.lineTo(pts[j][0]+Math.sin(ang)*w,pts[j][1]-Math.cos(ang)*w)}ctx.fill()};
 rib(z*.12,'rgba(110,74,40,.9)');const g=ctx.createLinearGradient(X+sx0*z,Y+sy0*z,X+hx*z,Y+hy*z);g.addColorStop(0,'#e8c890');g.addColorStop(.35,'#efe4cf');g.addColorStop(1,'#f6efe2');rib(0,g);
 ctx.strokeStyle='rgba(255,252,240,.8)';ctx.lineWidth=z*.1;ctx.lineCap='round';ctx.beginPath();for(let j=2;j<=N;j++){const p=pts[j];j>2?ctx.lineTo(p[0],p[1]-p[2]*.45):ctx.moveTo(p[0],p[1]-p[2]*.45)}ctx.stroke();
 ctx.strokeStyle='rgba(120,84,50,.45)';ctx.lineWidth=z*.07;for(const q of[.45,.48]){const p=pts[Math.round(q*N)];ctx.beginPath();ctx.arc(p[0],p[1],p[2]*.9,0,3.14);ctx.stroke()}
 const H=pts[N],E=pts[N-3],a=Math.atan2(H[1]-E[1],H[0]-E[0]),sp=.55+.25*Math.sin(t*1.6+i);ctx.fillStyle='#f3ebdc';ctx.beginPath();ctx.ellipse(H[0],H[1],z*.5,z*.34,a,0,6.283);ctx.fill();ctx.lineCap='round';
 for(let f=0;f<5;f++){const fa=a+(f-2)*sp*.42+(f===0?-.4*side:0),l=z*(f===0?.85:f===4?1.05:1.45),mx=H[0]+Math.cos(fa)*l*.55,my=H[1]+Math.sin(fa)*l*.55,fb=fa+(side<0?-.4:.4)*(.6+.4*Math.sin(t+f));ctx.strokeStyle='rgba(110,74,40,.8)';ctx.lineWidth=z*.2;ctx.beginPath();ctx.moveTo(H[0],H[1]);ctx.lineTo(mx,my);ctx.lineTo(mx+Math.cos(fb)*l*.5,my+Math.sin(fb)*l*.5);ctx.stroke();ctx.strokeStyle='#f3ebdc';ctx.lineWidth=z*.13;ctx.stroke()}}
function uaDraw(e,t){const z=TZ(),X=sx(e.x),Y0=sy(e.y),bob=Math.sin(t*.7)*.3,Y=Y0+bob*z,P=uaSprite(),k=z/P.U,now=performance.now()/1000;UAPUNCH=Math.max(0,UAPUNCH-.03);
 ctx.save();
 // cloud vortex behind the titan
 const VY=Y-z*25;ctx.globalCompositeOperation='source-over';{const bg=ctx.createRadialGradient(X,Y-z*20,z*2,X,Y-z*20,z*20);bg.addColorStop(0,'rgba(60,40,52,.55)');bg.addColorStop(.6,'rgba(80,56,66,.3)');bg.addColorStop(1,'rgba(80,56,66,0)');ctx.fillStyle=bg;ctx.beginPath();ctx.ellipse(X,Y-z*20,z*24,z*14,0,0,6.283);ctx.fill()}for(let i=0;i<38;i++){const r=z*(4+i*.62),sp=(.1+(i%5)*.025),a0=t*sp+i*1.7,len=1.6+hash2(i,3)*2.4,col=i>28?'80,90,120':['250,232,204','96,100,130','190,140,100','140,110,110','255,206,150'][i%5];ctx.strokeStyle=`rgba(${col},${.18+.24*hash2(i,6)})`;ctx.lineWidth=z*(1+hash2(i,8)*2.2);ctx.beginPath();ctx.ellipse(X,VY+z*i*.08,r,r*.3,0,a0,a0+len);ctx.stroke()}
 // pillar of light through the vortex and down to the clouds
 ctx.globalCompositeOperation='lighter';const pw=z*(1.6+.15*Math.sin(t*3))*(e.uaH?1.25:1);for(const[m,al]of[[2.4,.18],[1,.4],[.32,.95]]){const g=ctx.createLinearGradient(X-pw*m,0,X+pw*m,0);g.addColorStop(0,'rgba(255,220,160,0)');g.addColorStop(.5,`rgba(255,248,228,${al})`);g.addColorStop(1,'rgba(255,220,160,0)');ctx.fillStyle=g;ctx.fillRect(X-pw*m,Y-z*80,pw*m*2,z*80+z*2)}
 glowDot(X,Y0,z*2.5,'#fff1d0',.25);ctx.fillStyle='rgba(255,236,200,.1)';ctx.beginPath();ctx.ellipse(X,Y0,z*4,z*1.4,0,0,6.283);ctx.fill();
 ctx.globalCompositeOperation='source-over';
 // six arms
 for(let i=0;i<6;i++){const A=UAARM[i],side=A.s[0]<0?-1:1;let hx=A.h[0]+Math.sin(t*.8+i*1.1)*.7,hy=A.h[1]+Math.cos(t*.7+i*1.3)*.6;const R=e.uaR&&e.uaR[i];
  if(R){const q=(now-R.t0)/R.T;if(q>=1)e.uaR[i]=null;else{const w=q<.53?ez(Math.min(1,q/.5)):q<.65?1:1-ez((q-.65)/.35);const tx=R.x-e.x,ty=R.y-e.y-bob;hx+=(tx-hx)*w;hy+=(ty-hy)*w}}
  else if(e.uaCK&&now-e.uaCK.t<1.4&&(e.uaCK.k===5||e.uaCK.k===1)){const w=Math.sin(Math.min(1,(now-e.uaCK.t)/1.4)*3.14);hy-=w*5;hx+=side*w*2}
  uaArmDraw(X,Y,z,A.s[0],A.s[1],hx,hy,side,t,i)}
 ctx.drawImage(P.c,X-P.OX*k,Y-P.OY*k,P.W*k,P.H*k);
 // drifting wisps around the trunk
 ctx.globalCompositeOperation='lighter';for(const[h,r]of[[-11.6,4.6],[-9,3.4],[-6.2,2.6]]){ctx.strokeStyle='rgba(255,240,214,.45)';ctx.lineWidth=z*.14;const a0=t*.5+h;ctx.beginPath();ctx.ellipse(X,Y+h*z,z*r,z*r*.16,0,a0,a0+4.2);ctx.stroke()}
 ctx.globalCompositeOperation='source-over';
 // chest sun with rings
 const OY=Y-UAORB*z,sun=e.uaSunT&&now-e.uaSunT<2.6?1.6:1,pul=1+.08*Math.sin(t*3);ctx.globalCompositeOperation='lighter';glowDot(X,OY,z*4*sun*pul,'#ff9a3a',.6);
 ctx.globalCompositeOperation='source-over';let g=ctx.createRadialGradient(X-z*.3,OY-z*.3,z*.1,X,OY,z*1.25*pul);g.addColorStop(0,'#fff6c8');g.addColorStop(.45,'#ffb040');g.addColorStop(.85,'#d05a14');g.addColorStop(1,'#6a2a08');ctx.fillStyle=g;ctx.beginPath();ctx.arc(X,OY,z*1.25*pul,0,6.283);ctx.fill();
 ctx.globalCompositeOperation='lighter';for(let i=0;i<3;i++){ctx.strokeStyle=`rgba(255,${200-i*30},${120-i*30},.7)`;ctx.lineWidth=z*.1;ctx.beginPath();ctx.ellipse(X,OY,z*(1.8+i*.6),z*(.5+i*.15),Math.sin(t*.4+i)*.3,0,6.283);ctx.stroke()}
 glowDot(X,Y-z*24.2,z*1.2,'#ffe6b0',.35+.15*Math.sin(t*2));
 ctx.restore();
 const top=e.y-31;hpBar(e.x,top,e.hp/e.mhp,'#ff6a55',70);label(`${e.name} · ${rShort(e.r,e.s)}`,e.x,top-.12,'#ffe6b0',12)}
{const _df=drawFoe;drawFoe=function(e,t){if(!e.uaB)return _df(e,t);const tf=ctx.getTransform();try{uaDraw(e,t)}catch(err){mxErr(err)}finally{ctx.setTransform(tf);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';ctx.shadowBlur=0}}}
// test button
{const _mp=mxPanel;mxPanel=function(){_mp.apply(this,arguments);try{const el=document.getElementById('mxdemo');if(el&&!el.querySelector('[data-a="mxd:ua"]')){const b=document.createElement('button');b.dataset.a='mxd:ua';b.textContent='裂 รอยแยกจักรวาล';b.style.cssText='font:600 13px Anuphan,sans-serif;padding:7px 10px;border-radius:8px;border:1px solid #e0a050;background:rgba(50,30,10,.88);color:#ffe6b0;text-align:left;cursor:pointer';el.appendChild(b)}}catch(e){}}}
setTimeout(()=>{if(window.__G)Object.assign(window.__G,{uaGo,uaBoss,uaSprite,uaFuseAll,uaRiftPos,goGalMap,uaCast:k=>{const e=uaBoss();if(e){e.uaW=1;e.stun=0;e.aggro=true;uaCast(e,k)}}})},0);
