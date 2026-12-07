// ═════════════ v127 test: boss stars made grand — bigger bosses on a glowing ground sigil, themed skies (clouds, embers, ink, snow, lightning, stars),
// full-body serpent dragons coiling round their arena, and the sixth boss is now a living black hole that drags you in.
const BQ={c:{}};
const bqRGB=h=>{const n=parseInt(h.slice(1),16);return[n>>16,n>>8&255,n&255]};
const bqA=(h,a)=>{const[r,g,b]=bqRGB(h);return`rgba(${r},${g},${b},${a})`};
const bqMix=(h,f,a)=>{const[r,g,b]=bqRGB(h);return`rgba(${Math.min(255,r*f|0)},${Math.min(255,g*f|0)},${Math.min(255,b*f|0)},${a==null?1:a})`};
// the sixth boss becomes a black hole
Object.assign(BXT[5],{k:'bhole',n:'หลุมดำมหากาฬ',c:'#d6c8ff',c2:'#07060c',pal:{0:[44,40,58],1:[30,28,42],2:[64,60,82],5:[4,4,8],6:[14,12,22],11:[86,80,108]},tint:'rgba(8,4,22,.26)',mote:'#cbb8ff',
 foes:['เศษดาวแตกสลาย','เงาขอบฟ้าเหตุการณ์','วิญญาณถูกกลืน'],minis:['ดาวบริวารบูรพา','ดาวบริวารอุดร','ดาวบริวารปัจฉิม','ดาวบริวารทักษิณ'],
 atk:['grav','beam','nova'],say:['แรงโน้มถ่วงมหาศาลดึงร่างท่านเข้าหาหลุมดำ!','ไอพ่นแห่งหลุมดำพุ่งตรงมา!','จานมวลสารรอบหลุมดำระเบิดออกทุกทิศ!']});
const BQS={wraith:{p:'ash',cl:'#5a5a70',vg:'#05050a',fl:0,m:1},inkdrag:{p:'ink',cl:'#c8bcb4',vg:'#2a1a20',fl:0,m:1},reddrag:{p:'ember',cl:'#5a0a0a',vg:'#2a0004',fl:0},bluedrag:{p:'snow',cl:'#8ab8e0',vg:'#02101e',fl:1,m:1},
 devour:{p:'star',cl:'#2a2a6a',vg:'#02020c',fl:0},bhole:{p:'dark',cl:'#3a2a5a',vg:'#000000',fl:0},blade:{p:'spark',cl:'#3a4a6a',vg:'#04080e',fl:1}};

// ── cached cloud puff sprite per colour
function bqCloud(col){const k='cl'+col;if(BQ.c[k])return BQ.c[k];const cv=document.createElement('canvas');cv.width=cv.height=256;const c=cv.getContext('2d'),[r,g,b]=bqRGB(col);
 for(let i=0;i<26;i++){const a=Math.random()*6.283,d=Math.random()*70,x=128+Math.cos(a)*d,y=128+Math.sin(a)*d*.55,R=30+Math.random()*50,gr=c.createRadialGradient(x,y,0,x,y,R);gr.addColorStop(0,`rgba(${r},${g},${b},.22)`);gr.addColorStop(1,`rgba(${r},${g},${b},0)`);c.fillStyle=gr;c.fillRect(0,0,256,256)}
 return BQ.c[k]=cv}

// ── the sky over a boss star (drawn over the world, under the HUD)
function bqSky(t){const T=SC.bxT,K=BQS[T.k]||BQS.wraith,z=TZ(),b=SC.foes.find(e=>e.bxB&&!e.dead),BX=b?sx(b.x):sx(BXC.x),BY=b?sy(b.y)-z*12:sy(BXC.y)-z*12,st=SC.bq||(SC.bq={p:[],cl:[],fl:0,bolt:null,t:0});st.t+=1/60;
 ctx.save();
 // drifting cloud banks
 const cv=bqCloud(K.cl);if(!st.cl.length)for(let i=0;i<9;i++)st.cl.push({x:Math.random(),y:Math.random(),s:.8+Math.random()*1.4,v:.006+Math.random()*.01});
 ctx.globalCompositeOperation=K.m?'multiply':'lighter';for(const q of st.cl){q.x+=q.v/60;if(q.x>1.3)q.x=-.3;const W=cw*.6*q.s,H=W*.6;ctx.globalAlpha=K.m?.7:.5;ctx.drawImage(cv,q.x*cw*1.2-W/2,q.y*ch-H/2,W,H)}
 ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
 // god rays from above the boss
 if(b){ctx.save();ctx.globalCompositeOperation='lighter';for(let i=0;i<7;i++){const a=Math.PI/2+(i-3)*.17+Math.sin(t*.3+i)*.04,L=ch*1.3,w=.03+.02*Math.sin(t*.7+i*2);const g=ctx.createLinearGradient(BX,BY-ch,BX,BY+L*.4);g.addColorStop(0,bqA(T.c,0));g.addColorStop(.5,bqA(T.c,.05+.03*Math.sin(t+i)));g.addColorStop(1,bqA(T.c,0));ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(BX,BY-ch*.9);ctx.lineTo(BX+Math.cos(a-w)*L,BY-ch*.9+Math.sin(a-w)*L);ctx.lineTo(BX+Math.cos(a+w)*L,BY-ch*.9+Math.sin(a+w)*L);ctx.fill()}ctx.restore()}
 // particles
 const P=st.p,need=K.p==='star'?90:K.p==='ink'?50:80;while(P.length<need)P.push(bqNewP(K.p,1));
 for(let i=P.length-1;i>=0;i--){const p=P[i];p.l+=1/60;if(bqStepP(p,K.p,BX,BY)){P[i]=bqNewP(K.p,0)}}
 ctx.globalCompositeOperation=K.p==='ink'?'source-over':'lighter';for(const p of P)bqDrawP(p,K.p,T,z);
 ctx.globalCompositeOperation='source-over';
 // lightning (azure dragon, blade lord)
 if(K.fl){st.fl-=1/60;if(st.fl<=0){st.fl=2.5+Math.random()*4;st.bolt={t:0,x:Math.random()*cw,pts:null}}if(st.bolt){const B=st.bolt;B.t+=1/60;if(!B.pts){B.pts=[];let x=B.x,y=-10;while(y<ch*.75){B.pts.push([x,y]);x+=(Math.random()-.5)*60;y+=20+Math.random()*30}}
  const a=Math.max(0,1-B.t/.45);if(a<=0)st.bolt=null;else{ctx.fillStyle=bqA('#cfefff',.18*a*(B.t<.08?1.6:1));ctx.fillRect(0,0,cw,ch);ctx.globalCompositeOperation='lighter';ctx.strokeStyle=bqA('#e8faff',a);ctx.lineWidth=3*a+1;ctx.shadowColor='#7fd8ff';ctx.shadowBlur=18;ctx.beginPath();B.pts.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke();ctx.shadowBlur=0;ctx.globalCompositeOperation='source-over'}}}
 // vignette in the theme's dark
 const vg=ctx.createRadialGradient(cw/2,ch/2,Math.min(cw,ch)*.3,cw/2,ch/2,Math.max(cw,ch)*.75);vg.addColorStop(0,bqA(K.vg,0));vg.addColorStop(1,bqA(K.vg,.75));ctx.fillStyle=vg;ctx.fillRect(0,0,cw,ch);
 ctx.restore()}
