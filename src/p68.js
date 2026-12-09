// ═════════════ คัมภีร์ทะเลดารา v4 (Kao: "grander"): every star-sea skill now plays over a full-screen themed sky (per book),
// the caster powers up with a themed aura + vertical glyph ring, a giant seal glyph flashes behind the title, particles are
// bigger, and every blast adds extra shock rings, debris and a light burst.
let SZCUR=null;
function szSky(b,T){const t0=performance.now();SZD(T,f=>{const e=szE(f.t,T,.35,.6),t=f.t;szScr((W,H)=>{ctx.save();ctx.globalCompositeOperation='source-over';
 const C={szf:['#02110e','#06261e','#0a3a2c'],szn:['#0a0418','#1c0a36','#2c1040'],szr:['#140200','#3a0800','#5a1200'],szm:['#01030c','#060c24','#0c1636']}[b];
 const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,C[0]);g.addColorStop(.6,C[1]);g.addColorStop(1,C[2]);ctx.globalAlpha=.86*e;ctx.fillStyle=g;ctx.fillRect(0,0,W,H);ctx.globalAlpha=1;ctx.globalCompositeOperation='lighter';
 for(let i=0;i<140;i++){const x=szR(i,1)*W,y=szR(i,2)*H*(b==='szr'?.6:1),tw=.5+.5*Math.sin(t*3+i);ctx.fillStyle=`rgba(255,255,255,${(.25+.6*szR(i,3))*tw*e})`;ctx.fillRect(x,y,1.5+szR(i,4)*1.5,1.5+szR(i,4)*1.5)}
 if(b==='szf'){for(let k=0;k<5;k++){const y0=H*(.05+k*.07);for(let s=0;s<60;s++){const u=s/60,x=u*W,top=y0+Math.sin(u*7+t*1.3+k*2)*H*.05,h=H*(.25+.15*Math.sin(u*11-t+k)),gg=ctx.createLinearGradient(0,top,0,top+h),c=k%2?'150,190,255':'120,255,190';gg.addColorStop(0,`rgba(${c},0)`);gg.addColorStop(.3,`rgba(${c},${.22*e*(.6+.4*Math.sin(u*20+t*2))})`);gg.addColorStop(1,`rgba(${c},0)`);ctx.fillStyle=gg;ctx.fillRect(x,top,W/60+1,h)}}
  for(let i=0;i<60;i++){const x=(szR(i,5)*W+Math.sin(t+i)*30)%W,y=H*(.45+.55*szR(i,6))-((t*30*szR(i,7))%(H*.4));glowDot(x,y,4+szR(i,8)*5,'#c8ffa0',e*(.5+.5*Math.sin(t*4+i)))}}
 else if(b==='szn'){for(let i=0;i<9;i++){const cx=W*(szR(i,1)*1.2-.1)+Math.sin(t*.4+i)*W*.04,cy=H*(.05+szR(i,2)*.55),r=W*(.18+szR(i,3)*.2),gg=ctx.createRadialGradient(cx,cy,0,cx,cy,r);gg.addColorStop(0,`rgba(${i%3===0?'255,110,210':i%3===1?'140,90,255':'90,140,255'},${.28*e})`);gg.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=gg;ctx.fillRect(cx-r,cy-r,r*2,r*2)}
  for(let k=0;k<7;k++){const y=H*(.72+k*.045);ctx.strokeStyle=`rgba(255,180,240,${.12*e})`;ctx.lineWidth=2;ctx.beginPath();for(let x=0;x<=W;x+=W/40)x?ctx.lineTo(x,y+Math.sin(x*.02+t*2+k)*4):ctx.moveTo(x,y);ctx.stroke()}}
 else if(b==='szr'){const sg=ctx.createRadialGradient(W*.5,-H*.1,0,W*.5,-H*.1,H*.7);sg.addColorStop(0,`rgba(255,120,40,${.45*e})`);sg.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=sg;ctx.fillRect(0,0,W,H);
  const lg=ctx.createLinearGradient(0,H*.7,0,H);lg.addColorStop(0,'rgba(0,0,0,0)');lg.addColorStop(1,`rgba(255,70,10,${.35*e})`);ctx.fillStyle=lg;ctx.fillRect(0,H*.7,W,H*.3);
  for(let i=0;i<90;i++){const x=(szR(i,5)*W+Math.sin(t*2+i)*20),y=H-((t*120*(.4+szR(i,6))+szR(i,7)*H)%H);glowDot(x,y,3+szR(i,8)*5,i%3?'#ff7020':'#ffd080',e*.9)}
  for(let k=0;k<4;k++){const y=H*(.3+k*.15);ctx.strokeStyle=`rgba(255,150,80,${.07*e})`;ctx.lineWidth=H*.02;ctx.beginPath();for(let x=0;x<=W;x+=W/30)x?ctx.lineTo(x,y+Math.sin(x*.03+t*6+k)*5):ctx.moveTo(x,y);ctx.stroke()}}
 else{const mx=W*.8,my=H*.18,mr=Math.min(W,H)*.14;glowDot(mx,my,mr*3,'#8aa0ff',.35*e);ctx.fillStyle=`rgba(225,232,255,${.55*e})`;ctx.beginPath();ctx.arc(mx,my,mr,0,6.283);ctx.fill();ctx.globalCompositeOperation='source-over';ctx.fillStyle=C[0];ctx.globalAlpha=.86*e;ctx.beginPath();ctx.arc(mx-mr*.4,my-mr*.15,mr*.92,0,6.283);ctx.fill();ctx.globalAlpha=1;ctx.globalCompositeOperation='lighter';
  for(let k=0;k<5;k++){const y=H*(.4+k*.12)+Math.sin(t*.5+k)*10,gg=ctx.createLinearGradient(0,y-30,0,y+30);gg.addColorStop(0,'rgba(0,0,0,0)');gg.addColorStop(.5,`rgba(190,205,255,${.1*e})`);gg.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=gg;ctx.fillRect(-50+((t*20*(k+1))%100),y-30,W+100,60)}
  for(let i=0;i<14;i++){const p=((t*.7+szR(i,9))%1);if(p<.25){const x=szR(i,10)*W,y=szR(i,11)*H*.5,L=W*.15;ctx.strokeStyle=`rgba(255,255,255,${(1-p/.25)*.7*e})`;ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-L*p*4,y+L*p*2);ctx.stroke()}}}
 ctx.restore()})},'g')}
