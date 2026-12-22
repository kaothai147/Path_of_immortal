
// ═════════════ แดนดาราจักร · the Galactic Realm beyond the outer realm, realms 22-26 (ผสานเต๋า … สรรสร้าง),
// มหาวิถีเต๋า (one Grand Dao to 100), วิถีสวรรค์ (9 heavens), ร่างสวรรค์ (heavenly body), created stars and the hidden Origin star
OT.push({n:'ดาวโกลาหล',d:`ผู้บำเพ็ญถึง${REALM[25].n} สำนักแข็งแกร่งยิ่ง หรือมหาอสูรครองดาว`,mul:25,top:Lof(25,9),fm:2.2,bon:.7,need:10,gL:Lof(25,6),zL:Lof(23,1),col:['#ff4a8a','#9a3aff','#ff7a2a']},
 {n:'ดาวต้นกำเนิด',d:'ทุกสิ่งบนดาวนี้ล้วนระดับสรรสร้าง',mul:100,top:Lof(26,9),fm:3,bon:1.2,need:0,gL:Lof(26,9),zL:Lof(26,3),col:['#fff7d8']});
SWL.push([190,225],[226,234]);
FOE.origin=[{n:'อสูรต้นกำเนิด',sp:'ape',pal:['#fff7d8','#c8a040'],hp:2,at:1.5,df:1.5},{n:'มังกรต้นกำเนิด',sp:'snake',pal:['#ffffff','#e8c060'],hp:1.8,at:1.6,df:1.4},{n:'หงส์ต้นกำเนิด',sp:'bird',pal:['#fff0c0','#ff9a40'],hp:1.4,at:1.8,df:1.1,rng:1},{n:'กิเลนต้นกำเนิด',sp:'wolf',pal:['#f8f0ff','#9a7aff'],hp:1.7,at:1.6,df:1.4}];
ARRT.push('ดาราจักร','สรรสร้าง');for(const[i,m]of[[12,60],[13,70],[14,80],[15,88],[16,94],[17,100]])ARRG.push({m,t:Math.floor(i/3),n:`${ARRT[Math.floor(i/3)]} ${['ขั้นต้น','ขั้นกลาง','ขั้นสูง'][i%3]}`});
const GAL_R=21,GD_R=23,HW_R=24,HB_R=25,CS_R=26,GAM=[2,4,8,15,25,40,70,100];
const GT=[{n:'ดาราจักรเริ่มต้น',req:22,c:'#9fb4ff',tl:[0,0,1,1,2,2,3,3,4,5,5],zL:Lof(21,5),fm:1.5},{n:'ดาราจักรขั้นกลาง',req:24,c:'#c39bff',tl:[1,2,3,3,4,4,5,5,6],zL:Lof(23,1),fm:2},
 {n:'ดาราจักรขั้นสูง',req:25,c:'#ff9ad6',tl:[3,4,4,5,5,6,6],zL:Lof(24,5),fm:2.5},{n:'ดาราจักรโกลาหล',req:26,c:'#ff4a6a',tl:[4,5,6,6,6,6],zL:Lof(25,5),fm:3}];
const GXW=480,GXH=330,GXN=46,GSW=220,GSH=160;
const galOpen=()=>S.p.r>GAL_R||S.p.r===GAL_R&&S.p.s>=STG;
function mkGal(id,t,x,y){const g={id,name:'ดาราจักร'+nm2(),t,x:Math.round(x),y:Math.round(y),fused:0,stars:[]},n=13+Math.floor(rand()*6)+t*2,pts=[];
 for(let k=0;pts.length<n&&k<3000;k++){const px=24+rand()*(GSW-40),py=12+rand()*(GSH-24);if(pts.every(p=>hyp(p.x-px,p.y-py)>13)&&hyp(px-16,py-GSH/2)>16)pts.push({x:Math.round(px),y:Math.round(py)})}
 pts.forEach((p,j)=>{const st=GT[t].tl[Math.floor(rand()*GT[t].tl.length)],kind=st===6&&rand()<.45?'demon':'norm';g.stars.push({id:g.id+'_'+j,gal:g.id,name:(kind==='demon'?'ดาวมาร':'ดาว')+nm2(),t:st,kind,x:p.x,y:p.y,cs:(rand()*1e9)|0,col:OT[st].col[Math.floor(rand()*OT[st].col.length)],rad:2+rand()*1.5+st*.15,lord:0,own:0,hday:0,sects:[]})});
 const nm=g.stars.filter(s=>s.kind==='norm');for(let k=0;k<2+t&&nm.length>2;k++){const s=nm.splice(Math.floor(rand()*nm.length),1)[0];s.kind='arr';s.name='ดาวค่ายกล'+nm2()}return g}
// adds galaxies until the realm holds GXN of them; farther from our galaxy = higher tier
function addGals(gals){const o=gals[0],ps=[];for(let k=0;ps.length+gals.length<GXN&&k<20000;k++){const x=26+rand()*(GXW-46),y=18+rand()*(GXH-36);if(gals.every(g=>hyp(g.x-x,g.y-y)>30)&&ps.every(g=>hyp(g.x-x,g.y-y)>30))ps.push({x,y})}
 ps.sort((a,b)=>hyp(a.x-o.x,a.y-o.y)-hyp(b.x-o.x,b.y-o.y));let n=0;for(const g of gals)n=Math.max(n,+g.id.slice(1));
 ps.forEach((p,i)=>{const q=i/ps.length,t=q<.32?0:q<.6?1:q<.82?2:3;gals.push(mkGal('x'+(++n),rand()<.12?Math.min(3,t+1):t,p.x,p.y))});return ps.length}
function genGX(){if(S.GX){if(S.GX.gals.length<GXN){const old=seed;seed=(S.seed*13+917)|0;const k=addGals(S.GX.gals);seed=old;galReg();if(k)log(`ม่านดาวเปิดออก ดาราจักรใหม่ปรากฏอีก ${k} แห่ง`,'gold')}return S.GX}
 const old=seed;seed=(S.seed*7+4111)|0;const gals=[{id:'x0',name:'ดาราจักรของเรา',t:0,x:34,y:GXH/2,our:1,fused:0}];addGals(gals);
 const cand=gals.slice(1),og=cand[Math.floor(rand()*cand.length)],os=og.stars.filter(s=>s.kind==='norm'),ost=os[Math.floor(rand()*os.length)]||og.stars[0];
 S.GX={gals,oh:{gal:og.id,star:ost.id,found:0,fused:0},ostar:{id:'o0',name:'ดาวต้นกำเนิด',t:7,kind:'origin',x:0,y:0,cs:(rand()*1e9)|0,col:'#fff7d8',rad:4,lord:0,own:0,hday:0,sects:[]},ourFused:0};
 seed=old;log('ทะลุขอบแดนนอก ดาราจักรนับไม่ถ้วนปรากฏต่อหน้า แดนนอกที่ท่านรู้จักเป็นเพียงดาราจักรระดับต้นแห่งหนึ่งเท่านั้น','gold');return S.GX}
const galById=id=>S.GX&&S.GX.gals.find(g=>g.id===id);
function galFind(id){if(!S)return null;if(S.cst){const c=S.cst.find(c=>c.id===id);if(c)return c}if(!S.GX)return null;if(id==='o0')return S.GX.ostar;const m=/^(x\d+)_/.exec(id);if(!m)return null;const g=galById(m[1]);return g&&g.stars?g.stars.find(s=>s.id===id):null}
function galReg(){if(!S)return;if(S.GX){for(const g of S.GX.gals)if(g.stars)for(const s of g.stars){regStar(s);regStar(iStar(s))}regStar(S.GX.ostar);regStar(iStar(S.GX.ostar))}if(S.cst)for(const c of S.cst)regStar(iStar(c))}
// ── galaxy map and galaxy space scenes
const GSPR={};
function galSpr(g){if(GSPR[g.id])return GSPR[g.id];const N=512,C=N/2,cv=document.createElement('canvas');cv.width=cv.height=N;const c=cv.getContext('2d');
 let sd=(g.x*7919+g.y*131+g.t*17+(g.our?5:0))|0;const rr=()=>{sd=(sd*1103515245+12345)&0x7fffffff;return sd/0x7fffffff},gs=()=>(rr()+rr()+rr()-1.5)/1.5;
 const tc=hexRGB(g.our?'#8fd0ff':GT[g.t].c),arms=g.our?2:[2,4,3,5][g.t]||2,wind=g.t===3?.32:.22+rr()*.08,bar=g.our||rr()<.35,Rm=C*.92;
 const rgba=(r,gg,b,a)=>`rgba(${r|0},${gg|0},${b|0},${a})`;c.globalCompositeOperation='lighter';
 // faint halo
 let gr=c.createRadialGradient(C,C,0,C,C,Rm);gr.addColorStop(0,rgba(tc[0],tc[1],tc[2],.22));gr.addColorStop(.45,rgba(tc[0]*.6,tc[1]*.6,tc[2]*.8,.08));gr.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=gr;c.fillRect(0,0,N,N);
 // arm point clouds: nebula puffs, then stars
 const armPt=(a,q)=>{const th=q*4.6,r=Rm*(.08+.9*q),an=a*6.283/arms+th*(1/wind)*.22+(bar?0:0);return[C+Math.cos(an)*r,C+Math.sin(an)*r,r]};
 for(let a=0;a<arms;a++){for(let i=0;i<260;i++){const q=Math.pow(rr(),.8),[x,y,r]=armPt(a,q),sp=10+r*.18,px=x+gs()*sp,py=y+gs()*sp,s=6+rr()*22*(1-q*.5);
   const m=q<.3?[255,220,170]:[tc[0]*.8+40,tc[1]*.7+30,tc[2]*.9+40];const g2=c.createRadialGradient(px,py,0,px,py,s);g2.addColorStop(0,rgba(m[0],m[1],m[2],.07*(1-q*.4)));g2.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g2;c.fillRect(px-s,py-s,s*2,s*2)}}
 for(let a=0;a<arms;a++)for(let i=0;i<1400;i++){const q=Math.pow(rr(),.9),[x,y,r]=armPt(a,q),sp=4+r*.12,px=x+gs()*sp,py=y+gs()*sp,b=rr();
   const m=q<.25?[255,235,200]:b<.15?[255,255,255]:[Math.min(255,tc[0]*.6+110),Math.min(255,tc[1]*.6+110),Math.min(255,tc[2]*.5+140)];c.fillStyle=rgba(m[0],m[1],m[2],.35+rr()*.6);const s=b<.04?2:1;c.fillRect(px,py,s,s)}
 // pink HII knots along arms
 for(let a=0;a<arms;a++)for(let i=0;i<14;i++){const q=.25+rr()*.7,[x,y,r]=armPt(a,q),px=x+gs()*6,py=y+gs()*6,s=3+rr()*5;const g2=c.createRadialGradient(px,py,0,px,py,s);g2.addColorStop(0,'rgba(255,170,220,.55)');g2.addColorStop(1,'rgba(255,60,140,0)');c.fillStyle=g2;c.fillRect(px-s,py-s,s*2,s*2)}
 // disc of background stars
 for(let i=0;i<900;i++){const r=Rm*Math.pow(rr(),1.6),an=rr()*6.283;c.fillStyle=rgba(220,225,255,.15+rr()*.35);c.fillRect(C+Math.cos(an)*r,C+Math.sin(an)*r,1,1)}
 // dust lanes (darken) slightly inside each arm
 c.globalCompositeOperation='source-over';for(let a=0;a<arms;a++)for(let i=0;i<180;i++){const q=.12+rr()*.6,[x,y,r]=armPt(a-.06,q),px=x+gs()*4,py=y+gs()*4,s=3+rr()*6;c.fillStyle=`rgba(8,4,14,${.10+rr()*.12})`;c.beginPath();c.arc(px,py,s,0,6.283);c.fill()}
 // bar + bulge
 c.globalCompositeOperation='lighter';if(bar){c.save();c.translate(C,C);c.rotate(rr()*3);gr=c.createRadialGradient(0,0,0,0,0,Rm*.22);gr.addColorStop(0,'rgba(255,230,180,.5)');gr.addColorStop(1,'rgba(255,200,120,0)');c.scale(1,.32);c.fillStyle=gr;c.beginPath();c.arc(0,0,Rm*.22,0,6.283);c.fill();c.restore()}
 gr=c.createRadialGradient(C,C,0,C,C,Rm*.2);gr.addColorStop(0,'rgba(255,255,245,1)');gr.addColorStop(.15,'rgba(255,236,190,.85)');gr.addColorStop(.5,g.t===3?'rgba(255,90,90,.3)':'rgba(255,200,140,.28)');gr.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=gr;c.fillRect(0,0,N,N);
 return GSPR[g.id]={cv,tilt:.42+rr()*.4,rot0:rr()*6.28,dir:rr()<.5?-1:1}}
function drawGal(o,t){const g=o.ref,X=sx(o.x),Y=sy(o.y),z=TZ(),R0=(7+g.t*1.8)*z,c=g.our?'#9fd8ff':GT[g.t].c;
 if(X<-R0*2||Y<-R0*2||X>ctx.canvas.width+R0*2||Y>ctx.canvas.height+R0*2)return;const G=galSpr(g);
 ctx.save();ctx.globalCompositeOperation='lighter';glowDot(X,Y,R0*1.5,c,.18);ctx.translate(X,Y);ctx.scale(1,G.tilt);ctx.rotate(G.rot0+t*.04*G.dir);ctx.globalAlpha=1;ctx.drawImage(G.cv,-R0,-R0,R0*2,R0*2);ctx.restore();
 ctx.save();ctx.globalCompositeOperation='lighter';const tw=.6+.4*Math.sin(t*2+g.x);glowDot(X,Y,z*(1.4+tw*.5),'#fff3d0',.9);
 if(g.t===3){for(let i=0;i<3;i++){const an=t*.7+i*2.1;glowDot(X+Math.cos(an)*R0*.55,Y+Math.sin(an)*R0*.55*G.tilt,z*.9,'#ff4a6a',.6)}}ctx.restore();
 label(`${g.fused?'✦ ':''}${g.name} · ${g.our?'ระดับต้น':GT[g.t].n}`,o.x,o.y-(7+g.t*1.8)*G.tilt-1.4,g.fused?'#7fe0a0':c,12,1)}
function galMapScene(){const G=genGX(),sc=mkScene('galaxy',GXW,GXH);sc.w='g';sc.name='แดนดาราจักร';sc.walk.fill(1);for(let x=0;x<GXW;x++){sc.walk[x]=0;sc.walk[(GXH-1)*GXW+x]=0}for(let y=0;y<GXH;y++){sc.walk[y*GXW]=0;sc.walk[y*GXW+GXW-1]=0}
 for(const g of G.gals)sc.objs.push({k:'gal',ref:g,x:g.x,y:g.y,r:4+g.t,mc:g.our?'#9fd8ff':GT[g.t].c,lab:`${g.name}`,use:o=>openGalInfo(o.ref),draw:drawGal});bakeSpace(sc);
 const c=sc.cv.getContext('2d');for(let i=0;i<14;i++){const x=Math.random()*sc.cv.width,y=Math.random()*sc.cv.height,r=200+Math.random()*400,gr=c.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,`rgba(${[[160,60,200],[60,90,200],[200,60,120]][i%3]},.18)`);gr.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=gr;c.fillRect(x-r,y-r,r*2,r*2)}return sc}
function goGalMap(pos){closeModal();if(!galOpen()){toast(`แดนดาราจักรเปิดเมื่อถึง${REALM[GAL_R].n} ขั้นเก้า`,'war');return}loading('แดนดาราจักร','กาแล็กซี่นับไม่ถ้วน',()=>{const sc=galMapScene(),G=S.GX,p=pos&&pos.x?nearWalk(sc,pos.x,pos.y):{x:G.gals[0].x+8,y:G.gals[0].y};setScene(sc,p.x,p.y);S.p.where={k:'galaxy',x:p.x,y:p.y};save()})}
function galSpaceScene(g){const sc=mkScene('gspace',GSW,GSH);sc.w='g';sc.gal=g;sc.name=g.name;sc.walk.fill(1);for(let x=0;x<GSW;x++){sc.walk[x]=0;sc.walk[(GSH-1)*GSW+x]=0}for(let y=0;y<GSH;y++){sc.walk[y*GSW]=0;sc.walk[y*GSW+GSW-1]=0}sc.spT=1;
 sc.objs.push({k:'ggate',x:16,y:GSH/2,r:2.2,mc:'#ffffff',lab:'ประตูสู่แดนดาราจักร',use:()=>goGalMap({x:g.x,y:g.y+6}),draw:(o,t)=>{drawSpr(portalSpr(),o.x,o.y+.4,1.4+.05*Math.sin(t*4));label('ประตูสู่แดนดาราจักร',o.x,o.y-1.6,'#ffe8a3',12,1)}});
 for(const s of g.stars)sc.objs.push({k:'ostar',ref:s,x:s.x,y:s.y,r:pR(s)+1.2,mc:s.own?'#7fe0a0':s.kind==='demon'?'#ff3a3a':s.kind==='arr'?'#7fe8d0':OT[s.t].col[0],lab:`ลงสู่${s.name}`,use:o=>openStarInfo(o.ref),draw:drawPlanet});
 bakeSpace(sc);{const c=sc.cv.getContext('2d'),G=galSpr(g),W=sc.cv.width,H=sc.cv.height,R=Math.max(W,H)*.75;c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.32;c.translate(W*.55,H*.5);c.scale(1,G.tilt*1.1);c.rotate(G.rot0);c.drawImage(G.cv,-R,-R,R*2,R*2);c.restore()}return sc}
function goGal(g,pos){if(!g)return;closeModal();if(g.our){goSpace(pos);return}loading(g.name,`${GT[g.t].n} · ดาว ${g.stars.length} ดวง`,()=>{const sc=galSpaceScene(g),p=pos&&pos.x?nearWalk(sc,pos.x,pos.y):{x:19,y:GSH/2+1};setScene(sc,p.x,p.y);S.p.where={k:'gspace',g:g.id,x:p.x,y:p.y};save()})}
function galBoot(wh){if(!wh)return false;if(wh.k==='galaxy'){goGalMap(wh);return true}if(wh.k==='gspace'){const g=galById(wh.g);if(g){goGal(g,wh);return true}goGalMap();return true}return false}
function galCount(g){const st=g.our?S.O.stars:g.stars;const c=[0,0,0,0,0,0,0];for(const s of st)c[s.t]++;return c}
function openGalInfo(g){const T=g.our?{n:'ระดับต้น',req:22,c:'#9fd8ff'}:GT[g.t],st=g.our?(S.O?S.O.stars:[]):g.stars,fused=g.our?S.GX.ourFused:g.fused,c=galCount(g);
 let h=headH('河',g.name,`${T.n} · ดาว ${st.length} ดวง`,T.c)+`<div class="card" style="padding:8px 10px"><div class="row"><span>ดาวโกลาหล</span><span class="k">${c[6]} ดวง</span></div><div class="row"><span>ดาวระดับสูงสุดในดาราจักร</span><span class="k">${OT[Math.max(...st.map(s=>s.t))].n}</span></div>`
  +(g.our?'':`<div class="row"><span>ดาวรังอสูร / ดาวค่ายกล</span><span class="k">${st.filter(s=>s.kind==='demon').length} / ${st.filter(s=>s.kind==='arr').length}</span></div>`)+`<div class="row"><span>สถานะ</span><span class="k">${fused?'✦ หลอมรวมเข้าโลกภายในแล้ว':'ยังไม่ถูกหลอม'}</span></div></div>`;
 h+=`<div class="acts"><button class="act" data-a="gal:${g.id}"><span class="g">入</span><span><b>เข้าสู่ดาราจักร</b><small>${g.our?'กลับสู่แดนนอก':'ห้วงดาวของดาราจักรนี้'}</small></span></button>`;
 if(!fused){const ok=S.p.r>=T.req;h+=`<button class="act ${ok?'hot':'dis'}" data-a="gfuse:${g.id}"><span class="g">融</span><span><b>หลอมดาราจักร</b><small>${ok?'ปราบผู้พิทักษ์แก่นดาราจักร แล้วดาวทั้งหมดจะเข้าสู่โลกภายใน':`ต้องถึงขอบเขต${REALM[T.req].n}`}</small></span></button>`}
 modal(h+'</div>')}
