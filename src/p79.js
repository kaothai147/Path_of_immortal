// ═════════════ v128 (Kao): the goddess is fought in her own arena (ลานเทพี) · more conditions for the last realm (38)
const SZA={W:124,H:150,C:{x:62.5,y:52.5},R:31,ST:{x:62.5,y:138.5}};
function szgArena(sp){const{W,H,C,R:AR,ST}=SZA,sc=mkScene('dun',W,H);sc.ref={w:'SKY',x:sp.x,y:sp.y+4,L:szgL(),kind:'rift',name:'ลานเทพี',cs:777,id:'szga'};sc.w='SKY';sc.szga=1;
 const t=sc.t,I=(x,y)=>y*W+x,inb=(x,y)=>x>1&&y>1&&x<W-2&&y<H-3;t.fill(7);const old=seed;seed=90210;
 const blob=(cx,cy,r,v,nz)=>{for(let y=Math.floor(cy-r-2);y<=cy+r+2;y++)for(let x=Math.floor(cx-r-2);x<=cx+r+2;x++){if(!inb(x,y))continue;if(hyp(x+.5-cx,y+.5-cy)+(rand()-.5)*(nz||0)<r&&((v!==11&&v!==9)||t[I(x,y)]===7))t[I(x,y)]=v}};
 const bridge=(x0,y0,x1,y1,w)=>{const L=hyp(x1-x0,y1-y0),n=Math.ceil(L*2);for(let k=0;k<=n;k++){const q=k/n;blob(x0+(x1-x0)*q,y0+(y1-y0)*q,w,2,0)}};
 const isl=[{x:ST.x,y:ST.y,r:6.5},{x:ST.x-6,y:ST.y-16,r:4.5},{x:ST.x+5,y:ST.y-31,r:4.5},{x:ST.x,y:ST.y-44,r:4}];
 for(const a of isl)blob(a.x,a.y,a.r,9,2);blob(C.x,C.y,AR,11,1.2);for(let k=1;k<isl.length;k++)bridge(isl[k-1].x,isl[k-1].y,isl[k].x,isl[k].y,1.4);bridge(isl[3].x,isl[3].y,C.x,C.y+AR-1,1.8);
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const d=hyp(x+.5-C.x,y+.5-C.y);if(d<AR+.5&&d>AR-1.2&&t[I(x,y)]!==7)t[I(x,y)]=0}
 for(let i=0;i<W*H;i++)sc.walk[i]=IWALK[t[i]];
 sc.pal={7:[4,6,20],9:[64,58,92],10:[20,16,34],11:[30,40,92],2:[150,140,170],0:[200,160,70],12:[40,52,110]};
 sc.bossAt={x:C.x,y:C.y-2};sc.start={x:ST.x,y:ST.y};seed=old;sc.name='ลานเทพี';bakeInterior(sc);
 const c=sc.cv.getContext('2d'),S8=TS;c.save();
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const v=t[I(x,y)];if(v!==7)continue;const h=hash2(x*7+3,y*13+1);if(h<.1){c.fillStyle=h<.02?'#ffffff':h<.05?'#ffe6a8':'#8ac8ff';c.globalAlpha=.4+h*6;c.fillRect(x*S8+hash2(x,y)*S8,y*S8+hash2(y,x)*S8,h<.02?2:1,h<.02?2:1)}
  if(y>0&&t[I(x,y-1)]!==7){c.globalAlpha=1;const g=c.createLinearGradient(0,y*S8,0,(y+1.8)*S8);g.addColorStop(0,'#2a2a48');g.addColorStop(1,'rgba(8,8,24,0)');c.fillStyle=g;const dp=S8*(1+hash2(x,y));c.beginPath();c.moveTo(x*S8,y*S8);c.lineTo((x+1)*S8,y*S8);c.lineTo((x+.5+(hash2(y,x)-.5)*.6)*S8,y*S8+dp);c.fill()}}
 c.globalAlpha=1;const neb=(X,Y,r,col,a)=>{const g=c.createRadialGradient(X,Y,0,X,Y,r);g.addColorStop(0,`rgba(${col},${a})`);g.addColorStop(1,`rgba(${col},0)`);c.fillStyle=g;c.fillRect(X-r,Y-r,r*2,r*2)};
 c.globalCompositeOperation='lighter';for(let k=0;k<10;k++)neb(hash2(k,5)*W*S8,hash2(5,k)*H*S8,S8*(14+hash2(k,k)*18),['80,140,255','255,200,110','200,120,255','90,230,255','255,140,200'][k%5],.08);
 // planets hanging in the void (drawn with her own planet painter)
 const o2=szx;szx=c;try{c.globalCompositeOperation='source-over';for(const[px,py,r,c1,c2]of[[14,22,9,'#ffe6a8','#6a2a18'],[110,30,6,'#bff6ff','#2a4cff'],[16,112,5,'#ffd6f0','#8a2a9a'],[108,104,7,'#fff0b0','#b06a10']])szgPlanet(px*S8,py*S8,r*S8,0,1,c1,c2,.9)}finally{szx=o2}
 // arena: water-light floor, rings, glyph circle, lotus
 const X=C.x*S8,Y=C.y*S8;c.globalCompositeOperation='lighter';neb(X,Y,AR*S8,'90,160,255',.22);neb(X,Y,AR*.45*S8,'255,210,120',.2);
 c.lineCap='round';for(let k=0;k<26;k++){const a0=hash2(k,9)*6.283,r=(4+hash2(9,k)*(AR-6))*S8;c.strokeStyle=k%3?'rgba(120,220,255,.22)':'rgba(255,214,140,.25)';c.lineWidth=2+hash2(k,k)*3;c.beginPath();c.arc(X,Y,r,a0,a0+.6+hash2(k,2)*1.6);c.stroke()}
 c.strokeStyle='#ffd36a';for(const[r,w,a]of[[AR*.93,4,.6],[AR*.8,2,.45],[AR*.62,2,.4],[AR*.34,3,.55],[AR*.16,2,.5]]){c.globalAlpha=a;c.lineWidth=w;c.beginPath();c.arc(X,Y,r*S8,0,6.283);c.stroke()}
 c.globalAlpha=.45;for(let k=0;k<12;k++){const a=k/12*6.283;c.strokeStyle=k%2?'#9ff0ff':'#ffd36a';c.lineWidth=2;c.beginPath();c.moveTo(X+Math.cos(a)*AR*.34*S8,Y+Math.sin(a)*AR*.34*S8);c.lineTo(X+Math.cos(a)*AR*.8*S8,Y+Math.sin(a)*AR*.8*S8);c.stroke()}
 c.globalAlpha=.5;for(let k=0;k<8;k++){const a=k/8*6.283;c.fillStyle=k%2?'rgba(255,214,140,.5)':'rgba(140,220,255,.45)';c.beginPath();c.ellipse(X+Math.cos(a)*AR*.25*S8,Y+Math.sin(a)*AR*.25*S8,AR*.13*S8,AR*.05*S8,a,0,6.283);c.fill()}
 c.globalCompositeOperation='source-over';c.globalAlpha=.6;c.fillStyle='#ffe6a8';c.font=`bold ${S8*1.5}px "Noto Serif TC",serif`;c.textAlign='center';c.textBaseline='middle';
 const G='天律神光聖環歸一星海萬界源';for(let k=0;k<26;k++){const a=k/26*6.283;c.fillText(G[k%G.length],X+Math.cos(a)*AR*.71*S8,Y+Math.sin(a)*AR*.71*S8)}
 c.globalAlpha=.32;c.font=`bold ${S8*5}px "Noto Serif TC",serif`;c.fillText('天',X,Y);c.restore();
 sc.objs.push({k:'exit',x:ST.x,y:ST.y+3.5,r:1.3,portal:1});
 for(let k=0;k<10;k++){const a=k/10*6.283,o={k:'mxcol',x:C.x+Math.cos(a)*(AR-2.6),y:C.y+Math.sin(a)*(AR-2.6),r:0,i:k,draw:(o,tt)=>{const z=TZ();MXV.set(ctx);MXV.setGA(1);const tf=ctx.getTransform();try{MXV.pillar(sx(o.x),sy(o.y)+.3*z,z*1.2,z*(4.6+(o.i%2)*1.8),'255,211,106',tt,.9)}catch(e){}finally{ctx.setTransform(tf);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'}}};sc.objs.push(o)}
 return sc}
// rising motes over her arena
{const _n=nightFx;nightFx=function(t){_n.apply(this,arguments);if(!SC||!SC.szga)return;const z=TZ();ctx.save();try{ctx.setTransform(DPR,0,0,DPR,0,0);ctx.globalCompositeOperation='lighter';
 const st=SC.szsk||(SC.szsk=[...Array(60)].map(()=>({x:Math.random(),y:Math.random(),v:.01+Math.random()*.03,r:.5+Math.random()*1.4,p:Math.random()*9,c:Math.random()<.5?'#ffe6a8':'#9ff0ff'})));
 for(const m of st){m.y-=m.v*.016;if(m.y<0)m.y=1;glowDot(m.x*cw,m.y*ch,z*m.r*.6,m.c,.25+.2*Math.sin(t*2+m.p))}}catch(e){}finally{ctx.restore();ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'}}}
function szgGo(){closeModal&&closeModal();if(SC.w!=='SKY'||SC.kind!=='world'||!szgReady())return;const sp=szgSpot(SC);
 loading('ลานเทพี',`${SZG_N} · ${SZG_T}`,()=>{const sc=szgArena(sp),B=sc.bossAt;
  const e=mkFoe(szgL(),'SKY',B.x,B.y,{boss:1,T:{n:SZG_N,sp:'man',hum:1,pal:['#221c34','#ffd36a'],hp:4,at:1.8,df:1.7,szg:1},name:SZG_N});e.mhp*=3;e.hp=e.mhp;e.gg=21;e.mxtg=21;e.szgS=999;e.szgI=-1;e.aggro=false;e.szgSp=e.spd||0;e.spd=0;e.szgZz=1;sc.foes.push(e);
  setScene(sc,sc.start.x,sc.start.y-1);toast('ก้าวเข้าสู่ลานเทพี · นางยังหลับอยู่กลางลาน','war')})}
{const _u=update;update=function(dt){_u(dt);try{if(!SC||!SC.szga)return;const e=SC.foes.find(f=>f.T&&f.T.szg&&!f.dead);if(!e||!e.szgZz)return;e.aggro=false;
 if(hyp(PL.x-SZA.C.x,PL.y-SZA.C.y)<SZA.R-1){e.szgZz=0;e.aggro=true;e.spd=e.szgSp*.55;e.szgS=3.5;banner(SZG_N,`${SZG_T} · ตื่นจากห้วงหลับ`,'#ffd36a',3.4,1);shake(16);dsFlash(.8,.8,'255,230,170');sparks(e.x,e.y-6,'#ffe8a0',120,1,9);sparks(e.x,e.y-6,'#7ae8ff',80,1,8);szgPaint(2.2,.5)}}catch(x){console.error(x)}}}
{const _ax=actX;actX=function(k,v){if(k==='szgwake'){szgGo();return true}return _ax.apply(this,arguments)}}
{const _bd=bossDown;bossDown=function(e){const r=_bd.apply(this,arguments);try{if(e&&e.T&&e.T.szg&&SC.szga){const p=nearWalk(SC,e.x,e.y+5);SC.objs.push({k:'exit',x:p.x,y:p.y,r:1.3,portal:1})}}catch(x){console.error(x)}return r}}
// ── realm 38: she must be beaten three times, her soul raised to กึ่งเทพพหุจักรวาล (21), and all six god souls gathered
SZRC[38][0]=[`ปราบ${SZG_N}ที่ลานเทพีครบ 3 ครั้ง`,()=>(S.szGod|0)>=3,()=>`${Math.min(3,S.szGod|0)}/3`];
SZRC[38].splice(1,0,[`วิญญาณ${SZG_N}พัฒนาถึงขั้น${MXGN[10]}`,()=>{const D=soulD();return!!(D&&D.own[5]&&D.own[5].g>=21)},()=>{const D=soulD(),o=D&&D.own[5];return o?'ขั้น'+MXGN[o.g-11]:'ยังไม่มี'}],
 ['รวบรวมวิญญาณเทพครบ 6 ดวง',()=>{const D=soulD();return!!D&&[0,1,2,3,4,5].every(t=>D.own[t])},()=>{const D=soulD();return(D?[0,1,2,3,4,5].filter(t=>D.own[t]).length:0)+'/6'}]);
setTimeout(()=>{if(window.__G)Object.assign(window.__G,{szgGo,szgArena})},0);
