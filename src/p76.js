// ═════════════ v115 (Kao): star-sea monsters show HP bar + name/realm; city markets in the star sea sell ตลาดดารา goods
// (stall on SKY removed); spirit scriptures (โอสถ/หลอมศัสตรา) grow to the last grade (17-23 = หลุดพ้น…เทพแห่งพหุจักรวาล, realms 32-38).
const SZLK=['stk','skf','rvk','iqk','nbk'];
function szLabK(e){if(!e.T)return null;for(const k of SZLK)if(e.T[k]!=null)return k;return null}
{const _df=drawFoe;drawFoe=function(e,t){const r=_df.apply(this,arguments);try{const k=szLabK(e);if(k&&e.hp>0){
 const big=e.T[k]===9;if(big&&k==='skf'&&!e.skfIn)return r;
 const sc=e.boss?2.2:e.king?2.5:e.lord?1.6:e.chief?1.4:1,H=big?17:1.9*sc+.3,top=e.y+.35-H;
 if(sy(top)<-20||sy(e.y)>ch+40||sx(e.x)<-200||sx(e.x)>cw+200)return r;
 const gap=e.r-PS.r,col=gap>=1?'#ff4a3a':Lof(e.r,e.s)>PS.L+3?'#ffb35c':Lof(e.r,e.s)<PS.L-3?'#9ab0a6':'#ffe08a',bb=big||e.boss||e.lord||e.king;
 hpBar(e.x,top-.05,e.hp/e.mhp,bb?'#ff6a55':'#ff8a5a',big?90:bb?48:28);
 label(`${gap>=1?'☠ ':''}${e.king?'👑 ':''}${e.name} · ${rShort(e.r,e.s)}${e.gg?' · '+GRD[e.gg].n:''}`,e.x,top-.12,col,big?13:e.king?12:10)}}catch(x){}return r}}
