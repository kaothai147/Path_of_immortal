
// ═════════════ v126: boss stars — from the outer star realm up through every galaxy, a star ruled by one great boss sealed at its heart.
// Same shape as แดนวิญญาณเทพ: four corner seals each held by a lesser guardian, the barrier breaks when all four fall, then the boss.
// Each boss star draws one of seven bosses at random.
const BXR_OUT=[17,18,19,20,21],BXR_GAL=[[22,23],[24],[25,25],[26,26]];
const BXT=[
 {k:'wraith',n:'ภูตทมิฬผู้ไร้นาม',c:'#e8f0ff',c2:'#1a1a22',pal:{0:[96,96,104],1:[62,62,70],2:[118,118,128],5:[16,16,22],6:[22,22,28],11:[140,140,150]},tint:'rgba(20,20,40,.22)',mote:'#ffffff',
  foes:['เงาวิญญาณหลงทาง','ผีผ้าคลุมดำ','อีกาทมิฬ'],minis:['ผู้เฝ้าเงาบูรพา','ผู้เฝ้าเงาอุดร','ผู้เฝ้าเงาปัจฉิม','ผู้เฝ้าเงาทักษิณ'],
  atk:['fan','beam','nova'],say:['ภูตทมิฬกางแขนปลดเงาออกแปดทิศ!','รัศมีแตกร้าวเหนือศีรษะเล็งมาที่ท่าน!','ผ้าคลุมดำแผ่ขยายรอบตัว รีบหนี!']},
 {k:'inkdrag',n:'มังกรหมึกโลหิต',c:'#ff3a5a',c2:'#2a2228',pal:{0:[170,166,160],1:[196,192,186],2:[150,146,140],5:[150,30,44],6:[38,34,38],11:[214,210,204]},tint:'rgba(60,50,55,.16)',mote:'#ff5a7a',
  foes:['อสรพิษหมึก','วิหคหมึกดำ','วานรหมึก'],minis:['เกล็ดหมึกบูรพา','เกล็ดหมึกอุดร','เกล็ดหมึกปัจฉิม','เกล็ดหมึกทักษิณ'],
  atk:['rain','burst','cross'],say:['หยาดหมึกโลหิตโปรยลงมา!','แก่นโลหิตระเบิดใต้เท้าท่าน!','กรงเล็บหมึกกรีดเป็นกากบาท!']},
 {k:'reddrag',n:'พญามังกรโลหิตทมิฬ',c:'#ff2a2a',c2:'#120608',pal:{0:[96,40,44],1:[70,30,34],2:[112,60,60],5:[230,70,30],6:[30,12,14],11:[140,80,80]},tint:'rgba(120,10,20,.18)',mote:'#ff4a3a',
  foes:['สุนัขเพลิงโลหิต','วิหคเพลิงดำ','อสรพิษลาวา'],minis:['เขี้ยวโลหิตบูรพา','เขี้ยวโลหิตอุดร','เขี้ยวโลหิตปัจฉิม','เขี้ยวโลหิตทักษิณ'],
  atk:['beam','rain','nova'],say:['พญามังกรอ้าปาก ลมหายใจโลหิตพุ่งมา!','สะเก็ดไฟโลหิตตกจากฟ้า!','เพลิงทมิฬแผ่รอบร่างมังกร!']},
 {k:'bluedrag',n:'มังกรครามอัสนี',c:'#6ae8ff',c2:'#0a2a44',pal:{0:[100,150,180],1:[120,170,200],2:[180,220,240],5:[40,120,200],6:[26,56,84],11:[200,235,250]},tint:'rgba(20,80,140,.16)',mote:'#9af0ff',
  foes:['หมาป่าน้ำแข็ง','วิหคอัสนี','งูคราม'],minis:['เกล็ดครามบูรพา','เกล็ดครามอุดร','เกล็ดครามปัจฉิม','เกล็ดครามทักษิณ'],
  atk:['cross','burst','beam'],say:['อัสนีครามแล่นเป็นกากบาท!','ผลึกน้ำแข็งแตกใต้เท้าท่าน!','มังกรครามคำรามเป็นลำอัสนี!']},
 {k:'devour',n:'อสูรกลืนดารา',c:'#b8c8ff',c2:'#141830',pal:{0:[60,64,96],1:[40,44,70],2:[84,88,124],5:[6,6,18],6:[14,14,30],11:[104,108,146]},tint:'rgba(10,10,50,.24)',mote:'#c8d4ff',
  foes:['หนวดดาราจักร','ปลาวาฬเงา','อสรพิษดาว'],minis:['หนวดบูรพา','หนวดอุดร','หนวดปัจฉิม','หนวดทักษิณ'],
  atk:['nova','rain','fan'],say:['อสูรสูดลมหายใจ ทุกสิ่งถูกดูดเข้าหา!','ดาวตกโปรยลงทั่วพื้น!','หนวดนับร้อยฟาดออกทุกทิศ!']},
 {k:'bhgirl',n:'ธิดาเนตรหลุมดำ',c:'#ffffff',c2:'#101014',pal:{0:[170,170,180],1:[150,150,160],2:[205,205,214],5:[10,10,14],6:[44,44,52],11:[226,226,232]},tint:'rgba(200,200,220,.10)',mote:'#ffffff',
  foes:['เงาสีขาว','ผีเส้นผม','เงาหลุมดำ'],minis:['ผู้รับใช้บูรพา','ผู้รับใช้อุดร','ผู้รับใช้ปัจฉิม','ผู้รับใช้ทักษิณ'],
  atk:['burst','beam','nova'],say:['หลุมดำเล็กๆ ปรากฏใต้เท้าท่าน!','เนตรของนางเล็งตรงมา!','ขอบฟ้าเหตุการณ์ขยายรอบตัวนาง!']},
 {k:'blade',n:'จ้าวใบมีดอัสนี',c:'#8ad8ff',c2:'#1a1e26',pal:{0:[100,106,114],1:[86,92,100],2:[130,140,150],5:[40,80,140],6:[34,38,46],11:[160,170,180]},tint:'rgba(30,50,80,.16)',mote:'#aee8ff',
  foes:['เศษใบมีด','อีกาใบมีด','อสรพิษเหล็ก'],minis:['ใบมีดบูรพา','ใบมีดอุดร','ใบมีดปัจฉิม','ใบมีดทักษิณ'],
  atk:['fan','cross','rain'],say:['ใบมีดนับร้อยแผ่ออกแปดทิศ!','อัสนีผ่าเป็นกากบาท!','ใบมีดโปรยลงจากฟ้า!']}];
const BXSP=['wolf','bird','snake','ape'];
const bxS=()=>S.bsx||(S.bsx={});
const bxSt=b=>{const m=bxS();return m[b.id]||(m[b.id]={sl:[0,0,0,0],until:0,kills:0})};
const bxSealed=()=>{const b=SC&&SC.bx;if(!b)return false;const s=bxSt(b);return S.day>=s.until&&s.sl.some(v=>!v)};
const bxDead=b=>S.day<bxSt(b).until;
let BXU=0;const bxId=()=>'bx'+(++BXU)+'_'+((Math.random()*1e6)|0);
function mkBx(r,x,y,gal){return{id:bxId(),r,x:Math.round(x),y:Math.round(y),gal:gal||null,bt:Math.floor(Math.random()*BXT.length),cs:(Math.random()*1e9)|0,name:'ดาวบอส'+nm2()}}
// outer realm: five boss stars, nearer the gate = lower realm
function bxOuter(){const O=genOuter();if(O.bx)return O.bx;const ps=[];for(let k=0;ps.length<5&&k<3000;k++){const x=30+Math.random()*(OW-44),y=14+Math.random()*(OH-28);if(O.stars.every(s=>hyp(s.x-x,s.y-y)>9)&&O.rf.every(r=>hyp(r.x-x,r.y-y)>8)&&ps.every(p=>hyp(p.x-x,p.y-y)>28)&&hyp(x-OGX,y-OGY)>40)ps.push({x,y})}
 ps.sort((a,b)=>hyp(a.x-OGX,a.y-OGY)-hyp(b.x-OGX,b.y-OGY));O.bx=ps.map((p,i)=>mkBx(BXR_OUT[Math.min(i,4)],p.x,p.y));return O.bx}
function bxGal(g){if(g.bx)return g.bx;const rs=BXR_GAL[g.t]||[22],ps=[];for(let k=0;ps.length<rs.length&&k<3000;k++){const x=40+Math.random()*(GSW-60),y=16+Math.random()*(GSH-32);if(g.stars.every(s=>hyp(s.x-x,s.y-y)>10)&&ps.every(p=>hyp(p.x-x,p.y-y)>30)&&hyp(x-16,y-GSH/2)>30)ps.push({x,y})}
 g.bx=ps.map((p,i)=>mkBx(rs[i],p.x,p.y,g.id));return g.bx}
const bxFm=r=>r<=21?1+(r-16)*.18:[1.6,1.6,1.8,2,2.4,3][r-21]||3;

