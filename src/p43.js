// ═════════════ v141: learning a new art no longer slips it into a slot held by a special scripture (เนตรโลหิต/ผู้สรรสร้าง/กระบี่ทลายพิภพ/กายาไร้ที่เปรียบ):
// those scriptures leave the slot empty, so learnArt's "fill an empty slot" equipped the new art over them
const artSpecialOn=c=>c==='cult'?!!(S.bm&&S.bm.on):c==='cmb'?!!(S.ws&&S.ws.on||S.crx&&S.crx.on):c==='body'?!!(S.bd&&S.bd.on):false;
{const _la=learnArt;learnArt=function(a){const c=ART[a.k]&&ART[a.k].c,was=c?S.p.as[c]:null,sp=c&&!was&&artSpecialOn(c);const cp=_la.apply(this,arguments);if(sp&&S.p.as[c]===cp.id){S.p.as[c]=null;PS=pst();dirty=1}return cp}}
