
// ═════════════ v85: โรงเตี๊ยมเดินเข้าได้ · เคาน์เตอร์เช่าห้อง · ห้องนอน · โซนบาร์ถามข่าว (จ่ายค่าข่าวเล็กน้อย)
const INW=34,INH=24;
function innScene(st){const W=INW,H=INH,sc=mkScene('inn',W,H);sc.ref=st;sc.w=st.w;sc.inn=1;const t=sc.t,I=(x,y)=>y*W+x;
 sc.pal={0:[150,108,66],3:[96,62,38],4:[84,52,30],8:[120,84,50]};
 t.fill(0);for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(x<1||y<1||x>=W-1||y>=H-1)t[I(x,y)]=3;
 for(let x=15;x<=17;x++)t[I(x,H-1)]=8;
 // bedroom wing (top right): corridor wall with three doors, two inner walls
 for(let x=20;x<W-1;x++)t[I(x,8)]=3;for(let y=1;y<8;y++){t[I(20,y)]=3;t[I(24,y)]=3;t[I(28,y)]=3}for(const dx of[22,26,30])t[I(dx,8)]=0;
 // counter (top left)
 for(let x=3;x<=11;x++)t[I(x,5)]=4;
 // bar counter along the left wall, tables in the hall
 for(let y=11;y<=19;y++)t[I(3,y)]=4;
 sc.tables=[[8,12],[13,12],[8,17],[13,17],[24,14],[29,14],[24,19],[29,19]];for(const[x,y]of sc.tables){t[I(x,y)]=4;t[I(x+1,y)]=4}
 for(let i=0;i<W*H;i++)sc.walk[i]=IWALK[t[i]];
 sc.beds=[[22,3],[26,3],[30,3]].map(([x,y])=>({x,y}));for(const b of sc.beds){sc.walk[I(b.x,b.y)]=0;sc.walk[I(b.x,b.y+1)]=0}
 sc.name='โรงเตี๊ยม · '+st.name;bakeInterior(sc);innPaint(sc);
 sc.objs.push({k:'iexit',x:16.5,y:H-1.3,r:1.6,lab:'ออกจากโรงเตี๊ยม',use:()=>innLeave()});
 sc.objs.push({k:'icnt',x:7.5,y:6.7,r:1.8,lab:'เคาน์เตอร์ · เช่าห้องพัก',use:()=>openInnDesk()});
 sc.beds.forEach((b,i)=>sc.objs.push({k:'ibed',x:b.x+.5,y:b.y+2.6,r:1.5,lab:`ห้อง ${i+1} · นอนพักผ่อน`,use:()=>innSleep(i)}));
 for(const[x,y]of[[6,3],[14,9],[24,11],[30,11],[10,21],[24,21]])sc.objs.push({k:'ilamp',x,y,r:0,draw:(o,tt)=>{ctx.save();ctx.globalCompositeOperation='lighter';glowDot(sx(o.x),sy(o.y),TZ()*3.2,'#ffb060',.22+.04*Math.sin(tt*3+o.x));ctx.restore()}});
 // people: keeper behind the counter, a barman, and patrons at the tables
 const old=seed;seed=(st.cs^(S.day*7919))|0;const robes=['#8a5a3a','#5a6a8a','#7a3a4a','#4a7a5a','#9a8a5a','#6a4a7a','#3a3a5a','#5a4a3a'];
 sc.npcs.push({x:7.5,y:4.2,robe:'#7a4a2a',trim:'#e6bd63',hair:'#3a2a1a',name:'เถ้าแก่โรงเตี๊ยม',keeper:1,t:0,sty:'old'});
 sc.npcs.push({x:2.2,y:15,robe:'#5a3a2a',trim:'#c0392b',hair:'#1a1414',name:'เสี่ยวเอ้อร์',keeper:1,t:0,sty:'m'});
 const seats=[];for(const[x,y]of sc.tables){seats.push([x-.6,y+.5],[x+2.6,y+.5])}
 const n=6+Math.floor(rand()*3);sc.innP=[];for(let i=0;i<n&&seats.length;i++){const s=seats.splice(Math.floor(rand()*seats.length),1)[0],cul=rand()<.5;
  const p={x:s[0],y:s[1],robe:cul?rCol(Math.max(1,Math.min(MAXR,(st.lord&&st.lord.r||2)-1-Math.floor(rand()*2)))):robes[Math.floor(rand()*robes.length)],trim:'#e6bd63',hair:rand()<.2?'#ddd':'#1a1414',name:(cul?spick(['นักพรตพเนจร','ศิษย์สำนัก','นักล่าอสูร','ผู้ฝึกตนอิสระ']):spick(['พ่อค้าเร่','ชาวประมง','นักเล่าเรื่อง','คนส่งสาร','นักพนัน','ทหารปลดประจำการ']))+' '+pname().split(' ').pop(),t:rand()*3,sty:spick(['m','m','f','old']),patron:i,cul,know:rand()};
  sc.npcs.push(p);sc.innP.push(p)}
 seed=old;return sc}