// ── the boss star in space: a dark world wrapped in the boss's colour, a slow ring of runes, a sigil
function drawBxStar(o,t){const b=o.ref,T=BXT[b.bt],z=TZ(),X=sx(o.x),Y=sy(o.y),R0=z*3.2,dead=bxDead(b);ctx.save();
 ctx.globalCompositeOperation='lighter';glowDot(X,Y,R0*2.6,T.c,dead?.12:.35+.08*Math.sin(t*2));ctx.globalCompositeOperation='source-over';
 const g=ctx.createRadialGradient(X-R0*.35,Y-R0*.35,R0*.1,X,Y,R0);g.addColorStop(0,'#3a3a46');g.addColorStop(.6,T.c2);g.addColorStop(1,'#000');ctx.fillStyle=g;ctx.beginPath();ctx.arc(X,Y,R0,0,6.283);ctx.fill();
 ctx.save();ctx.beginPath();ctx.arc(X,Y,R0,0,6.283);ctx.clip();ctx.strokeStyle=T.c;ctx.globalAlpha=dead?.2:.75;ctx.lineWidth=Math.max(1,z*.12);const old=seed;seed=b.cs|0;
 for(let k=0;k<9;k++){let x=X+(rand()-.5)*R0*1.6,y=Y+(rand()-.5)*R0*1.6;ctx.beginPath();ctx.moveTo(x,y);for(let j=0;j<5;j++){x+=(rand()-.5)*R0*.6;y+=(rand()-.5)*R0*.6;ctx.lineTo(x,y)}ctx.stroke()}seed=old;ctx.restore();
 ctx.strokeStyle=T.c;ctx.globalAlpha=.5;ctx.lineWidth=Math.max(1,z*.08);ctx.beginPath();ctx.arc(X,Y,R0,0,6.283);ctx.stroke();
 ctx.save();ctx.translate(X,Y);ctx.scale(1,.32);ctx.rotate(t*.3);ctx.globalAlpha=dead?.25:.8;ctx.fillStyle=T.c;ctx.font=`700 ${z*.9|0}px "Noto Serif TC",serif`;ctx.textAlign='center';ctx.textBaseline='middle';for(let k=0;k<16;k++){ctx.save();ctx.rotate(k/16*6.283);ctx.translate(0,-R0*1.6);ctx.fillText('封王魔鎮'[k%4],0,0);ctx.restore()}ctx.restore();
 ctx.globalAlpha=dead?.3:.95;ctx.fillStyle=T.c;ctx.font=`700 ${z*1.8|0}px "Noto Serif TC",serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('王',X,Y);ctx.restore();
 label(`${b.name} · ${T.n}`,o.x,o.y-4.6,dead?'#8a8a96':T.c,12,1);label(rName(b.r,9)+(dead?` · ฟื้นใน ${bxSt(b).until-S.day} วัน`:''),o.x,o.y-3.7,rCol(b.r),10,1)}
function openBx(b){const T=BXT[b.bt],s=bxSt(b),dead=bxDead(b),n=s.sl.filter(v=>!v).length;
 modal(headH('王',b.name,`ดาวบอส · ${T.n}`,'#5a2a3a')+`<p>ดวงดาวทั้งดวงถูก<b style="color:${T.c}">${T.n}</b> <b style="color:${rCol(b.r)}">${rName(b.r,9)}</b> ยึดครอง ร่างของมันถูกผนึกไว้กลางดาว ผนึกทั้งสี่ที่มุมดาวมีผู้เฝ้าระดับ${rName(b.r,7)}ขึ้นไป · ${dangerH(b.r,9)}</p>
 <p class="note">${dead?`${T.n}ถูกปราบแล้ว จะฟื้นคืนใน ${s.until-S.day} วัน`:`ผนึกเหลือ ${n} แห่ง · ปราบแล้ว ${s.kills||0} ครั้ง`}</p>${dead?'':'<button class="go" data-a="bx:go">ลงสู่ดาวบอส</button>'}`);SC.bxPick=b}
{const _ax=actX;actX=function(k,v,x){if(k==='bx'){const b=SC&&SC.bxPick;if(b)goBx(b);return true}return _ax(k,v,x)}}
{const _ss=spaceScene;spaceScene=function(){const sc=_ss.apply(this,arguments);try{for(const b of bxOuter())sc.objs.push({k:'bxstar',ref:b,x:b.x,y:b.y,r:4.4,mc:BXT[b.bt].c,lab:`${b.name} · ${BXT[b.bt].n}`,use:o=>openBx(o.ref),draw:drawBxStar})}catch(e){console.error(e)}return sc}}
{const _gs=galSpaceScene;galSpaceScene=function(g){const sc=_gs.apply(this,arguments);try{for(const b of bxGal(g))sc.objs.push({k:'bxstar',ref:b,x:b.x,y:b.y,r:4.4,mc:BXT[b.bt].c,lab:`${b.name} · ${BXT[b.bt].n}`,use:o=>openBx(o.ref),draw:drawBxStar})}catch(e){console.error(e)}return sc}}

// ── the boss star's surface: same layout as แดนวิญญาณเทพ, themed per boss
const BXC={x:75.5,y:70.5};
function bxDeco(i){const T=BXT[i],k='bxa'+i;if(DECO[k])return;const h=x=>{const n=parseInt(x.slice(1),16);return n};const sh=(c,f)=>'#'+[c>>16,c>>8&255,c&255].map(v=>clamp(Math.round(v*f),0,255).toString(16).padStart(2,'0')).join('');const p6=T.pal[6],base=(p6[0]<<16)|(p6[1]<<8)|p6[2],cc=h(T.c);
 DECO[k]=[["...L....","..LlL...","..LlL...",".LLlLL..",".LlLLL..","LLlLLLD.","LLLLLDD.",".DDDDD..","..ddd..."],{L:sh(base,2.2),l:sh(cc,.9),D:sh(base,1.3),d:sh(base,.8)},'#00000055'];
 DECO['bxb'+i]=[["........","...ll...","..lLLl..",".lLLLLl.","lLLLLLLl",".DLLLLD.","..DDDD..","........","........"],{L:sh(base,1.8),l:sh(cc,.75),D:sh(base,1.1)},'#00000044']}
function bxScene(b){const T=BXT[b.bt],W=150,H=150,sc=mkScene('dun',W,H);bxDeco(b.bt);sc.ref={w:'g',x:b.x,y:b.y,L:Lof(b.r,9),kind:'rift',name:b.name,cs:b.cs,id:b.id};sc.w='g';sc.bx=b;sc.bxT=T;sc.treeK=['bxa'+b.bt,'bxa'+b.bt,'bxb'+b.bt];
 const old=seed;seed=b.cs;const t=sc.t,I=(x,y)=>y*W+x,inb=(x,y)=>x>1&&y>1&&x<W-2&&y<H-2,C=BXC;sc.pal=T.pal;t.fill(6);
 const blob=(cx,cy,r,v,noise)=>{for(let y=Math.floor(cy-r-2);y<=cy+r+2;y++)for(let x=Math.floor(cx-r-2);x<=cx+r+2;x++){if(!inb(x,y))continue;const dd=hyp(x-cx,y-cy)+(rand()-.5)*(noise||0);if(dd<r&&(v!==1||t[I(x,y)]===6||t[I(x,y)]===5))t[I(x,y)]=v}};
 const stone=(x,y)=>{for(let dx=-1;dx<=1;dx++){const X=Math.round(x+dx),Y=Math.round(y);if(inb(X,Y)&&t[I(X,Y)]!==11)t[I(X,Y)]=2}};
 const path=(x0,y0,x1,y1,w,st)=>{const L=hyp(x1-x0,y1-y0),n=Math.ceil(L*2),ph=rand()*6;for(let k=0;k<=n;k++){const q=k/n,wob=Math.sin(q*Math.PI)*Math.sin(q*9+ph)*4,nx=-(y1-y0)/L,ny=(x1-x0)/L,x=x0+(x1-x0)*q+nx*wob,y=y0+(y1-y0)*q+ny*wob;blob(x,y,w,1,1.8);if(st)stone(x,y)}};
 const rx=y=>75+Math.sin(y/9+b.cs%7)*6+Math.sin(y/23)*3;
 for(let y=GSSTART.y+2;y>=C.y+GSBR_R;y-=.5)blob(rx(y),y,5,1,2.2);for(let a=0;a<6.283;a+=.03)blob(C.x+Math.cos(a)*27,C.y+Math.sin(a)*27,3.6,1,1.6);
 sc.sides=[];for(const[i,s]of GSEAL.entries()){const a=Math.atan2(s.y-C.y,s.x-C.x),x0=C.x+Math.cos(a)*27,y0=C.y+Math.sin(a)*27;path(x0,y0,s.x,s.y,3.2,1);blob(s.x,s.y,11,1,2.5);
  for(const q of[.35,.68]){const mx=x0+(s.x-x0)*q,my=y0+(s.y-y0)*q,sd=(i+q*3)%2<1?1:-1,nx=-(s.y-y0),ny=s.x-x0,L=hyp(nx,ny),px=mx+nx/L*sd*(10+rand()*5),py=my+ny/L*sd*(10+rand()*5);if(!inb(px|0,py|0))continue;path(mx,my,px,py,2.2,0);const r=5+rand()*3;blob(px,py,r,1,2.5);if(rand()<.7)blob(px+(rand()-.5)*r*.6,py+(rand()-.5)*r*.6,1.6+rand()*1.6,5,.8);sc.sides.push({x:px,y:py,r})}}
 for(let y=GSSTART.y+2;y>=C.y+GSBR_R-2;y-=.5)stone(rx(y),y);for(let a=0;a<6.283;a+=.02)stone(C.x+Math.cos(a)*27,C.y+Math.sin(a)*27);
 blob(C.x,C.y,GSBR_R+3,1,1.2);for(let y=C.y-13;y<=C.y+13;y++)for(let x=C.x-13;x<=C.x+13;x++){const X=Math.floor(x),Y=Math.floor(y),dd=hyp(X+.5-C.x,Y+.5-C.y);if(inb(X,Y)&&dd<12.5)t[I(X,Y)]=dd>11.6?0:11}
 for(const s of GSEAL)for(let y=-5;y<=5;y++)for(let x=-5;x<=5;x++){const X=Math.floor(s.x+x),Y=Math.floor(s.y+y),dd=hyp(x,y);if(inb(X,Y)&&dd<4.6)t[I(X,Y)]=dd>3.8?0:11}
 blob(GSSTART.x,GSSTART.y,6,1,1);
 for(let i=0;i<W*H;i++){const x=i%W,y=(i/W)|0;if(t[i]===1&&rand()<.03&&Math.abs(x-rx(y))>4&&hyp(x-C.x,y-C.y)>GSBR_R+4&&Math.abs(hyp(x-C.x,y-C.y)-27)>4&&GSEAL.every(s=>hyp(x-s.x,y-s.y)>7)&&hyp(x-GSSTART.x,y-GSSTART.y)>5)t[i]=6}
 for(let i=0;i<W*H;i++)sc.walk[i]=IWALK[t[i]];
 sc.bar=[];for(let y=C.y-GSBR_R-2;y<=C.y+GSBR_R+2;y++)for(let x=C.x-GSBR_R-2;x<=C.x+GSBR_R+2;x++){const X=Math.floor(x),Y=Math.floor(y),dd=hyp(X+.5-C.x,Y+.5-C.y);if(inb(X,Y)&&dd>=GSBR_R-1&&dd<=GSBR_R+.6&&sc.walk[I(X,Y)])sc.bar.push(I(X,Y))}
 SC_BX=b;if(bxSealedOf(b))for(const i of sc.bar)sc.walk[i]=0;
 for(let y=2;y<H-2;y++)for(let x=2;x<W-2;x++){const i=I(x,y);if(t[i]!==6)continue;const edge=sc.walk[i-1]||sc.walk[i+1]||sc.walk[i-W]||sc.walk[i+W];if(edge?rand()<.5:rand()<.05)sc.deco.push([rand()<.6?'bxa'+b.bt:'bxb'+b.bt,x,y])}
 for(let k=0;k<500;k++){const x=2+Math.floor(rand()*(W-4)),y=2+Math.floor(rand()*(H-4));if(t[I(x,y)]===1)sc.deco.push(['bxb'+b.bt,x,y])}
 seed=old;sc.name=b.name;bakeInterior(sc);{const c=sc.cv.getContext('2d'),S8=TS;c.save();const ring=(X,Y,R,k)=>{for(const[r,w]of[[R*.92,3],[R*.78,2],[R*.63,2],[R*.36,2]]){c.strokeStyle=T.c;c.globalAlpha=.35;c.lineWidth=w*k;c.beginPath();c.arc(X,Y,r*S8,0,6.283);c.stroke()}};
  ring(C.x*S8,C.y*S8,11,1);c.globalAlpha=.6;c.fillStyle=T.c;c.font=`bold ${S8*2.4}px "Noto Serif TC",serif`;c.textAlign='center';c.textBaseline='middle';c.fillText('王',C.x*S8,C.y*S8);for(const s of GSEAL)ring(s.x*S8,s.y*S8,3.8,.6);c.restore()}
 sc.start=GSSTART;sc.objs.push({k:'exit',x:GSSTART.x,y:GSSTART.y+2.4,r:1.3,portal:1});
 GSEAL.forEach((s,i)=>sc.objs.push({k:'bxseal',i,x:s.x,y:s.y,r:2.6,mc:T.c,get lab(){return bxSt(b).sl[i]?`ผนึกที่ ${i+1} · ถูกทำลายแล้ว`:`ทำลายผนึกที่ ${i+1}`},use:bxBreak,draw:drawBxSeal}));
 sc.gw=[];sc.crk=GSEAL.map(s=>{const a0=Math.atan2(s.y-C.y,s.x-C.x),L=[];let a=a0,r=1;for(let k=0;k<7;k++){const a2=a+(R()-.5)*.35,r2=r-.1-R()*.06;L.push([a,r,a2,r2]);if(R()<.5)L.push([a2,r2,a2+(R()-.5)*.9,r2-.12]);a=a2;r=r2}return L});return sc}
let SC_BX=null;const bxSealedOf=b=>{const s=bxSt(b);return S.day>=s.until&&s.sl.some(v=>!v)};
const bxGuard=i=>SC&&SC.foes.find(e=>e.bxM===i+1&&!e.dead&&e.hp>0);
function drawBxSeal(o,t){const b=SC.bx,T=BXT[b.bt],z=TZ(),X=sx(o.x),Y=sy(o.y),br=bxSt(b).sl[o.i],c=ctx;c.save();
 if(br){c.fillStyle='#2a2a30';for(let k=0;k<7;k++){const a=k*.9,r=z*(.5+k%3*.4);c.beginPath();c.moveTo(X+Math.cos(a)*r,Y+Math.sin(a)*r*.5);c.lineTo(X+Math.cos(a)*r+z*.5,Y+Math.sin(a)*r*.5-z*.2);c.lineTo(X+Math.cos(a)*r+z*.2,Y+Math.sin(a)*r*.5+z*.25);c.fill()}c.restore();return}
 const P=.5+.5*Math.sin(t*2.2+o.i);c.save();c.translate(X,Y);c.scale(1,.5);c.rotate(t*.4*(o.i%2?1:-1));c.globalCompositeOperation='lighter';c.strokeStyle=T.c;c.globalAlpha=.5+.3*P;c.lineWidth=z*.08;c.beginPath();c.arc(0,0,z*3.3,0,6.283);c.stroke();
 c.font=`700 ${z*.7|0}px "Noto Serif TC",serif`;c.fillStyle=T.c;c.textAlign='center';c.textBaseline='middle';for(let k=0;k<12;k++){c.save();c.rotate(k/12*6.283);c.translate(0,-z*2.8);c.fillText('封王魔鎮禁印'[k%6],0,0);c.restore()}c.restore();
 const h=z*4,w=z*.8;c.fillStyle='rgba(0,0,0,.4)';c.beginPath();c.ellipse(X,Y,z*1.1,z*.35,0,0,6.283);c.fill();c.fillStyle=T.c2;c.beginPath();c.moveTo(X-w,Y);c.lineTo(X-w*.4,Y-h);c.lineTo(X,Y-h-z*.9);c.lineTo(X+w*.4,Y-h);c.lineTo(X+w,Y);c.fill();
 c.strokeStyle=T.c;c.lineWidth=Math.max(1,z*.08);c.stroke();c.globalCompositeOperation='lighter';glowDot(X,Y-h-z*.4,z*(1.5+.4*P),T.c,.75);c.fillStyle=T.c;c.font=`700 ${z*.6|0}px "Noto Serif TC",serif`;c.textAlign='center';c.textBaseline='middle';for(let k=0;k<3;k++){c.globalAlpha=.5+.5*Math.sin(t*3-k);c.fillText('封王鎮'[k],X,Y-h*.25-k*z*.9)}c.restore();
 label(bxGuard(o.i)?`ผนึกที่ ${o.i+1} · ผู้เฝ้ายังอยู่`:'ผู้เฝ้าล่มแล้ว · กดทำลายผนึก',o.x,o.y-5.4,bxGuard(o.i)?T.c:'#fff',11,1)}
function bxBreak(o){const b=SC.bx,T=BXT[b.bt],s=bxSt(b);if(s.sl[o.i]){toast('ผนึกนี้ถูกทำลายไปแล้ว','');return}if(bxGuard(o.i)){toast(`ต้องปราบ${T.minis[o.i]}ก่อน`,'war');return}
 s.sl[o.i]=1;pillar(o.x,o.y,T.c,1.6,1.2);shock(o.x,o.y,T.c,7,.8,0,10);sparks(o.x,o.y-3,T.c,50,1,6);shake(10);dirty=1;const n=s.sl.filter(Boolean).length;
 if(n<4)banner(`ทำลายผนึกที่ ${o.i+1}`,`เหลืออีก ${4-n} แห่ง · ม่านกลางดาวเริ่มร้าว`,T.c,3);else{SC.gshat={t:0};banner('ผนึกทั้งสี่แตกสลาย',`${T.n}ตื่นขึ้นแล้ว`,T.c,4.5);log(`${b.name}: ผนึกแตก ${T.n}ตื่นขึ้น`,'gold')}save()}
function bxSpawn(sc){const b=sc.bx,T=BXT[b.bt],s=bxSt(b),W=sc.W,C=BXC,fm=bxFm(b.r),R0=b.r;
 const cells=f=>{const o=[];for(let y=2;y<sc.H-2;y++)for(let x=2;x<W-2;x++){if(sc.walk[y*W+x]&&f(x,y))o.push({x:x+.5,y:y+.5})}return o};
 const ty=i=>({n:T.foes[i%3],sp:BXSP[i%4],pal:[T.c,T.c2],hp:1+(i%3)*.2,at:1.1,df:1,rng:BXSP[i%4]==='bird'?1:0});
 const put=(list,n,L0,L1)=>{for(let k=0;k<n&&list.length;k++){const p=list.splice(Math.floor(R()*list.length),1)[0];sc.foes.push(oFoe(ri(L0,L1),fm*.7,p.x,p.y,{T:ty(k)}))}};
 const ok=(x,y)=>hyp(x-GSSTART.x,y-GSSTART.y)>10&&hyp(x-C.x,y-C.y)>GSBR_R+2&&GSEAL.every(q=>hyp(x-q.x,y-q.y)>6);
 put(cells((x,y)=>ok(x,y)&&y>110),12,Lof(R0-1,3),Lof(R0-1,8));put(cells((x,y)=>ok(x,y)&&y<=110&&hyp(x-C.x,y-C.y)>34),18,Lof(R0-1,6),Lof(R0,3));put(cells((x,y)=>ok(x,y)&&hyp(x-C.x,y-C.y)<=34),12,Lof(R0,2),Lof(R0,6));
 GSEAL.forEach((q,i)=>{if(s.sl[i])return;const p=nearWalk(sc,q.x+(i%2?-4:4),q.y+(i<2?4:-4)),e=oFoe(Lof(R0,7+(i>>1)),fm,p.x,p.y,{chief:1,T:{n:T.minis[i],sp:BXSP[i],pal:[T.c,T.c2],hp:1.4,at:1.2,df:1.1},name:T.minis[i]});e.bxM=i+1;e.mhp*=3;e.hp=e.mhp;e.atk*=1.25;sc.foes.push(e)});
 const B=oFoe(Lof(R0,9),fm*1.6,C.x,C.y,{boss:1,name:T.n,T:{n:T.n,sp:'man',pal:[T.c,T.c2],hp:6,at:1.6,df:1.5,hum:1},robe:T.c2});B.bxB=1;B.gT=3;B.gk=0;B.spd*=.6;sc.foes.push(B);
 for(const sd of sc.sides)for(let k=0;k<2;k++){const p=nearWalk(sc,sd.x+(R()-.5)*sd.r,sd.y+(R()-.5)*sd.r*.6);sc.items.push({k:R()<.5?'herb':'ore',x:p.x,y:p.y,L:ri(Lof(R0-1,1),Lof(R0,9)),site:1,locked:0})}}
function goBx(b){if(bxDead(b)){toast('บอสยังไม่ฟื้น','war');return}const ret=SC.kind==='gspace'?{k:'gspace',g:SC.gal.id,x:b.x,y:b.y+5}:{k:'space',x:b.x,y:b.y+5};closeModal();
 loading(b.name,`${BXT[b.bt].n} · ${rName(b.r,9)}`,()=>{const sc=bxScene(b);sc.oret=ret;bxSpawn(sc);setScene(sc,GSSTART.x,GSSTART.y);S.p.where=ret;
  const n=bxSt(b).sl.filter(v=>!v).length;setTimeout(()=>banner(b.name,n?`${BXT[b.bt].n}ถูกผนึกไว้กลางดาว · ทำลายผนึก ${n} แห่งที่มุมดาวก่อน`:`ม่านแตกแล้ว · ${BXT[b.bt].n}รออยู่กลางดาว`,BXT[b.bt].c,4.5),600)})}
{const _ld=leaveDun;leaveDun=function(){if(SC&&SC.bx){const r=SC.oret||{k:'space'};if(galBoot(r))return;goSpace(r);return}return _ld.apply(this,arguments)}}
// guardian & boss behaviour while sealed, attacks, shatter
{const _hf=hurtFoe;hurtFoe=function(e,m,el,np){if(e&&e.bxB&&SC&&SC.bx&&bxSealed()){if(!e.sealT||S.t-e.sealT>.6){e.sealT=S.t;floatTxt(e.x,e.y-3,'ม่านผนึกกั้นอยู่',BXT[SC.bx.bt].c)}return}return _hf.apply(this,arguments)}}
function bxAtkStart(b){const T=SC.bxT,k=b.gk++%3,kind=T.atk[k],a0=Math.atan2(PL.y-b.y,PL.x-b.x);const A={kind,k,t:0,T:kind==='nova'?1.5:kind==='rain'?1.3:1.1,b,x0:b.x,y0:b.y-1,tx:PL.x,ty:PL.y,a0,hit:0};
 if(kind==='rain'){A.pts=[{x:PL.x,y:PL.y}];for(let i=0;i<6;i++){const a=R()*6.283,d=2+R()*4.5;A.pts.push({x:PL.x+Math.cos(a)*d,y:PL.y+Math.sin(a)*d})}}SC.ba=A;toast(T.say[k],'war')}
function bxAtkHit(){const A=SC.ba,b=A.b;let hit=false,m=2.4;
 if(A.kind==='fan'){for(let i=0;i<8;i++){const a=A.a0+i*Math.PI/4;if(gsSeg(PL.x,PL.y,A.x0,A.y0,A.x0+Math.cos(a)*16,A.y0+Math.sin(a)*16)<1.2)hit=true}m=2.2}
 else if(A.kind==='beam'){const a=Math.atan2(A.ty-A.y0,A.tx-A.x0);if(gsSeg(PL.x,PL.y,A.x0,A.y0,A.x0+Math.cos(a)*22,A.y0+Math.sin(a)*22)<1.8)hit=true;m=2.7}
 else if(A.kind==='burst'){if(hyp(PL.x-A.tx,PL.y-A.ty)<3.6)hit=true;m=3}
 else if(A.kind==='rain'){for(const p of A.pts)if(hyp(PL.x-p.x,PL.y-p.y)<2.1)hit=true;m=2.4}
 else if(A.kind==='nova'){if(hyp(PL.x-A.x0,PL.y-A.y0-1)<9)hit=true;m=3}
 else if(A.kind==='cross'){for(let i=0;i<4;i++){const a=A.a0+i*Math.PI/2;if(gsSeg(PL.x,PL.y,A.x0,A.y0,A.x0+Math.cos(a)*24,A.y0+Math.sin(a)*24)<1.6)hit=true}m=2.6}
 shake(10);if(hit)hurtMe(b,m)}
{const _u=update;update=function(dt){_u(dt);if(!SC||!SC.bx)return;const b=SC.foes.find(e=>e.bxB&&e.hp>0&&!e.dead),sealed=bxSealed(),st=bxSt(SC.bx),T=SC.bxT;
 for(let i=0;i<4;i++){if(st.sl[i])continue;if(!bxGuard(i)&&!SC['gf'+i]){SC['gf'+i]=1;banner(`ปราบ${T.minis[i]}`,`ผนึกที่ ${i+1} ไร้ผู้เฝ้า · เข้าไปทำลายผนึก`,T.c,3)}}
 if(SC.gshat){const H=SC.gshat;H.t+=dt;if(!H.open&&H.t>1.2){H.open=1;for(const i of SC.bar)SC.walk[i]=1;shake(22);shock(BXC.x,BXC.y,T.c,GSBR_R+8,1.2,0,14);sparks(BXC.x,BXC.y,T.c,90,1,12);if(b)b.gT=2.5}if(H.t>3)SC.gshat=null}
 if(b&&sealed){b.x=BXC.x;b.y=BXC.y;b.aggro=false;b.cd=Math.max(b.cd||0,1);b.fsk=Math.max(b.fsk||0,1);SC.ba=null;return}
 if(SC.ba){const A=SC.ba;A.t+=dt;if(!A.hit&&A.t>=A.T){A.hit=1;try{bxAtkHit()}catch(e){console.error(e)}}if(A.t>A.T+.7||!b)SC.ba=null}
 else if(b&&hyp(PL.x-b.x,PL.y-b.y)<18){b.gT-=dt;if(b.gT<=0){b.gT=3.4+R()*1.4;bxAtkStart(b)}}}}
{const _cc=clampCam;clampCam=function(snap){const b=SC&&SC.bx&&SC.foes&&SC.foes.find(e=>e.bxB&&!e.dead);if(!b)return _cc.apply(this,arguments);
 const d=hyp(b.x-PL.x,b.y-PL.y);if(d>28)return _cc.apply(this,arguments);const k=clamp((28-d)/10,0,1),z=baseZ()*(1-.45*k);cam.z=z;
 const vw=cw/z,vh=ch/z,W=SC.W*TS,H=SC.H*TS;let tx=(PL.x+(b.x-PL.x)*.5*k)*TS,ty=(PL.y+(b.y-9-PL.y)*.55*k)*TS;
 tx=W<=vw?W/2:clamp(tx,vw/2,W-vw/2);ty=H<=vh?H/2:clamp(ty,vh/2,H-vh/2);if(snap){cam.x=tx;cam.y=ty}else{cam.x+=(tx-cam.x)*.2;cam.y+=(ty-cam.y)*.2}}}
// the boss falls: treasure by realm, the star rests for a while, seals reform
{const _bd=bossDown;bossDown=function(e){if(!(SC&&SC.bx&&e.bxB))return _bd(e);const b=SC.bx,T=SC.bxT,s=bxSt(b);SC.ba=null;s.kills=(s.kills||0)+1;s.until=S.day+ri(6,9);s.sl=[0,0,0,0];
 const got=[],tier=clamp(b.r-17,0,5),gb=b.r>=26?10:b.r>=23?9:b.r>=19?8:7;for(let i=0;i<3+(b.r>=22?1:0);i++){const it=mkPot(Math.min(4,1+Math.floor(tier/2)));got.push(`${it.n} [${POT[it.pot].n}]`)}
 const v=Math.round(900*V(b.r)*bxFm(b.r)*RMd());S.res.s+=v;got.push(`หินวิญญาณ ${nf(v)}`);const mg=Math.min(10,gb),n=ri(10,18);addMat('o',mg,n);addMat('h',mg,n);got.push(`${matName('o',mg)} ×${n}`,`${matName('h',mg)} ×${n}`);
 for(let k=0;k<3;k++){const c=nearWalk(SC,e.x+(k-1)*2,e.y+2);SC.items.push({k:'chest',x:c.x,y:c.y})}const p=nearWalk(SC,e.x+3,e.y+3);SC.objs.push({k:'exit',x:p.x,y:p.y,r:1.3,portal:1});
 pillar(e.x,e.y,T.c,2.4,1.5);sparks(e.x,e.y-2,T.c,80,1,7);shake(18);banner(`พิชิต${T.n}`,'สมบัติแห่งดาวบอสร่วงหล่น','#ffd27a',4);log(`ปราบ${T.n}แห่ง${b.name}: ได้ ${got.join(', ')} · ดาวบอสจะฟื้นใน ${s.until-S.day} วัน`,'gold');dirty=1;save()}}

// ── the overlay: tint, drifting motes, barrier dome and seal beams, attack telegraphs
function bxOverlay(t){const z=TZ(),T=SC.bxT,b=SC.bx;ctx.save();ctx.fillStyle=T.tint;ctx.fillRect(0,0,cw,ch);ctx.globalCompositeOperation='lighter';
 const W2=SC.gw;while(W2.length<30)W2.push({x:PL.x+(R()-.5)*34,y:PL.y+(R()-.5)*24,ph:R()*6});for(const w of W2){w.ph+=.016;w.x+=Math.sin(w.ph*1.3)*.03;w.y-=.015+Math.cos(w.ph*.9)*.015;if(hyp(w.x-PL.x,w.y-PL.y)>24){w.x=PL.x+(R()-.5)*34;w.y=PL.y+10+R()*6}glowDot(sx(w.x),sy(w.y),z*.4,T.mote,.55+.3*Math.sin(w.ph*3))}ctx.restore();
 // dome
 const C=BXC,X=sx(C.x),Y=sy(C.y),R0=GSBR_R*z,sl=bxSt(b).sl,H=SC.gshat,sealed=bxSealed();
 if(sealed||H){ctx.save();if(!H||H.t<1.2){const g=ctx.createRadialGradient(X,Y,R0*.2,X,Y,R0);g.addColorStop(0,'rgba(0,0,0,.05)');g.addColorStop(.8,'rgba(0,0,0,.18)');g.addColorStop(1,'rgba(0,0,0,.35)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(X,Y,R0,0,6.283);ctx.fill();
  ctx.globalCompositeOperation='lighter';ctx.strokeStyle=T.c;ctx.globalAlpha=.6+.2*Math.sin(t*3);ctx.lineWidth=z*.18;ctx.beginPath();ctx.arc(X,Y,R0,0,6.283);ctx.stroke();ctx.globalAlpha=.6;ctx.font=`700 ${z*.8|0}px "Noto Serif TC",serif`;ctx.fillStyle=T.c;ctx.textAlign='center';ctx.textBaseline='middle';for(let k=0;k<24;k++){const a=k/24*6.283+t*.15;ctx.fillText('封王魔鎮禁印'[k%6],X+Math.cos(a)*(R0+z*.8),Y+Math.sin(a)*(R0+z*.8))}
  ctx.globalAlpha=.9;ctx.strokeStyle='#fff';ctx.lineWidth=z*.12;sl.forEach((v,i)=>{if(!v&&!H)return;for(const[a,r,a2,r2]of SC.crk[i]){ctx.beginPath();ctx.moveTo(X+Math.cos(a)*r*R0,Y+Math.sin(a)*r*R0);ctx.lineTo(X+Math.cos(a2)*r2*R0,Y+Math.sin(a2)*r2*R0);ctx.stroke()}});if(H)glowDot(X,Y,R0*1.2,T.c,H.t/1.2*.7)}
  if(H&&H.t>=1.2){const q=(H.t-1.2)/1.8;if(!H.sh){H.sh=[];for(let k=0;k<70;k++)H.sh.push({a:R()*6.283,r:R(),v:.6+R()*1.4,s:.3+R()*.9,rot:R()*6})}ctx.globalCompositeOperation='lighter';for(const s of H.sh){const d=(s.r+q*s.v*2.2)*R0;ctx.save();ctx.translate(X+Math.cos(s.a)*d,Y+Math.sin(s.a)*d-q*q*z*2);ctx.rotate(s.rot+q*8);ctx.globalAlpha=(1-q)*.8;ctx.fillStyle=T.c;ctx.beginPath();ctx.moveTo(0,-z*s.s);ctx.lineTo(z*s.s*.6,z*s.s*.5);ctx.lineTo(-z*s.s*.5,z*s.s*.4);ctx.fill();ctx.restore()}if(q<.3)glowDot(X,Y,R0*1.5,'#ffffff',(1-q/.3)*.8)}
  if(sealed){ctx.globalCompositeOperation='lighter';GSEAL.forEach((s,i)=>{if(sl[i])return;const a=Math.atan2(s.y-C.y,s.x-C.x),x0=sx(s.x),y0=sy(s.y)-z*4.5,x1=X+Math.cos(a)*R0,y1=Y+Math.sin(a)*R0;ctx.strokeStyle=T.c;ctx.globalAlpha=.25;ctx.lineWidth=z*.5;ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);ctx.stroke();ctx.globalAlpha=.8;ctx.lineWidth=z*.1;ctx.stroke();for(let k=0;k<6;k++){const q=(t*.35+k/6)%1;glowDot(x0+(x1-x0)*q,y0+(y1-y0)*q,z*.5,T.c,.8)}})}
  ctx.restore()}
 // telegraphs
 const A=SC.ba;if(!A)return;ctx.save();ctx.globalCompositeOperation='lighter';const p=Math.min(1,A.t/A.T),post=A.t>A.T,fade=post?Math.max(0,1-(A.t-A.T)/.7):1,X0=sx(A.x0),Y0=sy(A.y0),col=T.c,warn=`rgba(255,70,90,${.25+.45*p})`;
 const line=(a,L,w)=>{const X1=sx(A.x0+Math.cos(a)*L),Y1=sy(A.y0+Math.sin(a)*L);ctx.strokeStyle=post?col:warn;ctx.globalAlpha=post?fade:1;ctx.lineWidth=post?z*w*1.4*fade+1:z*(.2+w*p);ctx.beginPath();ctx.moveTo(X0,Y0);ctx.lineTo(X1,Y1);ctx.stroke();if(post)for(let k=0;k<10;k++){const q=k/10;glowDot(X0+(X1-X0)*q,Y0+(Y1-Y0)*q,z*w*1.2,col,.5*fade)}};
 const circ=(x,y,r)=>{const X=sx(x),Y=sy(y);if(!post){ctx.strokeStyle=warn;ctx.lineWidth=z*.18;ctx.beginPath();ctx.ellipse(X,Y,z*r,z*r*.6,0,0,6.283);ctx.stroke();ctx.fillStyle=`rgba(255,70,90,${.06+.18*p})`;ctx.beginPath();ctx.ellipse(X,Y,z*r*p,z*r*.6*p,0,0,6.283);ctx.fill()}else{const q=1-fade;ctx.globalAlpha=fade;glowDot(X,Y,z*r*1.4,col,.8);ctx.strokeStyle=col;ctx.lineWidth=z*.35*fade+1;ctx.beginPath();ctx.ellipse(X,Y,z*(r+q*3),z*(r+q*3)*.6,0,0,6.283);ctx.stroke()}};
 if(A.kind==='fan')for(let i=0;i<8;i++)line(A.a0+i*Math.PI/4,16,1.1);
 else if(A.kind==='cross')for(let i=0;i<4;i++)line(A.a0+i*Math.PI/2,24,1.5);
 else if(A.kind==='beam')line(Math.atan2(A.ty-A.y0,A.tx-A.x0),22,3);
 else if(A.kind==='burst')circ(A.tx,A.ty,3.6);
 else if(A.kind==='rain')for(const q of A.pts)circ(q.x,q.y,2.1);
 else if(A.kind==='nova')circ(A.x0,A.y0+1,9);
 ctx.restore()}
{const _n=nightFx;nightFx=function(t){_n(t);if(SC&&SC.bx)try{bxOverlay(t)}catch(e){console.error(e)}}}
// sword riding works on boss stars too
{const _tr=toggleRide;toggleRide=function(){if(!(SC&&SC.bx))return _tr.apply(this,arguments);if(!PL.ride){if(S.p.r<SEA_R)return;PL.ride=true;PL.med=false;sparks(PL.x,PL.y,rCol(S.p.r),16,1,2.5);toast('御劍 ขี่กระบี่เหาะ','gold')}else{if(!SC.walk[(PL.y|0)*SC.W+(PL.x|0)]){toast('ลงจอดบนพื้นโล่งก่อน','war');return}PL.ride=false}updSkbar()}}
{const _mm=mvMul;mvMul=function(){const m=_mm();return SC&&SC.bx&&PL.ride?m*1.7:m}}
{const _me=moveEnt;moveEnt=function(o,dx,dy,r){if(!(o===PL&&PL.ride&&SC&&SC.bx))return _me.apply(this,arguments);const f=(x,y)=>{x|=0;y|=0;if(x<2||y<2||x>=SC.W-2||y>=SC.H-2)return false;return!(bxSealed()&&hyp(x+.5-BXC.x,y+.5-BXC.y)<GSBR_R+.8)};let mv=false;if(dx&&f(o.x+dx,o.y)){o.x+=dx;mv=true}if(dy&&f(o.x,o.y+dy)){o.y+=dy;mv=true}return mv}}
// guardians drawn large
{const _df=drawFoe;drawFoe=function(e,t){if(e.bxM){const z=TZ(),X=sx(e.x),Y=sy(e.y),col=SC.bxT.c;ctx.save();ctx.globalCompositeOperation='lighter';glowDot(X,Y-z*.6,z*2.6,col,.3);ctx.restore();ctx.save();ctx.translate(X,Y);ctx.scale(1.9,1.9);ctx.translate(-X,-Y);_df(e,t);ctx.restore();return}
 if(!e.bxB)return _df(e,t);const z=TZ(),u=z*15,X=sx(e.x),Y=sy(e.y),now=performance.now(),sealed=bxSealed(),T=SC.bxT,A=SC.ba,sw=A?Math.sin(Math.min(1,A.t/(A.T+.4))*Math.PI):0,side=PL.x<e.x?-1:1;
 ctx.save();ctx.translate(X,Y);ctx.scale(1,.42);ctx.rotate(now/5000);ctx.globalCompositeOperation='lighter';ctx.strokeStyle=T.c;ctx.globalAlpha=.5;ctx.lineWidth=z*.15;ctx.beginPath();ctx.arc(0,0,z*3.4,0,6.283);ctx.stroke();ctx.setLineDash([z*.5,z*.3]);ctx.beginPath();ctx.arc(0,0,z*4,0,6.283);ctx.stroke();ctx.restore();
 ctx.save();ctx.fillStyle='rgba(0,0,0,.4)';ctx.beginPath();ctx.ellipse(X,Y,z*2.6,z*.7,0,0,6.283);ctx.fill();if(e.flash>0)ctx.filter='brightness(1.7)';if(sealed)ctx.globalAlpha=.8;
 try{BXD[T.k](ctx,X,Y,u,now,{sealed,sw,side,c:T.c})}catch(err){console.error(err)}ctx.restore();
 if(sealed){ctx.save();ctx.lineWidth=u*.008;const sl=bxSt(SC.bx).sl;GSEAL.forEach((s,i)=>{if(sl[i])return;const a=Math.atan2(s.y-BXC.y,s.x-BXC.x),tx=X+Math.cos(a)*u*.5,ty=Y-u*.5+Math.sin(a)*u*.32;ctx.strokeStyle='#e8c060';ctx.setLineDash([u*.02,u*.012]);ctx.beginPath();ctx.moveTo(X,Y-u*.55);ctx.quadraticCurveTo((X+tx)/2,(Y-u*.55+ty)/2+u*.06,tx,ty);ctx.stroke()});ctx.restore()}
 else{const w=z*7,hp=Math.max(0,e.hp/e.mhp),hy=Y-u*1.02;ctx.fillStyle='rgba(0,0,0,.6)';ctx.fillRect(X-w/2,hy,w,z*.35);ctx.fillStyle=T.c;ctx.fillRect(X-w/2,hy,w*hp,z*.35)}
 label(`${T.n} · ${rName(e.r,e.s)}${sealed?' · ถูกผนึก':''}`,e.x,e.y-u*1.02/z-.3,T.c,13,1)}}

// ═════════════ the seven bosses
const BXD={};
const bxRnd=(s)=>{let x=s|0||1;return()=>{x^=x<<13;x^=x>>17;x^=x<<5;return((x>>>0)%10000)/10000}};
// 1 · hooded wraith: tattered black robe trailing ink, a cracked star-halo of white light, arms reaching
BXD.wraith=function(c,fx,fy,u,now,s){const bob=Math.sin(now/700)*u*.02,hx=fx,hy=fy-u*.8+bob,P=(Math.sin(now/300)+1)/2;
 // halo
 c.save();c.globalCompositeOperation='lighter';glowDot(hx,hy,u*.35,'#c8d8ff',.35);const sp=[[-1.62,.55],[3.55,.62],[-.38,.62],[2.3,.25]];
 for(const[a,L]of sp){const x1=hx+Math.cos(a)*u*L,y1=hy+Math.sin(a)*u*L,nx=-Math.sin(a),ny=Math.cos(a),r0=u*.17;const bx=hx+Math.cos(a)*r0,by=hy+Math.sin(a)*r0;const g=c.createLinearGradient(bx,by,x1,y1);g.addColorStop(0,'rgba(255,255,255,.9)');g.addColorStop(1,'rgba(200,220,255,0)');c.fillStyle=g;c.beginPath();c.moveTo(bx+nx*u*.035,by+ny*u*.035);c.lineTo(x1,y1);c.lineTo(bx-nx*u*.035,by-ny*u*.035);c.fill()}
 const rr=bxRnd(7+(now/90|0));c.strokeStyle='rgba(255,255,255,.85)';for(let k=0;k<3;k++){c.lineWidth=u*(.006+.004*k);c.beginPath();for(let i=0;i<=40;i++){const a=i/40*6.283,r=u*(.17+(rr()-.5)*.02);i?c.lineTo(hx+Math.cos(a)*r,hy+Math.sin(a)*r):c.moveTo(hx+Math.cos(a)*r,hy+Math.sin(a)*r)}c.stroke()}
 for(const a of[-2.4,-.7,.9])glowDot(hx+Math.cos(a)*u*.17,hy+Math.sin(a)*u*.17,u*.035,'#ffffff',.9);c.restore();
 // trailing tatters (wind blows them left/away)
 const wd=-s.side||1;c.fillStyle='#08080c';for(let i=0;i<9;i++){const y0=fy-u*(.12+i*.04),L=u*(.25+.18*Math.sin(i*1.7+now/600)),w=u*.03;c.beginPath();c.moveTo(fx+wd*u*.08,y0-w);c.quadraticCurveTo(fx+wd*(u*.12+L*.5),y0+u*.05*Math.sin(now/400+i),fx+wd*(u*.12+L),y0+u*.02+L*.3);c.lineTo(fx+wd*u*.08,y0+w);c.fill()}
 // robe
 const top=hy+u*.05;c.fillStyle='#0b0b10';c.beginPath();c.moveTo(fx-u*.1,top);c.quadraticCurveTo(fx-u*.24,fy-u*.45,fx-u*.22,fy-u*.08);for(let k=0;k<=10;k++){const q=k/10,x=fx-u*.22+q*u*.44,dd=(k%2?u*.09:0)+Math.sin(now/250+k)*u*.015;c.lineTo(x,fy-u*.06+dd)}c.quadraticCurveTo(fx+u*.24,fy-u*.45,fx+u*.1,top);c.closePath();c.fill();
 c.strokeStyle='rgba(230,240,255,.45)';c.lineWidth=u*.005;c.stroke();
 // drips
 c.fillStyle='#0b0b10';for(let k=0;k<7;k++){const x=fx-u*.2+k*u*.065,L=u*(.05+.05*((k*37)%5)/5)*(1+.3*Math.sin(now/300+k));c.beginPath();c.moveTo(x-u*.01,fy-u*.03);c.quadraticCurveTo(x,fy+L,x+u*.01,fy-u*.03);c.fill()}
 // arms outstretched + claws
 for(const sd of[-1,1]){const sx0=fx+sd*u*.09,sy0=top+u*.06,hx2=fx+sd*u*(.36+.05*s.sw),hy2=top+u*(.24-.06*s.sw);c.strokeStyle='#0b0b10';c.lineWidth=u*.07;c.lineCap='round';c.beginPath();c.moveTo(sx0,sy0);c.quadraticCurveTo(fx+sd*u*.25,top+u*.08,hx2,hy2);c.stroke();
  c.strokeStyle='#0b0b10';c.lineWidth=u*.012;for(let f=0;f<5;f++){const a=(sd>0?0:Math.PI)+(f-2)*.32*sd+.3*sd,L=u*(.06+.02*(f%2));c.beginPath();c.moveTo(hx2,hy2);c.quadraticCurveTo(hx2+Math.cos(a)*L*.6,hy2+Math.sin(a)*L*.6-u*.01,hx2+Math.cos(a+.3*sd)*L,hy2+Math.sin(a+.3*sd)*L);c.stroke()}
  c.strokeStyle='rgba(240,245,255,.7)';c.lineWidth=u*.003;for(let f=0;f<5;f++){const a=(sd>0?0:Math.PI)+(f-2)*.32*sd+.3*sd,L=u*(.06+.02*(f%2));c.beginPath();c.moveTo(hx2,hy2);c.quadraticCurveTo(hx2+Math.cos(a)*L*.6,hy2+Math.sin(a)*L*.6-u*.01,hx2+Math.cos(a+.3*sd)*L,hy2+Math.sin(a+.3*sd)*L);c.stroke()}}
 // hood
 c.fillStyle='#060608';c.beginPath();c.moveTo(hx-u*.1,hy+u*.1);c.quadraticCurveTo(hx-u*.11,hy-u*.08,hx,hy-u*.1);c.quadraticCurveTo(hx+u*.11,hy-u*.08,hx+u*.1,hy+u*.1);c.quadraticCurveTo(hx,hy+u*.06,hx-u*.1,hy+u*.1);c.fill();c.strokeStyle='rgba(230,240,255,.5)';c.lineWidth=u*.004;c.stroke();
 c.save();c.globalCompositeOperation='lighter';const eo=s.sealed?.3:1;for(const sd of[-1,1]){glowDot(hx+sd*u*.028,hy,u*.03,'#ffffff',eo);c.fillStyle='#fff';c.globalAlpha=eo;c.beginPath();c.arc(hx+sd*u*.028,hy,u*.008,0,6.283);c.fill()}c.restore()};
// 2 · ink dragon: a sumi-e whirl of brush strokes round a red lightning core, a horned head lunging out, claws
BXD.inkdrag=function(c,fx,fy,u,now,s){const cx=fx,cy=fy-u*.52,sd=s.side||1,rot=now/2200;
 c.save();c.globalCompositeOperation='source-over';const wash=c.createRadialGradient(cx,cy,u*.05,cx,cy,u*.55);wash.addColorStop(0,'rgba(60,50,55,.45)');wash.addColorStop(1,'rgba(120,110,115,0)');c.fillStyle=wash;c.beginPath();c.arc(cx,cy,u*.55,0,6.283);c.fill();
 for(let i=0;i<16;i++){const a0=rot+i/16*6.283,r0=u*(.08+.02*(i%3)),r1=u*(.3+.12*((i*7)%5)/5),N=9;c.strokeStyle=`rgba(${i%4?14:60},${i%4?12:18},${i%4?14:26},${.75+.2*(i%2)})`;c.lineCap='round';
  for(let j=0;j<N;j++){const q0=j/N,q1=(j+1)/N,ra=r0+(r1-r0)*q0,rb=r0+(r1-r0)*q1,aa=a0+q0*1.4,ab=a0+q1*1.4;c.lineWidth=u*.045*(1-q0)+u*.004;c.beginPath();c.moveTo(cx+Math.cos(aa)*ra,cy+Math.sin(aa)*ra*.85);c.lineTo(cx+Math.cos(ab)*rb,cy+Math.sin(ab)*rb*.85);c.stroke()}}
 c.globalCompositeOperation='lighter';glowDot(cx,cy,u*.2,'#ff2a4a',s.sealed?.4:.9);glowDot(cx,cy,u*.07,'#ffffff',s.sealed?.5:1);const rr=bxRnd(3+(now/70|0));c.strokeStyle='rgba(255,120,140,.9)';c.lineWidth=u*.004;
 for(let k=0;k<7;k++){let x=cx,y=cy,a=rr()*6.283;c.beginPath();c.moveTo(x,y);for(let j=0;j<5;j++){a+=(rr()-.5)*1.2;x+=Math.cos(a)*u*.03;y+=Math.sin(a)*u*.03;c.lineTo(x,y)}c.stroke()}c.globalCompositeOperation='source-over';
 // head
 const hx=cx+sd*u*.34,hy=cy-u*.04+Math.sin(now/500)*u*.02,o=s.sw*.25;c.fillStyle='#120e10';c.beginPath();c.moveTo(cx+sd*u*.15,cy-u*.12);c.quadraticCurveTo(hx-sd*u*.05,hy-u*.14,hx+sd*u*.14,hy-u*.06);c.lineTo(hx+sd*u*.2,hy-u*.02-o*u*.1);c.lineTo(hx+sd*u*.05,hy);c.lineTo(hx+sd*u*.18,hy+u*.04+o*u*.1);c.quadraticCurveTo(hx,hy+u*.12,cx+sd*u*.15,cy+u*.05);c.fill();
 c.save();c.globalCompositeOperation='lighter';glowDot(hx+sd*u*.08,hy,u*.06,'#ff3a5a',.8);glowDot(hx+sd*u*.04,hy-u*.06,u*.02,'#ff9aa8',1);c.restore();
 c.strokeStyle='#120e10';c.lineWidth=u*.025;c.lineCap='round';for(const k of[0,1]){c.beginPath();c.moveTo(hx-sd*u*.02,hy-u*.08-k*u*.02);c.quadraticCurveTo(hx-sd*u*.1,hy-u*.25-k*u*.05,hx-sd*u*.22,hy-u*.22-k*u*.08);c.stroke()}
 // claws
 for(const k of[-1,1]){const x=cx+k*u*.17,y=cy+u*.3;c.lineWidth=u*.03;c.beginPath();c.moveTo(cx+k*u*.06,cy+u*.15);c.quadraticCurveTo(x,y-u*.1,x+k*u*.05,y);c.stroke();c.lineWidth=u*.012;for(let f=0;f<3;f++){c.beginPath();c.moveTo(x+k*u*.05,y);c.quadraticCurveTo(x+k*u*(.08+f*.02),y+u*.02,x+k*u*(.07+f*.03),y+u*.06);c.stroke()}}
 // ink flecks
 c.fillStyle='#111';for(let i=0;i<18;i++){const a=i*2.4+now/3000,r=u*(.45+.1*Math.sin(i+now/900));c.globalAlpha=.6;c.beginPath();c.ellipse(cx+Math.cos(a)*r,cy+Math.sin(a)*r*.8,u*.01,u*.005,a,0,6.283);c.fill()}c.globalAlpha=1;c.restore()};
// 3 · crimson shadow dragon: a jagged black head with red-lit edges diving from the sky, its body streaming upward
BXD.reddrag=function(c,fx,fy,u,now,s){const sd=s.side||1,hx=fx-sd*u*.05,hy=fy-u*.32+Math.sin(now/600)*u*.02,rr=bxRnd(11);c.save();c.shadowColor='#ff2a2a';c.shadowBlur=u*.04;
 // body streaks up
 for(let i=0;i<22;i++){const ox=(rr()-.5)*u*.4,w=u*(.03+rr()*.06),top=fy-u*(1.1+rr()*.3),x0=hx+ox*.4-sd*u*.05,y0=hy-u*.05,x1=fx-sd*u*.35+ox+Math.sin(now/700+i)*u*.02,f=rr();
  const g=c.createLinearGradient(x0,y0,x1,top);g.addColorStop(0,'#050203');g.addColorStop(.5,f<.5?'#1a0405':'#3a0608');g.addColorStop(1,'rgba(255,30,30,0)');c.fillStyle=g;c.beginPath();c.moveTo(x0-w,y0);for(let k=1;k<=5;k++){const q=k/5;c.lineTo(x0+(x1-x0)*q-w*(1-q)+(k%2?w*.6:0),y0+(top-y0)*q)}c.lineTo(x0+w,y0);c.fill()}
 // head: jagged, snout pointing toward the player and down
 const S2=(x,y)=>[hx+sd*x*u,hy+y*u];const pts=[[-.12,-.12],[.02,-.16],[.12,-.12],[.26,-.05],[.36,.02],[.3,.03],[.36,.06],[.2,.08+.06*s.sw],[.3,.14+.08*s.sw],[.08,.12+.05*s.sw],[-.02,.16],[-.1,.1],[-.16,.0]];
 c.fillStyle='#070203';c.beginPath();pts.forEach(([x,y],i)=>{const[X,Y]=S2(x,y);i?c.lineTo(X,Y):c.moveTo(X,Y)});c.closePath();c.fill();c.shadowBlur=0;
 c.strokeStyle='#ff3030';c.lineWidth=u*.006;c.stroke();
 // spikes on the crest
 c.fillStyle='#070203';for(let k=0;k<7;k++){const[x,y]=S2(-.12+k*.05,-.13+k*.015);c.beginPath();c.moveTo(x,y);c.lineTo(x-sd*u*.04,y-u*(.07+.03*(k%2)));c.lineTo(x+sd*u*.02,y);c.fill();c.strokeStyle='#ff3030';c.lineWidth=u*.003;c.stroke()}
 // teeth
 c.fillStyle='#ff6a5a';for(let k=0;k<6;k++){const[x,y]=S2(.12+k*.035,.065+k*.008);c.beginPath();c.moveTo(x,y);c.lineTo(x+sd*u*.012,y+u*.035);c.lineTo(x+sd*u*.025,y);c.fill()}
 c.globalCompositeOperation='lighter';const[ex,ey]=S2(.12,-.06);glowDot(ex,ey,u*.05,'#ff2a2a',s.sealed?.4:1);const[mx,my]=S2(.25,.1);glowDot(mx,my,u*(.08+.1*s.sw),'#ff4a2a',.5+.4*s.sw);c.restore()};
// 4 · azure lightning dragon: a front-facing dragon face drawn in ink splatter, blue glow, branching horns, ice shards
BXD.bluedrag=function(c,fx,fy,u,now,s){const cx=fx,cy=fy-u*.62,rr=bxRnd(5);c.save();c.translate(cx,cy);c.scale(1.45,1.45);c.translate(-cx,-cy);c.globalCompositeOperation='lighter';glowDot(cx,cy,u*.6,'#3ab8ff',.45);glowDot(cx,cy+u*.1,u*.3,'#9af0ff',.35);c.globalCompositeOperation='source-over';
 // coils behind
 c.strokeStyle='rgba(10,40,70,.85)';c.lineWidth=u*.07;c.lineCap='round';c.beginPath();c.moveTo(cx-u*.4,cy+u*.5);c.bezierCurveTo(cx-u*.5,cy+u*.1,cx+u*.5,cy+u*.3,cx+u*.42,cy-u*.05);c.stroke();
 for(const sd of[-1,1]){c.strokeStyle='#0a2238';c.lineCap='round';
  // horns
  c.lineWidth=u*.03;c.beginPath();c.moveTo(cx+sd*u*.06,cy-u*.12);c.bezierCurveTo(cx+sd*u*.1,cy-u*.3,cx+sd*u*.2,cy-u*.38,cx+sd*u*.18,cy-u*.5);c.stroke();c.lineWidth=u*.016;c.beginPath();c.moveTo(cx+sd*u*.12,cy-u*.28);c.quadraticCurveTo(cx+sd*u*.25,cy-u*.32,cx+sd*u*.3,cy-u*.42);c.stroke();c.beginPath();c.moveTo(cx+sd*u*.16,cy-u*.38);c.quadraticCurveTo(cx+sd*u*.1,cy-u*.46,cx+sd*u*.08,cy-u*.55);c.stroke();
  // brow, cheek spikes, whiskers
  c.lineWidth=u*.022;c.beginPath();c.moveTo(cx+sd*u*.02,cy-u*.06);c.quadraticCurveTo(cx+sd*u*.12,cy-u*.1,cx+sd*u*.2,cy-u*.04);c.stroke();
  for(let k=0;k<7;k++){const a=-1.9+k*.42,L=u*(.16+.05*Math.sin(now/400+k));c.fillStyle='rgba(10,34,56,.9)';c.beginPath();c.moveTo(cx+sd*u*.1,cy-u*.02+k*u*.03);c.quadraticCurveTo(cx+sd*(u*.12+Math.cos(a)*L*.6),cy+Math.sin(a)*L*.6,cx+sd*(u*.12+Math.cos(a)*L),cy+Math.sin(a)*L+u*.04);c.lineTo(cx+sd*u*.12,cy+u*.02+k*u*.03);c.fill()}
  c.lineWidth=u*.008;c.beginPath();c.moveTo(cx+sd*u*.05,cy+u*.1);c.bezierCurveTo(cx+sd*u*.25,cy+u*.12,cx+sd*u*.38+Math.sin(now/500)*u*.03*sd,cy-u*.05,cx+sd*u*.45,cy+u*.08+Math.sin(now/400)*u*.04);c.stroke();
  // fangs
  c.fillStyle='#e8f8ff';c.beginPath();c.moveTo(cx+sd*u*.04,cy+u*.14);c.lineTo(cx+sd*u*.055,cy+u*(.21+.04*s.sw));c.lineTo(cx+sd*u*.07,cy+u*.14);c.fill()}
 // face mass (ink)
 c.fillStyle='#0a2238';c.beginPath();c.moveTo(cx,cy-u*.16);c.quadraticCurveTo(cx+u*.15,cy-u*.12,cx+u*.12,cy+u*.08);c.quadraticCurveTo(cx+u*.06,cy+u*.16,cx,cy+u*.14);c.quadraticCurveTo(cx-u*.06,cy+u*.16,cx-u*.12,cy+u*.08);c.quadraticCurveTo(cx-u*.15,cy-u*.12,cx,cy-u*.16);c.fill();
 c.strokeStyle='#3ab8ff';c.lineWidth=u*.006;for(let k=0;k<3;k++){c.beginPath();c.moveTo(cx-u*.05,cy+u*(-.08+k*.05));c.quadraticCurveTo(cx,cy+u*(-.1+k*.05),cx+u*.05,cy+u*(-.08+k*.05));c.stroke()}
 c.save();c.globalCompositeOperation='lighter';for(const sd of[-1,1]){glowDot(cx+sd*u*.075,cy-u*.035,u*.05,'#ffffff',s.sealed?.35:1);c.fillStyle='#fff';c.beginPath();c.ellipse(cx+sd*u*.075,cy-u*.035,u*.025,u*.009,sd*.3,0,6.283);c.fill()}
 // lightning
 const rl=bxRnd(9+(now/80|0));c.strokeStyle='rgba(220,250,255,.9)';c.lineWidth=u*.004;for(let k=0;k<4;k++){let x=cx+(rl()-.5)*u*.8,y=cy-u*.3+rl()*u*.2;c.beginPath();c.moveTo(x,y);for(let j=0;j<6;j++){x+=(rl()-.5)*u*.08;y+=rl()*u*.06;c.lineTo(x,y)}c.stroke()}c.restore();
 // splatter + ice shards
 c.fillStyle='#0a2238';for(let i=0;i<40;i++){const x=cx+(rr()-.5)*u*.9,y=cy+(rr()-.6)*u*.9,r=u*.004*(1+rr()*3);c.beginPath();c.arc(x,y,r,0,6.283);c.fill()}
 for(let i=0;i<7;i++){const a=i/7*6.283+now/3000,x=cx+Math.cos(a)*u*.4,y=fy-u*.12+Math.sin(a)*u*.06,h=u*(.06+.03*(i%3));c.fillStyle='rgba(200,240,255,.85)';c.beginPath();c.moveTo(x,y-h);c.lineTo(x+u*.02,y);c.lineTo(x,y+h*.3);c.lineTo(x-u*.02,y);c.fill()}c.restore()};
// 5 · star-devourer: a leviathan's head with white fangs, horns swept back, tentacles coiled round a captive world
BXD.devour=function(c,fx,fy,u,now,s){const sd=s.side||1,hx=fx+sd*u*.05,hy=fy-u*.62,px=fx-sd*u*.3,py=fy-u*.4;c.save();c.fillStyle='#1c2236';c.beginPath();c.moveTo(fx-sd*u*.3,fy);c.bezierCurveTo(fx-sd*u*.4,fy-u*.35,hx-sd*u*.35,hy+u*.05,hx-sd*u*.1,hy-u*.12);c.lineTo(hx+sd*u*.05,hy+u*.15);c.bezierCurveTo(fx+sd*u*.05,fy-u*.3,fx+sd*u*.2,fy-u*.1,fx+sd*u*.15,fy);c.fill();c.strokeStyle='rgba(160,180,240,.25)';c.lineWidth=u*.004;for(let k=0;k<8;k++){c.beginPath();c.arc(fx-sd*u*(.1-k*.01),fy-u*(.08+k*.07),u*.05,3.4,6);c.stroke()}c.translate(hx,hy);c.scale(1.5,1.5);c.translate(-hx,-hy);
 // tentacles behind the planet
 const tent=(i,front)=>{const a=i*1.3+now/1400,len=u*(.35+.08*(i%3));c.strokeStyle=front?'#3a4a6a':'#2a3450';c.lineWidth=u*(.035-.003*i);c.lineCap='round';c.beginPath();c.moveTo(hx-sd*u*.02,hy+u*.12);c.bezierCurveTo(hx-sd*u*.1+Math.cos(a)*u*.1,hy+u*.3,px+Math.cos(a+1)*len*.6,py+Math.sin(a)*len*.5,px+Math.cos(a+2)*u*.12,py+Math.sin(a+2)*u*.12);c.stroke();c.strokeStyle='rgba(180,200,255,.25)';c.lineWidth=u*.006;c.stroke()};
 for(let i=0;i<4;i++)tent(i,0);
 // planet
 const pg=c.createRadialGradient(px-u*.03,py-u*.03,u*.01,px,py,u*.08);pg.addColorStop(0,'#cfe6ff');pg.addColorStop(.5,'#3a6ac8');pg.addColorStop(1,'#0a1a40');c.fillStyle=pg;c.beginPath();c.arc(px,py,u*.08,0,6.283);c.fill();c.save();c.globalCompositeOperation='lighter';glowDot(px,py,u*.14,'#6a9aff',.4);c.restore();
 for(let i=4;i<7;i++)tent(i,1);
 // horns
 c.fillStyle='#4a5670';for(const k of[0,1]){c.beginPath();c.moveTo(hx-sd*u*.02,hy-u*.08+k*u*.04);c.quadraticCurveTo(hx-sd*u*.2,hy-u*.25+k*u*.05,hx-sd*u*.38,hy-u*.2+k*u*.08);c.quadraticCurveTo(hx-sd*u*.2,hy-u*.15+k*u*.05,hx+sd*u*.02,hy-u*.02+k*u*.04);c.fill()}
 // head + jaw
 const o=s.sw*.06;c.fillStyle='#2a3248';c.beginPath();c.moveTo(hx-sd*u*.12,hy-u*.1);c.quadraticCurveTo(hx+sd*u*.05,hy-u*.17,hx+sd*u*.26,hy-u*.07);c.lineTo(hx+sd*u*.3,hy-u*.02);c.lineTo(hx+sd*u*.04,hy);c.lineTo(hx+sd*u*.26,hy+u*(.05+o));c.quadraticCurveTo(hx+sd*u*.05,hy+u*(.14+o),hx-sd*u*.12,hy+u*.1);c.closePath();c.fill();
 c.strokeStyle='rgba(180,200,255,.35)';c.lineWidth=u*.004;c.stroke();for(let k=0;k<6;k++){c.beginPath();c.arc(hx-sd*u*(.02-k*.03),hy-u*.08,u*.015,0,3.14);c.stroke()}
 // teeth
 c.fillStyle='#ffffff';for(let k=0;k<8;k++){const x=hx+sd*u*(.06+k*.026);c.beginPath();c.moveTo(x,hy-u*.025+k*u*.003);c.lineTo(x+sd*u*.01,hy+u*.02);c.lineTo(x+sd*u*.02,hy-u*.02+k*u*.003);c.fill();c.beginPath();c.moveTo(x,hy+u*(.035+o));c.lineTo(x+sd*u*.01,hy+u*(-.005+o));c.lineTo(x+sd*u*.02,hy+u*(.04+o));c.fill()}
 c.save();c.globalCompositeOperation='lighter';glowDot(hx+sd*u*.1,hy-u*.08,u*.04,'#c8d4ff',s.sealed?.35:1);glowDot(hx+sd*u*.18,hy+u*.01,u*.08,'#ffffff',.25+.4*s.sw);
 for(let i=0;i<14;i++){const a=i*2.1+now/4000,r=u*(.35+.2*((i*13)%7)/7);glowDot(fx+Math.cos(a)*r,fy-u*.5+Math.sin(a)*r*.8,u*.015,'#ffffff',.6+.4*Math.sin(now/300+i))}c.restore();
 c.restore()};
// 6 · the black-hole maiden: long white hair streaming, pale wide eyes, a black hole with a blazing ring held at her side
BXD.bhgirl=function(c,fx,fy,u,now,s){const sd=s.side||1,hx=fx,hy=fy-u*.74,bob=Math.sin(now/800)*u*.015;c.save();
 // hair behind
 c.lineCap='round';for(let i=0;i<70;i++){const q=i/69,side=q<.5?-1:1,sw=Math.sin(now/700+i*.4)*u*.04,x0=hx+(q-.5)*u*.14,y0=hy-u*.08+bob,x1=hx+side*u*(.12+.5*Math.abs(q-.5))+sw,y1=fy-u*(.1+.25*Math.abs(q-.5)*2);c.strokeStyle=i%3?'rgba(235,235,242,.85)':'rgba(170,170,184,.85)';c.lineWidth=u*(.008+.006*(i%2));c.beginPath();c.moveTo(x0,y0);c.bezierCurveTo(x0+side*u*.12,y0+u*.1,x1-side*u*.05+sw,(y0+y1)/2,x1,y1);c.stroke()}
 // dress
 c.fillStyle='#16161c';c.beginPath();c.moveTo(hx-u*.06,hy+u*.12+bob);c.quadraticCurveTo(hx-u*.2,fy-u*.3,hx-u*.24,fy-u*.04);for(let k=0;k<=8;k++){const x=hx-u*.24+k*u*.06;c.lineTo(x,fy-u*.04+(k%2?u*.05:0)+Math.sin(now/300+k)*u*.01)}c.quadraticCurveTo(hx+u*.2,fy-u*.3,hx+u*.06,hy+u*.12+bob);c.fill();
 c.fillStyle='#e8e8ee';c.beginPath();c.moveTo(hx-u*.05,hy+u*.1+bob);c.lineTo(hx,hy+u*.2+bob);c.lineTo(hx+u*.05,hy+u*.1+bob);c.fill();
 // face
 c.fillStyle='#f4f2f0';c.beginPath();c.ellipse(hx,hy+bob,u*.06,u*.075,0,0,6.283);c.fill();
 c.fillStyle='#e8e8ee';c.beginPath();c.moveTo(hx-u*.075,hy-u*.02+bob);c.quadraticCurveTo(hx-u*.04,hy-u*.12+bob,hx+u*.075,hy-u*.04+bob);c.quadraticCurveTo(hx+u*.02,hy-u*.06+bob,hx-u*.075,hy-u*.02+bob);c.fill();
 for(const k of[-1,1]){const ex=hx+k*u*.027,ey=hy+u*.005+bob;c.fillStyle='#ffffff';c.beginPath();c.ellipse(ex,ey,u*.018,u*.014,0,0,6.283);c.fill();c.strokeStyle='#2a2a30';c.lineWidth=u*.004;c.beginPath();c.arc(ex,ey,u*.011,0,6.283);c.stroke();c.save();c.globalCompositeOperation='lighter';glowDot(ex,ey,u*.025,'#ffffff',s.sealed?.3:.8);c.restore()}
 c.strokeStyle='#aa9a9a';c.lineWidth=u*.003;c.beginPath();c.moveTo(hx-u*.01,hy+u*.045+bob);c.lineTo(hx+u*.01,hy+u*.045+bob);c.stroke();
 // the black hole
 const bx=hx-sd*u*.26,by=hy+u*.08+bob,R=u*.075;c.save();c.globalCompositeOperation='lighter';glowDot(bx,by,R*3,'#ffffff',.35);c.restore();
 c.save();c.translate(bx,by);c.rotate(-.35);c.strokeStyle='rgba(255,250,235,.95)';for(let k=0;k<3;k++){c.lineWidth=u*(.012-.003*k);c.beginPath();c.ellipse(0,0,R*(2.1+k*.25),R*(.45+k*.06),0,Math.PI,6.283);c.stroke()}
 c.fillStyle='#000';c.beginPath();c.arc(0,0,R,0,6.283);c.fill();c.strokeStyle='rgba(255,255,255,.9)';c.lineWidth=u*.006;c.beginPath();c.arc(0,0,R*1.08,0,6.283);c.stroke();
 for(let k=0;k<3;k++){c.lineWidth=u*(.012-.003*k);c.strokeStyle='rgba(255,250,235,.95)';c.beginPath();c.ellipse(0,0,R*(2.1+k*.25),R*(.45+k*.06),0,0,Math.PI);c.stroke()}
 c.rotate(now/400);c.fillStyle='rgba(255,255,255,.8)';for(let i=0;i<10;i++){const a=i/10*6.283;c.beginPath();c.arc(Math.cos(a)*R*1.9,Math.sin(a)*R*.4,u*.004,0,6.283);c.fill()}c.restore();
 // black tendrils from the hole
 c.strokeStyle='#08080a';c.lineCap='round';for(let i=0;i<5;i++){const a=i*1.25+now/900;c.lineWidth=u*(.012-.0015*i);c.beginPath();c.moveTo(bx,by);c.bezierCurveTo(bx+Math.cos(a)*u*.15,by+Math.sin(a)*u*.12,bx+Math.cos(a+1)*u*.25,by+Math.sin(a+1)*u*.2,bx+Math.cos(a+1.6)*u*.32,by+Math.sin(a+1.6)*u*.26);c.stroke()}c.restore()};
// 7 · lord of thunder blades: a hooded cloak whose head bursts into a mane of black crystal blades crackling with blue lightning
BXD.blade=function(c,fx,fy,u,now,s){const sd=s.side||1,hx=fx,hy=fy-u*.72,rr=bxRnd(21),back=-sd;c.save();
 // blades
 const bl=[];for(let i=0;i<52;i++){const a=(back>0?0:Math.PI)+back*(-1.35+rr()*2.1)+Math.sin(now/600+i)*.05*(1+s.sw),L=u*(.28+rr()*.42)*(1+.25*s.sw),d=u*(.04+rr()*.12);bl.push({a,L,d,w:u*(.018+rr()*.026),j:rr()})}
 bl.sort((p,q)=>p.d-q.d);for(const b of bl){const x0=hx+Math.cos(b.a)*b.d,y0=hy-u*.02+Math.sin(b.a)*b.d*.8,x1=x0+Math.cos(b.a)*b.L,y1=y0+Math.sin(b.a)*b.L*.8,nx=-Math.sin(b.a)*b.w,ny=Math.cos(b.a)*b.w;
  c.fillStyle='#14171e';c.beginPath();c.moveTo(x0-nx,y0-ny);c.lineTo(x0+(x1-x0)*.7+nx*1.2,y0+(y1-y0)*.7+ny*1.2);c.lineTo(x1,y1);c.lineTo(x0+(x1-x0)*.75-nx*.8,y0+(y1-y0)*.75-ny*.8);c.closePath();c.fill();
  c.strokeStyle=`rgba(170,230,255,${.5+.4*b.j})`;c.lineWidth=u*.004;c.beginPath();c.moveTo(x0+(x1-x0)*.2,y0+(y1-y0)*.2);c.lineTo(x0+(x1-x0)*(.6+.2*b.j),y0+(y1-y0)*(.6+.2*b.j));c.stroke()}
 // cloak
 c.fillStyle='#262a32';c.beginPath();c.moveTo(hx-u*.07,hy+u*.04);c.lineTo(hx-u*.22,fy-u*.35);c.lineTo(hx-u*.26,fy-u*.08);c.lineTo(hx-u*.12,fy-u*.02);c.lineTo(hx-u*.04,fy-u*.1);c.lineTo(hx+u*.03,fy);c.lineTo(hx+u*.18,fy-u*.06);c.lineTo(hx+u*.24,fy-u*.3);c.lineTo(hx+u*.08,hy+u*.04);c.closePath();c.fill();
 c.strokeStyle='rgba(200,240,255,.5)';c.lineWidth=u*.004;for(let k=0;k<6;k++){const x=hx-u*.12+k*u*.045;c.beginPath();c.moveTo(x,fy-u*(.35-.04*(k%2)));c.lineTo(x+u*.01,fy-u*(.12+.04*(k%3)));c.stroke()}
 // hood
 c.fillStyle='#1a1d24';c.beginPath();c.moveTo(hx-u*.06,hy+u*.06);c.quadraticCurveTo(hx-u*.07,hy-u*.08,hx,hy-u*.09);c.quadraticCurveTo(hx+u*.07,hy-u*.08,hx+u*.06,hy+u*.06);c.fill();
 c.save();c.globalCompositeOperation='lighter';glowDot(hx+sd*u*.02,hy-u*.01,u*.06,'#8ad8ff',s.sealed?.3:.9);
 // lightning through the blades
 const rl=bxRnd(4+(now/70|0));c.strokeStyle='rgba(210,245,255,.95)';c.lineWidth=u*.004;for(let k=0;k<5;k++){let x=hx,y=hy,a=(back>0?0:Math.PI)+back*(rl()-.5)*2;c.beginPath();c.moveTo(x,y);for(let j=0;j<7;j++){a+=(rl()-.5)*.9;x+=Math.cos(a)*u*.05;y+=Math.sin(a)*u*.05;c.lineTo(x,y)}c.stroke()}c.restore();
 // shards breaking off the hem and swirling
 for(let i=0;i<16;i++){const a=i*.9+now/700,r=u*(.18+.1*(i%3)),x=fx+Math.cos(a)*r+back*u*.1,y=fy-u*.05+Math.sin(a)*r*.25;c.fillStyle='#1a1d24';c.save();c.translate(x,y);c.rotate(a);c.fillRect(-u*.012,-u*.03,u*.024,u*.06);c.strokeStyle='rgba(170,230,255,.6)';c.lineWidth=u*.002;c.strokeRect(-u*.012,-u*.03,u*.024,u*.06);c.restore()}c.restore()};
setTimeout(()=>{if(window.__G)Object.assign(window.__G,{bxOuter,bxGal,goBx,bxSt,BXT,openBx})},0);
