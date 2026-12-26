// the board: slats turn from what they say to what they mean
{const Q=[['Just a little off the top.','Last time went badly.'],['Do I need to book?','I’d rather not call.'],['How long is the wait?','I’m on my lunch break.'],['Same as last time.','Don’t make me explain it.']];
const bd=$('.bd'),sl=$('.sl'),bl=$('#bl');let n=0,k=0,deg=0,side=0,see=0,tm;
const txt=(m,q)=>`<small>${m?'What they mean':'What they say'}</small>${m?Q[q][1]:'“'+Q[q][0]+'”'}`;
const put=(f,m,q)=>$$(':scope>span',sl).forEach(s=>{const i=s.children[f];i.className=m?'m':'';i.firstChild.innerHTML='<span class="z">'+txt(m,q)+'</span>'});
const build=()=>{n=innerWidth<641?7:innerWidth<1000?11:16;sl.style.setProperty('--n',n);sl.innerHTML=Array.from({length:n},(_,i)=>`<span style="--i:${i}"><i><em></em></i><i><em></em></i></span>`).join('');deg=0;side=0;put(0,k%2,k>>1)};
const turn=()=>{k=(k+1)%(Q.length*2);side^=1;put(side,k%2,k>>1);deg+=180;$$(':scope>span',sl).forEach(s=>s.style.transform=`rotateY(${-deg}deg)`);bl.textContent=(k%2?'What they mean: ':'What they say: ')+Q[k>>1][k%2]};
const q=()=>{clearTimeout(tm);if(see&&!still)tm=setTimeout(()=>{turn();q()},k%2?3400:2300)};
build();let w0=innerWidth;addEventListener('resize',()=>{if(innerWidth!=w0){w0=innerWidth;build()}});
bd.onclick=()=>{bl.setAttribute('aria-live','polite');turn();q()};new IntersectionObserver(([e])=>{see=e.isIntersecting;q()},{threshold:.35}).observe(bd)}
// nine signs come off as you scroll
{const s=$('#nine'),v=$('#shv');let want=0,cur=0,on=0;const f=()=>{if(!on)return;cur+=(want-cur)*.22;if(v.readyState>1&&!v.seeking&&Math.abs(v.currentTime-cur)>.02)v.currentTime=cur;s.classList.toggle('e',v.readyState>1?cur>v.duration-.1:want>4.2);requestAnimationFrame(f)};
const m=()=>{const r=s.getBoundingClientRect(),p=Math.max(0,Math.min(1,(-r.top+innerHeight*.12)/(r.height-innerHeight*1.02)));want=p*Math.max(0,(v.duration||5)-.06);s.classList.toggle('d',p>.86)};
if(still){v.addEventListener('loadedmetadata',()=>v.currentTime=v.duration-.06);s.classList.add('d','e')}else{addEventListener('scroll',m,{passive:true});v.addEventListener('loadedmetadata',m);new IntersectionObserver(([e])=>{const o=on;on=e.isIntersecting;if(on&&!o){m();f()}}).observe(s);
// phones only draw a paused film once it has been played, so play it for a blink each time it loads
let ok=0;v.addEventListener('emptied',()=>{ok=0});const prime=()=>{if(ok||!v.getAttribute('src'))return;v.play().then(()=>{ok=1;v.pause()}).catch(()=>{})};
new IntersectionObserver(e=>e[0].isIntersecting&&prime(),{root:document,rootMargin:'600px 0px'}).observe(s);v.addEventListener('loadedmetadata',prime);addEventListener('touchend',prime,{passive:true})}}
// low battery mode refuses to play films until you tap: any tap starts the ones you can see
if(!still){const wake=()=>$$('video[data-v=loop],video[data-v=from]').forEach(v=>{const r=v.getBoundingClientRect();if(v.paused&&!v.ended&&v.getAttribute('src')&&r.top<innerHeight&&r.bottom>0)v.play().catch(()=>{})});addEventListener('click',wake);addEventListener('touchend',wake,{passive:true})}
// links inside the page scroll, even inside a viewer
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]'),t=a&&$(a.getAttribute('href'));if(!t)return;e.preventDefault();t.scrollIntoView({behavior:still?'instant':'smooth',block:'start'})});
// the scale: sways until you pick, then the customers climb on
{const s=$('#pick'),v=$('#scv'),a=$('.an'),t1=$('#an'),t2=$('#an2'),ag=$('#ag'),HOLD=2;let go=0,see=0;
const say=(x,y,b)=>{t1.textContent=x;t2.textContent=y;ag.hidden=!b;a.classList.remove('p');void a.offsetWidth;a.classList.add('p')};
const loop=()=>{if(!go&&v.currentTime>=HOLD-.05)v.currentTime=0;if(see&&!v.paused)requestAnimationFrame(loop)};v.addEventListener('play',loop);
new IntersectionObserver(([e])=>{see=e.isIntersecting;if(still)return;see?(go&&v.ended)||v.play().catch(()=>{}):v.pause()},{threshold:.2}).observe($('.fm',s));
const R={a:['You’re not the only one.','That’s why we ask the customers.'],b:['Good eye.','We’d still ask. Your customers don’t always agree with us either.']};
$$('.pk',s).forEach(b=>b.onclick=()=>{go=1;s.classList.add('go');if(s.getBoundingClientRect().top<30)s.scrollIntoView({behavior:still?'instant':'smooth'});t1.textContent='Let’s ask them.';t2.textContent='Here they come.';const end=()=>say(...R[b.dataset.p],1);v.onended=end;if(still){v.currentTime=v.duration-.05;end();return}v.currentTime=HOLD;v.play().catch(end)});
ag.onclick=()=>{go=0;s.classList.remove('go');ag.hidden=true;t1.textContent=t2.textContent='';v.onended=null;v.currentTime=0;if(!still)v.play()}}
// marble run: the step lights up as the ball gets there
{const v=$('#run video'),L=$$('#run li'),T=[.72,2.04,3.36,5.8];const f=t=>L.forEach((l,i)=>l.classList.toggle('on',t>=T[i]&&t<(T[i+1]||7.5)));const k=()=>{f(v.currentTime);if(!v.paused)requestAnimationFrame(k)};v.addEventListener('play',k);v.addEventListener('seeked',()=>f(v.currentTime));if(still)f(7)}
// switches: the first three stay on, the others flick straight back
{const o=$$('.on i'),n=$$('.of i');let tm;new IntersectionObserver(([e])=>{clearInterval(tm);if(!e.isIntersecting){o.forEach(x=>x.classList.remove('x'));return}o.forEach((x,i)=>setTimeout(()=>x.classList.add('x'),200+i*220));if(still)return;let k=0;const g=()=>{const x=n[k++%3];x.classList.add('x');setTimeout(()=>x.classList.remove('x'),900)};setTimeout(g,1000);tm=setInterval(g,2300)},{threshold:.4}).observe($('.sw'))}
// real work: each picture swings down like a shop sign
if(!still)$$('.cd').forEach(c=>{c.classList.add('hg');new IntersectionObserver(([e],o)=>{if(e.isIntersecting){o.disconnect();c.classList.replace('hg','v')}},{threshold:.25}).observe(c)});
// the ring: one fight, then the winner keeps bouncing. leave and come back for the rematch
{const v=$('#ring video');new IntersectionObserver(([e])=>{if(!e.isIntersecting)v.currentTime=0}).observe(v)}
// real searches, typed one after another
{const q=$('#gq'),l=$('#gl'),S=['dental office contractors near me','clinic entrance design','dental clinic design layout','dental office renovation','dental office waiting area'];let n=0,on=0;
const add=t=>{const e=document.createElement('li');e.textContent=t;l.prepend(e);while(l.children.length>4)l.lastChild.remove()};
if(still)S.slice(1).forEach(add);else{const w=ms=>new Promise(r=>setTimeout(r,ms));const go=async()=>{for(;;){if(!on){await w(400);continue}const t=S[n++%S.length];for(let i=1;i<=t.length;i++){q.textContent=t.slice(0,i);await w(48)}await w(900);add(t);q.textContent='';await w(350)}};new IntersectionObserver(e=>on=e[0].isIntersecting).observe(q.parentNode);S.slice(2).forEach(add);go()}}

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
