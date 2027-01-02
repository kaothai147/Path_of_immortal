// ── sound: every effect is synthesised with WebAudio, so there are no audio files to load. Starts on the first touch or key (browsers require it)
const SND_K='ptp-snd',SND_L=[1,.6,.3,0];let SNDV=1;try{const v=parseFloat(localStorage.getItem(SND_K));if(SND_L.includes(v))SNDV=v}catch(e){}
let AC=null,AOUT=null,ANOISE=null;const SNDT={};let SNDN=0;
function sndSetup(c){const cp=c.createDynamicsCompressor(),g=c.createGain();cp.threshold.value=-16;cp.ratio.value=6;cp.attack.value=.002;cp.release.value=.18;g.connect(cp);cp.connect(c.destination);
 const n=c.createBuffer(1,c.sampleRate*2,c.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return{out:g,noise:n}}
function sndWake(){const X=window.AudioContext||window.webkitAudioContext;if(!X||!SNDV)return;try{if(!AC){AC=new X();const s=sndSetup(AC);AOUT=s.out;ANOISE=s.noise;AOUT.gain.value=SNDV*.8}if(AC.state!=='running'&&!document.hidden)AC.resume().catch(()=>{})}catch(e){AC=null}}
for(const ev of['pointerdown','touchend','keydown'])addEventListener(ev,sndWake,{capture:true,passive:true});
document.addEventListener('visibilitychange',()=>{if(!AC)return;(document.hidden?AC.suspend():AC.resume()).catch(()=>{})});
function setSnd(v){SNDV=v;try{localStorage.setItem(SND_K,v)}catch(e){}sndWake();if(AOUT)AOUT.gain.value=v*.8;if(v)snd('coin')}
// building blocks: k = {c: context, o: output, n: noise buffer, t: start time}
const sEnv=(k,t,v,a,d)=>{const g=k.c.createGain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d);g.connect(k.o);return g};
// tone sliding f0 → f1
function sTone(k,ty,f0,f1,v,a,d,dl){const t=k.t+(dl||0),o=k.c.createOscillator();o.type=ty;o.frequency.setValueAtTime(f0,t);if(f1!==f0)o.frequency.exponentialRampToValueAtTime(f1,t+a+d);o.connect(sEnv(k,t,v,a,d));o.start(t);o.stop(t+a+d+.02);return o}
// filtered noise sweeping f0 → f1
function sNoise(k,ty,f0,f1,q,v,a,d,dl){const t=k.t+(dl||0),s=k.c.createBufferSource(),f=k.c.createBiquadFilter();s.buffer=k.n;s.loop=true;f.type=ty;f.Q.value=q;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+a+d);s.connect(f);f.connect(sEnv(k,t,v,a,d));s.start(t,Math.random()*1.5);s.stop(t+a+d+.02)}
const sBell=(k,f,v,d,dl)=>{for(const[m,w]of[[1,1],[2.01,.45],[2.99,.22],[4.2,.1]])sTone(k,'sine',f*m,f*m,v*w,.004,d/Math.sqrt(m),dl)};
const PENTA=[523.25,587.33,659.25,783.99,880,1046.5,1174.7,1318.5];
// name: [min gap in seconds, voices, loudness trim (default 1)]
const sndPlay=(d,k)=>{if(d[2]){const g=k.c.createGain();g.gain.value=d[2];g.connect(k.o);k.o=g}d[1](k)};
const SND={
 slash:[.07,k=>{const r=.9+Math.random()*.25;sNoise(k,'bandpass',900*r,4200*r,1.1,.32,.03,.12)},3.2],
 heavy:[.1,k=>{sNoise(k,'bandpass',400,3000,.8,.55,.05,.25);sTone(k,'sine',160,45,.6,.01,.3)},1.8],
 charge:[.3,k=>{sBell(k,1174.7,.12,.35)},2],
 hit:[.06,k=>{const r=.85+Math.random()*.3;sTone(k,'sine',190*r,60,.5,.003,.11);sNoise(k,'lowpass',2600*r,500,.7,.32,.002,.07)},3],
 crit:[.08,k=>{sTone(k,'sine',240,50,.7,.003,.18);sNoise(k,'highpass',3000,1800,.7,.35,.002,.11);sTone(k,'triangle',1500,900,.16,.002,.14)},2.2],
 kill:[.09,k=>{sTone(k,'triangle',320,55,.4,.004,.28);sNoise(k,'lowpass',1800,200,.7,.3,.004,.25)},2.2],
 bigkill:[.5,k=>{sTone(k,'sine',120,32,.9,.005,.9);sNoise(k,'lowpass',2400,120,.7,.6,.005,.9);PENTA.slice(1,5).forEach((f,i)=>sBell(k,f/2,.14,.8,.18+i*.09))}],
 hurt:[.12,k=>{sTone(k,'sawtooth',150,55,.34,.004,.17);sNoise(k,'lowpass',900,250,.8,.5,.003,.13)},3.2],
 dash:[.12,k=>{sNoise(k,'bandpass',600,2600,.9,.36,.05,.16)},2.8],
 dodge:[.2,k=>{sBell(k,1318.5,.18,.4);sBell(k,1760,.13,.5,.06)}],
 cast:[.09,k=>{const f=PENTA[Math.random()*5|0]/2;sTone(k,'triangle',f,f*2,.26,.02,.26);sNoise(k,'bandpass',1200,3600,1.4,.16,.03,.24)},1.8],
 warn:[.25,k=>{sTone(k,'triangle',880,880,.2,.004,.08);sTone(k,'triangle',1108,1108,.2,.004,.1,.1)}],
 guard:[.1,k=>{sTone(k,'square',620,420,.13,.002,.12);sBell(k,740,.22,.3)},2.2],
 parry:[.1,k=>{sNoise(k,'highpass',5000,3000,.7,.3,.001,.08);sBell(k,1046.5,.34,.9);sBell(k,1568,.2,.8,.02)}],
 bolt:[.12,k=>{sNoise(k,'highpass',5200,1200,.6,.55,.001,.12);sNoise(k,'lowpass',3200,140,.6,.95,.004,.85,.02);sTone(k,'sine',95,30,.75,.004,.7,.02)}],
 boltBig:[.3,k=>{for(const d of[0,.09,.2])sNoise(k,'highpass',5600,1000,.6,.5,.001,.13,d);sNoise(k,'lowpass',3800,70,.6,1,.004,2.1,.03);sTone(k,'sine',80,24,.95,.005,1.7,.03)},0.8],
 rumble:[1,k=>{sNoise(k,'lowpass',260,70,.6,.75,.35,1.9);sTone(k,'sine',48,34,.4,.3,1.8)}],
 stage:[.25,k=>{[0,2,4].forEach((i,n)=>sBell(k,PENTA[i],.2,.6,n*.08))},0.7],
 breakthru:[1,k=>{sTone(k,'sine',98,96,.6,.006,2.6);sTone(k,'sine',147,146,.28,.006,2.2);sNoise(k,'bandpass',300,5000,.7,.3,.5,.7);[0,2,3,4,5,7].forEach((i,n)=>sBell(k,PENTA[i],.22,1.3,.25+n*.12))}],
 fail:[.6,k=>{sTone(k,'sawtooth',220,52,.26,.01,.9);sTone(k,'sawtooth',208,48,.22,.01,1);sNoise(k,'lowpass',1400,120,.7,.5,.005,.8)},1.5],
 death:[1,k=>{[392,329.6,261.6,196].forEach((f,i)=>sTone(k,'triangle',f,f*.97,.3,.01,.55,i*.2))}],
 heal:[.2,k=>{sTone(k,'sine',392,784,.24,.03,.3);sBell(k,1046.5,.13,.5,.14)},1.3],
 coin:[.08,k=>{sBell(k,1318.5,.15,.22);sBell(k,1760,.13,.3,.06)},1.3],
 tick:[.05,k=>{sTone(k,'triangle',900,620,.13,.002,.045)},2.5]};
