// ═════════════ sprites (pixel strings baked to canvas, same approach as the original game)
const SPR=new Map();
function spr(key,fn){let s=SPR.get(key);if(!s){if(SPR.size>2500)SPR.clear();s=fn();SPR.set(key,s)}return s}
function bake(rows,pal,outline){const h=rows.length,w=Math.max(...rows.map(r=>r.length));
 const c=document.createElement('canvas');c.width=w+2;c.height=h+2;const x=c.getContext('2d');
 const op=(i,j)=>j>=0&&j<h&&i>=0&&i<w&&pal[rows[j][i]]!==undefined;
 if(outline){x.fillStyle=outline;for(let j=-1;j<=h;j++)for(let i=-1;i<=w;i++)if(!op(i,j)&&(op(i-1,j)||op(i+1,j)||op(i,j-1)||op(i,j+1)))x.fillRect(i+1,j+1,1,1)}
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){const k=rows[j][i];if(pal[k]!==undefined){x.fillStyle=pal[k];x.fillRect(i+1,j+1,1,1)}}
 return c}
const center=(s,w)=>{const l=(w-s.length)>>1;return'.'.repeat(l)+s+'.'.repeat(w-s.length-l)};
const DECO={
 tree:[["..LLLL..",".LlLLLL.","LllLLLLL","LlLLLLDL","LLLLLLDL",".LLLLDD.","..DDDD..","...tt...","...tt..."],{L:'#46a352',l:'#7fd36f',D:'#2f7a3d',t:'#7a5232'},'#1c3a22'],
 bloss:[["..LLLL..",".LlLLwL.","LllLLLLL","LwLLLLDL","LLLLwLDL",".LLLLDD.","..DDDD..","...tt...","...tt..."],{L:'#f39aba',l:'#ffd2e2',D:'#d4708f',w:'#ffffff',t:'#7a5232'},'#6e2c47'],
 pine:[["...L...","..LlL..","..LLL..",".LlLLD.",".LLLLD.","LLLLLDD","...t..."],{L:'#3f8f58',l:'#73c27e',D:'#2a6440',t:'#6b4a2e'},'#16301f'],
 mount:[[center('m',11),center('mmd',11),center('mmmdd',11),center('mmmmddd',11),center('mmmmmdddd',11),'mmmmmmddddd'],{m:'#a29fb2',d:'#73708a'},'#36344a'],
 snow:[[center('w',11),center('wwW',11),center('wwmWW',11),center('mmmmddd',11),center('mmmmmdddd',11),'mmmmmmddddd'],{m:'#c6d0de',d:'#93a0b8',w:'#ffffff',W:'#dfe8f4'},'#4a5670'],
 rock:[["..mm..",".mmmd.","mmmmdd"],{m:'#b4a37a',d:'#837452'},'#3d3524'],
 flower:[[".f.","fcf",".g."],{f:'#ff9ec0',c:'#ffe066',g:'#3f8a35'},null],
 crystal:[[center('c',9),center('ccC',9),center('cccCC',9),center('cccCCdd',9),'ccccCCddd'],{c:'#d6fff4',C:'#7fe8d0',d:'#3aa08c'},'#14403a'],
 crystalP:[[center('c',7),center('ccC',7),center('cccCC',7),'cccCCdd'],{c:'#f0d6ff',C:'#b07fe8',d:'#6a3aa0'},'#2a1440'],
 bush:[["..ggg..",".gGggg.","gggGggg","ggggGgg",".ddddd."],{g:'#3f9a4a',G:'#8fe07a',d:'#2a6a35'},'#163a1e'],
 lamp:[[".r.","yyy","yYy","yyy",".r.",".t.",".t.","ttt"],{r:'#c0392b',y:'#ffd27a',Y:'#fff6c8',t:'#6b4a2e'},'#3a2414'],
 cloud:[["..ww....",".wwww.ww","wwwwwwww",".wwwwww."],{w:'rgba(255,255,255,.75)'},null],
 herb:[[".f.f.","fgfgf",".g.g.","..g.."],{f:'#fff6a0',g:'#6fffb8'},'#1a4a30'],
 stone:[["..ss..",".sSss.","ssssSs",".dddd."],{s:'#8a8a9a',S:'#c8c8d8',d:'#5a5a6a'},'#2a2a34'],
 chest:[[".kkkkkkkk.","kyyyyyyyyk","kkkkYYkkkk","kbbbYYbbbk","kbbbbbbbbk","kkkkkkkkkk"],{k:'#5a3a1a',y:'#e6bd63',Y:'#fff3a0',b:'#9a5a2a'},'#1a0e06'],
 board:[["kkkkkkkk","kppppppk","kpwwwwpk","kpwwppk.","kppppppk","kkkkkkkk",".t....t.",".t....t."],{k:'#6a4a2a',p:'#e8d8b0',w:'#8a7a5a',t:'#4a3018'},'#1a0e06'],
};
const deco=k=>spr('D'+k,()=>{const d=DECO[k];return bake(d[0],d[1],d[2])});
// characters: human (robe recoloured by realm), beasts
// ── HD pixel sprites: painted on a small grid with shapes, then auto-shaded (light from top-left) and outlined.
// Drawn at half a world pixel each, so characters have twice the detail of the terrain.
function PG(w,h){return{w,h,g:new Array(w*h).fill(null)}}
function ps(P,x,y,c){x=Math.round(x);y=Math.round(y);if(x>=0&&y>=0&&x<P.w&&y<P.h)P.g[y*P.w+x]=c}
function prc(P,x,y,w,h,c){for(let j=0;j<h;j++)for(let i=0;i<w;i++)ps(P,x+i,y+j,c)}
function pe(P,cx,cy,rx,ry,c){for(let y=Math.floor(cy-ry);y<=Math.ceil(cy+ry);y++)for(let x=Math.floor(cx-rx);x<=Math.ceil(cx+rx);x++){const dx=(x+.5-cx)/rx,dy=(y+.5-cy)/ry;if(dx*dx+dy*dy<=1)ps(P,x,y,c)}}
function pp(P,pts,c){let y0=1e9,y1=-1e9;for(const p of pts){y0=Math.min(y0,p[1]);y1=Math.max(y1,p[1])}
 for(let y=Math.floor(y0);y<=Math.ceil(y1);y++){const yc=y+.5,xs=[];for(let i=0;i<pts.length;i++){const a=pts[i],b=pts[(i+1)%pts.length];if((a[1]<=yc&&b[1]>yc)||(b[1]<=yc&&a[1]>yc))xs.push(a[0]+(yc-a[1])/(b[1]-a[1])*(b[0]-a[0]))}xs.sort((a,b)=>a-b);
  for(let k=0;k+1<xs.length;k+=2)for(let x=Math.round(xs[k]);x<Math.round(xs[k+1]);x++)ps(P,x,y,c)}}
