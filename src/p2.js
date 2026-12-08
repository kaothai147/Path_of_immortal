<script>
(()=>{
'use strict';
// ═════════════ utils
const $=s=>document.querySelector(s);
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
let seed=1;
function rand(){seed=(seed+0x6D2B79F5)|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}
const R=Math.random;
const ri=(a,b)=>a+Math.floor(R()*(b-a+1));
const pick=a=>a[Math.floor(R()*a.length)];
const spick=a=>a[Math.floor(rand()*a.length)];
const hyp=Math.hypot;
function hash2(x,y){let h=(Math.imul(x|0,374761393)+Math.imul(y|0,668265263))|0;h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967296}
function mkNoise(){const p=new Float32Array(65536);for(let i=0;i<65536;i++)p[i]=rand();
 return(x,y)=>{const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf);
  const g=(a,b)=>p[(a&255)|((b&255)<<8)];const a=g(xi,yi)+(g(xi+1,yi)-g(xi,yi))*u,b=g(xi,yi+1)+(g(xi+1,yi+1)-g(xi,yi+1))*u;return a+(b-a)*v}}
function fbm(n,x,y,o){let s=0,a=1,f=1,t=0;for(let i=0;i<o;i++){s+=n(x*f,y*f)*a;t+=a;a*=.5;f*=2}return s/t}
const SUFX=['','K','M','B','T','Qa','Qi','Sx','Sp','Oc','No','Dc','Ud','Dd','Td','Qad','Qid','Sxd','Spd','Ocd','Nod','Vg'];
function nf(n){if(!isFinite(n))return'∞';n=Math.floor(n);if(n<10000)return String(n);let i=0,v=n;while(v>=1000&&i<SUFX.length-1){v/=1000;i++}return(v>=100?v.toFixed(0):v>=10?v.toFixed(1):v.toFixed(2))+SUFX[i]}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
class Heap{constructor(){this.k=[];this.v=[];this.size=0}
 push(k,v){const K=this.k,V=this.v;let i=this.size++;while(i>0){const p=(i-1)>>1;if(V[p]<=v)break;K[i]=K[p];V[i]=V[p];i=p}K[i]=k;V[i]=v}
 pop(){const K=this.k,V=this.v,top=K[0];const n=--this.size;if(n>0){const k=K[n],v=V[n];let i=0;for(;;){let c=2*i+1;if(c>=n)break;if(c+1<n&&V[c+1]<V[c])c++;if(V[c]>=v)break;K[i]=K[c];V[i]=V[c];i=c}K[i]=k;V[i]=v}return top}}

// ═════════════ cultivation data
// realm 0 = mortal (one step). Every realm after it has 9 minor stages. Power ×1.22 per stage, ×30 per realm,
// and a lower realm deals only 15% damage per realm of difference (realm pressure), so gaps between realms are enormous.
const REALM=[
 {n:'ปุถุชน',c:'#a7b1aa'},{n:'หลอมปราณ',c:'#6fd6b5'},{n:'สร้างรากฐาน',c:'#6cb9ff'},{n:'แก่นทอง',c:'#f2c14e'},
 {n:'ปฐมวิญญาณ',c:'#ff8fab'},{n:'แปรเทพ',c:'#b58cff'},{n:'มหายาน',c:'#f4f1ff'},{n:'เซียนแท้',c:'#ffe8a3'},
 {n:'เซียนปฐพี',c:'#b6f0a0'},{n:'เซียนสวรรค์',c:'#9fe0ff'},{n:'เซียนทองต้าหลัว',c:'#ffc04d'},{n:'จักรพรรดิเซียน',c:'#ff7a6b'},
 {n:'เทพแท้',c:'#ffd6f0'},{n:'เทพสวรรค์',c:'#ffb0e6'},{n:'เทพจักรพรรดิ',c:'#ff7ad8'},{n:'เทพบรรพกาล',c:'#fff7a8'},{n:'ผู้ข้ามแดน',c:'#d8f6ff'},
 {n:'จ้าวดารา',c:'#9ad8ff'},{n:'จักรพรรดิดารา',c:'#7aa8ff'},{n:'ผู้หลอมจักรวาล',c:'#b48cff'},{n:'บรรพชนโกลาหล',c:'#ff8ad0'},{n:'ผู้อยู่เหนือนิรันดร์',c:'#ffffff'},
 {n:'ผสานเต๋า',c:'#c8ffe8'},{n:'มหาวิถีเต๋า',c:'#ffe27a'},{n:'สรรสร้างวิถีแท้จริง',c:'#ffb36a'},{n:'ผสานวิถีสวรรค์',c:'#fff1b8'},{n:'สรรสร้าง',c:'#fffdf2'},
 {n:'ตื่นรู้',c:'#e4e4f4'},{n:'ก่อเกิดจิตวิญญาณเทพ',c:'#7ab8ff'},{n:'แปรเปลี่ยน',c:'#b48aff'},{n:'เหนือสรรพสิ่ง',c:'#ffc860'},{n:'มหาจักรพรรดิผู้เหนือเส้นทางสวรรค์',c:'#ff6a6a'}];
const MAXR=31,GMAXR=26,STG=9,THNUM=['','หนึ่ง','สอง','สาม','สี่','ห้า','หก','เจ็ด','แปด','เก้า'];
const POW=(r,s)=>r<=0?.35:Math.pow(30,r-1)*Math.pow(1.22,s-1);
const QF=r=>r<=0?1:Math.pow(5,r-1);
const V=r=>Math.pow(6,Math.max(0,r-1));       // price/loot unit for a realm
// from เซียนทองต้าหลัว (10) up, every major realm needs ×3 more qi on top of the normal curve
const QH=r=>r>=10?Math.pow(3,r-9):1;
const qiNeed=(r,s)=>r<=0?40:Math.round(60*QF(r)*QH(r)*Math.pow(1.18,s-1));
const Lof=(r,s)=>r<=0?0:(r-1)*STG+s;
const rsOf=L=>L<1?[0,1]:[Math.min(MAXR,Math.floor((L-1)/STG)+1),L>MAXR*STG?STG:(L-1)%STG+1];
const rHide=r=>{try{return !!(S&&S.p&&r>S.p.r+2)}catch(e){return false}}; // v175 (Kao): beings more than 2 major realms above the player show ???
const rName=(r,s)=>r<=0?REALM[0].n:rHide(r)?'???':`${REALM[r].n} ขั้น${THNUM[s]}`;
const rShort=(r,s)=>r<=0?REALM[0].n:rHide(r)?'???':`${REALM[r].n} ${s}`;
const rCol=r=>REALM[clamp(r,0,MAXR)].c;
// tribulations from Golden Core upward; ascension to the next world at 7 and 12
const ASC_I=7,ASC_G=12;
const ROOTS=[
 {n:'รากสวรรค์',sp:2,bk:.12,pw:.3,c:'#ffd84a',d:'ธาตุเดียวบริสุทธิ์ · บำเพ็ญ ×2 · พลังรบ +30% · ทะลวง +12%'},
 {n:'รากแปรผัน',sp:1.7,bk:.08,pw:.25,c:'#c39bff',d:'ธาตุกลายพันธุ์ · บำเพ็ญ ×1.7 · พลังรบ +25% · ทะลวง +8%'},
 {n:'รากคู่',sp:1.35,bk:.04,pw:.08,c:'#6fd6b5',d:'สองธาตุ · บำเพ็ญ ×1.35 · พลังรบ +8% · ทะลวง +4%'},
 {n:'รากสามธาตุ',sp:1,bk:0,pw:0,c:'#c9d1cb',d:'สามธาตุ · บำเพ็ญปกติ'},
 {n:'รากสี่ธาตุ',sp:.8,bk:-.03,pw:0,c:'#c79a5a',d:'สี่ธาตุ · บำเพ็ญ ×0.8'},
 {n:'รากเทียม',sp:.6,bk:-.06,pw:0,c:'#8a7a6a',d:'ห้าธาตุปนกัน · บำเพ็ญ ×0.6 · แต่ความพยายามชนะพรสวรรค์ · ชำระที่บ่อในถ้ำต้นกำเนิดโกลาหลได้'},
 {n:'รากวิญญาณต้นกำเนิด',sp:5,bk:.15,pw:.5,c:'#fff7a8',d:'ห้าธาตุบริสุทธิ์ · บำเพ็ญ ×5 · พลัง +50% · รับความเสียหาย −10% · ดรอป ×2 · ค่าประสบการณ์ทุกอย่าง ×2'},
 {n:'รากวิญญาณต้นกำเนิดสรรพสิ่ง',sp:30,bk:.25,pw:.5,c:'#ff4a60',d:'ทุกธาตุในฟ้าดินรวมเป็นหนึ่ง · บำเพ็ญ ×30 · พลังทุกด้าน ×10 · หยั่งรู้ ×10 · วิถีสวรรค์ง่ายขึ้น ×10 · ของที่เก็บและดรอป ×5 · ค่าประสบการณ์ทุกอย่าง ×10 · รับความเสียหาย −10%'}];
const ORIG=6,ALLR=7,isOrig=()=>!!(S&&S.p.root.t>=ORIG),isAll=()=>!!(S&&S.p.root.t===ALLR),RMd=()=>isAll()?5:isOrig()?2:1,RMx=()=>isAll()?10:isOrig()?2:1;
const EL=['ทอง','ไม้','น้ำ','ไฟ','ดิน'],EL_V=['สายฟ้า','น้ำแข็ง','ลม'];
const ELC={'ทอง':'#f2d16b','ไม้':'#7fc06a','น้ำ':'#5aa8e8','ไฟ':'#ff7a5a','ดิน':'#c79a5a','สายฟ้า':'#c39bff','น้ำแข็ง':'#9fe0ff','ลม':'#8fe0c0'};
const ELW={'ทอง':'ทองคำ','ไม้':'พฤกษา','น้ำ':'วารี','ไฟ':'เพลิง','ดิน':'ปฐพี','สายฟ้า':'อัสนี','น้ำแข็ง':'หิมะ','ลม':'วายุ'};
function mkRoot(t){if(t===undefined){const r=R();t=r<.03?0:r<.09?1:r<.27?2:r<.6?3:r<.85?4:5}
 const el=t===1?[pick(EL_V)]:EL.slice().sort(()=>R()-.5).slice(0,t===0?1:t===5?5:t);return{t,el}}
const rootHTML=r=>`<span style="color:${ROOTS[r.t].c}">${ROOTS[r.t].n}</span> ${r.el.map(e=>`<span style="color:${ELC[e]}">${e}</span>`).join(' ')}`;
const GRD=[null,{n:'ธรรมดา',c:'#c9d1cb'},{n:'หายาก',c:'#6cb9ff'},{n:'ล้ำค่า',c:'#c39bff'},{n:'ตำนาน',c:'#ffc04d'},{n:'เซียน',c:'#ff7a6b'},{n:'เทพ',c:'#ff5fd0'},{n:'โกลาหล',c:'#7df9ff'},{n:'บรรพกาล',c:'#fff7a8'},{n:'ดาราจักร',c:'#b48cff'},{n:'สรรสร้าง',c:'#ffffff'}];
function gN(o){return o&&o.tr&&REALM[o.tr]?'ขั้น'+REALM[o.tr].n:GRD[o&&o.g]?GRD[o.g].n:''}
const SLOT={wpn:{n:'อาวุธ',g:'劍',b:['กระบี่','ทวน','พัด','ระฆัง','กระจก','แส้']},arm:{n:'ชุดป้องกัน',g:'甲',b:['เสื้อคลุม','เกราะ','โล่','หมวก','รองเท้า']},acc:{n:'เครื่องประดับ',g:'玉',b:['หยก','แหวน','สร้อย','ปิ่น','ลูกประคำ','ถุงหอม']}};
const SUF=['โบราณ','มังกร','พันปี','สวรรค์','ดารา','ราตรี','อมตะ','จันทรา'];
const MANA=['คัมภีร์','เคล็ดวิชา','ตำรา','สูตรลับ','มหาคัมภีร์'],MANB=['หัวใจมังกร','ลมปราณเก้าสวรรค์','กายาทองคำ','ปฐพีไร้ขอบเขต','อัสนีม่วง','ดาราเหนือ','บัวหิมะ','หยินหยางคู่','เพลิงนิรันดร์','สมุทรคราม','เมฆาพันชั้น'];
// active techniques
const TT={
 fly:{n:'กระบี่บิน',g:'剑',ty:'proj',m:2.2,cd:1.1,sp:8,d:'ยิงกระบี่ปราณพุ่งใส่ศัตรูไกล'},
 palm:{n:'ฝ่ามือสะท้านภพ',g:'掌',ty:'nova',m:3.2,cd:4.5,sp:18,d:'คลื่นฝ่ามือกระแทกรอบตัว รัศมี 2.6 ช่อง'},
 dash:{n:'ก้าวเงาพริบตา',g:'影',ty:'dash',m:1.6,cd:3.5,sp:12,d:'พุ่งไปข้างหน้า 5 ช่อง ฟันศัตรูที่ผ่าน และหลบการโจมตี'},
 field:{n:'ค่ายกลธาตุ',g:'阵',ty:'area',m:1.3,cd:9,sp:30,d:'วางค่ายกลใต้ศัตรู สร้างความเสียหายต่อเนื่อง 3 วินาที'},
 storm:{n:'พายุกระบี่หมุน',g:'旋',ty:'orbit',m:1,cd:14,sp:34,d:'กระบี่ปราณหมุนรอบกาย 5 วินาที ฟันทุกสิ่งที่เข้าใกล้'},
 bolt:{n:'อัสนีสวรรค์',g:'雷',ty:'chain',m:4,cd:7,sp:26,d:'สายฟ้ากระโดดไปยังศัตรู 4 ตัว'},
 heal:{n:'ฟื้นชีวา',g:'愈',ty:'heal',v:.32,cd:16,sp:25,d:'ฟื้นโลหิต 32% ทันที'},
 lotus:{n:'บัวเพลิงพันกลีบ',g:'蓮',ty:'lotus',m:4.5,cd:8,sp:30,d:'ดอกบัวปราณเบ่งบานใต้ศัตรูแล้วระเบิด รัศมี 3 ช่อง'},
 dragon:{n:'มังกรปราณทะยาน',g:'龍',ty:'dragon',m:5,cd:10,sp:36,d:'ปลดปล่อยมังกรปราณพุ่งทะลุแนวศัตรูทั้งหมด'},
 rain:{n:'ฝนกระบี่หมื่นเล่ม',g:'雨',ty:'rain',m:.9,cd:13,sp:40,d:'กระบี่นับร้อยตกจากฟ้าในพื้นที่ 2.5 วินาที'},
 sky:{n:'ฝ่ามือฟ้าถล่ม',g:'天',ty:'sky',m:6.5,cd:15,sp:45,d:'ฝ่ามือยักษ์จากฟ้ากดลงพื้น รัศมี 3.4 ช่อง'},
 vortex:{n:'วังวนดารา',g:'渦',ty:'vortex',m:.6,cd:12,sp:32,d:'ดูดศัตรูเข้าสู่ศูนย์กลางแล้วบดขยี้ 3 วินาที'},
 spike:{n:'หนามศิลาทะลวงฟ้า',g:'岩',ty:'spike',m:3.4,cd:6,sp:24,d:'หนามศิลาพุ่งจากพื้นเป็นแนวยาว 7 ช่อง ทิ่มศัตรูทุกตัวที่ขวาง'},
 frost:{n:'ผนึกน้ำแข็งพันลี้',g:'冰',ty:'frost',m:2.6,cd:11,sp:34,d:'ปลดปล่อยไอเย็นรอบกาย รัศมี 3.5 ช่อง แช่แข็งศัตรู 2.5 วินาที'},
 wind:{n:'ใบมีดวายุเจ็ดสาย',g:'風',ty:'wind',m:1.9,cd:5,sp:22,d:'ปล่อยใบมีดลมเจ็ดเล่มเป็นรูปพัด ทะลุศัตรูได้ 3 ตัว'},
 meteor:{n:'อุกกาบาตเพลิงสวรรค์',g:'隕',ty:'meteor',m:8,cd:20,sp:55,d:'เรียกอุกกาบาตจากฟ้า ตกลงหลัง 1.2 วินาที ระเบิดรัศมี 4 ช่อง'},
 clone:{n:'เงาแยกร่างสามพัน',g:'分',ty:'clone',m:.8,cd:18,sp:40,d:'แยกร่างเงา 3 ร่าง ไล่ฟันศัตรูรอบตัว 6 วินาที'},
 bell:{n:'ระฆังทองครอบกาย',g:'鐘',ty:'bell',v:.25,cd:24,sp:30,d:'ระฆังทองครอบร่าง ดูดซับความเสียหายเท่ากับโลหิต 25% นาน 10 วินาที แล้วระเบิดออก'},
 blackhole:{n:'หลุมดำกลืนฟ้า',g:'噬',ty:'blackhole',x3:1,g0:5,m:7,cd:16,sp:50,d:'สร้างหลุมดำดูดศัตรูรัศมี 5 ช่องเข้าหาศูนย์กลาง 2.5 วินาที แล้วยุบตัวระเบิด'},
 starfall:{n:'ดาราถล่มนภา',g:'星',ty:'starfall',x3:1,g0:6,m:3.6,cd:18,sp:60,d:'ดวงดาวนับสิบร่วงจากฟ้าถล่มพื้นที่รัศมี 5 ช่อง'},
 heavensword:{n:'กระบี่เทพผ่าสวรรค์',g:'斬',ty:'heavensword',x3:1,g0:6,m:11,cd:15,sp:55,d:'กระบี่ยักษ์จากสวรรค์ฟันลงเป็นแนวยาว 11 ช่อง คลื่นกระบี่ทะลุทุกสิ่ง'},
 phoenix:{n:'หงส์เพลิงนิรันดร์',g:'凰',ty:'phoenix',x3:1,g0:7,m:2.2,cd:20,sp:65,d:'หงส์เพลิงบินวนรอบกาย 3 รอบ เผาศัตรูรัศมี 4 ช่อง แล้วพุ่งทะลวงเป้าหมาย'},
 timestop:{n:'ผนึกกาลเวลา',g:'時',ty:'timestop',x3:1,g0:7,m:8,cd:28,sp:70,d:'หยุดเวลาศัตรูรัศมี 8 ช่อง 3 วินาที แล้วทุกการโจมตีที่สะสมจะระเบิดพร้อมกัน'},
 chaos:{n:'โกลาหลทลายจักรวาล',g:'混',ty:'chaos',x3:1,g0:8,m:5.5,cd:30,sp:90,d:'เปิดอาณาเขตโกลาหลรัศมี 7 ช่อง ระเบิดห้าระลอก แต่ละระลอกรุนแรงขึ้น'},
 dharma:{n:'ธรรมกายพันกร',g:'佛',ty:'dharma',x3:1,g0:8,m:4.2,cd:26,sp:80,d:'อัญเชิญธรรมกายยักษ์ ฟาดฝ่ามือทองลงศัตรูรอบตัว 10 ครั้งใน 4 วินาที'},
 guard:{n:'กายาวัชระ',g:'刚',ty:'buff',v:.6,cd:22,sp:20,d:'ลดความเสียหายที่ได้รับ 60% นาน 8 วินาที'},
};
const TTK=Object.keys(TT);
function techName(t){return TT[t.t].bm?TT[t.t].n:TT[t.t].n+ELW[t.el]}
function mkTech(g,type,el){type=type||pick(TTK.filter(k=>!TT[k].g0||g>=TT[k].g0||R()<.04));el=el||(R()<.12?pick(EL_V):pick(EL));return{id:uid(),t:type,el,g,lv:1}}
function mkMan(g,el){el=el||pick(EL);return{id:uid(),g,el,n:pick(MANA)+pick(MANB),cult:+(.18*g*(.85+R()*.3)).toFixed(2),pw:+(.06*g*(.85+R()*.3)).toFixed(2),hp:+(.08*g*(.85+R()*.3)).toFixed(2)}}
function mkItem(g,slot){slot=slot||pick(['wpn','wpn','arm','acc']);const el=R()<.12?pick(EL_V):pick(EL),j=.85+R()*.3;
 const it={id:uid(),s:slot,g,el,n:pick(SLOT[slot].b)+ELW[el]+pick(SUF),pw:0,gd:0,hp:0,sp:0,bk:0,cr:0,lv:0};
 if(slot==='wpn'){it.pw=+(.16*g*j).toFixed(2);it.cr=+(.012*g*j).toFixed(3)}else if(slot==='arm'){it.gd=+(.16*g*j).toFixed(2);it.hp=+(.14*g*j).toFixed(2)}else{it.sp=+(.12*g*j).toFixed(2);it.bk=+(.012*g*j).toFixed(3);it.pw=+(.04*g*j).toFixed(2)}
 return it}
const itMul=it=>(1+.12*(it.lv||0))*(it.pot!==undefined&&POT[it.pot]?POT[it.pot].m:1);
function itStat(it){const m=itMul(it)*(matchEl(it.el)?1.5:1),o=[];if(it.pot!==undefined&&POT[it.pot])o.push(`【${POT[it.pot].n}】`);if(it.pw)o.push(`โจมตี +${Math.round(it.pw*m*100)}%`);if(it.gd)o.push(`ป้องกัน +${Math.round(it.gd*m*100)}%`);if(it.hp)o.push(`โลหิต +${Math.round(it.hp*m*100)}%`);
 if(it.sp)o.push(`บำเพ็ญ +${Math.round(it.sp*m*100)}%`);if(it.bk)o.push(`ทะลวง +${(it.bk*m*100).toFixed(1)}%`);if(it.cr)o.push(`ติดคริ +${(it.cr*m*100).toFixed(1)}%`);return o.join(' · ')}
const itPrice=it=>Math.round(40*Math.pow(3,it.g)*(1+.5*(it.lv||0)));
// beasts & foes. sp = sprite key, hp/at/df = multipliers, rng = ranged
const FOE={
 m:[{n:'หมาป่าวิญญาณ',sp:'wolf',pal:['#8c96a8','#5a6478'],hp:.9,at:1,df:.9},{n:'เสือเขี้ยวเหล็ก',sp:'wolf',pal:['#e0a040','#6a3a18'],hp:1.2,at:1.15,df:1},
  {n:'งูเหลือมหยก',sp:'snake',pal:['#5fc070','#2f6a3a'],hp:1,at:1,df:1.1},{n:'วานรเพลิง',sp:'ape',pal:['#d0603a','#7a2a18'],hp:1.1,at:1.1,df:.9},
  {n:'อินทรีอัสนี',sp:'bird',pal:['#c9b8ff','#5a4aa0'],hp:.8,at:1.2,df:.8,rng:1},{n:'หมีศิลา',sp:'ape',pal:['#9a8a72','#4a3e30'],hp:1.5,at:.9,df:1.3},
  {n:'โจรป่า',sp:'man',pal:['#5a4a3a','#2a201a'],hp:1,at:1,df:1,hum:1},{n:'ผู้ฝึกตนมาร',sp:'man',pal:['#6a1f2a','#2a0a10'],hp:.9,at:1.2,df:.9,rng:1,hum:1},
  {n:'กวางวิญญาณ',sp:'wolf',pal:['#c8a070','#6a4a2a'],hp:1,at:.9,df:.9},{n:'ค้างคาวโลหิต',sp:'bird',pal:['#6a2a3a','#2a0a14'],hp:.8,at:1.15,df:.8,rng:1},{n:'จระเข้หินผา',sp:'snake',pal:['#6a7a5a','#3a4a2a'],hp:1.4,at:1,df:1.3},{n:'นักพรตนอกรีต',sp:'man',pal:['#3a3a5a','#1a1a2a'],hp:.9,at:1.15,df:.9,rng:1,hum:1}],
 i:[{n:'กิเลนเมฆา',sp:'wolf',pal:['#f4e0a0','#a07a30'],hp:1.2,at:1.1,df:1.1},{n:'หงส์เพลิง',sp:'bird',pal:['#ff7a4a','#a02a18'],hp:.9,at:1.3,df:.8,rng:1},
  {n:'มังกรวารี',sp:'snake',pal:['#5ab0f0','#1a4a8a'],hp:1.3,at:1.1,df:1.2},{n:'ยักษ์เมฆ',sp:'ape',pal:['#d8d0f0','#6a5a9a'],hp:1.6,at:1,df:1.3},{n:'เซียนมารพเนจร',sp:'man',pal:['#3a1a5a','#1a0a2a'],hp:1,at:1.25,df:1,rng:1,hum:1},
  {n:'พยัคฆ์ขาวสวรรค์',sp:'wolf',pal:['#f0f0f8','#8a8aa0'],hp:1.2,at:1.2,df:1},{n:'วานรทองคำ',sp:'ape',pal:['#e8c050','#8a6010'],hp:1.4,at:1.1,df:1.2},{n:'ผีเสื้อมายา',sp:'bird',pal:['#ff9ad0','#a03a7a'],hp:.8,at:1.3,df:.8,rng:1}],
 g:[{n:'อสูรบรรพกาล',sp:'ape',pal:['#ffd060','#8a5a10'],hp:1.6,at:1.1,df:1.3},{n:'มังกรทองเทพ',sp:'snake',pal:['#ffd84a','#a07010'],hp:1.4,at:1.2,df:1.2},
  {n:'วิหคดารา',sp:'bird',pal:['#b0e0ff','#3a5aa0'],hp:1,at:1.3,df:.9,rng:1},{n:'เทพมารนอกรีต',sp:'man',pal:['#7a1040','#2a0010'],hp:1.1,at:1.3,df:1,rng:1,hum:1},
  {n:'กิเลนเพลิงเทพ',sp:'wolf',pal:['#ff7a3a','#8a2a10'],hp:1.3,at:1.25,df:1.1},{n:'อสรพิษโกลาหล',sp:'snake',pal:['#7a3aa0','#2a0a40'],hp:1.5,at:1.2,df:1.2},{n:'ยักษ์ทองคำเทพ',sp:'ape',pal:['#fff0a0','#a08020'],hp:1.8,at:1.1,df:1.4}]};
const SEAFOE={m:[{n:'งูทะเลยักษ์',sp:'snake',pal:['#3a8ac0','#16355e'],hp:1.3,at:1.1,df:1.1},{n:'ปูเกราะเหล็ก',sp:'crab',pal:['#c8603a','#6a2614'],hp:1.5,at:1,df:1.4},{n:'หมึกยักษ์ทมิฬ',sp:'squid',pal:['#8a4a9a','#3a1648'],hp:1.2,at:1.2,df:1,rng:1},{n:'นกนางนวลอัสนี',sp:'bird',pal:['#e4f0ff','#4a6a8a'],hp:.8,at:1.2,df:.8,rng:1},{n:'ฉลามวิญญาณ',sp:'snake',pal:['#8a9aaa','#2a3a4a'],hp:1.2,at:1.3,df:1}],
 i:[{n:'มังกรสมุทรคราม',sp:'snake',pal:['#2a6af0','#0a2a7a'],hp:1.4,at:1.2,df:1.2},{n:'ปูมุกเซียน',sp:'crab',pal:['#f0d0e0','#8a5a7a'],hp:1.6,at:1.1,df:1.5},{n:'หมึกมายาเมฆา',sp:'squid',pal:['#7ad0f0','#1a5a7a'],hp:1.2,at:1.3,df:1,rng:1}],
 g:[{n:'วาฬเทพโบราณ',sp:'snake',pal:['#3a4a7a','#0a1030'],hp:1.8,at:1.2,df:1.4},{n:'ปูทองเทพ',sp:'crab',pal:['#ffd84a','#8a6010'],hp:1.7,at:1.2,df:1.6},{n:'หมึกโกลาหล',sp:'squid',pal:['#a03ad0','#30084a'],hp:1.4,at:1.35,df:1.1,rng:1}]};
const SUR=['หลี่','หวัง','จาง','หลิว','เฉิน','หยาง','จ้าว','หลิน','ซู','เย่','ฉิน','ม่อ','ไป๋','ถัง','เซียว','กู่','หาน','ลู่','เฟิ่ง','ซ่ง','หลัว','เจียง'];
const GIV=['เฟิง','หยุน','เทียน','หลง','เสวี่ย','อวี้','หมิง','ฮั่ว','จิ้น','ซิน','เหยียน','ชิง','ลั่ว','เหลียน','อี้','เหว่ย','ซาน','หลิง','เม่ย','ห่าว'];
const SYL=['ชิง','หลิน','ไป๋','หยุน','เฟิง','จิน','อู๋','ลั่ว','เทียน','หลง','เสวี่ย','อวี้','หมิง','ฮั่ว','ซาน','เหอ','อัน','หยาง','ซุ่ย','ไห่','เหยียน','หลาน','จื่อ','เหมย','ฉาง','ซวง','ม่อ'];
const SECT_P=['สำนักกระบี่','นิกาย','หุบเขา','วัง','ตระกูล','สำนัก','ศาลา'],IMM_P=['วังเซียน','ตำหนักสวรรค์','นิกายเซียน','ภูผาเซียน'],GOD_P=['วิหารเทพ','ตำหนักสวรรค์','หอเทพ','วังเทพ'];
const DUNN={cave:['ถ้ำมังกรหลับ','ถ้ำผีเสื้อหยก','ถ้ำซากเซียน','ถ้ำเพลิงใต้พิภพ','ถ้ำอสรพิษทอง','ถ้ำศิลาจารึก'],rift:['มิติลับสุสานเซียน','มิติลับทะเลดาว','มิติลับหอคัมภีร์ลอยฟ้า','มิติลับสวนท้อพันปี','มิติลับภูผาวิญญาณ','มิติลับวังใต้สมุทร']};
const nm2=()=>{const a=spick(SYL);let b=spick(SYL);while(b===a)b=spick(SYL);return a+b};
const pname=()=>spick(SUR)+' '+spick(GIV);
// worlds
const WD={m:{n:'ภพมนุษย์',g:'凡',L0:1,L1:54,nC:26,nS:14},i:{n:'แดนเซียน',g:'仙',L0:55,L1:99,nC:22,nS:12},g:{n:'แดนเทพ',g:'神',L0:100,L1:135,nC:18,nS:10}};const NDUN=46;
const wcap=w=>WD[w]&&WD[w].L1>135?MAXR*STG:135;const WS=['m','i','g'],WW=3200,WH=2400,TS=8,DAY=80;
// overworld terrain: 0 deep 1 shallow 2 sand 3 grass 4 forest 5 hill 6 mountain 7 snow 8 vein 9 road
const OTW=[0,0,1,1,1,1,0,0,1,1],OSPD=[2.2,2.2,.9,1,.8,.8,1,1,1,1.2];
const OPAL={m:[[38,92,160],[66,150,214],[230,208,146],[112,184,86],[70,146,76],[164,148,100],[128,124,140],[232,238,248],[110,206,170],[184,156,108]],
 i:[[48,34,92],[120,100,190],[236,226,250],[150,222,186],[236,170,206],[204,178,136],[180,170,220],[250,250,255],[140,236,250],[230,214,170]],
 g:[[26,18,52],[90,70,140],[252,238,200],[236,210,140],[250,196,226],[240,226,180],[230,230,248],[255,255,255],[255,236,150],[246,226,160]]};
// settlement buildings (city + sect). lot = what the door opens
const BLD={
 mansion:{n:'จวนเจ้าเมือง',g:'府',roof:'#c0392b',w:9,h:5,d:'ที่ว่าการเมือง ท้าประลองเจ้าเมือง หรือบริหารเมืองของท่าน'},
 market:{n:'ตลาด',g:'市',roof:'#d08a2a',w:7,h:4,d:'ซื้อยาและคัมภีร์วาร์ป ขายแก่นอสูรและสมุนไพร'},
 alch:{n:'หอโอสถ',g:'丹',roof:'#3a9a6a',w:6,h:4,d:'ปรุงยาฟื้นโลหิต ยารวมปราณ และยาทะลวงขอบเขต'},
 sutra:{n:'หอคัมภีร์',g:'經',roof:'#3a6ab0',w:6,h:4,d:'ซื้อเคล็ดวิชาและคัมภีร์บำเพ็ญ'},
 smith:{n:'หอศาสตรา',g:'器',roof:'#6a6a7a',w:6,h:4,d:'ซื้อขายของวิเศษ และหลอมเสริมให้แกร่งขึ้น'},
 inn:{n:'โรงเตี๊ยม',g:'客',roof:'#a0522d',w:6,h:4,d:'พักฟื้นรักษาอาการบาดเจ็บ ฟังข่าวลือ'},
 hall:{n:'ตำหนักใหญ่',g:'宗',roof:'#8a3ab0',w:9,h:5,d:'ศูนย์กลางสำนัก พบเจ้าสำนัก ขอเข้าร่วม หรือท้าชิงตำแหน่ง'},
 mine:{n:'เหมืองหินวิญญาณ',g:'石',roof:'#5a7a8a',w:6,h:4,d:'ผลิตหินวิญญาณทุกวัน'},
 herb:{n:'ไร่สมุนไพร',g:'草',roof:'#4a9a3a',w:6,h:4,d:'ผลิตสมุนไพรทุกวัน'},
 qiarr:{n:'ค่ายกลรวมปราณ',g:'阵',roof:'#2a8a8a',w:6,h:4,d:'บำเพ็ญในสำนักเร็วขึ้น +40% ต่อระดับ'},
 dorm:{n:'เรือนศิษย์',g:'舍',roof:'#9a6a3a',w:6,h:4,d:'รับศิษย์ได้มากขึ้น ศิษย์ช่วยเพิ่มผลผลิต'},
 wall:{n:'หอพิทักษ์',g:'壁',roof:'#4a4a5a',w:5,h:4,d:'เพิ่มพลังป้องกันเมือง/สำนักเมื่อถูกบุก'},
};
const CITY_B=['mansion','market','alch','sutra','smith','inn','wall'];
const SECT_B=['hall','qiarr','alch','sutra','mine','herb','dorm','wall'];
const BMAX=10;
const bUpCost=(k,lv,r)=>({s:Math.round((k==='hall'||k==='mansion'?260:150)*V(r)*Math.pow(1.7,lv)),h:Math.round(40*V(r)*Math.pow(1.6,lv))});

// ═════════════ state
let S=null;let UID=1;const uid=()=>UID++;
let SC=null; // current scene
const keys=new Set();
let paused=false,ovlOpen=false,tab='me',logs=[];
function newState(name,root,sex){
 const st={v:1,seed:(Math.random()*1e9)|0,name,t:0,day:1,lastDay:0,
  p:{r:0,s:1,qi:0,hp:30,sp:100,root,inj:0,x:0,y:0,face:[0,1],eq:{wpn:0,arm:0,acc:0},techs:[],on:[0,0,0,0],man:0,mans:[],
   w:'m',where:null,last:null,buff:{},fruit:0,kills:0,deaths:0,member:0,contrib:0,sex:'m',arts:[],as:{body:0,cult:0,cmb:0},karma:0},
  res:{s:30,h:0,c:0},pill:{heal:3,qi:0,brk:{}},inv:[],q:[],W:{},unlocked:{m:1},seen:{},visited:[],uid:1,logs:[],mapv:3,mat:{o:[0,0,0,0,0,0,0,0,0],h:[0,0,0,0,0,0,0,0,0]},prof:{alch:{lv:1,xp:0},forge:{lv:1,xp:0}}};
 st.p.sex=sex||'m';return st}

// ═════════════ world generation — an ocean of continents and islands (3200×2400 tiles, 50× the v2 map)
// terrain is a pure function of the seed (baseAt); tiles are materialized lazily in 32×32 chunks with settlement clearings and roads applied
function wSeed(w){const i=WS.indexOf(w);return(S.seed*31+(i>=0?i:[...String(w)].reduce((a,c)=>(a*31+c.charCodeAt(0))%100003,7))*7919+11)|0}
const GEO={};
const CNAME=['บูรพา','ประจิม','อุดร','ทักษิณ','มัชฌิม','หิมวันต์','อัคคี','วารี','อสนี','ศิลา','พฤกษ์','มรกต'];
function geo(w){const key=w+':'+S.seed;if(GEO[key])return GEO[key];const old=seed;seed=wSeed(w);const n1=mkNoise(),n2=mkNoise(),n3=mkNoise(),n4=mkNoise(),n5=mkNoise();
 const W0=WD[w],cont=[],isl=[],gx=3,gy=2,cwid=WW/gx,chei=WH/gy;
 for(let j=0;j<gy;j++)for(let i=0;i<gx;i++)cont.push({x:(i+.5)*cwid+(rand()-.5)*cwid*.26,y:(j+.5)*chei+(rand()-.5)*chei*.2,rx:cwid*(.22+rand()*.06),ry:chei*(.2+rand()*.06),rot:(rand()-.5)*1.6,cont:1});
 if(W0&&W0.one){cont.length=0;cont.push({x:WW/2,y:WH/2,rx:WW*.3,ry:WH*.31,rot:(rand()-.5)*.5,cont:1})}
 const home=cont.length>1?cont[rand()<.5?0:3]:cont[0];cont.sort((a,b)=>hyp(a.x-home.x,a.y-home.y)-hyp(b.x-home.x,b.y-home.y));
 const hb=W0.one?W0.L1-W0.L0:w==='m'?16:Math.round((W0.L1-W0.L0)*.2),rest=W0.L1-(W0.L0+hb+1),nm=CNAME.slice();
 cont.forEach((c,i)=>{if(i===0){c.a=W0.L0;c.b=W0.L0+hb}else{c.a=Math.round(W0.L0+hb+1+rest*(i-1)/5);c.b=Math.min(W0.L1,Math.round(W0.L0+hb+1+rest*i/5+2))}c.i=i;c.name='ทวีป'+nm.splice(Math.floor(rand()*nm.length),1)[0]});
 const ell=(m,x,y)=>{const dx=x-m.x,dy=y-m.y,u=(dx*m.c+dy*m.s)/m.rx,v=(-dx*m.s+dy*m.c)/m.ry;return Math.sqrt(u*u+v*v)};
 for(const m of cont){m.c=Math.cos(m.rot);m.s=Math.sin(m.rot)}
 // lobes give each continent its own silhouette (peninsulas, bays, twin halves)
 const lobes=[];for(const m of cont){const n=2+Math.floor(rand()*3);for(let i=0;i<n;i++){const a=rand()*6.28,q=.55+rand()*.4,x=m.x+Math.cos(a)*m.rx*q,y=m.y+Math.sin(a)*m.ry*q,r=Math.min(m.rx,m.ry)*(.35+rand()*.3);
  if(x<r+60||y<r+60||x>WW-r-60||y>WH-r-60)continue;lobes.push({x,y,rx:r*(.8+rand()*.6),ry:r*(.8+rand()*.6),rot:rand()*3,cont:1,par:m})}}
 for(const m of lobes){m.c=Math.cos(m.rot);m.s=Math.sin(m.rot)}const near=(x,y,pad)=>cont.concat(lobes).some(m=>ell(m,x,y)<pad);
 const arch=[];for(let k=0;k<400&&arch.length<9;k++){const x=120+rand()*(WW-240),y=120+rand()*(WH-240);if(!near(x,y,1.6)&&arch.every(a=>hyp(a.x-x,a.y-y)>300))arch.push({x,y})}
 for(let k=0;k<4000&&isl.length<44;k++){const A=arch[k%arch.length],x=k%3&&A?A.x+(rand()-.5)*220:60+rand()*(WW-120),y=k%3&&A?A.y+(rand()-.5)*220:60+rand()*(WH-120),r=10+rand()*rand()*40;if(x<70||y<70||x>WW-70||y>WH-70||near(x,y,1.45)||isl.some(m=>hyp(m.x-x,m.y-y)<m.rx+r+40))continue;isl.push({x,y,rx:r*(.8+rand()*.4),ry:r*(.8+rand()*.4),rot:rand()*3,c:1,s:0})}
 for(const m of isl){m.c=Math.cos(m.rot);m.s=Math.sin(m.rot)}
 seed=old;return GEO[key]={n1,n2,n3,n4,n5,cont,isl,lm:cont.concat(lobes,isl),ell}}
// nearest landmass (in warped space) and its normalized distance
function geoAt(w,x,y){const G=geo(w),wx=x+(fbm(G.n5,x/160,y/160,3)-.5)*260+(G.n4(x/45+70,y/45)-.5)*50,wy=y+(fbm(G.n5,x/160+40,y/160+17,3)-.5)*260+(G.n4(x/45,y/45+70)-.5)*50;let e=99,m=null;for(const L of G.lm){const q=G.ell(L,wx,wy);if(q<e){e=q;m=L}}return{G,e,m:m.par||m}}
function baseAt(w,x,y){const{G,e}=geoAt(w,x,y);if(e>1.4)return 0;const d=Math.pow(e*.95,3)*.43+e*.11;
 const h=fbm(G.n1,x/52,y/52,5)-d+.25;if(h<.19)return 0;if(h<.24)return 1;if(h<.27)return 2;const k=fbm(G.n3,x/34+9,y/34,4);let v;
 if(k>.68)v=k>.75?7:6;else if(k>.62)v=5;else v=fbm(G.n2,x/22,y/22,4)>.56?4:3;if(v===3&&fbm(G.n4,x/11,y/11,2)>.72)v=8;return v}
const CW=Math.ceil(WW/32),CH=Math.ceil(WH/32),OVS=4,OVW=WW/OVS,OVH=WH/OVS;
function genTerrain(w){const t=new Uint8Array(WW*WH);t.__w=w;t.__m=new Uint8Array(CW*CH);t.__wk=new Uint8Array(WW*WH);t.__cl=new Map();t.__rd=new Map();return t}
function tAt(t,x,y){x|=0;y|=0;return t.__m&&!t.__m[(y>>5)*CW+(x>>5)]?baseAt(t.__w,x,y):t[y*WW+x]}
function wWalkT(t,x,y){if(x<1||y<1||x>=WW-1||y>=WH-1)return false;return!!OTW[tAt(t,x,y)]}
function seaT(t,x,y){if(x<1||y<1||x>=WW-1||y>=WH-1)return false;return tAt(t,x,y)<=1}
function matChunk(t,cx,cy){const w=t.__w,ci=cy*CW+cx;if(t.__m[ci])return;t.__m[ci]=1;const x0=cx*32,y0=cy*32,x1=Math.min(WW,x0+32),y1=Math.min(WH,y0+32);
 for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++)t[y*WW+x]=baseAt(w,x,y);
 for(const[cxx,cyy,r]of t.__cl.get(ci)||[])for(let y=-r;y<=r;y++)for(let x=-r;x<=r;x++){const X=cxx+x|0,Y=cyy+y|0;if(X<x0||Y<y0||X>=x1||Y>=y1||X<1||Y<1||X>=WW-1||Y>=WH-1)continue;if(x*x+y*y<=r*r+1){const v=t[Y*WW+X];if(v!==3&&v!==9&&v!==8)t[Y*WW+X]=3}}
 for(const i of t.__rd.get(ci)||[]){const v=t[i];t[i]=v<=1?2:v===6||v===7?5:9}
 for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){const i=y*WW+x,v=t[i];t.__wk[i]=OTW[v]?1:v<=1?2:3}}
