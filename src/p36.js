// ═════════════ v131: scripture skills no longer stretch when you move mid-cast — the target point now travels with you;
// เนตรโลหิตจ้องมอง (first blood-eye skill) locks onto the monster it was aimed at, and the held gaze beam turns to the nearest monster by itself.
function skFollow(f,lock){if(f.ox==null){f.ox=f.tx-f.x;f.oy=f.ty-f.y;if(lock){let b=null,bd=2;for(const e of SC.foes){if(e.dead)continue;const d=hyp(e.x-f.tx,e.y-f.ty);if(d<bd){bd=d;b=e}}f.tg=b}}
 if(lock&&f.tg&&!f.tg.dead&&f.tg.hp>0){const L=hyp(f.ox,f.oy)||5,dx=f.tg.x-PL.x,dy=f.tg.y-PL.y,d=hyp(dx,dy)||1;f.ox=dx/d*L;f.oy=dy/d*L;if(f.fl)f.fl=f.ox<0?-1:1}
 f.tx=PL.x+f.ox;f.ty=PL.y+f.oy;f.x=PL.x;f.y=PL.y}
{const r=BMX.run;BMX.run=function(i,f,t){try{skFollow(f,i===0)}catch(e){}return r.apply(this,arguments)}}
{const r=CRX.run;CRX.run=function(i,f,t){try{skFollow(f,0)}catch(e){}return r.apply(this,arguments)}}
{const r=WSX.run;WSX.run=function(i,f,t){try{skFollow(f,0)}catch(e){}return r.apply(this,arguments)}}
// held gaze: with no steering input it turns toward the nearest monster
{const _a=bmhAim;bmhAim=function(mx,my,dt){if(BMH&&BMH.on&&!mx&&!my){const tg=nearestFoe(15);if(tg){const ta=Math.atan2(tg.y-.4-(PL.y-.5),tg.x-PL.x);let d=ta-BMH.ang;d=Math.atan2(Math.sin(d),Math.cos(d));BMH.ang+=clamp(d,-dt*6,dt*6)}}return _a.apply(this,arguments)}}
setTimeout(()=>{if(window.__G)Object.assign(window.__G,{BMX,CRX,WSX,skFollow})},0);
