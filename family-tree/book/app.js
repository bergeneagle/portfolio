{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const NAMES={W:'Weinberger',L:'Lichtenstein',S:'Schlesinger',E:'Ehrenreich',B:'Bruckner',H:'Hacker',F:'Farkas',O:'Omens'};
let PEOPLE=[],BY={};
const load=f=>fetch(f).then(r=>{if(!r.ok)throw Error(f);return r.json()});
const maps=load('maps.json'),ppl=load('people.json?v=1798598322').then(p=>{PEOPLE=p;BY=Object.fromEntries(p.map(x=>[x.id,x]));for(const x of p)x.k=PEOPLE.filter(c=>(c.p||[]).includes(x.id)).map(c=>c.id)});

/* ---------- pages, by the # in the address ---------- */
const VIEWS=['cover','roads','tree',...$$('#book>section').map(s=>s.id)],CHN=$$('#menu a').filter(a=>$('#book>'+a.hash)).map(a=>[a.hash.slice(1),a.textContent.trim()]);
let view='';
function show(){
  let h=decodeURIComponent(location.hash.slice(1))||'cover',t=null;
  if(h.startsWith('p-')){openTree(h.slice(2));h='tree'}else if(h=='tree')openTree(null);
  if(!VIEWS.includes(h)){t=document.getElementById(h);const s=t&&t.closest('#book>section');h=s?s.id:'cover'}
  if(h!=view){view=h;
    for(const v of VIEWS)document.getElementById(v).hidden=v!=h;
    const i=CHN.findIndex(c=>c[0]==h),n=$('#next');n.hidden=i<0;
    if(i>=0)n.innerHTML=[CHN[i-1],CHN[i+1]].map((c,j)=>c?`<a href="#${c[0]}"><small>${j?'Next':'Before'}</small>${esc(c[1])}</a>`:'<span></span>').join('');
    $$('.bar a').forEach(a=>a.hash=='#'+h?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
    scrollTo(0,0)}
  $('#menu').hidden=true;$('#mb').setAttribute('aria-expanded',false);
  if(t){if(t.tagName=='DETAILS')t.open=true;const d=t.closest('details');if(d)d.open=true;t.scrollIntoView();if(t.tagName!='DETAILS'){t.classList.remove('hit');void t.offsetWidth;t.classList.add('hit')}}
  bar()}
const bar=()=>{const d=document.documentElement,m=d.scrollHeight-innerHeight;$('.prog').style.width=CHN.some(c=>c[0]==view)&&m>0?Math.min(100,scrollY/m*100)+'%':0};
addEventListener('scroll',bar,{passive:true});addEventListener('hashchange',show);
$('#mb').onclick=()=>{const m=$('#menu');m.hidden=!m.hidden;$('#mb').setAttribute('aria-expanded',!m.hidden)};
$('#menu').onclick=e=>{if(e.target.closest('a'))$('#menu').hidden=true};

/* ---------- maps ---------- */
const K=Math.cos(48.3*Math.PI/180),rad=x=>x*Math.PI/180;
const PROJ={eu:([o,a])=>[(o-1)*K*100,(53.6-a)*100],pol:([o,a])=>{const r=(90-a)/74*500,t=rad(o+25);return[500+r*Math.sin(t),500+r*Math.cos(t)]}};PROJ.med=PROJ.eu;
const circle=(a,b,n=30)=>{const f=([o,l])=>[Math.cos(rad(l))*Math.cos(rad(o)),Math.cos(rad(l))*Math.sin(rad(o)),Math.sin(rad(l))],p=f(a),q=f(b),w=Math.acos(Math.min(1,p[0]*q[0]+p[1]*q[1]+p[2]*q[2]))||1e-6;
  return Array.from({length:n+1},(_,i)=>{const t=i/n,k=Math.sin((1-t)*w)/Math.sin(w),j=Math.sin(t*w)/Math.sin(w),z=[0,1,2].map(x=>k*p[x]+j*q[x]);return[Math.atan2(z[1],z[0])*180/Math.PI,Math.asin(z[2])*180/Math.PI]})};
const legPts=(go,base,bend)=>{const P=PROJ[base],out=[];for(let i=1;i<go.length;i++){const a=PL[go[i-1]],b=PL[go[i]];let s;
  if(base=='pol')s=circle(a,b).map(P);else{const[ax,ay]=P(a),[bx,by]=P(b),cx=(ax+bx)/2+(by-ay)*bend,cy=(ay+by)/2-(bx-ax)*bend;s=Array.from({length:31},(_,k)=>{const t=k/30,u=1-t;return[u*u*ax+2*u*t*cx+t*t*bx,u*u*ay+2*u*t*cy+t*t*by]})}
  out.push(...(i>1?s.slice(1):s))}return out};
const at=(pts,f)=>{const L=[0];for(let i=1;i<pts.length;i++)L.push(L[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));const d=L.at(-1)*f;let i=1;while(i<L.length-1&&L[i]<d)i++;if(pts.length<2)return{p:pts[0],cut:pts};const t=(d-L[i-1])/((L[i]-L[i-1])||1),p=[0,1].map(k=>pts[i-1][k]+(pts[i][k]-pts[i-1][k])*t);return{p,cut:[...pts.slice(0,i),p]}};
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
/* one map: a land layer that the camera moves over, and a layer of dots and names drawn in screen pixels */
function mapBox(box,base){
  box.innerHTML='<svg class="g0" preserveAspectRatio="none" aria-hidden="true"></svg><svg class="g1" aria-hidden="true"></svg>';
  const g0=$('.g0',box),g1=$('.g1',box),m={cam:null,W:1,H:1};
  maps.then(M=>{const b=M[base];g0.innerHTML=`<path class="land" d="${b.land}"/>`+(b.oth?`<path class="oth" d="${b.oth}"/><path class="dan" d="${b.dan}"/>`:'')});
  m.size=()=>{m.W=box.clientWidth||1;m.H=box.clientHeight||1};
  m.fit=(pts,min)=>{const x=pts.map(p=>p[0]),y=pts.map(p=>p[1]),a=Math.min(...x),b=Math.max(...x),c=Math.min(...y),d=Math.max(...y);const w=Math.max(b-a,(d-c)*m.W/m.H*1.12,min)*1.5;return[(a+b)/2,(c+d)/2,w]};
  m.set=c=>{m.cam=c;const k=m.W/c[2];m.k=k;const h=m.H/k;g0.setAttribute('viewBox',`${c[0]-c[2]/2} ${c[1]-h/2} ${c[2]} ${h}`)};
  m.px=p=>[(p[0]-m.cam[0])*m.k+m.W/2,(p[1]-m.cam[1])*m.k+m.H/2];
  m.draw=h=>{g1.setAttribute('viewBox',`0 0 ${m.W} ${m.H}`);g1.innerHTML=h};
  m.labels=(list,busy=[])=>{const put=[...busy];return list.map(l=>{const[x,y]=l.q,w=l.t.length*7.6,s=l.sm?13:14;if(x<-20||y<-20||x>m.W+20||y>m.H+20)return'';
    for(const[dx,dy,an]of[[10,5,'start'],[-10,5,'end'],[0,-12,'middle'],[0,22,'middle'],[9,-9,'start'],[-9,18,'end']]){const X=x+dx,x0=an=='start'?X:an=='end'?X-w:X-w/2,r=[x0,y+dy-s,x0+w,y+dy+4];if(r[0]<2||r[2]>m.W-2||r[1]<2||r[3]>m.H-2)continue;if(put.some(o=>r[0]<o[2]&&r[2]>o[0]&&r[1]<o[3]&&r[3]>o[1]))continue;put.push(r);return`<text x="${X}" y="${y+dy}" text-anchor="${an}" class="${l.sm?'old':''}">${esc(l.t)}</text>`}return''}).join('')};
  return m}
const line=(m,pts)=>'M'+pts.map(p=>m.px(p).map(v=>v.toFixed(1)).join(' ')).join('L');

function journey(el){
  const J=JOURNEYS[el.dataset.j],S=J.steps.map(s=>({...s,pts:s.go.length>1?legPts(s.go,J.base,s.go.includes('Auschwitz')?-.12:.16):[PROJ[J.base](PL[s.go[0]])]}));
  el.innerHTML=`<div class="jm" role="img" aria-label="Map: ${esc(J.title)}"></div><div class="jc"><h4>${esc(J.title)}</h4><div aria-live="polite"><strong></strong><p class="jt"></p></div><div class="jp">${S.map(()=>'<i></i>').join('')}</div><div class="jb"><button class="pl2">Play</button><button class="bk">Back</button><button class="fw">Next</button><span></span></div></div>`;
  const m=mapBox($('.jm',el),J.base),min=J.base=='pol'?26:J.base=='med'?170:150;let n=0,f=1,raf=0,timer=0,play=false;
  const camFor=i=>m.fit(S[i].pts.length>1?S[i].pts:[...S[i].pts,...(S[i+1]?.pts.slice(0,1)||[])],S[i].pts.length>1?min:min*1.6);
  function paint(){const s=S[n],col=`var(--${s.c})`;let h='';
    S.slice(0,n).forEach(o=>{if(o.pts.length>1)h+=`<path class="leg past" d="${line(m,o.pts)}" stroke="var(--${o.c})" ${o.dash?'stroke-dasharray="6 6"':''}/>`});
    const a=at(s.pts,f);if(s.pts.length>1&&f>0)h+=`<path class="leg" d="${line(m,a.cut)}" stroke="${col}" ${s.dash?'stroke-dasharray="7 7"':''}/>`;
    const cur=[...new Set(s.go)],old=[...new Set(S.slice(0,n).flatMap(o=>o.go))].filter(x=>!cur.includes(x)),L=[];
    for(const p of old){const q=m.px(PROJ[J.base](PL[p]));h+=`<circle cx="${q[0]}" cy="${q[1]}" r="3.5" fill="var(--mut)"/>`;L.push({q,t:p,sm:1})}
    for(const p of cur){const q=m.px(PROJ[J.base](PL[p]));h+=`<circle cx="${q[0]}" cy="${q[1]}" r="5" fill="${col}" stroke="var(--land)" stroke-width="2"/>`}
    const q=m.px(a.p);h+=`<circle cx="${q[0]}" cy="${q[1]}" r="15" fill="${col}" opacity=".22"/><circle cx="${q[0]}" cy="${q[1]}" r="7.5" fill="${col}" stroke="var(--land)" stroke-width="2.5"/>`;
    m.draw(h+m.labels([...[cur.at(-1),...cur.slice(0,-1)].map(p=>({q:m.px(PROJ[J.base](PL[p])),t:p})),...L]))}
  function go(i,jump){clearTimeout(timer);cancelAnimationFrame(raf);const from=m.cam;n=i;const s=S[n],to=camFor(n);el.style.setProperty('--jc',`var(--${s.c})`);
    $('strong',el).textContent=s.y;$('.jt',el).innerHTML=esc(s.t)+(s.z?` <a href="#z-${s.z}">The world around them</a>`:'');$('.jb span',el).textContent=`${n+1} of ${S.length}`;
    $$('.jp i',el).forEach((x,k)=>x.classList.toggle('on',k<=n));$('.bk',el).disabled=!n;$('.fw',el).disabled=n==S.length-1;
    const done=()=>{if(play){if(n<S.length-1)timer=setTimeout(()=>go(n+1),1300+s.t.length*42);else stop()}};
    if(jump||still||!from){f=1;m.set(to);paint();return done()}
    const mid=[0,1,2].map(k=>k==2?Math.max(from[2],to[2],Math.hypot(from[0]-to[0],from[1]-to[1])*1.15):(from[k]+to[k])/2),t0=performance.now(),D1=1000,D2=s.pts.length>1?Math.min(3600,1500+s.go.length*300):300;
    const tick=now=>{const t=now-t0,e=ease(Math.min(1,t/D1)),u=1-e;m.set([0,1,2].map(k=>u*u*from[k]+2*u*e*mid[k]+e*e*to[k]));f=ease(Math.max(0,Math.min(1,(t-500)/D2)));paint();if(t<Math.max(D1,D2+500))raf=requestAnimationFrame(tick);else{f=1;paint();done()}};f=0;raf=requestAnimationFrame(tick)}
  const stop=()=>{play=false;clearTimeout(timer);$('.pl2',el).textContent=n==S.length-1?'Play again':'Play'};
  $('.pl2',el).onclick=()=>{if(play)return stop();play=true;$('.pl2',el).textContent='Pause';go(n==S.length-1?0:n==0?1:n)};
  $('.bk',el).onclick=()=>{stop();go(n-1)};$('.fw',el).onclick=()=>{stop();go(n+1);if(n==S.length-1)stop()};
  const jro=new ResizeObserver(()=>{if(!el.clientWidth)return stop();m.size();cancelAnimationFrame(raf);f=1;m.set(camFor(n));paint()});jro.observe($('.jm',el));go(0,true)}

/* every family on one map, year by year */
function everyone(el){
  const Y0=1840,Y1=1952,TL=TIME.filter(t=>t.y>=Y0&&t.y<=Y1);
  el.innerHTML=`<div class="jm" role="img" aria-label="Map of where each family lived, by year"></div><div class="jc"><h4>Where everyone was</h4><strong></strong><input type="range" min="${Y0}" max="${Y1}" step="1" value="1867" aria-label="Year"><div class="jb"><button class="pl2">Play</button><span>1840 to 1952</span></div><p class="jw"></p><ul class="who">${TRACKS.map(t=>`<li><a href="#${t.ch}" style="--d:var(--${t.c})"><i></i><span>${esc(t.n)}<small></small></span></a></li>`).join('')}</ul></div>`;
  const m=mapBox($('.jm',el),'eu'),R=$('input',el),lis=$$('.who li',el),P=PROJ.eu,cor={America:()=>[56,m.H-30],Jerusalem:()=>[m.W-52,m.H-30]};let y=1867.5,raf=0,on=false;
  const pt=p=>cor[p]?cor[p]():m.px(P(PL[p]));
  const place=(t,y)=>{if(y<t.s[0][0]||(t.end&&y>t.end))return null;let i=0;while(i<t.s.length-1&&y>=t.s[i+1][0])i++;const nx=t.s[i+1],d=nx?Math.min(1.6,(nx[0]-t.s[i][0])*.6):0;if(nx&&y>nx[0]-d){const f=ease((y-nx[0]+d)/d),a=pt(t.s[i][1]),b=pt(nx[1]);return{q:[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f],n:f<.5?t.s[i][1]:nx[1],mv:1}}return{q:pt(t.s[i][1]),n:t.s[i][1]}};
  function paint(){const yr=Math.floor(y+.001),pos=TRACKS.map(t=>place(t,y)),cnt={};let h='';
    for(const[k,a]of[['America','start'],['Jerusalem','end']]){const q=cor[k]();h+=`<rect x="${k=='America'?8:m.W-100}" y="${m.H-50}" width="92" height="42" rx="7" fill="var(--bg)" opacity=".85"/><text x="${q[0]-2}" y="${m.H-54}" text-anchor="middle" class="old">${k}</text>`}
    TRACKS.forEach((t,i)=>{const p=pos[i];if(!p)return;const past=t.s.filter(s=>s[0]<=y).map(s=>pt(s[1]));past.push(p.q);if(past.length>1)h+=`<path class="leg past" d="M${past.map(q=>q.map(v=>v.toFixed(1)).join(' ')).join('L')}" stroke="var(--${t.c})"/>`});
    const L=[],busy=[[4,m.H-68,104,m.H],[m.W-104,m.H-68,m.W,m.H]];
    TRACKS.forEach((t,i)=>{const p=pos[i];if(!p)return;const k=p.mv?'m'+i:p.n,c=cnt[k]=(cnt[k]??-1)+1,q=[p.q[0]+(c%4)*13-(cor[p.n]&&!p.mv?22:0),p.q[1]+Math.floor(c/4)*13];h+=`<circle cx="${q[0]}" cy="${q[1]}" r="7.5" fill="var(--${t.c})" stroke="var(--land)" stroke-width="2"/>`;busy.push([q[0]-8,q[1]-8,q[0]+8,q[1]+8]);if(!cor[p.n]&&!p.mv&&!L.some(l=>l.t==p.n))L.push({q:p.q,t:p.n})});
    m.draw(h+m.labels(L,busy));$('strong',el).textContent=yr;R.value=yr;
    const ev=TL.filter(e=>e.y<=yr).slice(-1)[0],now=TL.filter(e=>e.y==yr);$('.jw',el).textContent=now.length?now.map(e=>e.t).join('. ')+'.':ev?`${ev.y}: ${ev.t}.`:'';
    lis.forEach((li,i)=>{const t=TRACKS[i],p=pos[i];$('a',li).classList.toggle('off',!p);$('small',li).textContent=p?p.n:y<t.s[0][0]?'not yet in the story':t.last||''})}
  const stop=()=>{on=false;cancelAnimationFrame(raf);$('.pl2',el).textContent='Play'};
  $('.pl2',el).onclick=()=>{if(on)return stop();if(y>=Y1)y=Y0;on=true;$('.pl2',el).textContent='Pause';let last=performance.now();const tick=now=>{if(!on)return;const busy=y>1937&&y<1950;y+=(now-last)/1000*(busy?.9:3);last=now;if(y>=Y1){y=Y1;paint();return stop()}paint();raf=requestAnimationFrame(tick)};raf=requestAnimationFrame(tick)};
  R.oninput=()=>{stop();y=+R.value+.5;paint()};
  const aro=new ResizeObserver(()=>{if(!el.clientWidth)return stop();m.size();m.set(m.fit([P([13.2,50.4]),P([25.3,46.9])],600).map((v,i)=>i==2?v*.8:v));paint()});aro.observe($('.jm',el))}
$('#journeys').innerHTML=Object.keys(JOURNEYS).map(k=>`<div class="journey" data-j="${k}" style="--c:var(--${JOURNEYS[k].steps[0].c})"></div>`).join('');
$$('.journey').forEach(e=>e.dataset.j=='all'?everyone(e):journey(e));

for(const b of $$('.pb')){b.style.minHeight=b.style.height;b.style.height='auto'}

/* ---------- timeline ---------- */
{const tl=$('#time .tl'),c=document.createElement('div'),used=[...new Set(TIME.map(t=>t.c))];c.className='chips';c.innerHTML=[['','Everyone'],...Object.entries(NAMES).filter(n=>used.includes(n[0]))].map(([k,n])=>`<button data-k="${k}" aria-pressed="${!k}" ${k?`style="--d:var(--${k})"`:''}>${n}</button>`).join('');tl.before(c);const rows=$$('div',tl);
c.onclick=e=>{const b=e.target.closest('button');if(!b)return;$$('button',c).forEach(x=>x.setAttribute('aria-pressed',x==b));rows.forEach((r,i)=>r.hidden=!!b.dataset.k&&TIME[i].c!=b.dataset.k)}}

/* ---------- people ---------- */
const span=p=>{const b=p.e.b?.[0],d=p.e.d?.[0],y=s=>(s||'').match(/(about |before |after )?.*?(\d{4})/),f=s=>{const m=y(s);return m?(/about|before|after/.exec(s)?.[0]||'')+(/about|before|after/.test(s)?' ':'')+m[2]:''};return b&&d?`${f(b)} to ${f(d)}`:b?`born ${f(b)}`:d?`died ${f(d)}`:''};
const face=p=>p.i?`<img class="fc" src="${esc(p.i)}" alt="" loading="lazy" style="--d:var(--${p.c})">`:`<span class="fc" style="--d:var(--${p.c})">${esc(p.n.replace(/^(Rabbi|Mother of|Daughter of) /,'')[0])}</span>`;
const pc=(id,rel)=>{const p=BY[id];return`<button class="pc" data-p="${id}" style="--d:var(--${p.c})">${face(p)}<span>${esc(p.n)}<small>${esc([rel,span(p)].filter(Boolean).join(', '))}</small></span></button>`};
const sibs=p=>[...new Set((p.p||[]).flatMap(x=>BY[x].k))].filter(x=>x!=p.id);
function route(a,b){const prev={[a]:null},q=[a];while(q.length){const x=q.shift();if(x==b)break;const p=BY[x];for(const[y,r]of[...(p.p||[]).map(y=>[y,{M:'father',F:'mother'}[BY[y].s]||'parent']),...(p.w||[]).map(y=>[y,{M:'husband',F:'wife'}[BY[y].s]||'spouse']),...p.k.map(y=>[y,{M:'son',F:'daughter'}[BY[y].s]||'child'])])if(!(y in prev)){prev[y]=[x,r];q.push(y)}}
  if(!(b in prev))return null;const out=[];let x=b;while(x){out.unshift([x,prev[x]?.[1]]);x=prev[x]?.[0]}return out}
const bookFor=id=>READ[id]&&document.getElementById(READ[id])?READ[id]:null;
let toId=null,cur=null;
function openTree(id){ppl.then(()=>{if(id&&!BY[id])id=null;cur=id||cur||'akiva-weinberger';person()})}
function person(){const p=BY[cur],G=(p.p||[]).flatMap(x=>BY[x].p||[]),r=!toId||cur==toId?null:route(cur,toId),bk=bookFor(cur),row=(t,h)=>h?`<p class="lab">${t}</p><div class="gen">${h}</div>`:'';
  const ev=[['Born',p.e.b],['Married',p.m],['Died',p.e.d],['Buried',p.e.g]].filter(x=>x[1]).map(([l,v])=>`<p><b>${l}</b> ${esc(v.filter(Boolean).join(', '))}</p>`).join('');
  $('#who').innerHTML=row('Grandparents',G.map(x=>pc(x)).join(''))+row('Parents',(p.p||[]).map(x=>pc(x)).join(''))+
  `<div class="me" style="--d:var(--${p.c})">${face(p)}<div><h2 tabindex="-1">${esc(p.n)}</h2>${ev||'<p>No dates found yet.</p>'}${bk?`<p><a href="#${bk}">Read this part of the book</a></p>`:''}</div>${p.a?`<p class="full"><b>Also written</b> ${esc(p.a.join('; '))}</p>`:''}${p.f?`<details class="full"${p.f.length<4?' open':''}><summary><b>What is recorded</b> (${p.f.length})</summary><ul>${p.f.map(f=>`<li>${esc(f)}</li>`).join('')}</ul>${p.r?`<p>Main source: ${esc(p.r)}</p>`:''}</details>`:''}
  ${r?`<div class="full"><p><b>The line to ${esc(BY[toId].n)}</b></p><div class="path">${r.map(([x,l])=>(l?`<span>${l}</span>`:'')+`<button data-p="${x}" style="--d:var(--${BY[x].c})">${esc(BY[x].n)}</button>`).join('')}</div></div>`:toId&&cur!=toId?`<p class="full">No line to ${esc(BY[toId].n)} has been found in the records.</p>`:''}
  ${cur!=toId?`<p class="full"><button class="pc" id="setto">Show how others connect to ${esc(p.n)}</button></p>`:''}${toId?`<p class="full"><button class="pc" id="clearto">Stop showing lines to ${esc(BY[toId].n)}</button></p>`:''}</div>`+
  row('Married to',(p.w||[]).map(x=>pc(x)).join(''))+row('Children',p.k.map(x=>pc(x)).join(''))+row('Brothers and sisters',sibs(p).map(x=>pc(x)).join(''));
  if($('#setto'))$('#setto').onclick=()=>{toId=cur;person()};if($('#clearto'))$('#clearto').onclick=()=>{toId=null;person()}}
$('#tree').addEventListener('click',e=>{const b=e.target.closest('[data-p]');if(!b)return;$('#q').value='';$('#qr').innerHTML='';location.hash='p-'+b.dataset.p;setTimeout(()=>$('#who .me')?.scrollIntoView({block:'center'}),60)});

/* ---------- search: spelling is forgiving ---------- */
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ł/g,'l').replace(/tz|cz|ts|tsz/g,'z').replace(/sch|sh|sz/g,'s').replace(/ch|kh|ck/g,'h').replace(/ph/g,'f').replace(/w/g,'v').replace(/[jy]/g,'i').replace(/[^a-z0-9\u05d0-\u05ea ]/g,' ').replace(/([a-z])\1+/g,'$1').replace(/ou|oo/g,'u').replace(/e?i(?= |$)/g,'i').replace(/\s+/g,' ').trim();
let PX=null;const px=()=>PX=PX||PEOPLE.map(p=>({p,a:norm(p.n),b:norm([p.n,...(p.a||[])].join(' ')),c:norm([p.e.b?.[1],p.e.d?.[1]].filter(Boolean).join(' '))}));
const has=(t,w)=>(' '+t).includes(' '+w);
/* when nothing matches: compare the consonants only */
const bone=s=>s.replace(/(?!^)(?<! )[aeiou]/g,''),bones=w=>w.map(bone).every(x=>x.length>2)?w.map(bone):null;
function findP(q,lim){const w=norm(q).split(' ').filter(Boolean);if(!w.length)return[];const got=px().map(o=>{let s=0;for(const t of w){if(has(o.a,t))s+=5;else if(has(o.b,t))s+=3;else if(has(o.c,t))s+=1;else return null}return[s+(o.p.i?1:0)+(bookFor(o.p.id)?2:0),o.p]}).filter(Boolean).sort((a,b)=>b[0]-a[0]).slice(0,lim).map(x=>x[1]),b=bones(w);if(got.length||!b)return got;return px().filter(o=>b.every(x=>has(bone(o.b+' '+o.c),x))).slice(0,lim).map(o=>o.p)}
const pLi=p=>`<li><button data-p="${p.id}">${face(p)}<span><b>${esc(p.n)}</b><small>${esc([span(p),(p.e.b?.[1]||p.e.d?.[1]||'').split(',')[0]].filter(Boolean).join(', '))}</small></span></button></li>`;
$('#q').oninput=()=>ppl.then(()=>{const v=$('#q').value,r=findP(v,12);$('#qr').innerHTML=r.map(pLi).join('')||(v.trim()?'<li>Nobody by that name. Try fewer letters, or a town.</li>':'')});
ppl.then(()=>{const L=[...PEOPLE].sort((a,b)=>a.n.replace(/^Rabbi /,'').localeCompare(b.n.replace(/^Rabbi /,''))),c=$('#sides');
  c.innerHTML=Object.entries(NAMES).map(([k,n])=>`<button data-k="${k}" aria-pressed="${k=='W'}" style="--d:var(--${k})">${n} (${L.filter(p=>p.c==k).length})</button>`).join('');
  const az=k=>$('#az').innerHTML=L.filter(p=>p.c==k).map(p=>`<li><button data-p="${p.id}">${esc(p.n)} <small>${esc(span(p))}</small></button></li>`).join('');az('W');
  c.onclick=e=>{const b=e.target.closest('button');if(!b)return;$$('button',c).forEach(x=>x.setAttribute('aria-pressed',x==b));az(b.dataset.k)};$('#count').textContent=PEOPLE.length;
  /* names in the printed family charts open the tree */
  const ix={};for(const p of px()){ix[p.a]??=p.p.id}
  for(const e of $$('.pl')){const t=$('b',e).textContent,id=BOX[t]||ix[norm(t)];if(id&&BY[id]){e.dataset.p=id;e.title='Open in the tree';e.tabIndex=0;e.setAttribute('role','link')}else e.dataset.miss=t}
}).catch(()=>{$('#who').textContent='The list of people did not load. Reload the page to try again.'});
$('#book').addEventListener('click',e=>{const b=e.target.closest('.pl[data-p]');if(b)location.hash='p-'+b.dataset.p});
$('#book').addEventListener('keydown',e=>{if(e.key=='Enter'&&e.target.dataset.p)location.hash='p-'+e.target.dataset.p});

const sd=$('#sd'),sq=$('#sq');let TX=null;
const texts=()=>TX=TX||$$('#book section').flatMap(s=>$$('p,li,td,figcaption,h2,h3,summary strong',s).filter(e=>!e.closest('.journey,.zs,ol.src')&&e.textContent.trim().length>3).map(e=>({e,s,t:e.textContent.replace(/\s+/g,' ').trim(),n:norm(e.textContent),h:/^(H|STRONG)/.test(e.tagName)})));
$('#sb').onclick=()=>{sd.showModal();sq.focus()};$('#sx').onclick=()=>sd.close();$('#sd form').onsubmit=e=>e.preventDefault();
sq.oninput=()=>ppl.then(()=>{const v=sq.value.trim(),w=norm(v).split(' ').filter(Boolean),R=$('#sr');if(v.length<2){R.innerHTML='';return}
  const P=findP(v,6);let T=texts().filter(o=>w.every(x=>has(o.n,x))).sort((a,b)=>b.h-a.h);const bs=bones(w);if(!T.length&&bs)T=texts().filter(o=>bs.every(x=>has(bone(o.n),x)));const raw=v.split(/\s+/).map(x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|');
  R.innerHTML=(P.length?`<h3>People</h3><ul class="res">${P.map(pLi).join('')}</ul>`:'')+(T.length?`<h3>In the book (${T.length})</h3><ul class="res">${T.slice(0,40).map((o,i)=>{const k=o.t.search(new RegExp(raw,'i')),a=Math.max(0,k-60),cut=(a?'…':'')+o.t.slice(a,a+190)+(o.t.length>a+190?'…':'');return`<li><button data-t="${i}"><span>${esc(cut).replace(new RegExp(raw,'gi'),m=>`<mark>${m}</mark>`)}<small>${esc($('h1',o.s)?.textContent||'')}</small></span></button></li>`}).join('')}</ul>`:'')||'<p>Nothing found. Try another spelling, or fewer letters.</p>';
  R.onclick=e=>{const b=e.target.closest('button');if(!b)return;sd.close();if(b.dataset.p){location.hash='p-'+b.dataset.p;return}const o=T[b.dataset.t],h=()=>{const d=o.e.closest('details');if(d)d.open=true;o.e.scrollIntoView({block:'center'});o.e.classList.remove('hit');void o.e.offsetWidth;o.e.classList.add('hit')};if(view!=o.s.id){location.hash=o.s.id;setTimeout(h,120)}else h()}});
addEventListener('keydown',e=>{if(e.key=='/'&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName)&&!sd.open){e.preventDefault();$('#sb').click()}});

/* ---------- photographs ---------- */
const pd=$('#pd'),st=$('.stage',pd),pi=$('img',pd),pts=new Map();let z=1,zx=0,zy=0,z0=1,tap=0,moved=0;
const draw=()=>{const W=st.clientWidth,H=st.clientHeight,w=pi.naturalWidth*z,h=pi.naturalHeight*z;zx=w<=W?(W-w)/2:Math.min(0,Math.max(W-w,zx));zy=h<=H?(H-h)/2:Math.min(0,Math.max(H-h,zy));pi.style.width=w+'px';pi.style.height=h+'px';pi.style.transform=`translate(${zx}px,${zy}px)`};
const fit=()=>{if(!pi.naturalWidth)return;z=z0=Math.min(st.clientWidth/pi.naturalWidth,st.clientHeight/pi.naturalHeight);zx=zy=0;draw()};
const zoomAt=(f,x,y)=>{const n=Math.min(Math.max(z0*8,2),Math.max(z0,z*f));zx=x-(x-zx)*n/z;zy=y-(y-zy)*n/z;z=n;draw()};
const pt=e=>{const r=st.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]};
pi.onload=fit;addEventListener('resize',()=>pd.open&&fit());
st.addEventListener('pointerdown',e=>{st.setPointerCapture(e.pointerId);pts.set(e.pointerId,pt(e));if(pts.size==1)moved=0});
st.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId))return;const a=[...pts.values()];const old=pts.get(e.pointerId),p=pt(e);pts.set(e.pointerId,p);const b=[...pts.values()];
if(pts.size==1){zx+=p[0]-old[0];zy+=p[1]-old[1];moved+=Math.abs(p[0]-old[0])+Math.abs(p[1]-old[1]);draw()}
else{moved=99;const d=q=>Math.hypot(q[0][0]-q[1][0],q[0][1]-q[1][1]),m=q=>[(q[0][0]+q[1][0])/2,(q[0][1]+q[1][1])/2];const m0=m(a),m1=m(b);zx+=m1[0]-m0[0];zy+=m1[1]-m0[1];zoomAt(d(b)/(d(a)||1),m1[0],m1[1])}});
const up=e=>{if(!pts.delete(e.pointerId)||pts.size||moved>10||e.type!='pointerup')return;if(Date.now()-tap<350){const[x,y]=pt(e);z>z0*1.05?fit():zoomAt(3,x,y);tap=0}else tap=Date.now()};
st.addEventListener('pointerup',up);st.addEventListener('pointercancel',up);
st.addEventListener('wheel',e=>{e.preventDefault();zoomAt(Math.exp(-e.deltaY/300),...pt(e))},{passive:false});
$('#book').addEventListener('click',e=>{if(e.target.matches('figure img')&&!e.target.closest('.play')){pi.removeAttribute('style');$('p',pd).textContent=e.target.closest('figure').querySelector('figcaption')?.textContent||'';pd.showModal();pts.clear();pi.src=e.target.src;if(pi.complete)fit()}});
$('.zin',pd).onclick=()=>zoomAt(1.6,st.clientWidth/2,st.clientHeight/2);$('.zout',pd).onclick=()=>zoomAt(1/1.6,st.clientWidth/2,st.clientHeight/2);$('.zx',pd).onclick=()=>pd.close();
show();
}