function galFuseGo(g){const T=g.our?{req:22,fm:1.5}:GT[g.t],L=Lof(T.req,9);goORift({kind:'gfuse',gal:g.id,L,fm:(T.fm||1.5)*1.8,t:5,cs:(g.x*7919+g.y)|0,id:'gf'+g.id,name:'แก่นแห่ง'+g.name})}
function galRiftClear(e,rf){SC.objs.push({k:'exit',...nearWalk(SC,e.x+1.5,e.y),r:1.3,portal:1});for(let i=0;i<6;i++)setTimeout(()=>{if(SC)sparks(PL.x,PL.y,'#fff7a8',30,1,5)},i*220);SHAKE=1;
 if(rf.kind==='gfuse'){const g=galById(rf.gal);if(g){if(g.our)S.GX.ourFused=1;else g.fused=1;banner('หลอมดาราจักร',`${g.name}หลอมรวมเข้าสู่โลกภายในแล้ว`,'#c8ffe8',3.4,1);log(`หลอมรวม${g.name}เข้าสู่โลกภายใน ดวงดาวทั้งหมดในดาราจักรกลายเป็นส่วนหนึ่งของท่าน`,'gold')}}
 else{S.GX.oh.fused=1;banner('หลอมดาวต้นกำเนิด','ดาวสรรสร้างพัฒนาสู่ระดับต้นกำเนิดได้ · โลกภายในมีดาวต้นกำเนิด','#fff7d8',3.6,1);log('หลอมรวมดาวต้นกำเนิดสำเร็จ พลังแห่งการสรรสร้างไหลเวียนทั่วโลกภายใน','gold');for(let i=0;i<3;i++)galLoot(10,1)}
 PS=pst();save()}
// ── galaxy-star extras: demon nests, training-array stars, the hidden rift to the Origin star, origin fusion
function swX(sc,s,D){const W0=WD[sc.w];if(W0&&W0.demon&&!D.dem){D.dem=1;for(const c of D.cities){c.demon=1;c.name=c.name.replace('เมือง','นครอสูร');c.lord.name='ราชาอสูร'+c.lord.name.split(' ').pop()}}
 if(s.inner)return;const P=D.plat;
 if(s.kind==='arr'){const a={x:P.x-7,y:P.y-3};sc.objs.push({k:'garr',ref:s,x:a.x,y:a.y,r:3.2,mc:'#7fe8d0',lab:s.ad?'ค่ายกลฝึกฝนดารา · นั่งสมาธิในวง':'ค่ายกลฝึกฝนดารา · มีอสูรเฝ้า',use:()=>openGArr(s,a),
  draw:(o,t)=>{const X=sx(o.x),Y=sy(o.y),z=TZ(),R0=6*z;ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=s.ad?.75:.35;ctx.strokeStyle='#7fe8d0';ctx.lineWidth=2;for(const k of[1,.8,.55,.3]){ctx.beginPath();ctx.ellipse(X,Y,R0*k,R0*k*.5,0,0,6.28);ctx.stroke()}
   ctx.fillStyle='#bff8ea';ctx.font=`700 ${Math.max(9,z*.8)}px serif`;ctx.textAlign='center';ctx.textBaseline='middle';const G='乾坤震巽坎離艮兌';for(let i=0;i<8;i++){const an=t*.3+i*.785;ctx.fillText(G[i],X+Math.cos(an)*R0*.9,Y+Math.sin(an)*R0*.45)}ctx.restore();label(`ค่ายกลดารา ×${GAM[s.t]}${s.ad?'':' · มีผู้เฝ้า'}`,o.x,o.y-3.6,'#7fe8d0',12,1)}})}
 const oh=S.GX&&S.GX.oh;if(oh&&s.id===oh.star&&D.cities.length){if(!D.orc){const c=D.cities[(s.cs>>>3)%D.cities.length],a=(s.cs%628)/100,p=nearWalk(sc,c.x+Math.cos(a)*24,c.y+Math.sin(a)*16);D.orc={x:p.x,y:p.y,city:c.name}}oh.city=D.orc.city;
  sc.objs.push({k:'ohide',x:D.orc.x,y:D.orc.y,r:2.6,lab:'รอยแยกมิติประหลาด',use:openOriginRift,draw:(o,t)=>{const d=hyp(PL.x-o.x,PL.y-o.y);if(d>22)return;drawGVortex(o,t,5,Math.min(1,(22-d)/8));if(d<9)label('รอยแยกมิติประหลาด',o.x,o.y-5.6,'#bfe8ff',12,1)}})}}
// ── the hidden rift: an ink-black vortex with tendrils, blue starlight and a white core
let VTX=null;
function vtxBlade(c,pts,w0){const L=[],Rr=[];for(let i=0;i<pts.length;i++){const p=pts[i],q=pts[Math.min(pts.length-1,i+1)],r=pts[Math.max(0,i-1)],dx=q[0]-r[0],dy=q[1]-r[1],l=Math.hypot(dx,dy)||1,w=w0*Math.sin(Math.PI*Math.min(1,(i+.5)/pts.length*1.15))*(1-i/pts.length*.7);L.push([p[0]-dy/l*w,p[1]+dx/l*w]);Rr.push([p[0]+dy/l*w,p[1]-dx/l*w])}
 c.beginPath();c.moveTo(L[0][0],L[0][1]);for(const p of L)c.lineTo(p[0],p[1]);for(let i=Rr.length-1;i>=0;i--)c.lineTo(Rr[i][0],Rr[i][1]);c.closePath();c.fill()}
function vtxSpr(){if(VTX)return VTX;const N=512,C=N/2;let sd=777;const rr=()=>{sd=(sd*1103515245+12345)&0x7fffffff;return sd/0x7fffffff};
 const mk=()=>{const cv=document.createElement('canvas');cv.width=cv.height=N;return cv};
 // A: luminous sky behind (nebula + stars), additive
 const A=mk(),a=A.getContext('2d');a.globalCompositeOperation='lighter';
 for(let i=0;i<220;i++){const an=rr()*6.283,r=C*(.35+rr()*.62),x=C+Math.cos(an)*r,y=C+Math.sin(an)*r,s=10+rr()*40,col=rr()<.6?[70,140,255]:rr()<.5?[150,110,255]:[90,230,255],g=a.createRadialGradient(x,y,0,x,y,s);g.addColorStop(0,`rgba(${col},.16)`);g.addColorStop(1,'rgba(0,0,0,0)');a.fillStyle=g;a.fillRect(x-s,y-s,s*2,s*2)}
 for(let i=0;i<1600;i++){const an=rr()*6.283,r=C*Math.pow(rr(),.6)*.98,x=C+Math.cos(an)*r,y=C+Math.sin(an)*r;a.fillStyle=`rgba(${rr()<.5?'200,230,255':'140,200,255'},${.3+rr()*.7})`;const s=rr()<.06?2:1;a.fillRect(x,y,s,s)}
 // B: ink tendrils spiralling into the eye
 const B=mk(),b=B.getContext('2d');b.fillStyle='#05060d';const arms=7;
 for(let k=0;k<arms;k++){const a0=k*6.283/arms+rr()*.4;for(let layer=0;layer<3;layer++){const pts=[],off=(layer-1)*.12,len=.55+rr()*.4;for(let i=0;i<=40;i++){const q=i/40,r=C*(.08+q*len*.9),an=a0+off+q*3.2;pts.push([C+Math.cos(an)*r,C+Math.sin(an)*r])}
  b.globalAlpha=.55+rr()*.4;vtxBlade(b,pts.reverse(),C*(.07+rr()*.06))}
  // claws curling off the outer ends
  for(let j=0;j<3;j++){const st=a0+3.2*(.6+rr()*.35),r0=C*(.5+rr()*.4),pts=[],cl=(rr()<.5?1:-1)*(1.2+rr());for(let i=0;i<=18;i++){const q=i/18,an=st+q*cl*.5,r=r0+q*C*.25;pts.push([C+Math.cos(an)*r+Math.cos(st+1.57)*q*q*C*.15*cl,C+Math.sin(an)*r+Math.sin(st+1.57)*q*q*C*.15*cl])}b.globalAlpha=.85;vtxBlade(b,pts,C*(.015+rr()*.02))}}
 // dark eye rings with teal rims
 b.globalAlpha=1;let g=b.createRadialGradient(C,C,C*.05,C,C,C*.42);g.addColorStop(0,'rgba(3,10,16,0)');g.addColorStop(.25,'rgba(4,14,20,.92)');g.addColorStop(.8,'rgba(6,10,20,.85)');g.addColorStop(1,'rgba(6,8,16,0)');b.fillStyle=g;b.beginPath();b.arc(C,C,C*.42,0,6.283);b.fill();
 for(let i=0;i<26;i++){const r=C*(.1+rr()*.32),s0=rr()*6.283;b.strokeStyle=rr()<.6?`rgba(60,200,200,${.25+rr()*.35})`:`rgba(120,170,255,${.2+rr()*.3})`;b.lineWidth=.8+rr()*2;b.beginPath();b.arc(C,C,r,s0,s0+.6+rr()*2.2);b.stroke()}
 for(let i=0;i<180;i++){const an=rr()*6.283,r=C*(.1+rr()*.8);b.fillStyle=`rgba(${rr()<.5?'90,230,255':'180,220,255'},${.4+rr()*.6})`;b.fillRect(C+Math.cos(an)*r,C+Math.sin(an)*r,1.5,1.5)}
 return VTX={A,B}}
function drawGVortex(o,t,R0,al){const X=sx(o.x),Y=sy(o.y),z=TZ(),R=R0*z,V=vtxSpr();ctx.save();ctx.globalAlpha=al;ctx.translate(X,Y);
 {let g=ctx.createRadialGradient(0,0,0,0,0,R*2.6);g.addColorStop(0,'rgba(10,12,40,.97)');g.addColorStop(.42,'rgba(14,16,52,.9)');g.addColorStop(.62,'rgba(20,24,70,.45)');g.addColorStop(1,'rgba(10,10,40,0)');ctx.fillStyle=g;ctx.fillRect(-R*2.6,-R*2.6,R*5.2,R*5.2)}
 ctx.globalCompositeOperation='lighter';ctx.save();ctx.rotate(t*.05);ctx.drawImage(V.A,-R*1.5,-R*1.5,R*3,R*3);ctx.restore();
 ctx.globalCompositeOperation='source-over';ctx.save();ctx.rotate(-t*.22);ctx.drawImage(V.B,-R,-R,R*2,R*2);ctx.restore();ctx.save();ctx.rotate(-t*.5+1.3);ctx.globalAlpha=al*.75;ctx.drawImage(V.B,-R*.55,-R*.55,R*1.1,R*1.1);ctx.restore();
 ctx.globalAlpha=al;ctx.globalCompositeOperation='lighter';const pu=.85+.15*Math.sin(t*3);let g=ctx.createRadialGradient(0,0,0,0,0,R*.32*pu);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.18,'rgba(190,240,255,.9)');g.addColorStop(.5,'rgba(60,150,255,.3)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(-R,-R,R*2,R*2);
 // motes drawn inward along the spiral
 for(let i=0;i<40;i++){const ph=(t*.25+i*.137)%1,an=i*2.4-ph*5,r=R*(1.1-ph)*1.05;ctx.globalAlpha=al*ph*.9;ctx.fillStyle=i%3?'#9fe8ff':'#ffffff';const s=Math.max(1,z*.18*(1.2-ph));ctx.fillRect(Math.cos(an)*r-s/2,Math.sin(an)*r-s/2,s,s)}
 ctx.restore()}
function openGArr(s,a){if(!s.ad){modal(headH('陣','ค่ายกลฝึกฝนดารา',`${s.name} · ×${GAM[s.t]} ทุกการฝึกฝน`,'#2a7a6a')+`<p>ค่ายกลยักษ์ที่เร่งทั้งปราณ กฎธาตุ เต๋า มหาวิถีเต๋า และวิถีสวรรค์ ×${GAM[s.t]} แต่มีอสูรเฝ้าค่ายกลระดับ <b style="color:${rCol(rsOf(OT[s.t].top)[0])}">${rName(...rsOf(OT[s.t].top))}</b></p><button class="go" style="background:#7a1020" data-a="garrf:${s.id}">ท้าอสูรเฝ้าค่ายกล</button>`);return}
 modal(headH('陣','ค่ายกลฝึกฝนดารา',s.name,'#2a7a6a')+`<p>นั่งสมาธิภายในวงค่ายกล (รัศมี 6 ช่อง) ทุกการฝึกฝน ×${GAM[s.t]}</p><button class="go" data-a="medhere">นั่งบำเพ็ญที่นี่</button>`)}
function garrFight(s){closeModal();const o=SC.objs.find(o=>o.k==='garr');if(!o||s.ad||SC.foes.some(e=>e.garr&&!e.dead))return;const T=OT[s.t],L=Math.min(MAXR*STG,T.top+2),nm='อสูรเฝ้าค่ายกล'+nm2();
 const b=oFoe(L,T.fm*2.4,o.x,o.y+2,{boss:1,aggro:1,name:nm,T:{n:nm,sp:'snake',pal:['#7fe8d0','#1a4a5a'],hp:1.8,at:1.3,df:1.4}});b.garr=1;b.okill=()=>{s.ad=1;banner('ค่ายกลดาราเปิดแล้ว',`นั่งสมาธิในวง ทุกการฝึกฝน ×${GAM[s.t]}`,'#7fe8d0',2.6,1);save()};SC.foes.push(b);
 for(let k=0;k<4;k++){const p=nearWalk(SC,o.x+(R()-.5)*8,o.y+(R()-.5)*5),e=oFoe(L-ri(4,10),T.fm*1.4,p.x,p.y,{aggro:1});e.garr=1;SC.foes.push(e)}banner('อสูรเฝ้าค่ายกลตื่นขึ้น',nm,'#ff6a4a',2,1,1)}
function garrMul(){if(!SC||!PL.med||SC.kind!=='world')return 1;const s=curStar();if(!s||s.kind!=='arr'||!s.ad||s.inner&&!s.src)return 1;const o=SC.objs.find(o=>o.k==='garr');return o&&hyp(PL.x-o.x,PL.y-o.y)<6?GAM[s.t]:1}
function demonCity(sc,st){const W0=WD[st.w],L=st.lord?Lof(st.lord.r,st.lord.s):W0.L1;sc.npcs=[];const pool=FOE[st.w].filter(f=>!f.hum);
 for(let i=0;i<10;i++){const p=nearWalk(sc,sc.W/2+(R()-.5)*16,sc.H/2+(R()-.5)*12),T=pick(pool),e=mkFoe(Math.max(1,L-ri(3,12)),st.w,p.x,p.y,{aggro:1,T,name:T.n+'แห่ง'+st.name.replace('นครอสูร','')});SC.foes.push(e)}
 const p=nearWalk(sc,sc.W/2,sc.H/2-4),K={n:st.lord.name,sp:'ape',pal:['#ff3a5a','#3a0a1a'],hp:2,at:1.4,df:1.3},b=mkFoe(L,st.w,p.x,p.y,{lord:1,aggro:1,T:K,name:st.lord.name});b.okill=()=>{takeOver(st);banner(`ยึด${st.name}`,'ราชาอสูรสิ้นชีพ อสูรทั้งนครยอมศิโรราบ','#ff9a6a',2.6,1);save()};SC.foes.push(b);
 banner(st.name,'อสูรทั้งนครพุ่งเข้าโจมตี!','#ff3a3a',2.4,1,1);shake(6)}
function openOriginRift(){const oh=S.GX.oh;modal(headH('源','รอยแยกมิติประหลาด','ปลายทางเปล่งแสงแห่งการสรรสร้าง','#b09040')+`<p>เบื้องหลังรอยแยกคือ<b>ดาวต้นกำเนิด</b> ทุกสิ่งในนั้นล้วนระดับ${REALM[26].n} ทั้งคัมภีร์ วัสดุ และอสูรต้นกำเนิด อันตรายยิ่งนัก</p><button class="go" data-a="orgo">ก้าวเข้าสู่รอยแยก</button>`);if(!oh.found){oh.found=1;log('ค้นพบรอยแยกมิติที่ซ่อนดาวต้นกำเนิด!','gold');save()}}
function galPlatH(s){let h='';if(s.kind==='origin'){const oh=S.GX.oh;h+=oh.fused?'<p class="note">✦ ท่านหลอมรวมดาวต้นกำเนิดแล้ว</p>':`<h3>หลอมดาวต้นกำเนิด</h3><p class="note">ปราบผู้พิทักษ์ต้นกำเนิด แล้วดาวสรรสร้างของท่านจะพัฒนาถึงระดับต้นกำเนิดได้ และโลกภายในจะมีดาวต้นกำเนิดหนึ่งดวง</p><button class="go ${S.p.r>=CS_R?'':'dis'}" data-a="ofuse">${S.p.r>=CS_R?'ท้าผู้พิทักษ์ต้นกำเนิด':`ต้องถึง${REALM[CS_R].n}`}</button>`}
 if(s.kind==='arr')h+=`<p class="note">ดาวนี้มีค่ายกลฝึกฝนดารา ×${GAM[s.t]} อยู่ใกล้ประตูห้วงดาว${s.ad?'':' (ต้องปราบอสูรเฝ้าก่อน)'}</p>`;if(s.kind==='demon')h+=`<p class="note">ดาวนี้มหาอสูรครองอยู่ ทุกนครคือนครอสูร เข้าไปจะถูกโจมตีทันที สังหารราชาอสูรเพื่อยึดนคร</p>`;return h}
