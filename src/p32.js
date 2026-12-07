
// ═════════════ v125: the world map zooms and pans; secret places (caves, secret realms, beast lairs, resource sites, the origin cave)
// stay off the map until an inn patron tells of them or the player comes upon them
const knKey=(w,o)=>w+':'+o.id;
function knInit(){if(S.known)return S.known;S.known={};
 // older saves: places already fought over count as found
 for(const w in S.W){const D=S.W[w];if(!D)continue;for(const s of D.sites||[])if(s.until>0||s.done)S.known[knKey(w,s)]=1;for(const l of D.lairs||[])if(l.until>0)S.known[knKey(w,l)]=1}return S.known}
const isKnown=(w,o)=>!!(o&&o.id&&knInit()[knKey(w,o)]);
function markKnown(w,o,how){if(!o||!o.id||isKnown(w,o))return false;S.known[knKey(w,o)]=1;dirty=1;if(how)toast(`${how}${o.name||'สถานที่ลับ'} · บันทึกลงแผนที่แล้ว`,'gold');return true}
// walking close enough to see it also puts it on the map
let knT=0;{const _u=update;update=function(dt){_u(dt);if(!S||!SC||SC.kind!=='world')return;knT-=dt;if(knT>0)return;knT=.5;const D=S.W[SC.w];if(!D)return;
 for(const o of[].concat(D.duns||[],D.sites||[],D.lairs||[]))if(hyp(o.x-PL.x,o.y-PL.y)<14)markKnown(SC.w,o,'ค้นพบ')}}

