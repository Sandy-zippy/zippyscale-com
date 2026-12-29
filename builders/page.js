// each booking step, ready for the ad and analytics tags
const tell=n=>(window.dataLayer=window.dataLayer||[]).push({event:n});
// one button on screen at a time: the top one steps aside when another is in view
{const hb=$$('.hb,.stk'),seen=new Set();const o=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?seen.add(e.target):seen.delete(e.target));hb.forEach(x=>x.classList.toggle('off',seen.size>0))});$$('main .btn,#f,#cal,#ft').forEach(b=>o.observe(b))}
// the form: two taps, then where to send it
{const f=$('#f'),fs=$$('fieldset',f),pg=$('.pg b'),bk=$('.bk'),st=$('#st');let at=0;
const go=(n,foc)=>{if(n==1&&!at)tell('form_started');at=n;fs.forEach((x,k)=>x.hidden=k!=n);pg.textContent=n+1;bk.hidden=!n;st.textContent='';if(foc){const i=$('input:checked',fs[n])||$('input',fs[n]);i.focus({preventScroll:true})}};
fs.forEach((x,k)=>k<2&&$$('label',x).forEach(l=>l.addEventListener('click',()=>setTimeout(()=>{if(at==k&&$('input',l).checked)go(k+1,1)},180))));
$$('input[type=radio]',f).forEach(r=>r.addEventListener('keydown',e=>{if(e.key=='Enter'){e.preventDefault();if(!r.checked)r.checked=true;go(at+1,1)}}));
bk.addEventListener('click',()=>go(at-1,1));
const lead=d=>{const q=new URLSearchParams(location.search),u=k=>q.get('utm_'+k)||'';return{fit:'yes',solo_or_team:'',transactions_12mo:'',city:'Home builder page: '+d.fit,ad_budget:'',lead_sources:[],focus:d.fit+', typical job '+d.stage,property_types:[d.fit],reply_speed:'',name:d.name,email:d.email,mobile:d.mobile,brokerage:d.website,website:d.website,message:'Typical job '+d.stage,utm_source:u('source'),utm_medium:u('medium'),utm_campaign:[u('campaign'),u('content')].filter(Boolean).join(' / '),page_url:location.href,referrer:document.referrer,user_agent:''}};
const book=()=>$('#cal').scrollIntoView({behavior:still?'auto':'smooth'});
const bad=(x,t)=>{st.textContent=t;x.classList.add('bad');x.setAttribute('aria-invalid','true');x.focus()};
$$('.fi input',f).forEach(x=>x.addEventListener('input',()=>{x.classList.remove('bad');x.removeAttribute('aria-invalid');st.textContent=''}));
f.addEventListener('submit',e=>{e.preventDefault();if(at<2){if($('input:checked',fs[at]))go(at+1,1);return}
if(!$('#n').value.trim())return bad($('#n'),'Add your name so we know who to ask for.');if(!/^\S+@\S+\.\S+$/.test($('#e').value.trim()))return bad($('#e'),'Check your email address. It needs an @ and a dot.');if($('#ph').value.replace(/\D/g,'').length<10)return bad($('#ph'),'Add a phone number with the area code.');
const done=t=>{fs[2].hidden=true;bk.hidden=true;$('.pg').textContent='Done';st.textContent=t;book()},to=f.dataset.to;if(!to)return done('This is a preview, so nothing was sent. Pick a time below.');if($('#hq').value)return done('Got it. Now pick a time below.');if(f.dataset.busy)return;f.dataset.busy=1;const b=$('.btn',f);b.disabled=true;st.textContent='Sending…';
fetch(to,{method:'POST',body:JSON.stringify(lead(Object.fromEntries(new FormData(f))))}).then(r=>r.ok?r.json():0).then(r=>{if(!r||!r.ok)throw 0;tell('form_sent');dispatchEvent(new CustomEvent('lead',{detail:{...($('#w').value.trim()&&{website:$('#w').value.trim()}),name:$('#n').value.trim(),email:$('#e').value.trim(),attendeePhoneNumber:(d=>d.length==10?'+1'+d:'+'+d)($('#ph').value.replace(/\D/g,''))}}));done(`Got it, ${$('#n').value.trim().split(/\s+/)[0]}. Now pick a time below.`)}).catch(()=>{st.textContent='That didn’t go through. Your answers are still here, so try once more.'}).finally(()=>{b.disabled=false;delete f.dataset.busy})})}
// low power mode refuses autoplay: start what is on screen at the first touch
addEventListener('touchend',()=>{if(!still)$$('video').forEach(v=>{const r=v.getBoundingClientRect();if(v.paused&&r.width&&r.bottom>0&&r.top<innerHeight)v.play().catch(()=>{})})},{once:true,passive:true});

