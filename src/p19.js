
// ═════════════ v80: คัมภีร์กระบี่ทลายพิภพ (combat slot, ล้ำค่า→เหนือดาราจักร, seven skills drawn by WSX) + วังลับโบราณกลางทะเลภพมนุษย์
const WSS=[[3,'ws1'],[4,'ws2'],[5,'ws3'],[6,'ws4'],[8,'ws5'],[9,'ws6'],[11,'ws7']],WSR=BMR,WS_MAX=11;
[[6,6,20],[9,8,28],[14,10,36],[20,12,46],[30,16,60],[45,20,80],[80,40,120]].forEach(([m,cd,sp],i)=>{const K=WSX.SK[i];TT['ws'+(i+1)]={n:K.n,g:K.gl,ty:'ws'+(i+1),m,cd,sp,wsx:i+1,d:K.d+' (คัมภีร์กระบี่ทลายพิภพ)'}});
const wsOn=()=>!!(S&&S.ws&&S.ws.on);
const wsM=()=>S&&S.ws?(1+.45*(S.ws.g-1))*2.12*1.3:0,wsSt=()=>{const g=S.ws.g,M=wsM(),k=1+.08*(g-1);return{atk:.3*M*1.5,skm:(.2*M+.4*k)*1.5,cr:.05*M*1.5}};
const wsNeed=g=>Math.round(60*cxPer(WSR[g+1]||26));
{const _tn=techName;techName=function(t){return TT[t.t]&&TT[t.t].wsx?TT[t.t].n:_tn(t)}}
// passives unlocked per grade, each above what an ordinary combat art of that grade gives
const WSP=[[3,'crd',.5,'คมกระบี่ทลายพิภพ ความเสียหายคริติคอล +50%'],[4,'swq',1,'ปราณกระบี่ การโจมตีปกติยิงคลื่นกระบี่'],[5,'cdr',.12,'คูลดาวน์วิชา -12%'],[6,'skm',.4,'เจตจำนงกระบี่ พลังวิชา +40%'],[7,'pres',.2,'กระบี่ทะลวงขอบเขต ผลของขอบเขตที่ต่างกันลดลง 20%'],[8,'triple',1,'กระบี่สามสาย การโจมตีปกติแยกเป็นสามสาย'],[9,'ls',.06,'กระบี่ดูดโลหิต ดูดโลหิต 6% ของความเสียหาย'],[10,'crush',.4,'กระบี่ทลายเกราะ เจาะป้องกัน · คริติคอล +15%'],[11,'atk',1,'ทลายพิภพ โจมตี +100% · ความเร็วโจมตี +25%']];
const xCap=o=>{o.dodge=Math.min(.45,o.dodge);o.dr=Math.min(.6,o.dr);o.cdr=Math.min(.5,o.cdr);o.pres=Math.min(.6,o.pres);o.tribres=Math.min(.7,o.tribres);o.atkspd=Math.min(.5,o.atkspd);return o};
const spxH=(P,g)=>P.map(([q,,,d])=>`<div class="spx ${g>=q?'on':''}"><i>${bmGN(q).slice(0,2)}</i>${d}</div>`).join('');
{const _ag=artAgg;artAgg=function(){const o=_ag();if(wsOn()){const q=wsSt(),g=S.ws.g;o.atk+=q.atk;o.skm+=q.skm;o.cr+=q.cr;for(const[q2,k,v]of WSP)if(g>=q2)o[k]+=v;if(g>=10)o.cr+=.15;if(g>=11)o.atkspd+=.25;xCap(o)}return o}}
function wsSync(){if(!S||!S.ws)return;for(const[g,k]of WSS)if(S.ws.g>=g&&!S.p.techs.some(t=>t.t===k)){const t={id:uid(),t:k,el:'ทอง',g:Math.min(10,S.ws.g),lv:1,wsx:1};S.p.techs.push(t);const j=S.p.on.indexOf(0);if(j>=0)S.p.on[j]=t.id}for(const t of S.p.techs)if(TT[t.t]&&TT[t.t].wsx)t.g=Math.min(10,S.ws.g);if(typeof buildSkbar==='function')buildSkbar()}
function wsGive(){if(S.ws)return;S.ws={g:3,xp:0,on:1,prev:S.p.as.cmb||null};S.p.as.cmb=null;if(S.crx&&S.crx.on)S.crx.on=0;wsSync();PS=pst();
 banner('คัมภีร์กระบี่ทลายพิภพ','วิชากระบี่โบราณ ระดับเดียวกับคัมภีร์เนตรโลหิต · ขั้นล้ำค่า','#cfe6ff',4);log('ได้รับคัมภีร์กระบี่ทลายพิภพจากแท่นบูชาในวังลับ · ปลดกระบี่แยกปฐพี · ฟื้นฟูคัมภีร์ด้วยการสังหารศัตรูขณะใช้ (ดูที่แท็บวิชา)','gold');dirty=1}
function wsXp(e){const C=S.ws;if(!C||!C.on||C.g>=WS_MAX)return;C.xp+=cxPer(e.r)*(e.boss||e.king||e.lord?8:e.chief?2:1);const nx=C.g+1;if(S.p.r<WSR[nx]){C.xp=Math.min(C.xp,wsNeed(C.g));return}
 while(C.g<WS_MAX&&C.xp>=wsNeed(C.g)&&S.p.r>=WSR[C.g+1]){C.xp-=wsNeed(C.g);C.g++;const sk=WSS.find(x=>x[0]===C.g);wsSync();PS=pst();banner('กระบี่ทลายพิภพ',`ฟื้นคืนสู่ขั้น${bmGN(C.g)}${sk?' · ปลด '+TT[sk[1]].n:''}`,bmGC(C.g),3,1);log(`คัมภีร์กระบี่ทลายพิภพฟื้นคืนสู่ขั้น${bmGN(C.g)}${sk?` ปลดสกิล ${TT[sk[1]].n}`:''}`,'gold');if(SC)pillar(PL.x,PL.y,'#cfe6ff',1.4,.8)}dirty=1}
