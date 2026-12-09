// ═════════════ ป่าดารา v2: pixel trees in the same style as the world map (outlined, three tones, light from top-left), bigger and more detailed
const SKPX=[
 {L:'#46a352',l:'#7fd36f',D:'#2f7a3d',d:'#235f30',o:'#1c3a22'},             // 0 green, like the map's tree
 {L:'#2f8f86',l:'#6fd8c8',D:'#1f6460',d:'#164a47',o:'#0c2826',S:'#effffb'},  // 1 teal with star sparks
 {L:'#f39aba',l:'#ffd2e2',D:'#d4708f',d:'#b45a7a',o:'#6e2c47',w:'#ffffff'},  // 2 blossom, like the map's bloss
 {L:'#3a72b4',l:'#7ab4ea',D:'#28528c',d:'#1d3f6c',o:'#0f1e3a',S:'#fff6c0'},  // 3 blue star tree
 {L:'#3f8f58',l:'#73c27e',D:'#2a6440',d:'#1f4f32',o:'#16301f',S:'#e8fff0'},  // 4 pine, like the map's pine
 {L:'#2f8f78',l:'#7ae0b8',D:'#1f6452',d:'#164a3c',o:'#0c2820',S:'#ffffff',Y:'#ffd860',y:'#fff4c0'}, // 5 giant ancient tree
 {L:'#8a5ad0',l:'#c8a0ff',D:'#5e3a9a',d:'#48297a',o:'#241040',S:'#ffe8ff'}]; // 6 violet
const SKPT={t:'#7a5232',T:'#5a3a22',r:'#4a2e1a'};
function skfPx(v,s){return spr('skpx'+v+'_'+s,()=>{let sd=v*977+s*131+7;const rr=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};rr();rr();
 const P=SKPX[v],giant=v===5||v===12,pine=v===4||v===11,R=giant?21:pine?0:9+Math.floor(rr()*3),TH=giant?11:pine?4:6+Math.floor(rr()*3);
 const W=giant?56:pine?24:2*R+8,H=giant?Math.round(R*1.75)+TH+6:pine?36+Math.floor(rr()*6):Math.round(R*1.7)+TH+4;
 const g=new Array(W*H).fill('.'),set=(x,y,c)=>{x=Math.round(x);y=Math.round(y);if(x>=0&&y>=0&&x<W&&y<H)g[y*W+x]=c},get=(x,y)=>x<0||y<0||x>=W||y>=H?'.':g[y*W+x];
 const cx=(W-1)/2,base=H-1;
 // trunk with root flares
 const tw=giant?8:pine?2:3,top=base-TH-(pine?2:4);for(let y=top;y<=base;y++)for(let x=Math.round(cx-tw/2);x<Math.round(cx+tw/2);x++)set(x,y,x>=Math.round(cx+tw/2)-1?'T':(x===Math.round(cx-tw/2)&&y%3===0?'r':'t'));
 for(const sg of[-1,1]){const n=giant?3:1;for(let k=0;k<n;k++){const x0=cx+sg*(tw/2+k*1.5);set(x0,base,'t');set(x0+sg,base,'T');if(giant){set(x0+sg*2,base,'T');set(x0,base-1,'t')}}}
 if(giant)for(let k=0;k<5;k++)set(cx-2+k,base-2-k*2,'T');
 if(pine){const Lh=5,N=6;for(let k=0;k<N;k++){const yb=base-TH-k*Lh,hw=(N-k)*1.7+1.5;for(let y=yb-Lh-2;y<=yb;y++){const q=(y-(yb-Lh-2))/(Lh+2),w=hw*q;for(let x=Math.round(cx-w);x<=Math.round(cx+w);x++){const e=(x-cx)/Math.max(1,w);set(x,y,e<-.55?'l':e>.6?(q>.8?'d':'D'):q>.85?'D':'L')}}}
  for(let k=0;k<4;k++){const y=base-TH-k*Lh-Lh-2;set(cx,y-1,'S');set(cx-1,y,'l')}set(cx,base-TH-N*Lh-3,'S')}
 else{const cy=base-TH-R*.82,L=[{x:cx,y:cy,rx:R*.95,ry:R*.82}];const N=giant?16:8;for(let i=0;i<N;i++){const a=i/N*6.283+rr()*.5,d=R*(.5+rr()*.25),r=R*(.36+rr()*.18);L.push({x:cx+Math.cos(a)*d,y:cy+Math.sin(a)*d*.78,rx:r,ry:r*.9})}
  if(giant)for(let i=0;i<8;i++){const a=rr()*6.283,d=R*.3*rr();L.push({x:cx+Math.cos(a)*d,y:cy+Math.sin(a)*d,rx:R*.3,ry:R*.27})}
  L.sort((a,b)=>a.y-b.y);L.unshift(L.splice(L.findIndex(o=>o.rx===R*.95),1)[0]);
  for(const b of L)for(let y=Math.floor(b.y-b.ry);y<=b.y+b.ry;y++)for(let x=Math.floor(b.x-b.rx);x<=b.x+b.rx;x++){const dx=(x+.5-b.x)/b.rx,dy=(y+.5-b.y)/b.ry,d2=dx*dx+dy*dy;if(d2>1)continue;const sh=(dx+dy*1.1)/1.5+(hash2(x*3+v,y*5+s)-.5)*.35;
   set(x,y,sh>.62&&d2>.45?'d':sh>.3&&d2>.3?'D':sh<-.45&&d2>.15?'l':'L')}
  // leaf texture: a few lit and dark single pixels
  for(let i=0;i<W*H*.04;i++){const x=Math.floor(rr()*W),y=Math.floor(rr()*H),c=get(x,y);if(c==='L')set(x,y,rr()<.5?'l':'D')}
  if(P.w)for(let i=0;i<(giant?40:R*1.4);i++){const x=Math.floor(rr()*W),y=Math.floor(rr()*H);if('LlD'.includes(get(x,y))){set(x,y,'w');if(rr()<.4&&get(x+1,y)!=='.')set(x+1,y,'l')}}
  if(P.S)for(let i=0;i<(giant?14:3+Math.floor(rr()*3));i++){const x=Math.floor(rr()*W),y=Math.floor(rr()*H);if(get(x,y)!=='.'&&get(x-1,y)!=='.'&&get(x+1,y)!=='.'&&get(x,y-1)!=='.'&&get(x,y+1)!=='.'&&'LlDd'.includes(get(x,y))){set(x,y,'S');if(rr()<.6){set(x-1,y,'l');set(x+1,y,'l');set(x,y-1,'l');set(x,y+1,'l')}}}
  if(P.Y)for(let i=0;i<10;i++){const x=Math.floor(cx+(rr()-.5)*R*1.6),y=Math.floor(cy+R*.2+rr()*R*.45);if(get(x,y)==='.'||get(x,y+3)==='.')continue;set(x,y,'y');set(x,y+1,'Y');set(x+1,y+1,'Y');set(x,y+2,'Y');set(x+1,y+2,'Y');set(x,y+3,'y')}}
 const rows=[];for(let y=0;y<H;y++)rows.push(g.slice(y*W,y*W+W).join(''));const pal=Object.assign({},SKPT,P);delete pal.o;
 const c=bake(rows,pal,P.o);c.ax=c.width/2;c.ay=c.height-1;c.R=(giant?R:pine?7:R)/8;c.crH=(H-TH)/8;c.h=TH/8;return c})}
