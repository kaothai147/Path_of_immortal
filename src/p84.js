// ═════════════ v136 (Kao): star-sea city alchemy halls brew with new-grade herbs (11 → player's grade, max 22) like the forge (p81),
// and breakthrough pills for realms 27+ can be brewed there too (was MX cities only).
{const _c=pcCap;pcCap=function(st){const c=_c.apply(this,arguments);try{if(st&&st.w!=='MX'&&mxFgW(st)&&S.prof.alch.lv>=20)return Math.max(c,Math.min(22,gOf(S.p.r)))}catch(e){}return c}}
{const _w=pbWhy;pbWhy=function(st){try{if(st&&st.w!=='MX'&&mxFgW(st)){const g=pbG();if(S.prof.alch.lv<20)return'ต้องเป็นนักปรุงยาระดับ 20';if(g>22)return'ไม่มียาทะลวงขั้นนี้';return''}}catch(e){}return _w.apply(this,arguments)}}
{const _ah=alchH;alchH=function(st,lv){let h=_ah.apply(this,arguments);try{if(st&&st.w!=='MX'&&mxFgW(st)){const c=pcCap(st);
 h=h.replace('<h3>ปรุงยาโอสถ</h3>',`<h3>ปรุงยาโอสถ</h3><p class="note" style="color:#b8f0ff">ทะเลดารา: ${S.prof.alch.lv>=20?`ปรุงด้วยสมุนไพรขั้นใหม่ได้ถึงระดับ ${c} (${GRD[c].n}) ตามขอบเขตของท่าน · ${PK.orig.n}ปรุงได้เฉพาะสมุนไพรระดับ 11 ขึ้นไป`:'ต้องเป็นนักปรุงยาระดับ 20 จึงจะใช้สมุนไพรขั้นใหม่'}</p>`)
 .replace(/(เตาที่นี่รับได้ถึงระดับ )\d+/,'$1'+c).replace(/(เตาโอสถที่นี่รับสมุนไพรได้ถึงระดับ )\d+/,'$1'+c)}}catch(e){console.error(e)}return h}}
