
const ph=matchMedia('(max-width:640px)');
// website or landing page: two tabs, one film at a time
{const s=$('.two'),bs=$$('.tabs button',s),sets={};let shows=[];const init=()=>{const k=ph.matches?'fp':'fw';if(!sets[k])sets[k]=reel($$('.st.'+k+' video',s),bs)};init();ph.addEventListener('change',init);
 bs.forEach((b,i)=>b.addEventListener('click',()=>sets[ph.matches?'fp':'fw'](i,1)))}
// before and after
{const w=$('.wp'),r=$('input',w),set=x=>{w.style.setProperty('--x',x+'%');r.value=x};r.addEventListener('input',()=>w.style.setProperty('--x',r.value+'%'));
 $$('.ba button').forEach(b=>b.addEventListener('click',()=>{const a=+r.value,z=+b.dataset.x;if(still)return set(z);const t0=performance.now();(function f(t){const p=Math.min(1,Math.max(0,(t-t0)/600)),e=1-(1-p)**3;set(a+(z-a)*e);if(p<1)requestAnimationFrame(f)})(t0)}))}
// films side by side take turns; on a phone the one you are looking at plays
$$('.turns').forEach(s=>{const vs=$$('.k video',s),bs=$$('.cap button',s);let show;const wide=()=>{if(!show)show=reel(vs,bs)};
 if(ph.matches){vs.forEach(v=>{v.loop=true;if(still)return;new IntersectionObserver(([e])=>e.isIntersecting?v.play().catch(()=>{}):v.pause(),{threshold:.35}).observe(v);new IntersectionObserver(([e],o)=>{if(e.isIntersecting){v.preload='auto';o.disconnect()}},{root:document,rootMargin:'700px 0px'}).observe(v)});
  bs.forEach((b,i)=>b.addEventListener('click',()=>{vs[i].currentTime=0;vs[i].play().catch(()=>{});vs[i].scrollIntoView({block:'center',behavior:still?'auto':'smooth'})}));vs.forEach(v=>v.addEventListener('click',()=>v.paused?v.play():v.pause()))}
 else{wide();bs.forEach((b,i)=>b.addEventListener('click',()=>show(i,1)));vs.forEach((v,i)=>v.addEventListener('click',()=>show(i,1)))}});

// a phone saving its battery won't start films by itself: the first touch starts the ones on screen
if(!still)for(const t of['touchend','click'])addEventListener(t,()=>$$('video[data-v]').forEach(v=>{const r=v.getBoundingClientRect();if(v.paused&&!v.ended&&r.width&&r.bottom>0&&r.top<innerHeight)v.play().catch(()=>0)}),{passive:true});