// small pixel plants for the forest floor
const SKFPD=[
 [["g.....g.","gg...gg.",".gG.Gg..","..gGg...","g.ggg.g.",".gGgGg..","..ddd..."],{g:'#3f9a4a',G:'#8fe07a',d:'#2a6a35'},'#163a1e'],
 [[".bbb.....","bBbbb.cc.",".bbb..cCc","..w...cc.","..w....w.","..w....w."],{b:'#4a7aff',B:'#b8d8ff',c:'#8a5aff',C:'#e0c8ff',w:'#d8d0c8'},'#101830'],
 [["..s....s.",".sSs..sSs","..s....s.","..g..s.g.","..g.sSs.g","..g..g..g"],{s:'#ffe8a0',S:'#ffffff',g:'#3f8a35'},null],
 [["..gggg..",".gmmmgg.","mmmmMmmd","mmmMmmdd",".dddddd."],{g:'#3f9a4a',m:'#8a948e',M:'#b8c4bc',d:'#5a625e'},'#22282a']];
function skfPxD(v){return spr('skpd'+v,()=>{const d=SKFPD[v],c=bake(d[0],d[1],d[2]);c.ax=c.width/2;c.ay=c.height-1;return c})}
function skfPxDraw(c,x,y,al){const z=cam.z,W=c.width*z,H=c.height*z,X=Math.round(sx(x)-c.ax*z),Y=Math.round(sy(y)-c.ay*z);if(X>cw||Y>ch||X+W<0||Y+H<0)return;const sm=ctx.imageSmoothingEnabled;ctx.imageSmoothingEnabled=false;if(al!=null)ctx.globalAlpha=al;ctx.drawImage(c,X,Y,W,H);ctx.globalAlpha=1;ctx.imageSmoothingEnabled=sm}
// trees and plants now use the pixel sprites; the soft glow of the star sparks is added on top
skfTreeDraw=function(o){const T=o.tr,c=skfPx(T.v,T.s);let al=null;const dx=PL.x-T.x,dy=T.y-PL.y;if(dy>0&&dy<c.crH+c.h&&Math.abs(dx)<c.R+.4)al=.45;skfPxDraw(c,T.x,T.y,al)};
{const _dm=drawMedGround;drawMedGround=function(t){if(!SC||!SC.skf||!SC.pg)return _dm.apply(this,arguments);const keep=SC.pg;SC.pg=null;try{_dm.apply(this,arguments)}finally{SC.pg=keep}
 const z=cam.z,vw=cw/z/TS,vh=ch/z/TS,x0=cam.x/TS-vw/2-2,y0=cam.y/TS-vh/2-2,x1=x0+vw+4,y1=y0+vh+4,GB=16,gw=SC.tgw;
 for(let gy=Math.max(0,(y0/GB)|0);gy<=Math.min(SC.pg.length/gw-1,(y1/GB)|0);gy++)for(let gx=Math.max(0,(x0/GB)|0);gx<=Math.min(gw-1,(x1/GB)|0);gx++)for(const p of SC.pg[gy*gw+gx]){if(p.x<x0||p.x>x1||p.y<y0||p.y>y1)continue;skfPxDraw(skfPxD(p.v),p.x,p.y)}
 ctx.save();ctx.globalCompositeOperation='lighter';for(let i=0;i<40;i++){const a=hash2(i,9),b=hash2(9,i),x=x0+a*(x1-x0),y=y0+b*(y1-y0),ti=(y|0)*SC.W+(x|0);if(SC.t[ti]!==5)continue;glowDot(sx(x+Math.sin(t+i)*.4),sy(y),z*TS*.25,'#9fe8ff',.25+.2*Math.sin(t*3+i))}ctx.restore()}}
