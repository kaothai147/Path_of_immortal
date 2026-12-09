// ── v105 (Kao): ทะเลดารา can only be reached through ประตูสวรรค์ — it appears in the middle of the sea at the centre of ภพมนุษย์
// after the player defeats a boss on the centre island (mid continent, tier 4) of แดนต้นกำเนิดเส้นทางสวรรค์.
function hgOn(){if(S&&!S.hgOpen&&S.mxSouls&&S.mxSouls[4]>0)S.hgOpen=1;return !!(S&&S.hgOpen)}
function hgSpot(sc){const W=(sc&&sc.W)||3200,H=(sc&&sc.H)||2400;return{x:Math.floor(W/2)+.5,y:Math.floor(H/2)+.5}}
function hgOpenIt(){if(S.hgOpen)return;S.hgOpen=1;setTimeout(()=>{try{shake(14);banner('เกิดเหตุการณ์ประหลาดที่ภพมนุษย์!','ณ ใจกลางภพ กลางทะเลกว้าง · ประตูสวรรค์ปรากฏขึ้น','#ffe08a',4.5,1,1);log('<b style="color:#ffe08a">ฟ้าดินสั่นสะเทือน ข่าวลือแพร่จากภพมนุษย์: กลางทะเล ณ ใจกลางภพ มีประตูสวรรค์สีทองโผล่ขึ้นจากผืนน้ำ</b>')}catch(e){}},2600);if(S.W&&S.W.m&&WSC&&WSC.m)try{refreshWorldObjsOf(WSC.m)}catch(e){}}
{const _sc=siteClear;siteClear=function(e){const s=SC&&SC.site;const r=_sc.apply(this,arguments);try{if(s&&s.kind==='mxp'&&s.tier>=4)hgOpenIt()}catch(er){console.error(er)}return r}}
function hgUse(){modal(headH('天','ประตูสวรรค์','ประตูกลางทะเล ณ ใจกลางภพมนุษย์','#e8b84a')+`<p>ประตูหยกขาวลอยอยู่เหนือผืนทะเล เมฆทองหมุนวนรอบเสา เบื้องหลังบานประตูไม่ใช่ท้องฟ้า แต่เป็นแสงดาวนับไม่ถ้วนที่แข็งตัวเป็นแผ่นดิน</p><p class="note">ทางสู่${SKN} · ผู้ที่ปราบเจ้าแห่งเกาะกลางแดนต้นกำเนิดเส้นทางสวรรค์ได้เท่านั้นจึงจะเห็นประตูนี้</p><button class="btn" data-a="hggo" style="width:100%;margin-top:6px">ก้าวผ่านประตูสวรรค์</button>`)}
{const _ax=actX;actX=function(k,v,x){if(k==='hggo'){closeModal();if(hgOn())skyEnter();return true}return _ax.apply(this,arguments)}}
function hgDraw(o,t){const z=TZ(),X=sx(o.x),Y=sy(o.y);ctx.save();try{ctx.globalCompositeOperation='source-over';
 // water glow + ripples
 ctx.globalCompositeOperation='lighter';glowDot(X,Y,z*9,'#ffd870',.28+.06*Math.sin(t*1.3));for(let i=0;i<4;i++){const q=(t*.25+i/4)%1;ctx.strokeStyle=`rgba(255,230,160,${(1-q)*.5})`;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(X,Y,z*(2+q*8),z*(1+q*4),0,0,6.283);ctx.stroke()}
 // beam to the sky
 const bg=ctx.createLinearGradient(0,Y-z*40,0,Y);bg.addColorStop(0,'rgba(255,240,200,0)');bg.addColorStop(1,'rgba(255,230,150,.35)');ctx.fillStyle=bg;ctx.fillRect(X-z*2.2,Y-z*40,z*4.4,z*40);
 ctx.globalCompositeOperation='source-over';
 const H=z*11,Wd=z*4.2,bob=Math.sin(t*.9)*z*.25,Yb=Y-z*.6+bob;
 // portal surface (starfield) inside the arch
 ctx.save();ctx.beginPath();ctx.moveTo(X-Wd+z*.6,Yb);ctx.lineTo(X-Wd+z*.6,Yb-H+z*3);ctx.quadraticCurveTo(X,Yb-H-z*1.2,X+Wd-z*.6,Yb-H+z*3);ctx.lineTo(X+Wd-z*.6,Yb);ctx.closePath();ctx.clip();
 const pg=ctx.createLinearGradient(0,Yb-H,0,Yb);pg.addColorStop(0,'#1a1440');pg.addColorStop(.6,'#4a3a90');pg.addColorStop(1,'#ffe8b0');ctx.fillStyle=pg;ctx.fillRect(X-Wd,Yb-H-z*2,Wd*2,H+z*2);
 for(let i=0;i<40;i++){const a=(i*137.5)%360,rx=((i*53)%100)/100,ry=((i*31+t*8)%100)/100;ctx.fillStyle=`rgba(255,255,240,${.4+.6*Math.abs(Math.sin(t*2+i))})`;ctx.fillRect(X-Wd+rx*Wd*2,Yb-H+ry*H,1.5,1.5)}
 ctx.globalCompositeOperation='lighter';for(let i=0;i<3;i++){ctx.strokeStyle=`rgba(255,220,140,${.35-i*.1})`;ctx.lineWidth=z*.25;ctx.beginPath();ctx.ellipse(X,Yb-H*.45,z*(1+i*1.1+Math.sin(t+i)*.2),z*(2+i*1.6),0,0,6.283);ctx.stroke()}ctx.restore();
 // pillars
 for(const s of[-1,1]){const px=X+s*Wd;const g=ctx.createLinearGradient(px-z*.7,0,px+z*.7,0);g.addColorStop(0,'#c8b88a');g.addColorStop(.5,'#fffbe8');g.addColorStop(1,'#b8a070');ctx.fillStyle=g;ctx.fillRect(px-z*.7,Yb-H+z*1.6,z*1.4,H-z*1.6);ctx.fillStyle='#e8c060';ctx.fillRect(px-z*.95,Yb-z*.5,z*1.9,z*.5);ctx.fillRect(px-z*.95,Yb-H+z*1.4,z*1.9,z*.45);
  // dragon coil hint
  ctx.strokeStyle='rgba(230,180,70,.9)';ctx.lineWidth=z*.22;ctx.beginPath();for(let k=0;k<=24;k++){const q=k/24,yy=Yb-z*.6-q*(H-z*2.6),xx=px+Math.sin(q*12+t*1.5)*z*.75;k?ctx.lineTo(xx,yy):ctx.moveTo(xx,yy)}ctx.stroke()}
 // roof
 ctx.fillStyle='#d8a838';ctx.beginPath();ctx.moveTo(X-Wd-z*2,Yb-H+z*1.4);ctx.quadraticCurveTo(X,Yb-H-z*.2,X+Wd+z*2,Yb-H+z*1.4);ctx.lineTo(X+Wd+z*1.2,Yb-H+z*.4);ctx.quadraticCurveTo(X,Yb-H-z*1.4,X-Wd-z*1.2,Yb-H+z*.4);ctx.closePath();ctx.fill();
 ctx.fillStyle='#fff2c0';ctx.fillRect(X-Wd-z*.4,Yb-H+z*1.4,Wd*2+z*.8,z*.35);
 ctx.fillStyle='#8a2a1a';ctx.fillRect(X-z*1.1,Yb-H+z*1.9,z*2.2,z*1.3);ctx.fillStyle='#ffe08a';ctx.font=`bold ${Math.round(z*1)}px serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('天門',X,Yb-H+z*2.55);
 // clouds
 ctx.globalCompositeOperation='lighter';for(let i=0;i<10;i++){const a=t*.2+i*.628,cx=X+Math.cos(a)*z*6.5,cy=Yb-z*.6+Math.sin(a)*z*1.4;glowDot(cx,cy,z*1.6,'#fff0c8',.22)}
 for(let i=0;i<8;i++){const q=(t*.35+i/8)%1;glowDot(X+(((i*37)%10)/10-.5)*Wd*2,Yb-q*H,z*.2,'#ffe8a0',(1-q)*.8)}
}finally{ctx.restore()}}
{const _r=refreshWorldObjsOf;refreshWorldObjsOf=function(sc){const r=_r.apply(this,arguments);try{if(sc&&sc.objs){sc.objs=sc.objs.filter(o=>o.k!=='hgate');if(sc.kind==='world'&&sc.w==='m'&&hgOn()){const p=hgSpot(sc);sc.objs.push({k:'hgate',x:p.x,y:p.y,r:3.5,mc:'#ffd870',lab:'ประตูสวรรค์',use:hgUse,draw:hgDraw})}}}catch(e){console.error(e)}return r}}
// test: mxd:hg opens the gate and walks to it
{const _ax=actX;actX=function(k,v,x){if(k==='mxd'&&v==='hg'&&!window.MX_MAIN){S.hgOpen=0;hgOpenIt();const go=()=>{const sc=SC;const p=hgSpot(sc);PL.x=p.x;PL.y=p.y+9;clampCam(1)};if(SC.w!=='m'||SC.kind!=='world'){goWorld('m',hgSpot(WSC.m||{W:3200,H:2400}));setTimeout(go,1500)}else{refreshWorldObjsOf(SC);go()}return true}return _ax.apply(this,arguments)}}
{const _mp=mxPanel;mxPanel=function(){_mp.apply(this,arguments);try{const el=document.getElementById('mxdemo');if(el&&!el.querySelector('[data-a="mxd:hg"]')){const b=document.createElement('button');b.dataset.a='mxd:hg';b.textContent='天 เปิดประตูสวรรค์ภพมนุษย์ (ทดสอบ)';b.style.cssText='font:600 13px Anuphan,sans-serif;padding:7px 10px;border-radius:8px;border:1px solid #ffd870;background:rgba(60,45,10,.88);color:#fff4d0;text-align:left;cursor:pointer';el.appendChild(b)}}catch(e){}}}
// camera: zoom out and lift the view near the gate so the whole arch is visible
{const _cc=clampCam;clampCam=function(snap){if(!(SC&&SC.kind==='world'&&SC.w==='m'&&hgOn()))return _cc.apply(this,arguments);const g=hgSpot(SC),d=hyp(g.x-PL.x,g.y-PL.y);if(d>22)return _cc.apply(this,arguments);
 const k=clamp((22-d)/8,0,1),z=baseZ()*(1-.42*k);cam.z=z;const vw=cw/z,vh=ch/z,W=SC.W*TS,H=SC.H*TS;let tx=(PL.x+(g.x-PL.x)*.4*k)*TS,ty=(PL.y+(g.y-6-PL.y)*.5*k)*TS;tx=W<=vw?W/2:clamp(tx,vw/2,W-vw/2);ty=H<=vh?H/2:clamp(ty,vh/2,H-vh/2);if(snap){cam.x=tx;cam.y=ty}else{cam.x+=(tx-cam.x)*.2;cam.y+=(ty-cam.y)*.2}}}