function pl(P,x0,y0,x1,y1,c){const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0))|0||1;for(let i=0;i<=n;i++)ps(P,x0+(x1-x0)*i/n,y0+(y1-y0)*i/n,c)}
function pbake(P,outline,noShade){const c=document.createElement('canvas');c.width=P.w+2;c.height=P.h+2;const x=c.getContext('2d'),g=P.g,W=P.w,H=P.h,at=(i,j)=>i<0||j<0||i>=W||j>=H?null:g[j*W+i];
 if(outline){x.fillStyle=outline;for(let j=-1;j<=H;j++)for(let i=-1;i<=W;i++)if(!at(i,j)&&(at(i-1,j)||at(i+1,j)||at(i,j-1)||at(i,j+1)))x.fillRect(i+1,j+1,1,1)}
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){const k=g[j*W+i];if(!k)continue;let f=1;
  if(!noShade&&k[0]==='#'){const up=at(i,j-1),lf=at(i-1,j),dn=at(i,j+1),rt=at(i+1,j);if(up!==k||lf!==k)f=1.2;else if(dn!==k||rt!==k)f=.74;else f=1.04-.12*(j/H)}
  x.fillStyle=f===1||k[0]!=='#'?k:shade(k,f);x.fillRect(i+1,j+1,1,1)}
 return c}
// humans. pose 0/1 = walk frames, 2 = seated meditation. sty: m (man), f (woman), old (elder), guard, hero (player: sword on back)
function humSpr(robe,trim,hair,pose,sty,hs){sty=sty||'m';return spr(`H2${robe}${trim}${hair}${pose}${sty}${hs===undefined?'':'h'+hs}`,()=>{const hero=sty==='hero'||sty==='heroF',fem=sty==='f'||sty==='heroF',P=PG(24,32),sk='#f3d2b4',sit=pose===2,oy=sit?6:0,hr=sty==='old'?'#e8e4dc':hair||'#1c1618',dark=shade(robe,.62),inner='#f4eee2';
 if(hero){pl(P,17,3,20,12,'#6a3a1c');pl(P,18,3,21,12,'#8a5a2c');prc(P,15,9,6,1,'#e6bd63');ps(P,21,2,'#e6bd63')}
 const H=hs===undefined?-1:hs;if(H<0?fem:H===1||H===2||H===5){prc(P,8,6+oy,8,12,hr);pp(P,[[8,14+oy],[16,14+oy],[17,20+oy],[7,20+oy]],hr)}if(H===3){pp(P,[[13,2+oy],[17,2+oy],[19,17+oy],[16,18+oy]],hr);ps(P,15,3+oy,'#ff7a9a');ps(P,16,3+oy,'#ff7a9a')}
 if(sit){pe(P,12,27,11,4.6,robe);pp(P,[[2,28],[22,28],[20,31],[4,31]],dark);prc(P,3,30,18,1,trim);pe(P,12,27.5,4,1.4,dark)}
 else{const sw=pose===1?1:-1;pp(P,[[7,17],[17,17],[19.5+sw*.5,29],[4.5+sw*.5,29]],robe);prc(P,5+(sw>0?1:0),28,15,1,trim);prc(P,11,18,2,11,trim);
  prc(P,8+(pose===1?-1:0),29,3,2,'#2a1a10');prc(P,13+(pose===1?1:0),29,3,2,'#2a1a10')}
 prc(P,7,11+oy,10,7,robe);
 if(sit){pp(P,[[7,12+oy],[4,15+oy],[5,22+oy],[11,24+oy],[11,21+oy],[8,19+oy]],robe);pp(P,[[17,12+oy],[20,15+oy],[19,22+oy],[13,24+oy],[13,21+oy],[16,19+oy]],robe);prc(P,10,23+oy,4,2,sk);prc(P,5,21+oy,3,1,trim);prc(P,16,21+oy,3,1,trim)}
 else{const a=pose===1?1:pose===0?-1:0;pp(P,[[7,11],[4,13],[2+a,21],[7+a,22],[8,16]],robe);pp(P,[[17,11],[20,13],[22-a,21],[17-a,22],[16,16]],robe);prc(P,2+a,21,5,1,trim);prc(P,17-a,21,5,1,trim);prc(P,4+a,22,2,2,sk);prc(P,18-a,22,2,2,sk)}
 pp(P,[[9,11+oy],[15,11+oy],[12,15+oy]],inner);pl(P,9,11+oy,12,15+oy,trim);pl(P,15,11+oy,12,15+oy,trim);
 prc(P,7,17+oy,10,2,sty==='guard'?'#3a3a44':shade(trim,.8));prc(P,11,17+oy,2,2,'#ffd84a');
 prc(P,11,10+oy,2,2,sk);pe(P,12,6.5+oy,4.3,4.6,sk);
 ps(P,10,7+oy,'#1a1010');ps(P,14,7+oy,'#1a1010');ps(P,10,8+oy,'#1a1010');ps(P,14,8+oy,'#1a1010');if(fem){ps(P,9,9+oy,'#f4a0a0');ps(P,15,9+oy,'#f4a0a0');ps(P,12,10+oy,'#d06a6a')}
 if(sty==='guard'){pe(P,12,4.5+oy,5,3.6,'#7a7a88');prc(P,7,5+oy,10,1,'#c0392b');ps(P,12,0+oy,'#c0392b');ps(P,12,1+oy,'#c0392b')}
 else if(H>=0){pe(P,12,4.2+oy,4.8,3.4,hr);if(H===4){prc(P,7,4+oy,2,3,hr);prc(P,15,4+oy,2,3,hr)}else{prc(P,7,4+oy,2,5,hr);prc(P,15,4+oy,2,5,hr)}
  if(H===0){pe(P,12,1.5+oy,2.2,2,hr);prc(P,9,1+oy,7,1,'#e6bd63')}else if(H===1){pe(P,8,2+oy,2.3,2.3,hr);pe(P,16,2+oy,2.3,2.3,hr);ps(P,6,1+oy,'#ff7a9a');ps(P,18,1+oy,'#ff7a9a');ps(P,9,3+oy,'#ffd84a')}
  else if(H===2){ps(P,16,2+oy,'#ffd84a');ps(P,17,3+oy,'#ffd84a')}else if(H===3){pe(P,13,1.6+oy,1.9,1.7,hr)}else if(H===5){pe(P,12,1.5+oy,2.4,2.2,hr);prc(P,9,0+oy,7,2,'#e6bd63');ps(P,12,0+oy,'#7fe8d0');ps(P,9,-1+oy,'#e6bd63');ps(P,15,-1+oy,'#e6bd63')}}
 else{pe(P,12,4.2+oy,4.8,3.4,hr);prc(P,7,4+oy,2,5,hr);prc(P,15,4+oy,2,5,hr);
  if(fem){pe(P,8,2+oy,2.3,2.3,hr);pe(P,16,2+oy,2.3,2.3,hr);ps(P,6,1+oy,'#ff7a9a');ps(P,18,1+oy,'#ff7a9a');ps(P,9,3+oy,'#ffd84a')}
  else{pe(P,12,1.5+oy,2.2,2,hr);prc(P,9,1+oy,7,1,sty==='old'?'#8a6a3a':'#e6bd63')}
  if(sty==='old'){pp(P,[[10,10+oy],[14,10+oy],[12,15+oy]],hr)}}
 return pbake(P,'#0a0808')})}
