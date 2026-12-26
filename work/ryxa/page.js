// tap a question, see the store's real answer
document.querySelectorAll('.bs button').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.bs button').forEach(x=>x.setAttribute('aria-pressed',x==b));document.querySelectorAll('.an picture').forEach(p=>p.classList.toggle('off',p.id!='q-'+b.dataset.q))}));

// a phone saving its battery won't start films by itself: the first touch starts the ones on screen
if(!still)for(const t of['touchend','click'])addEventListener(t,()=>$$('video[data-v]').forEach(v=>{const r=v.getBoundingClientRect();if(v.paused&&!v.ended&&r.width&&r.bottom>0&&r.top<innerHeight)v.play().catch(()=>0)}),{passive:true});
