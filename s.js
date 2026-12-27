const $=(q,r=document)=>r.querySelector(q),$$=(q,r=document)=>[...r.querySelectorAll(q)],still=matchMedia('(prefers-reduced-motion:reduce)').matches;
// headings: split into words that punch in
$$('.sp').forEach(h=>{const t=h.textContent;h.setAttribute('aria-label',t);h.innerHTML=t.split(' ').map((w,i)=>`<span class="w" aria-hidden="true"><b style="--i:${i}">${w}</b></span>`).join(' ')});
$$('h1 .w b').forEach((b,i)=>b.style.setProperty('--i',i+2));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -14% 0px',threshold:.01});
$$('h1,.sp,.cut').forEach(x=>io.observe(x));
const pio=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('in',e.isIntersecting||e.boundingClientRect.top<0)),{rootMargin:'0px 0px -26% 0px'});$$('.fo>*').forEach(x=>pio.observe(x));
// a phone saving battery refuses to start films: the first touch starts them
const wait=new Set,go=v=>v.play().catch(e=>{if(e.name=='NotAllowedError')wait.add(v)}),wake=()=>{wait.forEach(v=>{const r=v.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)v.play().catch(()=>{})});wait.clear()};['touchend','click'].forEach(k=>addEventListener(k,wake,{passive:true}));
// phones get the phone version of the landing page
if(matchMedia('(max-width:640px)').matches){const v=$('.s-lp .bw video');v.dataset.s=v.dataset.p='z-lpm'}
// films: fetched when you are close, let go again when you are far past, smaller files where the phone can play them
const hv=document.createElement('video').canPlayType('video/mp4; codecs="hvc1.1.6.L123.B0"')=='probably',put=v=>{if(v.src||!v.dataset.s)return;v.src=(hv&&!v.dataset.no?'h/':'i/')+v.dataset.s+'.mp4'},drop=v=>{if(!v.dataset.s||!v.src||!v.paused)return;v.preload='none';v.removeAttribute('src');v.load()};
$$('video[data-s]').forEach(v=>{v.addEventListener('error',()=>{if(v.src&&!v.dataset.no){v.dataset.no=1;v.removeAttribute('src');put(v);if(!still&&(v.dataset.v||v.matches('.ds .on,.sc.on video')))go(v)}});
 new IntersectionObserver(([e])=>{if(e.isIntersecting){if(v.dataset.p&&!v.poster)v.poster='i/'+v.dataset.p+'.webp';put(v)}},{root:document,rootMargin:'1200px 0px'}).observe(v);new IntersectionObserver(([e])=>{if(!e.isIntersecting)drop(v)},{root:document,rootMargin:'3200px 0px'}).observe(v)});
// links inside the page always work, even inside a viewer
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const t=a.getAttribute('href')=='#top'?document.body:$(a.getAttribute('href'));if(!t)return;e.preventDefault();if(a.className=='skip'){$('#top').tabIndex=-1;$('#top').focus({preventScroll:true})}t.scrollIntoView({behavior:still?'auto':'smooth',block:'start'})});
// films: play only while you can see them
$$('video[data-v]').forEach(v=>{const k=v.dataset.v;if(still){put(v);v.preload='auto';v.addEventListener('loadeddata',()=>{if(k!='loop')v.currentTime=Math.max(0,v.duration-.05)});return}
 v.preload='none';let done=0;
 new IntersectionObserver(([e])=>{if(e.isIntersecting){if(k=='once'&&done)return;put(v);go(v)}else{v.pause();if(k=='once'&&e.intersectionRatio==0){done=0;if(v.currentTime)v.currentTime=0}}},{threshold:k=='once'?[0,.35]:0}).observe(v);
 new IntersectionObserver(([e],o)=>{if(e.isIntersecting){put(v);v.preload='auto'}},{root:document,rootMargin:'700px 0px'}).observe(v);
 if(k=='once'){v.addEventListener('ended',()=>done=1);(v.closest('a')||v).addEventListener('mouseenter',()=>{if(v.ended){v.currentTime=0;v.play()}})}
 if(k=='from')v.addEventListener('ended',()=>{v.currentTime=+v.dataset.from;v.play()})});
