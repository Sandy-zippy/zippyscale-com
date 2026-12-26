const $=(q,r=document)=>r.querySelector(q),$$=(q,r=document)=>[...r.querySelectorAll(q)],still=matchMedia('(prefers-reduced-motion:reduce)').matches;
// headings: split into words that punch in
$$('.sp').forEach(h=>{const t=h.textContent;h.setAttribute('aria-label',t);h.innerHTML=t.split(' ').map((w,i)=>`<span class="w" aria-hidden="true"><b style="--i:${i}">${w}</b></span>`).join(' ')});
$$('h1 .w b').forEach((b,i)=>b.style.setProperty('--i',i+2));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -14% 0px',threshold:.01});
$$('h1,.sp,.cut').forEach(x=>io.observe(x));
const pio=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('in',e.isIntersecting||e.boundingClientRect.top<0)),{rootMargin:'0px 0px -26% 0px'});$$('.fo>*').forEach(x=>pio.observe(x));
// films: play only while you can see them
$$('video[data-v]').forEach(v=>{const k=v.dataset.v;if(still){v.preload='auto';v.addEventListener('loadeddata',()=>{if(k!='loop')v.currentTime=Math.max(0,v.duration-.05)});return}
 v.preload='none';let done=0;
 new IntersectionObserver(([e])=>{if(e.isIntersecting){if(k=='once'&&done)return;v.play().catch(()=>{})}else{v.pause();if(k=='once'&&e.intersectionRatio==0){done=0;if(v.currentTime)v.currentTime=0}}},{threshold:k=='once'?[0,.35]:0}).observe(v);
 new IntersectionObserver(([e],o)=>{if(e.isIntersecting){v.preload='auto';o.disconnect()}},{root:document,rootMargin:'900px 0px'}).observe(v);
 if(k=='once'){v.addEventListener('ended',()=>done=1);(v.closest('a')||v).addEventListener('mouseenter',()=>{if(v.ended){v.currentTime=0;v.play()}})}
 if(k=='from')v.addEventListener('ended',()=>{v.currentTime=+v.dataset.from;v.play()})});
$('#hd').addEventListener('focusin',()=>$('#hd').classList.remove('h'));
// header hides going down, comes back going up
let ly=0;addEventListener('scroll',()=>{const y=scrollY,h=$('#hd');h.classList.toggle('s',y>80);h.classList.toggle('h',y>ly&&y>500);ly=y;},{passive:true});
// one film at a time: tabs, captions and a bar that fills as it plays
function reel(vs,bs,cs,go){let cur=-1,seen=0;const show=(i,user)=>{if(cur>=0&&cur!=i){const o=vs[cur];o.classList.remove('on');setTimeout(()=>o.classList.contains('on')||o.pause(),460)}cur=i;const v=vs[i];bs.forEach((b,k)=>{b.classList.toggle('on',k==i);b.style.setProperty('--p',0)});cs&&cs.forEach((c,k)=>c.classList.toggle('on',k==i));v.classList.add('on');go&&go(i);
 v.preload='auto';const n=vs[(i+1)%vs.length];if(seen)n.preload='auto';if(still){v.addEventListener('loadeddata',()=>v.currentTime=Math.max(0,v.duration-.05),{once:true});v.load();return}v.currentTime=0;if(seen)v.play().catch(()=>{})};
 vs.forEach((v,i)=>{v.addEventListener('timeupdate',()=>{if(i==cur&&v.duration)bs[i].style.setProperty('--p',v.currentTime/v.duration)});v.addEventListener('ended',()=>setTimeout(()=>{if(i==cur&&seen&&v.ended)show((i+1)%vs.length)},1500))});
 new IntersectionObserver(([e])=>{seen=e.isIntersecting;if(cur<0)return;const v=vs[cur];if(still)return;seen?v.ended?show((cur+1)%vs.length):v.play().catch(()=>{}):v.pause()},{threshold:.25}).observe(vs[0].parentNode);show(0);return show}
new IntersectionObserver(([e])=>$('#ft').classList.toggle('ftgo',e.isIntersecting)).observe($('#ft'));
// phone menu
{const h=$('#hd'),b=$('.mb');if(b){const t=o=>{h.classList.toggle('o',o);b.setAttribute('aria-expanded',o);b.textContent=o?'Close':'Menu';document.documentElement.style.overflow=o?'hidden':''};b.onclick=()=>t(!h.classList.contains('o'));$$('nav a',h).forEach(a=>a.addEventListener('click',()=>t(false)));addEventListener('keydown',e=>{if(e.key=='Escape'&&h.classList.contains('o')){t(false);b.focus()}});matchMedia('(min-width:901px)').addEventListener('change',()=>t(false))}}

// projects menu
(()=>{const h=document.getElementById('hd'),j=h&&h.querySelector('.nv-pj'),b=j&&j.querySelector('.nv-pb');if(!b)return;const wide=matchMedia('(min-width:901px)'),mouse=matchMedia('(hover:hover)');let w,at=0;
const t=o=>{clearTimeout(w);if(o&&!h.classList.contains('nv-o'))at=Date.now();h.classList.toggle('nv-o',o);b.setAttribute('aria-expanded',o)};
b.addEventListener('click',()=>t(!h.classList.contains('nv-o')||Date.now()-at<400));
j.addEventListener('pointerenter',e=>{if(wide.matches&&mouse.matches&&e.pointerType=='mouse'){clearTimeout(w);w=setTimeout(()=>t(true),90)}});
j.addEventListener('pointerleave',e=>{if(e.pointerType=='mouse'){clearTimeout(w);w=setTimeout(()=>t(false),260)}});
j.addEventListener('focusout',e=>{if(e.relatedTarget&&!j.contains(e.relatedTarget))t(false)});
addEventListener('keydown',e=>{if(e.key=='Escape'&&h.classList.contains('nv-o')){t(false);b.focus()}});
document.addEventListener('pointerdown',e=>{if(!h.contains(e.target))t(false)});
let y=scrollY;addEventListener('scroll',()=>{if(h.classList.contains('nv-o')&&Math.abs(scrollY-y)>160)t(false);if(!h.classList.contains('nv-o'))y=scrollY},{passive:true});
wide.addEventListener('change',()=>t(false));j.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>t(false)))})();