function bucket(map,ci,v){let a=map.get(ci);if(!a)map.set(ci,a=[]);a.push(v)}
function clearAt(t,cx,cy,r){const a=Math.max(0,(cx-r-1)>>5),b=Math.min(CW-1,(cx+r+1)>>5),c=Math.max(0,(cy-r-1)>>5),d=Math.min(CH-1,(cy+r+1)>>5);for(let y=c;y<=d;y++)for(let x=a;x<=b;x++){const ci=y*CW+x;bucket(t.__cl,ci,[cx,cy,r]);t.__m[ci]=0}}
// roads: A* on the 1/4-scale overview grid, then rasterized at full resolution
function ovGrid(t){if(t.__cv)return t.__cv;const w=t.__w,g=new Uint8Array(OVW*OVH);for(let y=0;y<OVH;y++)for(let x=0;x<OVW;x++)g[y*OVW+x]=baseAt(w,x*OVS+2,y*OVS+2);return t.__cv=g}
function genPath(t,sx,sy,tx,ty){const g0=ovGrid(t),W=OVW,H=OVH,cost=[30,12,1.6,1,2,3,20,30,1,.5];sx=(sx/OVS)|0;sy=(sy/OVS)|0;tx=(tx/OVS)|0;ty=(ty/OVS)|0;
 const g=new Map(),came=new Map(),done=new Set(),h=new Heap(),s=sy*W+sx,goal=ty*W+tx;g.set(s,0);h.push(s,0);let n=0,ok=false;
 while(h.size&&n++<30000){const c=h.pop();if(done.has(c))continue;done.add(c);if(c===goal){ok=true;break}const cx=c%W,cy=(c/W)|0;
  for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const x=cx+dx,y=cy+dy;if(x<1||y<1||x>W-2||y>H-2)continue;const i=y*W+x,ng=g.get(c)+cost[g0[i]]+hash2(x,y)*.3;if(ng<(g.has(i)?g.get(i):1e9)){g.set(i,ng);came.set(i,c);h.push(i,ng+(Math.abs(x-tx)+Math.abs(y-ty))*.9)}}}
 if(!ok)return null;const pts=[];let c=goal;while(c!==undefined){pts.push(c);if(c===s)break;c=came.get(c)}return pts.reverse()}