function wsToggle(){if(!S.ws)return;S.ws.on=S.ws.on?0:1;if(S.ws.on){if(S.p.as.cmb)S.ws.prev=S.p.as.cmb;S.p.as.cmb=null;if(S.crx&&S.crx.on)S.crx.on=0}else if(!S.p.as.cmb&&S.ws.prev&&artOf(S.ws.prev))S.p.as.cmb=S.ws.prev;PS=pst();toast(S.ws.on?'ใช้คัมภีร์กระบี่ทลายพิภพ':'ถอดคัมภีร์กระบี่ทลายพิภพ',S.ws.on?'gold':'');dirty=1}
{const _ct=crxToggle;crxToggle=function(){_ct();if(S.crx&&S.crx.on&&S.ws&&S.ws.on)S.ws.on=0}}
// renders a WSX skill in the world; the stage is mirrored when the cultivator stands right of the target (glyphs are un-mirrored)
WSX.run=function(i,f,t){WSX.setCtx(ctx);const k=TZ()/30,m=f.mir?-1:1,Ps=[sx(PL.x),sy(PL.y)],Ts=[sx(f.tx),sy(f.ty)];WSX.P.x=730+m*(Ps[0]-Ts[0])/k;WSX.P.y=385+(Ps[1]-Ts[1])/k;
 if(f.dk>0){ctx.save();ctx.fillStyle=`rgba(0,0,0,${f.dk})`;ctx.fillRect(0,0,cw,ch);ctx.restore()}
 ctx.save();ctx.translate(Ts[0],Ts[1]);ctx.scale(k*m,k);ctx.translate(-730,-385);let r={};if(m<0){const ft=CanvasRenderingContext2D.prototype.fillText;ctx.fillText=function(s,x,y,w){this.save();this.translate(x,y);this.scale(-1,1);ft.call(this,s,0,0);this.restore()}}
 try{r=WSX.DO[i].draw(t)||{}}catch(e){console.error(e)}if(m<0)delete ctx.fillText;ctx.restore();f.dk=r.dark||0;if(r.shake&&(f.shk=(f.shk||0)+1)%6===0)shake(Math.min(14,r.shake*.5))};
const WSRAD=[5,6,6,7,7.5,9,12];
function wsCast(t,m,tg,dx,dy){if(!tg&&typeof nearestFoe==='function')tg=nearestFoe(12);const i=TT[t.t].wsx-1,K=WSX.SK[i],D=WSX.DO[i],x=tg?tg.x:PL.x+dx*5,y=tg?tg.y:PL.y+dy*5;
 const num=D.hits.filter(h=>typeof h[2]==='number'),mx=Math.max(...num.map(h=>h[2])),val=h=>typeof h[2]==='number'?h[2]:mx*2,tot=D.hits.reduce((a,h)=>a+val(h),0);
 fxAdd({layer:'s',T:K.T,x:PL.x,y:PL.y,tx:x,ty:y,mir:PL.x>x+.2,dk:0,hi:0,upd(f,dt){while(f.hi<D.hits.length&&f.t>=D.hits[f.hi][0]){const h=D.hits[f.hi++],w=val(h)/tot;
   for(const e of SC.foes){if(e.dead||e.civ&&!e.aggro)continue;if(hyp(e.x-f.tx,e.y-.4-f.ty)<WSRAD[i])hurtFoe(e,m*w,t.el)}}},draw(f,p){WSX.run(i,f,f.t)}})}
{const _kf=killFoe;killFoe=function(e){_kf(e);try{if(wsOn())wsXp(e)}catch(x){console.error(x)}}}
{const _ot=outerTick;outerTick=function(dt){_ot(dt);if(S&&S.ws&&S.ws.on&&S.p.as.cmb){S.ws.on=0;S.ws.prev=null;PS=pst();dirty=1}}}
function wsCard(eq){const C=S.ws,f=C.g>=WS_MAX?1:C.xp/wsNeed(C.g),nx=C.g+1,gate=C.g<WS_MAX&&S.p.r<WSR[nx],gc=bmGC(C.g),q=wsSt();
 return`<div class="it art ${eq?'on':''}" style="--gc:${gc}"><span class="g" style="color:#cfe6ff">劍</span><div><b style="color:${gc}">คัมภีร์กระบี่ทลายพิภพ <span class="sub">ขั้น${bmGN(C.g)}${C.g<WS_MAX?` · ฟื้นคืน ${C.g-2}/9`:' · สมบูรณ์'}</span></b><small>โจมตี +${Math.round(q.atk*100)}% · พลังวิชา +${Math.round(q.skm*100)}% · คริติคอล +${Math.round(q.cr*100)}% · ฟื้นฟูด้วยการสังหารศัตรู</small>
 <div class="bar" style="grid-template-columns:1fr auto"><div class="t"><i style="width:${Math.round(f*100)}%;background:${gc}"></i></div><b>${C.g>=WS_MAX?'สมบูรณ์':`${nf(C.xp)}/${nf(wsNeed(C.g))}`}</b></div>${gate?`<small style="color:#ff8a78">ขั้นถัดไปต้องถึงขอบเขต${REALM[WSR[nx]].n}</small>`:''}
 ${WSS.map(([g,k])=>`<div class="spx ${C.g>=g?'on':''}"><i>${TT[k].g}</i>${TT[k].n} <span class="sub">${C.g>=g?'':`· ขั้น${bmGN(g)}`}</span></div>`).join('')}
 <div class="note" style="margin-top:4px"><b>พลังพิเศษรายขั้น</b></div>${spxH(WSP,C.g)}</div>
 <div class="bs">${eq?'<span class="sub">ใช้อยู่</span>':'<button class="sbtn" data-a="wson">ใช้</button>'}</div></div>`}
{const _ap=artsPanel;artsPanel=function(){let h=_ap();if(!S.ws)return h;
 if(wsOn()){const empty=`<div class="it"><span class="g" style="color:${ARTC.cmb.c}">${ARTC.cmb.g}</span><div><b>${ARTC.cmb.n} · ว่าง</b>`;const i=h.indexOf(empty);if(i>=0){const j=h.indexOf('</div></div>',i)+12;h=h.slice(0,i)+wsCard(1)+h.slice(j)}else h=wsCard(1)+h}
 else{const k=h.indexOf('<h3>เคล็ดวิชาที่มี');const card=wsCard(0);if(k>=0){const e=h.indexOf('</h3>',k)+5;h=h.slice(0,e)+card+h.slice(e)}else h+=`<h3>เคล็ดวิชาที่มี</h3>`+card}
 return h}}