function bqNewP(k,init){const p={x:Math.random()*cw,y:init?Math.random()*ch:0,l:0,s:Math.random(),a:Math.random()*6.283};
 if(k==='ember'){p.y=init?p.y:ch+10;p.vx=(Math.random()-.5)*.6;p.vy=-(.6+Math.random()*1.6)}
 else if(k==='ink'){p.y=init?p.y:-10;p.vx=(Math.random()-.5)*.3;p.vy=1.5+Math.random()*2.5;p.big=Math.random()<.15}
 else if(k==='snow'){p.y=init?p.y:-10;p.vx=-.6-Math.random()*.8;p.vy=.8+Math.random()*1.2}
 else if(k==='ash'){p.y=init?p.y:-10;p.vx=.3+Math.random()*.5;p.vy=.4+Math.random()*.7}
 else if(k==='spark'){p.y=init?p.y:ch+10;p.vx=(Math.random()-.5)*2;p.vy=-(1+Math.random()*2.5)}
 else if(k==='star'){p.vx=0;p.vy=0;p.tw=Math.random()*6;p.shoot=Math.random()<.02}
 else if(k==='dark'){const a=Math.random()*6.283,d=Math.max(cw,ch)*(.35+Math.random()*.4);p.a=a;p.d=d;p.x=cw/2+Math.cos(a)*d;p.y=ch/2+Math.sin(a)*d}
 return p}
function bqStepP(p,k,BX,BY){if(k==='star'){if(p.shoot){p.x+=7;p.y+=3;return p.x>cw+40||p.l>3}return p.l>8+p.s*6}
 if(k==='dark'){p.a+=.012+18/(p.d+30);p.d*=.993;p.d-=.6;p.x=BX+Math.cos(p.a)*p.d;p.y=BY+Math.sin(p.a)*p.d*.5;return p.d<8}
 p.x+=p.vx+(k==='ash'||k==='snow'?Math.sin(p.l*2+p.a)*.4:0);p.y+=p.vy;return p.y<-20||p.y>ch+20||p.x<-20||p.x>cw+20}
function bqDrawP(p,k,T,z){const s=p.s;
 if(k==='ember'){const f=.6+.4*Math.sin(p.l*12+p.a);ctx.globalAlpha=f;ctx.fillStyle=s<.3?'#ffd27a':s<.7?'#ff6a2a':'#ff2a1a';ctx.fillRect(p.x,p.y,1.5+s*2.5,1.5+s*2.5);if(s>.85){ctx.globalAlpha=.25*f;ctx.beginPath();ctx.arc(p.x,p.y,6,0,6.283);ctx.fill()}}
 else if(k==='ink'){ctx.globalAlpha=.55;ctx.fillStyle='#0a0808';ctx.beginPath();ctx.ellipse(p.x,p.y,p.big?4:1.6,p.big?9:4,0,0,6.283);ctx.fill();if(p.big&&s>.5){ctx.fillStyle='#8a0a1a';ctx.globalAlpha=.6;ctx.beginPath();ctx.arc(p.x,p.y+3,2,0,6.283);ctx.fill()}}
 else if(k==='snow'){ctx.globalAlpha=.5+.4*s;ctx.fillStyle=s<.5?'#e8faff':'#9adfff';ctx.beginPath();ctx.arc(p.x,p.y,1+s*2.2,0,6.283);ctx.fill()}
 else if(k==='ash'){ctx.globalAlpha=.35+.3*s;ctx.fillStyle=s<.5?'#d8d8e0':'#7a7a86';ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.l*2+p.a);ctx.fillRect(-2-s*2,-1,4+s*4,2);ctx.restore()}
 else if(k==='spark'){ctx.globalAlpha=.7;ctx.strokeStyle=s<.5?'#cfefff':'#6ac8ff';ctx.lineWidth=1+s;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(p.x-p.vx*4,p.y-p.vy*4);ctx.stroke()}
 else if(k==='star'){const f=.4+.6*Math.abs(Math.sin(p.l*1.5+p.tw));ctx.globalAlpha=f*(p.l<1?p.l:1);ctx.fillStyle=s<.3?'#b8c8ff':'#ffffff';if(p.shoot){ctx.strokeStyle='#ffffff';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(p.x-60,p.y-26);ctx.stroke()}else{ctx.fillRect(p.x,p.y,1+s*2,1+s*2);if(s>.9){ctx.fillRect(p.x-5,p.y+1,12,1);ctx.fillRect(p.x+1,p.y-5,1,12)}}}
 else if(k==='dark'){ctx.globalAlpha=Math.min(1,p.d/80)*.8;ctx.fillStyle=s<.4?'#ffffff':s<.8?'#cbb8ff':'#8a6aff';ctx.fillRect(p.x,p.y,1+s*2,1+s*2)}
 ctx.globalAlpha=1}

// ── ground sigil under the boss
function bqSigil(X,Y,z,col,now,sealed,big){const t=now/1000,R=z*(big||7);ctx.save();ctx.translate(X,Y);ctx.scale(1,.42);ctx.globalCompositeOperation='lighter';
 const g=ctx.createRadialGradient(0,0,0,0,0,R*1.15);g.addColorStop(0,bqA(col,.32));g.addColorStop(.6,bqA(col,.12));g.addColorStop(1,bqA(col,0));ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,R*1.15,0,6.283);ctx.fill();
 ctx.strokeStyle=bqA(col,.85);ctx.lineWidth=z*.16;ctx.beginPath();ctx.arc(0,0,R,0,6.283);ctx.stroke();ctx.lineWidth=z*.07;ctx.beginPath();ctx.arc(0,0,R*.93,0,6.283);ctx.stroke();
 ctx.save();ctx.rotate(t*.25);ctx.setLineDash([z*.9,z*.35]);ctx.lineWidth=z*.12;ctx.beginPath();ctx.arc(0,0,R*.8,0,6.283);ctx.stroke();ctx.setLineDash([]);
 ctx.fillStyle=bqA(col,.9);ctx.font=`700 ${z*.85|0}px "Noto Serif TC",serif`;ctx.textAlign='center';ctx.textBaseline='middle';for(let k=0;k<20;k++){ctx.save();ctx.rotate(k/20*6.283);ctx.translate(0,-R*.865);ctx.fillText('天地玄黃宇宙洪荒日月盈昃辰宿列張寒來暑往'[k],0,0);ctx.restore()}ctx.restore();
 ctx.save();ctx.rotate(-t*.4);ctx.lineWidth=z*.1;for(const off of[0,Math.PI/3]){ctx.beginPath();for(let k=0;k<=3;k++){const a=off+k/3*6.283-Math.PI/2;k?ctx.lineTo(Math.cos(a)*R*.66,Math.sin(a)*R*.66):ctx.moveTo(Math.cos(a)*R*.66,Math.sin(a)*R*.66)}ctx.stroke()}
 ctx.beginPath();ctx.arc(0,0,R*.66,0,6.283);ctx.stroke();ctx.beginPath();ctx.arc(0,0,R*.33,0,6.283);ctx.stroke();for(let k=0;k<6;k++){const a=k/6*6.283-Math.PI/2;ctx.beginPath();ctx.arc(Math.cos(a)*R*.66,Math.sin(a)*R*.66,z*.4,0,6.283);ctx.stroke()}ctx.restore();
 ctx.restore();
 // light rising off the sigil
 ctx.save();ctx.globalCompositeOperation='lighter';for(let i=0;i<22;i++){const ph=(t*.55+i/22)%1,a=i*2.39,rr=R*(.25+.7*((i*37)%11)/11),x=X+Math.cos(a)*rr,y=Y+Math.sin(a)*rr*.42-ph*z*9;ctx.globalAlpha=(1-ph)*(sealed?.4:.85);ctx.fillStyle=col;ctx.fillRect(x-z*.06,y-z*.9,z*.12,z*.9)}ctx.restore()}

