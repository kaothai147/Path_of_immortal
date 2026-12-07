// ═════════════ v136: guard qi against NaN/∞ — a bad gain (e.g. a pill whose value could not be read) made the qi bar show ∞ and stop moving
{const _gq=gainQi;gainQi=function(q){if(!S||!S.p)return;if(!isFinite(S.p.qi))S.p.qi=0;if(typeof q!=='number'||!isFinite(q)){console.warn('gainQi: bad amount',q);return}return _gq(q)}}
const plBadKey=s=>{const P=plParse(s);return!PK[P.k]||!isFinite(P.g)||!isFinite(P.q)||QM[P.q]===undefined||!isFinite(S.pl[s])};
function qiHeal(){if(!S||!S.p)return;const p=S.p;if(!isFinite(p.qi)){p.qi=0;p.full=0;dirty=1}for(const k of['hp','sp'])if(!isFinite(p[k]))p[k]=0;if(S.pl)for(const s of Object.keys(S.pl))if(plBadKey(s))delete S.pl[s]}
{const _pl=plList;plList=function(k){return _pl(k).filter(o=>isFinite(o.v))}}
{const _u=update;update=function(dt){if(S&&S.p&&!isFinite(S.p.qi)){S.p.qi=0;S.p.full=0;dirty=1}return _u.apply(this,arguments)}}
setTimeout(()=>{try{qiHeal()}catch(e){console.error(e)}if(window.__G)Object.assign(window.__G,{qiHeal})},0);
{const _sg=startGame;startGame=function(){const r=_sg.apply(this,arguments);setTimeout(()=>{try{qiHeal()}catch(e){}},500);return r}}