function rasterRoad(t,pts,a,b){const P=pts.map((c,i)=>{const x=c%OVW,y=(c/OVW)|0;return i===0?[a.x|0,a.y|0]:i===pts.length-1?[b.x|0,b.y|0]:[x*OVS+1+Math.floor(hash2(x,y*3)*2),y*OVS+1+Math.floor(hash2(x*5,y)*2)]});
 for(let k=1;k<P.length;k++){let[x,y]=P[k-1];const[X,Y]=P[k];while(x!==X||y!==Y){if(x!==X&&(y===Y||hash2(x,y)<.5))x+=Math.sign(X-x);else y+=Math.sign(Y-y);const ci=(y>>5)*CW+(x>>5);bucket(t.__rd,ci,y*WW+x)}}
 for(const c of pts)if(t.__cv)t.__ov&&(t.__ov[c]=9)}
function finishTerrain(w,t){const D=S.W[w];ovGrid(t);t.__ov=t.__cv.slice();const st=D.cities.concat(D.sects);
 for(const c of st)clearAt(t,c.x,c.y,c.kind==='city'?4:3);clearAt(t,D.plat.x,D.plat.y,2);
 const road=(a,b)=>{const p=genPath(t,a.x,a.y,b.x,b.y);if(p)rasterRoad(t,p,a,b)};
 const cs=D.cities;for(let i=0;i<cs.length;i++){const near=cs.filter(o=>o!==cs[i]&&o.ci===cs[i].ci).map(o=>[hyp(cs[i].x-o.x,cs[i].y-o.y),o]).sort((p,q)=>p[0]-q[0]).slice(0,2);
  for(const[d,o]of near)if(d<260&&(o.id>cs[i].id||!near.some(q=>q[1]===o)))road(cs[i],o)}
 for(const s of D.sects){let best=null,bd=1e9;for(const c of cs){const d=hyp(s.x-c.x,s.y-c.y);if(d<bd){bd=d;best=c}}if(best&&bd<90)road(s,best)}
 t.__m.fill(0);return t}
