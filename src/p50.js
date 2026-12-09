// ═════════════ v192 (Kao): จักรวาลภายใน — after fusing the universe, the inner world becomes the player's own universe.
// Laws (S.uv.L): qi (meditation), pros (daily tribute), body (atk/def/hp), shield (slower + weaker invaders); points from
// the unlock, every 7 days, and from beating invaders. Invaders from other universes break into one fused galaxy every few days;
// each comes with its own universe's rule (no qi / warped time / mirror / blood / gravity). Not beaten in 4 days → that galaxy is
// lost (unfused, its stars no longer the player's) and must be fused again through the old galaxy rift.
const UVL=[{k:'qi',g:'氣',n:'ความเข้มปราณ',d:l=>`บำเพ็ญเร็วขึ้น +${l*30}%`,c:'#9fe8ff'},{k:'pros',g:'富',n:'ความรุ่งเรือง',d:l=>`ทุกดาวส่งบรรณาการหินวิญญาณรายวัน ×${l}`,c:'#ffd27a'},
 {k:'body',g:'體',n:'กายาจักรวาล',d:l=>`โจมตี ป้องกัน โลหิต +${l*8}%`,c:'#ff9a7a'},{k:'shield',g:'盾',n:'เกราะจักรวาล',d:l=>`ผู้รุกรานมาช้าลง ${l*2} วัน และอ่อนลง ${l*5}%`,c:'#b8a8ff'}];
const UVMAX=10;
const UVK=[{n:'ทูตแห่งความว่างเปล่า',u:'จักรวาลไร้ปราณ',rule:'ใช้สกิลไม่ได้ สู้ได้ด้วยการโจมตีปกติเท่านั้น แต่ดาบแรงขึ้น ×6 และทุกครั้งที่ฟันจะตัดโลหิตผู้รุกรานอย่างน้อย 1.25% (ผู้รุกรานและทหารโลหิตเหลือ 30%)',c:'#a8a8c0',c2:'40,40,56',pal:['#1a1a24','#c8c8e0'],sk:'ความว่างเปล่ากลืนกิน'},
 {n:'จ้าวนาฬิกาแตกสลาย',u:'จักรวาลกาลเวลาบิด',rule:'ศัตรูเร็วขึ้นเกือบสองเท่า บอสร่ายสกิลถี่ขึ้น',c:'#7fd8ff',c2:'20,60,90',pal:['#0a2a3a','#9fe8ff'],sk:'หยุดกาล'},
 {n:'เงาสะท้อนของท่าน',u:'จักรวาลกระจก',rule:'บอสคือเงาของท่านเอง และแตกร่างเงาออกมาเรื่อย ๆ',c:'#e0e0ff',c2:'30,30,50',pal:['#0a0a14','#e8e8ff'],sk:'กระจกแตก'},
 {n:'ราชันโลหิตไร้ฟ้า',u:'จักรวาลโลหิต',rule:'บอสฟื้นเลือดตลอดเวลาถ้าไม่ถูกโจมตีต่อเนื่อง',c:'#ff5a70',c2:'70,10,20',pal:['#3a0610','#ff6a7a'],sk:'ธารโลหิต'},
 {n:'ผู้บดขยี้ดารา',u:'จักรวาลแรงโน้มถ่วง',rule:'ท่านเคลื่อนที่ช้าลงครึ่งหนึ่ง บอสดึงท่านเข้าหลุมแรงโน้มถ่วง',c:'#c08aff',c2:'40,16,70',pal:['#1a0a2a','#c8a0ff'],sk:'หลุมแรงโน้มถ่วง'}];