function snd(n){const d=SND[n];if(!d||!AC||AC.state!=='running'||!SNDV||document.hidden)return;const t=AC.currentTime;if(t-(SNDT[n]??-9)<d[0])return;
 // at most 10 effects per quarter second, so screen-wide skills stay clear
 if(t-(SNDT.$||0)>.25){SNDT.$=t;SNDN=0}if(++SNDN>10&&d[0]<.2)return;SNDT[n]=t;try{sndPlay(d,{c:AC,o:AOUT,n:ANOISE,t:t+.001})}catch(e){}}
// hooks
{const _b=basicAttack;basicAttack=function(){const h=PL.hitN;const r=_b.apply(this,arguments);if(PL.hitN!==h)snd('slash');return r}}
{const _h=heavyStrike;heavyStrike=function(){snd('heavy');return _h.apply(this,arguments)}}
{const _h=hurtFoe;hurtFoe=function(e){const h=e&&e.hp,dead=!e||e.dead;const r=_h.apply(this,arguments);if(!dead&&!e.dead&&e.hp<h)snd(LASTCR?'crit':'hit');return r}}
{const _k=killFoe;killFoe=function(e){const live=e&&!e.dead;const r=_k.apply(this,arguments);if(live&&e.dead)snd(e.boss||e.lord||e.king?'bigkill':'kill');return r}}
{const _m=hurtMe;hurtMe=function(){const h=S.p.hp,pd=PL.pdg;const r=_m.apply(this,arguments);if(S.p.hp<h)snd('hurt');else if(PL.pdg&&!pd)snd('dodge');return r}}
{const _d=doDash;doDash=function(){const d=PL.dash;const r=_d.apply(this,arguments);if(PL.dash&&PL.dash!==d)snd('dash');return r}}
{const _c=cast;cast=function(slot){const id=S&&S.p.on[slot],c0=PL.cds[id]||0;const r=_c.apply(this,arguments);if(id&&(PL.cds[id]||0)>c0)snd('cast');return r}}
{const _t=tribBolt;tribBolt=function(x,y,n){snd(n===9?'boltBig':'bolt');return _t.apply(this,arguments)}}
{const _t=tribStep;tribStep=function(){const T=TRIB,n=T.n,g=T.grd||0,d=T.dod||0;if(T.t===0)snd('rumble');const f0=tribTele(),lk=f0&&f0.lk;const r=_t.apply(this,arguments);if((T.grd||0)>g)snd('parry');else if((T.dod||0)>d)snd('dodge');const f=tribTele();if(f&&f.lk&&!(lk&&f===f0))snd('warn');return r}}
{const _g=tribGuard;tribGuard=function(){const r=_g.apply(this,arguments);if(r)snd('guard');return r}}
{const _s=stageFx;stageFx=function(big){snd(big?'breakthru':'stage');return _s.apply(this,arguments)}}
{const _f=failFx;failFx=function(){snd('fail');return _f.apply(this,arguments)}}
{const _m=meDown;meDown=function(){const n=S.p.deaths;const r=_m.apply(this,arguments);if(S.p.deaths>n)snd('death');return r}}
{const _u=plUse;plUse=function(){const h=S&&S.p.hp,rg=PL.rg&&PL.rg.t,q=S&&S.p.qi;const r=_u.apply(this,arguments);if(S&&(S.p.hp>h||S.p.qi!==q||(PL.rg&&PL.rg.t)!==rg))snd('heal');return r}}
{const _g=gather;gather=function(){snd('coin');return _g.apply(this,arguments)}}
{const _q=qDone;qDone=function(){snd('stage');return _q.apply(this,arguments)}}
{const _u=update;update=function(){const full=CHG&&CHG.full;const r=_u.apply(this,arguments);if(CHG&&CHG.full&&!full)snd('charge');return r}}
document.addEventListener('click',e=>{if(e.target.closest('button'))snd('tick')},true);
// menu switch
const sndName=()=>SNDV===1?'ดัง':SNDV===.6?'กลาง':SNDV===.3?'เบา':'ปิด';
{const _om=openMenu;openMenu=function(){_om.apply(this,arguments);const a=document.querySelector('#ovl [data-a="save"]');if(a)a.insertAdjacentHTML('beforebegin',`<button class="act ${SNDV?'hot':''}" data-a="snd"><span class="g">音</span><span><b>เสียง: ${sndName()}</b><small>แตะเพื่อสลับ ดัง / กลาง / เบา / ปิด</small></span></button>`)}}
{const _ax=actX;actX=function(k){if(k==='snd'){setSnd(SND_L[(SND_L.indexOf(SNDV)+1)%SND_L.length]);openMenu();return true}return _ax.apply(this,arguments)}}
setTimeout(()=>{if(window.__G)Object.assign(window.__G,{SND,sndSetup,sndPlay,sndState:()=>({st:AC&&AC.state,last:SNDT,v:SNDV}),tribGuard:()=>tribGuard(),tribTele,doDash:()=>doDash(),TRBd:TRB,joy:v=>{joyV=v}})},0);