// city market in the star-sea worlds → the ตลาดดารา shop (nothing below grade 15)
{const _ob=openBld;openBld=function(k){try{const st=SC&&SC.ref;if(k==='market'&&st&&typeof SZFW!=='undefined'&&SZFW.includes(st.w)){openSzShop(S.szShTab||'mat');return}}catch(e){console.error(e)}return _ob.apply(this,arguments)}}
{const _o=openSzShop;openSzShop=function(tab){_o.apply(this,arguments);try{if((S.szShTab||'mat')==='pill'){const ov=document.querySelector('#ovl .ov');if(ov&&!ov.querySelector('.szwarp')){const pw=Math.round(20*V(S.p.r)),d=document.createElement('div');d.className='szwarp';
 d.innerHTML=szRow('<b style="color:#9ad0ff">ยันต์วาร์ปกลับเมือง</b>',`ใบละ ${nf(pw)} · มีอยู่ ${S.pill.warp||0}`,[1,10].map(n=>`<button style="${szBtn}" data-a="szbw:${n}">${n===1?'ซื้อ 1':'×'+n}</button>`).join(''));ov.appendChild(d)}}}catch(e){console.error(e)}}}
{const _ax=actX;actX=function(k,v){if(k==='szbw'){const n=+v,c=Math.round(20*V(S.p.r))*n;if(szPay(c)){S.pill.warp=(S.pill.warp||0)+n;toast(`ได้ยันต์วาร์ป ×${n}`,'gold');save()}openSzShop('pill');return true}return _ax.apply(this,arguments)}}
// spirit scriptures to grade 23 (p47 GSMX=23)
GSGN.push(...SZGN);GSGC.push(...SZGC);Object.assign(GS_NEEDR,{17:32,18:33,19:34,20:35,21:36,22:37,23:38});
// v116 (Kao): in star-sea cities the smith sells grade 15+ gear and the alchemy hall sells grade 15+ pills (same stock as the market)
let SZBR=null;const szInCity=()=>{try{const st=SC&&SC.ref;return!!(st&&SC.kind!=='world'&&typeof SZFW!=='undefined'&&SZFW.includes(st.w))}catch(e){return false}};
{const _o=openSzShop;openSzShop=function(){if(SZBR){const k=SZBR;SZBR=null;return openBld(k)}return _o.apply(this,arguments)}}
function szGearRows(){const s=szShop();return s.gear.map((it,i)=>`<div class="it" style="--gc:${GRD[it.g].c}"><span class="g">${SLOT[it.s].g}</span><div><b style="color:${GRD[it.g].c}">${it.n}</b><small>${SLOT[it.s].n} ${GRD[it.g].n} · ${(POT[it.pot]||{}).n||''} · ${itStat(it)}</small></div><div class="bs">${it.sold?'<span class="sub">ขายแล้ว</span>':`<button class="sbtn hot" data-a="szb2:smith:szbg|${i}">ซื้อ</button>${costH({s:it.cost})}`}</div></div>`).join('')}
function szPillRows(){const G=szShG();let h='';for(const k of['heal','qi','orig'])for(let g=15;g<=G;g++){const K=PK[k],c=szPlC(k,g);h+=`<div class="it" style="--gc:${GRD[g].c}"><span class="g">丹</span><div><b style="color:${K.c}">${K.n} ${GRD[g].n}·${QN[2]}</b><small>${plDesc(k,g,2)}</small></div><div class="bs">${[1,5].map(n=>`<button class="sbtn ${n===1?'hot':''}" data-a="szb2:alch:szbp|${k}|${g}|${n}">${n===1?'ซื้อ 1':'×'+n}</button>`).join('')}${costH({s:c})}</div></div>`}return h}
{const _ob=openBld;openBld=function(k){const r=_ob.apply(this,arguments);try{if((k==='smith'||k==='alch')&&szInCity()){const ov=document.querySelector('#ovl .ov');if(!ov||ov.querySelector('.szbx'))return r;
 if(k==='smith'){const h3=[...ov.querySelectorAll('h3')].find(e=>e.textContent==='ของวิเศษวางขาย'),sh=h3&&h3.nextElementSibling;if(h3)h3.textContent=`ศาสตราวางขาย · ขั้นมหาจักรพรรดิถึง${GRD[szShG()].n} (เปลี่ยนทุกวัน)`;if(sh){sh.innerHTML=szGearRows();sh.classList.add('szbx')}}
 else{const d=document.createElement('div');d.className='szbx';d.innerHTML=`<h3>ยาวางขาย · ขั้นมหาจักรพรรดิถึง${GRD[szShG()].n}</h3><div class="shop">${szPillRows()}</div>`;const h3=ov.querySelector('h3');if(h3)h3.before(d);else ov.appendChild(d)}}}catch(e){console.error(e)}return r}}
{const _ax=actX;actX=function(k,v,x){if(k==='szb2'){const a=String(x).split('|');SZBR=v;try{actX(...a)}finally{SZBR=null}return true}return _ax.apply(this,arguments)}}
// v117: move stored SKY levels (cities, sects, lords, rifts, lairs, sites) from the old all-r31 bands to the new island bands
function skyLvMig(){try{const D=S&&S.W&&S.W.SKY;if(!D||D.skL2)return;const sh=i=>skIA(i)-Lof(31,1+Math.min(i,5)),isl=(o)=>o.ci!=null?o.ci:Math.max(0,SKI.indexOf(skyIs(o.x|0,o.y|0))),cap=wcap('SKY');
 const mv=o=>{if(!o||o.L==null)return;const d=sh(isl(o));if(o.L<=Lof(31,9)+12)o.L=clamp(o.L+d,1,cap);if(o.lord&&o.lord.r!=null&&o.lord.r<=31){const[r,s]=rsOf(clamp(Lof(o.lord.r,o.lord.s)+d,1,cap));o.lord.r=r;o.lord.s=s}};
 for(const k of['cities','sects','duns','lairs','sites'])(D[k]||[]).forEach(mv);D.skL2=1}catch(e){console.error(e)}}
{const _u=update;update=function(){skyLvMig();return _u.apply(this,arguments)}}
{const _gw=genWorld;genWorld=function(w){const r=_gw.apply(this,arguments);try{if(w==='SKY'&&S.W.SKY)S.W.SKY.skL2=1}catch(e){}return r}}