function uvOn(){return!!(S&&S.GX&&S.GX.uniF)}
function uvS(){if(!S.uv)S.uv={pts:6,L:{qi:0,pros:0,body:0,shield:0},inv:null,next:S.day+3,won:0,lost:0};return S.uv}
const uvLv=k=>uvOn()&&S.uv?S.uv.L[k]|0:0;
const uvGap=()=>6+2*uvLv('shield');
// ── law effects
{const _m=medMul;medMul=function(){const m=_m.apply(this,arguments);try{return m*(1+.3*uvLv('qi'))}catch(e){return m}}}
{const _p=pst;pst=function(){const o=_p.apply(this,arguments);try{const b=uvLv('body');if(b&&o){const k=1+.08*b;o.atk*=k;o.def*=k;o.mhp*=k}}catch(e){}return o}}
{const _mm=mvMul;mvMul=function(){const m=_mm.apply(this,arguments);return SC&&SC.uv&&SC.uvK===4?m*.5:m}}
{const _c=cast;cast=function(slot){if(SC&&SC.uv&&SC.uvK===0){if(!SC.uvT0||performance.now()-SC.uvT0>1500){SC.uvT0=performance.now();toast('จักรวาลไร้ปราณ: ใช้สกิลไม่ได้','war')}return}return _c.apply(this,arguments)}}
// ── daily: points, tribute, invasions
function uvGal(id){return id==='x0'?S.GX.gals.find(g=>g.our):galById(id)}
function uvIsFused(g){return g&&(g.our?S.GX.ourFused:g.fused)}
function uvLoseGal(g){if(!g)return;if(g.our)S.GX.ourFused=0;else g.fused=0;const L=g.our?(S.O?S.O.stars:[]):g.stars||[];for(const s of L){s.lord=0;s.own=0;const D=S.W[swId(s)];if(D&&D.cities)for(const q of D.cities.concat(D.sects))q.own=0}}
function uvSpawn(k){const u=uvS(),gs=S.GX.gals.filter(g=>uvIsFused(g)&&!(typeof uvLordOf==='function'&&uvLordOf(g.id)));if(!gs.length){u.next=S.day+uvGap();return null}const g=gs[Math.floor(Math.random()*gs.length)];
 u.inv={gal:g.id,k:k==null?Math.floor(Math.random()*5):k,day:S.day,until:S.day+4,lv:u.won};const K=UVK[u.inv.k];
 banner('ผู้รุกรานนอกจักรวาล',`${K.n}จาก${K.u}เจาะเข้าสู่${g.name}`,K.c,3.6,1);log(`${K.n}จาก${K.u}เจาะรอยแยกเข้าสู่${g.name} · ต้องปราบภายในวันที่ ${u.inv.until} ไม่อย่างนั้นดาราจักรนี้จะถูกยึด (ดูได้ที่แผนที่แดนดาราจักร)`,'war');return u.inv}
{const _nd=newDay;newDay=function(){const r=_nd.apply(this,arguments);try{if(uvOn()){const u=uvS();
 if(S.day%7===0){u.pts++;log('จักรวาลภายในเติบโต ได้แต้มกฎแห่งจักรวาล +1','gold')}
 const p=uvLv('pros');if(p){const v=Math.round(40*V(rsOf(Lof(31,9))[0])*p);S.res.s+=v;log(`ดวงดาวในจักรวาลของท่านส่งบรรณาการ หินวิญญาณ ${nf(v)}`,'gold')}
 if(u.inv&&S.day>u.inv.until){const g=uvGal(u.inv.gal),K=UVK[u.inv.k];uvLoseGal(g);u.lost++;u.inv=null;u.next=S.day+uvGap();PS=pst();banner('ดาราจักรถูกยึด',`${g?g.name:''}ตกเป็นของ${K.n}`,'#ff6a5a',3.6,1);log(`${K.n}ยึด${g?g.name:'ดาราจักร'}ไปแล้ว ดวงดาวทั้งหมดในนั้นไม่ใช่ของท่านอีกต่อไป · หลอมดาราจักรใหม่ได้ที่แผนที่แดนดาราจักร`,'war')}
 else if(!u.inv&&S.day>=u.next)uvSpawn()}}catch(e){console.error(e)}return r}}
// ── panel + button
function uvOpen(){const u=uvS(),inv=u.inv,g=inv&&uvGal(inv.gal),K=inv&&UVK[inv.k];
 let h=headH('宇','จักรวาลภายใน','ดาราจักรและดวงดาวทั้งหมดที่ท่านหลอมรวม','#c89a40')+`<p>แต้มกฎแห่งจักรวาล: <b style="color:#ffd27a">${u.pts}</b> · ได้เพิ่มทุก 7 วัน และเมื่อปราบผู้รุกราน</p><div class="acts">`;
 for(const L of UVL){const lv=u.L[L.k]|0,cost=lv+1,ok=lv<UVMAX&&u.pts>=cost;h+=`<button class="act ${ok?'hot':'dis'}" data-a="uvl:${L.k}"><span class="g" style="color:${L.c}">${L.g}</span><span><b>${L.n} ${lv}/${UVMAX}</b><small>${lv?L.d(lv):'ยังไม่ได้ตั้งกฎ'}${lv<UVMAX?` · ขั้นต่อไป: ${L.d(lv+1)} · ใช้ ${cost} แต้ม`:' · สูงสุดแล้ว'}</small></span></button>`}
 h+='</div><h3>ผู้รุกรานนอกจักรวาล</h3>';
 if(inv)h+=`<p style="color:${K.c}"><b>${K.n}</b> จาก${K.u} บุกอยู่ที่ <b>${g?g.name:'?'}</b> · ต้องปราบภายในวันที่ ${inv.until} (เหลือ ${Math.max(0,inv.until-S.day)} วัน)</p><p class="note">กฎของ${K.u}: ${K.rule}</p><div class="bs"><button class="sbtn hot" data-a="uvgo">ไปปราบผู้รุกราน</button></div>`;
 else h+=`<p class="note">ยังสงบ · ผู้รุกรานรายต่อไปมาราววันที่ ${u.next}</p>`;
 h+=`<p class="note">ปราบแล้ว ${u.won} · เสียดาราจักรไป ${u.lost} ครั้ง · ดาราจักรที่หลอมอยู่ ${S.GX.gals.filter(uvIsFused).length}/${S.GX.gals.length}</p>`;modal(h)}
{const _ax=actX;actX=function(k,v,x){if(k==='uvl'){const u=uvS(),lv=u.L[v]|0,c=lv+1;if(lv<UVMAX&&u.pts>=c){u.pts-=c;u.L[v]=lv+1;PS=pst();toast(`${UVL.find(l=>l.k===v).n} ระดับ ${lv+1}`,'gold');dirty=1;save()}uvOpen();return true}
 if(k==='uvgo'){uvGo();return true}if(k==='uvopen'){uvOpen();return true}
 if(k==='mxd'&&v==='uv'){if(!S.GX)genGX();if(!S.GX.uniF)uaFuseAll();const u=uvS();u.inv=null;uvSpawn(((u.tk=(u.tk==null?-1:u.tk)+1))%UVK.length);uvGo(1);return true}return _ax.apply(this,arguments)}}
