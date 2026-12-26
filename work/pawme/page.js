const ST=[["schnauzer", "bichon", "beagle", "Frenchie"], ["dachshund", "Boston terrier", "poodle", "yorkie"], ["office chair", "early shift", "pug", "greyhound"], ["shih tzu", "commuter", "chihuahua", "dog walker"], ["pomeranian", "cocker spaniel", "cavalier", "cat"]];
{const H=$$('.ho'),row=$('.row');let st=0,T=[],seen=0;const at=(f,ms)=>T.push(setTimeout(f,ms)),clr=()=>{T.forEach(clearTimeout);T=[]};
const set=(h,o)=>{h.classList.toggle('op1',o);h.setAttribute('aria-expanded',o)};
const fill=s=>H.forEach((h,i)=>{const a=$('.ad',h),n=ST[s][i];a.src=`i/ads/${String(s*4+i).padStart(2,'0')}.webp`;a.alt=`PawMe ad made for the ${n} house`;$('.nm',h).textContent=`The ${n.replace(/(^| )[a-z]/g,m=>m.toUpperCase())} House`;h.setAttribute('aria-label',`Knock on the ${n} house`)});
const open=()=>{H.forEach((h,i)=>at(()=>set(h,true),120+i*260));at(next,8200)};
const next=()=>{clr();const was=H.some(h=>h.classList.contains("op1"));H.forEach(h=>set(h,false));at(()=>{st=(st+1)%ST.length;fill(st);seen&&(still?H.forEach(h=>set(h,true)):open())},still?0:was?900:40)};
$('#nx').onclick=()=>{seen=1;next()};H.forEach(h=>h.onclick=()=>{clr();const o=!h.classList.contains('op1');if(o&&!still){h.classList.add('kn');setTimeout(()=>{h.classList.remove('kn');set(h,true)},620)}else set(h,o);if(!still)at(next,9000)});
new IntersectionObserver(([e])=>{seen=e.isIntersecting;clr();if(seen){still?H.forEach(h=>set(h,true)):open()}else H.forEach(h=>set(h,false))},{threshold:.3}).observe(row)}

// a film with jump buttons. If the server can't jump inside a film, fetch the whole film once and jump in that
function chap(v,L,fill){const T=L.map(b=>+b.dataset.t);let c=-1;const mark=()=>{let k=0;T.forEach((x,i)=>{if(v.currentTime>=x-.04)k=i});if(k!=c){c=k;L.forEach((b,i)=>b.classList.toggle('on',i==k))}if(fill)L.forEach((b,i)=>{const e=T[i+1]||v.duration||1e9;b.style.setProperty('--p',i<k?1:i>k?0:Math.min(1,(v.currentTime-T[i])/(e-T[i])))})};v.addEventListener('timeupdate',mark);mark();
const F=v.getAttribute('src');let whole=0;v.addEventListener('error',()=>{if(whole==1){whole=2;v.src=F;v.play().catch(()=>{})}});
const jump=t=>{v.currentTime=t;v.play().catch(()=>{});if(!whole)setTimeout(()=>{if(whole||Math.abs(v.currentTime-t)<2.5||v.seeking&&v.seekable.length&&v.seekable.end(0)>t)return;whole=1;fetch(F).then(r=>r.blob()).then(b=>{v.addEventListener('loadedmetadata',()=>{v.currentTime=t;v.play().catch(()=>{})},{once:true});v.src=URL.createObjectURL(new Blob([b],{type:'video/mp4'}))}).catch(()=>{})},900)};
L.forEach((b,i)=>b.onclick=()=>{jump(T[i]+.02);if(innerWidth<801)v.scrollIntoView({block:'center'})})}
chap($('#fm'),$$('.sb button'));chap($('.meet video'),$$('.ch button'),1);
// the ads for every kind of late: one big ad, six reasons
{const I=$$('.deck img'),L=$$('.lb button'),D=5200;let c=-1,seen=0,t0=0,el=0;const show=i=>{I.forEach((m,k)=>{m.classList.toggle('was',k==c&&k!=i);m.classList.toggle('on',k==i)});L.forEach((b,k)=>{b.classList.toggle('on',k==i);b.setAttribute('aria-pressed',k==i);b.style.setProperty('--p',still&&k==i?1:0)});c=i;el=0;const n=I[(i+1)%I.length];n.loading='eager'};
show(0);L.forEach((b,i)=>b.onclick=()=>{if(i==c){el=0;return}show(i);if(innerWidth<801){const r=$('.deck').getBoundingClientRect();if(r.top<0)$('.deck').scrollIntoView({block:'start'})}});
if(!still){const go=t=>{if(!seen)return;el+=Math.min(60,t-t0);t0=t;if(el>=D)show((c+1)%L.length);L[c].style.setProperty('--p',el/D);requestAnimationFrame(go)};new IntersectionObserver(([e])=>{const w=seen;seen=e.isIntersecting;if(seen&&!w){t0=performance.now();requestAnimationFrame(go)}},{threshold:.35}).observe($('.deck'))}}
// sound: one film at a time, from the start
{const B=$$('.snd'),V=b=>$('video[src="i/'+b.dataset.for+'.mp4"]');const off=b=>{V(b).muted=true;b.setAttribute('aria-pressed',false);b.textContent='Play With Sound'};B.forEach(b=>b.onclick=()=>{const v=V(b);if(!v.muted)return off(b);B.forEach(o=>o!=b&&off(o));v.muted=false;v.currentTime=0;v.play().catch(()=>{});b.setAttribute('aria-pressed',true);b.textContent='Turn Sound Off'})}
// the inbox
$$('.ml').forEach((m,i)=>{m.classList.toggle('op',!i);const b=$('button',m);b.onclick=()=>{const o=!m.classList.contains('op');$$('.ml').forEach(x=>{const y=x==m&&o;x.classList.toggle('op',y);$('button',x).setAttribute('aria-expanded',y)})}})
// a phone saving its battery won't start films by itself: the first touch starts the ones on screen
if(!still)for(const t of['touchend','click'])addEventListener(t,()=>$$('video[data-v]').forEach(v=>{const r=v.getBoundingClientRect();if(v.paused&&!v.ended&&r.width&&r.bottom>0&&r.top<innerHeight)v.play().catch(()=>0)}),{passive:true});
