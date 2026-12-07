// ═════════════ v136/v138: guard qi against NaN/∞ — a bad gain (e.g. a pill whose value could not be read) made the qi bar show ∞ and stop moving
{const _gq=gainQi;gainQi=function(q){if(!S||!S.p)return;if(!isFinite(S.p.qi))S.p.qi=0;if(typeof q!=='number'||!isFinite(q)){console.warn('gainQi: bad amount',q);return}return _gq(q)}}
const plBadKey=s=>{const P=plParse(s);return!PK[P.k]||!isFinite(P.g)||!isFinite(P.q)||QM[P.q]===undefined||!isFinite(S.pl[s])};
function qiHeal(){if(!S||!S.p)return;const p=S.p;if(!isFinite(p.qi)){p.qi=0;p.full=0;dirty=1}for(const k of['hp','sp'])if(!isFinite(p[k]))p[k]=0;if(S.pl)for(const s of Object.keys(S.pl))if(plBadKey(s))delete S.pl[s]}
{const _pl=plList;plList=function(k){return _pl(k).filter(o=>isFinite(o.v))}}
{const _u=update;update=function(dt){if(S&&S.p&&!isFinite(S.p.qi)){S.p.qi=0;S.p.full=0;dirty=1}return _u.apply(this,arguments)}}
setTimeout(()=>{try{qiHeal()}catch(e){console.error(e)}if(window.__G)Object.assign(window.__G,{qiHeal})},0);
{const _sg=startGame;startGame=function(){const r=_sg.apply(this,arguments);setTimeout(()=>{try{qiHeal()}catch(e){}},500);return r}}
// root cause: arrMul kept only 4 tier slots, but ดาราจักร/สรรสร้าง arrays (tiers 4-5, added in p11) wrote best[4]=max(undefined,m)=NaN → qi (and law/dao) gain NaN while meditating on them
arrMul=function(k){if(!PL.med)return 1;const best=ARRT.map(()=>1);for(const a of arrHere())if(a.k===k&&hyp(PL.x-a.at.x,PL.y-a.at.y)<3.2){const G=ARRG[a.i];if(!G)continue;best[G.t]=Math.max(best[G.t]||1,G.m)}return best.reduce((x,y)=>x*y,1)*garrMul()};
