// ═════════════ ป่าดารา v3: star-sea theme — crystal starlight ground over open space, a river of stars, crystal star trees
// the forest is split into six moods that blend into each other, coloured like the six continents of the star sea
const SKFA=[[180,272,0],[302,236,1],[178,176,2],[292,70,3],[62,140,4],[180,46,5],[64,250,4],[112,80,1]];
function skfTintAt(x,y){let r=0,g=0,b=0,w=0;for(const[ax,ay,i]of SKFA){const T=SKI[i].tint,q=1/(Math.pow(hyp(x-ax,y-ay),2.2)+30);r+=T[0]*q;g+=T[1]*q;b+=T[2]*q;w+=q}return[r/w,g/w,b/w]}
// crystal palettes (alpha in the crowns so the starfield glows through a little)
SKPX.splice(0,SKPX.length,
 {L:'rgba(160,184,226,.92)',l:'#eef4ff',D:'rgba(104,126,182,.95)',d:'#4a5a8e',o:'#1a2048',S:'#ffffff'},
 {L:'rgba(90,208,216,.9)',l:'#d0fffa',D:'rgba(46,148,168,.95)',d:'#1e6a82',o:'#0a2638',S:'#ffffff'},
 {L:'rgba(232,138,208,.9)',l:'#ffdcf4',D:'rgba(176,90,168,.95)',d:'#843e88',o:'#36123e',w:'#ffffff',S:'#fff0fa'},
 {L:'rgba(96,140,255,.9)',l:'#c0d8ff',D:'rgba(58,90,208,.95)',d:'#2a3ea0',o:'#0e1646',S:'#fff6c0'},
 {L:'rgba(120,210,255,.9)',l:'#e0f6ff',D:'rgba(70,140,210,.95)',d:'#3a6aa8',o:'#0e2040',S:'#ffffff'},
 {L:'rgba(240,200,96,.9)',l:'#fff6c8',D:'rgba(200,144,42,.95)',d:'#9a6a1a',o:'#3a2410',S:'#ffffff',Y:'#bff4ff',y:'#ffffff'},
 {L:'rgba(150,100,230,.9)',l:'#e0c8ff',D:'rgba(100,62,170,.95)',d:'#4a2a80',o:'#200c40',S:'#ffe8ff'});
Object.assign(SKPT,{t:'#8a7ab8',T:'#5a4a88',r:'#d8c8ff'});
// floor: crystal shards, glowcaps, star flowers, a star-stone
SKFPD.splice(0,SKFPD.length,
 [["...c.....","..cC..c..","..cCc.cC.",".ccCc.cC.",".cCCccCd.","cccCCcCdd"],{c:'#d6f4ff',C:'#8ad0f0',d:'#4a8ab0'},'#14304a'],
 SKFPD[1]||[[".bbb.....","bBbbb.cc.",".bbb..cCc","..w...cc.","..w....w.","..w....w."],{b:'#4a7aff',B:'#b8d8ff',c:'#8a5aff',C:'#e0c8ff',w:'#d8d0c8'},'#101830'],
 [["..s....s.",".sSs..sSs","..s....s.","..g..s.g.","..g.sSs.g","..g..g..g"],{s:'#ffe8a0',S:'#ffffff',g:'#7a8ad0'},null],
 [["...ss...","..sSss..",".sssSsd.","ssSssddd",".dddddd."],{s:'#c8b8f0',S:'#ffffff',d:'#6a5aa0'},'#1e1440']);