function galGateH(){if(!galOpen())return S.p.r>=GAL_R-1?`<p class="note">ถึง${REALM[GAL_R].n} ขั้นเก้า จะออกจากแดนนอกสู่แดนดาราจักรได้</p>`:'';return`<button class="go" data-a="ggo" style="background:#4a2a8a;color:#fff">ออกจากแดนนอก · สู่แดนดาราจักร</button>`}
// only stars whose strongest cultivators reach ผสานเต๋า (chaos / origin tier) know of the hidden rift
function galRumor(st){if(!S.GX)return null;const cs=curStar(),oh=S.GX.oh;
 // on the rift's own star (any tier) the locals only know of a strange, deadly rift nearby
 if(cs&&cs.id===oh.star&&!cs.inner){if(R()>.5)return null;const D=S.W[SC.w],o=D&&D.orc;const wh=o&&st?`ทาง${dirTH(o.x-st.x,o.y-st.y)} ห่างไปราว ${Math.round(hyp(o.x-st.x,o.y-st.y))} ลี้`:'ไม่ไกลจากที่นี่';
  return pick([`ชาวบ้านเตือนกันว่า${wh} มีรอยแยกประหลาดลอยอยู่กลางอากาศ ใครเข้าใกล้ล้วนไม่ได้กลับมา`,`นักล่าอสูรเล่าว่าเห็นแสงสีขาวทองวูบวาบ${wh} แรงกดดันจากรอยแยกนั้นทำให้เขาขาสั่นจนเดินไม่ได้`,`มีรอยแยกมิติอันตรายยิ่งอยู่${wh} อย่าได้ไปเยือนเด็ดขาด แม้แต่ผู้อาวุโสยังไม่กล้าเข้าใกล้`])}
 if(S.p.r<GAL_R)return null;if(!cs||OT[cs.t].top<Lof(GAL_R+1,1)||R()>.35)return null;if(oh.fused)return null;const g=galById(oh.gal),s=galFind(oh.star);if(!g||!s)return null;
 return pick([`เคยได้ยินตำนานว่าใน${g.name} มีดาวดวงหนึ่งชื่อ${s.name} ซ่อนรอยแยกมิติที่นำไปสู่ดาวต้นกำเนิด`,`นักเดินทางคนหนึ่งเมาแล้วพูดว่า บน${s.name}${oh.city?` ไม่ไกลจาก${oh.city}`:''} มีแสงประหลาดวูบวาบในอากาศ`,`ว่ากันว่าผู้ใดเจอรอยแยกบน${s.name}แห่ง${g.name} จะได้พบของระดับสรรสร้าง`])}
// ── loot from galaxy content
function galLoot(g,n){const got=[];for(let i=0;i<n;i++){const r=R();if(r<.35){const it=mkItem(g);it.val=itVal(g,pr());S.inv.push(it);got.push(`${it.n} [${GRD[g].n}]`)}else if(r<.6){const t=mkTech(g,pick(TTK.filter(k=>TT[k].x3)));learnTech(t);got.push(`วิชา${techName(t)} [${GRD[g].n}]`)}else if(r<.8){const c=pick(ARTCK),a=learnArt(mkArt(g,c));got.push(`${artName(a)} [${GRD[g].n}]`)}else{const k=R()<.5?'o':'h',m=ri(2,5);addMat(k,g,m);got.push(`${matName(k,g)} ×${m}`)}}
 if(got.length){log(`ได้รับ ${got.join(', ')}`,'gold');toast(got[0],'gold')}buildSkbar();return got}
function galKill(e){if(!S||!SC)return;if(S.p.r>=HW_R)hwGain(e.boss||e.lord||e.king?'boss':'kill',1);const s=curStar();if(!s||s.inner)return;
 if(s.t>=7){if(R()<.08)addMat(R()<.5?'o':'h',10,ri(1,3));if(R()<.012||e.boss)galLoot(10,e.boss?3:1)}else if(s.t>=6){if(R()<.05)addMat(R()<.5?'o':'h',9,ri(1,2));if(R()<.006||e.boss||e.lord)galLoot(9,e.boss||e.lord?2:1)}}
// ── realm requirements and stat multipliers
function brkReq(){const p=S.p;if(p.r>=GAL_R&&!(SC&&(SC.kind==='galaxy'||SC.kind==='gspace'||(curStar()&&curStar().gal)||curStar()&&curStar().kind==='origin')))return`ขอบเขต${REALM[p.r+1].n}ต้องทะลวงในแดนดาราจักรเท่านั้น`;
 if(p.r===GD_R&&gdLv()<100)return`ต้องฝึกมหาวิถีเต๋าให้ถึงระดับ 100 ก่อน (ตอนนี้ ${gdLv()})`;return null}
function xMul(k){if(!S)return 1;const gd=gdLv(),hw=S.hw?S.hw.lv:0;if(k)return(1+gd*.03)*(1+hw*.3);return(1+gd*.02)*(1+hw*.35)*(hbOn()?2.5+.25*hw:1)}
// ── มหาวิถีเต๋า: all laws and Dao paths become one Grand Dao (from realm 23), trained to 100
const gdLv=()=>S&&S.dao&&S.dao.grand?S.dao.grand.lv:0,gdNeed=lv=>daoNeed(lv)*40;
function grandXp(n){if(S.p.r<GD_R)return;const D=daoOf(),G=D.grand||(D.grand={lv:0,xp:0});if(G.lv>=100)return;G.xp+=n*xRate()*(isAll()?10:1);let up=0;while(G.lv<100&&G.xp>=gdNeed(G.lv+1)){G.xp-=gdNeed(G.lv+1);G.lv++;up=1}
 if(up){toast(`มหาวิถีเต๋า ระดับ ${G.lv}`,'gold');if(G.lv%10===0||G.lv===100){banner('มหาวิถีเต๋า',`ระดับ ${G.lv}${G.lv>=100?' · บรรลุสูงสุด':''}`,'#ffe27a',2.4,1);log(`มหาวิถีเต๋าก้าวสู่ระดับ ${G.lv}`,'gold')}PS=pst();dirty=1}}
const xRate=()=>{const s=curStar();return(s?OT[s.t].mul:1)*garrMul()};
function grandPanel(){if(S.p.r<GD_R)return S.p.r>=GAL_R?`<h3>มหาวิถีเต๋า</h3><p class="sub">ถึงขอบเขต${REALM[GD_R].n} กฎและเต๋าทั้งหมดจะรวมเป็นหนึ่ง</p>`:'';const D=daoOf(),G=D.grand||{lv:0,xp:0},f=G.lv>=100?1:G.xp/gdNeed(G.lv+1);
 return`<h3>มหาวิถีเต๋า <small style="color:var(--muted)">พลังทุกด้าน +${G.lv*2}% · บำเพ็ญ +${G.lv*3}%</small></h3><p class="note">กฎและเต๋าทุกสายหลอมรวมเป็นวิถีเดียว ฝึกให้ถึงระดับ 100 จึงทะลวงสู่${REALM[GD_R+1].n}ได้</p><div class="daog"><button class="dao ${D.focus==='grand'?'hot':''}" data-a="gdao" style="--c:#ffe27a;grid-column:1/-1"><b>มหาวิถีเต๋า</b><span>ระดับ ${G.lv}/100${D.focus==='grand'?' · กำลังหยั่งรู้':''}</span><i><u style="width:${Math.round(f*100)}%"></u></i></button></div>`}
// ── วิถีสวรรค์: nine heavens, each ten times further than the last; grows from everything you do (from realm 24)
const HWN=['สวรรค์ชั้นหนึ่ง','สวรรค์ชั้นสอง','สวรรค์ชั้นสาม','สวรรค์ชั้นสี่','สวรรค์ชั้นห้า','สวรรค์ชั้นหก','สวรรค์ชั้นเจ็ด','สวรรค์ชั้นแปด','สวรรค์ชั้นเก้า'];
const hwNeed=lv=>1e5*Math.pow(10,lv);
function hwGain(src,n){if(!S||S.p.r<HW_R)return;const H=S.hw||(S.hw={lv:0,xp:0});if(H.lv>=9)return;const base={gather:40,kill:60,boss:5000,med:500,idle:20}[src]||0;H.xp+=base*n*(src==='med'||src==='idle'?xRate():1)*(1+S.p.s*.05)*(isAll()?10:1);
 let up=0;while(H.lv<9&&H.xp>=hwNeed(H.lv)){H.xp-=hwNeed(H.lv);H.lv++;up=1}if(up){banner('วิถีสวรรค์',HWN[H.lv-1],'#fff1b8',2.8,1);log(`บรรลุวิถีสวรรค์ ${HWN[H.lv-1]} · พลังทุกด้านเพิ่มขึ้น`,'gold');PS=pst();if(SC)pillar(PL.x,PL.y,'#fff1b8',1.6,.8);dirty=1}}
function hwPanel(){if(S.p.r<HW_R)return'';const H=S.hw||{lv:0,xp:0},f=H.lv>=9?1:H.xp/hwNeed(H.lv);return`<h3>วิถีสวรรค์ <small style="color:var(--muted)">${H.lv?HWN[H.lv-1]:'ยังไม่บรรลุ'} · พลัง +${H.lv*35}%</small></h3><p class="note">ค่าวิถีสวรรค์ได้จากทุกสิ่ง: นั่งสมาธิ อยู่เฉย ๆ สังหารศัตรู สังหารบอส และเก็บวัตถุดิบ · ชั้นถัดไปไกลกว่าเดิมสิบเท่า · ไม่จำเป็นต้องครบเก้าชั้นเพื่อทะลวง</p>
 <div class="bar" style="grid-template-columns:1fr auto"><div class="t"><i style="width:${Math.round(f*100)}%;background:#fff1b8"></i></div><b>${H.lv>=9?'สูงสุด':`${nf(H.xp)}/${nf(hwNeed(H.lv))}`}</b></div>`}
// ── ร่างสวรรค์: the heavenly body (from realm 25). The player toggles it; foes of that realm wake it when they fight, bosses always wear it
const HB_T=20,HB_CD=60;const hbOn=()=>!!(S&&S.p.hbT>S.t);
function hbody(){if(S.p.r<HB_R)return;if(hbOn())return;if((S.p.hbCd||0)>S.t){toast(`ร่างสวรรค์พร้อมในอีก ${Math.ceil(S.p.hbCd-S.t)} วินาที`,'war');return}S.p.hbT=S.t+HB_T;S.p.hbCd=S.t+HB_CD;PS=pst();
 banner('ร่างสวรรค์','พลังแห่งสวรรค์ห่อหุ้มกาย','#ffe27a',2,1);pillar(PL.x,PL.y,'#ffe27a',1.2,.9);shock(PL.x,PL.y,'#ffe27a',5,.7,0,10);sparks(PL.x,PL.y,'#fff1b8',40,1,5);shake(6);hbAura(PL,'#9a7aff',HB_T)}
function hbAura(e,c,T){fxAdd({layer:'a',T,x:e.x,y:e.y,upd(f){f.x=e.x;f.y=e.y;if(e.dead)f.t=f.T},draw(f,p,t){const X=sx(f.x),Y=sy(f.y),z=TZ();ctx.save();ctx.globalCompositeOperation='lighter';glowDot(X,Y-z*.6,z*2.4,c,.35+.1*Math.sin(t*6));ctx.strokeStyle=c;ctx.globalAlpha=.6;ctx.lineWidth=2;
 for(let i=0;i<6;i++){const an=t*2+i*1.047;ctx.beginPath();ctx.moveTo(X+Math.cos(an)*z*.6,Y-z*.4);ctx.lineTo(X+Math.cos(an)*z*1.1,Y-z*(1.6+.4*Math.sin(t*5+i)));ctx.stroke()}ctx.restore()}})}
function foeHB(e){if(e.hb)return;e.hb=1;e.hp*=1.8;e.mhp*=1.8;e.atk*=1.8;e.def*=1.4;hbAura(e,'#ffcf5a',600);floatTxt(e.x,e.y-1.2,'ร่างสวรรค์!','#ffe27a')}
// ── created stars (realm 26): up to three, grown from the lowest tier to โกลาหล, and to ต้นกำเนิด once the Origin star is fused
function cstarMax(){return S.GX&&S.GX.oh.fused?7:6}
const cstarCost=t=>Math.round(2000*V(Math.min(MAXR,S.p.r))*Math.pow(5,t));
function cstarMake(){if(S.p.r<CS_R)return;S.cst=S.cst||[];if(S.cst.length>=3)return;const i=S.cst.length;S.cst.push({id:'c'+i,name:'ดาว'+nm2()+'สรรสร้าง',t:0,kind:'made',x:0,y:0,cs:ri(1,1e9),col:pick(['#9fd8ff','#ffd27a','#c39bff','#7fe8a0','#ff9ad6']),rad:3,lord:1,own:1,hday:0,sects:[]});
 banner('สรรสร้างดวงดาว',S.cst[i].name,'#fffdf2',2.8,1);log(`สร้าง${S.cst[i].name}ขึ้นในโลกภายใน`,'gold');save();if(inIW())goInner(1)}
function cstarUp(id){const c=S.cst&&S.cst.find(c=>c.id===id);if(!c||c.t>=cstarMax())return;const k=cstarCost(c.t);if(!pay({s:k}))return;c.t++;c.col=OT[c.t].col[0];if(c.t>=6)c.col=c.t>=7?'#fff7d8':'#ff6aa8';
 banner('พัฒนาดวงดาว',`${c.name} · ${OT[c.t].n}`,'#fffdf2',2.6,1);log(`${c.name}พัฒนาเป็น${OT[c.t].n} · บำเพ็ญบนดาว ×${OT[c.t].mul}`,'gold');save();closeModal()}
function cstarH(s){const c=s.src&&S.cst&&S.cst.includes(s.src)?s.src:null;if(!c)return'';const mx=cstarMax();return`<h3>พัฒนาดาวสรรสร้าง</h3><p>${OT[c.t].n} · บำเพ็ญ ×${OT[c.t].mul}</p>`+(c.t<mx?`<button class="go" data-a="cup:${c.id}">พัฒนาเป็น${OT[c.t+1].n} ${costH({s:cstarCost(c.t)})}</button>`:`<p class="note">${c.t>=7?'ถึงระดับต้นกำเนิดแล้ว':'ต้องหลอมดาวต้นกำเนิดก่อนจึงพัฒนาต่อได้'}</p>`)+'<p class="note">ลงดาวอีกครั้งหลังพัฒนา ผืนดาวจะถูกสร้างใหม่ตามระดับ</p>'}
// ── the inner world as a galaxy realm: fused galaxies appear as swirls inside, each holding inner twins of all its stars
function iwStarList(){const L=S.GX&&S.GX.ourFused?S.O.stars.slice():S.O.stars.filter(s=>s.lord);if(S.GX&&S.GX.oh.fused)L.push(S.GX.ostar);if(S.cst)L.push(...S.cst);return L}
function iwGalObjs(sc,pts){if(!S.GX)return;const gs=S.GX.gals.filter(g=>!g.our&&g.fused);gs.forEach((g,i)=>{const a=i*1.3+.4,d=72+(i%3)*10,x=clamp(IOW/2+Math.cos(a)*d*1.2,14,IOW-14),y=clamp(IOH/2+Math.sin(a)*d*.75,12,IOH-12);
  sc.objs.push({k:'igal',ref:g,x,y,r:5,mc:GT[g.t].c,lab:`เข้าสู่${g.name}ภายใน`,use:()=>goIGal(g),draw:drawGal})})}
function goIGal(g,pos){closeModal();loading(g.name+'ภายใน','ดาราจักรในโลกภายในของท่าน',()=>{const sc=mkScene('inner',GSW,GSH);sc.ispace=1;sc.igal=g.id;sc.w='IW';sc.name=g.name+'ภายใน';sc.walk.fill(1);for(let x=0;x<GSW;x++){sc.walk[x]=0;sc.walk[(GSH-1)*GSW+x]=0}for(let y=0;y<GSH;y++){sc.walk[y*GSW]=0;sc.walk[y*GSW+GSW-1]=0}
  for(const s of g.stars){const v=iStar(s);sc.objs.push({k:'istar',ref:v,x:s.x,y:s.y,rad:pR(s),r:pR(s)+1.2,mc:v.col,lab:`ลงสู่${v.name}`,use:()=>{S.iwSp=null;S.iwIG={g:g.id,x:s.x,y:s.y+pR(s)+2.5};goStar(v,{inner:1})},draw:drawPlanet})}
  bakeSpace(sc);const p=pos&&pos.x?nearWalk(sc,pos.x,pos.y):{x:20,y:GSH/2};setScene(sc,p.x,p.y);S.p.where={k:'ispace',x:IOW/2,y:IOH/2+4}})}
// ── per-frame: galaxy spawns, save position, heaven way from meditation / idling, heavenly-body foes, skill-bar cooldown
let HWACC=0;
function galTick(dt){if(!S)return;if(SC.kind==='galaxy')S.p.where={k:'galaxy',x:PL.x,y:PL.y};
 if(SC.kind==='gspace'){const g=SC.gal;S.p.where={k:'gspace',g:g.id,x:PL.x,y:PL.y};SC.spT-=dt;if(SC.spT<=0){SC.spT=2.4;for(const e of SC.foes)if(hyp(e.x-PL.x,e.y-PL.y)>45)e.dead=true;
  if(SC.foes.filter(e=>!e.dead).length<8&&hyp(PL.x-16,PL.y-GSH/2)>12){const a=R()*6.28,d=13+R()*4,x=clamp(PL.x+Math.cos(a)*d,2,GSW-2),y=clamp(PL.y+Math.sin(a)*d,2,GSH-2),T0=pick(FOE.g.filter(f=>!f.hum)),G=GT[g.t];
   const e=oFoe(G.zL+ri(-2,2),G.fm*(.8+R()*.4),x,y,{name:T0.n+'ดาราจักร',T:T0});e.okill=oLoot;SC.foes.push(e)}}}
 if(S.p.r>=HW_R){HWACC+=dt;if(HWACC>=1){hwGain(PL.med?'med':'idle',HWACC);HWACC=0}}
 if(S.p.r>=HB_R-1||SC.foes.some(e=>e.r>=HB_R))for(const e of SC.foes)if(!e.dead&&!e.hb&&e.r>=HB_R&&(e.boss||e.lord||e.king||e.aggro&&hyp(e.x-PL.x,e.y-PL.y)<7))foeHB(e);
 const el=document.getElementById('cdhb');if(el){el.style.height=Math.max(0,Math.min(1,((S.p.hbCd||0)-S.t)/HB_CD))*100+'%';const b=document.getElementById('sk-hb');if(b)b.classList.toggle('on',hbOn())}
 if(S.p.r>=HB_R&&!document.getElementById('sk-hb'))buildSkbar();if(S.p.hbT&&S.p.hbT<=S.t&&S.p.hbT>S.t-.1){PS=pst()}}
// ── extra actions
function actX(k,v,x){switch(k){
 case'ggo':goGalMap();return true;case'gal':goGal(galById(v));return true;case'gfuse':{const g=galById(v);if(g)galFuseGo(g)}return true;
 case'garrf':{const s=galFind(v);if(s)garrFight(s)}return true;case'orgo':closeModal();goStar(S.GX.ostar);return true;
 case'ofuse':if(S.p.r<CS_R)return true;goORift({kind:'ofuse',L:Lof(26,9),fm:4,t:5,cs:S.GX.ostar.cs+3,id:'ofuse',name:'แก่นดาวต้นกำเนิด'});return true;
 case'gdao':daoOf().focus='grand';toast('หยั่งรู้มหาวิถีเต๋า','');dirty=1;closeModal();return true;case'cmake':cstarMake();return true;case'cup':cstarUp(v);return true}return false}
