{let done=0;const v=$('#pv'),r=$('#pr'),F=v.getAttribute('src');v.addEventListener('error',()=>{if(v.src.startsWith('blob:'))v.src=F});fetch(v.getAttribute('src')).then(x=>x.ok?x.blob():0).then(b=>{if(!b)return;const at=v.currentTime,end=v.ended;done=end;v.src=URL.createObjectURL(new Blob([b],{type:'video/mp4'}));if(at>.1)v.addEventListener('loadedmetadata',()=>{v.currentTime=end?v.duration-.05:at},{once:true})}).catch(()=>{});
// one jump at a time: Safari shows an empty box if it is asked for the next picture before it has drawn the last one
let mine=0,want=null;const D=()=>v.duration-.05,put=()=>{if(!v.duration)return;const t=r.value/1000*D();if(v.seeking){want=t;return}want=null;if(Math.abs(v.currentTime-t)>.01)v.currentTime=t};
// Safari empties the film for a moment while it jumps, so the last picture stays drawn underneath
const c=$('#pc'),keep=()=>{if(!v.videoWidth)return;if(c.width!=v.videoWidth){c.width=v.videoWidth;c.height=v.videoHeight}c.getContext('2d').drawImage(v,0,0)};v.addEventListener('pause',keep);
v.addEventListener('seeked',()=>{keep();if(want!==null)requestAnimationFrame(put)});
const take=()=>{if(mine)return;mine=1;v.pause();keep()};
r.addEventListener('input',()=>{take();put()});r.addEventListener('pointerdown',()=>{take();if(v.readyState<2)v.play().then(()=>{v.pause();put()}).catch(()=>0)});v.addEventListener('loadeddata',()=>{if(mine)put()});
// it builds itself once, so nobody misses the handle
if(!still){const sync=()=>{if(mine)return;if(v.duration)r.value=1000*Math.min(1,v.currentTime/D());if(!v.ended&&!done)requestAnimationFrame(sync)};
new IntersectionObserver(([e],o)=>{if(!e.isIntersecting||mine)return;o.disconnect();const go=()=>{if(!mine&&!done)v.play().then(()=>requestAnimationFrame(sync)).catch(()=>0)};setTimeout(go,500);v.addEventListener('loadeddata',go)},{threshold:.4}).observe(v)}else r.value=1000}
// whose ads
{const b=$$('.tabs button'),p=$$('.pair');b.forEach((x,i)=>{x.tabIndex=i?-1:0;x.onclick=()=>{b.forEach((y,k)=>{y.setAttribute('aria-selected',k==i);y.tabIndex=k==i?0:-1;p[k].hidden=k!=i})};x.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(!d)return;e.preventDefault();const n=b[(i+d+b.length)%b.length];n.click();n.focus()})});
addEventListener('load',()=>$$('.pair[hidden] img').forEach(x=>{new Image().src=x.src}))}
// a film with its sound on; the silent ones wait
{const d=$('#fd'),v=$('video',d);let was=[];$$('[data-play]').forEach(b=>b.onclick=()=>{was=$$('video[data-v]').filter(x=>!x.paused);was.forEach(x=>x.pause());v.src=b.dataset.play;v.poster=b.dataset.p;d.setAttribute('aria-label',b.dataset.t);d.showModal();v.play().catch(()=>0)});
d.addEventListener('close',()=>{v.pause();v.removeAttribute('src');v.load();was.forEach(x=>x.play().catch(()=>0))});$('button',d).onclick=()=>d.close();d.addEventListener('click',e=>{if(e.target==d)d.close()})}

// a phone saving its battery won't start films by itself: the first touch starts the ones on screen
if(!still)for(const t of['touchend','click'])addEventListener(t,()=>$$('video[data-v]').forEach(v=>{const r=v.getBoundingClientRect();if(v.paused&&!v.ended&&r.width&&r.bottom>0&&r.top<innerHeight)v.play().catch(()=>0)}),{passive:true});
