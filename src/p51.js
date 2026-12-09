// ═════════════ v193 (Kao "ทำที่เหลือเลย"): จักรวาลภายใน part 2 — disciples (gifted ones born in the player's universe), posting them to
// guard galaxies (a strong one beats invaders alone, a weaker one holds them 3 more days and fights beside you), galaxy lords,
// one companion that fights with you, betrayal (neglected strong disciples break away, seize a galaxy and come back as invaders),
// and the title ผู้สร้างจักรวาล after 10 invaders + 20 law levels.
const UD_LORDR=30,udPwOf=n=>2*n+n*n/40,udStage=d=>{let n=0;while(n<udCap(d)&&udPwOf(n+1)<=d.pw)n++;return n},udCap=d=>szUdCap(d.ten>=5?179:170),udRS=d=>{const n=udStage(d);return[12+Math.floor(n/9),n%9+1]},udMax=()=>S.uv&&S.uv.creator?18:12,UDN1=['หลิว','ซู','เย่','หลิน','มู่','ไป๋','เซียว','หาน','ฉิน','หลัว','เฟิง','ถัง'],UDN2=['เทียนหยวน','ชิงเหยา','อวี่เฟิง','ซิงเหอ','หลิงซวง','อู๋จี๋','จื่อหยวน','เสวี่ยเอ๋อร์','หยุนเซียว','เฉินซิง','อวี้หลาน','ไท่ซวี'];
const UDROBE=['#3a5a9a','#9a3a5a','#2a7a5a','#7a5a2a','#5a3a8a','#8a2a2a','#2a6a8a','#6a6a2a'];
function udS(){const u=uvS();if(!u.dis)u.dis=[];return u}
function udMk(){const sex=Math.random()<.5?'m':'f';const ten=1+Math.floor(Math.pow(Math.random(),1.6)*5);return{id:Date.now()%1e9+Math.floor(Math.random()*1e5),n:pick(UDN1)+pick(UDN2),sex,ten,pw:udPwOf((ten-1)*9),loy:70,post:null,lord:0,taught:-1,robe:pick(UDROBE)}}
const udStars=d=>'★'.repeat(d.ten)+'☆'.repeat(5-d.ten);
const udById=id=>(S.uv&&S.uv.dis||[]).find(d=>d.id===+id);
function udNear(gid,n){const g=uvGal(gid);if(!g)return[];return S.GX.gals.filter(x=>x.id!==gid).sort((a,b)=>hyp(a.x-g.x,a.y-g.y)-hyp(b.x-g.x,b.y-g.y)).slice(0,n).map(x=>x.id)}
function uvLordOf(gid){return(S.uv&&S.uv.dis||[]).find(d=>d.lord&&d.post&&(d.post===gid||udNear(d.post,3).includes(gid)))}
const uvInvStr=inv=>Math.min(179,100+8*(inv.lv|0)),udRN=n=>rName(12+Math.floor(n/9),n%9+1);
const udTeachCost=()=>Math.round(20*V(rsOf(Lof(31,9))[0]));
// ── daily growth, loyalty, candidates, betrayal, lord tribute
{const _nd=newDay;newDay=function(){const r=_nd.apply(this,arguments);try{if(uvOn()){const u=udS();
 for(const d of u.dis){const r0=udRS(d)[0];d.pw=Math.min(udPwOf(udCap(d)),d.pw+d.ten*(.6+Math.random()*.8)*(1+.1*uvLv('qi'))*(d.lord?.5:1));d.loy=Math.max(0,d.loy-1.5);const[r1]=udRS(d);if(r1>r0){log(`ศิษย์${d.n}ทะลวงขอบเขตสู่${REALM[r1].n}`,'gold');floatTxt(PL.x,PL.y-2.5,`${d.n} ทะลวงสู่${REALM[r1].n}!`,'#9fe8a0')}}
 if(u.cand&&S.day>u.cand.exp)u.cand=null;if(!u.cand&&u.dis.length<udMax()&&Math.random()<.25){u.cand=udMk();u.cand.exp=S.day+3;log(`อัจฉริยะ${u.cand.n} (${udStars(u.cand)}) ถือกำเนิดในจักรวาลของท่าน รับเป็นศิษย์ได้ที่ปุ่ม 宇 ภายใน 3 วัน`,'gold')}
 const lords=u.dis.filter(d=>d.lord);if(lords.length){const v=Math.round(20*V(rsOf(Lof(31,9))[0])*lords.length);S.res.s+=v;log(`เจ้าดาราจักร ${lords.length} คนส่งบรรณาการ หินวิญญาณ ${nf(v)}`,'gold')}
 if(!u.inv)for(const d of u.dis.slice()){const n=udStage(d);if(d.loy<25&&n>=90&&Math.random()<(n>=171?.15:.08)){udBetray(d);break}}}}catch(e){console.error(e)}return r}}
