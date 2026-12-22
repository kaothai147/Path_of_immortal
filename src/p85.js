// ── tribulation by skill: controls and aim. The strikes themselves (dodge / guard) live in tribStep, p4
// heaven's pressure: walking alone cannot leave a locked circle at any realm or travel speed, so the dash is what saves you
function tribDrag(){if(!TRIB)return 1;const v=PS.spd*tileSpd(SC,PL.x,PL.y)*mvMul();return v>TRB.walk?TRB.walk/v:1}
// the attack button becomes the guard button while heaven strikes; it still attacks when a foe is close
const tribCalm=()=>!!TRIB&&!nearestFoe(3.5);
{const _b=basicAttack;basicAttack=function(){if(tribCalm())return;return _b.apply(this,arguments)}}
{const _c=chgStart;chgStart=function(){if(TRIB)return;return _c.apply(this,arguments)}}
const tribPress=()=>{if(S&&SC&&TRIB&&!ovlOpen&&!paused&&!drawerOpen)tribGuard()};
addEventListener('keydown',e=>{if(!e.repeat&&(e.code==='KeyJ'||e.code==='Space'))tribPress()});
$('#skbar').addEventListener('pointerdown',e=>{const b=e.target.closest('.sk');if(b&&b.dataset.k==='atk')tribPress()});
cv.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button===0)tribPress()});
{const _s=updSkbar;updSkbar=function(){_s.apply(this,arguments);const b=document.querySelector('#skbar [data-k=atk]'),on=!!TRIB;if(!b||b.classList.contains('grd')===on)return;b.classList.toggle('grd',on);b.lastChild.nodeValue=on?'擋':'剑'}}
// sky, beams and forms aim at the locked spot instead of chasing the cultivator who has already left it
{const _s=tribSky;tribSky=function(){const T=TRIB;if(!T||T.ax==null)return _s.apply(this,arguments);const x=PL.x,y=PL.y;PL.x=T.ax;PL.y=T.ay;try{return _s.apply(this,arguments)}finally{PL.x=x;PL.y=y}}}
// no travel / enter button over the strike marks
{const _t=updTop;updTop=function(){_t.apply(this,arguments);if(TRIB)$('#prompt').hidden=true}}
// heaven does not let its target walk away: no gates, portals or travel until the nine strikes are over
{const _i=interact;interact=function(o){if(TRIB&&o&&o.k!=='chest'){toast('ทัณฑ์สวรรค์ตรึงท่านไว้ ออกจากที่นี่ไม่ได้จนกว่าจะครบ 9 ครั้ง','war');return}return _i.apply(this,arguments)}}
// dashing with no direction held normally goes where the cultivator faces; under heaven's strikes a wall there would waste the dodge, so take the most open way
{const _d=dashDir;dashDir=function(){const v=_d.apply(this,arguments);if(!TRIB||hyp(joyV[0],joyV[1])>.2||['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright'].some(k=>keys.has(k)))return v;
 const free=(x,y)=>{let d=0;while(d<DASH.dist&&canAt(SC,PL.x+x*(d+.3),PL.y+y*(d+.3),.28))d+=.3;return d};let best=v,bd=free(v[0],v[1]);if(bd>TRB.r+.4)return v;
 for(let i=0;i<8;i++){const a=i*Math.PI/4,x=Math.cos(a),y=Math.sin(a),d=free(x,y);if(d>bd+.1){bd=d;best=[x,y]}}return best}}
