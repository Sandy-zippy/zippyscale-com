{const B=$$('.tabs button'),P=$$('.pg0 img');B.forEach((b,i)=>b.onclick=()=>{B.forEach((x,k)=>x.setAttribute('aria-pressed',k==i));P.forEach((p,k)=>p.classList.toggle('on',k==i))})}
{const p=$('.pg0'),z=$('.zm');z.onclick=()=>{const o=p.classList.toggle('z');z.setAttribute('aria-pressed',o);z.textContent=o?'Zoom Out':'Zoom In';p.scrollTo(0,o?p.scrollWidth*.16:0)}}
// a phone saving its battery won't start films by itself: the first touch starts the ones on screen
if(!still)for(const t of['touchend','click'])addEventListener(t,()=>$$('video[data-v]').forEach(v=>{const r=v.getBoundingClientRect();if(v.paused&&!v.ended&&r.width&&r.bottom>0&&r.top<innerHeight)v.play().catch(()=>0)}),{passive:true});