// recolour the baked ground into starlight glass; the river becomes open space (the cosmos is drawn underneath)
function skfGlass(sc){const c=sc.cv.getContext('2d'),Wp=sc.cv.width,Hp=sc.cv.height,im=c.getImageData(0,0,Wp,Hp),d=im.data,W=sc.W,H=sc.H,t=sc.t,S8=TS;
 const TT=new Float32Array(W*H*3);for(let y=0;y<H;y++)for(let x=0;x<W;x++){const T=skfTintAt(x,y),i=(y*W+x)*3;TT[i]=T[0];TT[i+1]=T[1];TT[i+2]=T[2]}
 const AV={1:54,9:64,6:26,0:96,11:112};const LV={1:.5,9:.95,6:.3,0:.7,11:.75},AL={1:170,9:225,6:205,0:235,11:235};const isW=(x,y)=>{x=clamp(x,0,W-1);y=clamp(y,0,H-1);return t[y*W+x]===5};
 for(let py=0;py<Hp;py++){const ty=(py/S8)|0;for(let px=0;px<Wp;px++){const tx=(px/S8)|0,ti=ty*W+tx,v=t[ti],k=(py*Wp+px)*4;
  if(v===5){const fx=px/S8,fy=py/S8,edge=!isW(Math.floor(fx-.25),ty)||!isW(Math.floor(fx+.25),ty)||!isW(tx,Math.floor(fy-.25))||!isW(tx,Math.floor(fy+.25));const T=[TT[ti*3],TT[ti*3+1],TT[ti*3+2]];
   if(edge){d[k]=clamp(T[0]*.5+120,0,255);d[k+1]=clamp(T[1]*.5+130,0,255);d[k+2]=255;d[k+3]=200}else{d[k]=T[0]*.3;d[k+1]=T[1]*.3;d[k+2]=T[2]*.4+30;d[k+3]=hash2(px,py)>.996?160:22}continue}
  const lv=LV[v]??.5,n=(d[k]+d[k+1]+d[k+2])/3-(AV[v]??50),sp=hash2(px*7+3,py*13+1)>.994?90:0;
  let r=TT[ti*3]*lv*.75+8,g=TT[ti*3+1]*lv*.75+10,b=TT[ti*3+2]*lv*.75+34;
  if(v===1||v===9){const fx=px/S8,fy=py/S8;if(isW(Math.floor(fx-.3),ty)||isW(Math.floor(fx+.3),ty)||isW(tx,Math.floor(fy-.3))||isW(tx,Math.floor(fy+.3))){r=r*.5+150;g=g*.5+160;b=b*.5+180}}
  d[k]=clamp(r+n+sp,0,255);d[k+1]=clamp(g+n+sp,0,255);d[k+2]=clamp(b+n+sp,0,255);d[k+3]=AL[v]??220}}
 c.putImageData(im,0,0)}
{const _p=skfPaint;skfPaint=function(sc){skfGlass(sc);_p.apply(this,arguments);const c=sc.cv.getContext('2d'),S8=TS,W=sc.W;c.save();
 for(const i of sc.brg){const x=i%W,y=(i/W)|0;c.clearRect(x*S8,y*S8,S8,S8);c.fillStyle='rgba(200,220,255,.55)';c.fillRect(x*S8,y*S8,S8,S8);c.fillStyle='rgba(255,255,255,.75)';for(let k=1;k<S8;k+=3)c.fillRect(x*S8,y*S8+k,S8,1)}
 // constellation lines faintly etched in the glass
 c.globalCompositeOperation='lighter';c.strokeStyle='rgba(200,220,255,.18)';c.fillStyle='rgba(255,255,255,.5)';c.lineWidth=1;for(let k=0;k<90;k++){let x=hash2(k,31)*sc.W*S8,y=hash2(31,k)*sc.H*S8;c.beginPath();c.moveTo(x,y);for(let j=0;j<4;j++){c.fillRect(x-1,y-1,2,2);x+=(hash2(k,j)-.5)*90;y+=(hash2(j,k)-.5)*90;c.lineTo(x,y)}c.stroke()}c.restore()}}
// the cosmos below the forest
{const _d=drawBG;drawBG=function(x0,y0,vw,vh,z){if(SC&&SC.skf&&SC.cv)try{skyBack(x0,y0,vw,vh,z)}catch(e){window.__skfBgErr=String(e)}return _d.apply(this,arguments)}}
// the star river flows: drifting points of light along the water tiles
{const _dm=drawMedGround;drawMedGround=function(t){_dm.apply(this,arguments);if(!SC||!SC.skf)return;const z=cam.z,vw=cw/z/TS,vh=ch/z/TS,x0=cam.x/TS-vw/2-1,y0=cam.y/TS-vh/2-1;ctx.save();ctx.globalCompositeOperation='lighter';
 for(let i=0;i<90;i++){const x=x0+(((hash2(i,3)*vw)+t*(1.2+hash2(i,8)))%(vw+2)),y=y0+hash2(3,i)*(vh+2),ti=(y|0)*SC.W+(x|0);if(SC.t[ti]!==5)continue;const T=skfTintAt(x,y);glowDot(sx(x),sy(y),z*TS*(.15+hash2(i,5)*.2),`rgb(${T[0]|0},${T[1]|0},${T[2]|0})`,.5+.4*Math.sin(t*3+i))}ctx.restore()}}
