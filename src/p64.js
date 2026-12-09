// ═════════════ หอคอยแสงจันทร์: the special zone of ทุ่งดาวเงิน (SKI[0]) — a silver tower of 9 floors.
// every floor is a round moonlit hall full of moon beasts; clear it and the stairs up open. floors 3 and 6 have a guardian and
// a moon pool; the top floor holds เทพอสูรจันทร์เงิน and the moonlight pool, the best cultivation pool of the star sea.
const MTWN='หอคอยแสงจันทร์',MTWF=9;
const mtwS=()=>S.mtw||(S.mtw={top:0,gd:{},bu:0,ch:{}});
const MTWT=[
 {n:'หมาป่าจันทร์เงิน',sp:'wolf',pal:['#c8d4f0','#1a1e30'],hp:1.1,at:1.8,df:1},
 {n:'ผู้พิทักษ์หินจันทร์',sp:'ape',pal:['#9aa8c8','#14182a'],hp:2.2,at:1.3,df:2},
 {n:'นกฮูกแสงจันทร์',sp:'bird',pal:['#e8f0ff','#20243a'],hp:.9,at:1.7,df:.9,rng:1},
 {n:'นักรบเงาจันทร์',sp:'man',hum:1,pal:['#3a4060','#d8e0ff'],hp:1.4,at:1.9,df:1.2}];
const MTWG={n:'ผู้พิทักษ์ชั้นจันทรา',sp:'man',hum:1,pal:['#4a5070','#f0f4ff'],hp:3.2,at:2,df:1.6};
const MTWB={n:'เทพอสูรจันทร์เงิน',sp:'man',hum:1,pal:['#2a3050','#f4f8ff'],hp:10,at:1.9,df:1.7,mtwb:1};
const MTWSK=['ลำแสงจันทราพิพากษา','คมจันทร์เสี้ยวพันเล่ม','จันทร์เต็มดวงสะท้อนฟ้า'];
function mtwReg(){FOE.MTW=MTWT;if(!WD.MTW)WD.MTW={n:MTWN,g:'月',L0:Lof(31,4),L1:Lof(31,9),nC:0,nS:0,base:'m'}}
const mtwL=n=>clamp(Lof(31,Math.min(9,1+((n-1)*8/(MTWF-1)|0))),1,wcap('SKY'));
let MTWRET=null;
// ── the floor scene: a round hall, south stair down, north stair up (sealed until the floor is clear)
function mtwScene(n){const W=34,H=28,sc=mkScene('dun',W,H),t=sc.t;sc.w='SKY';sc.mtw=n;sc.ref={w:'SKY',L:mtwL(n),name:`${MTWN} ชั้น ${n}`,kind:'rift',id:'mtw'+n,cs:7};
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const dx=(x-16.5)/15.5,dy=(y-14)/12;t[y*W+x]=dx*dx+dy*dy>1?3:11}
 for(let y=H-3;y<H;y++)for(let x=15;x<=18;x++)t[y*W+x]=11;for(let y=0;y<3;y++)for(let x=15;x<=18;x++)t[y*W+x]=11;
 for(let i=0;i<W*H;i++)sc.walk[i]=IWALK[t[i]];const top=n===MTWF;sc.pal=top?{3:[26,30,56],11:[92,104,140],9:[170,190,230]}:{3:[30,34,58],11:[70,80,112],9:[120,140,190]};sc.name=`${MTWN} · ชั้น ${n}`;bakeInterior(sc);
 const c=sc.cv.getContext('2d'),T=TS;c.save();c.strokeStyle='rgba(220,230,255,.35)';c.lineWidth=2;for(const r of[4.5,8.5,11]){c.beginPath();c.ellipse(16.5*T+T/2,14*T,r*T*1.25,r*T,0,0,6.283);c.stroke()}
 c.fillStyle='rgba(230,236,255,.4)';c.font=`bold ${T*1.1}px "Noto Serif TC",serif`;c.textAlign='center';c.textBaseline='middle';for(let k=0;k<12;k++){const a=k/12*6.283;c.fillText('月銀光輝夜星塔霜影潮靈天'[k],17*T+Math.cos(a)*9.8*T*1.25,14*T+Math.sin(a)*9.8*T)}c.restore();
 sc.objs.push({k:'mtwdn',x:17,y:H-1.4,r:1.8,lab:n>1?`ลงบันได · ชั้น ${n-1}`:'ออกจากหอคอย',use:()=>n>1?mtwGo(n-1,1):mtwLeave(),draw:(o,tt)=>mtwStair(o,tt,0,1)});
 if(!top)sc.objs.push({k:'mtwup',x:17,y:1.6,r:1.8,get lab(){return mtwClear()||mtwS().top>=n?`ขึ้นบันได · ชั้น ${n+1}`:'บันไดถูกผนึกด้วยแสงจันทร์ · กำจัดศัตรูให้หมด'},use:()=>{if(!(mtwClear()||mtwS().top>=n)){toast('แสงจันทร์ยังผนึกบันได · กำจัดศัตรูในชั้นนี้ให้หมดก่อน','war');return}mtwGo(n+1)},draw:(o,tt)=>mtwStair(o,tt,1,mtwClear()||mtwS().top>=n)});
 for(let k=0;k<8;k++){const a=k/8*6.283+.39,x=16.5+.5+Math.cos(a)*12.6,y=14+Math.sin(a)*9.6;sc.objs.push({k:'mtwcol',x,y,r:0,draw:mtwColumn})}
 if(n%3===0)sc.objs.push({k:'mtwpool',x:17,y:14,r:3.2,get lab(){return mtwClear()||mtwS().top>=n?`${top?'บ่อแสงจันทร์':'บ่อจันทรา'} · นั่งสมาธิ ×${mtwPM(n)}`:(top?'บ่อแสงจันทร์ · ถูกผนึกจนกว่าเทพอสูรจะล้ม':'บ่อจันทรา · ถูกผนึกจนกว่าผู้พิทักษ์จะล้ม')},use:()=>{if(!(mtwClear()||mtwS().top>=n)){toast('ผู้พิทักษ์ยังเฝ้าบ่ออยู่','war');return}PL.path=null;PL.dest=null;PL.med=true;toast(`${top?'บ่อแสงจันทร์':'บ่อจันทรา'} · ความเร็วบำเพ็ญ ×${mtwPM(n)}`,'gold')},draw:mtwPool});
 return sc}