$('#hd').addEventListener('focusin',()=>$('#hd').classList.remove('h'));
// header hides going down, comes back going up
let ly=0;addEventListener('scroll',()=>{const y=scrollY,h=$('#hd');h.classList.toggle('s',y>80);h.classList.toggle('h',y>ly&&y>500);ly=y;},{passive:true});
// one film at a time: tabs, captions and a bar that fills as it plays
function reel(vs,bs,cs,go){let cur=-1,seen=0;const show=(i,user)=>{const first=cur<0;if(cur>=0&&cur!=i){const o=vs[cur];o.classList.remove('on');setTimeout(()=>o.classList.contains('on')||o.pause(),460)}cur=i;const v=vs[i];bs.forEach((b,k)=>{b.classList.toggle('on',k==i);b.style.setProperty('--p',0)});cs&&cs.forEach((c,k)=>c.classList.toggle('on',k==i));v.classList.add('on');go&&go(i);
 if(!first||still)put(v);v.preload='auto';const n=vs[(i+1)%vs.length];if(seen){put(n);n.preload='auto'}if(still){v.addEventListener('loadeddata',()=>v.currentTime=Math.max(0,v.duration-.05),{once:true});v.load();return}if(v.readyState)v.currentTime=0;if(seen)v.play().catch(e=>{if(e.name=="NotAllowedError")wait.add(v)})};
 vs.forEach((v,i)=>{v.addEventListener('timeupdate',()=>{if(i==cur&&v.duration)bs[i].style.setProperty('--p',v.currentTime/v.duration)});v.addEventListener('ended',()=>setTimeout(()=>{if(i==cur&&seen&&v.ended)show((i+1)%vs.length)},1500))});
 new IntersectionObserver(([e])=>{seen=e.isIntersecting;if(cur<0)return;const v=vs[cur];if(still)return;if(seen)put(v);seen?v.ended?show((cur+1)%vs.length):v.play().catch(()=>{}):v.pause()},{threshold:.25}).observe(vs[0].parentNode);show(0);return show}
// eight services, eight real pieces of work. Tall screens: the section holds still and scrolling moves through all eight. Very short screens: tap to open
{const li=$$('#fl li'),S=$$('#fs .sc'),fs=$('#fs'),fg=$('.fg'),fx=$('#fix'),tall=matchMedia('(min-height:560px)'),nar=matchMedia('(max-width:1000px)'),mq={get matches(){return nar.matches&&!tall.matches}},dots=document.createElement('p'),D=[7,14.5,17.6,8,7.5,8.2,8.5,8];let cur=-1,seen=0,t=0,last=0,hold=0;dots.className='fd';dots.setAttribute('aria-hidden','true');dots.innerHTML='<i></i>'.repeat(8);fg.insertBefore(dots,$('#fl'));const dt=$$('i',dots);
 li.forEach((l,i)=>{const a=document.createElement('a');a.className='btn k fgo';a.href='#talk';a.textContent='Fix This First';a.onclick=()=>{const m=$('#m');if(!m.value.trim()){m.value='Please fix this first: '+$('button',l).textContent+'. ';m.dispatchEvent(new Event('input'))}};l.append(a)});
 const off=i=>{S[i].classList.remove('on');$$('video',S[i]).forEach(v=>v.pause())},
 show=(i,u)=>{if(u)hold=1;if(i!=cur&&cur>=0)off(cur);cur=i;t=0;li.forEach((l,k)=>{l.classList.toggle('on',k==i);l.style.setProperty('--p',0);$('button',l).setAttribute('aria-expanded',k==i)});if(i<0){fs.hidden=true;return}
  if(mq.matches){fs.hidden=false;if(fs.parentNode!=li[i])$('.fgo',li[i]).before(fs)}
  const s=S[i];s.classList.remove('on');if(seen||still){s.offsetWidth;s.classList.add('on')}if(seen&&!still)$$('video',s).forEach(v=>{put(v);if(v.readyState)v.currentTime=0;v.play().catch(()=>{})});if(seen)$$('video',S[(i+1)%8]).forEach(v=>{put(v);v.preload='auto'})};
 const tick=n=>{if(!seen||mq.matches||cur<0)return;t+=Math.min(.1,(n-last)/1000);last=n;if(tall.matches)return;li[cur].style.setProperty('--p',Math.min(1,t/D[cur]));if(t>D[cur]*(hold?2:1)){hold=0;show((cur+1)%8)}requestAnimationFrame(tick)};
 const at=()=>{const b=fx.getBoundingClientRect();return[-b.top,b.height-$('.fp').offsetHeight]},step=()=>{if(!tall.matches)return;const[y,H]=at(),p=Math.min(7.999,Math.max(0,y/H*8)),i=p|0;$('#hd').classList.toggle('pn',y>-40&&y<H);if(i!=cur)show(i);li[i].style.setProperty('--p',p-i);dt.forEach((d,k)=>d.style.setProperty('--p',k<i?1:k>i?0:p-i))};
 const tap=(l,i)=>{if(tall.matches){const[y,H]=at();scrollBy({top:H*(i+.12)/8-y,behavior:'instant'});step();return}if(!mq.matches){show(i,1);return}const b=$('button',l),y=b.getBoundingClientRect().top;seen=1;show(i==cur?-1:i,1);scrollBy({top:b.getBoundingClientRect().top-y,behavior:'instant'});if(cur<0)return;const r=b.getBoundingClientRect().top;if(r<70||fs.getBoundingClientRect().bottom>innerHeight)scrollBy({top:r-74,behavior:still?'instant':'smooth'})};
 li.forEach((l,i)=>$('button',l).onclick=()=>tap(l,i));
 const fit=()=>{fx.classList.toggle('pin',tall.matches);fs.hidden=false;if(!mq.matches)fg.append(fs);show(cur<0?0:cur);step()};[nar,tall].forEach(m=>m.addEventListener('change',fit));fit();addEventListener('scroll',step,{passive:true});addEventListener('resize',step);
 new IntersectionObserver(([e])=>{if(e.isIntersecting==seen)return;seen=e.isIntersecting;if(still||cur<0)return;if(seen){show(cur);last=performance.now();requestAnimationFrame(tick)}else $$('video',S[cur]).forEach(v=>v.pause())},{threshold:.25}).observe(fs)}
