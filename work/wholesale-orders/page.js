{const B=$$('.pick button'),T=$$('.to b')[0];B.forEach(b=>b.onclick=()=>{B.forEach(x=>x.setAttribute('aria-pressed',x==b));T.textContent=b.dataset.to})}
// a phone saving its battery won't start films by itself: the first touch starts the ones on screen
if(!still)for(const t of['touchend','click'])addEventListener(t,()=>$$('video[data-v]').forEach(v=>{const r=v.getBoundingClientRect();if(v.paused&&!v.ended&&r.width&&r.bottom>0&&r.top<innerHeight)v.play().catch(()=>0)}),{passive:true});