function innPaint(sc){const c=sc.cv.getContext('2d'),S8=TS,W=sc.W;c.save();
 // counter top and shelves
 c.fillStyle='#6a3a1a';c.fillRect(3*S8,5*S8,9*S8,S8*.5);c.fillStyle='#c89a5a';c.fillRect(3*S8,5*S8,9*S8,2);
 c.fillStyle='#4a2a14';c.fillRect(2*S8,1*S8,11*S8,S8*1.4);for(let i=0;i<10;i++){c.fillStyle=['#c0392b','#e6bd63','#7fb8c8','#9a8a5a'][i%4];c.fillRect((2.4+i*1.05)*S8,(1.3)*S8,S8*.5,S8*.8)}
 // bar counter + jars
 c.fillStyle='#6a3a1a';c.fillRect(3*S8,11*S8,S8,9*S8);c.fillStyle='#c89a5a';c.fillRect(3*S8+S8-2,11*S8,2,9*S8);for(let y=11;y<20;y+=2){c.fillStyle='#8a6a4a';c.beginPath();c.arc(1.6*S8,(y+.5)*S8,S8*.45,0,6.28);c.fill()}
 // tables with cups
 for(const[x,y]of sc.tables){c.fillStyle='rgba(0,0,0,.25)';c.fillRect(x*S8+1,(y+1)*S8-2,2*S8,3);c.fillStyle='#7a4a24';c.fillRect(x*S8,y*S8,2*S8,S8);c.fillStyle='#a8723a';c.fillRect(x*S8+1,y*S8+1,2*S8-2,S8-3);
  c.fillStyle='#f4eee0';c.fillRect(x*S8+3,y*S8+2,2,2);c.fillRect(x*S8+S8+3,y*S8+3,2,2);c.fillStyle='#5a8a6a';c.fillRect(x*S8+S8-1,y*S8+2,3,3)}
 // beds
 for(const b of sc.beds){const X=b.x*S8-2,Y=b.y*S8;c.fillStyle='#5a3a1a';c.fillRect(X,Y,S8+4,2*S8);c.fillStyle='#f4eee0';c.fillRect(X+1,Y+1,S8+2,S8*.6);c.fillStyle='#8a2a2a';c.fillRect(X+1,Y+S8*.7,S8+2,S8*1.2);c.fillStyle='#b8443a';c.fillRect(X+1,Y+S8*.7,S8+2,2)}
 // rugs and sign
 c.fillStyle='rgba(140,40,40,.5)';c.fillRect(14*S8,19*S8,5*S8,4*S8);c.fillStyle='#e6bd63';c.font=`bold ${S8}px "Noto Serif TC",serif`;c.textAlign='center';c.fillText('客棧',7.5*S8,2.3*S8);c.fillText('酒',1.6*S8,10.6*S8);
 c.restore()}