// ── วังลับโบราณ: floats on deep sea in ภพมนุษย์ (reachable once one can fly over sea at แก่นทอง). 128×100 map:
//    south: ลานสุสานกระบี่ (แก่นทอง) · west: เหมืองแร่ (ปฐมวิญญาณ) · east: สวนสมุนไพร (แปรเทพ) · north: วังหลัก (มหายาน) behind a gate that needs the three keys
const WSPN='วังลับโบราณกลางทะเล',WKEY=[{n:'กุญแจสุสานกระบี่',c:'#cfe6ff',z:'ลานสุสานกระบี่'},{n:'กุญแจเหมืองลึก',c:'#ffb04a',z:'เหมืองแร่'},{n:'กุญแจสวนโอสถ',c:'#7fe07a',z:'สวนสมุนไพร'}];
function wspS(){const o=S.wsp||(S.wsp={k:[0,0,0],book:0,boss:0,ch:0,until:0,open:0});return o}
const wspKeys=()=>wspS().k.filter(Boolean).length;
function wspPlace(){const D=S.W.m;if(D.wsp)return D.wsp;const t=getTerr('m'),c0=D.cities[0];let p=null;const sea=(x,y)=>{for(let dy=-8;dy<=8;dy+=2)for(let dx=-10;dx<=10;dx+=2)if(tAt(t,x+dx,y+dy)!==0)return false;return true};
 for(let rad=80;rad<1400&&!p;rad+=12)for(let k=0;k<28&&!p;k++){const a=k/28*6.283+rad*.37,x=Math.round(c0.x+Math.cos(a)*rad),y=Math.round(c0.y+Math.sin(a)*rad);if(x<30||y<30||x>WW-30||y>WH-30)continue;if(sea(x,y))p={x:x+.5,y:y+.5}}
 if(!p)p={x:D.plat.x+14,y:D.plat.y};D.wsp={id:uid(),w:'m',x:p.x,y:p.y,L:54,kind:'wsp',name:WSPN,cs:(Math.random()*1e9)|0};return D.wsp}
function drawWSPw(o,t){const z=TZ(),X=sx(o.x),b=Math.sin(t*1.3)*z*.18,Y=sy(o.y)+b;ctx.save();
 ctx.fillStyle='rgba(0,20,40,.35)';ctx.beginPath();ctx.ellipse(X,sy(o.y)+z*1.2,z*4.2,z*1.1,0,0,6.28);ctx.fill();
 ctx.globalCompositeOperation='lighter';glowDot(X,Y-z*2,z*6,'#9fd0ff',.25+.08*Math.sin(t*2));ctx.globalCompositeOperation='source-over';
 // floating rock
 ctx.fillStyle='#3a3440';ctx.beginPath();ctx.moveTo(X-z*4,Y-z*.6);ctx.lineTo(X+z*4,Y-z*.6);ctx.lineTo(X+z*1.6,Y+z*1.4);ctx.lineTo(X+z*.3,Y+z*2.6);ctx.lineTo(X-z*1.4,Y+z*1.5);ctx.closePath();ctx.fill();
 ctx.fillStyle='#5a8a5a';ctx.beginPath();ctx.ellipse(X,Y-z*.6,z*4,z*1,0,0,6.28);ctx.fill();
 // palace: platform, walls, two roofs
 ctx.fillStyle='#b8b4c8';ctx.fillRect(X-z*2.4,Y-z*1.3,z*4.8,z*.5);ctx.fillStyle='#e8e0d0';ctx.fillRect(X-z*1.9,Y-z*2.6,z*3.8,z*1.3);ctx.fillStyle='#8a2a22';for(let i=-3;i<=3;i++)ctx.fillRect(X+i*z*.55-z*.06,Y-z*2.6,z*.12,z*1.3);
 const roof=(w,y,h)=>{ctx.fillStyle='#22346a';ctx.beginPath();ctx.moveTo(X-w-z*.4,y+h);ctx.quadraticCurveTo(X-w*.6,y+h*.6,X-w*.55,y);ctx.lineTo(X+w*.55,y);ctx.quadraticCurveTo(X+w*.6,y+h*.6,X+w+z*.4,y+h);ctx.closePath();ctx.fill();ctx.fillStyle='#ffd27a';ctx.fillRect(X-w*.55,y-z*.08,w*1.1,z*.12)};
 roof(z*2.3,Y-z*3.3,z*.75);ctx.fillStyle='#e8e0d0';ctx.fillRect(X-z*1.1,Y-z*4.1,z*2.2,z*.8);roof(z*1.4,Y-z*4.8,z*.7);
 ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.5+.3*Math.sin(t*3);ctx.strokeStyle='#cfe6ff';ctx.lineWidth=Math.max(1,z*.12);ctx.beginPath();ctx.moveTo(X,Y-z*5);ctx.lineTo(X,Y-z*7.5);ctx.stroke();glowDot(X,Y-z*6.8,z*.9,'#cfe6ff',.6);
 ctx.restore();label(`劍 ${WSPN}`,o.x,o.y-7.6,'#cfe6ff',12,1)}
