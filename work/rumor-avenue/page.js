$$('.gate button').forEach(b=>b.onclick=()=>b.setAttribute('aria-expanded',b.getAttribute('aria-expanded')!='true'));
// three readers, three ads
const tb=$$('.tabs button'),pick=(i,f)=>{tb.forEach((b,k)=>{b.setAttribute('aria-selected',k==i);b.tabIndex=k==i?0:-1;$('#pn'+k).hidden=k!=i});if(f)tb[i].focus()};
tb.forEach((b,i)=>{b.onclick=()=>pick(i);b.onkeydown=e=>{const d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(d){e.preventDefault();pick((i+d+tb.length)%tb.length,1)}}});
// the search box types each search, and moves on until somebody taps one
const kb=$$('.goo ul button'),ty=$('#ty');let tm=0,on=0,ki=0,mine=0;
const type=i=>{clearTimeout(tm);ki=i;kb.forEach((b,k)=>b.setAttribute('aria-pressed',k==i));const s=kb[i].textContent;if(still){ty.textContent=s;return}let n=0;const go=()=>{ty.textContent=s.slice(0,++n);if(n<s.length)tm=setTimeout(go,48);else if(!mine&&on)tm=setTimeout(()=>type((ki+1)%kb.length),2200)};go()};
kb.forEach((b,i)=>b.onclick=()=>{mine=1;type(i)});
if(!still)new IntersectionObserver(([e])=>{on=e.isIntersecting;if(mine)return;clearTimeout(tm);if(on)type(ki);else ty.textContent=kb[ki].textContent},{threshold:.3}).observe($('.bar'));
// a phone saving its battery won't start films by itself: the first touch starts the ones on screen
if(!still)for(const t of['touchend','click'])addEventListener(t,()=>$$('video[data-v]').forEach(v=>{const r=v.getBoundingClientRect();if(v.paused&&!v.ended&&r.width&&r.bottom>0&&r.top<innerHeight)v.play().catch(()=>0)}),{passive:true});
