// top film: set after the first paint, so no browser leaves it blank
// one button on screen at a time: the top one steps aside when another is in view
{const hb=$('.hb'),seen=new Set();const o=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?seen.add(e.target):seen.delete(e.target));hb.classList.toggle('off',seen.size>0)});$$('main .btn,#f').forEach(b=>o.observe(b))}
// what are you building: four tabs, and the choice carries into the form
const tabs=$$('.tabs button'),pans=$$('.pans article'),rad=$$('[name=fit]');let picked=0;
const pick=(i,f)=>{tabs.forEach((t,k)=>{t.setAttribute('aria-selected',k==i);t.tabIndex=k==i?0:-1});pans.forEach((p,k)=>{p.hidden=k!=i;const v=$('video',p);if(!v)return;if(k==i){if(!still)v.play().catch(()=>{})}else v.pause()});if(f)tabs[i].focus()};
tabs.forEach((t,i)=>{t.addEventListener('click',()=>{picked=1;pick(i);rad[i].checked=true});t.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();picked=1;const n=(i+d+4)%4;pick(n,1);rad[n].checked=true}})});
// the form: one tap, one tap, then where to send it
{const f=$('#f'),fs=$$('fieldset',f),pg=$('.pg b'),bk=$('.bk'),st=$('#st');let at=0;
const go=(n,foc)=>{at=n;fs.forEach((x,k)=>x.hidden=k!=n);pg.textContent=n+1;bk.hidden=!n;st.textContent='';if(foc){const i=$('input:checked',fs[n])||$('input',fs[n]);i.focus({preventScroll:true})}};
fs.forEach((x,k)=>k<3&&$$('label',x).forEach(l=>l.addEventListener('click',()=>setTimeout(()=>{if(at==k&&$('input',l).checked)go(k+1,1)},180))));
$$('input[type=radio]',f).forEach(r=>r.addEventListener('keydown',e=>{if(e.key=='Enter'){e.preventDefault();if(!r.checked)r.checked=true;go(at+1,1)}}));
bk.addEventListener('click',()=>go(at-1,1));
// a choice made in the tabs above skips the first question
$$('a[href="#start"]').forEach(a=>a.addEventListener('click',()=>{if(picked&&at==0)go(1)}));
const lead=d=>{const q=new URLSearchParams(location.search),u=k=>q.get('utm_'+k)||'';return{fit:'yes',solo_or_team:'',transactions_12mo:'',city:'Developer page: '+d.fit,ad_budget:'',lead_sources:[],focus:d.fit+', '+d.stage+', '+d.left+' left to fill',property_types:[d.fit],reply_speed:'',name:d.name,email:d.email,mobile:d.mobile,brokerage:d.website,website:d.website,message:d.stage+', '+d.left+' left to fill',utm_source:u('source'),utm_medium:u('medium'),utm_campaign:u('campaign'),page_url:location.href,referrer:document.referrer,user_agent:''}};
const book=()=>{const c=f.dataset.cal;if(!c)return;$('#cal').hidden=false;const i=document.createElement('iframe');i.title='Pick a time for your call';i.src=c;$('#calbox').append(i)};
const bad=(x,t)=>{st.textContent=t;x.classList.add('bad');x.setAttribute('aria-invalid','true');x.focus()};
$$('.fi input',f).forEach(x=>x.addEventListener('input',()=>{x.classList.remove('bad');x.removeAttribute('aria-invalid');st.textContent=''}));
f.addEventListener('submit',e=>{e.preventDefault();if(at<3){if($('input:checked',fs[at]))go(at+1,1);return}
if(!$('#n').value.trim())return bad($('#n'),'Add your name so we know who to ask for.');if(!/^\S+@\S+\.\S+$/.test($('#e').value.trim()))return bad($('#e'),'Check your email address. It needs an @ and a dot.');if($('#ph').value.replace(/\D/g,'').length<10)return bad($('#ph'),'Add a phone number with the area code.');
const done=t=>{fs[3].hidden=true;bk.hidden=true;$('.pg').textContent='Done';st.textContent=t;book()},to=f.dataset.to;if(!to)return done('This is a preview, so nothing was sent. On the live page, your calendar opens here.');if($('#hq').value)return done('Got it. We have your project.');if(f.dataset.busy)return;f.dataset.busy=1;const b=$('.btn',f);b.disabled=true;st.textContent='Sending…';
fetch(to,{method:'POST',body:JSON.stringify(lead(Object.fromEntries(new FormData(f))))}).then(r=>r.ok?r.json():0).then(r=>{if(!r||!r.ok)throw 0;done('Got it. We have your project.')}).catch(()=>{st.textContent='That didn’t go through. Your answers are still here, so try once more.'}).finally(()=>{b.disabled=false;delete f.dataset.busy})})}
// low power mode refuses autoplay: start what is on screen at the first touch
addEventListener('touchend',()=>{if(!still)$$('video').forEach(v=>{const r=v.getBoundingClientRect();if(v.paused&&r.width&&r.bottom>0&&r.top<innerHeight)v.play().catch(()=>{})})},{once:true,passive:true});

