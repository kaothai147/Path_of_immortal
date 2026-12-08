// ═════════════ v144: เพื่อนบนแผนที่ — online players in the same world (same seed + same land) show on the big map (M) and the minimap,
// with their name. Position travels in the global presence as mp:[w,x,y] (overworld coords; inside a city/sect = that settlement, elsewhere = last overworld spot).
const GLW={w:null,x:0,y:0};
function glMapPos(){if(!S||!SC)return null;if(SC.kind==='world'&&SC.w){GLW.w=SC.w;GLW.x=PL.x;GLW.y=PL.y;return[SC.w,+PL.x.toFixed(1),+PL.y.toFixed(1)]}
 const st=(SC.ref&&(SC.kind==='city'||SC.kind==='sect')?SC.ref:null)||findSt((S.p.where||{}).id);if(st&&typeof st.x==='number')return[String(st.w||'m'),Math.round(st.x),Math.round(st.y)];
 return GLW.w?[GLW.w,Math.round(GLW.x),Math.round(GLW.y)]:null}
glTick=function(dt){if(!NET.room||!S)return;GL.t-=dt;if(GL.t>0)return;GL.t=1.5;
 NET.room.presence({on:1,nm:String(S.name||'ผู้ฝึกตน').slice(0,16),r:S.p.r,s:S.p.s,seed:S.seed|0,loc:ptyLoc(),wn:SC&&SC.name?String(SC.name).slice(0,24):'',mp:glMapPos(),ins:SC&&SC.kind!=='world'?1:0}).catch(()=>{});
 for(const p of glOthers()){const P=p.presence;if(GL.seen[p.peer])continue;GL.seen[p.peer]=1;const nm=String(P.nm||'ผู้เล่น').slice(0,16);
  if((P.seed|0)!==(S.seed|0))toast(`${nm} ออนไลน์อยู่ แต่อยู่คนละโลก · กด 🏠 แล้วกด "ไปเล่นด้วย"`,'gold');else toast(`${nm} ออนไลน์อยู่ในโลกเดียวกัน · ดูตำแหน่งได้ที่แผนที่ (M)`,'gold')}};
// friends in my world: [{nm,x,y,r,s,ins,peer}]
function friendsHere(w,all){if(!S||!NET.room)return[];const out=[];for(const p of glOthers()){const P=p.presence,m=P.mp,far=(P.seed|0)!==(S.seed|0);if((far&&!all)||!Array.isArray(m)||String(m[0])!==String(w))continue;const x=+m[1],y=+m[2];if(!isFinite(x)||!isFinite(y))continue;
  out.push({peer:p.peer,nm:String(P.nm||'ผู้เล่น').slice(0,16),x,y,r:clamp(+P.r||0,0,MAXR),s:clamp(+P.s||1,1,9),ins:!!P.ins,wn:String(P.wn||'').slice(0,24),far})}
 // smoother live spot for those walking the same overworld room as me
 if(SC&&SC.kind==='world'&&SC.w===w)for(const p of netOthers()){const q=NET.pos.get(p.peer);if(!q)continue;const nm=String(p.presence.nm||'').slice(0,16),f=out.find(o=>o.nm===nm&&!o.live);if(f){f.x=q.x;f.y=q.y;f.live=1}}
 return out}
const FRC='#5fe8ff';
function frMark(g,X,Y,rr,nm,sub,k2,lab){g.save();const t=performance.now()/1000,pu=.5+.5*Math.sin(t*4);g.globalAlpha=.35+.35*pu;g.strokeStyle=FRC;g.lineWidth=1.5*k2;g.beginPath();g.arc(X,Y,rr*(1.6+pu*.7),0,6.283);g.stroke();g.globalAlpha=1;
 g.fillStyle=FRC;g.beginPath();g.arc(X,Y,rr,0,6.283);g.fill();g.strokeStyle='#04202a';g.lineWidth=1.2*k2;g.stroke();
 if(lab){g.textAlign='center';g.textBaseline='bottom';g.font=`700 ${Math.round(10*k2)}px Anuphan, sans-serif`;g.lineWidth=3;g.strokeStyle='rgba(0,0,0,.85)';g.strokeText(nm,X,Y-rr-3*k2);g.fillStyle=FRC;g.fillText(nm,X,Y-rr-3*k2);
  if(sub){g.font=`${Math.round(8.5*k2)}px Anuphan, sans-serif`;g.textBaseline='top';g.strokeText(sub,X,Y+rr+2*k2);g.fillStyle='#d8f8ff';g.fillText(sub,X,Y+rr+2*k2)}}g.restore()}
// big map: draw on top after the base dots (xMapDots runs mid-draw; defer to the end of the frame's draw via a microtask)
{const _x=xMapDots;xMapDots=function(D){const r=_x.apply(this,arguments);try{if(SC&&MAPV&&SC.kind==='world'){const c=document.getElementById('bigmap');if(c)Promise.resolve().then(()=>frBig(c))}}catch(e){}return r}}
function frBig(c){if(!document.body.contains(c)||!SC||!MAPV)return;const L=friendsHere(SC.w,1);if(!L.length)return;const g=c.getContext('2d'),V=MAPV,sw=SC.W/V.z,sh=SC.H/V.z,x0=V.cx-sw/2,y0=V.cy-sh/2,s=c.width/sw,k2=c.width/560;
 g.setTransform(1,0,0,1,0,0);for(const f of L){const X=(f.x-x0)*s,Y=(f.y-y0)*s;if(X<-30||Y<-30||X>c.width+30||Y>c.height+30)continue;if(f.far){g.save();g.globalAlpha=.45;frMark(g,X,Y,3.4*k2,f.nm,'คนละโลก · '+rShort(f.r,f.s),k2,1);g.restore()}else frMark(g,X,Y,4*k2,f.nm,rShort(f.r,f.s)+(f.ins&&f.wn?' · '+f.wn:''),k2,1)}}