function uvBtn(){let b=document.getElementById('uvb');if(!S||!uvOn()){if(b)b.style.display='none';return}
 if(!b){b=document.createElement('button');b.id='uvb';b.title='จักรวาลภายใน';b.style.cssText='position:fixed;left:14px;bottom:268px;z-index:4;width:46px;height:46px;border-radius:50%;border:2px solid #e0b860;background:rgba(30,20,8,.85);color:#ffe6b0;font:700 19px serif;box-shadow:0 0 12px rgba(255,200,110,.45);cursor:pointer;padding:0';b.textContent='宇';b.onclick=ev=>{ev.stopPropagation();uvOpen()};document.body.appendChild(b)}
 const inv=S.uv&&S.uv.inv;b.style.display='block';b.style.borderColor=inv?'#ff5a5a':'#e0b860';b.style.boxShadow=inv?`0 0 ${10+6*Math.sin(performance.now()/200)}px rgba(255,80,80,.8)`:'0 0 12px rgba(255,200,110,.45)'}
setInterval(()=>{try{uvBtn()}catch(e){}},400);
// ── the breach on the galaxy map
{const _g=galMapScene;galMapScene=function(){const sc=_g.apply(this,arguments);try{if(uvOn()&&S.uv&&S.uv.inv){const g=uvGal(S.uv.inv.gal);if(g){const K=UVK[S.uv.inv.k];sc.objs.push({k:'uvinv',x:g.x,y:g.y-9,r:5,mc:K.c,lab:'ผู้รุกราน: '+K.n,use:uvOpen,draw:uvBreachDraw})}}}catch(e){console.error(e)}return sc}}
function uvBreachDraw(o,t){const inv=S.uv&&S.uv.inv;if(!inv)return;const K=UVK[inv.k],z=TZ(),X=sx(o.x),Y=sy(o.y);ctx.save();ctx.globalCompositeOperation='lighter';glowDot(X,Y,z*7,K.c,.3+.1*Math.sin(t*3));
 ctx.strokeStyle=K.c;ctx.lineWidth=z*.35;ctx.beginPath();ctx.moveTo(X,Y-z*4);for(let i=1;i<=6;i++)ctx.lineTo(X+(i%2?1:-1)*z*(.4+.3*Math.sin(t*5+i)),Y-z*4+i*z*1.35);ctx.stroke();ctx.fillStyle='rgba(0,0,0,.85)';ctx.globalCompositeOperation='source-over';ctx.beginPath();ctx.ellipse(X,Y,z*.7,z*3.4,0,0,6.283);ctx.fill();
 ctx.restore();label(`⚠ ${K.n} · เหลือ ${Math.max(0,inv.until-S.day)} วัน`,o.x,o.y-6,K.c,12,1)}
// ── the arena
const UVG={W:90,H:104,C:{x:45,y:42},R:22,ST:{x:45,y:96}};
function uvGo(test){closeModal&&closeModal();const u=uvS(),inv=u.inv;if(!inv)return;const g=uvGal(inv.gal),K=UVK[inv.k];const ret=SC&&SC.kind==='galaxy'?{x:PL.x,y:PL.y+3}:{x:g?g.x:60,y:g?g.y+6:60};
 loading(K.u,`${K.rule}`,()=>{const sc=uvScene(inv,ret);setScene(sc,sc.start.x,sc.start.y);banner(K.u,K.rule,K.c,3.4,1)})}