// ── the serpent dragon engine: a long coiled body seen from slightly above, sorted near/far, with scales, belly plates, spines, four legs, head
function bqDragon(c,fx,fy,u,now,s,o){const F=s.side||1,N=130,P=[],lunge=s.sw||0,Rr=u*(o.r0||.62),ry=.34,t9=now/1000;
 // rearing pose: head high over the front, the neck drops behind into a coil that wraps the sigil, the body arches up out of the ground in humps
 const H={x:fx+F*u*(.12+.1*lunge),y:fy-u*(1.02-.14*lunge)+Math.sin(t9*1.4)*u*.025},C0={x:fx-F*u*.05,y:fy-Rr*ry-u*.05},
  B=[H,{x:fx-F*u*.22,y:fy-u*1.06},{x:fx-F*u*.34,y:fy-u*.42},C0],bz=(t,k)=>{const m=1-t;return m*m*m*B[0][k]+3*m*m*t*B[1][k]+3*m*t*t*B[2][k]+t*t*t*B[3][k]};
 const NQ=.28;for(let i=0;i<=N;i++){const q=i/N;if(q<=NQ){const t=q/NQ;P.push({x:bz(t,'x')+Math.sin(t*Math.PI)*Math.sin(t9*.9)*u*.05,y:bz(t,'y'),d:.2,q,neck:1})}
  else{const t=(q-NQ)/(1-NQ),th=-Math.PI/2-F*t*6.283*1.12,r=Rr*(1+.32*t),hump=Math.max(0,Math.sin(t*Math.PI*4.2-t9*1.3))*u*.13*(1-t*.4),tail=t>.88?(t-.88)/.12*u*.22:0;
   P.push({x:fx+Math.cos(th)*r,y:fy+Math.sin(th)*r*ry-u*.05-hump-tail,d:Math.sin(th),q})}}
 const W=q=>u*o.w*(q<.03?.72+.28*q/.03:q<.42?1:1-.9*Math.pow((q-.42)/.58,1.25));
 const E=[];for(let i=0;i<=N;i++){const a=P[Math.max(0,i-1)],b=P[Math.min(N,i+1)];let tx=b.x-a.x,ty=b.y-a.y;const l=Math.hypot(tx,ty)||1;tx/=l;ty/=l;let nx=-ty,ny=tx;if(ny+.6*nx*F>0){nx=-nx;ny=-ny}const w=W(P[i].q)/2;E.push({tx,ty,nx,ny,w})}
 // groups: back of the coil, neck, front of the coil
 const grp=i=>P[i].neck&&P[i+1].neck?1:(P[i].d+P[i+1].d)/2>=0?2:0,runs=[];let cur=null;for(let i=0;i<N;i++){const g=grp(i);if(!cur||cur.g!==g){cur={g,a:i,b:i};runs.push(cur)}cur.b=i+1}
 const sh=o.sh||(o.sh={});const col=(k,f,a)=>{const key=k+f+(a||1);return sh[key]||(sh[key]=k==='rim'?bqA(o.rim,a):bqMix(o[k],f,a))};
 const off=(i,k)=>[P[i].x+E[i].nx*E[i].w*k,P[i].y+E[i].ny*E[i].w*k];
 const strokeRun=(r,k,wf,style,extra)=>{for(let j=r.a;j<r.b;j+=3){const j2=Math.min(r.b,j+4);c.strokeStyle=style;c.lineWidth=Math.max(1,E[Math.min(N,j+1)].w*2*wf+(extra||0));c.beginPath();for(let m=j;m<=j2;m++){const[x,y]=off(m,k);m===j?c.moveTo(x,y):c.lineTo(x,y)}c.stroke()}};
 const drawRun=r=>{const f=r.g===0?.62:r.g===1?.9:1.05;c.lineCap='round';c.lineJoin='round';
  strokeRun(r,0,1,'rgba(0,0,0,.85)',u*.012);strokeRun(r,0,1,col('base',f*1.1));strokeRun(r,-.5,.42,col('belly',f*.95));strokeRun(r,.3,.3,col('base',f*1.9));
  // belly plates and scales
  c.lineWidth=Math.max(1,u*.004);for(let i=r.a;i<r.b;i++){const A=E[i];if(i%2===0){c.strokeStyle=col('base',.5,.8);const[x1,y1]=off(i,-.92),[x2,y2]=off(i,-.12);c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke()}
   else if(A.w>u*.01)for(const lo of[.05,.55]){const[mx,my]=off(i,lo),sw2=A.w*.32;c.strokeStyle=col('scale',f*1.1,.9);c.beginPath();c.moveTo(mx+A.nx*sw2-A.tx*sw2*.5,my+A.ny*sw2-A.ty*sw2*.5);c.quadraticCurveTo(mx+A.tx*sw2*.6,my+A.ty*sw2*.6,mx-A.nx*sw2-A.tx*sw2*.5,my-A.ny*sw2-A.ty*sw2*.5);c.stroke()}}
  // dorsal fins
  for(let i=r.a;i<r.b;i++){if(i%3||P[i].q>.95)continue;const A=E[i],L=A.w*(o.spine||1.3)*(1.15-P[i].q*.6)*(1+.1*Math.sin(t9*3+i)),[bx,by]=off(i,.92);c.fillStyle=col('spineC',.8+.4*f);c.beginPath();c.moveTo(bx-A.tx*A.w*.45,by-A.ty*A.w*.45);c.quadraticCurveTo(bx+A.nx*L*.6,by+A.ny*L*.6,bx+A.nx*L+A.tx*L*.75,by+A.ny*L+A.ty*L*.75);c.lineTo(bx+A.tx*A.w*.8,by+A.ty*A.w*.8);c.closePath();c.fill();c.strokeStyle=col('rim',0,.25+.5*(f-.6));c.lineWidth=Math.max(1,u*.003);c.stroke()}
  c.save();c.globalCompositeOperation='lighter';strokeRun(r,.85,0,col('rim',0,.25+.55*(f-.6)),u*.006);if(o.fx==='lava')strokeRun(r,.1,0,`rgba(255,70,20,${.35+.25*Math.sin(t9*7)})`,u*.008);c.restore()};
 // glow behind the whole body
 c.save();c.globalCompositeOperation='lighter';c.lineCap='round';for(const r of runs)strokeRun(r,0,2.2,bqA(o.glow||o.rim,.07));c.restore();
 const legs=o.noLegs?[]:[[.3,1],[.36,-1],[.6,1],[.66,-1]].map(([q,sd2])=>{const i=Math.round(q*N);return{i,sd2,d:P[i].d}});
 for(const r of runs)if(r.g===0)drawRun(r);for(const L of legs)if(L.d<0)bqLeg(c,P,E,L.i,L.sd2,u,now,o,F,fy);
 for(const r of runs)if(r.g===1)drawRun(r);for(const r of runs)if(r.g===2)drawRun(r);for(const L of legs)if(L.d>=0)bqLeg(c,P,E,L.i,L.sd2,u,now,o,F,fy);
 // tail tuft
 {const T=P[N],A=E[N];c.save();c.globalCompositeOperation=o.fx==='ink'?'source-over':'lighter';for(let k=0;k<9;k++){const a=Math.atan2(A.ty,A.tx)+(k-4)*.2+Math.sin(t9*2.5+k)*.15,L=u*(.14+.05*(k%3));c.strokeStyle=o.fx==='ink'?'rgba(10,8,8,.85)':bqA(o.mane,.75);c.lineWidth=u*.014;c.lineCap='round';c.beginPath();c.moveTo(T.x,T.y);c.quadraticCurveTo(T.x+Math.cos(a)*L*.5,T.y+Math.sin(a)*L*.5-u*.03,T.x+Math.cos(a+.3)*L,T.y+Math.sin(a+.3)*L);c.stroke()}c.restore()}
 if(o.extra)o.extra(c,P,E,u,now,s,F);
 bqHead(c,P,E,u,now,s,o,-F)}
