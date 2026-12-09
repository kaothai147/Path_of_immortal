// ═════════════ v131 (Kao): the new-grade forge (11 → 22) also works in star-sea cities; there the cap is the player's grade
{const _c=mxFgCap;mxFgCap=function(st){if(st&&st.w!=='MX'&&mxFgW(st)){const pg=Math.min(22,gOf(S.p.r));return pg<11?0:pg}return _c.apply(this,arguments)}}
{const _fh=forgeH;forgeH=function(st){let h=_fh.apply(this,arguments);try{if(st&&st.w!=='MX'&&mxFgW(st))h=h.replace(/เตาของ([^<]*?)หลอมได้ถึงขั้น/,'เตาของ$1(ทะเลดารา) หลอมได้ถึงขั้น').replace('ขั้นสูงขึ้นต้องไปเมืองในทวีปที่สูงกว่าและทะลวงขอบเขตให้ถึง','ขั้นสูงขึ้นต้องทะลวงขอบเขตให้ถึง')}catch(e){}return h}}
