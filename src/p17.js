
// ═════════════ v66: คัมภีร์ต่อสู้โบราณของผู้สรรสร้าง (ชำรุด) · combat-art slot · restores ธรรมดา→สรรสร้าง, seven skills drawn by CRX (p17a)
const CXS=[[1,'cx1'],[3,'cx2'],[4,'cx3'],[5,'cx4'],[6,'cx5'],[8,'cx6'],[10,'cx7']],CXR={2:1,3:3,4:5,5:7,6:9,7:11,8:14,9:18,10:23},CX_MAX=10;
[['cx1','始',4,5,14],['cx2','生',7,7,22],['cx3','劍',10,8,30],['cx4','山',14,9,38],['cx5','星',20,10,48],['cx6','輪',32,14,66],['cx7','創',70,40,110]].forEach(([k,g,m,cd,sp],i)=>{TT[k]={n:CRX.SK[i].n,g,ty:k,m,cd,sp,crx:i+1,d:CRX.SK[i].d+' (คัมภีร์ต่อสู้ผู้สรรสร้าง)'}});
const crxOn=()=>!!(S&&S.crx&&S.crx.on);
const CXB=1.5,crxM=()=>S&&S.crx?(1+.45*(S.crx.g-1))*2.12:0,crxSt=()=>{const g=S.crx.g,M=crxM(),k=1+.08*(g-1);return{atk:.3*M*CXB,skm:(.2*M+.4*k)*CXB,cr:.05*M*CXB}};
const cxPer=r=>Math.pow(1.8,Math.max(0,r)),crxNeed=g=>Math.round(50*cxPer(CXR[g+1]||26));
{const _tn=techName;techName=function(t){return TT[t.t]&&TT[t.t].crx?TT[t.t].n:_tn(t)}}
{const _ag=artAgg;artAgg=function(){const o=_ag();if(crxOn()){const q=crxSt();o.atk+=q.atk;o.skm+=q.skm;o.cr+=q.cr}return o}}
function crxSync(){if(!S||!S.crx)return;for(const[g,k]of CXS)if(S.crx.g>=g&&!S.p.techs.some(t=>t.t===k)){const t={id:uid(),t:k,el:'ทอง',g:S.crx.g,lv:1,crx:1};S.p.techs.push(t);const j=S.p.on.indexOf(0);if(j>=0)S.p.on[j]=t.id}for(const t of S.p.techs)if(TT[t.t]&&TT[t.t].crx)t.g=S.crx.g}
function crxGive(){if(S.crx)return;S.crx={g:1,xp:0,on:1,prev:S.p.as.cmb||null};S.p.as.cmb=null;crxSync();PS=pst();banner('คัมภีร์ต่อสู้ผู้สรรสร้าง','ตำราโบราณของผู้สร้างโลก · ชำรุดเหลือระดับปุถุชน','#fff3c0',4);log('ได้รับคัมภีร์ต่อสู้โบราณของผู้สรรสร้าง (ชำรุด) · ปลดวิชาอักษรปฐมกาล · คัมภีร์จะฟื้นฟูด้วยการต่อสู้หลังออกสู่ภพมนุษย์ (ดูที่แท็บวิชา)','gold');dirty=1}
function crxXp(e){const C=S.crx;if(!C||!C.on||C.g>=CX_MAX||!(S.nq&&S.nq.out)&&S.nq)return;C.xp+=cxPer(e.r)*(e.boss||e.king||e.lord?8:e.chief?2:1);const nx=C.g+1;if(S.p.r<CXR[nx]){C.xp=Math.min(C.xp,crxNeed(C.g));return}
 while(C.g<CX_MAX&&C.xp>=crxNeed(C.g)&&S.p.r>=CXR[C.g+1]){C.xp-=crxNeed(C.g);C.g++;const sk=CXS.find(x=>x[0]===C.g);crxSync();PS=pst();banner('คัมภีร์ผู้สรรสร้าง',`ฟื้นคืนสู่ขั้น${GRD[C.g].n}${sk?' · ปลด '+TT[sk[1]].n:''}`,GRD[C.g].c,3,1);log(`คัมภีร์ผู้สรรสร้างฟื้นคืนสู่ขั้น${GRD[C.g].n}${sk?` ปลดสกิล ${TT[sk[1]].n}`:''}`,'gold');if(SC)pillar(PL.x,PL.y,'#ffd27a',1.4,.8)}dirty=1}
function crxToggle(){if(!S.crx)return;S.crx.on=S.crx.on?0:1;if(S.crx.on){if(S.p.as.cmb)S.crx.prev=S.p.as.cmb;S.p.as.cmb=null}else if(!S.p.as.cmb&&S.crx.prev&&artOf(S.crx.prev))S.p.as.cmb=S.crx.prev;PS=pst();toast(S.crx.on?'ใช้คัมภีร์ต่อสู้ผู้สรรสร้าง':'ถอดคัมภีร์ต่อสู้ผู้สรรสร้าง',S.crx.on?'gold':'');dirty=1}
// renders a CRX skill in the world: the 960×540 stage is anchored on the target and scaled to the zoom
CRX.run=function(i,f,t){CRX.setCtx(ctx);const k=TZ()/30,Ps=[sx(PL.x),sy(PL.y)],Ts=[sx(f.tx),sy(f.ty)];CRX.P.x=730+(Ps[0]-Ts[0])/k;CRX.P.y=385+(Ps[1]-Ts[1])/k;
 if(f.dk>0){ctx.save();ctx.fillStyle=`rgba(0,0,0,${f.dk})`;ctx.fillRect(0,0,cw,ch);ctx.restore()}
 ctx.save();ctx.translate(Ts[0],Ts[1]);ctx.scale(k,k);ctx.translate(-730,-385);let r={};try{r=CRX.DO[i].draw(t)||{}}catch(e){console.error(e)}ctx.restore();f.dk=r.dark||0;if(r.shake&&(f.shk=(f.shk||0)+1)%6===0)shake(Math.min(14,r.shake*.5))};