// beasts
function beastSpr(k,pal,f,horn){return spr(`B2${k}${pal[0]}${pal[1]}${f}${horn?1:0}`,()=>{const a=pal[0],A=pal[1],L=shade(a,1.35);let P;
 if(k==='wolf'){P=PG(34,22);const s=f?1:-1;pp(P,[[6,9],[2,4],[0,2],[3,3],[7,7]],A);
  prc(P,9+s,14,3,7,A);prc(P,12-s,14,3,7,a);prc(P,22+s,14,3,7,A);prc(P,25-s,14,3,7,a);
  pe(P,16,11,10,5.2,a);pe(P,16,13.5,8,2.4,L);if(horn){for(let i=0;i<5;i++)pl(P,10+i*3,7,11+i*3,13,A)}
  pe(P,27,8,4.8,4.2,a);prc(P,29,8,5,3,a);prc(P,30,10,4,1,L);ps(P,33,8,'#1a1010');
  pp(P,[[24,5],[25,0],[27,4]],a);pp(P,[[27,4],[29,0],[30,5]],a);ps(P,25,2,A);ps(P,29,2,A);
  ps(P,28,7,'#ffe060');ps(P,29,7,'#ffe060');ps(P,29,7,'#1a1010');if(horn){pl(P,26,4,24,0,'#fff3c0');pl(P,29,4,31,0,'#fff3c0')}}
 else if(k==='snake'){P=PG(34,24);const ph=f?.9:0;const seg=[];for(let i=0;i<16;i++)seg.push([2+i*1.65,16+Math.sin(i*.65+ph)*3.2-i*.35,1.6+i*.13]);
  for(const[x,y,r]of seg)pe(P,x,y,r+.4,r,a);for(const[x,y,r]of seg)pe(P,x,y+r*.45,r*.7,r*.4,L);for(let i=1;i<16;i+=2){const[x,y,r]=seg[i];ps(P,x,y-r+1,A)}
  const[hx,hy]=seg[15];pe(P,hx+3,hy-1,4.2,3.2,a);pe(P,hx+3,hy+.6,3.2,1.2,L);ps(P,hx+4,hy-2,'#ffe060');ps(P,hx+5,hy-2,'#1a1010');pl(P,hx+7,hy,hx+9,hy+1,'#ff4a4a');
  if(horn){pl(P,hx+1,hy-3,hx-2,hy-8,'#fff3c0');pl(P,hx+3,hy-3,hx+2,hy-8,'#fff3c0');pl(P,hx+6,hy+1,hx+9,hy+4,'#fff3c0');pl(P,hx+5,hy+1,hx+6,hy+5,'#fff3c0')}}
 else if(k==='crab'){P=PG(36,22);const s=f?1:-1;for(let i=0;i<3;i++){pl(P,10-i*2,13+i*2,3-i*2,17+i*2+s,A);pl(P,26+i*2,13+i*2,33+i*2,17+i*2-s,A)}
  pe(P,18,13,10,6,a);pe(P,18,11,7,3,L);ps(P,15,6,'#1a1010');ps(P,21,6,'#1a1010');pl(P,15,7,15,10,A);pl(P,21,7,21,10,A);
  pe(P,4,8+s,4,3.2,a);pe(P,32,8-s,4,3.2,a);pp(P,[[1,5+s],[4,7+s],[0,9+s]],'#0a0808');pp(P,[[35,5-s],[32,7-s],[36,9-s]],'#0a0808');pl(P,8,10,11,12,a);pl(P,28,10,25,12,a)}
 else if(k==='squid'){P=PG(30,30);const ph=f?1.2:0;for(let i=0;i<6;i++){const x0=8+i*2.8;for(let j=0;j<12;j++)ps(P,x0+Math.sin(j*.5+ph+i)*1.6*(j/12),16+j,j%3?a:A)}
  pe(P,15,10,7.5,9,a);pe(P,15,12,5,5,L);pp(P,[[8,6],[15,-1],[22,6]],a);pe(P,12,12,1.6,1.8,'#fff3c0');pe(P,18,12,1.6,1.8,'#fff3c0');ps(P,12,12,'#1a1010');ps(P,18,12,'#1a1010');for(let i=0;i<4;i++)ps(P,10+i*3,6+(i%2),A)}
 else if(k==='bird'){P=PG(34,26);const up=!f;
  if(up){pp(P,[[14,12],[1,1],[5,10],[2,9],[8,15]],a);pp(P,[[20,12],[33,1],[29,10],[32,9],[26,15]],a);pl(P,4,4,12,12,A);pl(P,30,4,22,12,A)}
  else{pp(P,[[14,11],[0,18],[4,19],[2,22],[10,17]],a);pp(P,[[20,11],[34,18],[30,19],[32,22],[24,17]],a);pl(P,3,19,12,13,A);pl(P,31,19,22,13,A)}
  pp(P,[[14,18],[20,18],[22,25],[17,22],[12,25]],A);pe(P,17,13,5.2,5,a);pe(P,17,15,3.5,2.6,L);pe(P,17,6.5,3.4,3.2,a);pp(P,[[19,6],[23,7.5],[19,8]],'#ffb030');ps(P,18,6,'#1a1010');pp(P,[[16,3],[15,0],[18,3]],A)}
 else{P=PG(30,28);const s=f?1:-1;prc(P,9,22,4,5,A);prc(P,17,22,4,5,A);pe(P,15,16,9,7.5,a);pe(P,15,17,5.5,5,L);
  pp(P,[[7,11],[3,13],[1,24+s],[6,25+s],[8,17]],a);pp(P,[[23,11],[27,13],[29,24-s],[24,25-s],[22,17]],a);pe(P,3.5,25+s,2.4,2,A);pe(P,26.5,25-s,2.4,2,A);
  pe(P,15,6.5,5.4,5,a);pe(P,15,8,3.6,2.8,L);ps(P,13,6,'#ff4030');ps(P,17,6,'#ff4030');prc(P,13,10,5,1,'#3a1a10');if(horn){pl(P,11,3,8,-1,'#fff3c0');pl(P,19,3,22,-1,'#fff3c0')}}
 return pbake(P,'#0a0808')})}

