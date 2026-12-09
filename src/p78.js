// ═════════════ v126 (Kao): the multiverse goddess becomes a soul when defeated · souls grow with the player to grade 22
// · every worn scripture of grade ตื่นรู้ (11) or higher multiplies soul training ×10.
MXT.push({n:SZG_N,c:'#ffd36a',g:'255,211,106'});
{const _k=killFoe;killFoe=function(e){const g=e&&e.T&&e.T.szg&&!e.dead;const r=_k.apply(this,arguments);try{if(g)soulGive(5,1,'ปราบ'+SZG_N)}catch(x){console.error(x)}return r}}
// scriptures worn at grade ≥ 11
function soulBooks(){if(!S)return 0;let n=0;const as=S.p.as||{};for(const c of['body','cult','cmb']){const a=as[c]&&artOf(as[c]);if(a&&(a.g|0)>=11)n++}
 const X=[[typeof bmOn==='function'&&bmOn(),S.bm],[typeof wsOn==='function'&&wsOn(),S.ws],[typeof dsOn==='function'&&dsOn(),S.dst],[typeof bdOn==='function'&&bdOn(),S.bd],[typeof crxOn==='function'&&crxOn(),S.crx]];
 for(const[on,o]of X)if(on&&o&&(o.g|0)>=11)n++;return n}
const soulBookM=()=>Math.pow(10,soulBooks());
{const _x=soulXp;soulXp=function(n){return _x.call(this,n*soulBookM())}}
{const _h=soulH;soulH=function(){let s=_h.apply(this,arguments);if(!s)return s;const n=soulBooks();
 return s.replace('</p>',` · คัมภีร์ขั้นตื่นรู้ขึ้นไปที่สวมอยู่ ${n} เล่ม → ฝึกวิญญาณ ×${nf(Math.pow(10,n))}</p>`)}}
// ── the goddess as a soul: drawn with her own figure, casts her own skills at foes
{const _s=soulSummon;soulSummon=function(){const r=_s.apply(this,arguments);if(SOUL.on&&SOUL.t===5&&!(SOUL.B&&SOUL.B.szg)){SOUL.B={szg:1,sk:[],n:SZG_N};SOUL.k2=1}return r}}
{const _d=MXV.drawBoss;MXV.drawBoss=function(B,t){if(B&&B.szg){szgDrawFigure(0,215,6.2,t*.6,.4,.82,1);return}return _d.apply(this,arguments)}}
const sgFoes=(x,y,r)=>SC.foes.filter(o=>!o.dead&&hyp(o.x-x,o.y-y)<=r);
function sgPlanet(tg,m){const x=tg.x,y=tg.y;szgWarn(x,y,4,.8,'rgba(255,214,120,.8)');
 fxAdd({layer:'a',T:.8,x,y,draw(f,p){const z=TZ(),X=sx(f.x),Y=sy(f.y)-z*24*(1-p*p),R=z*(2.2+.6*p);szgPlanet(X,Y,R,f.t,1,'#ffe6a8','#6a2a18',Math.min(1,p*3));
  ctx.save();ctx.globalCompositeOperation='lighter';glowDot(X,Y,R*2.2,'#ffd37a',.35);ctx.restore()}});
 setTimeout(()=>{if(!SC)return;szgCrater(x,y,4.5);shock(x,y,'#ffd36a',6,.8,0,5);shock(x,y,'#7ab8ff',9,1.1,.08,3);sparks(x,y,'#ffe6a8',40,1,6);shake(.5);for(const o of sgFoes(x,y,4.8))hurtFoe(o,m*1.4,'ทอง')},800)}
function sgHalo(tg,m){const L=sgFoes(tg.x,tg.y,9).slice(0,7);szgGlyphHalo(tg.x,tg.y,1.6);
 L.forEach((o,i)=>{pillar(o.x,o.y,'#ffe6a8',1,1.6,.25+i*.08);setTimeout(()=>{if(!SC||o.dead)return;shock(o.x,o.y,'#ffd36a',3,.5);hurtFoe(o,m*1.1,'ทอง')},(250+i*80))})}
function sgLash(m){const L=sgFoes(SOUL.x,SOUL.y,15).slice(0,6);const x0=SOUL.x,y0=SOUL.y-SOUL_H*.75;
 for(const o of L){const ph=Math.random()*6;fxAdd({layer:'a',T:.7,x:x0,y:y0,draw(f,p){const z=TZ(),X0=sx(f.x),Y0=sy(f.y),X1=sx(o.x),Y1=sy(o.y)-z*.5,e=Math.min(1,p*3),al=p<.3?1:(1-p)/.7;
  ctx.save();ctx.globalCompositeOperation='lighter';for(let k=0;k<3;k++){ctx.strokeStyle=k?`rgba(122,184,255,${.5*al})`:`rgba(255,236,190,${al})`;ctx.lineWidth=z*(k?.5:.22);ctx.beginPath();ctx.moveTo(X0,Y0);
   const mx=(X0+X1)/2+Math.sin(ph+f.t*6+k)*z*3,my=Math.min(Y0,Y1)-z*(4+k);ctx.quadraticCurveTo(mx,my,X0+(X1-X0)*e,Y0+(Y1-Y0)*e);ctx.stroke()}ctx.restore()}});
  setTimeout(()=>{if(!SC||o.dead)return;sparks(o.x,o.y,'#9fe8ff',14,1,4);hurtFoe(o,m*.9,'ทอง')},230)}}
{const _u=update;update=function(dt){_u(dt);try{if(!SOUL.on||SOUL.t!==5||!SC)return;SOUL.k2=(SOUL.k2||0)-dt;if(SOUL.k2>0)return;const tg=nearestFoe(15,SOUL.x,SOUL.y);if(!tg)return;
 SOUL.k2=2.4+Math.random()*1.4;SOUL.i2=((SOUL.i2|0)+1)%3;const m=soulDmg();[()=>sgPlanet(tg,m),()=>sgHalo(tg,m),()=>sgLash(m)][SOUL.i2]();
 floatTxt(SOUL.x,SOUL.y-SOUL_H*.8,'魂 '+SZG_SK[[1,2,3][SOUL.i2]],'#ffd36a')}catch(e){console.error(e)}}}
setTimeout(()=>{if(window.__G)Object.assign(window.__G,{soulBooks,sgPlanet,soulXp:n=>soulXp(n),soulDur})},0);