function bqLeg(c,P,E,i,side,u,now,o,F,gy){const A=E[i],p=P[i],f=side>0?1:.6,ph=Math.sin(now/500+i)*.12,hx=p.x+A.nx*A.w*-.3,hy=p.y+A.ny*A.w*-.3,dx=(side>0?1:-.6)*F,
 fx2=hx+dx*u*.16,fy2=Math.max(hy+u*.12,p.y+u*.1)+ph*u*.05,kx=hx+dx*u*.12,ky=hy-u*.02;
 c.save();c.lineCap='round';c.lineJoin='round';c.strokeStyle='rgba(0,0,0,.85)';c.lineWidth=A.w*.7+u*.01;c.beginPath();c.moveTo(hx,hy);c.lineTo(kx,ky);c.lineTo(fx2,fy2);c.stroke();
 c.strokeStyle=bqMix(o.base,f*1.25);c.lineWidth=A.w*.7;c.stroke();c.strokeStyle=bqMix(o.belly,.6*f+.2,.85);c.lineWidth=A.w*.25;c.beginPath();c.moveTo(hx,hy+A.w*.1);c.lineTo(kx,ky+A.w*.15);c.lineTo(fx2,fy2);c.stroke();
 c.globalCompositeOperation='lighter';c.strokeStyle=bqA(o.rim,.55*f);c.lineWidth=Math.max(1,u*.004);c.beginPath();c.moveTo(hx,hy-A.w*.32);c.lineTo(kx,ky-A.w*.32);c.stroke();c.globalCompositeOperation='source-over';
 // elbow spike and talons
 c.fillStyle=o.spineC;c.beginPath();c.moveTo(kx,ky-A.w*.2);c.lineTo(kx-dx*u*.08,ky-u*.06);c.lineTo(kx+dx*u*.01,ky+A.w*.2);c.fill();
 c.strokeStyle=o.claw||'#e8e0cc';c.lineWidth=Math.max(1.5,u*.009);for(let k=0;k<4;k++){const a=(dx>0?0:Math.PI)+(k-1.5)*.5*(dx>0?1:-1)+(dx>0?.5:-.5),L=u*.06;c.beginPath();c.moveTo(fx2,fy2);c.quadraticCurveTo(fx2+Math.cos(a)*L*.7,fy2+Math.sin(a)*L*.3-u*.01,fx2+Math.cos(a)*L,fy2+Math.abs(Math.sin(a))*L*.5+u*.012);c.stroke()}c.restore()}
function bqHead(c,P,E,u,now,s,o,sd){const p=P[0],dir=-sd,h=u*(o.hs||.36),ja=.12+.32*(s.sw||0)+.04*Math.sin(now/400);
 let a=.16+.22*(s.sw||0)+Math.sin(now/900)*.05;
 c.save();c.translate(p.x,p.y);c.scale(dir,1);c.rotate(a);c.scale(h,h);const L=(x,y)=>[x,y];
 // mane behind the head
 c.save();c.globalCompositeOperation=o.fx==='ink'?'source-over':'lighter';for(let k=0;k<11;k++){const x0=-.05-k*.05,y0=-.12+k*.012,ln=.28+.1*Math.sin(now/300+k*1.3);c.fillStyle=o.fx==='ink'?`rgba(12,9,9,${.8-k*.04})`:bqA(o.mane,.55-k*.03);c.beginPath();c.moveTo(x0,y0);c.quadraticCurveTo(x0-ln*.4,y0-ln*.7,x0-ln,y0-ln*.3+Math.sin(now/250+k)*.05);c.quadraticCurveTo(x0-ln*.3,y0-ln*.15,x0+.05,y0+.08);c.fill()}c.restore();
 // horns
 c.lineCap='round';c.lineJoin='round';
 if(o.horn==='antler'){c.strokeStyle=bqMix(o.spineC,1.6);for(const[ox,sc]of[[0,1],[.06,.8]]){c.lineWidth=.045*sc;c.beginPath();c.moveTo(.18+ox,-.18);c.quadraticCurveTo(.0+ox,-.5*sc,-.42+ox,-.62*sc);c.stroke();c.lineWidth=.03*sc;for(const[t,l]of[[.35,.2],[.6,.16],[.82,.12]]){const x=.18+ox+(-.6)*t,y=-.18-.44*sc*t;c.beginPath();c.moveTo(x,y);c.lineTo(x+.04,y-l*sc);c.stroke()}
   c.save();c.globalCompositeOperation='lighter';c.strokeStyle=bqA(o.rim,.8);c.lineWidth=.012;c.beginPath();c.moveTo(.18+ox,-.18);c.quadraticCurveTo(.0+ox,-.5*sc,-.42+ox,-.62*sc);c.stroke();c.restore()}}
 else if(o.horn==='spike'){c.fillStyle=o.spineC;for(let k=0;k<6;k++){const x=.28-k*.09,y=-.18+k*.02,l=.32-.03*k;c.beginPath();c.moveTo(x+.05,y);c.lineTo(x-l*.9,y-l*.65-(k%2)*.05);c.lineTo(x-.03,y+.06);c.fill();c.save();c.globalCompositeOperation='lighter';c.strokeStyle=bqA(o.rim,.7);c.lineWidth=.012;c.beginPath();c.moveTo(x+.05,y);c.lineTo(x-l*.9,y-l*.65-(k%2)*.05);c.stroke();c.restore()}}
 else if(o.horn==='tent'){c.lineCap='round';for(let k=0;k<7;k++){const y0=-.16+k*.03;c.strokeStyle=k%2?bqMix(o.base,1.4):bqMix(o.base,1.8);c.lineWidth=.06-.005*k;c.beginPath();c.moveTo(.05,y0);let x=.05,y=y0;for(let j=1;j<=10;j++){const q=j/10;x=.05-q*(.9+.1*k);y=y0-q*.25+Math.sin(now/350-j*.6+k)*.12*q;c.lineTo(x,y)}c.stroke()}c.save();c.globalCompositeOperation='lighter';c.fillStyle=bqA(o.rim,.7);for(let k=0;k<7;k++){c.beginPath();c.arc(.05-(.9+.1*k),-.16+k*.03-.25+Math.sin(now/350-6+k)*.12,.018,0,6.283);c.fill()}c.restore()}
 else{c.strokeStyle='#0c0909';for(const[ox,sc]of[[0,1],[.07,.75]]){c.lineWidth=.06*sc;c.beginPath();c.moveTo(.22+ox,-.18);c.bezierCurveTo(.05+ox,-.45*sc,-.3+ox,-.5*sc,-.7+ox,-.35*sc);c.stroke();c.lineWidth=.03*sc;c.beginPath();c.moveTo(-.3+ox,-.45*sc);c.lineTo(-.85+ox,-.3*sc);c.stroke()}}
 // lower jaw
 c.save();c.translate(.12,.06);c.rotate(ja);c.fillStyle=bqMix(o.base,1.1);c.beginPath();c.moveTo(0,-.02);c.lineTo(.78,0);c.lineTo(.74,.07);c.quadraticCurveTo(.4,.16,.0,.12);c.closePath();c.fill();c.fillStyle=bqMix(o.belly,.8);c.beginPath();c.moveTo(.05,.08);c.lineTo(.72,.05);c.lineTo(.7,.08);c.quadraticCurveTo(.4,.15,.05,.12);c.fill();
 c.fillStyle=o.tooth||'#f4efe6';for(let k=0;k<7;k++){const x=.18+k*.085;c.beginPath();c.moveTo(x,0);c.lineTo(x+.02,-.07+(k===0?-.03:0));c.lineTo(x+.045,0);c.fill()}c.restore();
 // mouth glow
 c.save();c.globalCompositeOperation='lighter';const mg=c.createRadialGradient(.55,.08,0,.55,.08,.35);mg.addColorStop(0,bqA(o.eye,.5+.5*(s.sw||0)));mg.addColorStop(1,bqA(o.eye,0));c.fillStyle=mg;c.fillRect(.1,-.3,.9,.7);c.restore();
 // skull
 const sk=c.createLinearGradient(0,-.25,0,.08);sk.addColorStop(0,bqMix(o.base,1.9));sk.addColorStop(1,bqMix(o.base,.9));c.fillStyle=sk;c.beginPath();c.moveTo(-.12,-.12);c.quadraticCurveTo(.08,-.26,.3,-.22);c.quadraticCurveTo(.55,-.18,.8,-.12);c.quadraticCurveTo(1.0,-.1,1.04,-.02);c.lineTo(.98,.03);c.lineTo(.3,.05);c.quadraticCurveTo(.05,.16,-.08,.12);c.closePath();c.fill();
 c.save();c.globalCompositeOperation='lighter';c.strokeStyle=bqA(o.rim,.75);c.lineWidth=.014;c.beginPath();c.moveTo(-.12,-.12);c.quadraticCurveTo(.08,-.26,.3,-.22);c.quadraticCurveTo(.55,-.18,.8,-.12);c.quadraticCurveTo(1.0,-.1,1.04,-.02);c.stroke();c.restore();
 // brow ridges and snout scales
 c.strokeStyle=bqMix(o.scale,1.2,.8);c.lineWidth=.012;for(let k=0;k<5;k++){c.beginPath();c.arc(.45+k*.1,-.12+k*.012,.04,Math.PI*.1,Math.PI*.9,true);c.stroke()}
 c.fillStyle=o.spineC;c.beginPath();c.moveTo(.24,-.2);c.lineTo(.5,-.17);c.lineTo(.3,-.28);c.fill();
 // upper teeth
 c.fillStyle=o.tooth||'#f4efe6';for(let k=0;k<7;k++){const x=.3+k*.095;c.beginPath();c.moveTo(x,.03);c.lineTo(x+.02,.1+(k===1?.04:0));c.lineTo(x+.045,.03);c.fill()}
 // eye
 c.save();c.globalCompositeOperation='lighter';const eg=c.createRadialGradient(.4,-.11,0,.4,-.11,.16);eg.addColorStop(0,'#ffffff');eg.addColorStop(.25,o.eye);eg.addColorStop(1,bqA(o.eye,0));c.fillStyle=eg;c.fillRect(.2,-.3,.4,.38);c.restore();
 c.fillStyle='#fff';c.beginPath();c.ellipse(.4,-.11,.045,.022,-.2,0,6.283);c.fill();c.fillStyle='#000';c.beginPath();c.ellipse(.405,-.11,.008,.02,0,0,6.283);c.fill();
 // nostril + whiskers
 c.fillStyle='#000';c.beginPath();c.ellipse(.95,-.06,.025,.012,0,0,6.283);c.fill();
 c.save();c.globalCompositeOperation=o.fx==='ink'?'source-over':'lighter';c.strokeStyle=o.fx==='ink'?'rgba(14,10,10,.9)':bqA(o.rim,.75);c.lineCap='round';for(const k of[0,1]){c.lineWidth=.018-.005*k;c.beginPath();c.moveTo(.92,-.02+k*.06);let x=.92,y=-.02+k*.06;for(let j=1;j<=8;j++){const q=j/8;x=.92-q*1.5;y=-.02+k*.06+q*.3+Math.sin(now/260-j*.7+k)*.08*q;c.lineTo(x,y)}c.stroke()}c.restore();
 c.restore()}