skfFruit=function(o,t,ripe){skfPxDraw(skfPx(5,1),o.x,o.y);if(!ripe){label(SKFH[1].n,o.x,o.y-7.5,'#ffe08a',12,1);return}const z=TZ(),X=sx(o.x),Y=sy(o.y);ctx.save();ctx.globalCompositeOperation='lighter';for(let i=0;i<9;i++){const a=i/9*6.283,x=X+Math.cos(a)*z*2.2,y=Y-z*4.4+Math.sin(a)*z*1.2+Math.sin(t*2+i)*z*.15;glowDot(x,y,z*.6,'#ffd060',.7+.3*Math.sin(t*3+i))}ctx.restore();label(SKFH[1].n+' · สุกแล้ว',o.x,o.y-7.5,'#ffe08a',12,1)};
// the gate is painted at the map's pixel size so it sits with the rest of the world
{const _gs=skfGateSpr;let G8=null;skfGateSpr=function(){if(G8)return G8;const s=_gs(),c=document.createElement('canvas'),k=8/SKFP;c.width=Math.round(s.c.width*k);c.height=Math.round(s.c.height*k);const g=c.getContext('2d');g.imageSmoothingEnabled=true;g.drawImage(s.c,0,0,c.width,c.height);
 const d=g.getImageData(0,0,c.width,c.height),p=d.data;for(let i=3;i<p.length;i+=4)p[i]=p[i]>160?255:0;g.putImageData(d,0,0);
 const o=document.createElement('canvas');o.width=c.width+2;o.height=c.height+2;const q=o.getContext('2d');q.fillStyle='#10200f';for(const[dx,dy]of[[0,1],[2,1],[1,0],[1,2]])q.drawImage(c,dx,dy);q.globalCompositeOperation='source-in';q.fillRect(0,0,o.width,o.height);q.globalCompositeOperation='source-over';q.drawImage(c,1,1);
 G8={c:o,ax:s.ax*k+1,ay:s.ay*k+1,px:1};return G8}}
{const _sd=skfSprDraw;skfSprDraw=function(o,x,y,k,al){if(!o.px)return _sd.apply(this,arguments);const sm=ctx.imageSmoothingEnabled;ctx.imageSmoothingEnabled=false;const z=cam.z*(k||1),W=o.c.width*z,H=o.c.height*z,X=sx(x)-o.ax*z,Y=sy(y)-o.ay*z;if(!(X>cw||Y>ch||X+W<0||Y+H<0)){if(al!=null)ctx.globalAlpha=al;ctx.drawImage(o.c,X,Y,W,H);ctx.globalAlpha=1}ctx.imageSmoothingEnabled=sm}}
setTimeout(()=>{if(window.__G)Object.assign(window.__G,{skfPx})},0);
// test panel: only keep buttons for what is not in the main game yet (god mode, star sea, star forest)
{const KEEP=['mxd:god','mxd:max','mxd:sky','mxd:skf'];const _mp=mxPanel;mxPanel=function(){_mp.apply(this,arguments);try{const el=document.getElementById('mxdemo');if(!el)return;for(const b of [...el.querySelectorAll('button')])if(!KEEP.includes(b.dataset.a))b.remove();el.style.top='210px';const h=el.querySelector('div');if(h)h.textContent='ทดสอบของใหม่'}catch(e){}}}
{const _ts=titleScreen;titleScreen=function(){_ts.apply(this,arguments);const b=document.getElementById('mxbtn');if(b)b.remove()}}