// ambience: deep-space vignette tinted by the region, star motes, shooting stars
skfAmb=function(t){const z=TZ(),T=skfTintAt(PL.x,PL.y),col=`${T[0]|0},${T[1]|0},${T[2]|0}`;ctx.save();
 const v=ctx.createRadialGradient(cw/2,ch/2,Math.min(cw,ch)*.3,cw/2,ch/2,Math.max(cw,ch)*.78);v.addColorStop(0,'rgba(6,4,24,0)');v.addColorStop(1,'rgba(8,6,30,.55)');ctx.fillStyle=v;ctx.fillRect(0,0,cw,ch);
 ctx.globalCompositeOperation='lighter';const g2=ctx.createRadialGradient(cw*.5,ch*.2,0,cw*.5,ch*.2,Math.max(cw,ch)*.7);g2.addColorStop(0,`rgba(${col},.08)`);g2.addColorStop(1,`rgba(${col},0)`);ctx.fillStyle=g2;ctx.fillRect(0,0,cw,ch);
 const F=SC.skfF||(SC.skfF=[...Array(80)].map(()=>({x:Math.random(),y:Math.random(),p:Math.random()*9,v:.3+Math.random()*.7})));
 const vw=cw/z,vh=ch/z,X0=cam.x/TS-vw/2,Y0=cam.y/TS-vh/2;for(const f of F){const wx=X0+((f.x*vw+Math.sin(t*.3*f.v+f.p)*3)%vw+vw)%vw,wy=Y0+((f.y*vh-t*.4*f.v)%vh+vh)%vh,a=.5+.5*Math.sin(t*2.2*f.v+f.p);glowDot(sx(wx),sy(wy),z*.28,f.p<3?'#ffffff':f.p<6?`rgb(${col})`:'#ffe8b0',a*.8)}
 for(let i=0;i<3;i++){const per=5+i*2.3,q=((t+i*3.1)%per)/per;if(q>.18)continue;const p=q/.18,sx0=hash2(Math.floor((t+i*3.1)/per),i)*cw,sy0=hash2(i,Math.floor((t+i*3.1)/per))*ch*.4,x=sx0+p*cw*.35,y=sy0+p*ch*.22,g=ctx.createLinearGradient(x,y,x-cw*.08,y-ch*.05);g.addColorStop(0,`rgba(255,255,255,${.9*(1-p)})`);g.addColorStop(1,'rgba(255,255,255,0)');ctx.strokeStyle=g;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-cw*.08,y-ch*.05);ctx.stroke()}
 ctx.restore()};
// the gate: crystal arch tinted with starlight
{const _gs=skfGateSpr;let GT=null;skfGateSpr=function(){if(GT)return GT;const s=_gs(),c=document.createElement('canvas');c.width=s.c.width;c.height=s.c.height;const g=c.getContext('2d');g.drawImage(s.c,0,0);g.globalCompositeOperation='source-atop';g.globalAlpha=.45;g.fillStyle='#8a7aff';g.fillRect(0,0,c.width,c.height);GT=Object.assign({},s,{c});return GT}}
// old scenes were baked before the theme changed
if(typeof SKFSC!=='undefined')SKFSC=null;
// test: jump to the highest realm (realm MAXR, stage 9) on the current character
{const _ax=actX;actX=function(k,v,x){if(k==='mxd'&&v==='max'&&!window.MX_MAIN){S.p.r=MAXR;S.p.s=STG;S.p.qi=0;S.unlocked.i=1;S.unlocked.g=1;PS=pst();S.p.hp=PS.mhp;S.p.sp=PS.msp;dirty=1;save();banner('ระดับพลังสูงสุด',rName(MAXR,STG),'#ffe08a',2.6,1);const el=document.getElementById('mxdemo');if(el)el.dataset.k='';return true}return _ax.apply(this,arguments)}}
{const _mp=mxPanel;mxPanel=function(){_mp.apply(this,arguments);try{const el=document.getElementById('mxdemo');if(el&&!el.querySelector('[data-a="mxd:max"]')){const b=document.createElement('button');b.dataset.a='mxd:max';b.textContent=S.p.r>=MAXR&&S.p.s>=STG?'⬆ ระดับพลังสูงสุดแล้ว':'⬆ ขึ้นระดับพลังสูงสุด';b.style.cssText='font:600 13px Anuphan,sans-serif;padding:7px 10px;border-radius:8px;border:1px solid #ffd27a;background:rgba(60,40,10,.88);color:#fff4d8;text-align:left;cursor:pointer';const g=el.querySelector('[data-a="mxd:god"]');if(g&&g.nextSibling)el.insertBefore(b,g.nextSibling);else el.appendChild(b)}}catch(e){}}}