const BQD={
 inkdrag:{base:'#1c1617',belly:'#a89c92',scale:'#5a4848',rim:'#f4ece2',spineC:'#0c0909',eye:'#ff2a44',mane:'#0c0909',horn:'brush',fx:'ink',w:.2,hs:.62,r0:.62,claw:'#f4ece2',
  extra(c,P,E,u,now,s){// sumi splashes shed by the body and a red core burning in the chest
   const rr=bxRnd(9+(now/120|0));c.save();for(let k=0;k<22;k++){const i=Math.floor(rr()*P.length),p=P[i],a=rr()*6.283,d=u*(.04+rr()*.12);c.globalAlpha=.25+rr()*.35;c.fillStyle='#0a0808';c.beginPath();c.ellipse(p.x+Math.cos(a)*d,p.y+Math.sin(a)*d,u*(.006+rr()*.02),u*(.004+rr()*.012),a,0,6.283);c.fill()}
   c.globalAlpha=1;const p=P[Math.round(P.length*.2)];c.globalCompositeOperation='lighter';glowDot(p.x,p.y,u*.22,'#ff2a4a',s.sealed?.45:.95);glowDot(p.x,p.y,u*.06,'#ffffff',s.sealed?.5:1);
   const rl=bxRnd(3+(now/70|0));c.strokeStyle='rgba(255,110,130,.9)';c.lineWidth=Math.max(1,u*.004);for(let k=0;k<6;k++){let x=p.x,y=p.y,a=rl()*6.283;c.beginPath();c.moveTo(x,y);for(let j=0;j<5;j++){a+=(rl()-.5)*1.2;x+=Math.cos(a)*u*.035;y+=Math.sin(a)*u*.035;c.lineTo(x,y)}c.stroke()}c.restore()}},
 reddrag:{base:'#160405',belly:'#5a1010',scale:'#7a1612',rim:'#ff3a1a',spineC:'#070102',eye:'#ff4a1a',mane:'#ff2a0a',horn:'spike',fx:'lava',w:.22,hs:.66,r0:.64,spine:1.6,claw:'#ffb0a0',tooth:'#ffd8c8',
  extra(c,P,E,u,now,s){c.save();c.globalCompositeOperation='lighter';for(let k=0;k<30;k++){const i=(k*7+(now/40|0))%P.length,p=P[i],ph=(now/900+k*.37)%1;c.globalAlpha=(1-ph)*.9;c.fillStyle=k%3?'#ff5a1a':'#ffd27a';c.fillRect(p.x+Math.sin(k*3.1)*u*.05,p.y-ph*u*.3,u*.008,u*.008)}c.globalAlpha=1;
   const p=P[0];glowDot(p.x,p.y,u*.5,'#ff2a1a',.25+.3*(s.sw||0));c.restore()}},
 bluedrag:{base:'#0d3052',belly:'#c4f4ff',scale:'#3aa8f0',rim:'#a8f4ff',spineC:'#0a1e34',eye:'#e8ffff',mane:'#3ab8ff',horn:'antler',fx:'bolt',w:.2,hs:.64,r0:.62,claw:'#e8faff',
  extra(c,P,E,u,now,s){c.save();c.globalCompositeOperation='lighter';const rl=bxRnd(5+(now/60|0));for(let k=0;k<5;k++){const i=Math.floor(rl()*(P.length-12)),seg=6+Math.floor(rl()*8);const bp=[];for(let j=0;j<seg;j++){const p=P[Math.min(P.length-1,i+j)],A=E[Math.min(P.length-1,i+j)],off=(rl()-.5)*A.w*1.6;bp.push([p.x+A.nx*off,p.y+A.ny*off])}for(const[w,a]of[[u*.02,.18],[u*.005,.95]]){c.strokeStyle=`rgba(200,245,255,${a})`;c.lineWidth=Math.max(1,w);c.beginPath();bp.forEach(([x,y],j)=>j?c.lineTo(x,y):c.moveTo(x,y));c.stroke()}}
   for(let k=0;k<26;k++){const i=(k*9)%P.length,p=P[i],a=now/700+k;c.fillStyle='#bff4ff';c.globalAlpha=.5+.5*Math.sin(now/200+k);c.save();c.translate(p.x+Math.cos(a)*u*.12,p.y+Math.sin(a)*u*.08);c.rotate(a);c.fillRect(-u*.004,-u*.014,u*.008,u*.028);c.restore()}c.globalAlpha=1;
   glowDot(P[0].x,P[0].y,u*.45,'#3ab8ff',.3+.3*(s.sw||0));c.restore()}}};