// overworld settlement icons
const cityIcon=(c,own)=>spr('city'+c+own,()=>{const R=[center('yy',30),center('RRRRRRRRRRRR',30),center('cRRRRRRRRRRRRRRc',30),center('DDDDDDDDDDDD',30),center('wpwbwpwbwpwbw',30),
 center('RRRRRRRRRRRRRRRRRRRRRR',30),'....cRRRRRRRRRRRRRRRRRRRRc....',center('DDDDDDDDDDDDDDDDDDDDDD',30),'..GGgGGgGGgGGgGGgGGgGGgGGgGG..','..GwwwbwwwbwwddddwwbwwwbwwwG..','..GwwwwwwwwwwddddwwwwwwwwwwG..','..GGGGGGGGGGGddddGGGGGGGGGGG..'];
 return bake(R,{R:c,D:'#7a4a1a',c:'#ffd27a',w:'#efe6d2',p:'#c0392b',b:'#7fe8ff',d:'#3a2a1a',y:own?'#7fe0a0':'#ffd27a',G:'#9a9aa8',g:'#c8c8d4'},'#1e1a24')});
const sectIcon=(c,own)=>spr('sect'+c+own,()=>{const R=[center('f',22),center('ff',22),center('RRRRRRRRRR',22),center('cRRRRRRRRRRRRc',22),center('DDDDDDDDDDDD',22),center('wpwwbwwbwwpw',22),center('wpwwddddwwpw',22),
 center('RRRRRRRRRRRRRRRRRR',22),'..cRRRRRRRRRRRRRRRRc..',center('DDDDDDDDDDDDDDDDDD',22),center('wwpwwwwddddwwwwpww',22),center('ssssssssssssssssssss',22)];
 return bake(R,{R:c,D:'#5a3a1a',c:'#ffd27a',w:'#f4eee0',p:'#8a2a2a',b:'#9fe0ff',d:'#3a2a1a',f:own?'#7fe0a0':'#e2533f',s:'#b8b0a0'},'#1a1620')});
const caveIcon=k=>spr('cave'+k,()=>k==='rift'?bake([center('pp',12),center('pPPp',12),center('pPwwPp',12),'.pPwwwwPp..','.pPwwwwPp..',center('pPwwPp',12),center('pPPp',12),center('pp',12)],{p:'#7a4ad0',P:'#c39bff',w:'#f4eaff'},'#1a0a30'):
 bake([center('mmmm',14),center('mmmmmmd',14),center('mmmmmmmdd',14),'..mmmkkkkmdd..','.mmmkkkkkkmdd.','mmmmkkkkkkmddd'],{m:'#8a8070',d:'#5a5040',k:'#120a08'},'#2a2418'));