function galIWH(){let h='';if(S.p.r>=CS_R){const n=(S.cst||[]).length;h+=`<h3>สรรสร้างดวงดาว (${n}/3)</h3><p class="note">สร้างดาวในโลกภายในได้ 3 ดวง เริ่มที่ระดับต่ำสุด พัฒนาได้ถึง${OT[cstarMax()].n} ที่ประตูโลกภายในบนดาวนั้น</p>`+(n<3?`<button class="go" data-a="cmake">สร้างดาวดวงใหม่</button>`:'')}
 if(S.p.r>=GD_R&&S.GX){const fz=S.GX.gals.filter(g=>g.fused||g.our&&S.GX.ourFused).length;h+=`<p class="note">โลกภายในเป็นแดนดาราจักรแล้ว · ดาราจักรที่หลอมรวม ${fz} แห่ง (อยู่ในห้วงดาวภายใน)</p>`}return h}

// ═════════════ ทัณฑ์สวรรค์ · heavenly tribulation: storm clouds and branching lightning, in several styles (TRIBSTY)
const TSTY={
 purple:{n:'พายุม่วง',cl:[[95,88,135],[34,28,62]],dark:'12,6,28',sky:'8,4,20',b:[['110,60,255',12,.16],['140,90,255',6,.3],['180,140,255',3.2,.6],['235,225,255',1.6,.95],['255,255,255',.7,1]],fl:'200,170,255',hit:'#d8c8ff',ring:'#c8a8ff',sp:'#c39bff'},
 gold:{n:'ทัณฑ์เทพทองคำ',cl:[[150,120,70],[52,36,18]],dark:'22,14,4',sky:'18,10,2',b:[['255,150,30',13,.16],['255,190,60',6,.32],['255,220,120',3.2,.6],['255,245,200',1.6,.95],['255,255,255',.7,1]],fl:'255,210,120',hit:'#fff0c0',ring:'#ffd060',sp:'#ffd27a',seal:1},
 blood:{n:'วังวนโลหิต',cl:[[120,50,60],[40,10,16]],dark:'24,2,6',sky:'14,0,4',b:[['200,0,30',13,.2],['255,40,60',6,.35],['255,110,120',3.2,.6],['255,220,225',1.6,.95],['255,255,255',.7,1]],fl:'255,60,80',hit:'#ffb0b8',ring:'#ff4a5a',sp:'#ff5a6a',vortex:1},
 azure:{n:'เสาอสนีคราม',cl:[[80,110,150],[16,30,58]],dark:'2,10,26',sky:'0,6,18',b:[['0,120,255',13,.18],['40,170,255',6,.34],['120,215,255',3.2,.6],['220,245,255',1.6,.95],['255,255,255',.7,1]],fl:'120,200,255',hit:'#c8f0ff',ring:'#7fd8ff',sp:'#9fe8ff',pillar:1,rain:1}};
// แก่นทอง → เซียนทองต้าหลัว: lightning; higher realms get the grand forms
let TRIBSTY=null;const tkey=()=>TRIBSTY||(TRIB&&TRIB.eye?'eye':TRIB?(TRIB.r<=10?'purple':TRIB.r<=14?'palm':TRIB.r<=18?'sword':TRIB.r<=22?'dragon':'orb'):'purple');const tst=()=>TSTY[tkey()]||TSTY.purple;
const TCLD={};
// billowing storm clouds: painter-ordered puffs (big crowns behind, small cauliflower lobes on the belly in front), each lit from above with a dark underside, then noise grain and eroded edges
function tribClouds(){const st=tst(),K=tkey();if(TCLD[K])return TCLD[K];const[hi,lo]=st.cl;
 return TCLD[K]=[0,1,2].map(v=>{const W=520,H=230,cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');
  let sd=1234+v*7919;const rr=()=>{sd=(sd*1103515245+12345)&0x7fffffff;return sd/0x7fffffff};const P=new Float32Array(256*256);for(let i=0;i<P.length;i++)P[i]=rr();
  const vn=(x,y)=>{const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,u=xf*xf*(3-2*xf),w=yf*yf*(3-2*yf),i0=xi&255,j0=yi&255,i1=(i0+1)&255,j1=(j0+1)&255,a=P[j0*256+i0],b=P[j0*256+i1],cc=P[j1*256+i0],d=P[j1*256+i1];return a+(b-a)*u+(cc-a)*w+(a-b-cc+d)*u*w};
  const fbm=(x,y)=>vn(x,y)*.5+vn(x*2.1+5,y*2.1+3)*.27+vn(x*4.3+9,y*4.3+1)*.15+vn(x*8.7+2,y*8.7+7)*.08;
  const mix=(a,b,k)=>`${a[0]+(b[0]-a[0])*k|0},${a[1]+(b[1]-a[1])*k|0},${a[2]+(b[2]-a[2])*k|0}`,deep=lo.map(x=>x*.45);
  c.fillStyle=`rgb(${mix(deep,lo,.3)})`;c.fillRect(0,0,W,H*.32);
  const ps=[];for(let i=0;i<26;i++)ps.push([rr()*W,10+rr()*40,38+rr()*34]);for(let i=0;i<60;i++)ps.push([rr()*W,45+rr()*55,20+rr()*22]);
  for(let i=0;i<95;i++){const x=rr()*W;ps.push([x,95+36*Math.sin(x/W*6.283*2+v*2)+rr()*40,8+rr()*14])}ps.sort((a,b)=>a[1]-b[1]);
  for(const[x,y,r]of ps){const q=Math.min(1,y/H),top=mix(hi,[235,228,255],Math.max(0,.45-q*.6)),mid=mix(lo,hi,.45-q*.3),bot=mix(deep,lo,.5-q*.3);
   for(const ox of[-W,0,W]){const cx=x+ox;if(cx<-r*1.4||cx>W+r*1.4)continue;const blob=(bx,by,br,col,a0,a1)=>{const g=c.createRadialGradient(bx,by,0,bx,by,br);g.addColorStop(0,`rgba(${col},${a0})`);g.addColorStop(.55,`rgba(${col},${a1})`);g.addColorStop(1,`rgba(${col},0)`);c.fillStyle=g;c.fillRect(bx-br,by-br,br*2,br*2)};
    blob(cx,y+r*.32,r*1.18,bot,.85,.5);blob(cx,y,r,mid,1,.92);blob(cx-r*.18,y-r*.4,r*.7,top,.95,.45)}}
  // grain + edge erosion
  const img=c.getImageData(0,0,W,H),D=img.data;for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=(y*W+x)*4;if(!D[i+3])continue;const t=x/W,n=fbm(x/22,y/16)*(1-t)+fbm((x+W)/22,y/16)*t,m=.78+.44*n;D[i]=Math.min(255,D[i]*m);D[i+1]=Math.min(255,D[i+1]*m);D[i+2]=Math.min(255,D[i+2]*m);
   if(y>H*.35){const e=fbm(x/14+3,y/10+8);D[i+3]=Math.min(D[i+3],255*Math.min(1,Math.max(0,(e-.15)*2.2+(1-y/H)*1.3)))}}
  c.putImageData(img,0,0);return cv})}