BXD.inkdrag=function(c,fx,fy,u,now,s){c.save();const wash=c.createRadialGradient(fx,fy-u*.7,u*.1,fx,fy-u*.7,u*1.1);wash.addColorStop(0,'rgba(40,30,34,.12)');wash.addColorStop(1,'rgba(120,110,115,0)');c.fillStyle=wash;c.beginPath();c.arc(fx,fy-u*.7,u*1.1,0,6.283);c.fill();c.restore();bqDragon(c,fx,fy,u,now,s,BQD.inkdrag)};
BXD.reddrag=function(c,fx,fy,u,now,s){c.save();c.globalCompositeOperation='lighter';glowDot(fx,fy-u*.8,u*1.1,'#ff1a0a',.22);c.restore();bqDragon(c,fx,fy,u,now,s,BQD.reddrag)};
BXD.bluedrag=function(c,fx,fy,u,now,s){c.save();c.globalCompositeOperation='lighter';glowDot(fx,fy-u*.8,u*1.1,'#2a9aff',.25);c.restore();bqDragon(c,fx,fy,u,now,s,BQD.bluedrag)};

// ── the black hole: event horizon, photon ring, a tilted accretion disc whose far side is lensed over the top, jets, black tendrils, matter spiralling in
BQ.bh=null;
function bqBHParts(){if(BQ.bh)return BQ.bh;const L=[];for(let i=0;i<420;i++){const r=1.25+Math.pow(Math.random(),1.6)*2.4;L.push({r,a:Math.random()*6.283,l:.2+Math.random()*.5,w:Math.random()})}return BQ.bh=L}
BXD.bhole=function(c,fx,fy,u,now,s){const X=fx,Y=fy-u*.9,sw=s.sw||0,R=u*.26*(1+.1*sw),t=now/1000,tilt=-.14,ry=.22,dim=s.sealed?.55:1;c.save();
 // darkness drinks the light around it, a violet halo past that
 const dk=c.createRadialGradient(X,Y,R,X,Y,u*1.5);dk.addColorStop(0,'rgba(0,0,0,.9)');dk.addColorStop(.45,'rgba(6,2,16,.45)');dk.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=dk;c.beginPath();c.arc(X,Y,u*1.5,0,6.283);c.fill();
 c.globalCompositeOperation='lighter';glowDot(X,Y,u*1.25,'#6a4aff',.28*dim);glowDot(X,Y,R*2.2,'#ffffff',.12*dim);
 // jets
 for(const d of[-1,1]){const g=c.createLinearGradient(X,Y,X,Y+d*u*1.6);g.addColorStop(0,`rgba(235,225,255,${.6*dim+.3*sw})`);g.addColorStop(.6,`rgba(150,110,255,${.15*dim})`);g.addColorStop(1,'rgba(120,90,255,0)');c.fillStyle=g;c.beginPath();c.moveTo(X-R*.15,Y);c.lineTo(X-R*(.55+.15*Math.sin(t*3)),Y+d*u*1.6);c.lineTo(X+R*(.55+.15*Math.cos(t*3)),Y+d*u*1.6);c.lineTo(X+R*.15,Y);c.fill()}
 c.globalCompositeOperation='source-over';
 // thin black tendrils like ink hair, behind
 const tend=(k,front)=>{const a0=k/12*6.283+Math.sin(t*.4+k*1.3)*.35,len=u*(.75+.3*Math.sin(t*.7+k*1.9)),w0=u*.028;const pts=[];for(let j=0;j<=18;j++){const q=j/18,a=a0+Math.sin(t*1.2+q*5+k)*.55*q,d=R*.95+len*q;pts.push([X+Math.cos(a)*d,Y+Math.sin(a)*d*.8,w0*(1-q)+u*.002])}
  c.fillStyle='#030206';c.beginPath();for(let j=0;j<=18;j++){const[x,y,w]=pts[j],n=pts[Math.min(18,j+1)],p=pts[Math.max(0,j-1)],tx=n[0]-p[0],ty=n[1]-p[1],l=Math.hypot(tx,ty)||1;j?c.lineTo(x-ty/l*w,y+tx/l*w):c.moveTo(x-ty/l*w,y+tx/l*w)}for(let j=18;j>=0;j--){const[x,y,w]=pts[j],n=pts[Math.min(18,j+1)],p=pts[Math.max(0,j-1)],tx=n[0]-p[0],ty=n[1]-p[1],l=Math.hypot(tx,ty)||1;c.lineTo(x+ty/l*w,y-tx/l*w)}c.closePath();c.fill();
  c.strokeStyle=front?'rgba(235,228,255,.6)':'rgba(170,150,230,.3)';c.lineWidth=Math.max(1,u*.0025);c.beginPath();pts.forEach(([x,y],j)=>j?c.lineTo(x,y-u*.004):c.moveTo(x,y));c.stroke()};
 for(let k=0;k<12;k++)if(k%2)tend(k,0);
 // the accretion disc: banded rings, brighter on the side that turns toward you, particles streaming round
 const parts=bqBHParts(),ring=(back)=>{c.save();c.translate(X,Y);c.rotate(tilt);c.globalCompositeOperation='lighter';
   for(let k=0;k<16;k++){const rr=R*(1.28+k*.15),a=(1-k/16)*(.55+.12*Math.sin(t*2+k*1.7))*dim*(1+.6*sw),g=c.createLinearGradient(-rr,0,rr,0),cc=k<4?'255,246,228':k<9?'232,214,255':'160,130,255';g.addColorStop(0,`rgba(${cc},${a})`);g.addColorStop(.5,`rgba(${cc},${a*.55})`);g.addColorStop(1,`rgba(${cc},${a*.25})`);
    c.strokeStyle=g;c.lineWidth=R*(k<4?.11:.08);c.beginPath();c.ellipse(0,0,rr,rr*ry,0,back?Math.PI:0,back?6.283:Math.PI);c.stroke()}
   for(const p of parts){const a=p.a+t*(1.8/Math.pow(p.r,1.5))*(1+sw),sa=Math.sin(a);if(back?sa>0:sa<=0)continue;const r=p.r*R*1.05+R*.1,a2=a+p.l/p.r,dop=.5+.5*Math.cos(a);c.strokeStyle=`rgba(255,250,240,${Math.min(1,(.3+.7*p.w)*dop*dim)})`;c.lineWidth=Math.max(1,u*(.003+.006*p.w));c.beginPath();c.ellipse(0,0,r,r*ry,0,a,a2);c.stroke()}
   c.restore()};
 ring(1);
 // the far side of the disc, bent by gravity into a halo over and under the hole
 c.save();c.translate(X,Y);c.globalCompositeOperation='lighter';for(let k=0;k<7;k++){const rr=R*(1.16+k*.1),a=(.95-k*.12)*dim;c.strokeStyle=`rgba(${k<3?'255,248,236':'214,196,255'},${a})`;c.lineWidth=R*(k<2?.09:.06);c.beginPath();c.ellipse(0,R*.06,rr,rr*.95,tilt,Math.PI*1.03,Math.PI*1.97);c.stroke()}
 for(let k=0;k<3;k++){const rr=R*(1.1+k*.06);c.strokeStyle=`rgba(255,245,235,${(.55-k*.15)*dim})`;c.lineWidth=R*.04;c.beginPath();c.ellipse(0,-R*.04,rr,rr*.92,tilt,Math.PI*.06,Math.PI*.94);c.stroke()}c.restore();
 // event horizon and photon ring
 c.globalCompositeOperation='source-over';c.fillStyle='#000';c.beginPath();c.arc(X,Y,R,0,6.283);c.fill();
 c.globalCompositeOperation='lighter';c.strokeStyle=`rgba(255,252,245,${dim})`;c.lineWidth=Math.max(1.5,R*.05);c.beginPath();c.arc(X,Y,R*1.03,0,6.283);c.stroke();
 c.globalCompositeOperation='source-over';c.fillStyle='#000';c.beginPath();c.arc(X,Y,R*.98,0,6.283);c.fill();
 // an eye opens in the dark when it strikes
 const eo=Math.max(sw,.15+.1*Math.sin(t*1.3));c.save();c.globalCompositeOperation='lighter';c.fillStyle=`rgba(220,210,255,${eo*.8})`;c.beginPath();c.ellipse(X,Y,R*.42,R*.07*eo*1.5,0,0,6.283);c.fill();c.fillStyle=`rgba(255,255,255,${eo})`;c.beginPath();c.ellipse(X,Y,R*.05*eo*1.6,R*.07*eo*1.5,0,0,6.283);c.fill();c.restore();
 ring(0);
 for(let k=0;k<12;k++)if(!(k%2))tend(k,1);
 // matter falling in
 c.globalCompositeOperation='lighter';for(let i=0;i<50;i++){const ph=(t*.22+i/50)%1,a=i*2.4+ph*10,d=u*(1.4-1.2*ph);c.fillStyle=i%3?'#e8e0ff':'#ffffff';c.globalAlpha=Math.min(1,ph*3)*(1-ph)*.9;c.fillRect(X+Math.cos(a)*d,Y+Math.sin(a)*d*.28,u*.007,u*.007)}c.globalAlpha=1;
 c.restore()};

