const fs=$$('.strangers video'),wb=$$('.who button');const go=reel(fs,wb);wb.forEach((b,i)=>{b.onclick=()=>go(i,1)});new MutationObserver(()=>wb.forEach(b=>b.setAttribute('aria-pressed',b.classList.contains('on')))).observe($('.who'),{subtree:true,attributeFilter:['class']});wb.forEach(b=>b.setAttribute('aria-pressed',b.classList.contains('on')));

// a phone saving its battery won't start films by itself: the first touch starts the ones on screen
if(!still)for(const t of['touchend','click'])addEventListener(t,()=>$$('video[data-v]').forEach(v=>{const r=v.getBoundingClientRect();if(v.paused&&!v.ended&&r.width&&r.bottom>0&&r.top<innerHeight)v.play().catch(()=>0)}),{passive:true});