// one soft lit cloud puff per style, used for the turning tribulation vortex
const TPUFF={};
function tribPuff(){const K=tkey();if(TPUFF[K])return TPUFF[K];const st=tst(),[hi,lo]=st.cl,N=160,cv=document.createElement('canvas');cv.width=cv.height=N;const c=cv.getContext('2d'),C=N/2;
 const mix=(a,b,k)=>`${a[0]+(b[0]-a[0])*k|0},${a[1]+(b[1]-a[1])*k|0},${a[2]+(b[2]-a[2])*k|0}`,deep=lo.map(x=>x*.45),top=mix(hi,[235,228,255],.35),mid=mix(lo,hi,.4),bot=mix(deep,lo,.4);
 const blob=(x,y,r,col,a0,a1)=>{const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(${col},${a0})`);g.addColorStop(.55,`rgba(${col},${a1})`);g.addColorStop(1,`rgba(${col},0)`);c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)};
 let sd=77;const rr=()=>{sd=(sd*1103515245+12345)&0x7fffffff;return sd/0x7fffffff};
 for(let i=0;i<9;i++){const a=rr()*6.283,d=rr()*N*.2,x=C+Math.cos(a)*d,y=C+Math.sin(a)*d*.6,r=N*(.16+rr()*.12);blob(x,y+r*.3,r*1.15,bot,.8,.45);blob(x,y,r,mid,1,.9);blob(x-r*.18,y-r*.4,r*.7,top,.9,.4)}
 return TPUFF[K]=cv}
function drawCloudLayers(cl,band,t,only,C2){const X2=C2||ctx;for(let L=0;L<3;L++){if(only!=null&&L!==only)continue;const im=cl[L],w=Math.max(cw*.9,560)*(1.25-L*.12),h=band*(1.3-L*.12)*(1+.03*Math.sin(t*.7+L)),sp=10+L*12,y0=-band*.22+L*band*.12;for(let x=-((t*sp+L*170)%w);x<cw;x+=w-1)X2.drawImage(im,x,y0,w,h)}}
function drawTribVortex(t,band,st,tele){const cx=sx(PL.x),cy=band*.45,Rx=Math.min(cw*.4,480),pf=tribPuff(),ps=[];
 for(let k=0;k<4;k++){const n=12+k*6,sp=(.5-.09*k);for(let i=0;i<n;i++){const h=Math.sin(i*12.9898+k*78.233)*43758.5453%1,hh=Math.abs(h),a=(i+hh*.6)/n*6.283+t*sp+k*.7,rk=Rx*(.28+.2*k)*(.9+.2*hh),fr=(Math.sin(a)+1)/2;ps.push({x:cx+Math.cos(a)*rk,y:cy+Math.sin(a)*rk*.22,s:(30+18*k)*(.7+.4*fr)*(.75+.5*hh),fr,a})}}
 ps.sort((p,q)=>p.y-q.y);
 // the eye: a dark well with a pulsing heart of light
 ctx.save();let g=ctx.createRadialGradient(cx,cy,0,cx,cy,Rx*.3);g.addColorStop(0,`rgba(${st.sky},.95)`);g.addColorStop(1,`rgba(${st.sky},0)`);ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(cx,cy,Rx*.3,Rx*.09,0,0,6.283);ctx.fill();
 ctx.globalCompositeOperation='lighter';const pu=.55+.25*Math.sin(t*3)+tele*.8;g=ctx.createRadialGradient(cx,cy,0,cx,cy,Rx*.2);g.addColorStop(0,`rgba(255,255,255,${Math.min(1,pu*.8)})`);g.addColorStop(.3,`rgba(${st.fl},${Math.min(1,pu*.6)})`);g.addColorStop(1,`rgba(${st.fl},0)`);ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(cx,cy,Rx*.2,Rx*.09,0,0,6.283);ctx.fill();ctx.restore();
 for(const p of ps){ctx.globalAlpha=.55+.45*p.fr;ctx.drawImage(pf,p.x-p.s,p.y-p.s*.62,p.s*2,p.s*1.24)}ctx.globalAlpha=1;
 // inner rim lit by the eye
 ctx.save();ctx.globalCompositeOperation='lighter';ctx.strokeStyle=`rgba(${st.fl},${.1+tele*.35})`;ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(cx,cy,Rx*.3,Rx*.075,0,0,6.283);ctx.stroke();ctx.restore()}
// soft-edged patch of cloud lit from within by a flash
let FLC=null;
function flashLit(cl,band,t,f){const D=Math.ceil(f.r*2);if(!FLC)FLC=document.createElement('canvas');FLC.width=D;FLC.height=D;const c=FLC.getContext('2d');c.save();c.translate(-(f.x-f.r),-(f.y-f.r));drawCloudLayers(cl,band,t,1,c);drawCloudLayers(cl,band,t,2,c);c.restore();c.globalCompositeOperation='destination-in';const g=c.createRadialGradient(f.r,f.r,0,f.r,f.r,f.r);g.addColorStop(0,'rgba(0,0,0,1)');g.addColorStop(.5,'rgba(0,0,0,.6)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(0,0,D,D);c.globalCompositeOperation='source-over';return FLC}
function drawRain(t,st){ctx.save();ctx.strokeStyle=`rgba(${st.fl},.16)`;ctx.lineWidth=1;ctx.beginPath();for(let i=0;i<140;i++){const sp=.9+(i%7)*.08,x=((i*97.3+t*240*sp)%(cw+200))-100,y=((i*53.7+t*900*sp)%(ch+60))-30;ctx.moveTo(x,y);ctx.lineTo(x-7,y+22)}ctx.stroke();ctx.restore()}
function boltPath(x0,y0,x1,y1,dis,dep,out,w){if(dep<=0||Math.hypot(x1-x0,y1-y0)<10){out.push({a:[x0,y0],b:[x1,y1],w});return}const mx=(x0+x1)/2+(R()-.5)*dis,my=(y0+y1)/2+(R()-.5)*dis*.35;
 boltPath(x0,y0,mx,my,dis/2,dep-1,out,w);boltPath(mx,my,x1,y1,dis/2,dep-1,out,w);
 if(w>1.2&&R()<.32){const an=Math.atan2(y1-y0,x1-x0)+(R()<.5?-1:1)*(.4+R()*.7),L=Math.hypot(x1-x0,y1-y0)*(.6+R()*.9);boltPath(mx,my,mx+Math.cos(an)*L,my+Math.sin(an)*L,dis/2,dep-1,out,w*.45)}}
function drawBoltSegs(segs,X,Y,al,sc){ctx.save();ctx.globalCompositeOperation='lighter';ctx.lineCap='round';ctx.lineJoin='round';
 for(const[col,wm,a]of tst().b){ctx.strokeStyle=`rgba(${col},${a*al})`;for(const s of segs){ctx.lineWidth=Math.max(.6,s.w*wm*sc);ctx.beginPath();ctx.moveTo(X+s.a[0],Y+s.a[1]);ctx.lineTo(X+s.b[0],Y+s.b[1]);ctx.stroke()}}ctx.restore()}
let TFL=[];
// where bolts come from (screen): the vortex eye for 'blood', otherwise anywhere above
const tribSrc=()=>({x:sx(TRIB&&TRIB.ax!=null?TRIB.ax:PL.x),y:ch*.42*.45});
function tribSky(t){const T=TRIB,st=tst(),cl=tribClouds(),band=ch*.42,now=T.t;
 ctx.save();ctx.fillStyle=`rgba(${st.dark},.38)`;ctx.fillRect(0,0,cw,ch);const vg=ctx.createLinearGradient(0,0,0,band*1.3);vg.addColorStop(0,`rgba(${st.sky},.96)`);vg.addColorStop(.55,`rgba(${st.sky},.45)`);vg.addColorStop(1,`rgba(${st.sky},0)`);ctx.fillStyle=vg;ctx.fillRect(0,0,cw,band*1.3);
 if(R()<.07)TFL.push({x:R()*cw,y:R()*band*.9,t:now,r:90+R()*180});TFL=TFL.filter(f=>now-f.t<.35);const hit=T.hitT!=null?Math.max(0,1-(now-T.hitT)/.5):0;
 drawCloudLayers(cl,band,t);
 ctx.fillStyle=`rgba(${st.dark},.15)`;ctx.fillRect(0,0,cw,band);
 {const tl0=SC.fx.find(f=>f.k==='tele'&&f.trib);drawTribVortex(t,band,st,tl0?Math.min(1,tl0.t/tl0.T):0)}
 ctx.globalCompositeOperation='lighter';for(const f of TFL){const a=(1-(now-f.t)/.35);ctx.globalAlpha=a*(R()<.7?.9:.45);ctx.drawImage(flashLit(cl,band,t,f),f.x-f.r,f.y-f.r);ctx.globalAlpha=1;const g=ctx.createRadialGradient(f.x,f.y,0,f.x,f.y,f.r);g.addColorStop(0,`rgba(${st.fl},${a*.35})`);g.addColorStop(1,`rgba(${st.fl},0)`);ctx.fillStyle=g;ctx.fillRect(f.x-f.r,f.y-f.r,f.r*2,f.r*2)}ctx.globalCompositeOperation='source-over';drawRain(t,st);ctx.globalCompositeOperation='lighter';
 if(hit>0){const g=ctx.createLinearGradient(0,0,0,band*1.2);g.addColorStop(0,`rgba(${st.fl},${hit*.55})`);g.addColorStop(1,`rgba(${st.fl},0)`);ctx.fillStyle=g;ctx.fillRect(0,0,cw,band*1.2)}
 if(!T.amb||now-T.amb.t>.25&&R()<.03){const y=band*(.15+R()*.45),x=R()*cw,s=[];boltPath(0,0,(R()<.5?-1:1)*(120+R()*260),(R()-.3)*60,60,5,s,1.1);T.amb={t:now,x,y,s}}
 if(T.amb&&now-T.amb.t<.22)drawBoltSegs(T.amb.s,T.amb.x,T.amb.y,1-(now-T.amb.t)/.22,1);
 // gold: a turning seal of heavenly law under the cultivator
 if(st.seal){const X=sx(PL.x),Y=sy(PL.y),z=TZ(),RR=z*4.2;ctx.save();ctx.translate(X,Y);ctx.scale(1,.5);ctx.rotate(t*.5);ctx.strokeStyle=`rgba(255,210,100,${.55+.2*Math.sin(t*4)})`;ctx.lineWidth=2;for(const k of[1,.82,.5]){ctx.beginPath();ctx.arc(0,0,RR*k,0,6.283);ctx.stroke()}
  ctx.beginPath();for(let i=0;i<9;i++){const a=i*6.283/9*4;ctx.lineTo(Math.cos(a)*RR*.82,Math.sin(a)*RR*.82)}ctx.closePath();ctx.stroke();ctx.fillStyle='#ffe8a0';ctx.font=`700 ${Math.max(10,z*.9)}px serif`;ctx.textAlign='center';ctx.textBaseline='middle';const G='天雷劫罰滅道九霄震';for(let i=0;i<9;i++){const a=i*.698;ctx.fillText(G[i],Math.cos(a)*RR*.91,Math.sin(a)*RR*.91)}ctx.restore()}
 const tl=SC.fx.find(f=>f.k==='tele'&&f.trib);if(st.form==='eye'){drawEyeShards(t,band);if(!tl)drawEye(.3+.04*Math.sin(t),t,st,band,0)}if(tl&&st.form){drawTribForm(st.form,Math.min(1,tl.t/tl.T),t,st,band)}else if(tl){const p=Math.min(1,tl.t/tl.T),X=sx(PL.x),S0=tribSrc(),gy=S0?S0.y:band*.55,g=ctx.createRadialGradient(X,gy,0,X,gy,60+p*140);g.addColorStop(0,`rgba(${st.fl},${.15+p*.55})`);g.addColorStop(1,`rgba(${st.fl},0)`);ctx.fillStyle=g;ctx.fillRect(X-220,0,440,band*1.3);
  if(R()<.35){const s=[];boltPath(0,0,(R()-.5)*120,20+R()*50,40,4,s,.8);drawBoltSegs(s,X+(R()-.5)*90,gy,p,1)}
  {const Y=sy(PL.y),S0=tribSrc();if(!T.lead||T.leadN!==T.n){T.leadN=T.n;T.lead=[];boltPath(0,0,X-S0.x,Y-S0.y,Math.abs(Y-S0.y)*.25,8,T.lead,3.2)}
   if(p>.35){const q=Math.min(1,(p-.35)/.6),k=Math.floor(T.lead.length*q);const part=T.lead.slice(0,k).map(s=>({a:s.a,b:s.b,w:s.w*.35}));drawBoltSegs(part,S0.x,S0.y,.35+.4*q*(R()<.5?1:.6),1);
    if(k){const e=T.lead[k-1].b;glowDot(S0.x+e[0],S0.y+e[1],12+q*10,`rgb(${st.fl})`,.8)}}
   if(p>.78){const q=(p-.78)/.22,s2=[];boltPath(0,0,(R()-.5)*20,-TZ()*2.6*q,TZ()*.5,4,s2,.7);drawBoltSegs(s2,X,Y-TZ()*.6,q,1);glowDot(X,Y-TZ()*.6,TZ()*(1+q),`rgb(${st.fl})`,.5*q)}}
  if(st.pillar){ctx.globalAlpha=p*.5;const pg=ctx.createLinearGradient(X-30,0,X+30,0);pg.addColorStop(0,'rgba(80,180,255,0)');pg.addColorStop(.5,`rgba(160,230,255,${p*.6})`);pg.addColorStop(1,'rgba(80,180,255,0)');ctx.fillStyle=pg;ctx.fillRect(X-30,0,60,sy(PL.y));ctx.globalAlpha=1}}
 ctx.restore();label(T.eye?`ทัณฑ์ลับ · เนตรโลหิตสวรรค์ ${T.n}/9`:`ทัณฑ์สวรรค์ · สายฟ้า ${T.n}/9`,PL.x,PL.y-2.6,T.eye?'#ffb0b8':'#e8d8ff',15,1)}
// grand strike: main bolt follows the leader that grew during the warning, re-strikes in pulses, then a column of light, debris and a burning scorch
function tribStrike(x,y,n,st,big,lead){const z=TZ(),W=big?1.7:1.2;
 fxAdd({layer:'tb',T:big?1.1:.8,x,y,draw(f,p){const X=sx(f.x),Y=sy(f.y);if(!f.s){const S0=tribSrc();f.s=[];if(lead&&lead.length)f.s=lead.map(s=>({a:[s.a[0]+S0.x-X,s.a[1]+S0.y-Y],b:[s.b[0]+S0.x-X,s.b[1]+S0.y-Y],w:s.w*1.6}));else boltPath(S0.x-X,S0.y-Y,0,0,Math.abs(S0.y-Y)*.25,8,f.s,big?4.6:3.2)}
   // return-stroke pulses: bright, dim, bright, bright, then fade
   const pl=p<.1?1:p<.16?.25:p<.26?1:p<.31?.35:p<.4?.95:(1-p)*1.2*(R()<.7?1:.5),jit=p>.16&&p<.4?1.5:0,seg=jit?f.s.map(s=>({a:[s.a[0]+(R()-.5)*jit,s.a[1]],b:[s.b[0]+(R()-.5)*jit,s.b[1]],w:s.w})):f.s;
   ctx.save();ctx.globalCompositeOperation='lighter';ctx.lineCap='round';ctx.strokeStyle=`rgba(${st.b[0][0]},${.1*pl})`;for(const s of seg)if(s.w>2){ctx.lineWidth=s.w*9*W;ctx.beginPath();ctx.moveTo(X+s.a[0],Y+s.a[1]);ctx.lineTo(X+s.b[0],Y+s.b[1]);ctx.stroke()}ctx.restore();
   drawBoltSegs(seg,X,Y,pl,W);
   // light column and ground flash
   if(p<.45){const q=1-p/.45,cw2=z*(big?2.6:1.7)*(.6+.4*q);ctx.save();ctx.globalCompositeOperation='lighter';const g=ctx.createLinearGradient(X-cw2,0,X+cw2,0);g.addColorStop(0,`rgba(${st.fl},0)`);g.addColorStop(.5,`rgba(255,255,255,${.55*q*pl})`);g.addColorStop(1,`rgba(${st.fl},0)`);ctx.fillStyle=g;ctx.fillRect(X-cw2,0,cw2*2,Y);
    const gg=ctx.createRadialGradient(X,Y,0,X,Y,z*(big?11:7));gg.addColorStop(0,`rgba(255,255,255,${.95*q})`);gg.addColorStop(.2,`rgba(${st.fl},${.7*q})`);gg.addColorStop(1,`rgba(${st.fl},0)`);ctx.fillStyle=gg;ctx.beginPath();ctx.ellipse(X,Y,z*(big?11:7),z*(big?5:3.2),0,0,6.283);ctx.fill();ctx.restore()}}});
 // scorched, glowing crater left on the ground
 const cr=[];for(let i=0;i<(big?10:7);i++){const a=i/(big?10:7)*6.283+R()*.4,L=z*(1.8+R()*(big?3.5:2.2)),s=[];boltPath(0,0,Math.cos(a)*L,Math.sin(a)*L*.5,z*.5,4,s,.9);cr.push(s)}
 fxAdd({layer:'g',T:big?4:3,x,y,draw(f,p){const X=sx(f.x),Y=sy(f.y),R0=z*(big?2.6:1.8);ctx.save();ctx.globalAlpha=(1-p)*.75;const g=ctx.createRadialGradient(X,Y,0,X,Y,R0);g.addColorStop(0,'rgba(10,6,14,.9)');g.addColorStop(.7,'rgba(20,12,24,.6)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(X,Y,R0,R0*.5,0,0,6.283);ctx.fill();ctx.restore();
   for(const s of cr)drawBoltSegs(s,X,Y,(1-p)*(.5+.5*Math.abs(Math.sin(p*30+s.length))),.55)}});
 // debris and embers thrown up
 for(let i=0;i<(big?26:14);i++){const a=-Math.PI/2+(R()-.5)*2.4,v=(3+R()*6)*(big?1.4:1),rk=R()<.6;fxAdd({layer:'tb',T:.9+R()*.6,x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v*1.4,upd(f,dt){f.x+=f.vx*dt;f.y+=f.vy*dt;f.vy+=14*dt;f.vx*=.98},draw(f,p){const X=sx(f.x),Y=sy(f.y),s=Math.max(1.5,z*(rk?.22:.14)*(1-p*.5));ctx.save();if(rk){ctx.fillStyle=`rgba(40,30,45,${1-p})`;ctx.fillRect(X-s/2,Y-s/2,s,s)}else{ctx.globalCompositeOperation='lighter';ctx.fillStyle=`rgba(${st.fl},${1-p})`;ctx.fillRect(X-s/2,Y-s/2,s,s)}ctx.restore()}})}
 // rings: a hard white flash ring, a coloured shockwave, a slow dust ring
 shock(x,y,'#ffffff',big?6:4,.35,0,6);shock(x,y,st.ring,big?12:7,.8,.04,big?14:9);shock(x,y,'rgba(120,100,130,1)',big?9:6,1.3,.1,big?18:12);if(big)shock(x,y,st.ring,16,1.2,.25,10)}
function tribBolt(x,y,n,r){const st=tst(),big=n===9,cnt=1+(big?2:0)+(r>=16?1:0),z=TZ();if(TRIB)TRIB.hitT=TRIB.t;
 if(st.form){tribFormHit(st.form,x,y,big,st);tintFx(st.form==='eye'?'#2a0006':big?'#ffffff':st.hit,big?.75:.45,big?.45:.28);shock(x,y,st.ring,big?10:6,.8,0,big?12:7);shock(x,y,'#ffffff',big?5:3,.45,.05,4);sparks(x,y,st.sp,big?70:34,1,big?9:6);return}
 const lead=TRIB&&TRIB.lead;tribStrike(x,y,n,st,big,lead);if(TRIB)TRIB.lead=null;
 for(let k=1;k<cnt;k++)fxAdd({layer:'tb',T:big?.75:.5,delay:k*.09,x,y,draw(f,p){const X=sx(f.x),Y=sy(f.y);if(!f.s||R()<.18){f.s=[];const S0=tribSrc();if(S0)boltPath(S0.x-X+(k?(R()-.5)*60:0),S0.y-Y,0,0,Math.abs(S0.y-Y)*.25,8,f.s,big?4.6:3.2);else{const dx=(k===0?(R()-.5)*.25:(R()-.5)*.9)*cw,top=-Y-40;boltPath(dx,top,0,0,Math.abs(top)*.22,8,f.s,big?4.6:3.2)}}
   const fl=p<.15?1:(R()<.55?1:.35)*(1-p);
   if(st.pillar&&k===0){ctx.save();ctx.globalCompositeOperation='lighter';const W0=z*(big?3.2:2)*(1-p*.6),pg=ctx.createLinearGradient(X-W0,0,X+W0,0);pg.addColorStop(0,'rgba(40,140,255,0)');pg.addColorStop(.35,`rgba(120,210,255,${.6*fl})`);pg.addColorStop(.5,`rgba(255,255,255,${.95*fl})`);pg.addColorStop(.65,`rgba(120,210,255,${.6*fl})`);pg.addColorStop(1,'rgba(40,140,255,0)');ctx.fillStyle=pg;ctx.fillRect(X-W0,0,W0*2,Y);ctx.restore()}
   drawBoltSegs(f.s,X,Y,fl,big?1.5:1);if(p<.3){ctx.save();ctx.globalCompositeOperation='lighter';const g=ctx.createRadialGradient(X,Y,0,X,Y,z*(big?7:4.5));g.addColorStop(0,`rgba(255,255,255,${.9*(1-p/.3)})`);g.addColorStop(.25,`rgba(${st.fl},${.6*(1-p/.3)})`);g.addColorStop(1,`rgba(${st.fl},0)`);ctx.fillStyle=g;ctx.fillRect(X-z*8,Y-z*8,z*16,z*16);ctx.restore()}}});
 // azure: a rain of lesser bolts around the strike
 if(st.rain)for(let i=0;i<(big?10:5);i++){const ox=(R()-.5)*14,oy=(R()-.5)*9;fxAdd({layer:'tb',T:.35,delay:.05+R()*.4,x:x+ox,y:y+oy,draw(f,p){const X=sx(f.x),Y=sy(f.y);if(!f.s){f.s=[];boltPath((R()-.5)*80,-Y-20,0,0,Y*.2,7,f.s,1.6)}drawBoltSegs(f.s,X,Y,(1-p)*(R()<.6?1:.4),.8)},end(f){sparks(f.x,f.y,st.sp,8,1,3)}})}
 tintFx(big?'#ffffff':st.hit,big?.75:.45,big?.45:.28);shock(x,y,st.ring,big?9:5,.7,0,big?10:6);shock(x,y,'#ffffff',big?5:3,.45,.05,4);sparks(x,y,st.sp,big?60:28,1,big?8:5);
 for(let i=0;i<(big?8:4);i++){const a=R()*6.283,L=1.5+R()*2.5;fxAdd({layer:'tb',T:.35,delay:R()*.2,x,y,draw(f,p){if(!f.s){f.s=[];boltPath(0,0,Math.cos(a)*L*z,Math.sin(a)*L*z*.55,z*.8,4,f.s,.9)}drawBoltSegs(f.s,sx(f.x),sy(f.y),1-p,1)}})}}

// ── tribulation forms: each strike takes a different shape (dragon, palm, sword, orb); drawn during the warning, impact on hit
const TFORM={dragon:{n:'มังกรอสนี',base:'azure',tele:1.9},palm:{n:'ฝ่ามือสวรรค์',base:'gold',tele:1.7},sword:{n:'กระบี่ทะลวงฟ้า',base:'purple',tele:1.8},orb:{n:'ลูกอสนีรวมพลัง',base:'blood',tele:1.8},eye:{n:'เนตรโลหิตสวรรค์',base:'blood',tele:2.3}};
for(const k in TFORM){const b=TSTY[TFORM[k].base];TSTY[k]=Object.assign({},b,{n:TFORM[k].n,form:k,vortex:0,pillar:0,rain:0,seal:0})}
Object.assign(TSTY.eye,{cl:[[120,34,46],[28,6,16]],dark:'34,4,12',sky:'46,6,22',fl:'255,40,60',hit:'#ff3048',ring:'#ff2a40',sp:'#ff4458'});
// ── secret tribulation: the crimson eye of heaven watching from the sky, then a red-black beam
function almond(c,x,y,w,h,curl){c.beginPath();c.moveTo(x-w,y);c.bezierCurveTo(x-w*.45,y-h*1.35,x+w*.45,y-h*1.35,x+w,y+(curl||0));c.bezierCurveTo(x+w*.45,y+h*1.35,x-w*.45,y+h*1.35,x-w,y);c.closePath()}
function eyeSmall(x,y,w,o,lx,ly,t){if(o<.05)return;ctx.save();ctx.fillStyle='rgba(20,2,6,.95)';almond(ctx,x,y,w*1.3,w*.55,0);ctx.fill();ctx.strokeStyle='#d01a2c';ctx.lineWidth=1.5;ctx.stroke();almond(ctx,x,y,w,w*.42*o,0);ctx.fillStyle='#f4dcd6';ctx.fill();ctx.clip();const r=w*.36,px=x+lx*w*.3,py=y+ly*w*.15;ctx.fillStyle='#b0121e';ctx.beginPath();ctx.arc(px,py,r,0,6.283);ctx.fill();ctx.fillStyle='#ffd8dc';ctx.beginPath();ctx.arc(px,py,r*.35,0,6.283);ctx.fill();ctx.restore()}
function drawEye(p,t,st,band,charge){const S0=tribSrc(),X=sx(PL.x),Y=sy(PL.y),z=TZ(),ex=S0.x,ey=band*.3,W=Math.min(cw*.13,140)*(.75+.25*ez(Math.min(1,p*1.6))),o=ez(Math.min(1,p/.45))*(1-.85*Math.max(0,Math.sin(t*.7)-.985)*60),H=W*.28;
 // where the eye looks: down at the cultivator
 const lx=Math.max(-1,Math.min(1,(X-ex)/W)),ly=.6;
 ctx.save();ctx.globalCompositeOperation='source-over';
 // tendrils: long curling strands of black and crimson flowing from the eye across the sky
 const NT=34;for(const pass of[0,1])for(let i=0;i<NT;i++){const h=Math.abs(Math.sin(i*91.7)*1e4%1),side=i%2?1:-1,up=i%4<2?-1:1,a0=(i/NT)*.9+.05,L=W*(1.1+h*1.3)*(.6+.4*o)*(up>0?.55:1),wav=Math.sin(t*1.2+i)*W*.05;
  const sx0=ex+side*W*(.35+.6*a0),sy0=ey+up*H*(.5+.3*h),c1x=sx0+side*L*.35,c1y=sy0+up*L*(.25+.2*h)+wav,c2x=sx0+side*L*.8,c2y=sy0+up*L*(.05+.35*h)-wav,e2x=sx0+side*L,e2y=sy0+up*L*(.3*h-.1)+wav*2;
  ctx.beginPath();ctx.moveTo(sx0,sy0);ctx.bezierCurveTo(c1x,c1y,c2x,c2y,e2x,e2y);
  if(pass===0){ctx.strokeStyle=`rgba(18,2,6,${.85*o})`;ctx.lineWidth=W*(.028+.022*h)}else{ctx.strokeStyle=`rgba(${h<.5?'225,30,48':'150,14,30'},${(.55+.35*Math.sin(t*2+i))*o})`;ctx.lineWidth=Math.max(1.2,W*.008*(1+h))}ctx.stroke()}
 // the dark lens around the eye with nested crimson outlines
 ctx.fillStyle='rgba(16,2,6,.96)';almond(ctx,ex,ey,W*1.25,H*1.55,0);ctx.fill();
 for(const k of[1.25,1.12,1.0]){ctx.strokeStyle=`rgba(${k===1.25?'200,20,40':'120,10,24'},${.9*o+.1})`;ctx.lineWidth=k===1.25?3:2;almond(ctx,ex,ey,W*k,H*1.55*k/1.25,0);ctx.stroke()}
 // drips of blood-light hanging from the lower lid
 for(let i=0;i<9;i++){const h=Math.abs(Math.sin(i*37.1)*1e4%1),dx=ex+(i-4)*W*.12,dy=ey+H*1.45*(1-Math.pow((i-4)/5,2)),L=H*(.6+h*1.8)*(.4+.6*p)*(1+.15*Math.sin(t*2+i));const g=ctx.createLinearGradient(0,dy,0,dy+L);g.addColorStop(0,'rgba(200,16,36,.95)');g.addColorStop(1,'rgba(120,6,20,0)');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(dx-W*.025,dy);ctx.lineTo(dx+W*.025,dy);ctx.lineTo(dx,dy+L);ctx.closePath();ctx.fill()}
 // spikes / crown above
 ctx.fillStyle='rgba(190,18,36,.9)';for(let i=-2;i<=2;i++){const bx=ex+i*W*.07,hh=H*(1.1-Math.abs(i)*.25)*(.5+.5*o);ctx.beginPath();ctx.moveTo(bx-W*.02,ey-H*1.5);ctx.lineTo(bx,ey-H*1.5-hh);ctx.lineTo(bx+W*.02,ey-H*1.5);ctx.fill()}
 // the great eye
 if(o>.02){ctx.save();almond(ctx,ex,ey,W*.78,H*.95*o,0);const sg=ctx.createRadialGradient(ex,ey,0,ex,ey,W*.8);sg.addColorStop(0,'#fff6ee');sg.addColorStop(.7,'#f0c8c0');sg.addColorStop(1,'#c46070');ctx.fillStyle=sg;ctx.fill();ctx.clip();
  const ir=H*.78,ix=ex+lx*W*.25,iy=ey+ly*H*.25;const ig=ctx.createRadialGradient(ix,iy,0,ix,iy,ir);ig.addColorStop(0,'#2a0006');ig.addColorStop(.45,'#7a0614');ig.addColorStop(.8,'#c8162a');ig.addColorStop(1,'#3a0008');ctx.fillStyle=ig;ctx.beginPath();ctx.arc(ix,iy,ir,0,6.283);ctx.fill();
  ctx.strokeStyle='rgba(255,90,110,.35)';ctx.lineWidth=1;for(let i=0;i<24;i++){const a=i*.2618+t*.1;ctx.beginPath();ctx.moveTo(ix+Math.cos(a)*ir*.35,iy+Math.sin(a)*ir*.35);ctx.lineTo(ix+Math.cos(a)*ir*.92,iy+Math.sin(a)*ir*.92);ctx.stroke()}
  // star in the pupil
  ctx.globalCompositeOperation='lighter';const sr=ir*(.5+.5*charge)*(1+.08*Math.sin(t*9));glowDot(ix,iy,sr*1.2,'#ff3050',.6+.4*charge);ctx.fillStyle=`rgba(255,235,240,${.8+.2*charge})`;ctx.beginPath();for(let i=0;i<16;i++){const a=i*.3927+t*.6,r=i%2?sr*.12:sr*(i%4?.45:.75);ctx.lineTo(ix+Math.cos(a)*r,iy+Math.sin(a)*r)}ctx.closePath();ctx.fill();ctx.restore();
  ctx.strokeStyle='#e8203a';ctx.lineWidth=3;almond(ctx,ex,ey,W*.78,H*.95*o,0);ctx.stroke()}
 // lesser eyes opening one after another
 const SE=[[-.62,-.55],[.62,-.55],[-.78,.35],[.78,.35],[-.42,.95],[.42,.95]];SE.forEach(([u,v],i)=>{const oo=ez(Math.max(0,Math.min(1,(p-.15-i*.06)/.2)));eyeSmall(ex+u*W,ey+v*H*1.1,W*.075,oo,lx,ly,t)});
 ctx.restore();return{ix:ex+lx*W*.25,iy:ey+ly*H*.25,W,H}}
function drawEyeShards(t,band){ctx.save();ctx.globalCompositeOperation='source-over';for(let i=0;i<18;i++){const h=Math.abs(Math.sin(i*53.3)*1e4%1),h2=Math.abs(Math.sin(i*17.9)*1e4%1),x=(h*cw+t*8*(h2-.5))%cw,y=ch*(1-((t*.025*(.5+h2)+h)%1))*1.1-ch*.05,s=6+h2*16;ctx.save();ctx.translate(x,y);ctx.rotate(t*(h-.5)+i);ctx.fillStyle='rgba(26,8,14,.9)';ctx.beginPath();ctx.moveTo(-s,-s*.3);ctx.lineTo(-s*.2,-s*.8);ctx.lineTo(s*.9,-s*.1);ctx.lineTo(s*.3,s*.7);ctx.closePath();ctx.fill();ctx.strokeStyle='rgba(255,70,60,.75)';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(-s*.2,-s*.8);ctx.lineTo(s*.9,-s*.1);ctx.stroke();ctx.restore()}ctx.restore()}
function drawEyeForm(p,t,X,Y,st,z,band){const ch2=Math.max(0,(p-.55)/.45),E=drawEye(p,t,st,band,ch2);
 ctx.save();ctx.globalCompositeOperation='lighter';
 // lock-on: a crimson sigil closes around the cultivator, a thin aiming ray flickers
 if(p>.4){const q=Math.min(1,(p-.4)/.5),R0=z*(9-6*q);ctx.save();ctx.translate(X,Y);ctx.scale(1,.5);ctx.rotate(-t*1.5);ctx.strokeStyle=`rgba(255,40,60,${.35+.5*q})`;ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,0,R0,0,6.283);ctx.stroke();ctx.setLineDash([z*.8,z*.5]);ctx.beginPath();ctx.arc(0,0,R0*.75,0,6.283);ctx.stroke();ctx.setLineDash([]);for(let i=0;i<4;i++){ctx.rotate(1.5708);ctx.beginPath();ctx.moveTo(R0*1.1,0);ctx.lineTo(R0*.85,0);ctx.stroke()}ctx.restore()}
 if(p>.55){const q=ch2;const fl=R()<.85?1:.4;ctx.strokeStyle=`rgba(255,30,50,${(.3+.6*q)*fl})`;ctx.lineWidth=2+q*6;ctx.beginPath();ctx.moveTo(E.ix,E.iy);ctx.lineTo(X,Y-z*.3);ctx.stroke();ctx.globalCompositeOperation='source-over';ctx.strokeStyle=`rgba(8,0,4,${.9*q})`;ctx.lineWidth=q*3;ctx.beginPath();ctx.moveTo(E.ix,E.iy);ctx.lineTo(X,Y-z*.3);ctx.stroke();ctx.globalCompositeOperation='lighter';
  for(let i=0;i<8;i++){const a=i*.785+t*.4,L=E.W*(1.6+.4*Math.sin(t*3+i));ctx.strokeStyle=`rgba(255,30,50,${.35*q})`;ctx.lineWidth=1.5+q*2;ctx.beginPath();ctx.moveTo(E.ix+Math.cos(a)*L,E.iy+Math.sin(a)*L*.5);ctx.lineTo(E.ix,E.iy);ctx.stroke()}
  // dark energy pulled into the pupil
  for(let i=0;i<10;i++){const a=i*.628+t*2,r=E.W*.6*(1-((t*1.5+i*.1)%1));glowDot(E.ix+Math.cos(a)*r,E.iy+Math.sin(a)*r*.4,4+q*5,'#ff2040',.7*q)}}
 ctx.restore()}
function eyeHit(x,y,big,st,z){const q0=big?1.6:1.1;
 fxAdd({layer:'tb',T:big?1.3:1,x,y,draw(f,p){const X=sx(f.x),Y=sy(f.y)-z*.3,band=ch*.42,ex=sx(PL.x),W=Math.min(cw*.13,140),ey=band*.3+W*.28*.6*.25,on=p<.06?p/.06:p<.65?1:(1-p)/.35,w=z*(big?1.4:1)*on*(1+.1*Math.sin(p*90)),dx=X-ex,dy=Y-ey,L=Math.hypot(dx,dy),ang=Math.atan2(dy,dx);
   const line=(lw,col,op)=>{ctx.globalCompositeOperation=op;ctx.strokeStyle=col;ctx.lineWidth=lw;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(L,0);ctx.stroke()};
   ctx.save();ctx.translate(ex,ey);ctx.rotate(ang);ctx.lineCap='round';
   // soft crimson haze, then a black sheath, then the red beam with a hot centre (round ends, no hard corners)
   line(w*5,`rgba(255,20,40,${.12*on})`,'lighter');line(w*3.8,`rgba(255,20,40,${.15*on})`,'lighter');
   line(w*3.8,`rgba(4,0,2,${Math.min(1,on*1.6)})`,'source-over');
   line(w*2,`rgba(150,0,18,${on})`,'source-over');line(w*1.6,`rgba(255,30,50,${on})`,'lighter');line(w*.7,`rgba(255,150,160,${.9*on})`,'lighter');line(w*.25,`rgba(255,240,240,${on})`,'lighter');
   // black lightning crackling along the dark edges
   if(!f.cr||R()<.35){f.cr=[];for(const sd of[-1,1]){const sg=[];boltPath(0,sd*w*1.75,L,sd*w*1.75,w*.7,6,sg,.9);f.cr.push(sg)}}ctx.globalCompositeOperation='source-over';for(const sg of f.cr){ctx.strokeStyle=`rgba(6,0,2,${on})`;ctx.lineWidth=3.2;ctx.beginPath();for(const q of sg){ctx.moveTo(q.a[0],q.a[1]);ctx.lineTo(q.b[0],q.b[1])}ctx.stroke()}
   // pulses of power running down the beam
   ctx.globalCompositeOperation='lighter';for(let k=0;k<6;k++){const u=((p*3+k/6)%1)*L;const g=ctx.createRadialGradient(u,0,0,u,0,w*1.2);g.addColorStop(0,`rgba(255,220,220,${.8*on})`);g.addColorStop(1,'rgba(255,40,60,0)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(u,0,w*2.2,w*.9,0,0,6.283);ctx.fill()}
   ctx.restore();
   // the lesser eyes fire thin red-black rays that converge on the cultivator
   {const H=W*.28,SE=[[-.62,-.55],[.62,-.55],[-.78,.35],[.78,.35],[-.42,.95],[.42,.95]];ctx.save();for(const[u,v]of SE){const x0=ex+u*W,y0=band*.3+v*H*1.1;ctx.lineCap='round';ctx.globalCompositeOperation='source-over';ctx.strokeStyle=`rgba(8,0,4,${.85*on})`;ctx.lineWidth=w*.8;ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(X,Y);ctx.stroke();ctx.globalCompositeOperation='lighter';ctx.strokeStyle=`rgba(255,40,60,${.9*on})`;ctx.lineWidth=w*.3;ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(X,Y);ctx.stroke()}ctx.restore()}
   // a dome of black fire swelling over the impact with a crimson rim
   {const dr=z*(big?7:5)*ez(Math.min(1,p*2.2)),da=on*.8;ctx.save();ctx.fillStyle=`rgba(10,0,4,${da*.7})`;ctx.beginPath();ctx.ellipse(X,Y,dr,dr*.8,0,Math.PI,6.283);ctx.ellipse(X,Y,dr,dr*.3,0,0,Math.PI);ctx.fill();ctx.globalCompositeOperation='lighter';ctx.strokeStyle=`rgba(255,40,60,${da})`;ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(X,Y,dr,dr*.8,0,Math.PI,6.283);ctx.stroke();ctx.restore()}
   // a red sun swelling at the pupil hides where the beam leaves, impact flare on the ground
   ctx.save();ctx.globalCompositeOperation='lighter';{const r0=w*1.7;const g=ctx.createRadialGradient(ex,ey,0,ex,ey,r0);g.addColorStop(0,`rgba(255,235,235,${on})`);g.addColorStop(.35,`rgba(255,40,60,${.9*on})`);g.addColorStop(1,'rgba(255,0,30,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(ex,ey,r0,0,6.283);ctx.fill();glowDot(ex,ey,w*3,'#ff2040',.45*on)}
   const r=z*(big?10:7)*(.6+.4*on);let g=ctx.createRadialGradient(X,Y,0,X,Y,r);g.addColorStop(0,`rgba(255,200,200,${on})`);g.addColorStop(.25,`rgba(255,40,60,${.8*on})`);g.addColorStop(1,'rgba(255,0,30,0)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(X,Y,r,r*.45,0,0,6.283);ctx.fill();
   for(let k=0;k<3;k++){const rr=w*(3+k*2+p*8);ctx.strokeStyle=`rgba(255,40,60,${.6*on})`;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(X,Y,rr,rr*.4,0,0,6.283);ctx.stroke()}
   ctx.restore()}});
 // shards of earth torn up and floating skyward
 for(let i=0;i<(big?26:16);i++){const a=R()*6.283,d=1+R()*5,sz=.25+R()*.5,sp=1.5+R()*3,ro=R()*6;fxAdd({layer:'tb',T:2+R(),x:x+Math.cos(a)*d,y:y+Math.sin(a)*d*.5,upd(f,dt){f.y-=sp*dt*(1+f.t)},draw(f,p){const X=sx(f.x),Y=sy(f.y),s=z*sz;ctx.save();ctx.globalAlpha=1-p;ctx.translate(X,Y);ctx.rotate(ro+f.t*1.5);ctx.fillStyle='#2a0c14';ctx.beginPath();ctx.moveTo(-s,-s*.3);ctx.lineTo(-s*.2,-s*.8);ctx.lineTo(s*.9,-s*.1);ctx.lineTo(s*.3,s*.7);ctx.closePath();ctx.fill();ctx.strokeStyle='#ff4040';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(-s*.2,-s*.8);ctx.lineTo(s*.9,-s*.1);ctx.stroke();ctx.restore()}})}
 // a blood-black scar on the ground
 fxAdd({layer:'g',T:big?5:3.5,x,y,draw(f,p){const X=sx(f.x),Y=sy(f.y),R0=z*(big?4:3);ctx.save();ctx.globalAlpha=1-p;const g=ctx.createRadialGradient(X,Y,0,X,Y,R0);g.addColorStop(0,'rgba(10,0,4,.95)');g.addColorStop(.6,'rgba(90,0,16,.7)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(X,Y,R0,R0*.5,0,0,6.283);ctx.fill();ctx.strokeStyle=`rgba(255,40,60,${(1-p)*(.5+.5*Math.sin(p*30))})`;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(X,Y,R0*.8,R0*.4,0,0,6.283);ctx.stroke();ctx.restore()}});
 shock(x,y,'#ff2a40',big?16:11,1,0,big?16:11);shock(x,y,'rgba(20,0,6,1)',big?12:8,1.3,.08,big?22:15);shock(x,y,'#ff8090',big?7:5,.4,0,6);if(big)shake(20)}
function tribFormGrand(form,x,y,big,st,z){
  if(form==='eye'){eyeHit(x,y,big,st,z);return}
 // column of light from the eye and a burning scar for every form
 fxAdd({layer:'tb',T:.7,x,y,draw(f,p){const X=sx(f.x),Y=sy(f.y),q=1-p,w=z*(big?3.4:2.4)*(.5+.5*q);ctx.save();ctx.globalCompositeOperation='lighter';const g=ctx.createLinearGradient(X-w,0,X+w,0);g.addColorStop(0,`rgba(${st.fl},0)`);g.addColorStop(.5,`rgba(255,255,255,${.7*q})`);g.addColorStop(1,`rgba(${st.fl},0)`);ctx.fillStyle=g;ctx.fillRect(X-w,0,w*2,Y);const gg=ctx.createRadialGradient(X,Y,0,X,Y,z*(big?13:9));gg.addColorStop(0,`rgba(255,255,255,${q})`);gg.addColorStop(.25,`rgba(${st.fl},${.7*q})`);gg.addColorStop(1,`rgba(${st.fl},0)`);ctx.fillStyle=gg;ctx.beginPath();ctx.ellipse(X,Y,z*(big?13:9),z*(big?6:4),0,0,6.283);ctx.fill();ctx.restore()}});
 for(let i=0;i<(big?30:18);i++){const a=-Math.PI/2+(R()-.5)*2.6,v=(3+R()*7)*(big?1.4:1),rk=R()<.55;fxAdd({layer:'tb',T:1+R()*.6,x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v*1.4,upd(f,dt){f.x+=f.vx*dt;f.y+=f.vy*dt;f.vy+=14*dt},draw(f,p){const X=sx(f.x),Y=sy(f.y),s=Math.max(1.5,z*(rk?.24:.15));ctx.save();if(!rk)ctx.globalCompositeOperation='lighter';ctx.fillStyle=rk?`rgba(40,30,45,${1-p})`:`rgba(${st.fl},${1-p})`;ctx.fillRect(X-s/2,Y-s/2,s,s);ctx.restore()}})}
 shock(x,y,'#ffffff',big?7:5,.4,0,7);shock(x,y,st.ring,big?15:10,.9,.05,big?16:11);shock(x,y,'rgba(140,120,110,1)',big?11:8,1.4,.12,big?20:14);if(big){shock(x,y,st.ring,20,1.3,.3,12);shake(18)}
 if(form==='palm')fxAdd({layer:'g',T:big?5:3.6,x,y,draw(f,p){const X=sx(f.x),Y=sy(f.y),S=z*(big?9:7);ctx.save();ctx.translate(X,Y-S*.05);ctx.scale(1,.5);ctx.globalAlpha=(1-p)*.8;ctx.fillStyle='rgba(20,14,6,.85)';palmPath(S);ctx.fill();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=(1-p)*(.6+.4*Math.sin(p*40));ctx.strokeStyle=`rgb(${st.fl})`;ctx.lineWidth=3;palmPath(S);ctx.stroke();ctx.restore()}});
 if(form==='sword')for(let i=0;i<6;i++){const a=i*1.047+.4,gx=x+Math.cos(a)*4.2,gy=y+Math.sin(a)*2;fxAdd({layer:'tb',T:1.4,x:gx,y:gy,draw(f,p){drawSword(sy(f.y)+z*.5,sx(f.x),z*.45,st,(1-p)*.85)},end(f){sparks(f.x,f.y,st.sp,10,1,3)}})}
 if(form==='dragon')fxAdd({layer:'tb',T:1.3,x,y,draw(f,p){const X=sx(f.x),Y=sy(f.y)-z,R0=z*(4.5-2.5*p),segs=[];let last=null;for(let i=0;i<=40;i++){const a=i/40*6.283*1.4+p*9,pt=[X+Math.cos(a)*R0*(1-i/80),Y+Math.sin(a)*R0*.45*(1-i/80)-i*z*.03];if(last)segs.push({a:last,b:pt,w:(2.2*(1-i/40)+.4)*z/14});last=pt}drawBoltSegs(segs,0,0,1-p,1)}});
 if(form==='orb')for(let i=0;i<8;i++){const a=i*.785,bx=x+Math.cos(a)*5,by=y+Math.sin(a)*2.6;fxAdd({layer:'tb',T:.5,delay:.15+i*.05,x:bx,y:by,draw(f,p){const X=sx(f.x),Y=sy(f.y),r=z*2.6*ez(Math.min(1,p*2));ctx.save();ctx.globalCompositeOperation='lighter';const g=ctx.createRadialGradient(X,Y,0,X,Y,r);g.addColorStop(0,`rgba(255,255,255,${1-p})`);g.addColorStop(.4,`rgba(${st.fl},${.7*(1-p)})`);g.addColorStop(1,`rgba(${st.fl},0)`);ctx.fillStyle=g;ctx.beginPath();ctx.arc(X,Y,r,0,6.283);ctx.fill();ctx.restore()},end(f){shock(f.x,f.y,st.ring,3,.5,0,5)}})}}
function tribTeleMul(){const st=tst();return st.form?TFORM[st.form].tele:1}
const lerp=(a,b,q)=>a+(b-a)*q,ez=q=>q*q*(3-2*q);
function drawTDragon(p,t,X,Y,st,z){const H0=Y+60,R0=Math.min(cw,ch)*.32,N=54,pts=[];for(let i=0;i<=N;i++){const u=Math.min(1,p*1.12-i*.016);if(u<0)break;const a=u*8.5+1.2,r=R0*Math.pow(1-u,.75),h=H0*Math.pow(1-u,1.35);const wob=Math.sin(i*.55-t*9)*z*.45*(1-u*.5);pts.push([X+Math.cos(a)*r-Math.sin(a)*wob,Y-z-h+Math.sin(a)*r*.38+Math.cos(a)*wob*.5])}
 if(pts.length<2)return;const segs=[];for(let i=1;i<pts.length;i++){const q=i/N;segs.push({a:pts[i-1],b:pts[i],w:(2.6*(1-q)+.5)*z/14})}
 ctx.save();ctx.globalCompositeOperation='lighter';drawBoltSegs(segs.slice().reverse(),0,0,.9,1);for(let i=2;i<pts.length;i+=3){const q=i/N;glowDot(pts[i][0],pts[i][1],z*(.55*(1-q)+.2),'#ffffff',.85)}
 // scales: little crackling arcs along the body
 for(let i=3;i<pts.length;i+=3)if(R()<.5){const s=[],[x,y]=pts[i];boltPath(0,0,(R()-.5)*z*2.2,(R()-.5)*z*1.6,z*.6,3,s,.6);drawBoltSegs(s,x,y,.8,1)}
 // head: horns, glowing eyes, whiskers
 const[hx,hy]=pts[0],[nx,ny]=pts[1],an=Math.atan2(hy-ny,hx-nx),c=Math.cos(an),s=Math.sin(an),hs=z*1.1;glowDot(hx,hy,hs*2.6,`rgb(${st.fl})`,.7);
 for(let i=4;i<pts.length-2;i+=4){const[ax,ay]=pts[i],[bx,by]=pts[i+1],d=Math.atan2(by-ay,bx-ax)-1.5708,L=z*(.9*(1-i/N)+.3);ctx.strokeStyle=`rgba(${st.b[2][0]},.85)`;ctx.lineWidth=Math.max(1,z*.08);ctx.beginPath();ctx.moveTo(ax,ay);ctx.lineTo(ax+Math.cos(d)*L,ay+Math.sin(d)*L);ctx.stroke()}
 ctx.fillStyle=`rgba(${st.b[3][0]},.9)`;ctx.beginPath();ctx.moveTo(hx+c*hs*1.6,hy+s*hs*1.6);ctx.lineTo(hx-s*hs*.75,hy+c*hs*.75);ctx.lineTo(hx-c*hs*.6,hy-s*hs*.6);ctx.lineTo(hx+s*hs*.75,hy-c*hs*.75);ctx.closePath();ctx.fill();
 ctx.strokeStyle=`rgba(${st.b[3][0]},1)`;ctx.lineWidth=Math.max(1.5,z*.12);for(const sg of[-1,1]){ctx.beginPath();ctx.moveTo(hx-c*hs*.2+(-s)*sg*hs*.3,hy-s*hs*.2+c*sg*hs*.3);ctx.quadraticCurveTo(hx-c*hs*1.3+(-s)*sg*hs*1.1,hy-s*hs*1.3+c*sg*hs*1.1,hx-c*hs*2.2+(-s)*sg*hs*.7,hy-s*hs*2.2+c*sg*hs*.7);ctx.stroke()}
 ctx.fillStyle='#ffffff';for(const sg of[-1,1]){ctx.beginPath();ctx.arc(hx+c*hs*.25+(-s)*sg*hs*.32,hy+s*hs*.25+c*sg*hs*.32,Math.max(1.5,z*.13),0,6.283);ctx.fill()}
 for(const sg of[-1,1]){const w=[];boltPath(0,0,-c*hs*3+(-s)*sg*hs*1.6,-s*hs*3+c*sg*hs*1.6,hs*.5,3,w,.5);drawBoltSegs(w,hx+c*hs*.5,hy+s*hs*.5,.9,1)}ctx.restore()}
function palmPath(S){ctx.beginPath();ctx.roundRect(-S*.5,-S*.35,S,S*.85,S*.22);for(const[fx,fw,fh]of[[-.36,.2,.62],[-.12,.21,.75],[.12,.21,.7],[.35,.19,.55]])ctx.roundRect(S*(fx-fw/2),-S*.35-S*fh+S*.08,S*fw,S*fh,S*fw*.5);ctx.save();ctx.rotate(-.9);ctx.roundRect(-S*.62,S*.02,S*.22,S*.55,S*.11);ctx.restore()}
function drawTPalm(p,t,X,Y,st,z){const q=Math.pow(p,2.3),S=lerp(z*2.5,z*8,ez(p)),cy=lerp(tribSrc().y,Y-z*2.2-S*.1,q);ctx.save();ctx.translate(X,cy);ctx.globalCompositeOperation='lighter';
 const g=ctx.createRadialGradient(0,0,0,0,0,S*.9);g.addColorStop(0,`rgba(255,245,200,${.6*p+.2})`);g.addColorStop(.5,`rgba(${st.fl},${.5*p+.15})`);g.addColorStop(1,`rgba(${st.fl},${.25*p+.05})`);ctx.fillStyle=g;palmPath(S);ctx.fill();
 ctx.strokeStyle=`rgba(255,240,190,${.6+.4*p})`;ctx.lineWidth=Math.max(2,z*.16);palmPath(S);ctx.stroke();ctx.fillStyle=`rgba(255,250,230,${.5+.4*p})`;ctx.font=`700 ${S*.38}px serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('罰',0,S*.05);ctx.restore();
 if(R()<.6){const s=[],a=R()*6.283;boltPath(0,0,Math.cos(a)*S*.6,Math.sin(a)*S*.6,S*.2,4,s,.9);drawBoltSegs(s,X+Math.cos(a)*S*.4,cy+Math.sin(a)*S*.4,.9,1)}
 ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.25*p;ctx.fillStyle=`rgb(${st.fl})`;ctx.beginPath();ctx.ellipse(X,Y,S*.7*p,S*.25*p,0,0,6.283);ctx.fill();ctx.restore()}
function drawSkyCrack(p,t,X,cy,st,L){const s=[];let sd=(TRIB?TRIB.n:1)*131;const rr=()=>{sd=(sd*1103515245+12345)&0x7fffffff;return sd/0x7fffffff};const N=14,pts=[];for(let i=0;i<=N;i++)pts.push([X-L/2+L*i/N,cy+(rr()-.5)*L*.12*(1-Math.abs(i/N-.5)*1.4)]);
 ctx.save();ctx.globalCompositeOperation='lighter';const op=Math.min(1,p*1.6);ctx.fillStyle=`rgba(255,250,255,${.9*op})`;ctx.beginPath();for(let i=0;i<=N;i++){const w=(1-Math.abs(i/N-.5)*2)*L*.06*op;ctx.lineTo(pts[i][0],pts[i][1]-w)}for(let i=N;i>=0;i--){const w=(1-Math.abs(i/N-.5)*2)*L*.06*op;ctx.lineTo(pts[i][0],pts[i][1]+w)}ctx.fill();
 glowDot(X,cy,L*.45,`rgb(${st.fl})`,.45*op);for(let i=0;i<N;i++)s.push({a:pts[i],b:pts[i+1],w:2});drawBoltSegs(s,0,0,op,1);ctx.restore()}
function swordPath(z,L){const w=z*.55;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(w,-L*.12);ctx.lineTo(w,-L*.78);ctx.lineTo(w*3.2,-L*.8);ctx.lineTo(w*3.2,-L*.85);ctx.lineTo(w*.7,-L*.86);ctx.lineTo(w*.7,-L);ctx.lineTo(-w*.7,-L);ctx.lineTo(-w*.7,-L*.86);ctx.lineTo(-w*3.2,-L*.85);ctx.lineTo(-w*3.2,-L*.8);ctx.lineTo(-w,-L*.78);ctx.lineTo(-w,-L*.12);ctx.closePath()}
function drawSword(tipY,X,z,st,al){const L=z*11;ctx.save();ctx.translate(X,tipY);ctx.globalCompositeOperation='lighter';const g=ctx.createLinearGradient(-z,0,z,0);g.addColorStop(0,`rgba(${st.fl},${.5*al})`);g.addColorStop(.5,`rgba(255,255,255,${.95*al})`);g.addColorStop(1,`rgba(${st.fl},${.5*al})`);ctx.fillStyle=g;swordPath(z,L);ctx.fill();
 ctx.strokeStyle=`rgba(${st.b[2][0]},${al})`;ctx.lineWidth=Math.max(1.5,z*.1);swordPath(z,L);ctx.stroke();ctx.fillStyle=`rgba(255,255,255,${al})`;ctx.fillRect(-z*.08,-L*.76,z*.16,L*.6);ctx.fillStyle=`rgba(${st.b[1][0]},${al})`;ctx.font=`700 ${Math.max(8,z*.5)}px serif`;ctx.textAlign='center';ctx.textBaseline='middle';for(let i=0;i<4;i++)ctx.fillText('天劫斬道'[i],0,-L*(.25+i*.13));glowDot(0,-L*.83,z*1.4,`rgb(${st.fl})`,.6*al);ctx.restore()}
function drawSwordForm(p,t,X,Y,st,z,band){const cy=band*.5;drawSkyCrack(Math.min(1,p*1.5),t,X,cy,st,Math.min(cw*.7,z*26));if(p<.5)return;const q=(p-.5)/.5,tip=lerp(cy+z*2,Y-z*.2,Math.pow(q,2.6));drawSword(tip,X,z,st,Math.min(1,q*3))}
function drawOrbForm(p,t,X,Y,st,z){const C=[X,Y-z*7.5],n=14;ctx.save();ctx.globalCompositeOperation='lighter';const g0=Math.min(1,p/.75),RS=z*(.4+2.1*g0);
 if(p<.8){for(let i=0;i<n;i++){const a=i*2.399+t*.4,d0=Math.max(cw,ch)*.55,q=Math.min(1,g0*1.08-i*.012),d=d0*(1-ez(Math.max(0,q))),x=C[0]+Math.cos(a)*d,y=C[1]+Math.sin(a)*d*.6;if(q<1){const d2=d0*(1-ez(Math.max(0,q-.06))),px=C[0]+Math.cos(a-.05)*d2,py=C[1]+Math.sin(a-.05)*d2*.6;ctx.strokeStyle=`rgba(${st.fl},.55)`;ctx.lineWidth=z*.35;ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(x,y);ctx.stroke();glowDot(x,y,z*.9,`rgb(${st.fl})`,.85);const s=[];boltPath(0,0,(C[0]-x)*.25,(C[1]-y)*.25,z*.6,3,s,.6);drawBoltSegs(s,x,y,.7,1)}}}
 const cy=p<.8?C[1]:lerp(C[1],Y-z*.6,Math.pow((p-.8)/.2,2));const g=ctx.createRadialGradient(X,cy,0,X,cy,RS*1.8);g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(.35,`rgba(${st.fl},.8)`);g.addColorStop(1,`rgba(${st.fl},0)`);ctx.fillStyle=g;ctx.beginPath();ctx.arc(X,cy,RS*1.8,0,6.283);ctx.fill();
 for(let i=0;i<4;i++){const s=[],a=R()*6.283;boltPath(0,0,Math.cos(a)*RS*1.6,Math.sin(a)*RS*1.6,RS*.5,4,s,.8);drawBoltSegs(s,X,cy,1,1)}
 ctx.lineWidth=2;for(let k=0;k<3;k++){ctx.strokeStyle=`rgba(${k?st.fl:'255,255,255'},.7)`;ctx.beginPath();ctx.ellipse(X,cy,RS*2.3,RS*.7,t*1.5+k*1.05,0,6.283);ctx.stroke();const a=t*4+k*2;glowDot(X+Math.cos(a)*RS*2.3*Math.cos(t*1.5+k*1.05)-Math.sin(a)*RS*.7*Math.sin(t*1.5+k*1.05),cy+Math.cos(a)*RS*2.3*Math.sin(t*1.5+k*1.05)+Math.sin(a)*RS*.7*Math.cos(t*1.5+k*1.05),z*.5,'#ffffff',.9)}ctx.restore()}
function formGlory(form,p,t,st,band,X,Y,z){if(form==='eye')return;const S0=tribSrc();ctx.save();ctx.globalCompositeOperation='lighter';
 // the eye of heaven flares and pours rays down
 glowDot(S0.x,S0.y,z*(4+8*p),`rgb(${st.fl})`,.35+.4*p);for(let i=0;i<9;i++){const a=Math.PI/2+(i-4)*.13+Math.sin(t*1.3+i)*.03,L=(Y-S0.y)*(.6+.5*p);ctx.strokeStyle=`rgba(${st.fl},${.07+.08*p})`;ctx.lineWidth=z*(1.4+p);ctx.beginPath();ctx.moveTo(S0.x,S0.y);ctx.lineTo(S0.x+Math.cos(a)*L,S0.y+Math.sin(a)*L);ctx.stroke()}
 if(form==='palm'){const q=Math.pow(p,2.3),S=lerp(z*2.5,z*8,ez(p)),cy=lerp(S0.y,Y-z*2.2-S*.1,q);
  for(let i=0;i<14;i++){const a=t*.4+i*.449,L=S*(1.4+.25*Math.sin(t*3+i));ctx.strokeStyle=`rgba(255,220,120,${.12+.1*p})`;ctx.lineWidth=S*.09;ctx.beginPath();ctx.moveTo(X,cy);ctx.lineTo(X+Math.cos(a)*L,cy+Math.sin(a)*L);ctx.stroke()}
  ctx.save();ctx.translate(X,cy);ctx.rotate(-t*.8);ctx.strokeStyle=`rgba(255,215,110,${.5+.3*p})`;ctx.lineWidth=2;for(const k of[1.05,.9]){ctx.beginPath();ctx.arc(0,0,S*k,0,6.283);ctx.stroke()}ctx.fillStyle=`rgba(255,235,170,${.6+.3*p})`;ctx.font=`700 ${Math.max(9,S*.12)}px serif`;ctx.textAlign='center';ctx.textBaseline='middle';for(let i=0;i<12;i++){const a=i*.5236;ctx.save();ctx.rotate(a);ctx.fillText('天罰鎮魔誅邪掌印如來雷霆'[i],0,-S*.975);ctx.restore()}ctx.restore();
  for(let k=1;k<=3;k++){const pp=Math.max(0,p-k*.06),qq=Math.pow(pp,2.3),SS=lerp(z*2.5,z*8,ez(pp)),yy=lerp(S0.y,Y-z*2.2-SS*.1,qq);ctx.save();ctx.translate(X,yy);ctx.globalAlpha=.12/k*3;ctx.fillStyle=`rgb(${st.fl})`;palmPath(SS);ctx.fill();ctx.restore()}}
 if(form==='sword'){const cy=band*.5;for(let i=0;i<5;i++){const a=Math.PI/2+(i-2)*.22;ctx.strokeStyle=`rgba(${st.fl},${.1+.15*p})`;ctx.lineWidth=z*1.2;ctx.beginPath();ctx.moveTo(X,cy);ctx.lineTo(X+Math.cos(a)*ch,cy+Math.sin(a)*ch);ctx.stroke()}
  for(let i=0;i<6;i++){const ti=.5+i*.06;if(p<ti)continue;const q=Math.min(1,(p-ti)/.3),a=i*1.047+.4,gx=X+Math.cos(a)*z*4.2,gy=Y+Math.sin(a)*z*2,tip=lerp(cy,gy,Math.pow(q,2.4));drawSword(tip,lerp(X,gx,q),z*.45,st,Math.min(1,q*3)*.85)}}
 if(form==='dragon'&&p>.55&&p<.85){const q=(p-.55)/.3,H0=Y+60,u=Math.min(1,p*1.12),R0=Math.min(cw,ch)*.32,a=u*8.5+1.2,hx=X+Math.cos(a)*R0*Math.pow(1-u,.75),hy=Y-z-H0*Math.pow(1-u,1.35)+Math.sin(a)*R0*Math.pow(1-u,.75)*.38;for(let k=0;k<3;k++){const rr=z*(2+q*8+k*2.5);ctx.strokeStyle=`rgba(${st.fl},${(1-q)*.6})`;ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(hx,hy,rr,rr*.6,0,0,6.283);ctx.stroke()}}
 if(form==='orb'){const C=[X,Y-z*7.5];for(let i=0;i<3;i++){const rr=z*(6+i*3)*(1-p*.6);ctx.strokeStyle=`rgba(${st.fl},${.15+.2*p})`;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(C[0],C[1],rr,rr*.35,0,t*(i%2?1:-1)*.8,t*(i%2?1:-1)*.8+4.5);ctx.stroke()}}
 ctx.restore()}
function drawTribForm(form,p,t,st,band){const X=sx(PL.x),Y=sy(PL.y),z=TZ();formGlory(form,p,t,st,band,X,Y,z);if(form==='dragon')drawTDragon(p,t,X,Y,st,z);else if(form==='palm')drawTPalm(p,t,X,Y,st,z);else if(form==='sword')drawSwordForm(p,t,X,Y,st,z,band);else if(form==='eye')drawEyeForm(p,t,X,Y,st,z,band);else drawOrbForm(p,t,X,Y,st,z)}
function tribFormHit(form,x,y,big,st){const z=TZ();tribFormGrand(form,x,y,big,st,z);
 if(form==='sword')fxAdd({layer:'tb',T:big?1.2:.8,x,y,draw(f,p){const X=sx(f.x),Y=sy(f.y);drawSword(Y+z*1.2,X,z*(big?1.3:1),st,1-p);ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=(1-p)*.6;const pg=ctx.createLinearGradient(X-z*2,0,X+z*2,0);pg.addColorStop(0,`rgba(${st.fl},0)`);pg.addColorStop(.5,'rgba(255,255,255,.9)');pg.addColorStop(1,`rgba(${st.fl},0)`);ctx.fillStyle=pg;ctx.fillRect(X-z*2,0,z*4,Y);ctx.restore()}});
 if(form==='orb')fxAdd({layer:'tb',T:.8,x,y,draw(f,p){const X=sx(f.x),Y=sy(f.y),r=z*(big?10:6.5)*ez(Math.min(1,p*1.6));ctx.save();ctx.globalCompositeOperation='lighter';const g=ctx.createRadialGradient(X,Y,r*.2,X,Y,r);g.addColorStop(0,`rgba(255,255,255,${.6*(1-p)})`);g.addColorStop(.7,`rgba(${st.fl},${.45*(1-p)})`);g.addColorStop(1,`rgba(${st.fl},0)`);ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(X,Y,r,r*.6,0,3.1416,6.283);ctx.ellipse(X,Y,r,r*.35,0,0,3.1416);ctx.fill();ctx.restore()}});
 if(form==='dragon')for(let i=0;i<(big?4:2);i++)fxAdd({layer:'tb',T:.45,delay:i*.08,x,y,draw(f,p){const X=sx(f.x),Y=sy(f.y);if(!f.s||R()<.2){f.s=[];boltPath((R()-.5)*cw*.3,-Y-30,0,0,Y*.2,8,f.s,big?4:3)}drawBoltSegs(f.s,X,Y,(1-p)*(R()<.6?1:.4),1)}});
 // ground cracks for every form
 const cr=[];for(let i=0;i<(big?12:7);i++){const a=R()*6.283,L=z*(2.5+R()*(big?6:3.5)),s=[];boltPath(0,0,Math.cos(a)*L,Math.sin(a)*L*.5,z*.7,4,s,1);cr.push(s)}
 fxAdd({layer:'tb',T:1.4,x,y,draw(f,p){const X=sx(f.x),Y=sy(f.y);for(const s of cr)drawBoltSegs(s,X,Y,(1-p)*.9,.7)}})}

// ═════════════ ร่างสวรรค์ look: the body becomes living galaxy (starfield skin, nebula, glowing rim) inside a turning galactic halo
const HBK=6;let HBC=null,HBST=null;
function cosmicSpr(s,t){const K=HBK,W=s.width*K,H=s.height*K;if(!HBC||HBC.width!==W+8||HBC.height!==H+8){HBC=document.createElement('canvas');HBC.width=W+8;HBC.height=H+8;HBST=Array.from({length:110},()=>[Math.random(),Math.random(),Math.random()*6.28,Math.random()])}
 const c=HBC.getContext('2d'),O=4;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,HBC.width,HBC.height);c.imageSmoothingEnabled=false;
 // glowing rim: the silhouette stamped around in pale cyan
 c.globalCompositeOperation='source-over';for(const[dx,dy]of[[-4,0],[4,0],[0,-4],[0,4],[-3,-3],[3,3],[-3,3],[3,-3]])c.drawImage(s,O+dx,O+dy,W,H);c.globalCompositeOperation='source-in';const rg=c.createLinearGradient(0,0,0,HBC.height);rg.addColorStop(0,'#ffffff');rg.addColorStop(.5,'#b8e8ff');rg.addColorStop(1,'#c9a8ff');c.fillStyle=rg;c.fillRect(0,0,HBC.width,HBC.height);
 // body: deep space with drifting nebula and twinkling stars, clipped to the silhouette
 const b=document.createElement('canvas');b.width=W;b.height=H;const g=b.getContext('2d');g.fillStyle='#0b0a2e';g.fillRect(0,0,W,H);g.globalCompositeOperation='lighter';
 for(let i=0;i<5;i++){const x=W*(.5+.45*Math.sin(t*.4+i*1.7)),y=H*(.5+.45*Math.cos(t*.33+i*2.3)),r=W*(.5+.2*Math.sin(t+i)),q=g.createRadialGradient(x,y,0,x,y,r),cl=['120,60,255','40,140,255','255,70,190','60,220,255','170,90,255'][i];q.addColorStop(0,`rgba(${cl},.95)`);q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(0,0,W,H)}
 // a small spiral turning in the chest
 const cx=W*.5,cy=H*.52;for(let k=0;k<70;k++){const q=k/70,an=t*1.2+q*7,r=q*W*.32;g.fillStyle=`rgba(255,250,230,${(1-q)*.8})`;g.fillRect(cx+Math.cos(an)*r,cy+Math.sin(an)*r*.6,2,2);g.fillRect(cx-Math.cos(an)*r,cy-Math.sin(an)*r*.6,2,2)}
 const cg=g.createRadialGradient(cx,cy,0,cx,cy,W*.14);cg.addColorStop(0,'rgba(255,255,255,.95)');cg.addColorStop(1,'rgba(255,220,160,0)');g.fillStyle=cg;g.fillRect(0,0,W,H);
 for(const[u,v,ph,sz]of HBST){const a=.35+.65*Math.abs(Math.sin(t*2.2+ph));g.fillStyle=`rgba(255,255,255,${a})`;const z=sz<.2?5:3;g.fillRect(u*W,v*H,z,z)}
 g.globalCompositeOperation='destination-in';g.imageSmoothingEnabled=false;g.drawImage(s,0,0,W,H);
 // keep a whisper of the original shading so the figure still reads
 g.globalCompositeOperation='source-atop';g.globalAlpha=.16;g.drawImage(s,0,0,W,H);g.globalAlpha=1;
 c.globalCompositeOperation='source-over';c.drawImage(b,O,O);return HBC}