// ── wraith / devourer / blade lord: extra grandeur around the old figures
{const W0=BXD.wraith;BXD.wraith=function(c,fx,fy,u,now,s){const t=now/1000,hx=fx,hy=fy-u*.8;c.save();c.globalCompositeOperation='lighter';
  for(let k=0;k<12;k++){const a=k/12*6.283+t*.08,L=u*(.9+.3*Math.sin(t+k*1.7));const g=c.createLinearGradient(hx,hy,hx+Math.cos(a)*L,hy+Math.sin(a)*L);g.addColorStop(0,'rgba(230,240,255,.35)');g.addColorStop(1,'rgba(230,240,255,0)');c.fillStyle=g;c.beginPath();c.moveTo(hx,hy);c.lineTo(hx+Math.cos(a-.035)*L,hy+Math.sin(a-.035)*L);c.lineTo(hx+Math.cos(a+.035)*L,hy+Math.sin(a+.035)*L);c.fill()}
  glowDot(hx,hy,u*.7,'#b8c8ff',.25);c.restore();
  // ghost hands reaching up from the ground
  c.save();c.fillStyle='rgba(8,8,12,.85)';for(let k=0;k<8;k++){const a=k/8*6.283+.3,x=fx+Math.cos(a)*u*.55,y=fy+Math.sin(a)*u*.18,h=u*(.12+.08*Math.sin(t*2+k));c.beginPath();c.moveTo(x-u*.025,y);c.quadraticCurveTo(x-u*.03,y-h*.6,x-u*.01,y-h);c.lineTo(x+u*.01,y-h*1.05);c.quadraticCurveTo(x+u*.03,y-h*.6,x+u*.025,y);c.fill()}c.restore();
  c.save();c.translate(fx,fy);c.scale(1.3,1.3);c.translate(-fx,-fy);W0(c,fx,fy,u,now,s);c.restore()}}
BQD.devour={base:'#1c2244',belly:'#46508a',scale:'#7080c8',rim:'#c0ccff',spineC:'#0e1228',eye:'#ffffff',mane:'#8a9aff',horn:'tent',fx:'void',w:.25,hs:.78,r0:.68,spine:.7,noLegs:1,tooth:'#ffffff',glow:'#6a5aff',
 extra(c,P,E,u,now,s,F){const t=now/1000;c.save();c.globalCompositeOperation='lighter';for(let i=3;i<P.length;i+=2){if(P[i].d<-.2&&!P[i].neck)continue;const A=E[i],o2=Math.sin(i*12.9898)*.7;c.globalAlpha=.4+.6*Math.abs(Math.sin(t*2+i));c.fillStyle=i%5?'#ffffff':'#c8b0ff';c.fillRect(P[i].x+A.nx*A.w*o2,P[i].y+A.ny*A.w*o2,u*.006,u*.006)}c.globalAlpha=1;
  // a small world it is about to swallow
  const H=P[0],px=H.x+F*u*.95,py=H.y+u*.3+Math.sin(t)*u*.04,pr=u*.11;c.globalCompositeOperation='source-over';const pg=c.createRadialGradient(px-pr*.4,py-pr*.4,pr*.1,px,py,pr);pg.addColorStop(0,'#d8ecff');pg.addColorStop(.5,'#3a6ac8');pg.addColorStop(1,'#08143a');c.fillStyle=pg;c.beginPath();c.arc(px,py,pr,0,6.283);c.fill();
  c.globalCompositeOperation='lighter';c.strokeStyle='rgba(160,200,255,.5)';c.lineWidth=u*.006;c.beginPath();c.arc(px,py,pr*1.08,0,6.283);c.stroke();glowDot(px,py,pr*2.2,'#6ab0ff',.25);
  for(let k=0;k<14;k++){const ph=(t*.6+k/14)%1,a=k*2.2;c.globalAlpha=1-ph;c.fillStyle='#bfe0ff';c.fillRect(px+(H.x+F*u*.45-px)*ph+Math.cos(a)*pr*(1-ph),py+(H.y+u*.08-py)*ph+Math.sin(a)*pr*(1-ph),u*.006,u*.006)}c.globalAlpha=1;c.restore()}};
BXD.devour=function(c,fx,fy,u,now,s){const t=now/1000;c.save();c.globalCompositeOperation='lighter';glowDot(fx,fy-u*.7,u*1.3,'#3a2aaa',.35);glowDot(fx+u*.4,fy-u*1,u*.8,'#aa2a8a',.22);
 const rr=bxRnd(77);for(let k=0;k<80;k++){const x=fx+(rr()-.5)*u*2.4,y=fy-u*.1-rr()*u*1.6;c.globalAlpha=.3+.7*Math.abs(Math.sin(t*2+k));c.fillStyle='#fff';c.fillRect(x,y,u*.005,u*.005)}c.globalAlpha=1;c.restore();bqDragon(c,fx,fy,u,now,s,BQD.devour)};
{const B0=BXD.blade;BXD.blade=function(c,fx,fy,u,now,s){const t=now/1000;c.save();
  // a ring of floating greatswords orbiting the lord
  const sw=[];for(let k=0;k<12;k++){const a=k/12*6.283+t*.35,x=fx+Math.cos(a)*u*.7,y=fy-u*.55+Math.sin(a)*u*.2;sw.push({a,x,y,d:Math.sin(a)})}sw.sort((p,q)=>p.d-q.d);
  const one=p=>{c.save();c.translate(p.x,p.y+Math.sin(t*2+p.a)*u*.03);c.rotate(Math.PI);const L=u*.34,w=u*.035;c.fillStyle='#1a1e28';c.beginPath();c.moveTo(0,-L*.3);c.lineTo(w,L*.4);c.lineTo(0,L*.7);c.lineTo(-w,L*.4);c.closePath();c.fill();c.fillStyle='#3a4256';c.fillRect(-w*1.8,-L*.32,w*3.6,u*.012);c.fillRect(-w*.35,-L*.5,w*.7,L*.2);
   c.globalCompositeOperation='lighter';c.strokeStyle='rgba(150,220,255,.8)';c.lineWidth=Math.max(1,u*.003);c.beginPath();c.moveTo(0,-L*.25);c.lineTo(0,L*.62);c.stroke();glowDot(0,L*.7,u*.05,'#8ad8ff',.6);c.restore()};
  for(const p of sw)if(p.d<0)one(p);c.save();c.translate(fx,fy);c.scale(1.3,1.3);c.translate(-fx,-fy);B0(c,fx,fy,u,now,s);c.restore();for(const p of sw)if(p.d>=0)one(p);c.restore()}}