function udBetray(d){const u=udS();u.dis=u.dis.filter(x=>x!==d);if(u.comp===d.id)u.comp=null;
 let g=d.post&&uvGal(d.post);if(!g||!uvIsFused(g)){const gs=S.GX.gals.filter(uvIsFused);g=gs[Math.floor(Math.random()*gs.length)]}if(!g)return;uvLoseGal(g);
 u.inv={gal:g.id,k:5,day:S.day,until:S.day+6,lv:(u.won|0)+2,tr:{n:d.n,robe:d.robe,sex:d.sex,pw:d.pw}};PS=pst();
 banner('ศิษย์ทรยศ!',`${d.n}แยกตัวไปยึด${g.name}`,'#ff6a5a',4,1);log(`${d.n} ศิษย์ที่ท่านละเลย ทรยศอาจารย์ ยึด${g.name}ไปตั้งตนเป็นใหญ่ · ปราบภายในวันที่ ${u.inv.until} แล้วดาราจักรจะกลับมาเป็นของท่าน`,'war');dirty=1;save()}
// traitor invader type
UVK[5]={n:'ศิษย์ทรยศ',u:'ดาราจักรของศิษย์ทรยศ',rule:'ศิษย์ที่ท่านสอนมากับมือ รู้ทางสู้ของท่านทุกกระบวนท่า',c:'#ffb070',c2:'70,36,10',pal:['#3a2a1a','#ffb070'],sk:'วิชาที่อาจารย์สอน'};
{const _sp=uvSpecial;uvSpecial=function(e){if(e.uvK!==5)return _sp.apply(this,arguments);uvRain(e);setTimeout(()=>{if(uvOK(e))uvLine(e)},900)}}
{const _sc=uvScene;uvScene=function(inv){const sc=_sc.apply(this,arguments);try{if(inv.k===5&&inv.tr){const e=sc.foes.find(f=>f.uvB);if(e){e.name=inv.tr.n;e.uvTr=inv.tr}}}catch(x){}return sc}}
{const _ud=uvDraw;uvDraw=function(e,t,df){if(e.uvK!==5||!e.uvTr)return _ud.apply(this,arguments);const z=TZ(),X=sx(e.x),Y=sy(e.y),f=e.moving&&Math.floor(e.f)%2?1:0;ctx.save();ctx.globalCompositeOperation='lighter';glowDot(X,Y-z*3,z*6,'#ff9a50',.25+.08*Math.sin(t*2));ctx.restore();
 const s=humSpr(e.uvTr.robe,'#ffb070','#1a1010',f,e.uvTr.sex==='f'?'heroF':'hero'),sc=3.2;drawSpr(s,e.x,e.y+.35,sc*.5,PL.x<e.x,e.flash>0?.55:1);const top=e.y+.35-s.height*sc*.5/TS;hpBar(e.x,top-.05,e.hp/e.mhp,'#ff6a55',60);label(`ศิษย์ทรยศ ${e.name} · ${rShort(e.r,e.s)}`,e.x,top-.12,'#ffb070',11)}}