const mtwPM=n=>n===MTWF?20:n===6?12:8;
const mtwClear=()=>!!(SC&&SC.mtw&&SC.mtwSp&&!SC.foes.some(e=>!e.dead&&e.hp>0));
function mtwFoes(sc,n){const s=mtwS(),L=mtwL(n),pts=[];for(let k=0;k<40&&pts.length<(n===MTWF?6:4+Math.ceil(n/2));k++){const a=Math.random()*6.283,r=Math.sqrt(Math.random())*.8,x=17+Math.cos(a)*r*13,y=13+Math.sin(a)*r*8.5;if(y>22||(n%3===0&&hyp(x-17,y-14)<5))continue;pts.push({x,y})}
 for(const p of pts)sc.foes.push(mkFoe(clamp(L+ri(-1,0),1,wcap('SKY')),'MTW',p.x,p.y));
 if(n%3===0&&n<MTWF&&S.day>=(s.gd[n]|0)){const e=mkFoe(clamp(L+1,1,wcap('SKY')),'MTW',17,9,{boss:1,T:MTWG,name:`${MTWG.n} ชั้น ${n}`});e.mtwG=n;sc.foes.push(e)}
 if(n===MTWF&&S.day>=(s.bu|0)){const e=mkFoe(clamp(Lof(31,9)+2,1,wcap('SKY')),'MTW',17,8,{boss:1,T:MTWB,name:MTWB.n});e.mtwB=1;e.stun=1e9;e.mtwIn=0;if(e.spd)e.spd*=.6;sc.foes.push(e)}sc.mtwSp=1}
