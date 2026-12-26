// films: b0.mp4 b1.mp4 b2.mp4 b3.mp4
// four people, one at a time: whoever is talking gets more room. Tap a face to hand over.
{const b=[...document.querySelectorAll('.four button')],v=b.map(x=>x.firstElementChild);let i=1,seen=0;
const go=n=>{b.forEach((x,k)=>x.classList.toggle('on',k==n));v.forEach((x,k)=>{if(k!=n)x.pause()});i=n;v[n].currentTime=0;if(seen&&!still)v[n].play().catch(()=>0)};
b.forEach((x,k)=>{x.onclick=()=>{go(k);v[k].play().catch(()=>0)};v[k].onended=()=>go((k+1)%4)});go(1);
new IntersectionObserver(e=>{seen=e[0].isIntersecting;seen?go(i):v[i].pause()},{threshold:.2}).observe($('.four'))}
// Cody's film: tap one of the three things and hear that one
{const v=$('#cv'),b=$('#cb'),f=$('.fr'),q=[...document.querySelectorAll('.book li button')];
let n=0;b.onclick=()=>v.ended&&n==3?go(0):v.paused?v.play().catch(()=>0):v.pause();v.onclick=()=>b.click();
v.onplay=()=>{f.classList.add('on');b.textContent='Pause'};v.onpause=()=>{f.classList.remove('on');b.textContent=v.ended?'Watch It Again':'Keep Watching'};
const go=k=>{n=k;v.src=`i/b${k}.mp4`;q.forEach((x,i)=>x.setAttribute('aria-pressed',i==k-1));v.play().catch(()=>0)};
v.onended=()=>n<3?go(n+1):b.textContent='Watch It Again';q.forEach((x,i)=>x.onclick=()=>go(i+1));
new IntersectionObserver(e=>{if(!e[0].isIntersecting)v.pause()}).observe(v)}
// point at your step
document.querySelectorAll('.stairs button').forEach(x=>x.onclick=()=>x.setAttribute('aria-pressed',x.getAttribute('aria-pressed')!='true'))
// a phone saving its battery won't start films by itself: the first touch starts the ones on screen
if(!still)for(const t of['touchend','click'])addEventListener(t,()=>$$('video[data-v]').forEach(v=>{const r=v.getBoundingClientRect();if(v.paused&&!v.ended&&r.width&&r.bottom>0&&r.top<innerHeight)v.play().catch(()=>0)}),{passive:true});