let INN_RET=null;
function goInn(st){const door=SC.objs.find(o=>o.k==='door'&&o.b==='inn');INN_RET=door?{x:door.x,y:door.y+1}:null;loading('โรงเตี๊ยม',st.name,()=>{const sc=innScene(st);setScene(sc,16.5,INH-2.4);S.p.where={k:st.kind,id:st.id,w:st.w}})}
function innLeave(){const st=SC.ref,r=INN_RET;loading(st.name,null,()=>{const sc=settleScene(st);setScene(sc,r?r.x:sc.W/2,r?r.y:sc.H-4);S.p.where={k:st.kind,id:st.id,w:st.w};const rd=(S.raids||[]).find(q=>q.sid===st.id);if(rd)spawnRaid(sc,rd);save()})}
const innFee=()=>Math.max(2,Math.round(4*V(pr())));const newsFee=()=>Math.max(1,Math.round(.6*V(pr())));
function innPaid(){const q=S.innRoom;return!!(q&&SC&&SC.ref&&q.id===SC.ref.id&&q.day===S.day)}
function openInnDesk(){const st=SC.ref,c=innFee(),paid=innPaid();
 modal(headH('客','เคาน์เตอร์โรงเตี๊ยม',`เถ้าแก่ · ${st.name}`,'#a0522d')+`<p>“${paid?'ห้องของท่านเตรียมไว้แล้ว ขึ้นไปพักได้เลยขอรับ ห้องอยู่ทางขวามือ':'ยินดีต้อนรับขอรับ จะพักค้างคืนหรือแวะดื่มสักจอก โต๊ะในบาร์มีแขกมากหน้าหลายตา ใครรู้อะไรเขาก็เล่าให้ฟังถ้าจ่ายค่าสุราสักหน่อย'}”</p>
 ${paid?'<p class="note">✔ เช่าห้องคืนนี้แล้ว · เดินไปที่เตียงในห้องพัก</p>':`<div class="acts"><button class="act" data-a="innrent"><span class="g">床</span><span><b>เช่าห้องพัก 1 คืน</b><small>${costH({s:c})} · นอนพักจนเช้า โลหิตและปราณเต็ม รักษาอาการบาดเจ็บ จิตใจแจ่มใส บำเพ็ญ +20% หนึ่งวัน</small></span></button></div>`}`)}
