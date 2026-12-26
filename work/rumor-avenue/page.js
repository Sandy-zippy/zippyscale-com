// the search box types one search after another while it is on screen
const KW=["outsource software development companies", "outsourced staffing agency", "recruiting technical talent", "skill based hiring companies", "web design companies near me"],ty=$('#ty');let tm=0,ki=0;
const type=()=>{const s=KW[ki];let n=0;const go=()=>{ty.textContent=s.slice(0,++n);tm=n<s.length?setTimeout(go,48):setTimeout(()=>{ki=(ki+1)%KW.length;type()},1900)};go()};
if(!still)new IntersectionObserver(([e])=>{clearTimeout(tm);if(e.isIntersecting)type();else ty.textContent=KW[ki]},{threshold:.3}).observe($('.bar'));
// the message that never gets sent: typed, then buried
const mg=$('#msg'),dt=$('#dt'),D=dt.textContent,L=[...mg.querySelectorAll('li,em')];let T=[];const at=(f,t)=>T.push(setTimeout(f,t));
const stopM=()=>{T.forEach(clearTimeout);T=[]},play=()=>{stopM();mg.classList.remove('on');L.forEach(l=>l.classList.remove('in'));dt.textContent='';[...D].forEach((_,i)=>at(()=>dt.textContent=D.slice(0,i+1),150+i*34));const t0=1300;L.forEach((l,i)=>at(()=>l.classList.add('in'),t0+[0,280,520,730,910,1150][i]));at(play,t0+5600)};
if(!still)new IntersectionObserver(([e])=>{if(e.isIntersecting)play();else{stopM();mg.classList.add('on');dt.textContent=D}},{threshold:.3}).observe(mg);
// a phone saving its battery won't start films by itself: the first touch starts the ones on screen
if(!still)for(const t of['touchend','click'])addEventListener(t,()=>$$('video[data-v]').forEach(v=>{const r=v.getBoundingClientRect();if(v.paused&&!v.ended&&r.width&&r.bottom>0&&r.top<innerHeight)v.play().catch(()=>0)}),{passive:true});