function openWSP(o){const d=o.ref||wspPlace(),s=wspS(),[r,ss]=rsOf(54);
 modal(headH('劍',WSPN,'วังกระบี่โบราณที่ลอยอยู่กลางทะเลภพมนุษย์','#3a5a8a')+`<p>ซากวังของสำนักกระบี่ที่สาบสูญ ข้างในแบ่งเป็น<b>ลานสุสานกระบี่</b> <b>เหมืองแร่</b> <b>สวนสมุนไพร</b> และ<b>วังหลัก</b> มีอสูรตั้งแต่ขอบเขต<b style="color:${rCol(3)}">แก่นทอง</b>ถึง<b style="color:${rCol(6)}">มหายาน</b> · ผู้เฝ้าวังหลัก <b style="color:${rCol(r)}">${rName(r,ss)}</b> · ${dangerH(r,ss)}</p>
 <p class="note">กุญแจวังหลัก ${s.k.map((v,i)=>`<b style="color:${v?WKEY[i].c:'#6a6a7a'}">${v?'✔':'✗'} ${WKEY[i].n}</b>`).join(' · ')}<br>${s.boss?'ผู้เฝ้าวังหลักถูกปราบแล้ว':'ผู้เฝ้าวังหลักยังอยู่'} · ${s.book?'เก็บคัมภีร์กระบี่แล้ว':'ว่ากันว่าคัมภีร์กระบี่วางอยู่บนแท่นบูชาในวังหลัก'}${S.day<s.until?` · แร่และสมุนไพรฟื้นตัววันที่ ${s.until}`:''}</p>
 <button class="go" data-a="wsp:go">เข้าไปสำรวจ</button>`)}
{const _r=refreshWorldObjsOf;refreshWorldObjsOf=function(sc){const r=_r(sc);try{if(sc.w==='m'&&S.W.m){const d=wspPlace();sc.objs.push({k:'wsp',ref:d,x:d.x,y:d.y,r:4,mc:'#cfe6ff',lab:`สำรวจ${WSPN}`,use:openWSP,draw:drawWSPw})}}catch(x){console.error(x)}return r}}

