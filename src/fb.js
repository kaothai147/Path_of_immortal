<!--FB-START-->
<script>
// Firebase backend for builds hosted outside claude.ai (e.g. GitHub Pages).
// It provides the same small window.claude.use('db'|'room'|'user') surface the game already uses:
// db  → Cloud Firestore (compat API: doc/collection/get/set/onSnapshot/orderBy/limit)
// room→ Realtime Database presence rooms (join/peers/presence/onPeers/leave)
// user→ Firebase anonymous sign-in (one id per browser)
(()=>{
window.__FB=1;const FBCFG={apiKey:'AIzaSyAE_ZrjInkc9l0PUUsWgQTgl5X46tHMxgk',authDomain:'path-of-immortal.firebaseapp.com',databaseURL:'https://path-of-immortal-default-rtdb.asia-southeast1.firebasedatabase.app',projectId:'path-of-immortal',storageBucket:'path-of-immortal.firebasestorage.app',messagingSenderId:'959374431450',appId:'1:959374431450:web:4dcafe7dae46aff63bc1e3'};
if(!FBCFG.apiKey||(window.claude&&window.claude.use))return;
const V='10.12.2',libs=['app','auth','firestore','database'].map(n=>`https://www.gstatic.com/firebasejs/${V}/firebase-${n}-compat.js`);
const load=src=>new Promise((res,rej)=>{const s=document.createElement('script');s.src=src;s.onload=res;s.onerror=rej;document.head.appendChild(s)});
const ready=(async()=>{for(const u of libs)await load(u);firebase.initializeApp(FBCFG);const au=firebase.auth();
 const cred=au.currentUser||await new Promise(r=>{const off=au.onAuthStateChanged(u=>{if(u){off();r(u)}});au.signInAnonymously().catch(()=>r(null))});
 if(!cred)throw new Error('auth');return{uid:au.currentUser.uid,fs:(()=>{const f=firebase.firestore();try{f.settings({ignoreUndefinedProperties:true})}catch(e){}return f})(),rt:firebase.database()}})();
const tab=Math.random().toString(36).slice(2,10),key=s=>String(s).replace(/[.#$\[\]\/]/g,'_').slice(0,120);
// Each tab writes rooms/<room>/<uid>_<tab> = {uid,p,t}. Ghost fixes (v142):
// - onDisconnect fires only once, so it is armed again on every (re)connect (.info/connected), and the entry re-written;
// - a heartbeat refreshes t every 40s and peers older than 2 min are ignored (old ghosts already in the database too);
// - a hidden/closed tab removes itself and comes back when shown again.
const STALE=120000;let off0=0;
function joinRoom(F,name){const ref=F.rt.ref('rooms/'+key(name)),pid=F.uid+'_'+tab,me=ref.child(pid);let list=[],raw=null,fns=new Set(),alive=true,hidden=document.visibilityState==='hidden',cur=null;
 const TS=firebase.database.ServerValue.TIMESTAMP,put=()=>{if(!alive||hidden)return Promise.resolve();return me.set({uid:F.uid,p:cur,t:TS}).catch(()=>{})};
 const conn=F.rt.ref('.info/connected'),onConn=s=>{if(s.val()===true&&alive){me.onDisconnect().remove().then(put,put)}};conn.on('value',onConn);
 const offR=F.rt.ref('.info/serverTimeOffset'),onOff=s=>{off0=s.val()||0};offR.on('value',onOff);
 const build=()=>{if(!raw)return;const now=Date.now()+off0,L=[];raw.forEach(c=>{const v=c.val()||{},mine=c.key===pid;if(!mine&&(typeof v.t!=='number'||now-v.t>STALE))return;L.push({peer:c.key,isMe:v.uid===F.uid,sameTab:mine,kind:'viewer',presence:v.p||null})});list=L;for(const f of fns)try{f(L)}catch(e){}};
 const cb=snap=>{raw=snap;build()};ref.on('value',cb);
 const hb=setInterval(()=>{put();build()},40000);
 const vis=()=>{const h=document.visibilityState==='hidden';if(h===hidden)return;hidden=h;if(h)me.remove().catch(()=>{});else put()};document.addEventListener('visibilitychange',vis);
 const gone=()=>{try{me.remove()}catch(e){}};window.addEventListener('pagehide',gone);
 // presence is rate-limited to keep bandwidth inside the free plan: 4/s with company, one per 3s alone, nothing when unchanged
 let last='',lastT=0,pend=null,timer=0;const send=j=>{last=j;lastT=Date.now();pend=null;cur=JSON.parse(j);return put()},flush=()=>{timer=0;if(pend&&alive)send(pend)};
 return{peers:()=>list,
  presence:o=>{if(!alive)return Promise.resolve();const j=JSON.stringify(o==null?null:o);if(j===last)return Promise.resolve();const gap=list.some(p=>!p.isMe)?250:3000,dt=Date.now()-lastT;
   if(dt<gap){pend=j;if(!timer)timer=setTimeout(flush,gap-dt);return Promise.resolve()}return send(j)},
  onPeers:f=>{fns.add(f);try{f(list)}catch(e){}return()=>fns.delete(f)},
  leave:async()=>{if(!alive)return;alive=false;clearTimeout(timer);clearInterval(hb);ref.off('value',cb);conn.off('value',onConn);offR.off('value',onOff);document.removeEventListener('visibilitychange',vis);window.removeEventListener('pagehide',gone);fns.clear();try{await me.onDisconnect().cancel();await me.remove()}catch(e){}}}}
const api={
 db:F=>F.fs,
 user:F=>({id:async()=>F.uid}),
 room:F=>{const top=joinRoom(F,'_all');top.join=async n=>joinRoom(F,n);return top}};
window.claude={use:n=>api[n]?ready.then(F=>api[n](F)).catch(()=>null):Promise.resolve(null)};
})();
</script>
<!--FB-END-->