function szAura(b,T){const th=SZTH[b];SZD(T,f=>{const z=TZ(),X=sx(PL.x),Y=sy(PL.y),pw=f.t<1.2?1:Math.max(.25,1-(f.t-1.2)/.8),e=szE(f.t,T,.15,.5)*pw;szLit(()=>{
  const w=z*(1.2+Math.sin(f.t*20)*.1),h=ch*1.1,g=ctx.createLinearGradient(X-w,0,X+w,0);g.addColorStop(0,SZRG(th.c,0));g.addColorStop(.5,SZRG(th.c,.55*e));g.addColorStop(1,SZRG(th.c,0));ctx.fillStyle=g;ctx.fillRect(X-w,Y-h,w*2,h);ctx.fillStyle=`rgba(255,255,255,${.6*e})`;ctx.fillRect(X-w*.12,Y-h,w*.24,h);
  for(let r=0;r<3;r++){ctx.strokeStyle=SZRG(r%2?th.c2:th.c,.7*e);ctx.lineWidth=z*.18;ctx.beginPath();ctx.ellipse(X,Y,z*(2.2+r*1.3+((f.t*2+r/3)%1)*1.2),z*(1.1+r*.65),0,0,6.283);ctx.stroke()}
  const RR=z*3.2,cy=Y-z*2.2;ctx.font=`bold ${z*.9}px "Noto Serif TC",serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=SZRG(th.c2,.9*e);for(let i=0;i<12;i++){const a=f.t*2.2+i/12*6.283,x=X+Math.cos(a)*RR*.45,y=cy+Math.sin(a)*RR,front=Math.cos(a)>0;ctx.globalAlpha=front?1:.45;ctx.fillText(th.gl[i%th.gl.length],x,y)}ctx.globalAlpha=1;
  ctx.strokeStyle=SZRG(th.c,.5*e);ctx.lineWidth=z*.12;ctx.beginPath();ctx.ellipse(X,cy,RR*.45,RR,0,0,6.283);ctx.stroke();
  for(let i=0;i<30;i++){const hh=((f.t*.9+szR(i,1))%1);szP(th,X+(szR(i,2)-.5)*z*4,Y-hh*z*9,z*.35,f.t*3+i,e*(1-hh),f.t)}glowDot(X,Y-z,z*4,th.hex,.5*e)})},'a')}
function szSeal(gl,col){SZD(1.4,(f,p)=>szScr((W,H)=>{ctx.globalCompositeOperation='lighter';const a=p<.15?p/.15:(1-p)/.85,s=Math.min(W,H)*(.55+p*.25);ctx.globalAlpha=Math.max(0,a)*.5;ctx.font=`bold ${s}px "Noto Serif TC",serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.shadowColor=col;ctx.shadowBlur=60;ctx.fillStyle=col;ctx.fillText(gl,W/2,H*.52);ctx.shadowBlur=0;
 ctx.strokeStyle=col;ctx.lineWidth=3;ctx.globalAlpha=Math.max(0,a)*.6;for(const k of[1,.86]){ctx.beginPath();ctx.arc(W/2,H*.52,s*.62*k,0,6.283);ctx.stroke()}}),'s')}
// bigger particles
{const _p=szP;szP=function(th,X,Y,s,ang,a,t){return _p.call(this,th,X,Y,s*1.3,ang,a,t)}}
// grander blasts
{const _b=szBlast;szBlast=function(th,x,y,R,m,stun,big){_b.apply(this,arguments);try{for(let k=0;k<3;k++)shock(x,y,k%2?'#ffffff':th.hex,R*(1.2+k*.5),1+k*.2,k*.12,14-k*3);sparks(x,y,th.hex,50,1,9);sparks(x,y,'#ffffff',20,1,7);
 SZD(1.3,(f,p)=>{const z=TZ(),X=sx(x),Y=sy(y);szLit(()=>{const w=z*R*.5*(1-p),h=ch*1.3,g=ctx.createLinearGradient(X-w,0,X+w,0);g.addColorStop(0,SZRG(th.c,0));g.addColorStop(.5,SZRG(th.c2,.85*(1-p)));g.addColorStop(1,SZRG(th.c,0));ctx.fillStyle=g;ctx.fillRect(X-w,Y-h,w*2,h);
  for(let i=0;i<40;i++){const a=szR(i,1)*6.283,d=z*R*1.6*Math.sqrt(p)*(.4+szR(i,2)),hh=z*R*(.8*szR(i,3))*Math.sin(p*Math.PI);szP(th,X+Math.cos(a)*d,Y+Math.sin(a)*d*.5-hh,z*.6,a+p*8,1-p,f.t)}
  ctx.strokeStyle=`rgba(255,255,255,${.8*(1-p)})`;ctx.lineWidth=z*.5*(1-p);ctx.beginPath();ctx.ellipse(X,Y,z*R*1.8*p,z*R*.9*p,0,0,6.283);ctx.stroke()})});szFlash(0,.45,th.c.join(','),.5)}catch(e){console.error(e)}}}
// the darkening now becomes the book's sky; stages keep their sigil but drop most of their own darkening
{const _d=szDim;szDim=function(T,rgb,dk){if(SZCUR){szSky(SZCUR,T);SZD(T,f=>{const e=szE(f.t,T,.3,.5);szScr((W,H)=>{const b=H*.07*e;ctx.fillStyle='#000';ctx.fillRect(0,0,W,b);ctx.fillRect(0,H-b,W,b)})},'s');return}return _d.apply(this,arguments)}}
{const _s=szStage;szStage=function(T,rgb,dk,x,y,R,gl,col){if(SZCUR){szSky(SZCUR,T);return _s.call(this,T,rgb,dk*.25,x,y,R*1.15,gl,col)}return _s.apply(this,arguments)}}
// cast: opener (sky via szDim/szStage inside the skill, aura, seal, shake) then the skill itself
{const _sc=szCast;szCast=function(t,m,tg,dx,dy){const T=TT[t.t];if(!T||!T.szb||!SZF[t.t])return _sc.apply(this,arguments);const b=T.szb;SZCUR=b;try{szAura(b,T.szu>=22?7:4.5);szSeal(T.g,SZTH[b].hex);shake(10);szFlash(0,.35,SZTH[b].c.join(','),.45);return _sc.apply(this,arguments)}finally{SZCUR=null}}}
