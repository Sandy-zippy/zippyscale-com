// The page after a booking. The landing page leaves the booking in sessionStorage as zs_booked: {id, start, name, site, tz}. Every value is optional; the page reads well without any of them.
const tell=n=>(window.dataLayer=window.dataLayer||[]).push({event:n});
// say when the call is, in the builder's own time zone (the one picked in the calendar, or else their device's), and count each booking once
{let b=null;try{b=JSON.parse(sessionStorage.getItem('zs_booked'))}catch(e){}
if(b&&typeof b=='object'){
const d=typeof b.start=='string'&&b.start?new Date(b.start):null,w=$('#when');
// their first name opens the headline; anything that doesn't look like a name is left out
let n=typeof b.name=='string'?b.name.trim().split(/\s+/)[0]:'';if(!/^\p{L}[\p{L}\p{M}'’-]{1,15}$/u.test(n))n='';if(n&&n==n.toLowerCase())n=n[0].toUpperCase()+n.slice(1);
if(n){const h=$('h1'),x=document.createElement('span'),t=document.createElement('b');x.className='w';t.textContent=n+',';x.append(t);h.prepend(x,' ')}
// their own website in "We Look At Your Work First"; a social profile or a typo keeps the normal words
const u=typeof b.site=='string'?b.site.trim().toLowerCase().replace(/^https?:\/\//,'').replace(/^www\./,'').split(/[\/?#]/)[0]:'',sw=$('#site');
if(sw&&u.length<41&&/^([a-z0-9]([a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/.test(u)&&!/(^|\.)(facebook|instagram|linkedin|houzz|google|yelp|tiktok|youtube|x|twitter|fb)\.[a-z.]+$/.test(u))sw.textContent=u;
if(d&&!isNaN(d)){let z={};if(typeof b.tz=='string'&&b.tz)try{new Intl.DateTimeFormat('en-US',{timeZone:b.tz});z={timeZone:b.tz}}catch(e){}
const day=d.toLocaleDateString('en-US',{...z,weekday:'long',month:'long',day:'numeric'}),at=d.toLocaleTimeString('en-US',{...z,hour:'numeric',minute:'2-digit'});
w.textContent='We’ll talk on '+day+' at '+at+' your time.';w.hidden=false}
if(b.id){const id=String(b.id);let seen=null;try{seen=localStorage.getItem('zs_booked_counted')}catch(e){}
if(seen!==id){tell('call_booked');try{localStorage.setItem('zs_booked_counted',id)}catch(e){}}}}}
// the one-minute video: a still picture until someone presses play
{const box=$('#film'),go=()=>{const old=$('video',box);if(old&&!old.ended){old.play().catch(()=>{});return see()}
box.replaceChildren();$('#hero').classList.add('on');const v=document.createElement('video');v.className='full';v.src='i/booked.mp4';v.poster='i/booked.jpg';v.controls=true;v.playsInline=true;v.setAttribute('aria-label','The one-minute video, with sound and captions');
box.append(v);v.play().catch(()=>{});v.focus({preventScroll:true});tell('booked_video_started');
let half;v.addEventListener('timeupdate',()=>{if(!half&&v.duration&&v.currentTime>v.duration/2){half=1;tell('booked_video_halfway')}});
v.addEventListener('ended',()=>{tell('booked_video_finished');if(document.fullscreenElement)document.exitFullscreen()});see()};
const see=()=>{const r=box.getBoundingClientRect();if(r.top<0||r.bottom>innerHeight)box.scrollIntoView({behavior:still?'auto':'smooth',block:'center'})};
$('.pl',box).addEventListener('click',go);$$('.wt,.wt2').forEach(b=>b.addEventListener('click',go))}
// low power mode refuses autoplay: start the sample ad at the first touch
addEventListener('touchend',()=>{if(!still)$$('video[data-v]').forEach(v=>{const r=v.getBoundingClientRect();if(v.paused&&r.bottom>0&&r.top<innerHeight)v.play().catch(()=>{})})},{once:true,passive:true});

// mark the last words of a headline
$$('[data-hl]').forEach(h=>$$('.w',h).slice(-h.dataset.hl).forEach(w=>w.classList.add('hl')));