const platIcon=()=>spr('plat',()=>bake([center('yy',16),center('y..y',16),center('wwwwwwww',16),center('wWWWWWWWWw',16),'..wwwwwwwwwwww..','.ssssssssssssss.','ssssssssssssssss'],{y:'#ffd84a',w:'#f4f1ff',W:'#c9b8e8',s:'#9a90b0'},'#3a2e5a'));
const portalSpr=()=>spr('portal',()=>bake([center('pp',10),center('pPPp',10),'.pPwwPp..','pPwwwwPp.','pPwwwwPp.','.pPwwPp..',center('pPPp',10),center('pp',10)],{p:'#3a8ad0',P:'#7fd0ff',w:'#e8f8ff'},'#0a1a30'));

// ═════════════ scenes
// tile codes for interiors: 0 stone 1 grass 2 road 3 wall 4 building 5 water 6 tree 7 void 8 gate 9 cave floor 10 cave wall 11 arena 12 lot
const IWALK=[1,1,1,0,0,0,0,0,1,1,0,1,0];
function mkScene(kind,W,H){return{kind,W,H,t:new Uint8Array(W*H),walk:new Uint8Array(W*H),objs:[],npcs:[],foes:[],items:[],proj:[],fx:[],zones:[],deco:[],blds:[]}}
// world walk codes: 1 land, 2 sea (flyable from แก่นทอง). WALKM forces land-only (1) or sea-only (2) for monsters
let WALKM=0,seaBump=-1;const SEA_R=3;
function walkable(sc,x,y){x|=0;y|=0;if(x<0||y<0||x>=sc.W||y>=sc.H)return false;if(!sc.lz)return sc.walk[y*sc.W+x]===1;
 const t=sc.t;if(!t.__m[(y>>5)*CW+(x>>5)])matChunk(t,x>>5,y>>5);const v=sc.walk[y*sc.W+x];if(WALKM)return v===WALKM;if(v===2){if(S.p.r>=SEA_R)return true;seaBump=S.t;return false}if(v===3)return!!PL.ride;return v===1}
function ensureArea(sc,x0,y0,x1,y1){if(!sc.lz)return;const a=Math.max(0,x0>>5),b=Math.min(CW-1,x1>>5),c=Math.max(0,y0>>5),d=Math.min(CH-1,y1>>5);for(let y=c;y<=d;y++)for(let x=a;x<=b;x++)if(!sc.t.__m[y*CW+x])matChunk(sc.t,x,y)}
function tileSpd(sc,x,y){if(sc.kind!=='world')return 1;return OSPD[sc.t[(y|0)*sc.W+(x|0)]]||1}
function worldScene(w){const t=getTerr(w),sc=mkScene('world',1,1);sc.W=WW;sc.H=WH;sc.w=w;sc.t=t;sc.walk=t.__wk;sc.lz=1;
 const D=S.W[w];
 for(const c of D.cities)sc.objs.push({k:'city',ref:c,x:c.x,y:c.y,r:2.6});
 for(const c of D.sects)sc.objs.push({k:'sect',ref:c,x:c.x,y:c.y,r:2.2});
 for(const d of D.duns)sc.objs.push({k:'dun',ref:d,x:d.x,y:d.y,r:1.4});
 sc.objs.push({k:'plat',ref:D.plat,x:D.plat.x,y:D.plat.y,r:1.6});
 sc.name=WD[w].n;bakeWorld(sc);return sc}
function refreshWorldObjs(){if(!SC||SC.kind!=='world')return;const D=S.W[SC.w];SC.objs=SC.objs.filter(o=>o.k!=='dun'&&o.k!=='sect');
 for(const c of D.sects)SC.objs.push({k:'sect',ref:c,x:c.x,y:c.y,r:2.2});for(const d of D.duns)SC.objs.push({k:'dun',ref:d,x:d.x,y:d.y,r:1.4})}
