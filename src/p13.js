
// ═════════════ foe skills (v51): every hostile beast has elemental skills that reach the player; cultivators (sect masters, lords, chiefs…) fight with combat arts of their grade
const FSK_BEAST=['volley','leap','roar','meteor'],FSK_HUM=[
 {n:'คลื่นปราณกระบี่',k:'wave'},{n:'ฝนกระบี่พันเล่ม',k:'rain'},{n:'ฝ่ามือฟ้าถล่ม',k:'palm'},{n:'อาณาเขตเต๋า',k:'domain'}];
function fskCol(e){return e.T&&e.T.hum?rCol(e.r):(e.T&&e.T.pal?e.T.pal[0]:'#ff7a5a')}
function fskTele(x,y,r,T,e,m,col,onHit){SC.fx.push({k:'slam',x,y,r,t:0,T,c:col,hit:()=>{fxRing(x,y,col,r);if(onHit)onHit();if(!e.dead&&hyp(PL.x-x,PL.y-y)<r)hurtMe(e,m)}})}
function fskName(e,n,col){floatTxt(e.x,e.y-1.7,n,col)}
function fskProj(e,ang,v,m,col,life,big){SC.proj.push({x:e.x,y:e.y-.3,vx:Math.cos(ang)*v,vy:Math.sin(ang)*v,life:life||1.5,m,src:e,c:col,big:big?1:0})}
function foeSkill(e,d,dx,dy){const col=fskCol(e),big=e.boss||e.lord||e.king||e.chief,a0=Math.atan2(dy,dx),px=PL.x,py=PL.y;
 if(e.T.hum){ // combat art tier from the art grade it knows
  const tier=clamp(Math.floor(((e.tg||1)-1)/2.5),0,3),opts=[];for(let i=0;i<=tier;i++)opts.push(i);const k=FSK_HUM[R()<.6?tier:pick(opts)];fskName(e,k.n,col);
  if(k.k==='wave'){for(let i=-1;i<=1;i++)fskProj(e,a0+i*.18,10,1.3,col,1.3,1);sparks(e.x,e.y-.4,col,10,1,3)}
  else if(k.k==='rain'){for(let i=0;i<6;i++){const a=R()*6.28,r=i?Math.sqrt(R())*2.6:0,x=px+Math.cos(a)*r,y=py+Math.sin(a)*r*.7,dl=.15*i;
    fskTele(x,y,1.1,.75+dl,e,1.1,col);fxAdd({layer:'a',T:.3,delay:.45+dl,x,y,draw(f,p){drawFallSword(f.x,f.y,p,col)}})}}
  else if(k.k==='palm'){fskTele(px,py,2.8,1.15,e,2.6,col,()=>{shock(px,py,col,3.2,.5,0,6);shake(5)});fxAdd({layer:'a',T:1.15,x:px,y:py,draw(f,p){drawPalm(f.x,f.y,p,col)}})}
  else{fskTele(px,py,4.2,1.4,e,3.4,col,()=>{shock(px,py,col,4.6,.6,0,8);pillar(px,py,col,.9,1.2);shake(7)});fxAdd({layer:'g',T:1.4,x:px,y:py,draw(f,p){drawVortex(f.x,f.y,p,S.t,col)}});
   for(let i=0;i<8;i++)fskProj(e,i*.785+a0,8,1,col,1.6,1)}
  return}
 // beasts: pick by distance and strength
 let k=d<3.6&&R()<.6?'roar':pick(e.r>=8?FSK_BEAST:['volley','leap','roar']);
 if(k==='volley'){const n=big?7:e.r>=10?5:3;for(let i=0;i<n;i++)fskProj(e,a0+(i-(n-1)/2)*.16,8.5,.9,col,1.6);fskName(e,'พ่นพลังธาตุ',col)}
 else if(k==='leap'){fskName(e,'กระโจนสังหาร',col);fskTele(px,py,1.7,.75,e,1.9,col,()=>{if(e.dead)return;if(walkable(SC,px,py)){e.x=px;e.y=py}sparks(px,py,col,16,1,4);shake(3)})}
 else if(k==='roar'){fskName(e,'คำรามสะเทือนฟ้า',col);const x=e.x,y=e.y;fskTele(x,y,3.6,.65,e,1.5,col,()=>shock(x,y,col,3.8,.45,0,5))}
 else{fskName(e,'อุกกาบาตธาตุ',col);const n=big?5:3;for(let i=0;i<n;i++){const a=R()*6.28,r=i?1+R()*2.2:0,x=px+Math.cos(a)*r,y=py+Math.sin(a)*r*.7;fskTele(x,y,1.5,1+i*.12,e,1.5,col,()=>{sparks(x,y,col,12,1,4)});pillar(x,y,col,.5,.6,.9+i*.12)}}}
{const _fa=foeAI;foeAI=function(e,dt){_fa(e,dt);if(e.dead||e.civ||!e.aggro||!S||S.p.hp<=0||e.stun>0)return;
 if(e.fsk===undefined)e.fsk=1.5+R()*3;e.fsk-=dt;if(e.fsk>0)return;const dx=PL.x-e.x,dy=PL.y-e.y,d=hyp(dx,dy)||1;if(d>11)return;
 if(e.r<=1&&!e.boss&&!e.lord&&!e.king&&!e.chief)return; // beginner foes keep plain attacks
 if(PS.r-e.r>=2&&!e.boss&&!e.lord&&!e.king&&!e.raid&&!e.bounty)return; // frightened weaklings don't cast
 const big=e.boss||e.lord||e.king||e.chief;e.fsk=(big?3.2:4.8)+R()*2.4;try{foeSkill(e,d,dx,dy)}catch(x){console.error(x)}}}