const CXRAD=[3,5.5,5.5,6,7,8.5,12];
function crxCast(t,m,tg,dx,dy){if(!tg&&typeof nearestFoe==='function')tg=nearestFoe(12);const i=TT[t.t].crx-1,K=CRX.SK[i],D=CRX.DO[i],x=tg?tg.x:PL.x+dx*5,y=tg?tg.y:PL.y+dy*5;
 const num=D.hits.filter(h=>typeof h[2]==='number'),mx=Math.max(...num.map(h=>h[2])),val=h=>typeof h[2]==='number'?h[2]:mx*2,tot=D.hits.reduce((a,h)=>a+val(h),0);
 fxAdd({layer:'s',T:K.T,x:PL.x,y:PL.y,tx:x,ty:y,dk:0,hi:0,upd(f,dt){while(f.hi<D.hits.length&&f.t>=D.hits[f.hi][0]){const h=D.hits[f.hi++],w=val(h)/tot,single=i===0&&h[1].length===1;
   for(const e of SC.foes){if(e.dead||e.civ&&!e.aggro)continue;const d=hyp(e.x-f.tx,e.y-.4-f.ty);if(single?(tg?e===tg:d<1.6):d<CXRAD[i])hurtFoe(e,m*w*(single?1.6:1),t.el)}}},draw(f,p){CRX.run(i,f,f.t)}})}
{const _kf=killFoe;killFoe=function(e){_kf(e);try{if(crxOn())crxXp(e)}catch(x){console.error(x)}}}
{const _ot=outerTick;outerTick=function(dt){_ot(dt);if(S&&S.crx&&S.crx.on&&S.p.as.cmb){S.crx.on=0;S.crx.prev=null;PS=pst();dirty=1}}}
function crxCard(eq){const C=S.crx,f=C.g>=CX_MAX?1:C.xp/crxNeed(C.g),nx=C.g+1,gate=C.g<CX_MAX&&S.p.r<CXR[nx],gc=GRD[C.g].c,sealed=S.nq&&!S.nq.out;
 return`<div class="it art ${eq?'on':''}" style="--gc:${gc}"><span class="g" style="color:#ffd27a">創</span><div><b style="color:${gc}">คัมภีร์ต่อสู้ผู้สรรสร้าง <span class="sub">ขั้น${GRD[C.g].n}${C.g<CX_MAX?` · ชำรุด ${C.g}/10`:' · ฟื้นคืนสมบูรณ์'}</span></b><small>โจมตี +${Math.round(crxSt().atk*100)}% · พลังวิชา +${Math.round(crxSt().skm*100)}% · คริติคอล +${Math.round(crxSt().cr*100)}% · ฟื้นฟูด้วยการสังหารศัตรู</small>
 <div class="bar" style="grid-template-columns:1fr auto"><div class="t"><i style="width:${Math.round(f*100)}%;background:${gc}"></i></div><b>${C.g>=CX_MAX?'สมบูรณ์':`${nf(C.xp)}/${nf(crxNeed(C.g))}`}</b></div>${sealed?'<small style="color:#ff8a78">ผนึกแน่น ต้องออกสู่ภพมนุษย์ก่อนจึงจะฟื้นฟูได้</small>':gate?`<small style="color:#ff8a78">ขั้นถัดไปต้องถึงขอบเขต${REALM[CXR[nx]].n}</small>`:''}
 ${CXS.map(([g,k])=>`<div class="spx ${C.g>=g?'on':''}"><i>${TT[k].g}</i>${TT[k].n} <span class="sub">${C.g>=g?'':`· ขั้น${GRD[g].n}`}</span></div>`).join('')}</div>
 <div class="bs">${eq?'<span class="sub">ใช้อยู่</span>':'<button class="sbtn" data-a="crxon">ใช้</button>'}</div></div>`}
{const _ap=artsPanel;artsPanel=function(){let h=_ap();if(!S.crx)return h;
 if(crxOn()){const empty=`<div class="it"><span class="g" style="color:${ARTC.cmb.c}">${ARTC.cmb.g}</span><div><b>${ARTC.cmb.n} · ว่าง</b>`;const i=h.indexOf(empty);if(i>=0){const j=h.indexOf('</div></div>',i)+12;h=h.slice(0,i)+crxCard(1)+h.slice(j)}else h=crxCard(1)+h}
 else{const k=h.indexOf('<h3>เคล็ดวิชาที่มี');const card=crxCard(0);if(k>=0){const e=h.indexOf('</h3>',k)+5;h=h.slice(0,e)+card+h.slice(e)}else h+=`<h3>เคล็ดวิชาที่มี</h3>`+card}
 return h}}
{const _ax=actX;actX=function(k,v,x){if(k==='crxon'){crxToggle();return true}if(k==='aeq'&&S&&S.crx&&S.crx.on){const a=artOf(+v);if(a&&ART[a.k].c==='cmb'){S.crx.on=0;S.crx.prev=null}}return _ax(k,v,x)}}
setTimeout(()=>{if(window.__G)Object.assign(window.__G,{crxGive,crxXp,crxToggle,crxSync,CRX})},0);