// settlement interior: wall ring, gate south, plaza with teleport array and quest board, buildings with doors
const SLOTS=[[19,3,'big'],[4,5],[4,13],[4,21],[38,5],[38,13],[38,21],[11,28],[31,28]];
function settleScene(st){const W=48,H=38,sc=mkScene(st.kind,W,H),city=st.kind==='city';sc.ref=st;sc.w=st.w;const old=seed;seed=st.cs;
 const t=sc.t;t.fill(city?0:1);
 for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(x<2||y<2||x>=W-2||y>=H-2)t[y*W+x]=3;
 const gx=W/2;for(let x=gx-2;x<gx+2;x++)for(let y=H-2;y<H;y++)t[y*W+x]=8;
 for(let y=6;y<H-2;y++)for(let x=gx-2;x<gx+2;x++)t[y*W+x]=2;
 for(let x=2;x<W-2;x++)for(let y=17;y<20;y++)t[y*W+x]=2;
 for(let y=-5;y<=5;y++)for(let x=-6;x<=6;x++)if(x*x/36+y*y/25<=1)t[(18+y)*W+gx+x]=city?2:0;
 const list=city?CITY_B:SECT_B;
 list.forEach((k,i)=>{const sl=SLOTS[i];if(!sl)return;const B=BLD[k],w=sl[2]?B.w:7,h=sl[2]?6:5,bx=sl[2]?gx-(w>>1):sl[0],by=sl[1];const lv=st.b[k]||0;
  for(let y=by;y<by+h;y++)for(let x=bx;x<bx+w;x++)t[y*W+x]=lv?4:12;
  const dx=bx+(w>>1),dy=by+h;for(let y=dy;y<dy+1;y++)for(let x=dx-1;x<=dx;x++)if(t[y*W+x]!==2)t[y*W+x]=2;
  sc.blds.push({k,x:bx,y:by,w,h,lv});sc.objs.push({k:'door',b:k,x:dx,y:dy+.6,r:1.3})});
 // pond & trees
 if(!city){for(let y=-2;y<=2;y++)for(let x=-3;x<=3;x++)if(x*x/9+y*y/4<=1)t[(31+y)*W+gx+10+x]=5}
 for(let k=0;k<70;k++){const x=3+Math.floor(rand()*(W-6)),y=3+Math.floor(rand()*(H-6));const v=t[y*W+x];if(t[y*W+x+1]===2||t[y*W+x-1]===2||t[(y+1)*W+x]===4||t[(y+1)*W+x]===2||t[(y-1)*W+x]===4)continue;const r2=rand();if(v===1&&r2<.6)t[y*W+x]=6;else if(v===0&&r2<.25)t[y*W+x]=6;else if(v===0&&r2<.5)sc.deco.push(['lamp',x,y])}
 for(let i=0;i<W*H;i++)sc.walk[i]=IWALK[t[i]];
 sc.objs.push({k:'array',x:gx,y:18,r:1.6});sc.objs.push({k:'board',x:gx-5,y:15.6,r:1.3});
 sc.objs.push({k:'exit',x:gx,y:H-1.2,r:2});
 // townsfolk
 const n=city?14:10;for(let i=0;i<n;i++){const p=freeTile(sc);if(!p)continue;const robe=spick(city?['#8a5a3a','#5a6a8a','#7a3a4a','#4a7a5a','#9a8a5a','#6a4a7a']:[rCol(1),'#e8e0d0','#5a8a9a']);
  sc.npcs.push({x:p.x,y:p.y,tx:p.x,ty:p.y,robe,trim:'#e6d2a0',hair:spick(['#1a1414','#3a2a1a','#ddd']),name:pname(),t:rand()*3,walk:1,sty:spick(['m','m','f','f','old'])})}
 sc.npcs.push({x:gx-3,y:H-3,robe:'#5a5a6a',trim:'#c0392b',hair:'#1a1414',name:'ทหารเฝ้าประตู',guard:1,t:0});sc.npcs.push({x:gx+2.6,y:H-3,robe:'#5a5a6a',trim:'#c0392b',hair:'#1a1414',name:'ทหารเฝ้าประตู',guard:1,t:0});
 seed=old;sc.name=st.name;bakeInterior(sc);return sc}
function freeTile(sc){for(let k=0;k<400;k++){const x=2+Math.floor(rand()*(sc.W-4)),y=2+Math.floor(rand()*(sc.H-4));if(walkable(sc,x,y)&&sc.t[y*sc.W+x]!==8)return{x:x+.5,y:y+.5}}return null}
function dunScene(d){const W=58,H=42,sc=mkScene('dun',W,H);sc.ref=d;sc.w=d.w;const old=seed;seed=d.cs;let t=sc.t;
 for(let i=0;i<W*H;i++)t[i]=rand()<.45?10:9;
 for(let it=0;it<5;it++){const n=new Uint8Array(W*H);for(let y=0;y<H;y++)for(let x=0;x<W;x++){let c=0;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const X=x+dx,Y=y+dy;if(X<0||Y<0||X>=W||Y>=H||t[Y*W+X]===10)c++}n[y*W+x]=c>=5?10:9}t.set(n)}
 for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(x<1||y<1||x>=W-1||y>=H-1)t[y*W+x]=10;
 // keep the largest open region
 const reg=new Int32Array(W*H).fill(-1);let best=-1,bs=0;
 for(let i=0;i<W*H;i++)if(t[i]===9&&reg[i]<0){const q=[i];reg[i]=i;let n=0;while(q.length){const c=q.pop();n++;const x=c%W,y=(c/W)|0;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const j=(y+dy)*W+x+dx;if(t[j]===9&&reg[j]<0){reg[j]=i;q.push(j)}}}if(n>bs){bs=n;best=i}}
 for(let i=0;i<W*H;i++)if(t[i]===9&&reg[i]!==best)t[i]=10;
 for(let i=0;i<W*H;i++)sc.walk[i]=t[i]===9?1:0;
 let st=-1;for(let x=1;x<W&&st<0;x++)for(let y=1;y<H;y++)if(t[y*W+x]===9&&t[y*W+x+1]===9&&t[(y+1)*W+x]===9){st=y*W+x;break}
 const dist=new Int32Array(W*H).fill(-1);dist[st]=0;const q=[st];let far=st;for(let h=0;h<q.length;h++){const c=q[h],x=c%W,y=(c/W)|0;if(dist[c]>dist[far])far=c;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const j=(y+dy)*W+x+dx;if(t[j]===9&&dist[j]<0){dist[j]=dist[c]+1;q.push(j)}}}
 sc.start={x:st%W+.5,y:((st/W)|0)+.5};sc.bossAt={x:far%W+.5,y:((far/W)|0)+.5};
 sc.objs.push({k:'exit',x:sc.start.x,y:sc.start.y-.2,r:1,portal:1});
 const fl=[];for(let i=0;i<W*H;i++)if(dist[i]>10&&dist[i]<dist[far]-6)fl.push(i);
 const nF=12+Math.floor(rand()*5);for(let k=0;k<nF&&fl.length;k++){const i=fl.splice(Math.floor(rand()*fl.length),1)[0];sc.spawnAt=sc.spawnAt||[];sc.spawnAt.push({x:i%W+.5,y:((i/W)|0)+.5})}
 for(let k=0;k<40;k++){const i=Math.floor(rand()*W*H);if(t[i]===9&&dist[i]>3)sc.deco.push([d.kind==='rift'?'crystalP':'crystal',i%W,(i/W)|0])}
 seed=old;sc.name=d.name;bakeInterior(sc);return sc}