// ── inn rumours now reveal the places they talk about
innTopics=function(st){const D=S.W[SC.w]||S.W[st.w],w=st.w,o=[],d=(x,y)=>`ทาง${dirTH(x-st.x,y-st.y)} ห่างไปราว ${Math.round(hyp(x-st.x,y-st.y))} ลี้`;if(!D)return o;
 const near=(a,b)=>(isKnown(w,a)-isKnown(w,b))||hyp(a.x-st.x,a.y-st.y)-hyp(b.x-st.x,b.y-st.y);
 const xr=xRumor(st,w);if(xr)o.push({q:w==='m'?'วังโบราณกลางทะเล':w==='i'?'สายมารและค่ายกลทมิฬ':w==='DT'?'ค่ายกลฝึกฝนและสำนักใหญ่':'เรื่องลับของดินแดนนี้',a:xr,rare:1});
 const gr=typeof galRumor==='function'?galRumor(st):null;if(gr)o.push({q:'รอยแยกประหลาด',a:gr,rare:1});
 const og=(D.sites||[]).find(x=>x.kind==='origin');if(og)o.push({q:'ถ้ำต้นกำเนิด',a:`นักเดินทางเฒ่าเล่าว่า${og.name}ซ่อนอยู่บนเกาะห่างไกล${d(og.x,og.y)} บ่อในถ้ำชำระรากห้าธาตุได้ แต่ผู้เฝ้าอยู่ระดับ${rName(...rsOf(og.L+2))}`,rare:1,rev:[og]});
 const er=(D.sites||[]).find(x=>x.kind==='eyer');if(er)o.push({q:'รอยแยกสีเลือด',a:er.done?`รอยแยกเนตรโลหิต${d(er.x,er.y)} ถูกปิดผนึกไปแล้ว`:`รอยแยกสีเลือดเปิดอยู่${d(er.x,er.y)} มีอสูรระดับ${rName(...rsOf(er.L+3))}เฝ้าตราบรรพชนผู้หลุดพ้น`,rare:1,rev:[er]});
 const ds=D.duns.slice().sort(near);if(ds[0])o.push({q:'ถ้ำและมิติลับ',a:`มีคนเห็น${ds[0].name}${d(ds[0].x,ds[0].y)} ผู้พิทักษ์ระดับ${rName(...rsOf(ds[0].L))}${ds[1]?` · อีกแห่งคือ${ds[1].name}${d(ds[1].x,ds[1].y)}`:''}`,rev:ds.slice(0,2)});
 const ss=(D.sites||[]).filter(s=>s.kind!=='eyer'&&s.kind!=='origin'&&S.day>=s.until).sort(near);if(ss[0])o.push({q:'แหล่งแร่และสมุนไพร',a:`${ss[0].name}${d(ss[0].x,ss[0].y)} ยังอุดมสมบูรณ์ ผู้เฝ้าระดับ${rName(...rsOf(ss[0].L+2))}${ss[1]?` · ส่วน${ss[1].name}อยู่${d(ss[1].x,ss[1].y)}`:''}`,rev:ss.slice(0,2)});
 const lr=(D.lairs||[]).filter(l=>S.day>=l.until).sort(near)[0];if(lr)o.push({q:'ราชันอสูร',a:`มีรังราชันอสูร${d(lr.x,lr.y)} ระวังให้ดี`,rev:[lr]});
 const oc=D.cities.concat(D.sects).filter(c=>c!==st&&!c.own).sort((a,b)=>hyp(a.x-st.x,a.y-st.y)-hyp(b.x-st.x,b.y-st.y))[0];if(oc)o.push({q:'เจ้าเมืองและเจ้าสำนัก',a:`${oc.name}${d(oc.x,oc.y)} มี${oc.kind==='city'?'เจ้าเมือง':'เจ้าสำนัก'}คือ${oc.lord.name} ขอบเขต${rName(oc.lord.r,oc.lord.s)}`});
 if(st.lord)o.push({q:`${st.kind==='city'?'เจ้าเมือง':'เจ้าสำนัก'}ที่นี่`,a:st.own?'ท่านเองนั่นแหละ ใครๆ ก็รู้':`${st.lord.name} ขอบเขต${rName(st.lord.r,st.lord.s)} ${typeof lordAsleep==='function'&&lordAsleep(st)?'ได้ยินว่ายามวิกาลมักหลับใหล':'ระแวดระวังตัวตลอดเวลา'}`});
 if(D.plat)o.push({q:'แท่นเหินฟ้า',a:`แท่นเหินฟ้าอยู่${d(D.plat.x,D.plat.y)}`});
 for(const t of o)if(t.rev)t.w=w;return o};
{const _ia=innAsk;innAsk=function(pi,ti){_ia.apply(this,arguments);const T=innT(SC.ref),q=T[ti];if(!q||!q.rev||!(SC.said&&SC.said[pi+':'+ti]))return;let n=0;for(const o of q.rev)if(markKnown(q.w,o))n++;
 if(n){toast(`บันทึกลงแผนที่แล้ว ${n} แห่ง · กด M เพื่อดู`,'gold');const el=$('#iask');if(el)el.insertAdjacentHTML('beforeend','<p class="note" style="color:#ffd27a">✦ บันทึกตำแหน่งลงแผนที่แล้ว</p>')}}}

// ── the zoomable world map
let MAPV=null;
function mapDetail(sc,x0,y0,w,h){let m=sc.mapd;if(m&&x0>=m.x&&y0>=m.y&&x0+w<=m.x+m.w&&y0+h<=m.y+m.h&&m.v===sc.t)return m;const M=60,X=clamp(Math.floor(x0)-M,0,Math.max(0,sc.W-1)),Y=clamp(Math.floor(y0)-M,0,Math.max(0,sc.H-1)),W=Math.min(sc.W-X,Math.ceil(w)+2*M),H=Math.min(sc.H-Y,Math.ceil(h)+2*M);
 ensureArea(sc,X,Y,X+W,Y+H);const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d'),img=g.createImageData(W,H),d=img.data,pal=OPAL[sc.w],t=sc.t;
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const v=t[(Y+y)*sc.W+X+x],col=pal[v]||[0,0,0],sh=(hash2(X+x,Y+y)-.5)*10+(v===4?-14:v===6?-8:0)+(v===0?-8:0),k=(y*W+x)*4;d[k]=clamp(col[0]+sh,0,255);d[k+1]=clamp(col[1]+sh,0,255);d[k+2]=clamp(col[2]+sh,0,255);d[k+3]=255}
 g.putImageData(img,0,0);return sc.mapd={c,x:X,y:Y,w:W,h:H,v:sc.t}}