function innRent(){if(innPaid())return;if(!pay({s:innFee()}))return;S.innRoom={id:SC.ref.id,day:S.day};toast('เช่าห้องแล้ว · ห้องพักอยู่ทางขวามือ','gold');closeModal();dirty=1}
function innSleep(i){if(!innPaid()){toast('ต้องจ่ายค่าห้องที่เคาน์เตอร์ก่อน','war');return}closeModal();const b=SC.beds[i];PL.x=b.x+.5;PL.y=b.y+2.4;
 fxAdd({layer:'s',T:2.6,draw(f,p){const a=p<.35?p/.35:p>.7?(1-p)/.3:1;ctx.save();ctx.fillStyle=`rgba(4,6,14,${a})`;ctx.fillRect(0,0,cw,ch);ctx.globalAlpha=a;ctx.fillStyle='#e6dcc0';ctx.font='20px Anuphan, sans-serif';ctx.textAlign='center';ctx.fillText(p<.55?'Zzz… หลับสนิทตลอดคืน':'รุ่งเช้าแล้ว',cw/2,ch/2);ctx.restore()}});
 setTimeout(()=>{S.t=Math.max(S.t,S.lastDay+DAY-.05);PS=pst();S.p.hp=PS.mhp;S.p.sp=PS.msp;S.p.inj=0;S.p.rested=S.lastDay+DAY*2;S.innRoom=null;log(`พักค้างคืนที่โรงเตี๊ยมแห่ง${SC.ref.name} ตื่นมาสดชื่น บำเพ็ญ +20% ทั้งวัน`,'gold');toast('ร่างกายฟื้นฟูสมบูรณ์ · บำเพ็ญ +20% วันนี้','gold');dirty=1;save()},1100)}
{const _mm=medMul;medMul=function(){return _mm()*(S.p.rested&&S.t<S.p.rested?1.2:1)}}
// ── what the patrons may know: every topic of the old rumour board and more, each patron knows some of them
function innTopics(st){const D=S.W[SC.w]||S.W[st.w],w=st.w,o=[],d=(x,y)=>`ทาง${dirTH(x-st.x,y-st.y)} ห่างไปราว ${Math.round(hyp(x-st.x,y-st.y))} ลี้`;if(!D)return o;
 const xr=xRumor(st,w);if(xr)o.push({q:w==='m'?'วังโบราณกลางทะเล':w==='i'?'สายมารและค่ายกลทมิฬ':w==='DT'?'ค่ายกลฝึกฝนและสำนักใหญ่':'เรื่องลับของดินแดนนี้',a:xr,rare:1});
 const gr=typeof galRumor==='function'?galRumor(st):null;if(gr)o.push({q:'รอยแยกประหลาด',a:gr,rare:1});
 const er=(D.sites||[]).find(x=>x.kind==='eyer');if(er)o.push({q:'รอยแยกสีเลือด',a:er.done?`รอยแยกเนตรโลหิต${d(er.x,er.y)} ถูกปิดผนึกไปแล้ว`:`รอยแยกสีเลือดเปิดอยู่${d(er.x,er.y)} มีอสูรระดับ${rName(...rsOf(er.L+3))}เฝ้าตราบรรพชนผู้หลุดพ้น`,rare:1});
 const ds=D.duns.slice().sort((a,b)=>hyp(a.x-st.x,a.y-st.y)-hyp(b.x-st.x,b.y-st.y));if(ds[0])o.push({q:'ถ้ำและมิติลับใกล้ๆ',a:`มีคนเห็น${ds[0].name}${d(ds[0].x,ds[0].y)} ผู้พิทักษ์ระดับ${rName(...rsOf(ds[0].L))}${ds[1]?` · อีกแห่งคือ${ds[1].name}${d(ds[1].x,ds[1].y)}`:''}`});
 const ss=(D.sites||[]).filter(s=>s.kind!=='eyer'&&S.day>=s.until).sort((a,b)=>hyp(a.x-st.x,a.y-st.y)-hyp(b.x-st.x,b.y-st.y));if(ss[0])o.push({q:'แหล่งแร่และสมุนไพร',a:`${ss[0].name}${d(ss[0].x,ss[0].y)} ยังอุดมสมบูรณ์ ผู้เฝ้าระดับ${rName(...rsOf(ss[0].L+2))}`});
 const lr=(D.lairs||[]).filter(l=>S.day>=l.until).sort((a,b)=>hyp(a.x-st.x,a.y-st.y)-hyp(b.x-st.x,b.y-st.y))[0];if(lr)o.push({q:'ราชันอสูร',a:`มีรังราชันอสูร${d(lr.x,lr.y)} ระวังให้ดี`});
 const oc=D.cities.concat(D.sects).filter(c=>c!==st&&!c.own).sort((a,b)=>hyp(a.x-st.x,a.y-st.y)-hyp(b.x-st.x,b.y-st.y))[0];if(oc)o.push({q:'เจ้าเมืองและเจ้าสำนัก',a:`${oc.name}${d(oc.x,oc.y)} มี${oc.kind==='city'?'เจ้าเมือง':'เจ้าสำนัก'}คือ${oc.lord.name} ขอบเขต${rName(oc.lord.r,oc.lord.s)}`});
 if(st.lord)o.push({q:`${st.kind==='city'?'เจ้าเมือง':'เจ้าสำนัก'}ที่นี่`,a:st.own?'ท่านเองนั่นแหละ ใครๆ ก็รู้':`${st.lord.name} ขอบเขต${rName(st.lord.r,st.lord.s)} ${typeof lordAsleep==='function'&&lordAsleep(st)?'ได้ยินว่ายามวิกาลมักหลับใหล':'ระแวดระวังตัวตลอดเวลา'}`});
 if(D.plat)o.push({q:'แท่นเหินฟ้า',a:`แท่นเหินฟ้าอยู่${d(D.plat.x,D.plat.y)}`});
 return o}