function contAt(w,x,y){const{e,m}=geoAt(w,x,y);return e<1.15&&m.cont?m:null}
function regionAt(w,x,y){const{G,e,m}=geoAt(w,x,y);if(e<1.15)return m.cont?m.name:'เกาะกลางสมุทร';return'มหาสมุทร'}
function seaL(w,x,y){const G=geo(w),W0=WD[w];let best=null,bd=1e9;for(const c of G.cont){const d=G.ell(c,x,y);if(d<bd){bd=d;best=c}}return clamp(Math.max(best.a+5,G.cont[0].b+4)+Math.round(Math.min(6,(bd-1)*4)),W0.L0,W0.L1)}
function zoneL(w,x,y){const D=S.W[w],W0=WD[w],{G,e,m}=geoAt(w,x,y);
 if(e<1.15&&m.cont){if(m===G.cont[0]){const d=hyp(x-D.spawn.x,y-D.spawn.y)/(Math.max(m.rx,m.ry)*1.15);return clamp(Math.round(m.a+(m.b-m.a)*Math.pow(clamp(d,0,1),1.1)),W0.L0,W0.L1)}
  return clamp(Math.round(m.a+(m.b-m.a)*Math.pow(clamp((1.1-e)/.95,0,1),.9)),W0.L0,W0.L1)}
 return clamp(seaL(w,x,y)+(e<1.15?2:0),W0.L0,W0.L1)}