function uvScene(inv,ret){const{W,H,C,R:RR,ST}=UVG,K=UVK[inv.k],sc=mkScene('dun',W,H);sc.ref={w:'g',x:ret.x,y:ret.y,L:Lof(31,9),kind:'rift',name:K.u,cs:5151+inv.k,id:'uvinv'};sc.w='g';sc.uv=1;sc.uvK=inv.k;
 sc.orift={kind:'uvinv',id:'uvinv',name:K.u,L:Lof(31,9)};sc.oret={k:'galaxy',x:ret.x,y:ret.y};
 const t=sc.t,I=(x,y)=>y*W+x;t.fill(7);for(let y=2;y<H-2;y++)for(let x=2;x<W-2;x++){if(hyp(x+.5-C.x,y+.5-C.y)<RR)t[I(x,y)]=9}
 for(let y=Math.floor(C.y+RR-2);y<H-6;y++)for(let x=C.x-2;x<=C.x+1;x++)t[I(x,y)]=2;for(let y=H-12;y<H-2;y++)for(let x=C.x-6;x<=C.x+5;x++)if(hyp(x+.5-ST.x,y+.5-(ST.y-1))<5)t[I(x,y)]=9;
 for(let i=0;i<W*H;i++)sc.walk[i]=IWALK[t[i]];const c2=K.c2.split(',').map(Number);sc.pal={7:c2.map(v=>v*.4|0),9:c2.map(v=>Math.min(255,v+22)),2:c2.map(v=>Math.min(255,v+40)),0:c2};
 sc.start={x:ST.x,y:ST.y};sc.bossAt={x:C.x,y:C.y};sc.name=K.u;bakeInterior(sc);uvPaint(sc,K);sc.objs.push({k:'exit',x:ST.x,y:ST.y+3,r:1.3,portal:1});
 const shield=uvLv('shield'),hm=1000*(1+.3*(inv.lv|0))*(1-.05*shield);
 MXFT=4;const e=mkFoe(Lof(31,9),'MX',C.x,C.y,{boss:1,T:{n:K.n,sp:'man',hum:1,pal:K.pal,hp:4,at:1.8,df:1.7},name:K.n});MXFT=null;
 e.uvB=1;e.uvK=inv.k;e.mhp*=hm*(inv.k===0?.3:1);e.hp=e.mhp;e.uvW=0;e.stun=1e9;e.fsk=1e9;e.mxtg=15;e.dark=2;e.uvS=3;e.uvI=-1;if(inv.k===1&&e.spd)e.spd*=1.8;sc.foes.push(e);
 for(let i=0;i<6;i++){const a=i/6*6.283,p=nearWalk(sc,C.x+Math.cos(a)*12,C.y+Math.sin(a)*12);MXFT=4;const m=mkFoe(Lof(31,5),'MX',p.x,p.y,{T:{n:'ทหาร'+K.u.replace('จักรวาล',''),sp:'man',hum:1,pal:K.pal,hp:1.2,at:1.2,df:1.2},name:'ทหารจาก'+K.u});MXFT=null;m.uvM=1;m.mhp*=hm*.002*(inv.k===0?.3:1);m.hp=m.mhp;m.dark=2;m.mxtg=14;if(inv.k===1&&m.spd)m.spd*=1.8;sc.foes.push(m)}
 return sc}
