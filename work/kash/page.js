// the card turns over by itself once, then whenever you ask
{const c=$('#cd'),b=$('#tn'),f=()=>{const o=c.classList.toggle('ov');b.setAttribute('aria-pressed',o)};b.onclick=c.onclick=f;let k=0;b.addEventListener('click',()=>k=1);c.addEventListener('click',()=>k=1);
if(!still)new IntersectionObserver(([e],o)=>{if(e.isIntersecting){o.disconnect();setTimeout(()=>k||f(),1500)}},{threshold:.6}).observe(c)}
io.observe($('.lgo'));
// the dial and the list move together; picking a step turns the dial to it
{const v=$('.dl video'),B=$$('.stp button'),T=B.map(b=>+b.dataset.t),m=()=>{let i=0;T.forEach((t,k)=>{if(v.currentTime>=t-.05)i=k});B.forEach((b,k)=>{b.parentNode.classList.toggle('on',k==i);k==i?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current')})};
v.addEventListener('timeupdate',m);v.addEventListener('seeked',m);m();
B.forEach((b,k)=>b.onclick=()=>{const g=()=>{v.currentTime=T[k]+(k?.5:0);if(!still)v.play().catch(()=>{})};if(v.readyState)g();else{v.preload='auto';v.addEventListener('loadedmetadata',g,{once:true});v.load()}})}

// a phone saving its battery won't start films by itself: the first touch starts the ones on screen
if(!still)for(const t of['touchend','click'])addEventListener(t,()=>$$('video[data-v]').forEach(v=>{const r=v.getBoundingClientRect();if(v.paused&&!v.ended&&r.width&&r.bottom>0&&r.top<innerHeight)v.play().catch(()=>0)}),{passive:true});
