// films: b0.mp4 b1.mp4 b2.mp4 b3.mp4 p1.mp4 p2.mp4 p3.mp4 p4.mp4 p1.webp p2.webp p3.webp p4.webp
// one voice at a time: turning one on turns the others off
const hush=[];const quiet=x=>hush.forEach(([k,f])=>k!==x&&f());
// five shoots, one at a time: whoever is talking gets more room
{const b=$$('.five button'),v=b.map(x=>x.firstElementChild);let i=0,seen=0;
const go=n=>{b.forEach((x,k)=>x.classList.toggle('on',k==n));v.forEach((x,k)=>{if(k!=n)x.pause()});i=n;v[n].currentTime=0;if(seen&&!still)v[n].play().catch(()=>0)};
b.forEach((x,k)=>{x.onclick=()=>{go(k);v[k].play().catch(()=>0)};v[k].onended=()=>go((k+1)%v.length)});go(0);
new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(still)return;seen?v[i].play().catch(()=>0):v[i].pause()},{threshold:.15}).observe($('.five'))}
// ads: the four lines take turns, silent, until you tap one
{const v=$('#av'),p=$('.pl'),b=$('#ab'),q=$$('.ads li button');let n=0,seen=0;
const snd=on=>{v.muted=!on;p.classList.toggle('on',on);b.textContent=on?'Sound Off':'Sound On';if(on)quiet(v)};
const go=(k,play)=>{n=k;v.poster=`i/p${k+1}.webp`;v.src=`i/p${k+1}.mp4`;q.forEach((x,j)=>x.setAttribute('aria-pressed',j==k));if(play)v.play().catch(()=>0)};
q[0].setAttribute('aria-pressed','true');q.forEach((x,k)=>x.onclick=()=>{snd(true);go(k,1)});
b.onclick=()=>{const on=v.muted;snd(on);if(on)v.currentTime=0;v.play().catch(()=>0)};v.onclick=()=>b.click();
v.onended=()=>{if(seen)go((n+1)%4,1)};hush.push([v,()=>snd(false)]);
new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(!seen){v.pause();snd(false)}else if(!still)v.play().catch(()=>0)},{threshold:.2}).observe(v)}
// every other film: silent until you ask
$$('.sn').forEach(s=>{const v=s.firstElementChild,b=s.lastElementChild;
const snd=on=>{v.muted=!on;s.classList.toggle('on',on);b.textContent=on?'Sound Off':'Sound On';if(on)quiet(v)};
b.onclick=()=>{const on=v.muted;snd(on);if(on)v.currentTime=0;v.play().catch(()=>0)};v.onclick=()=>b.click();hush.push([v,()=>snd(false)]);
new IntersectionObserver(e=>{if(!e[0].isIntersecting)snd(false)}).observe(v)});
// the written direction lights up as Cody does it
{const v=$('.hands video'),l=$$('.dr li');let c=-1;const f=()=>{const t=v.currentTime,k=t<.7?0:t<5.6?1:t<8.2?2:3;if(k!=c){c=k;l.forEach((x,j)=>x.classList.toggle('on',j==k))}};v.ontimeupdate=f;f()}
// emails open under the subject you tap
$$('.mail li button').forEach(x=>x.onclick=()=>{const o=x.getAttribute('aria-expanded')=='true';$$('.mail li button').forEach(y=>{const m=y==x&&!o;y.setAttribute('aria-expanded',m);y.nextElementSibling.hidden=!m})});
// slides
{const s=$$('#sl img');let n=0;const nx=()=>{s.forEach(x=>x.classList.remove('was'));s[n].classList.replace('on','was');n=(n+1)%s.length;s[n].classList.add('on');$('#nx').textContent=n==s.length-1?'Back to the Start':'Next Slide'};s.forEach(x=>x.loading='lazy');$('#nx').onclick=nx;$('#sl').onclick=nx}
// Cody's booked film: tap one of the three things and hear that one
{const v=$('#cv'),b=$('#cb'),f=$('.fr'),q=$$('.book li button');
let n=0;b.onclick=()=>v.ended&&n==3?go(0):v.paused?v.play().catch(()=>0):v.pause();v.onclick=()=>b.click();
v.onplay=()=>{quiet(v);f.classList.add('on');b.textContent='Pause'};v.onpause=()=>{f.classList.remove('on');b.textContent=v.ended?'Watch It Again':'Keep Watching'};
const go=k=>{n=k;v.src=`i/b${k}.mp4`;q.forEach((x,i)=>x.setAttribute('aria-pressed',i==k-1));v.play().catch(()=>0)};
v.onended=()=>n<3?go(n+1):b.textContent='Watch It Again';q.forEach((x,i)=>x.onclick=()=>go(i+1));hush.push([v,()=>v.pause()]);
new IntersectionObserver(e=>{if(!e[0].isIntersecting)v.pause()}).observe(v)}
// a phone saving its battery won't start films by itself: the first touch starts the ones on screen
if(!still)for(const t of['touchend','click'])addEventListener(t,()=>$$('video[data-v]').forEach(v=>{const r=v.getBoundingClientRect();if(v.paused&&!v.ended&&r.width&&r.bottom>0&&r.top<innerHeight)v.play().catch(()=>0)}),{passive:true});