// built once per visit and day: the strange-rift rumour appears by chance, and rebuilding the list between opening a patron and asking
// shifted the topics, so a question about the strange rift was answered with the blood rift
function innT(st){if(!SC.innT||SC.innTd!==S.day){SC.innT=innTopics(st);SC.innTd=S.day;SC.said={}}return SC.innT}
const knows=(p,i,T)=>{if(T&&T.sure)return true;const h=hash2((p.patron+1)*97+i*31,S.day*13+(SC.ref.cs&1023));return h<(T.rare?.28+.25*p.cul:.55+.2*p.cul)};
function openPatron(p){const st=SC.ref,T=innT(st),f=newsFee(),said=SC.said||(SC.said={});
 modal(headH('酒',p.name,`แขกในโรงเตี๊ยม${p.cul?' · ผู้ฝึกตน':''}`,'#7a4a2a')+`<p>“${pick(p.cul?['เจ้ามาถามข้าก็ถูกคนแล้ว ข้าท่องไปทั่วแดน','สุราที่นี่ไม่เลวเลย นั่งก่อนสิ']:['เรื่องบ้านเมืองข้ารู้นิดหน่อย','อยากรู้อะไรล่ะ เลี้ยงข้าสักจอกสิ'])}”</p>
 <p class="note">ค่าสุราแลกข่าว ${costH({s:f})} ต่อเรื่อง · ถ้าเขาไม่รู้จะไม่เสียเงิน</p><div class="acts">${T.map((q,i)=>{const k=p.patron+':'+i;return`<button class="act" data-a="iask:${p.patron}:${i}"><span class="g">${said[k]?'✔':'問'}</span><span><b>ถามเรื่อง${q.q}</b><small>${said[k]?'ถามแล้ว · ฟังอีกครั้งฟรี':q.rare?'เรื่องลับ คนรู้น้อย':'ข่าวทั่วไป'}</small></span></button>`}).join('')}</div><div id="iask"></div>`)}
function innAsk(pi,ti){const p=SC.innP&&SC.innP[pi];if(!p)return;const T=innT(SC.ref),q=T[ti];if(!q)return;const el=$('#iask'),said=SC.said||(SC.said={}),k=pi+':'+ti;
 if(!said[k]&&!knows(p,ti,q)){if(el)el.innerHTML=`<p>“${pick(['เรื่องนั้นข้าไม่รู้หรอก ลองถามคนอื่นดูเถอะ','ข้าไม่เคยได้ยินเรื่องนี้','ไม่รู้ ไม่เห็น ไม่ได้ยิน'])}”</p>`;return}
 if(!said[k]){if(!pay({s:newsFee()}))return;said[k]=1}if(el)el.innerHTML=`<p><b>${p.name}:</b> “${q.a}”</p>`;dirty=1}
{const _it=interact;interact=function(o){if(o&&o.k==='door'&&o.b==='inn'&&SC&&SC.ref&&(SC.ref.b.inn||0)>0&&!(SC.ref.demon&&!SC.ref.own)){goInn(SC.ref);return}
 if(o&&o.k==='npc'&&SC&&SC.inn){const n=o.ref;if(n.patron!=null){openPatron(n);return}if(n.keeper){if(n.name==='เสี่ยวเอ้อร์'){floatTxt(n.x,n.y-1.4,pick(['สุราหมักร้อยปีขอรับ!','แขกโต๊ะโน้นรู้เรื่องเยอะนะขอรับ','เชิญนั่งก่อนขอรับ']),'#ffe0b0');return}openInnDesk();return}}return _it(o)}}
{const _il=interLabel;interLabel=function(o){if(o&&o.k==='door'&&o.b==='inn'&&SC&&SC.ref&&(SC.ref.b.inn||0)>0)return'เข้าโรงเตี๊ยม';if(o&&o.k==='npc'&&o.ref&&o.ref.patron!=null)return`คุยกับ${o.ref.name}`;return _il(o)}}
{const _ax=actX;actX=function(k,v,x){if(k==='innrent'){innRent();return true}if(k==='iask'){innAsk(+v,+x);return true}return _ax(k,v,x)}}
setTimeout(()=>{if(window.__G)Object.assign(window.__G,{goInn,innLeave,innSleep,innRent,openPatron,innAsk,innTopics})},0);
