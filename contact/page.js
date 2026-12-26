// the letter in the typewriter writes itself from the form
const F={n:$('#n'),e:$('#e'),w:$('#w'),m:$('#m')},st=$('#st'),lt=$('#lt'),sc=$('#sc'),vs=$('#vs'),vt=$('#vt'),vw=$('#vw'),dm=$('#dm'),rl=$('#rl');
const ink=k=>{const u=$(`[data-f=${k}]`,lt),v=F[k].value.trim(),c=k=='m'?124:k=='n'?26:34;u.textContent=v?v.length>c?v.slice(0,c-1).trimEnd()+'…':v:u.dataset.g;if(k=='e'&&v.includes('@')){const t=u.textContent,x=t.indexOf('@');if(x>0)u.replaceChildren(t.slice(0,x),document.createElement('wbr'),t.slice(x))}u.classList.toggle('f',!!v);if(k=='w')u.parentNode.classList.toggle('f',!!v);fit()};
// the sheet only shows so much: trim the middle so the email at the end is never cut off
const fit=()=>{const u=$('[data-f=m]',lt),w=$('.lw2',lt),v=F.m.value.trim();w.style.display='';if(!v||rl.hidden)return;const cut=c=>c>=v.length?v:v.slice(0,c).replace(/\s+\S*$/,'').replace(/[\s,.;:]+$/,'')+'…',over=()=>lt.offsetHeight>lt.parentNode.clientHeight+1;let c=124;u.textContent=cut(c);while(over()&&c>40){c-=6;u.textContent=cut(c)}if(over())w.style.display='none';while(over()&&c>14){c-=6;u.textContent=cut(c)}};
addEventListener('resize',fit);document.fonts&&document.fonts.ready.then(fit);
// two loops and one send film; only the one on show plays
let seen=0,cur=vt;const show=v=>{if(cur!=v){cur=v;[vt,vw,vs].forEach(x=>x.classList.toggle('on',x==v))}[vt,vw].forEach(x=>{if(x==cur&&seen&&!still)x.play().catch(()=>{});else x.pause()})};
new IntersectionObserver(([e])=>{seen=e.isIntersecting;if(seen){vw.preload=vs.preload='auto'}if(!busy)show(cur)}).observe(sc);
// until you touch the form it types letters we could have written ourselves
const DM=[['Hi ZippyScale,','My website looks great. My mom says so.','Nobody else has called.'],['Hi ZippyScale,','We paid for clicks all summer.','We got clicks. That’s it. Just clicks.'],['Hi ZippyScale,','The ad guy blames the website. The website guy blames the ads.','I’m paying both of them.'],['Hi ZippyScale,','Leads come in at night.','I find them at breakfast. So does the other guy.']];
let demo=!still,tid=0;const later=(f,t)=>{clearTimeout(tid);tid=setTimeout(f,t)};
const sheet=d=>{dm.replaceChildren(...DM[d].map(()=>document.createElement('p')));lt.classList.remove('new');void lt.offsetWidth;lt.classList.add('new')};
const tap=(d,l,c)=>{if(!demo)return;const P=dm.children,t=DM[d][l];if(!seen)return later(()=>tap(d,l,c),400);if(c==0&&l==0){sheet(d);show(vt)}[...P].forEach((p,i)=>p.classList.toggle('c',i==l));P[l].textContent=t.slice(0,c+1);
 if(c+1<t.length)return later(()=>tap(d,l,c+1),/[.,]/.test(t[c])?260:34+Math.random()*46);if(l+1<DM[d].length)return later(()=>tap(d,l+1,0),420);show(vw);later(()=>tap((d+1)%DM.length,0,0),3000)};
