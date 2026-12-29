// The page after a booking. The landing page leaves the booking in sessionStorage as zs_booked: {id, start, name}.
const tell=n=>(window.dataLayer=window.dataLayer||[]).push({event:n});
// say when the call is, in the visitor's own time zone, and count each booking once
{let b=null;try{b=JSON.parse(sessionStorage.getItem('zs_booked'))}catch(e){}
if(b&&typeof b=='object'){
const d=typeof b.start=='string'&&b.start?new Date(b.start):null,w=$('#when');
if(d&&!isNaN(d)){const n=typeof b.name=='string'?b.name.trim().split(/\s+/)[0].slice(0,24):'';
const day=d.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'}),at=d.toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit',timeZoneName:'short'});
w.textContent=(n?n+', we’ll':'We’ll')+' talk on '+day+' at '+at+'.';w.hidden=false}
if(b.id){const id=String(b.id);let seen=null;try{seen=localStorage.getItem('zs_booked_counted')}catch(e){}
if(seen!==id){tell('call_booked');try{localStorage.setItem('zs_booked_counted',id)}catch(e){}}}}}
// the one-minute video: a still picture until someone presses play
{const box=$('#film'),go=()=>{const old=$('video',box);if(old&&!old.ended){old.play().catch(()=>{});return see()}
box.replaceChildren();const v=document.createElement('video');v.className='full';v.src='i/booked.mp4';v.poster='i/booked.jpg';v.controls=true;v.playsInline=true;v.setAttribute('aria-label','The one-minute video, with sound and captions');
box.append(v);v.play().catch(()=>{});v.focus({preventScroll:true});tell('booked_video_started');
let half;v.addEventListener('timeupdate',()=>{if(!half&&v.duration&&v.currentTime>v.duration/2){half=1;tell('booked_video_halfway')}});
v.addEventListener('ended',()=>{tell('booked_video_finished');if(document.fullscreenElement)document.exitFullscreen()});see()};
const see=()=>{const r=box.getBoundingClientRect();if(r.top<0||r.bottom>innerHeight)box.scrollIntoView({behavior:still?'auto':'smooth',block:'center'})};
$('.pl',box).addEventListener('click',go);$$('.wt,.wt2').forEach(b=>b.addEventListener('click',go))}
// low power mode refuses autoplay: start the sample ad at the first touch
addEventListener('touchend',()=>{if(!still)$$('video[data-v]').forEach(v=>{const r=v.getBoundingClientRect();if(v.paused&&r.bottom>0&&r.top<innerHeight)v.play().catch(()=>{})})},{once:true,passive:true});

// mark the last words of a headline
$$('[data-hl]').forEach(h=>$$('.w',h).slice(-h.dataset.hl).forEach(w=>w.classList.add('hl')));