// ── stationed disciples answer invasions
{const _sp=uvSpawn;uvSpawn=function(k){const inv=_sp.apply(this,arguments);try{if(inv&&inv.k!==5){const u=udS(),need=uvInvStr(inv);let d=u.dis.find(x=>x.post===inv.gal&&!x.lord);if(u.autoR!==0&&(!d||udStage(d)<need)){const c=u.dis.filter(x=>!x.lord).sort((a,b)=>udStage(a)-udStage(b));const ok=c.find(x=>udStage(x)>=need);const nd=ok||c[c.length-1];if(nd&&(!d||udStage(nd)>udStage(d))){d=nd;log(`ศิษย์${d.n}รู้ข่าว${UVK[inv.k].n}บุก${uvGal(inv.gal).name} จึงรีบไปช่วยทันที`,'')}}if(d){const K=UVK[inv.k],g=uvGal(inv.gal);
 if(udStage(d)>=need){u.won++;u.pts+=2;d.loy=Math.min(100,d.loy+5);d.pw+=2;u.inv=null;u.next=S.day+uvGap();banner('ศิษย์ปกป้องดาราจักร',`${d.n}ปราบ${K.n}ที่${g.name}`,'#9fe8a0',3.4,1);log(`ศิษย์${d.n} (${udRN(udStage(d))}) ปราบ${K.n}ที่${g.name}ได้เอง · แต้มกฎ +2`,'gold');return null}
 inv.until+=3;inv.ally=d.id;log(`ศิษย์${d.n} (${udRN(udStage(d))} · ผู้รุกรานระดับ${udRN(need)}) ต้านทาน${K.n}ไว้ได้อีก 3 วัน และจะสู้เคียงข้างท่านในด่าน`,'war')}}}catch(e){console.error(e)}return inv}}