function hbBack(t,bob){const z=TZ(),X=sx(PL.x),Y=sy(PL.y+bob)-z*.9,G=galSpr({id:'hbody',x:3,y:5,t:1,our:0}),R=z*3.4;ctx.save();ctx.globalCompositeOperation='lighter';glowDot(X,Y,R*1.25,'#8a5aff',.28+.06*Math.sin(t*3));
 ctx.translate(X,Y);ctx.save();ctx.scale(1,.42);ctx.rotate(t*.6);ctx.globalAlpha=.85;ctx.drawImage(G.cv,-R,-R,R*2,R*2);ctx.restore();
 ctx.globalAlpha=.4;ctx.strokeStyle='#bfe8ff';ctx.lineWidth=1.2;for(let i=0;i<3;i++){const rr=R*(.62+i*.2),a0=t*(1.2-i*.3)+i*2;ctx.beginPath();ctx.ellipse(0,0,rr,rr*.3,0,a0,a0+3.6);ctx.stroke();ctx.fillStyle='#ffffff';ctx.globalAlpha=.9;ctx.fillRect(Math.cos(a0+3.6)*rr-1.5,Math.sin(a0+3.6)*rr*.3-1.5,3,3);ctx.globalAlpha=.4}ctx.restore()}

// ── ทัณฑ์ลับเนตรโลหิตสวรรค์: may appear at any tribulation (3%), always at สรรสร้าง, or when an ancestor seal is held; seen only once
function eyeRoll(r){if(!S||S.eyeSeen)return 0;let e=0;if(r>=MAXR)e=1;else if((S.eyeSeal||0)>0){S.eyeSeal--;e=1;log('ตราบรรพชนผู้หลุดพ้นแตกสลาย ดึงสายตาของเนตรโลหิตสวรรค์ลงมา','war')}else if(R()<.03)e=1;if(e)S.eyeSeen=1;return e}
function eyeIntro(){banner('ทัณฑ์ลับ','เนตรโลหิตสวรรค์ลืมตา · ลำแสงรุนแรงกว่าทัณฑ์ปกติ 2 เท่า','#ff4a60',3.2,1,1);shake(10);log('ฟ้าแยกออก ดวงตาสีเลือดจ้องลงมา ทัณฑ์ลับเนตรโลหิตสวรรค์ปรากฏ! หากรอดครบ 9 ลำแสง รากวิญญาณจะถูกหลอมใหม่','war');dirty=1}
function eyeReward(){S.p.root={t:ALLR,el:EL.concat(EL_V)};PS=pst();S.p.hp=PS.mhp;const cs=EL.concat(EL_V);for(let i=0;i<cs.length;i++)setTimeout(()=>{if(SC)sparks(PL.x,PL.y,ELC[cs[i]]||'#fff',30,1,4)},i*220);
 setTimeout(()=>{banner('รากวิญญาณต้นกำเนิดสรรพสิ่ง','รอดจากเนตรโลหิตสวรรค์ · ทุกธาตุในฟ้าดินรวมอยู่ในร่าง',ROOTS[ALLR].c,3.6,1);if(SC)pillar(PL.x,PL.y,'#ff4a60',2,1)},1400);
 log(`ผ่านทัณฑ์ลับเนตรโลหิตสวรรค์! รากวิญญาณกลายเป็น${ROOTS[ALLR].n} · ${ROOTS[ALLR].d}`,'gold');if(typeof buildSkbar==='function')buildSkbar();dirty=1;save()}