if(demo)later(()=>tap(0,0,0),900);
const mine=()=>{if(!rl.hidden)return;demo=false;clearTimeout(tid);dm.hidden=true;rl.hidden=false;lt.classList.remove('new');void lt.offsetWidth;if(!still)lt.classList.add('new');Object.keys(F).forEach(ink);show(vw)};
const clack=()=>{if(busy)return;show(vt);later(()=>{if(!busy)show(vw)},900)};
Object.keys(F).forEach(k=>{if(F[k].value.trim())mine();F[k].addEventListener('input',()=>{mine();ink(k);clack();F[k].classList.remove('bad');F[k].removeAttribute('aria-invalid')});F[k].addEventListener('focus',()=>{mine();$(`[data-f=${k}]`,lt).classList.add('now')});F[k].addEventListener('blur',()=>$(`[data-f=${k}]`,lt).classList.remove('now'))});
$$('[data-q]').forEach(b=>b.addEventListener('click',()=>{mine();F.m.value=b.dataset.q;ink('m');back();clack();F.m.classList.remove('bad');F.m.removeAttribute('aria-invalid');st.textContent=F.n.value.trim()&&F.e.value.trim()?'Stolen. Now send it.':'Stolen. Now add your name and email.';matchMedia('(max-width:1100px)').matches?$('#f').scrollIntoView({block:'start',behavior:still?'auto':'smooth'}):scrollTo({top:0,behavior:still?'auto':'smooth'});setTimeout(()=>F.n.focus({preventScroll:true}),still?0:700)}));
// sending: the sheet is cranked out of the roller, comes back as a paper plane, and the typist rides it off
const cl=x=>Math.max(0,Math.min(1,x));var busy=0,run=0;
const lift=s=>{const x=cl((s-.05)/.5);lt.style.transform=`translateY(${-(Math.floor(x*7)/7*.35+.65*x*x)*230}%)`},phone=()=>matchMedia('(max-width:1100px)').matches;
// the reply shows on the wall where the letter was, so a phone never hides it below the picture
function mail(){if(busy)return;mine();busy=1;clearTimeout(tid);lt.classList.remove('new');const me=++run,done=()=>{if(me==run){lt.style.opacity=0;sc.classList.add('sent')}};
 if(phone()){document.activeElement&&document.activeElement.blur();sc.scrollIntoView({block:'start',behavior:still?'auto':'smooth'})}
 else{const y=$('.ok').getBoundingClientRect().top-120;if(y<0)scrollBy({top:y,behavior:still?'auto':'smooth'})}
 if(still)return done();
 const paint=s=>{show(vs);lift(s);if(s>1.7)done()};
 const go=()=>{if(me!=run)return;if(vs.currentTime)vs.currentTime=0;vs.play().catch(()=>{});
  if('requestVideoFrameCallback' in vs){const f=(n,m)=>{if(me!=run)return;paint(m.mediaTime);if(!vs.ended)vs.requestVideoFrameCallback(f)};vs.requestVideoFrameCallback(f)}
  else{const t=()=>{if(me!=run)return;if(vs.currentTime>0)paint(vs.currentTime);if(!vs.ended)requestAnimationFrame(t)};t()}
  vs.addEventListener('ended',done,{once:true});
  // film blocked or still loading: never leave the sender waiting for an answer
  setTimeout(()=>{if(me==run&&!(vs.currentTime>.02)){vs.pause();done()}},2200)};
 setTimeout(go,phone()?650:0)}
const back=()=>{if(!busy)return;busy=0;run++;vs.pause();sc.classList.remove('sent');lt.style.opacity='';lt.style.transform='';show(vw)};
Object.values(F).forEach(x=>x.addEventListener('input',back));
// the lead sheet has no message or website column, so they travel in the quiz's focus and brokerage columns (and under their own names for later)
const lead=d=>{const q=new URLSearchParams(location.search),u=k=>q.get('utm_'+k)||'';return{fit:'contact form',solo_or_team:'',transactions_12mo:'',city:'',ad_budget:'',lead_sources:[],focus:d.message,property_types:[],reply_speed:'',name:d.name,email:d.email,mobile:'',brokerage:d.website,website:d.website,message:d.message,utm_source:u('source'),utm_medium:u('medium'),utm_campaign:u('campaign'),page_url:location.href,referrer:document.referrer,user_agent:''}};
$('#f').addEventListener('submit',e=>{e.preventDefault();const bad=(x,t)=>{st.textContent=t;x.classList.add('bad');x.setAttribute('aria-invalid','true');x.focus()};
 if(!F.n.value.trim())return bad(F.n,'Add your name so we know who to answer.');
 if(!/^\S+@\S+\.\S+$/.test(F.e.value.trim()))return bad(F.e,'Check your email address. It needs an @ and a dot.');
 if(!F.m.value.trim())return bad(F.m,'Tell us what you sell. One line is fine.');
 const f=e.currentTarget,to=f.dataset.to;$('.ok span').textContent=to?'We’ll read it, then go and be your customer.':'Well, almost. This is a preview, so nothing was sent.';if(!to){st.textContent='This is a preview, so nothing was sent. On the live site, this comes to us.';return mail()}
 if($('#hq').value){st.textContent='Sent.';return mail()}if(f.dataset.busy)return;f.dataset.busy=1;const b=$('.btn',f);b.disabled=true;st.textContent='Sending…';
 fetch(to,{method:'POST',body:JSON.stringify(lead(Object.fromEntries(new FormData(f))))}).then(r=>r.ok?r.json():0).then(r=>{if(!r||!r.ok)throw 0;st.textContent='Sent. We’ll read it and write back.';mail()}).catch(()=>{st.textContent='That didn’t go through. Your letter’s still here, so try once more.'}).finally(()=>{b.disabled=false;delete f.dataset.busy})});

// iPhone low power mode refuses autoplay: start whatever is on screen at the first touch
addEventListener('touchend',()=>{if(!still)[...$$('video[data-v]'),cur].forEach(v=>{const r=v.getBoundingClientRect();if(v.paused&&!v.ended&&r.bottom>0&&r.top<innerHeight)v.play().catch(()=>{})})},{once:true,passive:true});

// some phones blink a film out as it starts or loops: keep its first picture behind it
$$('video[poster]').forEach(v=>v.style.background=`url("${v.getAttribute('poster')}") ${getComputedStyle(v).objectPosition}/cover no-repeat`);