// ── victory over a traitor gives the galaxy back; any stationed ally gains
{const _bd=bossDown;bossDown=function(e){const inv=SC&&SC.uv&&e.uvB&&S.uv?S.uv.inv:null;const r=_bd.apply(this,arguments);try{if(inv){if(inv.k===5){const g=uvGal(inv.gal);if(g){if(g.our)S.GX.ourFused=1;else g.fused=1;galStarsFuse(g);PS=pst();log(`${g.name}กลับคืนสู่จักรวาลของท่าน`,'gold')}}const d=inv.ally&&udById(inv.ally);if(d){d.loy=Math.min(100,d.loy+8);d.pw+=3}}}catch(x){console.error(x)}return r}}
// ── companion in battle (invader breaches, the universe rift, the origin altar)
function udComp(){if(!SC||!(SC.uv||SC.ua||SC.oa)||!S.uv)return null;const u=S.uv;let d=null;if(SC.uv&&u.inv&&u.inv.ally)d=udById(u.inv.ally);if(!d&&u.comp)d=udById(u.comp);return d&&!d.lord?d:null}
function udCompTick(t){const d=udComp();if(!d){SC.udc=null;return}let C=SC.udc;if(!C||C.id!==d.id){C=SC.udc={id:d.id,x:PL.x-1.5,y:PL.y+1,cd:1,lt:t,sw:0};sparks(C.x,C.y-1,'#9fe8a0',30,1,5)}
 const dt=Math.min(.05,t-C.lt);C.lt=t;const e=nearestFoe(9,C.x,C.y);let tx=PL.x-1.6,ty=PL.y+.8;if(e){const a=Math.atan2(e.y-C.y,e.x-C.x);tx=e.x-Math.cos(a)*1.4;ty=e.y-Math.sin(a)*1.4}
 const dd=hyp(tx-C.x,ty-C.y);if(dd>.2){const s=Math.min(dd,dt*7*(dd>10?3:1));C.x+=(tx-C.x)/dd*s;C.y+=(ty-C.y)/dd*s;C.mv=1}else C.mv=0;if(dd>25){C.x=PL.x-1.5;C.y=PL.y+1}
 C.cd-=dt;if(e&&C.cd<=0&&hyp(e.x-C.x,e.y-C.y)<2.6){C.cd=1;C.sw=.3;const m=1+udStage(d)/6;hurtFoe(e,m);shock(e.x,e.y,'#9fe8a0',1.6,.25,0,3);if(Math.random()<.2){floatTxt(C.x,C.y-2,pick(['อาจารย์ ข้ามาช่วย!','รับมือ!','ข้าจะปกป้องจักรวาลนี้!']),'#c8ffd0')}}
 C.sw=Math.max(0,C.sw-dt);const z=TZ(),X=sx(C.x),Y=sy(C.y);ctx.save();ctx.globalCompositeOperation='lighter';glowDot(X,Y-z,z*1.6,'#9fe8a0',.25);if(C.sw>0&&e){ctx.strokeStyle=`rgba(200,255,210,${C.sw*3})`;ctx.lineWidth=z*.25;ctx.beginPath();ctx.arc(X,Y-z*.8,z*1.6,-1+C.sw*6,.6+C.sw*6);ctx.stroke()}ctx.restore();
 const s=humSpr(d.robe,'#e6bd63','#1a1414',C.mv&&Math.floor(t*8)%2?1:0,d.sex==='f'?'heroF':'hero');drawSpr(s,C.x,C.y+.35,.5,e?e.x<C.x:PL.x<C.x,1);label(`ศิษย์ ${d.n}`,C.x,C.y-1.7,'#9fe8a0',10)}
{const _n=nightFx;nightFx=function(t){_n.apply(this,arguments);if(!SC||!(SC.uv||SC.ua||SC.oa))return;const tf=ctx.getTransform();try{udCompTick(t)}catch(e){mxErr(e)}finally{ctx.setTransform(tf);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'}}}
// ── creator title
const udCreatorOK=()=>{const u=S.uv;return u&&!u.creator&&(u.won|0)>=10&&Object.values(u.L).reduce((a,b)=>a+b,0)>=20};
{const _p=pst;pst=function(){const o=_p.apply(this,arguments);try{if(S&&S.uv&&S.uv.creator&&o){o.atk*=1.5;o.def*=1.5;o.mhp*=1.5}}catch(e){}return o}}
{const _m=medMul;medMul=function(){const m=_m.apply(this,arguments);return S&&S.uv&&S.uv.creator?m*2:m}}
// ── panel: disciples + creator section appended to the universe panel
{const _o=uvOpen;uvOpen=function(){const _md=modal;let H='';modal=h=>{H=h};try{_o.apply(this,arguments)}finally{modal=_md}const u=udS();let x='';
 if(u.creator)H=H.replace('จักรวาลภายใน</','จักรวาลภายใน · ผู้สร้างจักรวาล</');
 x+=`<h3>ศิษย์ (${u.dis.length}/${udMax()})</h3>`;
 if(u.cand)x+=`<p>อัจฉริยะ<b style="color:#9fe8a0">${u.cand.n}</b> ${udStars(u.cand)} ถือกำเนิดในจักรวาลของท่าน (หายไปหลังวันที่ ${u.cand.exp})</p><div class="bs"><button class="sbtn hot" data-a="uvdy">รับเป็นศิษย์</button><button class="sbtn" data-a="uvdn">ปล่อยไป</button></div>`;
 else if(!u.dis.length)x+=`<p class="note">ยังไม่มีศิษย์ · อัจฉริยะจะถือกำเนิดในจักรวาลของท่านเป็นครั้งคราว</p>`;
 if(u.dis.length)x+=`<div class="bs"><button class="sbtn hot" data-a="uvda">จัดสรรอัตโนมัติ</button><button class="sbtn ${u.autoR!==0?'hot':''}" data-a="uvdr">ศิษย์ไปช่วยเองเมื่อถูกบุก: ${u.autoR!==0?'เปิด':'ปิด'}</button></div><p class="note">จัดสรรอัตโนมัติ: ศิษย์ระดับ${REALM[UD_LORDR].n}ขึ้นไปเป็นเจ้าดาราจักรในจุดที่คุ้มกันได้มากสุด ที่เหลือเฝ้าดาราจักรที่ยังว่าง (ไม่รวมศิษย์ที่พาออกรบ) · ไปช่วยเอง: ถ้าผู้เฝ้าไม่พอหรือไม่มี ศิษย์ที่แกร่งพอจะไปปราบทันที</p>`;
 x+='<div class="acts">';for(const d of u.dis){const g=d.post&&uvGal(d.post),cost=udTeachCost(),tok=d.taught!==S.day;
  x+=`<div class="act" style="display:block;cursor:default"><b style="color:${d.lord?'#ffd27a':'#9fe8a0'}">${d.lord?'👑 ':''}${d.n}</b> <small>${udStars(d)}</small><br><small>${udRN(udStage(d))}${udStage(d)>=udCap(d)?' (สูงสุด)':''} · ความภักดี <span style="color:${d.loy<25?'#ff6a5a':d.loy<50?'#ffd27a':'#9fe8a0'}">${Math.round(d.loy)}</span> · ${d.lord?'เจ้าแห่ง':'ประจำ'}: ${g?g.name:'ข้างกายท่าน'}${d.lord?' และคุ้มครองดาราจักรใกล้เคียง 3 แห่ง':''}${u.comp===d.id?' · ออกรบกับท่าน':''}</small>
  <div class="bs" style="margin-top:4px"><button class="sbtn ${tok?'hot':'dis'}" data-a="uvdt:${d.id}">ชี้แนะ ${costH({s:cost})}</button>${d.lord?'':`<button class="sbtn" data-a="uvdp:${d.id}">ส่งเฝ้าดาราจักร</button><button class="sbtn ${u.comp===d.id?'hot':''}" data-a="uvdc:${d.id}">${u.comp===d.id?'เลิกพาออกรบ':'พาออกรบ'}</button>`}${!d.lord&&d.post&&udRS(d)[0]>=UD_LORDR?`<button class="sbtn hot" data-a="uvdl:${d.id}">ตั้งเป็นเจ้าดาราจักร</button>`:''}<button class="sbtn" data-a="uvdx:${d.id}">ขับออก</button></div></div>`}
 x+='</div><p class="note">ศิษย์ที่เฝ้าดาราจักรและมีพลังถึงระดับผู้รุกราน (ตอนนี้ '+udRN(uvInvStr({lv:u.won}))+') จะปราบเอง ถ้าพลังไม่ถึงจะต้านไว้ 3 วันและสู้เคียงข้างท่าน · ศิษย์เริ่มราวขั้นเทพแท้และทะลวงเองตามวัน สูงสุด'+REALM[30].n+' (5 ดาวถึง'+REALM[31].n+') · ถึง'+REALM[UD_LORDR].n+'ตั้งเป็นเจ้าดาราจักรได้ คุ้มครองดาราจักรตัวเองและใกล้เคียงอีก 3 แห่งไม่ให้ถูกบุก · ศิษย์ภักดีต่ำกว่า 25 ที่ขั้นสูงอาจทรยศ</p>';
 x+='<h3>ผู้สร้างจักรวาล</h3>'+(u.creator?'<p style="color:#ffd27a">ท่านคือผู้สร้างจักรวาล · โจมตี ป้องกัน โลหิต ×1.5 · บำเพ็ญ ×2</p>':udCreatorOK()?'<div class="bs"><button class="sbtn hot" data-a="uvcr">ก้าวสู่ผู้สร้างจักรวาล</button></div>':`<p class="note">ปราบผู้รุกราน ${Math.min(10,u.won|0)}/10 · ระดับกฎรวม ${Object.values(u.L).reduce((a,b)=>a+b,0)}/20 · ครบแล้วก้าวสู่ผู้สร้างจักรวาลได้ (โจมตี ป้องกัน โลหิต ×1.5 · บำเพ็ญ ×2)</p>`);
 H=H.replace(/<h3>ผู้รุกรานนอกจักรวาล<\/h3>/,x+'<h3>ผู้รุกรานนอกจักรวาล</h3>');modal(H)}}
function udAuto(){const u=udS();let nl=0,np=0;const cov=()=>new Set(S.GX.gals.filter(g=>uvIsFused(g)&&uvLordOf(g.id)).map(g=>g.id));
 for(const d of u.dis.filter(x=>!x.lord&&udRS(x)[0]>=UD_LORDR&&u.comp!==x.id).sort((a,b)=>udStage(b)-udStage(a))){const c=cov();let best=null,bv=0;for(const g of S.GX.gals){if(!uvIsFused(g)||c.has(g.id))continue;const v=[g.id,...udNear(g.id,3)].filter(i=>{const gg=uvGal(i);return gg&&uvIsFused(gg)&&!c.has(i)}).length;if(v>bv){bv=v;best=g}}if(!best)break;d.post=best.id;d.lord=1;d.loy=Math.min(100,d.loy+20);nl++;log(`แต่งตั้ง${d.n}เป็นเจ้าแห่ง${best.name}`,'gold')}
 const c=cov();for(const d of u.dis)if(!d.lord&&d.post&&c.has(d.post))d.post=null;
 const free=u.dis.filter(x=>!x.lord&&u.comp!==x.id).sort((a,b)=>udStage(b)-udStage(a));const gs=S.GX.gals.filter(g=>uvIsFused(g)&&!c.has(g.id));if(S.uv.inv){const i=gs.findIndex(g=>g.id===S.uv.inv.gal);if(i>0)gs.unshift(gs.splice(i,1)[0])}
 for(const d of free)d.post=null;free.forEach((d,i)=>{if(gs[i]){d.post=gs[i].id;np++}});
 const left=S.GX.gals.filter(g=>uvIsFused(g)&&!uvLordOf(g.id)&&!u.dis.some(d=>d.post===g.id)).length;
 toast(`จัดสรรแล้ว: เจ้าดาราจักรใหม่ ${nl} · ส่งเฝ้า ${np} · ยังว่าง ${left} ดาราจักร`,'');dirty=1}
function udPostPick(d){const gs=S.GX.gals.filter(g=>uvIsFused(g)&&!uvLordOf(g.id));let h=headH('派',`ส่ง${d.n}เฝ้าดาราจักร`,udRN(udStage(d)),'#2a7a5a')+'<div class="acts">'+`<button class="act" data-a="uvdg:${d.id}:-"><span class="g">歸</span><span><b>อยู่ข้างกายท่าน</b><small>ไม่เฝ้าดาราจักรใด</small></span></button>`;
 for(const g of gs){const other=S.uv.dis.find(x=>x.post===g.id&&x!==d);h+=`<button class="act ${d.post===g.id?'hot':''}" data-a="uvdg:${d.id}:${g.id}"><span class="g">星</span><span><b>${g.name}</b><small>${other?'มี'+other.n+'เฝ้าอยู่แล้ว (จะสลับ)':'ยังไม่มีผู้เฝ้า'}${S.uv.inv&&S.uv.inv.gal===g.id?' · ⚠ กำลังถูกบุก':''}</small></span></button>`}modal(h+'</div>')}
{const _ax=actX;actX=function(k,v,x){const u=S&&S.uv;if(!u)return _ax.apply(this,arguments);
 if(k==='uvdy'){if(u.cand&&u.dis.length<udMax()){const d=u.cand;delete d.exp;u.dis.push(d);u.cand=null;banner('รับศิษย์',d.n+' '+udStars(d),'#9fe8a0',2.4,1);log(`รับ${d.n}เป็นศิษย์`,'gold');dirty=1}uvOpen();return true}
 if(k==='uvda'){udAuto();uvOpen();return true}
 if(k==='uvdr'){u.autoR=u.autoR===0?1:0;uvOpen();return true}
 if(k==='uvdn'){u.cand=null;uvOpen();return true}
 const d=udById(v&&String(v).split(':')[0]);
 if(k==='uvdt'&&d){const c=udTeachCost();if(d.taught===S.day){toast('วันนี้ชี้แนะไปแล้ว','war')}else if(S.res.s<c){toast('หินวิญญาณไม่พอ','war')}else{S.res.s-=c;d.taught=S.day;d.loy=Math.min(100,d.loy+12);d.pw=Math.min(udPwOf(udCap(d)),d.pw+d.ten*1.5);floatTxt(PL.x,PL.y-2,`ชี้แนะ${d.n}`,'#9fe8a0');dirty=1}uvOpen();return true}
 if(k==='uvdp'&&d){udPostPick(d);return true}
 if(k==='uvdg'){const[id,gid]=String(v).split(':'),dd=udById(id);if(dd){const ng=gid==='-'?null:gid;const other=ng&&u.dis.find(x=>x.post===ng&&x!==dd);if(other)other.post=dd.post;dd.post=ng;toast(ng?`${dd.n}ไปเฝ้า${uvGal(ng).name}`:`${dd.n}กลับมาอยู่ข้างกาย`,'');dirty=1}uvOpen();return true}
 if(k==='uvdc'&&d){u.comp=u.comp===d.id?null:d.id;uvOpen();return true}
 if(k==='uvdl'&&d){if(d.post&&udRS(d)[0]>=UD_LORDR){d.lord=1;d.loy=Math.min(100,d.loy+20);if(u.comp===d.id)u.comp=null;const g=uvGal(d.post);banner('แต่งตั้งเจ้าดาราจักร',`${d.n} · ${g?g.name:''}`,'#ffd27a',3,1);log(`แต่งตั้ง${d.n}เป็นเจ้าแห่ง${g?g.name:'ดาราจักร'} ดาราจักรนี้จะไม่ถูกบุกอีก และส่งบรรณาการทุกวัน`,'gold');dirty=1}uvOpen();return true}
 if(k==='uvdx'&&d){u.dis=u.dis.filter(x=>x!==d);if(u.comp===d.id)u.comp=null;log(`ขับ${d.n}ออกจากสำนัก`,'war');uvOpen();return true}
 if(k==='uvcr'&&udCreatorOK()){u.creator=1;PS=pst();banner('ผู้สร้างจักรวาล','จักรวาลทั้งมวลก้องกังวานรับรู้นามของท่าน','#ffd27a',5,1);oaFlash(.9,'255,236,190');shake(20);log('ก้าวสู่ผู้สร้างจักรวาล โจมตี ป้องกัน โลหิต ×1.5 บำเพ็ญ ×2','gold');dirty=1;save();uvOpen();return true}
 if(k==='mxd'&&v==='uvd'){if(!S.GX)genGX();if(!S.GX.uniF)uaFuseAll();const uu=udS();uu.pts+=10;for(const [n,loy] of [[40,80],[175,90],[120,10]]){const dd=udMk();dd.ten=5;dd.pw=udPwOf(n);dd.loy=loy;uu.dis.push(dd)}uu.cand=udMk();uu.cand.exp=S.day+3;uu.won=Math.max(uu.won|0,10);uvOpen();return true}
 return _ax.apply(this,arguments)}}
{const _mp=mxPanel;mxPanel=function(){_mp.apply(this,arguments);try{const el=document.getElementById('mxdemo');if(el&&!el.querySelector('[data-a="mxd:uvd"]')){const b=document.createElement('button');b.dataset.a='mxd:uvd';b.textContent='宇 ทดสอบศิษย์ (ให้ศิษย์ 3 คน + แต้ม)';b.style.cssText='font:600 13px Anuphan,sans-serif;padding:7px 10px;border-radius:8px;border:1px solid #9fe8a0;background:rgba(10,40,20,.88);color:#d8ffe0;text-align:left;cursor:pointer';el.appendChild(b)}}catch(e){}}}
setTimeout(()=>{if(window.__G)Object.assign(window.__G,{udS,udAuto,udBetray,udMk,uvLordOf,udById})},0);