// the booking calendar loads when you get near it.
// Cal.com (data-calcom) tells us when a booking finishes; Google's calendar (data-cal) can't, so it is only the backup
{const b=$('#calbox'),f=$('#f'),c=f.dataset.cal,cc=f.dataset.calcom,NS='builders';let near=0,who={},gone=0,tz='';try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch(x){}
const iso=t=>{t=String(t||'');return /T.*(Z|[+-]\d\d:?\d\d)$/.test(t)&&!isNaN(Date.parse(t))?new Date(t).toISOString():''};
const google=()=>{b.replaceChildren();const i=document.createElement('iframe');i.title='Pick a time for your call';i.src=c;b.append(i)};
const booked=e=>{if(gone)return;gone=1;const d=e&&e.detail&&e.detail.data||{},k=d.booking||{},q=k.responses||{},s=(a,b)=>String(a||(typeof b=='string'?b:'')).trim().slice(0,120);
try{sessionStorage.setItem('zs_booked',JSON.stringify({id:String(d.uid||k.uid||Date.now()),start:iso(d.startTime)||iso(k.startTime)||iso(d.date),tz:s((k.attendees||[])[0]&&k.attendees[0].timeZone,'')||tz,name:s(who.name,q.name),site:s(who.website,q.website)}))}catch(x){}
location.assign('booked/')};
const show=()=>{if(!cc)return google();
if(!window.Cal){
// Cal.com's own loader, as on /realtors/, plus onerror
((C,A,L)=>{const p=(a,ar)=>a.q.push(ar),d=C.document;C.Cal=C.Cal||function(){const cal=C.Cal,ar=arguments;if(!cal.loaded){cal.ns={};cal.q=cal.q||[];const s=d.createElement('script');s.src=A;s.onerror=google;d.head.appendChild(s);cal.loaded=true}if(ar[0]===L){const api=function(){p(api,arguments)},n=ar[1];api.q=api.q||[];if(typeof n==='string'){cal.ns[n]=cal.ns[n]||api;p(cal.ns[n],ar);p(cal,['initNamespace',n])}else p(cal,ar);return}p(cal,ar)}})(window,'https://app.cal.com/embed/embed.js','init');
Cal('init',NS,{origin:'https://app.cal.com'});Cal.ns[NS]('ui',{theme:'light',layout:'month_view',hideEventTypeDetails:true,cssVarsPerTheme:{light:{'cal-brand':'#0A0A0A'}}});['bookingSuccessfulV2','bookingSuccessful'].forEach(a=>Cal.ns[NS]('on',{action:a,callback:booked}))}
const t=document.createElement('div');t.id='calin';b.replaceChildren(t);Cal.ns[NS]('inline',{elementOrSelector:'#calin',calLink:cc,config:{layout:'month_view',theme:'light',...(tz&&{'cal.tz':tz}),...who}})};
if(c||cc)new IntersectionObserver(([e],o)=>{if(!e.isIntersecting)return;o.disconnect();near=1;tell('calendar_loaded');show()},{rootMargin:'900px 0px'}).observe(b);
// once the form is sent, the calendar already knows their name, email, mobile and website
addEventListener('lead',e=>{who=e.detail;if(near&&cc)show()})}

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

// the sales video: a silent moving cover, then the film with sound when they press play
{const box=$('#film'),go=()=>{const old=$('video',box),v=document.createElement('video');v.className='full';v.src='i/film.mp4';v.poster='i/film.jpg';v.controls=true;v.playsInline=true;v.setAttribute('aria-label','The sales video, with sound and captions');
old.pause();old.remove();$('.pl',box)?.remove();$('.vend',box)?.remove();box.prepend(v);v.play().catch(()=>{});v.focus({preventScroll:true});tell('video_started');
let half;v.addEventListener('timeupdate',()=>{if(!half&&v.duration&&v.currentTime>v.duration/2){half=1;tell('video_halfway')}});
v.addEventListener('ended',()=>{tell('video_finished');if(document.fullscreenElement)document.exitFullscreen();const e=document.createElement('div');e.className='vend';e.innerHTML='<a class="btn" href="#start">Book A Free Call</a><button type="button">Watch Again</button>';box.append(e);$('button',e).addEventListener('click',go)});
const r=box.getBoundingClientRect();if(r.top<0||r.bottom>innerHeight)box.scrollIntoView({behavior:still?'auto':'smooth',block:'center'})};
$('.pl',box).addEventListener('click',go);$('.wt').addEventListener('click',go)}