const NCITY=[12,9,9,9,9,9],NSECT=[6,5,5,5,5,5];
function genWorld(w){const old=seed;seed=wSeed(w)^0x5bd1e995;const t=genTerrain(w),W0=WD[w],G=geo(w);
 const free=(x,y,r)=>{for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++)if(!wWalkT(t,x+dx,y+dy))return false;return true};
 const inC=(c,ok,emax)=>{for(let k=0;k<1500;k++){const a=rand()*6.28,q=Math.sqrt(rand())*(emax||1),x=Math.floor(c.x+(Math.cos(a)*q*c.rx)*c.c-(Math.sin(a)*q*c.ry)*c.s),y=Math.floor(c.y+(Math.cos(a)*q*c.rx)*c.s+(Math.sin(a)*q*c.ry)*c.c);
  if(x<8||y<8||x>WW-8||y>WH-8)continue;if(wWalkT(t,x,y)&&free(x,y,1)&&contAt(w,x,y)===c&&ok(x,y))return{x:x+.5,y:y+.5}}return null};
 const home=G.cont[0];let sp=inC(home,(x,y)=>free(x,y,2),.5)||inC(home,()=>true)||{x:home.x,y:home.y};
 const D={spawn:sp,maxd:Math.max(home.rx,home.ry),cities:[],sects:[],duns:[],plat:null};S.W[w]=D;
 const all=()=>D.cities.concat(D.sects);
 G.cont.forEach((c,ci)=>{
  for(let i=0;i<(W0.nci||NCITY)[ci];i++){const first=ci===0&&i===0,p=first?{x:sp.x+3,y:sp.y}:inC(c,(x,y)=>all().every(o=>hyp(o.x-x,o.y-y)>34));if(!p)continue;
   const L=first&&w==='m'?3:zoneL(w,p.x,p.y),lordL=clamp(L+ri(4,8)+(first&&w==='m'?2:0),1,w==='m'?WD.m.L1:wcap(w)),[lr,ls]=rsOf(lordL);
   const b={};for(const k of CITY_B)b[k]=clamp(1+Math.floor((L-WD[w].L0)/12)+ri(0,1),1,BMAX);
   D.cities.push({id:uid(),w,ci,kind:'city',name:'เมือง'+nm2(),x:p.x,y:p.y,L,lord:{name:pname(),r:lr,s:ls},own:0,rep:0,b,cs:(rand()*1e9)|0})}
  for(let i=0;i<(W0.nsi||NSECT)[ci];i++){const p=inC(c,(x,y)=>all().every(o=>hyp(o.x-x,o.y-y)>22)&&hyp(sp.x-x,sp.y-y)>18);if(!p)continue;
   const L=zoneL(w,p.x,p.y),mL=clamp(L+ri(6,10),1,wcap(w)),[mr,ms]=rsOf(mL);const b={};for(const k of SECT_B)b[k]=clamp(1+Math.floor((L-WD[w].L0)/10)+ri(0,1),1,BMAX);
   D.sects.push({id:uid(),w,ci,kind:'sect',name:(w==='g'||W0.base==='g'?spick(GOD_P):w==='i'||W0.base==='i'?spick(IMM_P):spick(SECT_P))+nm2(),x:p.x,y:p.y,L,lord:{name:pname(),r:mr,s:ms},own:0,rep:0,b,disc:ri(20,60),cs:(rand()*1e9)|0,el:spick(EL)})}});
 const last=W0.star||W0.iw?home:G.cont[G.cont.length-1];D.plat=inC(last,(x,y)=>all().every(o=>hyp(o.x-x,o.y-y)>10),.35)||inC(last,()=>true)||{x:last.x,y:last.y};
 seed=old;for(let i=0;i<NDUN;i++)spawnDun(w);genLairs(w);return D}