function mtwGo(n,down){closeModal&&closeModal();n=clamp(n,1,MTWF);loading(`${MTWN} · ชั้น ${n}`,n===MTWF?'ยอดหอคอย · แสงจันทร์เต็มดวง':'บันไดเงินวนขึ้นสู่แสงจันทร์...',()=>{mtwReg();const sc=mtwScene(n);mtwFoes(sc,n);setScene(sc,17,down?3:25);S.p.where=MTWRET?{k:'world',w:'SKY',x:MTWRET.x,y:MTWRET.y}:S.p.where;
 setTimeout(()=>banner(`${MTWN} · ชั้น ${n}`,n===MTWF?`ยอดหอคอย · ${S.day>=(mtwS().bu|0)?MTWB.n+'เฝ้าบ่อแสงจันทร์':'บ่อแสงจันทร์ ×20'}`:n%3===0?'ผู้พิทักษ์ชั้นเฝ้าบ่อจันทรา':'กำจัดศัตรูให้หมดเพื่อปลดผนึกบันได','#d8e4ff',3,1),900);save()})}
function mtwLeave(){closeModal&&closeModal();const r=MTWRET||(S.W.SKY&&S.W.SKY.mtwp&&{x:S.W.SKY.mtwp.x,y:S.W.SKY.mtwp.y+3})||S.W.SKY.spawn;goWorld('SKY',{x:r.x,y:r.y})}
function mtwEnter(){if(!SC||SC.kind!=='world')return;MTWRET={x:PL.x,y:PL.y+2};const s=mtwS();if(s.top<1){mtwGo(1);return}
 let h=headH('月',MTWN,'หอคอยเงินเก้าชั้นกลางทุ่งดาวเงิน','#d8e4ff')+`<p>ท่านเคยพิชิตถึงชั้น <b style="color:#e8f0ff">${s.top}</b> · วงเวทจันทราพาไปยังชั้นที่เคยพิชิตแล้วได้</p><div style="display:flex;flex-wrap:wrap;gap:6px">`;
 for(let n=1;n<=Math.min(MTWF,s.top+1);n++)h+=`<button class="go" data-a="mtwf:${n}" style="min-width:64px">ชั้น ${n}${n%3===0?' 池':''}</button>`;modal(h+'</div>')}