function uvPaint(sc,K){const{W,H,C,R:RR}=UVG,c=sc.cv.getContext('2d'),T8=TS,X=C.x*T8,Y=C.y*T8;let sd=5+sc.uvK;const rr=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};c.save();
 c.globalCompositeOperation='lighter';for(let i=0;i<9;i++){const x=rr()*W*T8,y=rr()*H*T8,r=(10+rr()*25)*T8,g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(${K.c2},.5)`);g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)}
 for(let i=0;i<W*H*.6;i++){const x=rr()*W,y=rr()*H;if(sc.t[(y|0)*W+(x|0)]!==7)continue;c.fillStyle=`rgba(255,255,255,${.2+rr()*.6})`;c.fillRect(x*T8,y*T8,1,1)}
 const g=c.createRadialGradient(X,Y,0,X,Y,RR*T8);g.addColorStop(0,K.c+'30');g.addColorStop(1,K.c+'00');c.fillStyle=g;c.beginPath();c.arc(X,Y,RR*T8,0,6.283);c.fill();
 c.strokeStyle=K.c;c.globalAlpha=.6;c.lineWidth=2;for(const r of[RR-1,15,8]){c.beginPath();c.arc(X,Y,r*T8,0,6.283);c.stroke()}
 c.font=`${T8*1.5}px serif`;c.textAlign='center';c.textBaseline='middle';c.fillStyle=K.c;const gl=(['虛無空寂','時空逆流','鏡影無盡','血海無天','萬鈞重壓','叛師逆道'][sc.uvK]||'宇宙洪荒').repeat(3);for(let i=0;i<gl.length;i++){const q=i/gl.length*6.283;c.fillText(gl[i],X+Math.cos(q)*11.5*T8,Y+Math.sin(q)*11.5*T8)}
 if(sc.uvK===1){c.lineWidth=3;for(let i=0;i<12;i++){const q=i/12*6.283;c.beginPath();c.moveTo(X+Math.cos(q)*13.5*T8,Y+Math.sin(q)*13.5*T8);c.lineTo(X+Math.cos(q)*16.5*T8,Y+Math.sin(q)*16.5*T8);c.stroke()}}
 c.restore()}
// sky overlay per universe
function uvSky(t){const K=UVK[SC.uvK];ctx.save();ctx.setTransform(1,0,0,1,0,0);const W=ctx.canvas.width,H=ctx.canvas.height;const v=ctx.createRadialGradient(W/2,H/2,Math.min(W,H)*.3,W/2,H/2,Math.max(W,H)*.75);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,`rgba(${K.c2},.6)`);ctx.fillStyle=v;ctx.fillRect(0,0,W,H);
 ctx.globalCompositeOperation='lighter';if(SC.uvK===4){ctx.strokeStyle='rgba(200,150,255,.25)';ctx.lineWidth=1.5;for(let i=0;i<30;i++){const x=(i*97.3)%W,y=((t*260+i*53)%(H+80))-40;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x,y+40);ctx.stroke()}}
 else if(SC.uvK===1){ctx.strokeStyle='rgba(140,220,255,.25)';ctx.lineWidth=2;const R=Math.min(W,H)*.45;ctx.beginPath();ctx.arc(W/2,H/2,R,0,6.283);ctx.stroke();ctx.beginPath();ctx.moveTo(W/2,H/2);ctx.lineTo(W/2+Math.cos(t*2)*R,H/2+Math.sin(t*2)*R);ctx.moveTo(W/2,H/2);ctx.lineTo(W/2+Math.cos(-t*.4)*R*.6,H/2+Math.sin(-t*.4)*R*.6);ctx.stroke()}
 else if(SC.uvK===3){for(let i=0;i<24;i++){const x=(i*131.7)%W,y=((t*90+i*71)%(H+40))-20;ctx.fillStyle='rgba(255,60,80,.35)';ctx.beginPath();ctx.ellipse(x,y,2,5,0,0,6.283);ctx.fill()}}
 else if(SC.uvK===0){ctx.fillStyle='rgba(200,200,230,.05)';for(let i=0;i<40;i++)ctx.fillRect(Math.random()*W,Math.random()*H,Math.random()*60,1)}
 else{ctx.strokeStyle='rgba(230,230,255,.18)';ctx.lineWidth=1;for(let i=0;i<8;i++){ctx.beginPath();ctx.moveTo((i*211)%W,0);ctx.lineTo(((i*211)+H*.4)%W,H);ctx.stroke()}}ctx.restore()}
{const _n=nightFx;nightFx=function(t){_n.apply(this,arguments);if(!(SC&&SC.uv))return;const tf=ctx.getTransform();try{uvSky(t);uvTick(t)}catch(e){mxErr(e)}finally{ctx.setTransform(tf);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'}}}
{const _cc=clampCam;clampCam=function(snap){if(!(SC&&SC.uv))return _cc.apply(this,arguments);const{C}=UVG,d=hyp(C.x-PL.x,C.y-PL.y);if(d>34)return _cc.apply(this,arguments);const k=clamp((34-d)/14,0,1),z=baseZ()*(1-.3*k);cam.z=z;
 const vw=cw/z,vh=ch/z,W=SC.W*TS,H=SC.H*TS;let tx=(PL.x+(C.x-PL.x)*.35*k)*TS,ty=(PL.y+(C.y-3-PL.y)*.45*k)*TS;tx=W<=vw?W/2:clamp(tx,vw/2,W-vw/2);ty=H<=vh?H/2:clamp(ty,vh/2,H-vh/2);if(snap){cam.x=tx;cam.y=ty}else{cam.x+=(tx-cam.x)*.15;cam.y+=(ty-cam.y)*.15}}}
// ── boss AI
function uvBoss(){return SC&&SC.uv?SC.foes.find(e=>e.uvB&&!e.dead):null}
function uvTick(t){const e=uvBoss();if(!e)return;e.fsk=1e9;const K=UVK[e.uvK],now=performance.now()/1000;
 if(!e.uvW){if(hyp(PL.x-e.x,PL.y-e.y)<16){e.uvW=1;e.stun=0;e.aggro=true;e.uvS=2;banner(K.n,'ผู้รุกรานจาก'+K.u,K.c,3,1,1);shake(12);oaFlash(.6,K.c2);for(const m of SC.foes)if(m.uvM)m.aggro=true}return}
 if(e.uvK===3){if(e._hp0!=null&&e.hp<e._hp0)e._lh=now;e._hp0=e.hp;if(now-(e._lh||0)>1.5&&e.hp<e.mhp){e.hp=Math.min(e.mhp,e.hp+e.mhp*.005*(e._dt||.016));e._hp0=e.hp;if(Math.random()<.05)floatTxt(e.x,e.y-4,'ฟื้นโลหิต','#ff6a7a')}}
 e._dt=Math.min(.05,now-(e._lt||now));e._lt=now}
{const _ai=foeAI;foeAI=function(e,dt){if(e.uvB&&!e.uvW)return;if(e.uvM&&!e.aggro)return;const r=_ai.apply(this,arguments);try{if(e.uvB&&!e.dead&&e.uvW){e.fsk=1e9;const B=SC.bossAt,d=hyp(e.x-B.x,e.y-B.y);if(d>8){e.x=B.x+(e.x-B.x)/d*8;e.y=B.y+(e.y-B.y)/d*8}
 e.uvS-=dt;if(e.uvS<=0&&hyp(PL.x-e.x,PL.y-e.y)<28){e.uvS=(3.2+Math.random()*1.4)*(e.uvK===1?.55:1);uvCast(e)}}}catch(err){mxErr(err)}return r}}
const uvOK=e=>SC&&SC.uv&&!e.dead;
function uvName(e,n){const K=UVK[e.uvK];floatTxt(e.x,e.y-5,n+'!',K.c);fxAdd({layer:'s',T:1.6,x:e.x,y:e.y,draw(f,p){const a=p<.15?p/.15:p>.7?(1-p)/.3:1;ctx.save();ctx.setTransform(1,0,0,1,0,0);const W=ctx.canvas.width,H=ctx.canvas.height,fs=Math.round(Math.min(W*.04,H*.055));ctx.globalAlpha=Math.max(0,a);ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=`bold ${fs}px serif`;ctx.fillStyle='rgba(0,0,0,.55)';ctx.fillText(n,W/2+2,H*.16+3);ctx.fillStyle=K.c;ctx.fillText(n,W/2,H*.16);ctx.font=`${Math.round(fs*.4)}px serif`;ctx.fillStyle='#ffffff';ctx.fillText('— '+K.n+' —',W/2,H*.16+fs*.95);ctx.restore()}})}
function uvCast(e){const k=e.uvI=((e.uvI||0)+1)%4,K=UVK[e.uvK];uvName(e,k===3?K.sk:['คลื่นทำลายล้าง','ฝนดาวรุกราน','ลำแสงข้ามจักรวาล'][k]);[uvRing,uvRain,uvLine,uvSpecial][k](e)}
const rgb=K=>K.c2;
function uvRing(e){const K=UVK[e.uvK],x=e.x,y=e.y,R=7.5;uaTele(x,y,R,1,K.c2.split(',').map(v=>Math.min(255,+v+150)).join(','));setTimeout(()=>{if(!uvOK(e))return;shake(10);shock(x,y,K.c,R*1.3,.5,0,6);shock(x,y,'#ffffff',R,.4,.05,4);sparks(x,y,K.c,50,1,8);if(hyp(PL.x-x,PL.y-y)<R)hurtMe(e,1.8)},1000)}
function uvRain(e){const K=UVK[e.uvK],col=K.c2.split(',').map(v=>Math.min(255,+v+150)).join(',');for(let i=0;i<6;i++)setTimeout(()=>{if(!uvOK(e))return;const x=PL.x+(Math.random()-.5)*5,y=PL.y+(Math.random()-.5)*4;uaTele(x,y,2.4,.75,col);setTimeout(()=>{if(!uvOK(e))return;shake(5);pillar(x,y,K.c,.9,.7,0);shock(x,y,K.c,3,.4,0,4);sparks(x,y,K.c,20,1,5);if(hyp(PL.x-x,PL.y-y)<2.4)hurtMe(e,1.4)},750)},i*260)}
function uvLine(e){const K=UVK[e.uvK],a=Math.atan2(PL.y-e.y,PL.x-e.x),L=30,x1=e.x+Math.cos(a)*L,y1=e.y+Math.sin(a)*L,T0=.9;let hit=0;
 fxAdd({layer:'s',T:T0+.6,x:e.x,y:e.y,draw(f,p){const t=f.t,z=TZ();ctx.save();ctx.globalCompositeOperation='lighter';ctx.lineCap='round';
  if(t<T0){ctx.strokeStyle=K.c;ctx.globalAlpha=.25+.3*Math.sin(t*20);ctx.lineWidth=z*2.4;ctx.beginPath();ctx.moveTo(sx(e.x),sy(e.y));ctx.lineTo(sx(x1),sy(y1));ctx.stroke()}
  else{const q=(t-T0)/.6;if(!f.b){f.b=1;shake(10)}for(const[w,c,al]of[[3,K.c,.5],[1.2,'#ffffff',.95]]){ctx.globalAlpha=al*(1-q);ctx.strokeStyle=c;ctx.lineWidth=z*w;ctx.beginPath();ctx.moveTo(sx(e.x),sy(e.y)-z*1.5);ctx.lineTo(sx(x1),sy(y1));ctx.stroke()}
   if(!hit&&q<.5&&segD(PL.x,PL.y,e.x,e.y,x1,y1)<1.4){hit=1;hurtMe(e,2.2)}}ctx.restore()}})}
function uvSpecial(e){const K=UVK[e.uvK];shake(8);
 if(e.uvK===0){const T=3;let hit=0,cx=PL.x,cy=PL.y;fxAdd({layer:'g',T,x:cx,y:cy,draw(f,p){cx+=(PL.x-cx)*.03;cy+=(PL.y-cy)*.03;const z=TZ(),X=sx(cx),Y=sy(cy),r=z*(4+2*p);ctx.save();const g=ctx.createRadialGradient(X,Y,0,X,Y,r);g.addColorStop(0,'rgba(0,0,0,.95)');g.addColorStop(.7,'rgba(20,20,30,.7)');g.addColorStop(1,'rgba(180,180,220,0)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(X,Y,r,r*.6,0,0,6.283);ctx.fill();ctx.restore();
  if(f.t>T-.05&&!hit){hit=1;shock(cx,cy,'#c8c8e0',5,.5,0,6);if(hyp(PL.x-cx,PL.y-cy)<4.5)hurtMe(e,2)}}});return}
 if(e.uvK===1){PL.lock=Math.max(PL.lock||0,1.4);floatTxt(PL.x,PL.y-2,'เวลาหยุดนิ่ง!','#9fe8ff');oaFlash(.4,'120,200,255');const x=PL.x,y=PL.y;for(let i=0;i<3;i++){const a=i/3*6.283,px=x+Math.cos(a)*1.2,py=y+Math.sin(a)*1.2;uaTele(px,py,2.2,1.2,'140,220,255');setTimeout(()=>{if(!uvOK(e))return;shock(px,py,'#9fe8ff',3,.4,0,4);if(hyp(PL.x-px,PL.y-py)<2.2)hurtMe(e,1.3)},1200)}return}
 if(e.uvK===2){const n=SC.foes.filter(f=>f.uvM&&f.uvClone&&!f.dead).length;for(let i=0;i<Math.min(2,4-n);i++){const p=nearWalk(SC,e.x+(i?4:-4),e.y+2);MXFT=4;const m=mkFoe(Lof(31,5),'MX',p.x,p.y,{T:{n:'เงาแตก',sp:'man',hum:1,pal:K.pal,hp:1,at:1.2,df:1},name:'เงาแตกของท่าน'});MXFT=null;m.uvM=1;m.uvClone=1;m.aggro=true;m.mhp=e.mhp*.002;m.hp=m.mhp;m.dark=2;SC.foes.push(m);sparks(p.x,p.y-1,'#ffffff',30,1,5);pillar(p.x,p.y,'#e8e8ff',.8,.8,0)}return}
 if(e.uvK===3){const x=e.x,y=e.y;e.hp=Math.min(e.mhp,e.hp+e.mhp*.01);for(let i=0;i<8;i++){const a=i/8*6.283+Math.random()*.3,x1=x+Math.cos(a)*18,y1=y+Math.sin(a)*18;let hit=0;fxAdd({layer:'s',T:1.6,x,y,draw(f,p){const t=f.t,z=TZ();ctx.save();ctx.lineCap='round';if(t<.8){ctx.strokeStyle='rgba(255,60,80,.35)';ctx.lineWidth=z*1.2;ctx.beginPath();ctx.moveTo(sx(x),sy(y));ctx.lineTo(sx(x1),sy(y1));ctx.stroke()}else{const q=(t-.8)/.8;ctx.globalCompositeOperation='lighter';ctx.strokeStyle=`rgba(255,40,70,${1-q})`;ctx.lineWidth=z*1.6;ctx.beginPath();ctx.moveTo(sx(x),sy(y));ctx.lineTo(sx(x+(x1-x)*Math.min(1,q*3)),sy(y+(y1-y)*Math.min(1,q*3)));ctx.stroke();if(!hit&&segD(PL.x,PL.y,x,y,x1,y1)<1){hit=1;hurtMe(e,1.6)}}ctx.restore()}})}return}
 if(e.uvK===4){const cx=e.x+(PL.x-e.x)*.5,cy=e.y+(PL.y-e.y)*.5,T=2.2;let hit=0;fxAdd({layer:'g',T,x:cx,y:cy,draw(f,p){const z=TZ(),X=sx(cx),Y=sy(cy);if(f.t<T-.1){const d=hyp(cx-PL.x,cy-PL.y);if(d>.6){const s=Math.min(d,(f._lt?f.t-f._lt:.016)*4.5),nx=PL.x+(cx-PL.x)/d*s,ny=PL.y+(cy-PL.y)/d*s;if(canAt(SC,nx,ny,.35)){PL.x=nx;PL.y=ny}}f._lt=f.t}
  ctx.save();ctx.globalCompositeOperation='lighter';for(let i=0;i<5;i++){const r=z*(6-((f.t*3+i)%5));ctx.strokeStyle=`rgba(200,140,255,${.5*(r/(6*z))})`;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(X,Y,r,r*.5,0,0,6.283);ctx.stroke()}ctx.globalCompositeOperation='source-over';ctx.fillStyle='rgba(10,0,20,.9)';ctx.beginPath();ctx.ellipse(X,Y,z*1.2,z*.6,0,0,6.283);ctx.fill();ctx.restore();
  if(f.t>=T-.1&&!hit){hit=1;shake(12);shock(cx,cy,'#c08aff',6,.6,0,7);sparks(cx,cy,'#e0c0ff',60,1,8);if(hyp(PL.x-cx,PL.y-cy)<4)hurtMe(e,2.2)}}})}}
// ── look: a giant figure in the colours of its universe (mirror = the player's own shape, inverted)
function uvDraw(e,t,_df){const K=UVK[e.uvK],z=TZ(),X=sx(e.x),Y=sy(e.y),f=e.moving&&Math.floor(e.f)%2?1:0;ctx.save();ctx.globalCompositeOperation='lighter';glowDot(X,Y-z*3,z*6,K.c,.25+.08*Math.sin(t*2));
 if(e.uvK===1){ctx.strokeStyle='rgba(140,220,255,.6)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(X,Y-z*3.5,z*4.5,0,6.283);ctx.stroke();ctx.beginPath();ctx.moveTo(X,Y-z*3.5);ctx.lineTo(X+Math.cos(t*3)*z*4,Y-z*3.5+Math.sin(t*3)*z*4);ctx.stroke()}
 if(e.uvK===4){for(let i=0;i<3;i++){const r=z*(3+i*1.4+Math.sin(t*2+i)*.3);ctx.strokeStyle='rgba(200,150,255,.45)';ctx.beginPath();ctx.ellipse(X,Y,r,r*.4,0,0,6.283);ctx.stroke()}}
 if(e.uvK===3){for(let i=0;i<8;i++){const a=t*.8+i*.785,r=z*3.2;glowDot(X+Math.cos(a)*r,Y-z*2+Math.sin(a)*r*.5,z*.5,'#ff3050',.7)}}
 ctx.restore();
 const L=typeof lookOf==='function'?lookOf():null,s=e.uvK===2&&L?humSpr('#0a0a14','#9a9ac8','#f0f0ff',f,heroSty(),L.hs):humSpr(K.pal[0],K.pal[1],'#0a0a0a',f,'hero');
 const sc=3.6;ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(X,Y,z*1.4,z*.5,0,0,6.283);ctx.fill();
 if(e.uvK===2){ctx.save();ctx.globalAlpha=.25;drawSpr(s,e.x+Math.sin(t*3)*.4,e.y+.35,sc*.5,PL.x<e.x,1);drawSpr(s,e.x-Math.sin(t*3)*.4,e.y+.35,sc*.5,PL.x<e.x,1);ctx.restore()}
 drawSpr(s,e.x,e.y+.35,sc*.5,PL.x<e.x,e.flash>0?.55:1);
 const top=e.y+.35-s.height*sc*.5/TS;hpBar(e.x,top-.05,e.hp/e.mhp,'#ff6a55',60);label(`${e.name} · ${rShort(e.r,e.s)}`,e.x,top-.12,K.c,11)}
{const _df=drawFoe;drawFoe=function(e,t){if(!e.uvB)return _df(e,t);const tf=ctx.getTransform();try{uvDraw(e,t,_df)}catch(err){mxErr(err)}finally{ctx.setTransform(tf);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'}}}
// ── victory
{const _bd=bossDown;bossDown=function(e){if(!(SC&&SC.uv&&e.uvB))return _bd(e);const u=uvS(),K=UVK[e.uvK];for(const m of SC.foes)if(m.uvM&&!m.dead){m.hp=0;m.dead=1}
 u.won++;u.pts+=3;u.inv=null;u.next=S.day+uvGap();const got=['แต้มกฎแห่งจักรวาล +3'];for(let i=0;i<2;i++){try{const it=mkItem(15,['wpn','arm','acc'][Math.floor(Math.random()*3)]);it.pot=Math.max(it.pot|0,4);S.inv.push(it);got.push(it.n)}catch(x){}}try{const D=dkS();D.osh=(D.osh|0)+15;got.push('ผลึกทมิฬต้นกำเนิด ×15')}catch(x){}
 banner('ขับไล่ผู้รุกราน',`${K.n}ถูกทำลาย · ${got[0]}`,K.c,3.6,1);log(`ปราบ${K.n}จาก${K.u} · ได้รับ ${got.join(', ')}`,'gold');oaFlash(.7,K.c2);sparks(e.x,e.y-2,K.c,100,1,10);shake(18);
 const c=nearWalk(SC,e.x,e.y+2);SC.items.push({k:'chest',x:c.x,y:c.y});const p=nearWalk(SC,e.x+3,e.y+4);SC.objs.push({k:'exit',x:p.x,y:p.y,r:1.3,portal:1});PS=pst();dirty=1;save()}}
// unlock message on the universe fusion
{const _f=uaFuseAll;uaFuseAll=function(){const n=_f.apply(this,arguments);try{const fresh=!S.uv;uvS();if(fresh)setTimeout(()=>{log('โลกภายในกลายเป็นจักรวาลภายใน · ตั้งกฎแห่งจักรวาลได้ที่ปุ่ม 宇 · ระวังผู้รุกรานจากจักรวาลอื่น','gold')},1500)}catch(e){}return n}}
// test button
{const _mp=mxPanel;mxPanel=function(){_mp.apply(this,arguments);try{const el=document.getElementById('mxdemo');if(el&&!el.querySelector('[data-a="mxd:uv"]')){const b=document.createElement('button');b.dataset.a='mxd:uv';b.textContent='宇 ผู้รุกรานนอกจักรวาล (กดซ้ำ = แบบถัดไป)';b.style.cssText='font:600 13px Anuphan,sans-serif;padding:7px 10px;border-radius:8px;border:1px solid #e0b860;background:rgba(40,28,8,.88);color:#ffe6b0;text-align:left;cursor:pointer';el.appendChild(b)}}catch(e){}}}
setTimeout(()=>{if(window.__G)Object.assign(window.__G,{uvS,uvOpen,uvSpawn,uvGo,uvBoss,uvLoseGal,newDay:()=>newDay(),uvCast:k=>{const e=uvBoss();if(e){e.uvW=1;e.stun=0;e.aggro=true;e.uvI=k-1;uvCast(e)}}})},0);