// keep the open map fresh so friends move on it (a zero wheel = redraw without changing the view)
setInterval(()=>{const c=document.getElementById('bigmap');if(!c||!SC||!NET.room||!friendsHere(SC.w,1).length)return;const b=c.getBoundingClientRect();try{c.dispatchEvent(new WheelEvent('wheel',{deltaY:0,clientX:b.left+b.width/2,clientY:b.top+b.height/2,cancelable:true}))}catch(e){}},1000);
// big map legend + list of friends in this land (tap → travel there)
{const _om=openMap;openMap=function(){const r=_om.apply(this,arguments);try{if(!SC||SC.kind!=='world'||!NET.room)return r;const L=friendsHere(SC.w),F=friendsHere(SC.w,1).filter(f=>f.far),c=$('#bigmap');if(!c)return r;
  const box=document.createElement('div');box.id='frl';box.style.cssText='margin:6px 0';box.innerHTML=`<p class="note"><span style="color:${FRC}">●</span> เพื่อนที่ออนไลน์ในดินแดนนี้ ${L.length} คน${L.length?' · แตะชื่อเพื่อเดินทางไปหา':''}</p>`+(L.length?`<div style="display:flex;flex-wrap:wrap;gap:6px">${L.map(f=>`<button class="sbtn" data-a="frgo:${escH(f.peer)}">${escH(f.nm)} <small>${escH(rShort(f.r,f.s))}</small></button>`).join('')}</div>`:'');
  if(F.length)box.innerHTML+=`<p class="note" style="margin-top:6px"><span style="color:${FRC};opacity:.5">●</span> เพื่อนที่อยู่คนละโลก ${F.length} คน (จุดจาง ตำแหน่งเป็นของโลกเพื่อน) · กดเพื่อย้ายไปเล่นด้วย</p><div style="display:flex;flex-wrap:wrap;gap:6px">${F.map(f=>`<button class="sbtn" style="opacity:.75" data-a="glgo:${escH(f.peer)}">${escH(f.nm)} <small>คนละโลก</small></button>`).join('')}</div>`;
  c.parentNode.insertAdjacentElement('afterend',box)}catch(e){}return r}}
{const _ax=actX;actX=function(k,v,x){if(k==='frgo'){const f=SC&&friendsHere(SC.w).find(o=>o.peer===v);if(!f){toast('เพื่อนออฟไลน์หรือย้ายไปแล้ว','war');return true}closeModal();
  if(SC.kind!=='world'){toast('ออกสู่แผนที่โลกก่อน','war');return true}let tx=f.x,ty=f.y;if(!walkable(SC,tx,ty)){const st=SC.objs.find(o=>(o.k==='city'||o.k==='sect')&&hyp(o.x-tx,o.y-ty)<3);if(st){tx=st.x;ty=st.y+(st.k==='city'?2.6:2.2)}}
  PL.target=null;PL.pend=null;PL.med=false;PL.dest={x:tx,y:ty};PL.path=findPath(SC,PL.x,PL.y,tx,ty,400000);toast(`กำลังเดินทางไปหา${f.nm}`,'gold');return true}return _ax(k,v,x)}}
// minimap: friend dots (+ names when few)
{const _dm=drawMini;drawMini=function(){_dm.apply(this,arguments);try{if(!SC||!NET.room)return;const W=mini.width,H=mini.height;let k,ox,oy;
  if(SC.ov){const span=MINI_SPAN,spanY=Math.round(span*H/W);k=W/span;const vx=clamp(Math.round(PL.x-span/2),0,Math.max(0,SC.W-span)),vy=clamp(Math.round(PL.y-spanY/2),0,Math.max(0,SC.H-spanY));ox=-vx*k;oy=-vy*k}
  else{const kk=Math.min(W/(SC.W*TS),H/(SC.H*TS));k=kk*TS;ox=(W-SC.W*k)/2;oy=(H-SC.H*k)/2}
  const pts=SC.kind==='world'?friendsHere(SC.w).filter(f=>!f.ins||f.live):netOthers().map(p=>{const q=NET.pos.get(p.peer);return q?{x:q.x,y:q.y,nm:String(p.presence.nm||'').slice(0,16)}:null}).filter(Boolean);
  const few=pts.length<=4;for(const f of pts){let X=ox+f.x*k,Y=oy+f.y*k;const off=X<0||Y<0||X>W||Y>H;X=clamp(X,4*DPR,W-4*DPR);Y=clamp(Y,4*DPR,H-4*DPR);
   if(off){mctx.save();mctx.globalAlpha=.75;mctx.fillStyle=FRC;mctx.beginPath();mctx.arc(X,Y,2.2*DPR,0,6.283);mctx.fill();mctx.restore();continue}
   frMark(mctx,X,Y,2.8*DPR,f.nm,'',DPR*.85,few)}}catch(e){}}}
setTimeout(()=>{if(window.__G)Object.assign(window.__G,{friendsHere,glMapPos})},0);