// the sheet ticks itself off, and takes the name of what you picked
{const s=$('.sheet'),n=$('#sf');new IntersectionObserver(([e],o)=>{if(e.isIntersecting){s.classList.add('go');o.disconnect()}},{threshold:.4}).observe(s);const up=()=>{const r=$('[name=fit]:checked');if(r)n.textContent=r.nextElementSibling.textContent};$('#f').addEventListener('change',up);tabs.forEach(t=>['click','keydown'].forEach(k=>t.addEventListener(k,()=>setTimeout(up))))}

// drag to build: a floor plan becomes a home
{const c=$('#cv'),x=c.getContext('2d'),r=$('#rg'),N=36,im=[];let on=0,hand=0;
const draw=()=>{let k=+r.value;while(k&&!(im[k]&&im[k].complete&&im[k].naturalWidth))k--;const m=im[k];if(m&&m.complete&&m.naturalWidth)x.drawImage(m,0,0,960,540)};
const load=()=>{for(let k=0;k<N;k++){const m=new Image;m.onload=draw;m.src=`i/f/${String(k).padStart(2,'0')}.webp`;im[k]=m}};
new IntersectionObserver(([e],o)=>{if(e.isIntersecting){o.disconnect();load()}},{root:document,rootMargin:'1200px 0px'}).observe(c);
r.addEventListener('input',()=>{hand=1;draw()});r.addEventListener('pointerdown',()=>hand=1);
// it builds itself once, then it's yours
new IntersectionObserver(([e],o)=>{if(!e.isIntersecting||on)return;on=1;o.disconnect();if(still){r.value=N-1;draw();return}const t0=performance.now()+500,f=t=>{if(hand)return;const p=Math.min(1,Math.max(0,(t-t0)/3600));r.value=Math.round((N-1)*p);draw();if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)},{threshold:.5}).observe(c);
let d=null;c.addEventListener('pointerdown',e=>{d=[e.clientX,+r.value];hand=1;c.setPointerCapture(e.pointerId)});c.addEventListener('pointermove',e=>{if(d){r.value=d[1]+(e.clientX-d[0])/c.clientWidth*N*1.2;draw()}});['pointerup','pointercancel'].forEach(k=>c.addEventListener(k,()=>d=null))}
// the chat arrives, the quiet ad switches off
if(!still)[['.chat',.35],['.sw',.6]].forEach(([q,th])=>{const e=$(q);$$('p',e).forEach((p,i)=>p.style.setProperty('--n',i));e.classList.add('wait');new IntersectionObserver(([z],o)=>{if(z.isIntersecting){e.classList.remove('wait');o.disconnect()}},{threshold:th}).observe(e)});
// count back from the day it's done
{const ty=$('#ty'),mo=$('#mo'),n=new Date(),f=d=>d.toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'});
const s=new Date(n.getFullYear(),n.getMonth()+12,1);mo.value=s.getFullYear()+'-'+String(s.getMonth()+1).padStart(2,'0');
const go=()=>{if(!/^\d{4}-\d\d$/.test(mo.value))return;const [y,m]=mo.value.split('-').map(Number),k=+ty.value,d2=new Date(y,m-1-k,1),d1=new Date(y,m-1-k,-5),late=d1<n;$('#d3').textContent=new Date(y,m-1,1).toLocaleDateString('en-US',{month:'long',year:'numeric'});$('#d1').textContent=late?'Today':f(d1);$('#d2').textContent=late?f(new Date(+n+6*864e5)):f(d2);$('#nt').textContent=late?'You’re past the ideal start. Every week from here is a week less to fill it.':'A starting point: ads live about '+k+' months before it’s done. Your project sets the real date.'};
ty.addEventListener('change',go);mo.addEventListener('input',go);go()}

// the ads slide by on their own; one button stops them
{const a=$('.ads'),h=$('.hold-b');new IntersectionObserver(([e])=>a.classList.toggle('in',e.isIntersecting)).observe($('.strip'));h.addEventListener('click',()=>{const p=a.classList.toggle('hold');h.textContent=p?'Play The Ads':'Pause The Ads'});if(still)h.hidden=true}
// the pen signs, the cross lands
if(!still)$$('.sign,.street').forEach(e=>{e.classList.add('wait');new IntersectionObserver(([z],o)=>{if(z.isIntersecting){e.classList.remove('wait');o.disconnect()}},{threshold:.5}).observe(e)});

// a light, silent first part of the sales film loops with captions; asking for sound loads the whole film from the top
{const v=$('#salesfilm'),b=$('.snd');let mine=0,off=0;
new IntersectionObserver(([e])=>{if(e.isIntersecting){if(mine?off:!still){off=0;v.play().catch(()=>{})}}else if(!v.paused){off=1;v.pause()}},{threshold:.2}).observe(v);
b.addEventListener('click',()=>{mine=1;b.hidden=true;v.src=v.dataset.full;v.muted=false;v.controls=true;v.play().catch(()=>{});v.focus()});
v.addEventListener('ended',()=>{if(!mine){v.currentTime=0;v.play().catch(()=>{})}})}