// the letter unfolds as you reach it
{const F=$$('.fo'),m=[0,1,1];const un=()=>{let y=0;F.forEach((f,i)=>{if(i){const t=F[0].offsetTop+f.offsetTop-F[0].offsetTop+$('#pp').getBoundingClientRect().top,p=still?0:Math.min(1,Math.max(0,(t-y-innerHeight*.5)/(innerHeight*.42)));m[i]=Math.min(m[i],p)}f.style.setProperty('--f',m[i]);f.style.setProperty('--y',y);y+=f.offsetHeight*(1-Math.cos(m[i]*86*Math.PI/180))})};addEventListener('scroll',un,{passive:true});addEventListener('resize',un);un()}
// pick one
{const fg=$$('.rg figure'),cp=$$('.cap>div'),tb=$$('#tb button'),n=fg.length;let k=-1,tm,au=!still,sn=0;
 const go=(i,d=1)=>{i=(i+n)%n;if(i==k)return;fg.forEach((f,j)=>{if(j==i){f.style.transition='none';f.style.setProperty('--s',d);f.offsetWidth;f.style.transition='';f.classList.add('on')}else{if(j==k)f.style.setProperty('--s',-d);f.classList.remove('on')}cp[j].classList.toggle('on',j==i);tb[j].classList.toggle('on',j==i);tb[j].setAttribute('aria-pressed',j==i)});k=i},
 stop=()=>{au=false;clearInterval(tm)};go(0);$('#nx').onclick=()=>{stop();go(k+1)};$('#pv').onclick=()=>{stop();go(k-1,-1)};tb.forEach((b,i)=>b.onclick=()=>{stop();go(i,i<k?-1:1)});
 new IntersectionObserver(([e])=>{clearInterval(tm);if(e.isIntersecting&&au)tm=setInterval(()=>go(k+1),3600)},{threshold:.4}).observe($('#rg'));
 const rg=$('#rg');if(!still)rg.addEventListener('pointermove',e=>{const r=rg.getBoundingClientRect();rg.style.setProperty('--mx',((e.clientX-r.left)/r.width-.5)*2);rg.style.setProperty('--my',((e.clientY-r.top)/r.height-.5)*2)});
 new IntersectionObserver(([e],o)=>{if(e.isIntersecting){$$('.rg img').forEach(x=>x.loading='eager');o.disconnect()}},{root:document,rootMargin:'1600px 0px'}).observe(rg);let sx=null;rg.addEventListener('pointerdown',e=>sx=e.clientX);addEventListener('pointercancel',()=>sx=null);addEventListener('pointerup',e=>{if(sx!==null&&Math.abs(e.clientX-sx)>40){stop();e.clientX<sx?go(k+1):go(k-1,-1)}sx=null})}
