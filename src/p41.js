// ═════════════ v139: batch brewing/forging no longer floods the screen with banners and floating texts (each heaven/god-quality pill used to add its own
// full-screen banner, ~1700 at once on a big batch, which dragged the frame rate down for seconds). Banners during a batch are counted
// and one summary banner shows after; outside batches at most 3 banners play at once.
const BNQ={n:0,last:null,t:[]};
{const _b=banner;banner=function(t,s,c,T,small,bad){if(FQ){BNQ.n++;BNQ.last=[t,s,c,T,small,bad];if(!BNQ.k){BNQ.k=1;setTimeout(bnFlush,0)}return}
 const now=performance.now();BNQ.t=BNQ.t.filter(x=>now-x<1800);if(BNQ.t.length>=3)return;BNQ.t.push(now);return _b.apply(this,arguments)}
 function bnFlush(){if(FQ){setTimeout(bnFlush,60);return}BNQ.k=0;const L=BNQ.last,n=BNQ.n;BNQ.n=0;BNQ.last=null;if(!L)return;_b(L[0],n>1?`${L[1]} · และอีก ${n-1} ครั้งในรอบนี้`:L[1],L[2],Math.min(3,L[3]||2.5),L[4],L[5])}}
// the crafting scriptures (คัมภีร์โอสถ/หลอมศัสตราวิญญาณเทพ) float a "+1 เม็ด"/potential text per pill/piece: during a batch that was 1700+ texts at once
{const _f=floatTxt;floatTxt=function(){if(FQ||SC&&SC.fx&&SC.fx.length>400)return;return _f.apply(this,arguments)}}
{const _n=num;num=function(){if(FQ||SC&&SC.fx&&SC.fx.length>400)return;return _n.apply(this,arguments)}}