const WP={MR:[4,14,46,86],GR:[82,14,124,86],PR:[36,4,92,44],TR:[49,63,79,84],X:64,start:{x:64.5,y:93.5}};
function wspScene(d){const W=128,H=100,sc=mkScene('dun',W,H);sc.ref=d;sc.site=d;sc.w='m';sc.wsp=1;const old=seed;seed=d.cs;const t=sc.t,I=(x,y)=>y*W+x,inR=(x,y,R)=>x>=R[0]&&x<=R[2]&&y>=R[1]&&y<=R[3];
 sc.pal={0:[176,178,190],1:[92,146,96],2:[198,172,112],3:[58,66,100],5:[38,92,150],6:[64,118,74],8:[132,96,60],9:[74,66,72],10:[30,26,36],11:[150,120,70],12:[140,40,44]};
 t.fill(5);for(let y=0;y<H;y++)for(let x=0;x<W;x++){const dx=(x-64)/63,dy=(y-49)/50;if(dx*dx+dy*dy+(rand()-.5)*.04<1)t[I(x,y)]=1}
 // ── mine: cellular cave in MR, a guaranteed tunnel from the crossroads, unreachable pockets sealed
 const MR=WP.MR;for(let y=MR[1];y<=MR[3];y++)for(let x=MR[0];x<=MR[2];x++)if(t[I(x,y)]!==5)t[I(x,y)]=rand()<.43?10:9;
 for(let it=0;it<5;it++){const n=t.slice();for(let y=MR[1];y<=MR[3];y++)for(let x=MR[0];x<=MR[2];x++){if(t[I(x,y)]===5)continue;let c=0;for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const X=x+i,Y=y+j;if(!inR(X,Y,MR)||t[I(X,Y)]===10||t[I(X,Y)]===5)c++}n[I(x,y)]=c>=5?10:9}t.set(n)}
 {let x=MR[2],y=58;while(x>MR[0]+6){for(let j=-1;j<=1;j++)for(let i=0;i<2;i++)if(inR(x-i,y+j,MR)&&t[I(x-i,y+j)]!==5)t[I(x-i,y+j)]=9;x-=1;if(rand()<.35)y=clamp(y+(rand()<.5?-1:1),MR[1]+4,MR[3]-4)}}
 for(let y=MR[1];y<=MR[3];y++)for(let x=MR[0];x<=MR[2];x++)if(t[I(x,y)]===9&&(x===MR[0]||x===MR[2]&&(y<57||y>59)||y===MR[1]||y===MR[3]))t[I(x,y)]=10;
 // ── garden: hedge ring, trees, ponds, winding path
 const GR=WP.GR;for(let y=GR[1];y<=GR[3];y++)for(let x=GR[0];x<=GR[2];x++){if(t[I(x,y)]===5)continue;const edge=x===GR[0]||x===GR[2]||y===GR[1]||y===GR[3];t[I(x,y)]=edge&&!(x===GR[0]&&y>=56&&y<=60)?6:rand()<.09?6:1}
 for(let k=0;k<5;k++){const cx=GR[0]+8+rand()*(GR[2]-GR[0]-16),cy=GR[1]+8+rand()*(GR[3]-GR[1]-16),rx=2+rand()*3,ry=1.5+rand()*2.5;for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let x=Math.floor(cx-rx);x<=cx+rx;x++)if(((x-cx)/rx)**2+((y-cy)/ry)**2<1&&t[I(x,y)]!==5)t[I(x,y)]=5}
 {let x=GR[0],y=58;for(let s=0;s<220;s++){for(const[i,j]of[[0,0],[1,0],[0,1]])if(inR(x+i,y+j,GR)&&t[I(x+i,y+j)]!==5&&!(x+i===GR[2]||y+j===GR[1]||y+j===GR[3]))t[I(x+i,y+j)]=2;const r=rand();if(r<.5)x++;else if(r<.75)y--;else y++;x=clamp(x,GR[0],GR[2]-2);y=clamp(y,GR[1]+2,GR[3]-3);if(x>=GR[2]-2){x=GR[0]+4+Math.floor(rand()*20);y=GR[1]+3+Math.floor(rand()*(GR[3]-GR[1]-6))}}}
 // ── south: sword tomb courtyard, crossroads plaza, roads
 const TR=WP.TR;for(let y=TR[1];y<=TR[3];y++)for(let x=TR[0];x<=TR[2];x++)if(t[I(x,y)]!==5)t[I(x,y)]=0;
 for(let y=46;y<=97;y++)for(let x=62;x<=66;x++)if(t[I(x,y)]!==5||y<96)t[I(x,y)]=x===62||x===66?0:2;
 for(let y=-7;y<=7;y++)for(let x=-8;x<=8;x++)if(x*x/64+y*y/49<=1)t[I(64+x,57+y)]=x*x+y*y<9?11:0;
 for(let x=MR[2];x<=GR[0];x++)for(let y=56;y<=60;y++)if(Math.abs(x-64)>7)t[I(x,y)]=y===56||y===60?0:2;
 // ── palace: outer wall, inner wall, gate, pillars, dais, carpet
 const PR=WP.PR;for(let y=PR[1];y<=PR[3];y++)for(let x=PR[0];x<=PR[2];x++){const wall=x<PR[0]+2||x>PR[2]-2||y<PR[1]+2||y>PR[3]-2;t[I(x,y)]=wall?3:0}
 for(let x=PR[0];x<=PR[2];x++)for(let y=22;y<=23;y++)if(x<61||x>67)t[I(x,y)]=3;
 for(let x=62;x<=66;x++)for(let y=PR[3]-1;y<=PR[3];y++)t[I(x,y)]=8;
 for(const[px,py]of[[44,28],[44,36],[53,28],[53,36],[74,28],[74,36],[83,28],[83,36],[45,10],[45,16],[82,10],[82,16]])for(let j=0;j<2;j++)for(let i=0;i<2;i++)t[I(px+i,py+j)]=3;
 for(let y=6;y<=8;y++)for(let x=58;x<=70;x++)t[I(x,y)]=11;
 for(let y=9;y<=PR[3]-2;y++)for(let x=63;x<=65;x++)if(t[I(x,y)]===0)t[I(x,y)]=12;
 for(let i=0;i<W*H;i++)sc.walk[i]=t[i]===12?1:IWALK[t[i]];
 // gate stays shut until the three keys are set
 sc.gateT=[];for(let x=62;x<=66;x++)for(let y=PR[3]-1;y<=PR[3];y++)sc.gateT.push(I(x,y));if(!wspS().open)for(const i of sc.gateT)sc.walk[i]=0;
 // distances from the start, zone farthest points
 const far=(R,fx)=>{const s0=fx;const dist=new Int32Array(W*H).fill(-1);dist[s0]=0;const q=[s0];let best=s0;for(let h=0;h<q.length;h++){const c=q[h],x=c%W,y=(c/W)|0;if(inR(x,y,R)&&dist[c]>dist[best])best=c;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const j=(y+dy)*W+x+dx;if(sc.walk[j]&&dist[j]<0){dist[j]=dist[c]+1;q.push(j)}}}return{best,dist}};
 const S0=I(64,93),A=far(MR,S0);
 // seal mine/garden pockets that cannot be reached
 for(let i=0;i<W*H;i++)if(sc.walk[i]&&A.dist[i]<0&&!sc.gateT.includes(i)){const x=i%W,y=(i/W)|0;if(inR(x,y,PR))continue;t[i]=inR(x,y,MR)?10:inR(x,y,GR)?6:t[i]===1?6:t[i];sc.walk[i]=IWALK[t[i]]}
 const G2=far(GR,S0);sc.keyAt=[{x:64.5,y:72.5},{x:A.best%W+.5,y:((A.best/W)|0)+.5},{x:G2.best%W+.5,y:((G2.best/W)|0)+.5}];
 sc.start=WP.start;sc.bossAt={x:64.5,y:13.5};
 // decorations: sword steles, crystals, lamps, flowers
 for(let y=TR[1]+1;y<TR[3];y+=3)for(let x=TR[0]+1;x<TR[2];x+=3)if(Math.abs(x-64)>3&&rand()<.8)sc.deco.push(['stone',x,y]);
 for(let k=0;k<70;k++){const x=MR[0]+Math.floor(rand()*(MR[2]-MR[0])),y=MR[1]+Math.floor(rand()*(MR[3]-MR[1]));if(t[I(x,y)]===9)sc.deco.push([rand()<.3?'crystalP':'crystal',x,y])}
 for(let k=0;k<60;k++){const x=GR[0]+Math.floor(rand()*(GR[2]-GR[0])),y=GR[1]+Math.floor(rand()*(GR[3]-GR[1]));if(t[I(x,y)]===1)sc.deco.push([rand()<.5?'flower':'bush',x,y])}
 for(const[x,y]of[[39,26],[39,41],[89,26],[89,41],[60,25],[68,25],[40,6],[88,6],[60,42],[68,42],[61,45],[67,45]])sc.deco.push(['lamp',x,y]);
 seed=old;sc.name=WSPN;bakeInterior(sc);wspPaint(sc);
 sc.objs.push({k:'exit',x:WP.start.x,y:WP.start.y+1.4,r:1.3,portal:1});
 sc.objs.push({k:'wgate',x:64.5,y:PR[3]+1.6,r:3,lab:'ประตูวังหลัก',use:useWGate,draw:drawWGate});
 sc.objs.push({k:'walt',x:64.5,y:6.4,r:1.8,lab:'แท่นบูชาคัมภีร์กระบี่',use:useAltar,draw:drawAltar});
 for(const[x,y]of[[39,38],[39,30],[89,38],[89,30]])sc.objs.push({k:'wstl',x:x+.5,y:y+.5,r:0,draw:drawPillarLamp});
 return sc}