function openMtwGate(){modal(headH('月',MTWN,'แดนพิเศษแห่งทุ่งดาวเงิน','#d8e4ff')+`<p>หอคอยเงินสูงเสียดฟ้าตั้งตระหง่านใต้จันทร์เต็มดวง ภายในมี <b style="color:#e8f0ff">9 ชั้น</b> แต่ละชั้นเต็มไปด้วยอสูรจันทร์ ต้องกำจัดให้หมด<b style="color:#c8d8ff">บันไดจึงจะเปิด</b></p><p>ชั้น 3 และ 6 มีผู้พิทักษ์เฝ้าบ่อจันทรา ยอดหอคอยคือ<b style="color:#f4f8ff">บ่อแสงจันทร์ ×20</b> บ่อบำเพ็ญที่ดีที่สุดในทะเลดารา เฝ้าโดย<b style="color:#c8d8ff">${MTWB.n}</b></p><button class="go" data-a="mtwgo">เข้าสู่หอคอย</button>`)}
{const _ax=actX;actX=function(k,v,x){if(k==='mtwgo'){mtwEnter();return true}if(k==='mtwf'){mtwGo(+v);return true}if(k==='mxd'&&v==='mtw'&&!window.MX_MAIN){mtwTest();return true}return _ax.apply(this,arguments)}}
// ── tick: floor cleared → first-clear chest, the top boss wakes when you come near
function mtwTick(dt){if(!SC||!SC.mtw||!S||S.p.hp<=0)return;const n=SC.mtw,s=mtwS();
 if(mtwClear()&&!SC.mtwDone){SC.mtwDone=1;const first=s.top<n;if(first)s.top=n;if(first||!(s.ch[n]>=S.day)){s.ch[n]=S.day;const c=nearWalk(SC,17,12);SC.items.push({k:'chest',x:c.x,y:c.y})}
  banner(n===MTWF?'พิชิตยอดหอคอย!':`พิชิตชั้น ${n}`,n===MTWF?'บ่อแสงจันทร์ ×20 เป็นของท่าน':'ผนึกบันไดสลาย · ขึ้นสู่ชั้นถัดไปได้','#e8f0ff',3,1);sparks(17,2,'#e8f0ff',40,1,4);save()}
 const b=SC.foes.find(e=>e.mtwB&&!e.dead);if(b){const d=hyp(b.x-PL.x,b.y-PL.y);if(!b.mtwIn&&d<12){b.mtwIn=1;b.stun=0;b.aggro=true;b.skc=2.2;banner(MTWB.n,'แสงจันทร์นี้ไม่ใช่ของผู้ใด','#d8e4ff',3,1,1);shake(14)}
  if(b.mtwIn&&!b.mtwRage&&b.hp<b.mhp*.4){b.mtwRage=1;if(b.spd)b.spd*=1.3;b.skc=Math.min(b.skc,1);banner(MTWB.n+'คลั่ง!','จันทร์เต็มดวงกลายเป็นสีเลือด · สกิลรุนแรงขึ้น','#ff9ab0',3,1,1);shake(20)}
  if(b.mtwIn&&!(b.stun>0)){b.skc-=dt;if(b.skc<=0&&d<30){b.skc=b.mtwRage?3+Math.random():4.4+Math.random()*1.4;mtwCast(b)}}}}
{const _u=update;update=function(dt){const r=_u.apply(this,arguments);try{mtwTick(dt)}catch(e){console.error(e)}return r}}
{const _mm=medMul;medMul=function(){const m=_mm.apply(this,arguments);try{if(SC&&SC.mtw&&SC.mtw%3===0&&hyp(PL.x-17,PL.y-14)<3.2&&(mtwClear()||mtwS().top>=SC.mtw))return m*mtwPM(SC.mtw)}catch(e){}return m}}
{const _bd=bossDown;bossDown=function(e){if(!(SC&&SC.mtw&&e&&(e.mtwB||e.mtwG)))return _bd.apply(this,arguments);const s=mtwS();
 if(e.mtwG){s.gd[e.mtwG]=S.day+3;const c=nearWalk(SC,e.x,e.y+1.5);SC.items.push({k:'chest',x:c.x,y:c.y});banner('ปราบ'+e.name,'บ่อจันทราถูกปลดผนึก',' #d8e4ff'.trim(),2.6,1);save();return}
 s.bu=S.day+3;for(let k=0;k<4;k++){const c=nearWalk(SC,e.x+(k-1.5)*1.8,e.y+2);SC.items.push({k:'chest',x:c.x,y:c.y})}const got=[];
 try{const g=clamp(Math.max(gOf(e.r)+1,gOf(S.p.r)),1,22),it=mkItem(g,pick(['wpn','arm','acc']));it.pot=Math.max(it.pot||0,4);S.inv.push(it);got.push(it.n)}catch(x){}try{const n=ri(6,10);addMat('h',szMT(),n);got.push(`${matName('h',szMT())} ×${n}`)}catch(x){}
 banner('ปราบ'+MTWB.n,'แสงจันทร์สงบลง · เทพอสูรจะกลับมาในอีก 3 วัน','#e8f0ff',4,1);log(`ปราบ${MTWB.n} ได้รับ ${got.join(', ')}`,'gold');pillar(e.x,e.y,'#e8f0ff',3,2);sparks(e.x,e.y-6,'#e8f0ff',120,1,10);shake(20);dirty=1;save()}}
{const _oc=openChest;openChest=function(it){if(!(SC&&SC.mtw))return _oc.apply(this,arguments);const r0=SC.ref;SC.ref={L:Lof(31,9),kind:'rift',w:'SKY'};try{return _oc.apply(this,arguments)}finally{SC.ref=r0}}}
// ── the top boss's skills
function mtwName(n,rage){fxAdd({layer:'s',T:1.8,draw(f,p){ctx.save();ctx.setTransform(DPR,0,0,DPR,0,0);ctx.globalAlpha=p<.15?p/.15:p>.7?(1-p)/.3:1;ctx.font=`bold ${Math.min(46,cw/12)}px "Noto Serif TC",Anuphan,serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.shadowColor=rage?'#ff6a90':'#a8c0ff';ctx.shadowBlur=20;ctx.fillStyle='#f4f8ff';ctx.fillText(n,cw/2,ch*.2);ctx.restore()}})}
function mtwCast(e){const i=(e.skI=((e.skI|0)+1)%3),rage=!!e.mtwRage,D=rage?1.25:1,C=rage?'255,150,180':'200,220,255';e.skS=performance.now()/1000;mtwName(MTWSK[i],rage);
 if(i===0){const n=rage?8:5;for(let k=0;k<n;k++){const T=.8,dl=k*.35;fxAdd({layer:'g',T:T+.6,delay:dl,p:null,draw(f){if(!f.p)f.p={x:PL.x,y:PL.y};const z=TZ(),X=sx(f.p.x),Y=sy(f.p.y);ctx.save();
  if(f.t<T){ctx.fillStyle=`rgba(${C},${.2+.15*Math.sin(f.t*30)})`;ctx.beginPath();ctx.ellipse(X,Y,z*1.8,z*.9,0,0,6.283);ctx.fill()}else{const q=(f.t-T)/.6;ctx.globalCompositeOperation='lighter';const g=ctx.createLinearGradient(0,0,0,Y);g.addColorStop(0,`rgba(${C},0)`);g.addColorStop(1,`rgba(255,255,255,${1-q})`);ctx.fillStyle=g;ctx.fillRect(X-z*1.2*(1-q*.5),0,z*2.4*(1-q*.5),Y);glowDot(X,Y,z*3,'#f4f8ff',1-q)}
  if(f.t>=T&&!f.hit){f.hit=1;shake(4);if(hyp(PL.x-f.p.x,PL.y-f.p.y)<1.8)hurtMe(e,1.9*D)}ctx.restore()}})}}
 else if(i===1){const n=rage?16:10;for(let k=0;k<n;k++){const a=k/n*6.283,T=1,sp=18;fxAdd({layer:'g',T:T+1.1,draw(f){const z=TZ(),X=sx(e.x),Y=sy(e.y)-z;ctx.save();if(f.t<T){ctx.strokeStyle=`rgba(${C},.35)`;ctx.lineWidth=z*.5;ctx.beginPath();ctx.moveTo(X,Y);ctx.lineTo(X+Math.cos(a)*z*16,Y+Math.sin(a)*z*16);ctx.stroke()}
  else{const q=(f.t-T)/1.1,d=q*sp,px=e.x+Math.cos(a)*d,py=e.y+Math.sin(a)*d;ctx.globalCompositeOperation='lighter';ctx.translate(sx(px),sy(py)-z);ctx.rotate(a);ctx.strokeStyle=`rgba(${C},${1-q*.6})`;ctx.lineWidth=z*.35;ctx.beginPath();ctx.arc(0,0,z*1.2,-1.2,1.2);ctx.stroke();ctx.setTransform(1,0,0,1,0,0);
   if(!f.hit&&hyp(PL.x-px,PL.y-py)<1.3){f.hit=1;hurtMe(e,1.4*D)}}ctx.restore()}})}}
 else{const R1=rage?14:11,T=1.4;fxAdd({layer:'g',T:T+.8,draw(f){const z=TZ(),X=sx(e.x),Y=sy(e.y);ctx.save();if(f.t<T){ctx.fillStyle=`rgba(${C},${.12+.08*Math.sin(f.t*18)})`;ctx.beginPath();ctx.ellipse(X,Y,z*R1,z*R1*.75,0,0,6.283);ctx.ellipse(X,Y,z*3,z*2.2,0,0,6.283,true);ctx.fill('evenodd');ctx.globalCompositeOperation='lighter';glowDot(X,Y-z*12,z*4*(f.t/T),'#f4f8ff',.8)}
  else{const q=(f.t-T)/.8;ctx.globalCompositeOperation='lighter';ctx.strokeStyle=`rgba(255,255,255,${1-q})`;ctx.lineWidth=z*(1.5-q);ctx.beginPath();ctx.ellipse(X,Y,z*R1*q,z*R1*.75*q,0,0,6.283);ctx.stroke();glowDot(X,Y-z*12,z*6*(1-q),'#f4f8ff',1-q)}
  if(f.t>=T&&!f.hit){f.hit=1;shake(16);const d=hyp(PL.x-e.x,PL.y-e.y);if(d>3&&d<R1)hurtMe(e,2.5*D)}ctx.restore()}})}}
// ── visuals: tower on the silver plain, stairs, columns, pools, moonlight in the halls, the top boss's halo
function mtwTowerDraw(o,t){const z=TZ(),X=sx(o.x),Y=sy(o.y);if(X<-z*12||X>cw+z*12||Y<-z*2||Y>ch+z*40)return;ctx.save();ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(X,Y,z*5,z*1.4,0,0,6.283);ctx.fill();
 for(let k=0;k<9;k++){const w=z*(3.6-k*.25),y0=Y-k*z*3.2,h=z*3.2;ctx.fillStyle=k%2?'#8a94b8':'#a4aed0';ctx.fillRect(X-w,y0-h,w*2,h);ctx.fillStyle='#6a7498';ctx.fillRect(X-w,y0-h,w*.35,h);ctx.fillStyle='#c8d0ec';ctx.fillRect(X-w-z*.3,y0-h,w*2+z*.6,z*.35);
  ctx.fillStyle=`rgba(230,240,255,${.5+.3*Math.sin(t*2+k)})`;ctx.fillRect(X-z*.35,y0-h*.75,z*.7,h*.45)}
 const ty=Y-9*z*3.2;ctx.fillStyle='#c8d0ec';ctx.beginPath();ctx.moveTo(X-z*1.6,ty);ctx.lineTo(X,ty-z*5);ctx.lineTo(X+z*1.6,ty);ctx.fill();ctx.fillStyle='#202840';ctx.beginPath();ctx.moveTo(X-z*1,Y);ctx.lineTo(X-z*1,Y-z*2);ctx.quadraticCurveTo(X,Y-z*3,X+z*1,Y-z*2);ctx.lineTo(X+z*1,Y);ctx.fill();
 ctx.globalCompositeOperation='lighter';glowDot(X,ty-z*7,z*4,'#f4f8ff',.5+.15*Math.sin(t));ctx.fillStyle='rgba(244,248,255,.9)';ctx.beginPath();ctx.arc(X,ty-z*7,z*1.4,0,6.283);ctx.fill();glowDot(X,Y-z*1.5,z*2,'#c8d8ff',.4);ctx.restore()}
function mtwStair(o,t,up,open){const z=TZ(),X=sx(o.x),Y=sy(o.y);ctx.save();for(let k=0;k<4;k++){ctx.fillStyle=k%2?'#8a94b8':'#a8b2d4';ctx.fillRect(X-z*(2-k*.1),Y-z*(up?k*.45:-k*.1)-z*.45,z*(4-k*.2),z*.45)}
 if(up&&!open){ctx.globalCompositeOperation='lighter';ctx.fillStyle=`rgba(200,220,255,${.35+.15*Math.sin(t*3)})`;ctx.fillRect(X-z*2.2,Y-z*3,z*4.4,z*3);ctx.fillStyle='rgba(240,246,255,.9)';ctx.font=`bold ${z*1.4}px "Noto Serif TC",serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('封',X,Y-z*1.6)}
 else{ctx.globalCompositeOperation='lighter';glowDot(X,Y-z,z*2,'#e8f0ff',.35)}ctx.restore()}
function mtwColumn(o){const z=TZ(),X=sx(o.x),Y=sy(o.y),t=performance.now()/1000;ctx.save();ctx.fillStyle='#6a7498';ctx.fillRect(X-z*.6,Y-z*4.4,z*1.2,z*4.4);ctx.fillStyle='#a8b2d4';ctx.fillRect(X-z*.6,Y-z*4.4,z*.35,z*4.4);ctx.fillStyle='#c8d0ec';ctx.fillRect(X-z*.85,Y-z*4.7,z*1.7,z*.4);ctx.fillRect(X-z*.85,Y-z*.3,z*1.7,z*.3);
 ctx.globalCompositeOperation='lighter';glowDot(X,Y-z*5.1,z*(1+.1*Math.sin(t*3+o.x)),'#e0ecff',.6);ctx.restore()}
function mtwPool(o,t){const z=TZ(),X=sx(o.x),Y=sy(o.y),R=z*3,top=SC.mtw===MTWF,on=mtwClear()||mtwS().top>=SC.mtw;ctx.save();ctx.fillStyle='#2a3050';ctx.beginPath();ctx.ellipse(X,Y,R*1.2,R*.65,0,0,6.283);ctx.fill();ctx.fillStyle=on?'#c8d8ff':'#4a5478';ctx.beginPath();ctx.ellipse(X,Y,R,R*.52,0,0,6.283);ctx.fill();
 if(on){ctx.fillStyle='#f4f8ff';ctx.beginPath();ctx.ellipse(X,Y,R*.55,R*.26,0,0,6.283);ctx.fill();ctx.globalCompositeOperation='lighter';glowDot(X,Y,R*(top?2:1.4),'#e0ecff',.35+.1*Math.sin(t*2));if(top){const g=ctx.createLinearGradient(0,0,0,Y);g.addColorStop(0,'rgba(220,235,255,0)');g.addColorStop(1,'rgba(230,240,255,.35)');ctx.fillStyle=g;ctx.fillRect(X-R*.8,0,R*1.6,Y)}
  for(let i=0;i<6;i++){const q=(t*.5+i/6)%1,a=i*1.05;glowDot(X+Math.cos(a)*R*.6,Y+Math.sin(a)*R*.3-q*z*3,z*.3*(1-q)+1,'#ffffff',1-q)}}ctx.restore()}
function mtwAmb(t){const z=TZ();ctx.save();ctx.globalCompositeOperation='lighter';for(let i=0;i<4;i++){const x=cw*(.2+i*.22);const g=ctx.createLinearGradient(x,0,x-cw*.1,ch);g.addColorStop(0,'rgba(220,230,255,.14)');g.addColorStop(1,'rgba(220,230,255,0)');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x+cw*.05,0);ctx.lineTo(x-cw*.05,ch);ctx.lineTo(x-cw*.14,ch);ctx.fill()}
 const F=SC.mtwF||(SC.mtwF=[...Array(50)].map(()=>({x:Math.random(),y:Math.random(),p:Math.random()*9,v:.3+Math.random()*.6})));for(const f of F){const y=((f.y+t*.02*f.v)%1)*ch,x=f.x*cw+Math.sin(t*f.v+f.p)*z;glowDot(x,y,z*.15,'#e8f0ff',.4+.4*Math.sin(t*2+f.p))}
 const b=SC.foes.find(e=>e.mtwB&&!e.dead);if(b){const X=sx(b.x),Y=sy(b.y),r=b.mtwRage;glowDot(X,Y-z*5,z*(8+.6*Math.sin(t*2)),r?'#ff8aa8':'#c8d8ff',.45);ctx.strokeStyle=r?'rgba(255,150,180,.8)':'rgba(220,230,255,.8)';ctx.lineWidth=z*.5;ctx.beginPath();ctx.arc(X,Y-z*5,z*5,-2.2+t*.3,1.2+t*.3);ctx.stroke()}
 ctx.globalCompositeOperation='source-over';const v=ctx.createRadialGradient(cw/2,ch/2,Math.min(cw,ch)*.3,cw/2,ch/2,Math.max(cw,ch)*.75);v.addColorStop(0,'rgba(8,10,30,0)');v.addColorStop(1,'rgba(8,10,30,.55)');ctx.fillStyle=v;ctx.fillRect(0,0,cw,ch);
 ctx.fillStyle='rgba(232,240,255,.85)';ctx.font=`600 ${Math.max(13,z*.9)}px Anuphan,sans-serif`;ctx.textAlign='right';ctx.textBaseline='top';const left=SC.foes.filter(e=>!e.dead&&e.hp>0).length;ctx.fillText(`${MTWN} · ชั้น ${SC.mtw}/${MTWF}${left?` · ศัตรูเหลือ ${left}`:' · ปลอดภัย'}`,cw-16,ch*.13);ctx.restore()}
{const _n=nightFx;nightFx=function(t){_n(t);if(SC&&SC.mtw){const tf=ctx.getTransform();try{mtwAmb(t)}catch(e){}finally{ctx.setTransform(tf);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'}}}}
{const _r=refreshWorldObjsOf;refreshWorldObjsOf=function(sc){const r=_r.apply(this,arguments);try{if(sc&&sc.kind==='world'&&sc.w==='SKY'&&S.W.SKY){const D=S.W.SKY;if(!D.mtwp){const c=SKI[0],p=nearWalk(sc,c.x+70,c.y+30);D.mtwp={x:p.x,y:p.y}}sc.objs=sc.objs.filter(o=>o.k!=='mtwgo');sc.objs.push({k:'mtwgo',x:D.mtwp.x,y:D.mtwp.y,r:3,lab:'ทางเข้า'+MTWN,use:openMtwGate,draw:mtwTowerDraw})}}catch(e){console.error(e)}return r}}
function mtwTest(){S.skyOn=1;skyReg();if(!S.W.SKY||S.W.SKY.skv!==SKV){delete S.W.SKY;delete WSC.SKY;delete TERR.SKY;for(const k in GEO)if(k.startsWith('SKY:'))delete GEO[k];genWorld('SKY')}const D=S.W.SKY;if(!D.mtwp)D.mtwp={x:SKI[0].x+70.5,y:SKI[0].y+30.5};MTWRET={x:D.mtwp.x,y:D.mtwp.y+3};
 if(SC.w!=='SKY'&&SC.kind==='world')S.skyBack={w:SC.w,x:PL.x,y:PL.y};mtwGo(1)}
{const _mp=mxPanel;mxPanel=function(){_mp.apply(this,arguments);try{const el=document.getElementById('mxdemo');if(el&&!el.querySelector('[data-a="mxd:mtw"]')){const b=document.createElement('button');b.dataset.a='mxd:mtw';b.textContent='月 เข้าหอคอยแสงจันทร์ (ทดสอบ)';b.style.cssText='font:600 13px Anuphan,sans-serif;padding:7px 10px;border-radius:8px;border:1px solid #c8d8ff;background:rgba(30,36,64,.88);color:#f4f8ff;text-align:left;cursor:pointer';el.appendChild(b)}}catch(e){}}}
setTimeout(()=>{if(window.__G)Object.assign(window.__G,{mtwGo,mtwLeave,mtwEnter,mtwTest,mtwS,mtwCast})},0);
{const _df=drawFoe;drawFoe=function(e,t){if(!(e.T&&(e.T.mtwb||e.mtwG)))return _df(e,t);const k=e.T.mtwb?2.3:1.5,X=sx(e.x),Y=sy(e.y);ctx.save();ctx.translate(X,Y);ctx.scale(k,k);ctx.translate(-X,-Y);try{_df(e,t)}finally{ctx.restore()}}}