function arenaScene(st){const W=26,H=18,sc=mkScene('arena',W,H);sc.ref=st;sc.w=st.w;const t=sc.t;
 for(let y=0;y<H;y++)for(let x=0;x<W;x++)t[y*W+x]=x<2||y<2||x>=W-2||y>=H-2?3:11;
 for(const[x,y]of[[6,5],[19,5],[6,12],[19,12]])t[y*W+x]=6;
 for(let i=0;i<W*H;i++)sc.walk[i]=IWALK[t[i]];sc.name='ลานประลอง · '+st.name;bakeInterior(sc);return sc}

// ═════════════ baking
// big overworld: baked lazily in 32×32-tile chunks (the whole map would be a 3840×2560 canvas), plus a 1-px-per-tile overview for the maps
const CK=32;
function bakeWorld(sc){sc.cv=null;sc.ck=new Map();const W=OVW,H=OVH,g=sc.t.__ov,c=document.createElement('canvas');c.width=W;c.height=H;const x2=c.getContext('2d'),img=x2.createImageData(W,H),d=img.data,pal=OPAL[sc.w];
 for(let i=0;i<W*H;i++){const v=g[i],col=pal[v],sh=(hash2(i%W,(i/W)|0)-.5)*10+(v===4?-14:v===6?-8:0)+(v===0?-8:0);d[i*4]=clamp(col[0]+sh,0,255);d[i*4+1]=clamp(col[1]+sh,0,255);d[i*4+2]=clamp(col[2]+sh,0,255);d[i*4+3]=255}
 x2.putImageData(img,0,0);sc.ov=c}
function worldChunk(sc,cx,cy){const key=cy*1000+cx;let c=sc.ck.get(key);if(c){sc.ck.delete(key);sc.ck.set(key,c);return c}
 ensureArea(sc,cx*32-32,cy*32-32,cx*32+63,cy*32+63);
 const W=sc.W,H=sc.H,S8=TS,X0=cx*CK,Y0=cy*CK,PW=CK*S8;c=document.createElement('canvas');c.width=PW;c.height=PW;const x2=c.getContext('2d'),img=x2.createImageData(PW,PW),d=img.data,t=sc.t,pal=OPAL[sc.w];
 const rank=[0,1,2,3,3.3,4,5,6,3,3];const tl=(x,y)=>t[clamp(Math.floor(y),0,H-1)*W+clamp(Math.floor(x),0,W-1)];
 for(let ly=0;ly<PW;ly++)for(let lx=0;lx<PW;lx++){const px=X0*S8+lx,py=Y0*S8+ly,fx=(px+.5)/S8+(hash2(px,py*3+1)-.5)*.5,fy=(py+.5)/S8+(hash2(px*5+7,py)-.5)*.5,v=tl(fx,fy),col=pal[v];
  let sh=clamp((rank[v]-rank[tl(fx-.45,fy-.45)])*9,-16,16)+(hash2(px,py)-.5)*8+(hash2(px>>2,py>>2)-.5)*6;if(v<=1)sh+=Math.sin(px*.5+py*.2)*3;if(v===8)sh+=Math.sin(px*.3+py*.4)*8;
  const k=(ly*PW+lx)*4;d[k]=clamp(col[0]+sh,0,255);d[k+1]=clamp(col[1]+sh,0,255);d[k+2]=clamp(col[2]+sh,0,255);d[k+3]=255}
 x2.putImageData(img,0,0);const items=[];const ww=sc.w;
 for(let y=Math.max(0,Y0-1);y<Math.min(H,Y0+CK+4);y++)for(let x=Math.max(0,X0-2);x<Math.min(W,X0+CK+2);x++){const v=t[y*W+x],h=hash2(x*7+1,y*13+5),h2=hash2(x*3,y*11),bx=x*S8+S8/2+(h2-.5)*3-X0*S8,by=y*S8+S8-1-Y0*S8;
  if(v===4&&h<.55)items.push([(ww==='m'||WD[ww]&&WD[ww].base==='m')?(h2<.08?'bloss':h2<.55?'tree':'pine'):'bloss',bx,by]);else if(v===5&&h<.18)items.push(['pine',bx,by]);else if(v===6&&h<.45)items.push(['mount',bx,by]);else if(v===7&&h<.5)items.push(['snow',bx,by]);
  else if(v===3&&h<.025)items.push(['flower',bx,by]);else if(v===8&&h<.04)items.push(['crystal',bx,by]);else if(v===1&&ww!=='m'&&h<.03)items.push(['cloud',bx,by])}
 items.sort((a,b)=>a[2]-b[2]);for(const[k,x,y]of items){const s=deco(k);x2.drawImage(s,Math.round(x-s.width/2),Math.round(y-s.height+1))}
 sc.ck.set(key,c);if(sc.ck.size>90)sc.ck.delete(sc.ck.keys().next().value);return c}