// your place opens up as you fill in the form
{const im=$$('#sh img'),sg=$('#sg'),up=()=>{const c=['#n','#e','#m'].filter(q=>$(q).value.trim()).length;im.forEach((x,i)=>x.classList.toggle('on',i<=c));sg.classList.toggle('on',c>0);let w=($('#n').value.trim().split(/\s+/)[0]||'').replace(/[^\p{L}'’-]/gu,'').slice(0,14).toUpperCase();sg.textContent=w?w+(/S$/.test(w)?'’':'’S')+' PLACE':'YOUR PLACE';sg.style.fontSize='96px';try{const l=sg.getComputedTextLength();if(l>440)sg.style.fontSize=96*440/l+'px'}catch(e){}};['#n','#e','#m'].forEach(q=>$(q).addEventListener('input',up));up();window.lit=up;document.fonts&&document.fonts.ready.then(up)}
// questions: one open at a time
{const q=$$('#qo video');let qk=0,qs=0;const qp=()=>{q.forEach((x,i)=>{x.classList.toggle('on',i==qk);if(i!=qk)x.pause()});if(!qs)return;const v=q[qk];put(v);if(still){v.preload='auto';const e=()=>v.currentTime=Math.max(0,v.duration-.05);v.readyState?e():v.addEventListener('loadedmetadata',e,{once:true});return}if(v.readyState)v.currentTime=0;go(v)};qp();new IntersectionObserver(([e])=>{qs=e.isIntersecting;qs?qp():q[qk].pause()},{threshold:.2}).observe($('#qo'));$$('summary').forEach(s=>s.addEventListener('click',()=>{const y=s.getBoundingClientRect().top,t=performance.now();let stop=0;const end=()=>stop=1;addEventListener('wheel',end,{once:true,passive:true});addEventListener('touchmove',end,{once:true,passive:true});const f=n=>{if(stop)return;const d=s.getBoundingClientRect().top-y;if(Math.abs(d)>.5)scrollBy({top:d,behavior:'instant'});if(n-t<600)requestAnimationFrame(f)};requestAnimationFrame(f)}));$$('details').forEach((d,i)=>d.addEventListener('toggle',()=>{if(d.open){$$('details[open]').forEach(o=>o!=d&&(o.open=false));qk=i;qp()}}))}
// forms
(()=>{const m=$('#m'),L=['I run a dental office. Nobody new has called since spring.','I sell camping gear. People fill the cart, then vanish.','I coach realtors. I answer the same ten questions all day.'];let i=0,n=0,d=1,tm;
 if(still){m.placeholder=L[0];return}
 const tick=()=>{const s=L[i];n+=d;m.placeholder=s.slice(0,Math.max(0,n));let w=d>0?46:14;if(n>=s.length){d=-1;w=2200}else if(n<=0&&d<0){d=1;i=(i+1)%3;w=500}tm=setTimeout(tick,w)};
 new IntersectionObserver(([e])=>{clearTimeout(tm);if(e.isIntersecting)tick()}).observe(m);
 new IntersectionObserver(([e])=>$('#ft').classList.toggle('ftgo',e.isIntersecting)).observe($('#ft'))})();
const ok=v=>/^\S+@\S+\.\S+$/.test(v);
$('#pf').onsubmit=e=>{e.preventDefault();$('#e').value=$('#pe').value;lit();$('#talk').scrollIntoView();setTimeout(()=>$(ok($('#pe').value)?'#n':'#e').focus({preventScroll:true}),still?0:900)};
$('#f').onsubmit=e=>{e.preventDefault();const s=$('#st'),bad=(q,m)=>{s.textContent=m;$(q).setAttribute('aria-invalid','true');$(q).focus()};['#n','#e','#m'].forEach(q=>$(q).removeAttribute('aria-invalid'));if(!$('#n').value.trim())bad('#n','Add your name so we know who to answer.');else if(!ok($('#e').value))bad('#e','Check your email address. It needs an @ and a dot.');else if(!$('#m').value.trim())bad('#m','Tell us what you sell. One line is fine.');else{const b=$('.btn',e.target),q=new URLSearchParams(location.search),m=$('#m').value.trim();if(b.disabled)return;b.disabled=true;s.textContent='Sending...';fetch('https://script.google.com/macros/s/AKfycbyLzuJrbNa7VpGnHOCCiwYgd7RnqOrELo-kLaXbFMlncV179AR6rMhQxtR43Ud85LSpHA/exec',{method:'POST',body:JSON.stringify({fit:'home form',solo_or_team:'',transactions_12mo:'',city:'',ad_budget:'',lead_sources:[],property_types:[],reply_speed:'',mobile:'',brokerage:'',name:$('#n').value.trim(),email:$('#e').value.trim(),message:m,focus:m,utm_source:q.get('utm_source')||'',utm_medium:q.get('utm_medium')||'',utm_campaign:q.get('utm_campaign')||'',page_url:location.href,referrer:document.referrer,user_agent:navigator.userAgent})}).then(r=>r.json()).catch(()=>0).then(r=>{b.disabled=false;if(r&&r.ok){s.textContent='Got it. A person will read this and write back.';e.target.reset();lit()}else s.textContent='That didn’t go through. Please press send again.'})}};
dispatchEvent(new Event('scroll'));

// phone menu
{const h=$('#hd'),b=$('.mb');if(b){const t=o=>{h.classList.toggle('o',o);b.setAttribute('aria-expanded',o);b.textContent=o?'Close':'Menu';document.documentElement.style.overflow=o?'hidden':''};b.onclick=()=>t(!h.classList.contains('o'));$$('nav a',h).forEach(a=>a.addEventListener('click',()=>t(false)));addEventListener('keydown',e=>{if(e.key=='Escape'&&h.classList.contains('o')){t(false);b.focus()}});matchMedia('(min-width:901px)').addEventListener('change',()=>t(false))}}

// the movie: quiet until you ask for sound
{const w=$('#mv'),v=$('video',w),b=$('#mvb'),mq=matchMedia('(max-width:760px) and (max-aspect-ratio:1/1)');let snd=0,ok=0,alt=0;const set=()=>{const p=mq.matches?'film-p':'film',t=v.currentTime||0,was=ok&&!v.paused;v.poster='i/'+p+'.webp';if(ok){v.src=(hv&&!alt?'h/':'i/')+p+'.mp4';if(t)v.addEventListener('loadedmetadata',()=>v.currentTime=t,{once:true});if(was)v.play().catch(()=>ui())}};
 set();mq.addEventListener('change',set);new IntersectionObserver(([e],o)=>{if(e.isIntersecting&&!ok){ok=1;set();o.disconnect()}},{root:document,rootMargin:'600px 0px'}).observe(w);
 v.addEventListener('error',()=>{if(!alt&&v.src){alt=1;set();if(!still)v.play().catch(()=>{})}});const ui=()=>{w.classList.toggle('on',!!snd);w.classList.toggle('ps',v.paused);b.textContent=!snd?'Play With Sound':v.ended?'Watch It Again':v.paused?'Keep Playing':'Pause'};
 new IntersectionObserver(([e])=>{if(!e.isIntersecting)v.pause();else if(!still&&!snd)go(v)},{threshold:.3}).observe(w);
 b.onclick=w.onclick=()=>{if(!ok){ok=1;set()}if(!snd){snd=1;v.muted=false;v.loop=false;v.currentTime=0;v.play().catch(()=>{})}else if(v.paused){if(v.ended)v.currentTime=0;v.play().catch(()=>{})}else v.pause();ui()};['play','pause','ended'].forEach(k=>v.addEventListener(k,ui))}

// after you hit send: one, two, three, four, by itself, round and round while you can see it
{const L=$$('#nx4>li'),T=[5200,5200,5200,5200];let k=-1,tm,vis=new Set;if(still)L.forEach(l=>l.classList.add('go'));else{const next=()=>{clearTimeout(tm);if(!vis.size)return;let i=k;do i=(i+1)%4;while(!vis.has(i));L.forEach((l,n)=>l.classList.toggle('go',n==i));if(i==k){L[i].classList.remove('go');L[i].offsetWidth;L[i].classList.add('go')}k=i;tm=setTimeout(next,T[i])};
 L.forEach((l,i)=>new IntersectionObserver(([e])=>{const had=vis.size;e.isIntersecting?vis.add(i):vis.delete(i);if(!vis.size){clearTimeout(tm);k=-1}else if(!had||(k>=0&&!vis.has(k)))next()},{threshold:.45}).observe(l))}}
// little scenes run only while you can see them
$$('.c1x,.c2x,.br').forEach(x=>new IntersectionObserver(([e])=>x.classList.toggle('go',e.isIntersecting),{threshold:.3}).observe(x));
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

// landing page: the label under the page follows the scroll
{const v=$('.s-lp .bw video'),L=$$('.lpk span'),T=v.dataset.s=='z-lpm'?[0,4.2,9.8,11.4]:[0,4.1,9,10.4],f=()=>{const t=v.currentTime;let k=0;T.forEach((x,i)=>{if(t>=x)k=i});L.forEach((l,i)=>l.classList.toggle('on',i==k))};v.addEventListener('timeupdate',f);f()}
