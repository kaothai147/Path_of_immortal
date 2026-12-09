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