const SEADUN=['มิติลับวังมังกรสมุทร','มิติลับนครจมบาดาล','มิติลับวังวนทมิฬ','มิติลับสุสานเรือเซียน','มิติลับไข่มุกพันปี','มิติลับกระแสน้ำวนดารา'];
function spawnDun(w){const D=S.W[w],t=getTerrRaw(w),G=geo(w),sea=R()<.3;
 for(let k=0;k<900;k++){let x,y;if(sea){x=40+Math.floor(R()*(WW-80));y=40+Math.floor(R()*(WH-80));if(!seaT(t,x,y)||!seaT(t,x+1,y)||!seaT(t,x,y+1))continue}
  else{const c=G.cont[Math.floor(R()*G.cont.length)],a=R()*6.28,q=Math.sqrt(R());x=Math.floor(c.x+Math.cos(a)*q*c.rx);y=Math.floor(c.y+Math.sin(a)*q*c.ry);if(!wWalkT(t,x,y))continue}
  if(D.cities.concat(D.sects).some(c=>hyp(c.x-x,c.y-y)<8)||D.duns.some(d=>hyp(d.x-x,d.y-y)<14))continue;
  const kind=sea||R()<.35?'rift':'cave',L=clamp(zoneL(w,x,y)+ri(1,4)+(kind==='rift'?3:0)+(sea?2:0),1,wcap(w));
  D.duns.push({id:uid(),w,x:x+.5,y:y+.5,kind,L,sea:sea?1:0,name:sea?pick(SEADUN):pick(DUNN[kind]),exp:S.day+ri(5,10),cs:(Math.random()*1e9)|0});return}}
const TERR={};
function getTerrRaw(w){return TERR[w]||(TERR[w]=genTerrain(w))}
function getTerr(w){const t=TERR[w];if(!t||!t.__fin){if(!S.W[w])genWorld(w);TERR[w]=finishTerrain(w,TERR[w]||genTerrain(w));TERR[w].__fin=1}return TERR[w]}