// ── รอยแยกเนตรโลหิต: one per land, guarded by a demon as strong as that land; the guardian drops ตราบรรพชนผู้หลุดพ้น
SITE.eyer={n:['รอยแยกเนตรโลหิต'],g:'眼',c:'#ff4a60',d:'ตราบรรพชนผู้หลุดพ้น'};
function ensureEyeRift(w){const D=S.W[w];if(!D||!D.sites||D.sites.some(s=>s.kind==='eyer')||!WD[w])return;const t=getTerr(w);let p=null;
 for(let k=0;k<6000&&!p;k++){const x=30+Math.floor(R()*(WW-60)),y=30+Math.floor(R()*(WH-60));if(!wWalkT(t,x,y)||!wWalkT(t,x+1,y)||!wWalkT(t,x,y+1)||!wWalkT(t,x-1,y))continue;if(D.cities.concat(D.sects).some(c=>hyp(c.x-x,c.y-y)<30))continue;p={x:x+.5,y:y+.5}}
 if(!p)p={x:D.plat.x-7,y:D.plat.y};const L0=WD[w].L0||1,L1=WD[w].L1||L0+20;D.sites.push({id:uid(),w,x:p.x,y:p.y,L:clamp(L1-2,L0,wcap(w)),kind:'eyer',site:1,name:'รอยแยกเนตรโลหิต',until:0,cs:(Math.random()*1e9)|0})}