// ── boss draw: bigger, on its sigil, chains while sealed
{const _df=drawFoe;drawFoe=function(e,t){if(!(e.bxB&&SC&&SC.bx))return _df(e,t);const z=TZ(),u=z*16,X=sx(e.x),Y=sy(e.y),now=performance.now(),sealed=bxSealed(),T=SC.bxT,A=SC.ba,sw=A?Math.sin(Math.min(1,A.t/(A.T+.4))*Math.PI):0,side=PL.x<e.x?-1:1;
 bqSigil(X,Y,z,T.c,now,sealed);ctx.save();ctx.fillStyle='rgba(0,0,0,.45)';ctx.beginPath();ctx.ellipse(X,Y,z*4,z*1.1,0,0,6.283);ctx.fill();if(e.flash>0)ctx.filter='brightness(1.7)';if(sealed)ctx.globalAlpha=.85;
 try{BXD[T.k](ctx,X,Y,u,now,{sealed,sw,side,c:T.c})}catch(err){console.error(err)}ctx.restore();
 if(sealed){ctx.save();const sl=bxSt(SC.bx).sl;GSEAL.forEach((s,i)=>{if(sl[i])return;const a=Math.atan2(s.y-BXC.y,s.x-BXC.x),tx=X+Math.cos(a)*u*.75,ty=Y-u*.3+Math.sin(a)*u*.4,ox=X,oy=Y-u*.7;
   ctx.strokeStyle='#3a3020';ctx.lineWidth=u*.016;ctx.beginPath();ctx.moveTo(ox,oy);ctx.quadraticCurveTo((ox+tx)/2,(oy+ty)/2+u*.12,tx,ty);ctx.stroke();ctx.strokeStyle='#e8c060';ctx.setLineDash([u*.03,u*.015]);ctx.lineWidth=u*.01;ctx.stroke();ctx.setLineDash([]);
   ctx.globalCompositeOperation='lighter';glowDot(tx,ty,u*.06,'#ffd27a',.8);ctx.globalCompositeOperation='source-over'});ctx.restore()}
 else{const w=z*9,hp=Math.max(0,e.hp/e.mhp),hy=Y-u*1.35;ctx.fillStyle='rgba(0,0,0,.6)';ctx.fillRect(X-w/2,hy,w,z*.4);ctx.fillStyle=T.c;ctx.fillRect(X-w/2,hy,w*hp,z*.4)}
 label(`${T.n} · ${rName(e.r,e.s)}${sealed?' · ถูกผนึก':''}`,e.x,e.y-u*1.35/z-.3,T.c,14,1)}}
// camera pulls back further so the whole boss fits
{const _cc=clampCam;clampCam=function(snap){const b=SC&&SC.bx&&SC.foes&&SC.foes.find(e=>e.bxB&&!e.dead);if(!b)return _cc.apply(this,arguments);
 const d=hyp(b.x-PL.x,b.y-PL.y);if(d>34)return _cc.apply(this,arguments);const k=clamp((34-d)/12,0,1),z=baseZ()*(1-.58*k);cam.z=z;
 const vw=cw/z,vh=ch/z,W=SC.W*TS,H=SC.H*TS;let tx=(PL.x+(b.x-PL.x)*.5*k)*TS,ty=(PL.y+(b.y-12-PL.y)*.7*k)*TS;
 tx=W<=vw?W/2:clamp(tx,vw/2,W-vw/2);ty=H<=vh?H/2:clamp(ty,vh/2,H-vh/2);if(snap){cam.x=tx;cam.y=ty}else{cam.x+=(tx-cam.x)*.2;cam.y+=(ty-cam.y)*.2}}}
// sky goes under the old overlay
{const _o=bxOverlay;bxOverlay=function(t){try{bqSky(t)}catch(e){console.error(e)}_o(t);const A=SC.ba;if(A&&A.kind==='grav'){const z=TZ(),X=sx(A.x0),Y=sy(A.y0+1),p=Math.min(1,A.t/A.T),post=A.t>A.T;ctx.save();ctx.globalCompositeOperation='lighter';
  if(!post){for(let k=0;k<14;k++){const a0=k/14*6.283+A.t*2.5;ctx.strokeStyle=`rgba(190,160,255,${.25+.5*p})`;ctx.lineWidth=z*.12;ctx.beginPath();for(let j=0;j<=20;j++){const q=j/20,a=a0+q*2.2,d=z*(16-14*q)*(1-p*.25);j?ctx.lineTo(X+Math.cos(a)*d,Y+Math.sin(a)*d*.55):ctx.moveTo(X+Math.cos(a)*d,Y+Math.sin(a)*d*.55)}ctx.stroke()}
   ctx.strokeStyle=`rgba(255,70,120,${.3+.5*p})`;ctx.lineWidth=z*.2;ctx.beginPath();ctx.ellipse(X,Y,z*6,z*6*.55,0,0,6.283);ctx.stroke();ctx.fillStyle=`rgba(120,60,255,${.08+.15*p})`;ctx.beginPath();ctx.ellipse(X,Y,z*6*p,z*6*.55*p,0,0,6.283);ctx.fill()}
  else{const q=Math.min(1,(A.t-A.T)/.7);glowDot(X,Y,z*(6+q*10),'#d6c8ff',(1-q)*.9);ctx.strokeStyle=`rgba(255,255,255,${1-q})`;ctx.lineWidth=z*.5*(1-q)+1;ctx.beginPath();ctx.ellipse(X,Y,z*(6+q*12),z*(6+q*12)*.55,0,0,6.283);ctx.stroke()}ctx.restore()}}}
// gravity attack: drags the player toward the hole, then the disc flares
{const _s=bxAtkStart;bxAtkStart=function(b){_s(b);const A=SC.ba;if(A&&A.kind==='grav')A.T=1.9}}
{const _h=bxAtkHit;bxAtkHit=function(){const A=SC.ba;if(A&&A.kind==='grav'){shake(16);if(hyp(PL.x-A.x0,PL.y-A.y0-1)<6)hurtMe(A.b,3.2);return}return _h()}}
{const _u=update;update=function(dt){_u(dt);const A=SC&&SC.bx&&SC.ba;if(A&&A.kind==='grav'&&!A.hit&&S.p.hp>0){const dx=A.x0-PL.x,dy=A.y0+1-PL.y,d=hyp(dx,dy);if(d>1.2&&d<26){const f=Math.min(d-1,dt*(3.2+5*A.t/A.T));moveEnt(PL,dx/d*f,dy/d*f)}}}}
