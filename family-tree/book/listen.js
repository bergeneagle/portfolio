/* The audiobook. TRACKS comes from audio/tracks.json: [{id, title, file, dur, marks:[[seconds, first letters of the paragraph], ...]}].
   id is the section the track belongs to. Each paragraph is highlighted while it is read. */
{
const $=(s,r=document)=>r.querySelector(s),I={play:'<path d="M7 4v16l13-8z"/>',pause:'<path d="M6 4h4v16H6zM14 4h4v16h-4z"/>',x:'<path d="M6.4 5 12 10.6 17.6 5 19 6.4 13.4 12l5.6 5.6-1.4 1.4L12 13.4 6.4 19 5 17.6 10.6 12 5 6.4z"/>'};
const ic=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`,mmss=s=>{s=Math.max(0,Math.round(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')},key=s=>s.toLowerCase().replace(/[^\p{L}\d]/gu,'').slice(0,60);
const au=new Audio();au.preload='none';
let T=[],n=-1,drag=false,cur=null,tried={},rate=1;const get=k=>{try{return localStorage.getItem(k)}catch{return null}},put=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
rate=+get('book-rate')||1;
const lp=document.createElement('div');lp.id='lp';lp.hidden=true;lp.setAttribute('role','region');lp.setAttribute('aria-label','Audiobook player');
lp.innerHTML=`<div class="in"><input type="range" id="lp-pos" min="0" max="100" step="1" value="0" aria-label="Place in this part"><div class="r"><button class="t" aria-label="Go to the place being read"><b></b><span></span></button><button class="bk" aria-label="Back 15 seconds">−15</button><button class="pp" aria-label="Play">${ic('play')}</button><button class="fw" aria-label="Forward 30 seconds">+30</button><button class="sp" aria-label="Speed">1×</button><button class="cl" aria-label="Close the player">${ic('x')}</button></div></div>`;
document.body.append(lp);
const R=$('input',lp),pp=$('.pp',lp),sp=$('.sp',lp);
const els=new Map();
function find(t){if(els.has(t.id))return els.get(t.id);const m=new Map();
  for(const id of t.also?[t.id,...t.also]:[t.id])for(const e of document.querySelectorAll(`#${id} h1,#${id} h2,#${id} h3,#${id} h4,#${id} p,#${id} li,#${id} summary strong,#${id} .tl div,#${id} .fam b`)){const c=e.cloneNode(true);c.querySelectorAll('sup').forEach(x=>x.remove());const k=key(c.textContent);if(k)m.has(k)?m.get(k).push(e):m.set(k,[e])}
  const a=t.marks.map(([s,k])=>{const l=m.get(k),e=l&&(l.length>1?l.shift():l[0]);return[s,e&&!e.closest('.ph0')?e:null]});els.set(t.id,a);return a}
function mark(){const t=T[n];if(!t)return;let e=null;for(const[s,x]of find(t)){if(s>au.currentTime+.15)break;e=x||e}
  if(e!=cur){cur?.classList.remove('now');cur=e;if(e){e.classList.add('now');const d=e.closest('details');if(d&&!d.open&&!au.paused)d.open=true}}}
function ui(){const t=T[n];if(!t)return;const d=au.duration||t.dur;if(!drag){R.max=Math.round(d);R.value=au.currentTime}
  $('.t b',lp).textContent=t.title;$('.t span',lp).textContent=`${mmss(drag?+R.value:au.currentTime)} of ${mmss(d)}`;
  pp.innerHTML=ic(au.paused?'play':'pause');pp.setAttribute('aria-label',au.paused?'Play':'Pause');sp.textContent=rate+'×';
  document.querySelectorAll('.lb').forEach(b=>{const on=b.dataset.id==t.id&&!au.paused;$('span',b).textContent=on?'Pause':'Listen';$('i',b).innerHTML=ic(on?'pause':'play')})}
const say=m=>{$('.t span',lp).textContent=m};
const start=()=>au.play().catch(e=>{if(e.name!='AbortError'&&e.name!='NotSupportedError')say('Tap play to start')});
function load(i,at,go){const t=T[i];n=i;cur?.classList.remove('now');cur=null;lp.hidden=false;document.body.classList.add('lpon');au.src=tried[t.id]||t.file;
  au.addEventListener('loadedmetadata',()=>{if(at)seek(at);au.playbackRate=rate;ui()},{once:true});au.load();if(go)start();
  if('mediaSession'in navigator)try{navigator.mediaSession.metadata=new MediaMetadata({title:t.title,album:'Weinberger family book'})}catch{}ui()}
