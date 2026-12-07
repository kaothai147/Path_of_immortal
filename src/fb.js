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
function joinRoom(F,name){const ref=F.rt.ref('rooms/'+key(name)),pid=F.uid+'_'+tab,me=ref.child(pid);let list=[],fns=new Set(),alive=true;
 me.onDisconnect().remove();me.set({uid:F.uid,p:null,t:firebase.database.ServerValue.TIMESTAMP}).catch(()=>{});
 const cb=snap=>{const L=[];snap.forEach(c=>{const v=c.val()||{};L.push({peer:c.key,isMe:v.uid===F.uid,sameTab:c.key===pid,kind:'viewer',presence:v.p||null})});list=L;for(const f of fns)try{f(L)}catch(e){}};
 ref.on('value',cb);
 // presence is rate-limited to keep bandwidth inside the free plan: 4/s with company, one per 3s alone, nothing when unchanged
 let last='',lastT=0,pend=null,timer=0;const send=j=>{last=j;lastT=Date.now();pend=null;return me.set({uid:F.uid,p:JSON.parse(j),t:firebase.database.ServerValue.TIMESTAMP})},flush=()=>{timer=0;if(pend&&alive)send(pend).catch(()=>{})};
 return{peers:()=>list,
  presence:o=>{if(!alive)return Promise.resolve();const j=JSON.stringify(o==null?null:o);if(j===last)return Promise.resolve();const gap=list.some(p=>!p.isMe)?250:3000,dt=Date.now()-lastT;
   if(dt<gap){pend=j;if(!timer)timer=setTimeout(flush,gap-dt);return Promise.resolve()}return send(j)},
  onPeers:f=>{fns.add(f);try{f(list)}catch(e){}return()=>fns.delete(f)},
  leave:async()=>{if(!alive)return;alive=false;clearTimeout(timer);ref.off('value',cb);fns.clear();try{await me.onDisconnect().cancel();await me.remove()}catch(e){}}}}
const api={
 db:F=>F.fs,
 user:F=>({id:async()=>F.uid}),
 room:F=>{const top=joinRoom(F,'_all');top.join=async n=>joinRoom(F,n);return top}};
window.claude={use:n=>api[n]?ready.then(F=>api[n](F)).catch(()=>null):Promise.resolve(null)};
})();
</script>
<!--FB-END-->
