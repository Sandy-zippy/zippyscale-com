// real ads drift past the page they lead to; a second copy of each row closes the loop
{const p=$('#pa');if(!still)$$('.ac',p).forEach(a=>{const d=a.firstElementChild;[...d.children].forEach(x=>{const c=x.cloneNode();c.alt='';c.setAttribute('aria-hidden','true');d.append(c)});a.classList.add('two')});
 new IntersectionObserver(([e])=>p.classList.toggle('off',!e.isIntersecting)).observe(p)}

// the launch film: the part on screen lights up beside it; tap a part to jump there
{const v=$('#lf'),L=$$('#rc li');let cur=-1;const B=L.map(l=>{const b=$('button',l);return[b,+b.dataset.a,+b.dataset.b,l]});
 const show=()=>{const t=v.currentTime;B.forEach(([b,a,z,l],i)=>{const on=t>=a&&t<z;if(on&&cur!=i){cur=i;B.forEach(x=>{x[3].classList.toggle('on',x==B[i]);x[0].setAttribute('aria-pressed',x==B[i])})}b.style.setProperty('--p',on?((t-a)/(z-a)).toFixed(3):0)})};
 const tick=()=>{show();if(!v.paused)requestAnimationFrame(tick)};v.addEventListener('play',tick);v.addEventListener('seeked',show);show();
 let armed=0;new IntersectionObserver(([e],o)=>{if(e.isIntersecting){v.preload='auto';o.disconnect()}},{root:document,rootMargin:'900px 0px'}).observe(v);
 new IntersectionObserver(([e])=>{armed=e.isIntersecting;if(still)return;if(armed&&!$('#lb').open)v.play().catch(()=>{});else v.pause()},{threshold:.25}).observe(v);
 B.forEach(([b,a])=>b.addEventListener('click',()=>{v.preload='auto';const go=()=>{v.currentTime=a+.05;if(!still)v.play().catch(()=>{})};v.readyState?go():(v.addEventListener('loadedmetadata',go,{once:true}),v.load());const r=v.getBoundingClientRect();if(r.top<0||r.top>innerHeight*.7)scrollTo({top:scrollY+r.top-90,behavior:still?'auto':'smooth'})}))}
// take a piece off the fridge to see it properly
{const d=$('#lb'),m=$('#lbm');let from;$$('.dr').forEach(x=>{new MutationObserver(()=>{if(x.classList.contains('in'))setTimeout(()=>x.classList.add('ok'),900)}).observe(x,{attributes:true})});
 $$('.dr button').forEach(b=>{b.setAttribute('aria-haspopup','dialog');b.addEventListener('click',()=>{from=b;const c=b.firstElementChild.cloneNode();c.removeAttribute('loading');c.removeAttribute('width');c.removeAttribute('height');m.replaceChildren(c);if(c.tagName=='VIDEO'){c.muted=true;c.controls=still;if(!still)c.play().catch(()=>{})}$('#lbt').textContent=b.dataset.t;$('#lbp').textContent=b.dataset.x;d.showModal()})});
 $('#lw').addEventListener('click',e=>{from=e.currentTarget;const c=document.createElement('video'),l=$('#lf');l.pause();c.src='i/w-whole.mp4';c.poster='i/w-launch.webp';c.controls=true;c.playsInline=true;c.setAttribute('aria-label','The whole launch film, with sound');m.replaceChildren(c);$('#lbt').textContent=from.dataset.t;$('#lbp').textContent=from.dataset.x;d.classList.add('wide');$('.btn',d).textContent='Close';d.showModal();c.play().catch(()=>{})});
 const x=()=>{d.close()};$('.btn',d).onclick=x;d.addEventListener('click',e=>{if(e.target==d)x()});d.addEventListener('close',()=>{m.replaceChildren();if(d.classList.contains('wide')){d.classList.remove('wide');$('.btn',d).textContent='Put It Back';if(!still)$('#lf').play().catch(()=>{})}from&&from.focus()})}

// iPhone low power mode refuses autoplay: start whatever is on screen at the first touch
addEventListener('touchend',()=>{if(!still)$$('video[data-v]').forEach(v=>{const r=v.getBoundingClientRect();if(v.paused&&!v.ended&&r.bottom>0&&r.top<innerHeight)v.play().catch(()=>{})})},{once:true,passive:true});

// some phones blink a film out as it starts or loops: keep its first picture behind it
$$('video[poster]').forEach(v=>v.style.background=`url("${v.getAttribute('poster')}") ${getComputedStyle(v).objectPosition}/cover no-repeat`);