/* move to a time. A server that cannot jump inside a file gets the whole file fetched first */
async function memory(at,go){const t=T[n];say('Loading…');try{const r=await fetch(t.file,{cache:'no-store'});if(!r.ok)throw 0;tried[t.id]=URL.createObjectURL(await r.blob());if(T[n]==t)load(n,at,go)}catch{say('This recording did not load. Reload the page to try again.')}}
let want=null;
function seek(x){au.currentTime=x;if(tried[T[n].id])return;want=x;const i=n,go=!au.paused;for(const w of[700,1500,3000])setTimeout(()=>{if(want!=x||i!=n)return;if(tried[T[i].id]){want=null;return}if(au.seeking)return;if(Math.abs(au.currentTime-x)>8){want=null;memory(x,go)}else if(w==3000)want=null},w)}
/* if the sound will not stream, fetch the whole file and play it from memory */
au.addEventListener('error',()=>{const t=T[n];if(!t)return;tried[t.id]?say('This recording did not load. Reload the page to try again.'):memory(want||0,true)});
function toggle(i){if(i==n){lp.hidden=false;document.body.classList.add('lpon')}if(i!=n){const s=JSON.parse(get('book-at')||'null');load(i,s&&s.id==T[i].id&&s.t<T[i].dur-20?s.t:0,true)}else au.paused?start():au.pause()}
let saved=0;
au.addEventListener('timeupdate',()=>{ui();mark();if(Math.abs(au.currentTime-saved)>5){saved=au.currentTime;put('book-at',JSON.stringify({id:T[n].id,t:Math.floor(saved)}))}});
for(const e of['play','pause'])au.addEventListener(e,ui);
au.addEventListener('ended',()=>{if(n<T.length-1)load(n+1,0,true)});
R.oninput=()=>{drag=true;ui()};R.onchange=()=>{seek(+R.value);drag=false;ui();mark()};
const hop=d=>{seek(Math.max(0,Math.min((au.duration||T[n].dur)-1,au.currentTime+d)));ui();mark()};
$('.bk',lp).onclick=()=>hop(-15);$('.fw',lp).onclick=()=>hop(30);pp.onclick=()=>toggle(n);
sp.onclick=()=>{const S=[1,1.15,1.3,1.5,.85];rate=S[(S.indexOf(rate)+1)%S.length];au.playbackRate=rate;put('book-rate',rate);ui()};
$('.cl',lp).onclick=()=>{au.pause();lp.hidden=true;document.body.classList.remove('lpon');cur?.classList.remove('now');cur=null};
$('.t',lp).onclick=()=>{const id=T[n].id;const go=()=>cur?.scrollIntoView({block:'center'});const v=cur&&(cur.closest('#book>section')||cur.closest('.view'));if(!cur||v?.hidden){location.hash=v?v.id:id=='dedication'?'cover':id;setTimeout(go,150)}else go()};
if('mediaSession'in navigator)for(const[a,f]of[['play',()=>start()],['pause',()=>au.pause()],['seekbackward',()=>hop(-15)],['seekforward',()=>hop(30)]])try{navigator.mediaSession.setActionHandler(a,f)}catch{}
fetch('audio/tracks.json?t='+Date.now(),{cache:'no-store'}).then(r=>r.ok?r.json():Promise.reject()).then(t=>{t.forEach(x=>x.file+='?v='+Math.round(x.dur*10));T=t;
  T.forEach((t,i)=>{const s=document.getElementById(t.id);if(!s)return;const b=document.createElement('button');b.className='lb';b.dataset.id=t.id;b.innerHTML=`<i>${ic('play')}</i><span>Listen</span><small>${Math.max(1,Math.round(t.dur/60))} min</small>`;b.onclick=()=>toggle(i);const h=$('.ph0',s)||$('h1',s)||$('h2',s);h.after(b)});
  const g=$('#cover .go');if(g){const a=document.createElement('a');a.href='#'+(T[0].id=='dedication'?'cover':T[0].id);a.textContent=`Listen to the book (${Math.floor(T.reduce((a,t)=>a+t.dur,0)/3600)} hr ${Math.round(T.reduce((a,t)=>a+t.dur,0)%3600/60)} min)`;a.onclick=()=>toggle(0);g.append(a)}
}).catch(()=>{});
}