// paints the palace roof edges, the hall carpet and the throne directly onto the baked map
function wspPaint(sc){const c=sc.cv.getContext('2d'),S8=TS,PR=WP.PR;c.save();
 c.fillStyle='#22346a';c.fillRect(PR[0]*S8,PR[1]*S8,(PR[2]-PR[0]+1)*S8,S8*1.2);c.fillStyle='#ffd27a';c.fillRect(PR[0]*S8,PR[1]*S8+S8*1.2,(PR[2]-PR[0]+1)*S8,2);
 c.fillStyle='#22346a';for(let x=PR[0];x<=PR[2];x++){if(x<61||x>67)c.fillRect(x*S8,22*S8,S8,S8*.8)}c.fillStyle='#ffd27a';c.fillRect(PR[0]*S8,22*S8+S8*.8,(61-PR[0])*S8,2);c.fillRect(68*S8,22*S8+S8*.8,(PR[2]-67)*S8,2);
 // gate tower
 c.fillStyle='#22346a';c.fillRect(59*S8,(PR[3]-2)*S8,11*S8,S8*1.4);c.fillStyle='#ffd27a';c.fillRect(59*S8,(PR[3]-2)*S8+S8*1.4,11*S8,2);c.font=`bold ${S8*1.1}px "Noto Serif TC",serif`;c.textAlign='center';c.fillStyle='#ffd27a';c.fillText('劍宮',64.5*S8,(PR[3]-.9)*S8);
 // carpet trim + throne
 c.fillStyle='#ffd27a';c.fillRect(63*S8,9*S8,1,(PR[3]-11)*S8);c.fillRect(66*S8-1,9*S8,1,(PR[3]-11)*S8);
 c.fillStyle='#4a2a14';c.fillRect(62*S8,4.2*S8,5*S8,2*S8);c.fillStyle='#c89a3a';c.fillRect(62.5*S8,4.6*S8,4*S8,1.2*S8);
 // mine and garden gate arches
 for(const[x,lab]of[[46,'鑛'],[82,'藥']]){c.fillStyle='#3a2a1a';c.fillRect((x-.5)*S8,55*S8,2*S8,S8*.8);c.fillRect((x-.5)*S8,55*S8,S8*.4,6*S8);c.fillRect((x+1.1)*S8,55*S8,S8*.4,6*S8);c.fillStyle='#ffd27a';c.font=`bold ${S8}px "Noto Serif TC",serif`;c.fillText(lab,(x+.5)*S8,55.8*S8)}
 c.restore()}
function drawPillarLamp(o,t){ctx.save();ctx.globalCompositeOperation='lighter';glowDot(sx(o.x),sy(o.y)-TZ()*.6,TZ()*1.4,'#9fd0ff',.25+.1*Math.sin(t*2+o.x));ctx.restore()}
function drawWGate(o,t){const s=wspS();if(s.open)return;const z=TZ(),X=sx(o.x),Y=sy(WP.PR[3]+.9);ctx.save();ctx.globalCompositeOperation='lighter';
 for(let i=0;i<5;i++){ctx.globalAlpha=.25+.12*Math.sin(t*3+i);ctx.fillStyle=i%2?'#9fd0ff':'#cfe6ff';ctx.fillRect(X-z*2.5,Y-z*(2.2-i*.3),z*5,z*.12)}
 glowDot(X,Y-z,z*3,'#9fd0ff',.35);ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;
 s.k.forEach((v,i)=>{const x=X+(i-1)*z*1.3,y=Y+z*.6;ctx.fillStyle=v?WKEY[i].c:'#2a2a3a';ctx.beginPath();ctx.arc(x,y,z*.35,0,6.28);ctx.fill();ctx.strokeStyle='#ffd27a';ctx.lineWidth=1;ctx.stroke()});
 ctx.restore();label(`ผนึกวังหลัก · กุญแจ ${wspKeys()}/3`,o.x,WP.PR[3]-1.6,'#cfe6ff',11,1)}
function wspOpenGate(){const s=wspS();if(s.open)return;s.open=1;if(SC&&SC.wsp)for(const i of SC.gateT)SC.walk[i]=1;banner('ผนึกวังหลักสลาย','กุญแจทั้งสามเปิดประตูวังกระบี่โบราณ','#cfe6ff',3);log(`ใช้กุญแจทั้งสามเปิดประตูวังหลักแห่ง${WSPN}`,'gold');if(SC)sparks(64.5,WP.PR[3],'#cfe6ff',40,1,4);shake(8);dirty=1}
function useWGate(o){const s=wspS();if(s.open){toast('ประตูวังหลักเปิดอยู่แล้ว');return}if(wspKeys()>=3){wspOpenGate();return}
 modal(headH('鎖','ผนึกวังหลัก',`ต้องใช้กุญแจ 3 ดอก · มีแล้ว ${wspKeys()}/3`,'#3a5a8a')+`<p>ประตูถูกผนึกด้วยค่ายกลกระบี่ ช่องกุญแจสามช่องรอกุญแจจากผู้เฝ้าแต่ละเขต</p><p>${s.k.map((v,i)=>`<b style="color:${v?WKEY[i].c:'#8a8a9a'}">${v?'✔':'✗'} ${WKEY[i].n}</b> <span class="sub">· ผู้เฝ้า${WKEY[i].z}</span>`).join('<br>')}</p>`)}