openMap=function(){if(!SC||SC.kind!=='world'){toast('แผนที่โลกเปิดได้เมื่ออยู่บนแผนที่โลก','');return}const D=S.W[SC.w],w=SC.w;knInit();
 if(!MAPV||MAPV.w!==w)MAPV={w,z:1,cx:SC.W/2,cy:SC.H/2};
 const bt='style="min-width:38px;padding:6px 10px;font-size:16px"';
 modal(headH('圖',`แผนที่${WD[w].n}`,'แตะเมือง สำนัก หรือจุดใดก็ได้เพื่อเดินทาง · ลากเพื่อเลื่อน · ล้อเมาส์หรือสองนิ้วเพื่อซูม','#3a6a5a')+`<div style="position:relative"><canvas id="bigmap" style="width:100%;aspect-ratio:${SC.W}/${SC.H};border-radius:6px;border:1px solid var(--line);cursor:grab;image-rendering:pixelated;touch-action:none"></canvas>
 <div style="position:absolute;right:8px;top:8px;display:flex;flex-direction:column;gap:4px"><button class="sbtn" id="mzi" ${bt}>＋</button><button class="sbtn" id="mzo" ${bt}>－</button><button class="sbtn" id="mzp" ${bt} title="ไปที่ตัวท่าน">◎</button><button class="sbtn" id="mzr" ${bt} title="ดูทั้งแผนที่">⤢</button></div>
 <div id="mzl" style="position:absolute;left:8px;bottom:8px;font:600 12px Anuphan,sans-serif;color:#fff;text-shadow:0 1px 3px #000"></div></div>
 <p class="note"><span style="color:#ffd27a">■</span> เมือง <span style="color:#c39bff">■</span> สำนัก <span style="color:#7fe0a0">■</span> ของท่าน <span style="color:#fff">■</span> แท่นเหินฟ้า · ถ้ำ มิติลับ รังราชันอสูร แหล่งทรัพยากร และถ้ำต้นกำเนิด จะขึ้นบนแผนที่เมื่อได้ข่าวจากแขกในโรงเตี๊ยม หรือเมื่อท่านไปพบเอง</p>`,true);
 const c=$('#bigmap'),r=c.getBoundingClientRect(),k=Math.max(1,DPR);c.width=Math.round(r.width*k);c.height=Math.round(r.width*SC.H/SC.W*k);const g=c.getContext('2d'),k2=c.width/560,V=MAPV;
 const view=()=>{V.z=clamp(V.z,1,16);const sw=SC.W/V.z,sh=SC.H/V.z;V.cx=clamp(V.cx,sw/2,SC.W-sw/2);V.cy=clamp(V.cy,sh/2,SC.H-sh/2);return{x0:V.cx-sw/2,y0:V.cy-sh/2,sw,sh,s:c.width/sw}};
 function draw(){const{x0,y0,sw,sh,s}=view(),P=(x,y)=>[(x-x0)*s,(y-y0)*s],zz=1+Math.log2(V.z)*.35;g.setTransform(1,0,0,1,0,0);g.imageSmoothingEnabled=false;g.fillStyle='#071012';g.fillRect(0,0,c.width,c.height);
  if(sw>520)g.drawImage(SC.ov,x0/OVS,y0/OVS,sw/OVS,sh/OVS,0,0,c.width,c.height);else{const m=mapDetail(SC,x0,y0,sw,sh);g.drawImage(m.c,x0-m.x,y0-m.y,sw,sh,0,0,c.width,c.height)}
  const dot=(x,y,col,rr)=>{const[X,Y]=P(x,y);if(X<-20||Y<-20||X>c.width+20||Y>c.height+20)return;rr*=zz;g.fillStyle=col;g.fillRect(X-rr,Y-rr,rr*2,rr*2);g.strokeStyle='#000';g.lineWidth=1;g.strokeRect(X-rr,Y-rr,rr*2,rr*2)};
  const txt=(t,x,y,col,sz,bold)=>{const[X,Y]=P(x,y);if(X<-200||Y<-40||X>c.width+200||Y>c.height+40)return;g.font=`${bold?'700 ':''}${Math.round(sz*k2)}px Anuphan, sans-serif`;g.lineWidth=3;g.strokeStyle='rgba(0,0,0,.8)';g.strokeText(t,X,Y);g.fillStyle=col;g.fillText(t,X,Y)};
  g.textAlign='center';g.textBaseline='bottom';const big=V.z>=3;
  for(const d of D.duns)if(isKnown(w,d)){dot(d.x,d.y,d.sea?'#7ad0ff':d.kind==='rift'?'#c39bff':'#ff8a5a',2*k2);if(big)txt(d.name,d.x,d.y-2.5/s*k2*4,'#ffc8a8',9)}
  for(const l of D.lairs||[])if(isKnown(w,l)){dot(l.x,l.y,S.day<l.until?'#6a4a40':'#ff3a3a',2.5*k2);if(big)txt(l.name,l.x,l.y-10*k2/s,'#ff9a8a',9)}
  for(const st of D.sites||[])if(isKnown(w,st)){dot(st.x,st.y,S.day<st.until?'#4a5a58':(SITE[st.kind]||{c:'#fff'}).c,(st.kind==='origin'?3.2:2.2)*k2);if(big||st.kind==='origin')txt(st.name,st.x,st.y-10*k2/s,(SITE[st.kind]||{c:'#fff'}).c,9)}
  if(D.plat){dot(D.plat.x,D.plat.y,'#fff',3*k2);if(big)txt('แท่นเหินฟ้า',D.plat.x,D.plat.y-10*k2/s,'#fff',9)}
  if(typeof xMapDots==='function')xMapDots(D,(x,y,col,rr)=>dot(x,y,col,rr/zz),k2);
  for(const st of D.cities.concat(D.sects)){const col=st.own?'#7fe0a0':st.kind==='city'?'#ffd27a':'#c39bff';dot(st.x,st.y,col,(st.kind==='city'?3:2.5)*k2);if(!st.own&&!S.visited.includes(st.id)&&!big)continue;txt(st.name.replace(/^เมือง/,''),st.x,st.y-12*k2/s,col,V.z>=4?11:9)}
  for(const q of S.q)if(q.k==='bounty'&&q.w===w){const[X,Y]=P(q.x,q.y);g.strokeStyle='#ff4a3a';g.lineWidth=2*k2;g.beginPath();g.arc(X,Y,6*k2*zz,0,6.28);g.stroke()}
  if(V.z<3){g.textBaseline='middle';const G=geo(w);for(const m of G.cont){const bg=Math.round(15*k2),[X,Y]=P(m.x,m.y-m.ry*.9);g.font=`700 ${bg}px Anuphan, sans-serif`;g.lineWidth=4;g.strokeStyle='rgba(0,0,0,.55)';g.fillStyle='rgba(255,246,220,.85)';g.strokeText(m.name,X,Y);g.fillText(m.name,X,Y);g.font=`${Math.round(10*k2)}px Anuphan, sans-serif`;const L2=`${rShort(...rsOf(m.a))} – ${rShort(...rsOf(m.b))}`;g.strokeText(L2,X,Y+bg);g.fillStyle=rCol(rsOf(m.b)[0]);g.fillText(L2,X,Y+bg)}}
  if(PL.dest){const[X,Y]=P(PL.dest.x,PL.dest.y);g.strokeStyle='#ffd27a';g.lineWidth=2*k2;g.beginPath();g.moveTo(X-5*k2,Y-5*k2);g.lineTo(X+5*k2,Y+5*k2);g.moveTo(X+5*k2,Y-5*k2);g.lineTo(X-5*k2,Y+5*k2);g.stroke()}
  {const[X,Y]=P(PL.x,PL.y);g.fillStyle='#fff';g.beginPath();g.arc(X,Y,4.5*k2,0,6.28);g.fill();g.strokeStyle='#e2533f';g.lineWidth=2*k2;g.stroke()}
  const L=$('#mzl');if(L)L.textContent=`ซูม ×${V.z<10?V.z.toFixed(1):Math.round(V.z)}`}
 let raf=0;const redraw=()=>{if(raf)return;raf=requestAnimationFrame(()=>{raf=0;if(document.body.contains(c))draw()})};
 const toW=(cx,cy)=>{const b=c.getBoundingClientRect(),{x0,y0,sw,sh}=view();return{x:x0+(cx-b.left)/b.width*sw,y:y0+(cy-b.top)/b.height*sh}};
 const zoomAt=(f,cx,cy)=>{const a=toW(cx,cy);V.z=clamp(V.z*f,1,16);const b2=c.getBoundingClientRect(),sw=SC.W/V.z,sh=SC.H/V.z;V.cx=a.x-((cx-b2.left)/b2.width-.5)*sw;V.cy=a.y-((cy-b2.top)/b2.height-.5)*sh;redraw()};
 const mid=()=>{const b=c.getBoundingClientRect();return[b.left+b.width/2,b.top+b.height/2]};
 $('#mzi').onclick=()=>zoomAt(1.6,...mid());$('#mzo').onclick=()=>zoomAt(1/1.6,...mid());$('#mzp').onclick=()=>{V.z=Math.max(V.z,6);V.cx=PL.x;V.cy=PL.y;redraw()};$('#mzr').onclick=()=>{V.z=1;redraw()};
 c.onwheel=ev=>{ev.preventDefault();zoomAt(Math.pow(1.0018,-ev.deltaY),ev.clientX,ev.clientY)};
 const pts=new Map();let moved=0,pinch=null;
 c.onpointerdown=ev=>{c.setPointerCapture(ev.pointerId);pts.set(ev.pointerId,{x:ev.clientX,y:ev.clientY});moved=0;c.style.cursor='grabbing';if(pts.size===2){const[a,b]=[...pts.values()];pinch={d:hyp(a.x-b.x,a.y-b.y),z:V.z}}};
 c.onpointermove=ev=>{const p=pts.get(ev.pointerId);if(!p)return;const dx=ev.clientX-p.x,dy=ev.clientY-p.y;if(pts.size===2&&pinch){p.x=ev.clientX;p.y=ev.clientY;const[a,b]=[...pts.values()],d=hyp(a.x-b.x,a.y-b.y);moved=99;zoomAt(pinch.z*d/pinch.d/V.z,(a.x+b.x)/2,(a.y+b.y)/2);return}
  moved+=Math.abs(dx)+Math.abs(dy);p.x=ev.clientX;p.y=ev.clientY;if(moved>6){const b=c.getBoundingClientRect(),{sw,sh}=view();V.cx-=dx/b.width*sw;V.cy-=dy/b.height*sh;redraw()}};
 const up=ev=>{const was=pts.has(ev.pointerId);pts.delete(ev.pointerId);if(pts.size<2)pinch=null;c.style.cursor='grab';if(was&&pts.size===0&&moved<=6&&ev.type==='pointerup')go(ev)};c.onpointerup=up;c.onpointercancel=up;
 function go(ev){const{x,y}=toW(ev.clientX,ev.clientY),b=c.getBoundingClientRect(),{sw}=view();let best=null,bd=14*sw/b.width;
  for(const o of SC.objs){const d=hyp(o.x-x,o.y-y);if(d>=bd)continue;const ok=o.k==='city'||o.k==='sect'||o.k==='plat'||((o.k==='dun'||o.k==='site')&&isKnown(w,o.ref||o));if(ok){bd=d;best=o}}
  let tx=x,ty=y;if(best){tx=best.x;ty=best.y+(best.k==='city'?2.6:best.k==='sect'?2.2:1.2)}else if(!walkable(SC,x,y)){toast('ไปที่นั่นไม่ได้','war');return}
  closeModal();PL.target=null;PL.pend=best;PL.med=false;PL.dest={x:tx,y:ty};PL.path=findPath(SC,PL.x,PL.y,tx,ty,400000);toast(best?`เดินทางไป${best.ref&&best.ref.name?best.ref.name:'แท่นเหินฟ้า'}`:'เดินทางไปยังจุดหมาย','')}
 draw()};
setTimeout(()=>{if(window.__G)Object.assign(window.__G,{openMap:()=>openMap(),isKnown,markKnown,knInit,innTopics:st=>innTopics(st),get MAPV(){return MAPV}})},0);
