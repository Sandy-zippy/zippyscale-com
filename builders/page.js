// each booking step, ready for the ad and analytics tags
const tell=n=>(window.dataLayer=window.dataLayer||[]).push({event:n});
// one button on screen at a time: the top one steps aside when another is in view
{const hb=$$('.hb,.stk'),seen=new Set();const o=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?seen.add(e.target):seen.delete(e.target));hb.forEach(x=>x.classList.toggle('off',seen.size>0))});$$('main .btn,#f,#ft').forEach(b=>o.observe(b))}
// low power mode refuses autoplay: start what is on screen at the first touch
addEventListener('touchend',()=>{if(!still)$$('video').forEach(v=>{const r=v.getBoundingClientRect();if(v.paused&&r.width&&r.bottom>0&&r.top<innerHeight)v.play().catch(()=>{})})},{once:true,passive:true});

// drag to build: a floor plan becomes a home
{const c=$('#cv'),x=c.getContext('2d'),r=$('#rg'),N=44,im=[];let on=0,hand=0;
const draw=()=>{let k=+r.value;while(k&&!(im[k]&&im[k].complete&&im[k].naturalWidth))k--;const m=im[k];if(m&&m.complete&&m.naturalWidth)x.drawImage(m,0,0,1120,630)};
const load=()=>{for(let k=0;k<N;k++){const m=new Image;m.onload=draw;m.src=`i/f/${String(k).padStart(2,'0')}.webp`;im[k]=m}};
new IntersectionObserver(([e],o)=>{if(e.isIntersecting){o.disconnect();load()}},{root:document,rootMargin:'1200px 0px'}).observe(c);
r.addEventListener('input',()=>{hand=1;draw()});r.addEventListener('pointerdown',()=>hand=1);
// it builds itself once, then it's yours
new IntersectionObserver(([e],o)=>{if(!e.isIntersecting||on)return;on=1;o.disconnect();if(still){r.value=N-1;draw();return}const t0=performance.now()+500,f=t=>{if(hand)return;const p=Math.min(1,Math.max(0,(t-t0)/3600));r.value=Math.round((N-1)*p);draw();if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)},{threshold:.5}).observe(c);
let d=null;c.addEventListener('pointerdown',e=>{d=[e.clientX,+r.value];hand=1;c.setPointerCapture(e.pointerId)});c.addEventListener('pointermove',e=>{if(d){r.value=d[1]+(e.clientX-d[0])/c.clientWidth*N*1.2;draw()}});['pointerup','pointercancel'].forEach(k=>c.addEventListener(k,()=>d=null))}
{const L=$$('.dz li');if(L.length){const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)L.forEach(l=>l.classList.toggle('on',l===e.target.parentNode))}),{rootMargin:'-49% 0px -49% 0px'});L.forEach(l=>o.observe(l.lastElementChild))}}
// scenes start when you reach them
$$('.qs,.ch,.yr2,.v3,.tr').forEach(x=>{const w=x.matches('.v3')?x.parentNode:x;if(still)return;w.classList.add('wait5');new IntersectionObserver(([e],o)=>{if(e.isIntersecting){w.classList.remove('wait5');o.disconnect()}},{threshold:.35}).observe(x)});
{const w=$('.wall');if(w)new IntersectionObserver(([e])=>w.classList.toggle('in',e.isIntersecting)).observe(w)}

// the twin with sound: only loads and plays when they ask
{const d=$('#twd'),b=$('#hear');if(d&&d.showModal)b.addEventListener('click',()=>{const v=document.createElement('video');v.src='i/twin-talk.mp4';v.poster='i/twin-talk.jpg';v.controls=true;v.playsInline=true;v.width=720;v.height=1280;v.setAttribute('aria-label','The made-up builder talks in a framed house, a kitchen and a shower. His words show on screen.');
d.prepend(v);d.showModal();document.documentElement.style.overflow='hidden';$$('.twn figure video').forEach(x=>x.pause());v.play().catch(()=>{});tell('twin_played')});else if(b)b.hidden=true;
d&&d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}});
d&&d.addEventListener('close',()=>{$('video',d)?.remove();document.documentElement.style.overflow='';if(!still)$$('.twn figure video').forEach(x=>{if(x.offsetWidth)x.play().catch(()=>{})})})}

// the sales video: a silent moving cover, then the film with sound when they press play
{const box=$('#film'),go=()=>{const old=$('video',box),v=document.createElement('video');v.className='full';v.src='i/film.mp4';v.poster='i/film.jpg';v.controls=true;v.playsInline=true;v.setAttribute('aria-label','The sales video, with sound and captions');
old.pause();old.remove();$('.pl',box)?.remove();$('.vend',box)?.remove();box.prepend(v);v.play().catch(()=>{});v.focus({preventScroll:true});tell('video_started');
let half;v.addEventListener('timeupdate',()=>{if(!half&&v.duration&&v.currentTime>v.duration/2){half=1;tell('video_halfway')}});
v.addEventListener('ended',()=>{tell('video_finished');if(document.fullscreenElement)document.exitFullscreen();const e=document.createElement('div');e.className='vend';e.innerHTML='<a class="btn" href="#start">See What We’d Make For You</a><button type="button">Watch Again</button>';box.append(e);$('button',e).addEventListener('click',go)});
const r=box.getBoundingClientRect();if(r.top<0||r.bottom>innerHeight)box.scrollIntoView({behavior:still?'auto':'smooth',block:'center'})};
$('.pl',box).addEventListener('click',go);$('.wt').addEventListener('click',go)}
