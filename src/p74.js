// ── v109 (Kao's realm notes): the inner universe grows with the two universe realms.
// ผู้หลอมจักรวาล (33): the inner world reaches its final phase and its people (disciples + inner-world cultivators) can reach หลุดพ้น (32).
// เทพแห่งพหุจักรวาล (38): every inner-world star becomes top tier (ดาวต้นกำเนิด) and its cultivators + disciples can reach กึ่งเทพพหุจักรวาล (37).
const SZIW_TOP=()=>OT.length-1;
function szUdCap(c){const r=S&&S.p?S.p.r:0;return r>=38?(37-12)*9+8:r>=33?(32-12)*9+8:c}
function szIT(s){return S&&S.p&&S.p.r>=38?Math.max(s.t,SZIW_TOP()):s.t}
const szIWL=()=>{const r=S&&S.p?S.p.r:0;return r>=38?Lof(37,9):r>=33?Lof(32,9):0};
{const _rs=regStar;regStar=function(s){const w=_rs.apply(this,arguments);try{const L=szIWL();if(s&&s.inner&&L&&WD[w]&&WD[w].L1<L)WD[w].L1=L}catch(e){}return w}}
{const _ir=iwReg;iwReg=function(){const r=_ir.apply(this,arguments);try{const L=szIWL();if(L&&WD.IW&&WD.IW.L1<L)WD.IW.L1=L}catch(e){}return r}}
let SZIWT=0;
function szIWTick(){if(!S||!S.p)return;const r=S.p.r;
 if(r>=33&&S.iw&&S.iw.ph<6){S.iw.ph=6;try{iwReg()}catch(e){}banner('จักรวาลภายในถึงขีดสุด','ผู้หลอมจักรวาล · ผู้คนในโลกภายในและศิษย์ ก้าวถึงขอบเขตหลุดพ้นได้','#b8f0ff',4,1);log('<b style="color:#b8f0ff">จักรวาลภายในถึงขีดสุด · ผู้คนในโลกภายในและศิษย์ทะลวงถึงขอบเขตหลุดพ้นได้</b>')}
 if(r>=33&&!S.szIW33){S.szIW33=1;if(S.iw&&S.iw.ph>=6)banner('จักรวาลภายในถึงขีดสุด','ผู้คนในโลกภายในและศิษย์ ก้าวถึงขอบเขตหลุดพ้นได้','#b8f0ff',4,1);try{iwReg()}catch(e){}}
 if(r>=38&&!S.szIW38){S.szIW38=1;try{regStars()}catch(e){console.error(e)}banner('ดาวทุกดวงในจักรวาลภายในตื่นขึ้น','กลายเป็นดาวต้นกำเนิด · ผู้บำเพ็ญภายในและศิษย์ ก้าวถึงกึ่งเทพพหุจักรวาลได้','#ffffff',4.5,1);log('<b>เทพแห่งพหุจักรวาล · ดาวทุกดวงในจักรวาลภายในกลายเป็นดาวต้นกำเนิด ผู้บำเพ็ญภายในและศิษย์ทะลวงถึงกึ่งเทพพหุจักรวาลได้</b>')}}
{const _u=update;update=function(dt){const r=_u.apply(this,arguments);try{SZIWT-=dt;if(SZIWT<=0){SZIWT=2;szIWTick()}}catch(e){}return r}}
setTimeout(()=>{if(window.__G)Object.assign(window.__G,{szUdCap:c=>szUdCap(c),szIWTick:()=>szIWTick(),WDD:()=>WD})},0);
// ── v110 (Kao): auto-teach — every day each disciple not yet taught gets ชี้แนะ automatically while stones last (toggle, default on)
function udTeachAll(quiet){const u=udS();if(!u||!u.dis||!u.dis.length)return 0;const c=udTeachCost();let n=0;
 for(const d of u.dis){if(d.taught===S.day)continue;if(S.res.s<c)break;S.res.s-=c;d.taught=S.day;d.loy=Math.min(100,d.loy+12);d.pw=Math.min(udPwOf(udCap(d)),d.pw+d.ten*1.5);n++}
 if(n){dirty=1;if(!quiet)log(`ชี้แนะศิษย์อัตโนมัติ ${n} คน · ใช้ ${nf(n*c)} หินวิญญาณ`,'')}return n}
{const _nd=newDay;newDay=function(){const r=_nd.apply(this,arguments);try{if(uvOn()&&S.uv){udAutoAccept();if(S.uv.autoT!==0)udTeachAll()}}catch(e){console.error(e)}return r}}
{const _ax=actX;actX=function(k,v,x){if(k==='uvdat'){const u=udS();u.autoT=u.autoT===0?1:0;if(u.autoT){const n=udTeachAll(1);if(n)toast(`ชี้แนะศิษย์ ${n} คนแล้ววันนี้`,'gold')}save();uvOpen();return true}return _ax.apply(this,arguments)}}
{const _uo=uvOpen;uvOpen=function(){const r=_uo.apply(this,arguments);try{const b=document.querySelector('[data-a="uvdr"]');if(b&&!document.querySelector('[data-a="uvdat"]')){const u=udS(),on=u.autoT!==0,e=document.createElement('button');e.className='sbtn'+(on?' hot':'');e.dataset.a='uvdat';e.textContent=`ชี้แนะอัตโนมัติทุกวัน: ${on?'เปิด':'ปิด'}`;b.after(e)}}catch(e){}return r}}
// ── v111 (Kao): auto-accept disciples from a chosen star rating (S.uv.autoA: 0 off, 1-5 = accept candidates with at least that many ★)
function udAutoAccept(){const u=udS();if(!u||!(u.autoA>0)||!u.cand)return 0;const d=u.cand;if(d.ten<u.autoA||u.dis.length>=udMax())return 0;delete d.exp;u.dis.push(d);u.cand=null;banner('รับศิษย์อัตโนมัติ',d.n+' '+udStars(d),'#9fe8a0',2.4,1);log(`รับ${d.n} (${udStars(d)}) เป็นศิษย์อัตโนมัติ`,'gold');dirty=1;return 1}
{const _ax=actX;actX=function(k,v,x){if(k==='uvdaa'){const u=udS();u.autoA=clamp(+v|0,0,5);if(udAutoAccept()&&u.autoT!==0)udTeachAll(1);save();uvOpen();return true}return _ax.apply(this,arguments)}}
{const _uo=uvOpen;uvOpen=function(){const r=_uo.apply(this,arguments);try{const b=document.querySelector('[data-a="uvdat"]');if(b&&!document.querySelector('[data-a^="uvdaa"]')){const u=udS(),A=u.autoA|0,w=document.createElement('div');w.className='bs';w.style.cssText='margin-top:6px;display:flex;flex-wrap:wrap;gap:4px;align-items:center';w.innerHTML='<small style="margin-right:4px">รับศิษย์อัตโนมัติตั้งแต่</small>'+[0,1,2,3,4,5].map(n=>`<button class="sbtn ${A===n?'hot':''}" data-a="uvdaa:${n}">${n?n+'★':'ปิด'}</button>`).join('');(b.parentNode||b).after(w)}}catch(e){}return r}}