let ERSPR=null;
function erSmoke(){if(ERSPR)return ERSPR;const N=256,cv=document.createElement('canvas');cv.width=cv.height=N;const c=cv.getContext('2d'),C=N/2;
 // swirling crimson smoke disc, painted once
 for(let i=0;i<260;i++){const a=i*.37+Math.sin(i)*.5,r=C*(.15+.8*((i*.618)%1)),x=C+Math.cos(a)*r,y=C+Math.sin(a)*r,rr=C*(.12+.18*((i*.31)%1)),dk=(i*.73)%1;const g=c.createRadialGradient(x,y,0,x,y,rr);g.addColorStop(0,dk<.55?'rgba(20,0,6,.35)':'rgba(150,10,30,.22)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(x-rr,y-rr,rr*2,rr*2)}
 const m=c.createRadialGradient(C,C,C*.3,C,C,C);m.addColorStop(0,'rgba(0,0,0,1)');m.addColorStop(1,'rgba(0,0,0,0)');c.globalCompositeOperation='destination-in';c.fillStyle=m;c.fillRect(0,0,N,N);return ERSPR=cv}
function drawEyeRiftAt(X,Y,z,t){const W=z*3.6,H=W*.3,pu=.5+.5*Math.sin(t*2.2);ctx.save();
 // 1) dark turning smoke vortex and a wide blood aura
 const sm=erSmoke();for(let k=0;k<3;k++){ctx.save();ctx.translate(X,Y);ctx.scale(1,.55);ctx.rotate(t*(.12+.06*k)*(k%2?-1:1)+k);const R0=W*(2.6-k*.5);ctx.globalAlpha=.85;ctx.drawImage(sm,-R0,-R0,R0*2,R0*2);ctx.restore()}
 ctx.globalCompositeOperation='lighter';{const g=ctx.createRadialGradient(X,Y,0,X,Y,W*2.4);g.addColorStop(0,`rgba(255,40,60,${.45+.15*pu})`);g.addColorStop(.35,`rgba(200,10,40,${.22+.08*pu})`);g.addColorStop(1,'rgba(120,0,20,0)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(X,Y,W*2.4,W*1.5,0,0,6.283);ctx.fill()}
 // 2) god-rays fanning out from the eye
 for(let i=0;i<14;i++){const a=i*.4488+t*.15,L=W*(1.6+.5*Math.sin(t*1.7+i*2)),sp=.06;ctx.fillStyle=`rgba(255,60,80,${.07+.05*Math.sin(t*3+i)})`;ctx.beginPath();ctx.moveTo(X,Y);ctx.lineTo(X+Math.cos(a-sp)*L,Y+Math.sin(a-sp)*L*.6);ctx.lineTo(X+Math.cos(a+sp)*L,Y+Math.sin(a+sp)*L*.6);ctx.closePath();ctx.fill()}
 // 3) slow pulse rings on the ground
 for(let k=0;k<3;k++){const q=(t*.35+k/3)%1;ctx.strokeStyle=`rgba(255,50,70,${.45*(1-q)})`;ctx.lineWidth=Math.max(1,z*.12*(1-q));ctx.beginPath();ctx.ellipse(X,Y+H*3,W*(.6+2*q),W*(.6+2*q)*.32,0,0,6.283);ctx.stroke()}
 // 4) embers and ash rising
 for(let i=0;i<26;i++){const h=Math.abs(Math.sin(i*91.7)*1e4%1),h2=Math.abs(Math.sin(i*13.3)*1e4%1),q=(t*(.18+.2*h2)+h)%1,ex=X+(h-.5)*W*3.2+Math.sin(t*2+i)*z*.3,ey=Y+H*2-q*W*2.4,r=Math.max(1,z*(.06+.08*h2));if(i%3)glowDot(ex,ey,r*3,'#ff3050',.8*(1-q));else{ctx.fillStyle=`rgba(20,0,6,${.8*(1-q)})`;ctx.fillRect(ex-r,ey-r,r*2,r*2)}}
 ctx.globalCompositeOperation='source-over';
 // 5) the torn slit (original shape) with glowing seams and long cracks of light
 const slit=()=>{ctx.beginPath();ctx.moveTo(X-W*1.5,Y-H*.2);for(let i=0;i<=12;i++){const u=i/12,x=X-W*1.1+u*W*2.2,j=Math.sin(i*7.3)*H*.25;ctx.lineTo(x,Y-H*(1.1-.6*Math.abs(u-.5)*2)+j)}ctx.lineTo(X+W*1.5,Y-H*.2);for(let i=12;i>=0;i--){const u=i/12,x=X-W*1.1+u*W*2.2,j=Math.sin(i*5.1)*H*.3;ctx.lineTo(x,Y+H*(1-.6*Math.abs(u-.5)*2)+j)}ctx.closePath()};
 ctx.save();ctx.globalCompositeOperation='lighter';ctx.strokeStyle=`rgba(255,40,60,${.5+.3*pu})`;ctx.lineWidth=Math.max(1,z*.08);ctx.shadowColor='#ff2040';ctx.shadowBlur=z*1.2;
 for(const[a1,b1,c1,d1]of[[-1.5,-.2,-2.6,-.6],[1.5,-.2,2.8,-1.1],[-1.2,.3,-2.1,.9],[1.1,.4,2,.8],[-.6,-.9,-1,-1.8],[.7,-.8,1.3,-1.7]]){ctx.beginPath();ctx.moveTo(X+a1*W,Y+b1*H*3);ctx.lineTo(X+c1*W,Y+d1*H*3);ctx.stroke()}ctx.restore();
 ctx.save();slit();ctx.fillStyle='rgba(8,0,3,.97)';ctx.fill();
 // inner depth: a dim red glow inside the tear
 ctx.clip();{const g=ctx.createRadialGradient(X,Y,0,X,Y,W*1.2);g.addColorStop(0,`rgba(140,0,24,${.55+.2*pu})`);g.addColorStop(1,'rgba(20,0,6,0)');ctx.fillStyle=g;ctx.fillRect(X-W*1.6,Y-H*2,W*3.2,H*4)}ctx.restore();
 ctx.save();ctx.globalCompositeOperation='lighter';slit();ctx.shadowColor='#ff2040';ctx.shadowBlur=z*1.4;ctx.strokeStyle=`rgba(255,${70+50*pu|0},90,.95)`;ctx.lineWidth=Math.max(1.2,z*.12);ctx.stroke();ctx.shadowBlur=0;ctx.strokeStyle='rgba(255,200,205,.6)';ctx.lineWidth=Math.max(.8,z*.04);ctx.stroke();ctx.restore();
 // blood drips
 for(let i=0;i<5;i++){const dx=X+(i-2)*W*.2,L=H*(1.2+Math.abs(Math.sin(i*3.1))*2)*(1+.25*Math.sin(t*2+i));const g=ctx.createLinearGradient(0,Y+H*.8,0,Y+H+L);g.addColorStop(0,'rgba(255,60,80,.95)');g.addColorStop(1,'rgba(120,0,20,0)');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(dx-W*.035,Y+H);ctx.lineTo(dx+W*.035,Y+H);ctx.lineTo(dx,Y+H+L);ctx.fill()}
 // 6) the great eye with a burning pupil, plus lesser eyes blinking
 const o=.8+.2*Math.sin(t*.8);ctx.save();almond(ctx,X,Y,W*.36,H*.6*o,0);const sg=ctx.createRadialGradient(X,Y,0,X,Y,W*.4);sg.addColorStop(0,'#fff4ee');sg.addColorStop(1,'#d07080');ctx.fillStyle=sg;ctx.fill();ctx.clip();const ir=H*.55,ix=X+Math.sin(t*.5)*W*.06;const ig=ctx.createRadialGradient(ix,Y,0,ix,Y,ir);ig.addColorStop(0,'#ffe0e6');ig.addColorStop(.25,'#ff2a40');ig.addColorStop(.7,'#8a0616');ig.addColorStop(1,'#2a0006');ctx.fillStyle=ig;ctx.beginPath();ctx.arc(ix,Y,ir,0,6.283);ctx.fill();ctx.restore();
 ctx.strokeStyle='#ff3a50';ctx.lineWidth=Math.max(1,z*.08);almond(ctx,X,Y,W*.36,H*.6*o,0);ctx.stroke();
 ctx.globalCompositeOperation='lighter';glowDot(ix,Y,ir*(1.6+.6*pu),'#ff3050',.9);ctx.fillStyle='rgba(255,240,240,.95)';ctx.beginPath();for(let i=0;i<8;i++){const a=i*.785+t,r=i%2?ir*.12:ir*.6;ctx.lineTo(ix+Math.cos(a)*r,Y+Math.sin(a)*r)}ctx.closePath();ctx.fill();ctx.globalCompositeOperation='source-over';
 for(const[u,v,k]of[[-.7,-.25,0],[.62,-.3,1],[.85,.1,2],[.55,.4,3],[-.55,.35,4]]){const bl=Math.sin(t*1.3+k*1.7)>.93?.1:1;eyeSmall(X+u*W,Y+v*H*2,W*.085,bl,Math.sin(t*.5),.3,t);ctx.save();ctx.globalCompositeOperation='lighter';glowDot(X+u*W,Y+v*H*2,W*.12,'#ff3050',.5*bl);ctx.restore()}
 ctx.restore()}
{const _os=openSite,_gs=goSite,_sc=siteClear,_ds=drawSite;
 openSite=function(s){if(s.kind!=='eyer')return _os(s);const[r,ss]=rsOf(s.L+3);
  if(s.done){modal(headH('眼',s.name,'รอยแยกปิดสนิทแล้ว','#7a2030')+'<p>เหลือเพียงรอยแผลสีเลือดจาง ๆ บนผืนดิน ดวงตาไม่จ้องมองอีกต่อไป</p>');return}
  modal(headH('眼',s.name,`รอยแยกประหลาดแห่ง${WD[s.w].n}`,'#ff4a60')+`<p>รอยฉีกสีดำกลางอากาศ มีดวงตาสีเลือดจ้องกลับมา ภายในมี<b>อสูรเฝ้ารอยแยก</b>ระดับ <b style="color:${rCol(r)}">${rName(r,ss)}</b> · ${dangerH(r,ss)}</p><p>ว่ากันว่าอสูรตนนี้กลืน<b style="color:#ff4a60">ตราบรรพชนผู้หลุดพ้น</b>ไว้ ผู้ถือตราจะถูก<b>เนตรโลหิตสวรรค์</b>จ้องมองในการฝ่าเคราะห์ครั้งถัดไปอย่างแน่นอน</p><p class="note">ตราที่มีอยู่: ${S.eyeSeal||0}${S.eyeSeen?' · ท่านเผชิญเนตรโลหิตสวรรค์ไปแล้ว ตรานี้จะไม่ทำงานอีก':''} · ตราจะถูกใช้เองเมื่อเริ่มทัณฑ์สวรรค์ครั้งถัดไป</p><button class="go" style="background:#a01828;color:#fff" data-a="site:${s.id}">ก้าวเข้าสู่รอยแยก</button>`)};
 goSite=function(s){if(s.kind!=='eyer')return _gs(s);if(s.done)return;const[r,ss]=rsOf(s.L+3);loading(s.name,`อสูรเฝ้ารอยแยก ${rName(r,ss)}`,()=>{const sc=dunScene(s);sc.site=s;
  for(const p of sc.spawnAt||[])sc.foes.push(mkFoe(clamp(s.L+ri(-1,2),1,wcap(s.w)),s.w,p.x,p.y));
  sc.foes.push(mkFoe(clamp(s.L+3,1,wcap(s.w)),s.w,sc.bossAt.x,sc.bossAt.y,{boss:1,T:{n:'อสูรเฝ้ารอยแยก',sp:'ape',pal:['#ff3a50','#1a0208'],hp:2.6,at:1.6,df:1.5},name:'อสูรเฝ้ารอยแยกเนตรโลหิต'}));
  const fl=[];for(let i=0;i<sc.W*sc.H;i++)if(sc.walk[i]&&hyp(i%sc.W-sc.start.x,((i/sc.W)|0)-sc.start.y)>4)fl.push(i);for(let k=0;k<3&&fl.length;k++){const i=fl.splice(Math.floor(R()*fl.length),1)[0];sc.items.push({k:'chest',x:i%sc.W+.5,y:((i/sc.W)|0)+.5})}
  sc.eyer=1;setScene(sc,sc.start.x+1,sc.start.y);S.p.where={k:'dun',id:s.id,w:s.w};toast('สังหารอสูรเฝ้ารอยแยกที่ส่วนลึกสุด','war')})};
 siteClear=function(e){const s=SC.site;if(!s||s.kind!=='eyer')return _sc(e);s.done=1;s.until=1e12;S.eyeSeal=(S.eyeSeal||0)+1;if(typeof bmGive==='function')bmGive();SC.objs.push({k:'exit',...nearWalk(SC,e.x+1.5,e.y),r:1.3,portal:1});
  banner('ตราบรรพชนผู้หลุดพ้น','อสูรเฝ้ารอยแยกล้ม · รอยแยกปิดลง','#ff4a60',3,1);log(`ปราบอสูรเฝ้ารอยแยกเนตรโลหิตแห่ง${WD[s.w].n} ได้รับตราบรรพชนผู้หลุดพ้น (มี ${S.eyeSeal})`,'gold');sparks(e.x,e.y,'#ff4a60',40,1,5);dirty=1;save()};
 drawSite=function(o,t){const s=o.ref;if(s.kind!=='eyer')return _ds(o,t);if(s.done)return;const z=TZ();drawEyeRiftAt(sx(o.x),sy(o.y)-z*3,z,t);label(`眼 ${s.name}`,o.x,o.y-6,'#ff8a98',11,1)}}