function drawKey(o,t){const z=TZ(),X=sx(o.x),Y=sy(o.y)-z*(1+.2*Math.sin(t*3));ctx.save();ctx.globalCompositeOperation='lighter';glowDot(X,Y,z*1.4,WKEY[o.i].c,.6);ctx.restore();
 ctx.save();ctx.font=`900 ${Math.round(z*1.1)}px "Noto Serif TC",serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#fff';ctx.fillText('鑰',X,Y);ctx.restore();label(WKEY[o.i].n,o.x,o.y-2,WKEY[o.i].c,11,1)}
function pickKey(o){const s=wspS();SC.objs=SC.objs.filter(x=>x!==o);s.k[o.i]=1;banner(WKEY[o.i].n,`กุญแจวังหลัก ${wspKeys()}/3`,WKEY[o.i].c,2.6,1);log(`ได้รับ${WKEY[o.i].n} (${wspKeys()}/3)`,'gold');sparks(o.x,o.y,WKEY[o.i].c,24,1,3);if(wspKeys()>=3)toast('กุญแจครบแล้ว ไปที่ประตูวังหลักทางเหนือ','gold');dirty=1;save()}
function drawAltar(o,t){const z=TZ(),X=sx(o.x),Y=sy(o.y),s=wspS();ctx.save();ctx.fillStyle='#8a8aa0';ctx.fillRect(X-z*.9,Y-z*.7,z*1.8,z*.7);ctx.fillStyle='#b8b8d0';ctx.fillRect(X-z*1.1,Y-z*.85,z*2.2,z*.2);
 if(!s.book){const fy=Y-z*(2.2+.15*Math.sin(t*2));ctx.globalCompositeOperation='lighter';glowDot(X,fy,z*2.4,'#cfe6ff',.55+.15*Math.sin(t*3));ctx.globalCompositeOperation='source-over';
  ctx.translate(X,fy);ctx.rotate(Math.PI);ctx.fillStyle='#eef6ff';ctx.beginPath();ctx.moveTo(0,-z*1.3);ctx.lineTo(z*.12,z*.6);ctx.lineTo(-z*.12,z*.6);ctx.closePath();ctx.fill();ctx.fillStyle='#ffd27a';ctx.fillRect(-z*.4,z*.6,z*.8,z*.12);ctx.fillStyle='#3a2a1a';ctx.fillRect(-z*.07,z*.72,z*.14,z*.5)}
 ctx.restore();label(s.book?'แท่นบูชาว่างเปล่า':'คัมภีร์กระบี่ทลายพิภพ',o.x,o.y-3.6,'#cfe6ff',12,1)}
function useAltar(o){const s=wspS();if(s.book){toast('คัมภีร์ถูกเก็บไปแล้ว');return}s.book=1;wsGive();pillar(o.x,o.y,'#cfe6ff',2,1.2);sparks(o.x,o.y-1,'#cfe6ff',50,1,5);shake(10);save()}
function wspSpawn(sc){const s=wspS(),W=sc.W,cells=(R,ok)=>{const o=[];for(let y=R[1];y<=R[3];y++)for(let x=R[0];x<=R[2];x++){const i=y*W+x;if(sc.walk[i]&&(!ok||ok(x,y))&&hyp(x-WP.start.x,y-WP.start.y)>9)o.push({x:x+.5,y:y+.5})}return o};
 const T={tomb:[{n:'วิญญาณกระบี่ร้าง',sp:'man',pal:['#9fb4d0','#2a3448'],hp:.9,at:1.15,df:.9,hum:1},{n:'หมาป่าสุสาน',sp:'wolf',pal:['#8c96a8','#3a4458'],hp:.9,at:1,df:.9},{n:'ค้างคาวโลหิต',sp:'bird',pal:['#6a2a3a','#2a0a14'],hp:.8,at:1.15,df:.8,rng:1}],
  mine:[{n:'วานรเพลิงเหมือง',sp:'ape',pal:['#d0603a','#7a2a18'],hp:1.1,at:1.1,df:.9},{n:'อสูรผลึกแร่',sp:'ape',pal:['#9ad8ff','#3a5a7a'],hp:1.5,at:.95,df:1.4},{n:'ค้างคาวผลึก',sp:'bird',pal:['#b0a0ff','#3a2a6a'],hp:.8,at:1.2,df:.8,rng:1}],
  herb:[{n:'งูเหลือมหยก',sp:'snake',pal:['#5fc070','#2f6a3a'],hp:1,at:1,df:1.1},{n:'กวางวิญญาณ',sp:'wolf',pal:['#c8a070','#6a4a2a'],hp:1,at:.9,df:.9},{n:'ภูตบุปผาพิษ',sp:'bird',pal:['#ff9ad0','#7a2a5a'],hp:.8,at:1.25,df:.8,rng:1}],
  pal:[{n:'องครักษ์กระบี่โบราณ',sp:'man',pal:['#3a4a7a','#141a30'],hp:1.1,at:1.2,df:1.1,hum:1},{n:'หุ่นศิลาเฝ้าวัง',sp:'ape',pal:['#a8a8b8','#4a4a5a'],hp:1.7,at:1,df:1.5},{n:'ศิษย์กระบี่วิญญาณ',sp:'man',pal:['#cfe6ff','#2a3a6a'],hp:.9,at:1.25,df:.9,rng:1,hum:1}]};
 const put=(list,n,L0,L1,pool)=>{for(let k=0;k<n&&list.length;k++){const p=list.splice(Math.floor(R()*list.length),1)[0];sc.foes.push(mkFoe(ri(L0,L1),'m',p.x,p.y,{T:pick(pool)}))}};
 put(cells(WP.TR).concat(cells([50,46,78,62])),11,19,27,T.tomb);put(cells(WP.MR),18,28,36,T.mine);put(cells(WP.GR),18,37,45,T.herb);put(cells([38,24,90,42]),12,46,52,T.pal);put(cells([38,6,90,21],(x,y)=>Math.abs(x-64)>5||y>16),5,50,53,T.pal);
 const KG=[[27,T.tomb[0],'ผู้เฝ้าสุสานกระบี่'],[36,T.mine[1],'ราชาผลึกเหมืองลึก'],[45,T.herb[0],'ราชินีอสรพิษสวนโอสถ']];
 KG.forEach(([L,TT0,nm],i)=>{if(s.k[i])return;const p=sc.keyAt[i],e=mkFoe(L,'m',p.x,p.y,{chief:1,T:TT0,name:nm});e.wk=i;sc.foes.push(e)});
 if(!s.boss){const b=mkFoe(54,'m',sc.bossAt.x,sc.bossAt.y,{boss:1,name:'จ้าววิญญาณกระบี่ทลายพิภพ',T:{n:'จ้าววิญญาณกระบี่',sp:'man',pal:['#e8f0ff','#1a2a5a'],hp:3,at:1.4,df:1.3,hum:1},robe:'#1a2a5a'});b.wboss=1;sc.foes.push(b)}
 // ores in the mine, herbs in the garden: regrow 3 days after each harvest
 if(S.day>=s.until){const ore=cells(WP.MR),hb=cells(WP.GR,(x,y)=>sc.t[y*W+x]===1);for(let k=0;k<34&&ore.length;k++){const p=ore.splice(Math.floor(R()*ore.length),1)[0];sc.items.push({k:'ore',x:p.x,y:p.y,L:ri(36,50),site:1,locked:0,stone:R()<.4})}
  for(let k=0;k<34&&hb.length;k++){const p=hb.splice(Math.floor(R()*hb.length),1)[0];sc.items.push({k:'herb',x:p.x,y:p.y,L:ri(40,52),site:1,locked:0})}s.until=S.day+3}
 // treasure chests of the palace
 [[40,8],[40,18],[88,8],[88,18],[40,40],[88,40]].forEach(([x,y],i)=>{if(!(s.ch&1<<i))sc.items.push({k:'chest',x:x+.5,y:y+.5,wi:i})})}
function goWSP(){const d=wspPlace();closeModal();loading(WSPN,'วังกระบี่โบราณ · อสูรแก่นทองถึงมหายาน',()=>{const sc=wspScene(d);wspSpawn(sc);setScene(sc,WP.start.x,WP.start.y);S.p.where={k:'dun',id:d.id,w:'m'};
 const s=wspS();if(!s.seen){s.seen=1;setTimeout(()=>banner(WSPN,'เก็บกุญแจจากผู้เฝ้าสามเขต เพื่อเปิดวังหลักทางเหนือ','#cfe6ff',4),600)}})}
{const _ax=actX;actX=function(k,v,x){if(k==='wsp'){goWSP();return true}if(k==='wson'){wsToggle();return true}if(k==='aeq'&&S&&S.ws&&S.ws.on){const a=artOf(+v);if(a&&ART[a.k].c==='cmb'){S.ws.on=0;S.ws.prev=null}}return _ax(k,v,x)}}
{const _kf=killFoe;killFoe=function(e){_kf(e);try{if(SC&&SC.wsp&&e.wk!=null&&!wspS().k[e.wk]){const p=nearWalk(SC,e.x,e.y);SC.objs.push({k:'wkey',i:e.wk,x:p.x,y:p.y,r:1.4,auto:1,lab:'เก็บ'+WKEY[e.wk].n,use:pickKey,draw:drawKey})}}catch(x){console.error(x)}}}
{const _bd=bossDown;bossDown=function(e){if(!(SC&&SC.wsp))return _bd(e);const s=wspS();s.boss=1;banner('ปราบจ้าววิญญาณกระบี่',`${WSPN} · สมบัติในวังหลักเป็นของท่าน`,'#cfe6ff',3.2);log(`ปราบจ้าววิญญาณกระบี่ทลายพิภพ ผู้เฝ้าวังหลักแห่ง${WSPN}`,'gold');sparks(e.x,e.y,'#cfe6ff',40,1,5);
 const p=nearWalk(SC,e.x+2,e.y+2);SC.objs.push({k:'exit',x:p.x,y:p.y,r:1.3,portal:1});const st=Math.round(400*V(6)*RMd());S.res.s+=st;S.pill.brk[7]=(S.pill.brk[7]||0)+1;toast(`ได้รับหินวิญญาณ ${nf(st)} · ยาทะลวง${REALM[7].n}`,'gold');save()}}
{const _oc=openChest;openChest=function(it){if(!(SC&&SC.wsp&&it.wi!=null))return _oc(it);const s=wspS();s.ch|=1<<it.wi;_oc(it);
 const g=clamp(gOf(6)+2,1,10),i1=mkItem(g);i1.val=itVal(g,6);S.inv.push(i1);const a=learnArt(mkArt(clamp(g-1,1,10),pick(ARTCK)));const t=mkTech(clamp(g-1+(R()<.4?1:0),1,10));learnTech(t);S.p.fruit++;
 log(`สมบัติวังกระบี่: ${i1.n} [${GRD[g].n}] · ${artName(a)} · วิชา${techName(t)} · ผลชำระรากวิญญาณ`,'gold');save()}}
{const _u=update;update=function(dt){_u(dt);if(SC&&SC.wsp){for(const o of SC.objs)if(o.auto&&hyp(o.x-PL.x,o.y-PL.y)<1.1){o.use(o);break}if(!wspS().open&&wspKeys()>=3&&hyp(PL.x-64.5,PL.y-(WP.PR[3]+1.5))<3)wspOpenGate()}}}
setTimeout(()=>{if(window.__G)Object.assign(window.__G,{wsGive,wsXp,wsToggle,wsSync,WSX,goWSP,wspPlace,wspS,wspOpenGate,openChest,artsPanel})},0);
