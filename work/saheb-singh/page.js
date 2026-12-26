// tap a film with a voice: sound on from the start, one at a time
{const all=$$('.so').map(f=>({v:$('video',f),b:$('button',f)})),set=(o,on)=>{o.v.muted=!on;o.b.textContent=on?'Turn Sound Off':'Turn Sound On';o.b.setAttribute('aria-pressed',on)};
for(const o of all){const t=()=>{const on=o.v.muted;all.forEach(x=>set(x,false));if(on){set(o,true);o.v.currentTime=0;o.v.play().catch(()=>set(o,false))}};o.b.onclick=t;o.v.onclick=t;
new IntersectionObserver(([e])=>{if(!e.isIntersecting&&!o.v.muted)set(o,false)}).observe(o.v)}}
// a phone saving its battery won't start films by itself: the first touch starts the ones on screen
if(!still)for(const t of['touchend','click'])addEventListener(t,()=>$$('video[data-v]').forEach(v=>{const r=v.getBoundingClientRect();if(v.paused&&!v.ended&&r.width&&r.bottom>0&&r.top<innerHeight)v.play().catch(()=>0)}),{passive:true});
