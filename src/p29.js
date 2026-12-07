// ── v116 tiers follow realms: items, arts and techniques carry .tr = realm (1..MAXR); grade g = gOf(tr) keeps every old system working,
// power scales smoothly inside the grade band so each realm tier is a step stronger than the last
const TBAND={};function tBand(g){if(TBAND[g])return TBAND[g];let a=0,b=0;for(let r=1;r<=MAXR;r++)if(gOf(r)===g){if(!a)a=r;b=r}if(!a){a=b=1}return TBAND[g]=[a,b]}
function tierFor(g){const[a,b]=tBand(g),pr=S&&S.p?S.p.r:1;if(pr<a)return a;if(pr>b)return a+Math.floor(R()*(b-a+1));return clamp(pr-(R()<.3?1:0),a,b)}
function gT(o){if(!o||!o.tr)return o?o.g:1;const[a,b]=tBand(o.g);return o.g+(clamp(o.tr,a,b)-a)/(b-a+1)}
{const _m=mkItem;mkItem=function(g,slot){const it=_m.apply(this,arguments);if(it&&it.g){it.tr=tierFor(it.g);const f=gT(it)/it.g;if(f!==1)for(const k of['pw','gd','hp','sp','bk','cr'])if(it[k])it[k]=+(it[k]*f).toFixed(3)}return it}}
{const _m=mkArt;mkArt=function(){const a=_m.apply(this,arguments);if(a&&a.g)a.tr=tierFor(a.g);return a}}
{const _m=mkTech;mkTech=function(){const t=_m.apply(this,arguments);if(t&&t.g&&!t.tr)t.tr=tierFor(t.g);return t}}
{const _t=techM;techM=function(t){const m=_t.apply(this,arguments);return t&&t.tr?m*(1+.3*(gT(t)-1))/(1+.3*(t.g-1)):m}}
function artTmp(fn){const sv=[];if(S)for(const a of S.p.arts||[])if(a.tr){const v=gT(a);if(v!==a.g){sv.push([a,a.g]);a.g=v}}try{return fn()}finally{for(const[a,g]of sv)a.g=g}}
{const _a=artAgg;artAgg=function(){const ar=arguments,th=this;return artTmp(()=>_a.apply(th,ar))}}
{const _s=artStH;artStH=function(a){if(!a||!a.tr)return _s.apply(this,arguments);const g=a.g;a.g=gT(a);try{return _s.apply(this,arguments)}finally{a.g=g}}}
// old saves: give every item/art/technique the first realm tier of its grade band (same power as before)
function trMig(){if(!S)return;const f=o=>{if(o&&o.g&&!o.tr&&o.g>=1&&o.g<=10)o.tr=tBand(o.g)[0]};(S.inv||[]).forEach(f);(S.p.arts||[]).forEach(f);(S.p.techs||[]).forEach(t=>{if(TT[t.t]&&!TT[t.t].bm&&!TT[t.t].crx&&!TT[t.t].wsx)f(t)})}
{const _b=boot;boot=function(){const r=_b.apply(this,arguments);try{trMig();if(window.__G){window.__G.mkItem=mkItem;window.__G.mkTech=mkTech;window.__G.techM=techM}}catch(e){console.error(e)}return r}}
