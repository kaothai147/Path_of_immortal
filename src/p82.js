// ═════════════ v132 (Kao): the star sea had no qi multiplier of its own (×1) — lower than the origin realm (×150-1000).
// Each island/zone now multiplies cultivation, ×1.5 per step from ×1500 (arrival island) to ×11400 (golden centre).
const SZQM=[1500,2250,3400,5100,7600,11400];
function szIsleI(){try{if(!S||!SC)return -1;const w=SC.w;if(!SZFW.includes(w))return -1;if(w!=='SKY')return SZSH[w]|0;
 const st=here();if(st&&st.ci!=null)return clamp(st.ci|0,0,5);let x=PL.x,y=PL.y;if(SC.kind!=='world'){const r=SC.ref||SC.site;if(!r||r.x==null)return 0;x=r.x;y=r.y}return clamp(SKI.indexOf(skyIs(x|0,y|0)),0,5)}catch(e){return -1}}
{const _mm=medMul;medMul=function(){const m=_mm.apply(this,arguments),i=szIsleI();return i>=0?m*SZQM[i]:m}}
{let last=-2,lw=null;const _u=update;update=function(dt){_u(dt);try{if(!S||!SC)return;const i=szIsleI();if(i!==last||SC.w!==lw){if(i>=0&&last!==-2){const nm=SC.w==='SKY'?SKI[i].n:(WD[SC.w]&&WD[SC.w].n)||'';toast(`${nm} · พลังปราณ ×${nf(SZQM[i])}`,'gold')}last=i;lw=SC.w}}catch(e){}}}
setTimeout(()=>{if(window.__G)Object.assign(window.__G,{szIsleI,medMulD:()=>medMul()})},0);