function bakeInterior(sc){const W=sc.W,H=sc.H,S8=TS,c=document.createElement('canvas');c.width=W*S8;c.height=H*S8;const x2=c.getContext('2d'),img=x2.createImageData(W*S8,H*S8),d=img.data,t=sc.t;
 const W0=sc.w||'m',rift=sc.ref&&sc.ref.kind==='rift',sk=sc.ref&&sc.ref.site?sc.ref.kind:'';
 const P0={0:[150,146,140],1:W0==='m'?[104,170,80]:W0==='i'?[150,214,180]:[226,206,140],2:[188,176,150],3:[96,94,104],4:[60,50,40],5:[70,150,210],6:W0==='m'?[96,160,72]:[150,214,180],7:[10,12,14],8:[120,90,60],9:sk==='origin'?[62,52,30]:rift?[52,40,78]:sk==='herb'?[78,118,62]:sk==='vein'?[56,76,96]:sk==='mine'?[86,74,60]:[70,58,48],10:sk==='origin'?[20,12,30]:rift?[24,16,40]:sk==='herb'?[28,58,30]:sk==='vein'?[20,34,52]:[34,28,24],11:[176,150,110],12:[130,104,74]},P=Object.assign({},P0,sc.pal||{});
 for(let py=0;py<H*S8;py++)for(let px=0;px<W*S8;px++){const x=(px/S8)|0,y=(py/S8)|0,v=t[y*W+x],col=P[v],lx=px%S8,ly=py%S8;let sh=(hash2(px,py)-.5)*10;
  if(v===0||v===2){if(lx===0||ly===0)sh-=18;sh+=(hash2(x,y)-.5)*12}
  if(v===3){const top=y<H-1&&t[(y+1)*W+x]!==3;if(ly<2)sh+=26;if(lx===0)sh-=14;if(top&&ly>5)sh-=30}
  if(v===10){const below=y<H-1&&t[(y+1)*W+x]===9;if(below&&ly>4)sh+=22-ly*2;sh+=(hash2(px>>1,py>>1)-.5)*14}
  if(v===9)sh+=(hash2(px>>2,py>>2)-.5)*14;
  if(v===11){if((x+y)%2)sh-=8;if(lx===0||ly===0)sh-=10}
  if(v===12){if((lx+ly)%4===0)sh-=14}
  if(v===5)sh+=Math.sin(px*.5+py*.3)*8;
  const k=(py*W*S8+px)*4;d[k]=clamp(col[0]+sh,0,255);d[k+1]=clamp(col[1]+sh,0,255);d[k+2]=clamp(col[2]+sh,0,255);d[k+3]=255}
 x2.putImageData(img,0,0);
 // crenellations on the city wall top edge
 x2.fillStyle='#5a5866';for(let x=0;x<W*S8;x+=6){x2.fillRect(x,0,3,3);x2.fillRect(x,(H-2)*S8,3,3)}
 // buildings
 for(const b of sc.blds){const bx=b.x*S8,by=b.y*S8,bw=b.w*S8,bh=b.h*S8,B=BLD[b.k];
  if(!b.lv){x2.fillStyle='rgba(60,40,20,.25)';x2.fillRect(bx+2,by+2,bw-4,bh-4);x2.fillStyle='#6b4a2e';x2.fillRect(bx+bw/2-1,by+bh-14,2,12);x2.fillStyle='#e8d8b0';x2.fillRect(bx+bw/2-7,by+bh-18,14,8);continue}
  x2.fillStyle='rgba(0,0,0,.28)';x2.fillRect(bx+3,by+bh-2,bw,4);
  const wallH=Math.round(bh*.42),roofH=bh-wallH;
  x2.fillStyle='#efe4cc';x2.fillRect(bx+2,by+roofH,bw-4,wallH);
  x2.fillStyle='#9a2a22';for(let px=bx+2;px<bx+bw-2;px+=8)x2.fillRect(px,by+roofH,2,wallH);
  x2.fillStyle='#7fb8c8';for(let px=bx+6;px<bx+bw-6;px+=8){x2.fillRect(px,by+roofH+3,3,4)}
  const dx=bx+bw/2-5;x2.fillStyle='#3a2416';x2.fillRect(dx,by+bh-9,10,9);x2.fillStyle='#e6bd63';x2.fillRect(dx+4,by+bh-6,1,2);x2.fillRect(dx+5,by+bh-6,1,2);
  const rc=B.roof;for(let j=0;j<roofH;j++){const inset=Math.max(0,4-j)*1,lw=bw+4-inset*2;x2.fillStyle=j%3===2?shade(rc,.75):j<2?shade(rc,1.25):rc;x2.fillRect(bx-2+inset,by+j,lw,1)}
  x2.fillStyle=shade(rc,1.5);x2.fillRect(bx-3,by+roofH-2,3,2);x2.fillRect(bx+bw,by+roofH-2,3,2);
  x2.fillStyle='#2a1a10';x2.fillRect(bx+bw/2-8,by+roofH-1,16,7);x2.fillStyle='#e6bd63';x2.fillRect(bx+bw/2-7,by+roofH,14,5)}
 const items=[];for(let y=0;y<H;y++)for(let x=0;x<W;x++){const v=t[y*W+x];if(v===6)items.push([sc.treeK?sc.treeK[(hash2(x,y)*sc.treeK.length)|0]:sc.kind==='arena'?'stone':hash2(x,y)<.3?'bloss':hash2(x,y)<.6?'tree':'pine',x*S8+4,y*S8+7]);else if(v===1&&hash2(x*3,y*7)<.06)items.push(['flower',x*S8+4,y*S8+7])}
 for(const[k,x,y]of sc.deco)items.push([k,x*S8+4,y*S8+7]);
 items.sort((a,b)=>a[2]-b[2]);for(const[k,x,y]of items){const s=deco(k);x2.drawImage(s,Math.round(x-s.width/2),Math.round(y-s.height+1))}
 sc.cv=c}
function shade(c,f){const n=parseInt(c.slice(1),16),r=n>>16,g=n>>8&255,b=n&255;return`rgb(${clamp(r*f|0,0,255)},${clamp(g*f|0,0,255)},${clamp(b*f|0,0,255)})`}
