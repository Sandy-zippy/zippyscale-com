// booking: sort the builder, pick a time, book it, all on this page.
// Open times and bookings go straight to Cal.com. If that ever fails, its own calendar opens in the same card.
{const f=$('#f'),fs=$$('fieldset',f),pg=$('.pg b',f),bar=$('.pr',f),bk=$('.bk',f),st=$('#st'),cc=f.dataset.calcom,demo=!f.dataset.to,API='https://api.cal.com/v2/',[user,slug]=(cc||'/').split('/');
let at=0,page=0,day='',pick='',free=null,busy=0,gone=0,tz='America/New_York';try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone||tz}catch(x){}
const val=n=>($(`input[name=${n}]:checked`,f)||{}).value||'',txt=q=>$(q).value.trim();
const go=(n,foc=1)=>{if(n==1&&!at)tell('form_started');if(n==3&&at==2)tell('calendar_loaded');at=n;fs.forEach((x,k)=>x.hidden=k!=n);pg.textContent=n+1;bar.style.setProperty('--p',(n+1)/5);bk.hidden=!n;st.textContent='';if(n==3)days();if(foc){const i=$('input:checked',fs[n])||$('input,#days button',fs[n]);i&&i.focus({preventScroll:true});const r=f.getBoundingClientRect();if(r.top<0)f.scrollIntoView({behavior:still?'auto':'smooth',block:'start'})}};
// taps: choose and move on
fs.forEach((x,k)=>k<3&&$$('label',x).forEach(l=>l.addEventListener('click',()=>setTimeout(()=>{if(at==k&&$('input',l).checked)go(k+1)},200))));
$$('input[type=radio]',f).forEach(r=>{r.addEventListener('keydown',e=>{if(e.key=='Enter'){e.preventDefault();r.checked=true;r.dispatchEvent(new Event('change'));go(at+1)}});
if(r.dataset.say)r.addEventListener('change',()=>{const s=$('#say');s.hidden=true;s.classList.remove('s0');$('img',s).src=r.dataset.pic;$('figcaption',s).textContent=r.dataset.say;void s.offsetWidth;s.hidden=false;$('.nof').hidden=true})});
bk.addEventListener('click',()=>go(at-1));$('.els').addEventListener('click',()=>{$('.nof').hidden=false});
// times, always on the visitor's clock
const fmt=(d,o)=>new Intl.DateTimeFormat('en-US',{timeZone:tz,...o}).format(d),key=d=>fmt(d,{year:'numeric',month:'2-digit',day:'2-digit'}),long=d=>`${fmt(d,{weekday:'long',month:'long',day:'numeric'})} at ${fmt(d,{hour:'numeric',minute:'2-digit'})}`;
const ZN={'America/St_Johns':'Newfoundland','America/Halifax':'Atlantic','America/New_York':'Eastern','America/Toronto':'Eastern','America/Chicago':'Central','America/Winnipeg':'Central','America/Regina':'Saskatchewan','America/Denver':'Mountain','America/Edmonton':'Mountain','America/Phoenix':'Arizona','America/Los_Angeles':'Pacific','America/Vancouver':'British Columbia','America/Anchorage':'Alaska','Pacific/Honolulu':'Hawaii'},zn=z=>(ZN[z]||z.split('/').pop().replace(/_/g,' '))+' time';
{const o=$('#tz'),seen=new Set;[tz,...Object.keys(ZN)].forEach(z=>{const n=zn(z);if(seen.has(n))return;seen.add(n);o.add(new Option(n,z))});o.addEventListener('change',()=>{tz=o.value;day='';page=0;days()})}
const load=()=>free=(demo?Promise.resolve().then(()=>{const a=[],n=new Date;for(let i=1;i<20;i++){const d=new Date(Date.UTC(n.getUTCFullYear(),n.getUTCMonth(),n.getUTCDate()+i,17));if(d.getUTCDay())for(let h=0;h<16;h++)if((h*7+i*5)%6)a.push(new Date(+d+h*18e5))}return a})
:fetch(`${API}slots?${new URLSearchParams({eventTypeSlug:slug,username:user,start:new Date().toISOString().slice(0,10),end:new Date(Date.now()+21*864e5).toISOString().slice(0,10),timeZone:'UTC'})}`,{headers:{'cal-api-version':'2024-09-04'}}).then(r=>{if(!r.ok)throw 0;return r.json()}).then(j=>Object.values(j.data).flat().map(x=>new Date(x.start)).filter(d=>!isNaN(d)))).then(a=>{if(!a.length)throw 0;return a.sort((x,y)=>x-y)});
const per=()=>innerWidth<600?4:5;
async function days(){const D=$('#days'),T=$('#slots');if(!free){T.innerHTML='<p>Finding open times…</p>';load()}let a;try{a=await free}catch(x){free=null;return embed()}
const g=new Map;a.forEach(d=>{const k=key(d);g.has(k)?g.get(k).push(d):g.set(k,[d])});const ks=[...g.keys()],n=per(),last=Math.ceil(ks.length/n)-1;page=Math.max(0,Math.min(page,last));if(!g.has(day))day=ks[page*n];
D.replaceChildren(...ks.slice(page*n,page*n+n).map(k=>{const d=g.get(k)[0],b=document.createElement('button');b.type='button';b.innerHTML=`${fmt(d,{weekday:'short'})}<b>${fmt(d,{day:'numeric'})}</b>${fmt(d,{month:'short'})}`;b.setAttribute('aria-pressed',k==day);b.setAttribute('aria-label',fmt(d,{weekday:'long',month:'long',day:'numeric'}));b.addEventListener('click',()=>{day=k;days()});return b}));
$$('.ar',f).forEach(b=>b.disabled=b.dataset.d<0?!page:page>=last);
T.replaceChildren(...g.get(day).map(d=>{const b=document.createElement('button');b.type='button';b.textContent=fmt(d,{hour:'numeric',minute:'2-digit'});b.addEventListener('click',()=>{pick=d;$('#pick').textContent=`${long(d)}, ${zn(tz)}`;go(4)});return b}))}
$$('.ar',f).forEach(b=>b.addEventListener('click',()=>{page+=+b.dataset.d;day='';days()}));
// have the times ready before they are asked for
new IntersectionObserver(([e],o)=>{if(e.isIntersecting){o.disconnect();free||load().catch(()=>{free=null})}},{rootMargin:'900px 0px'}).observe(f);
// who they are
const bad=(x,t)=>{st.textContent=t;x.classList.add('bad');x.setAttribute('aria-invalid','true');x.focus();return 0};
$$('.fi input',f).forEach(x=>x.addEventListener('input',()=>{x.classList.remove('bad');x.removeAttribute('aria-invalid');st.textContent=''}));
const check=()=>{if(!txt('#n'))return bad($('#n'),'Add your name so we know who to ask for.');if(!/^\S+@\S+\.\S+$/.test(txt('#e')))return bad($('#e'),'Check your email address. It needs an @ and a dot.');if(txt('#ph').replace(/\D/g,'').length<10)return bad($('#ph'),'Add a phone number with the area code.');return 1};
const mob=()=>(d=>d.length==10?'+1'+d:'+'+d)(txt('#ph').replace(/\D/g,''));
const lead=()=>{const q=new URLSearchParams(location.search),u=k=>q.get('utm_'+k)||'',k=val('fit'),z=val('stage'),w=val('start');return{fit:'yes',solo_or_team:'',transactions_12mo:'',city:'Home builder page: '+k,ad_budget:'',lead_sources:[],focus:`${k}, typical job ${z}, can start ${w}`,property_types:[k],reply_speed:'',name:txt('#n'),email:txt('#e'),mobile:txt('#ph'),brokerage:txt('#w'),website:txt('#w'),message:`Typical job ${z}. Can start: ${w}.${pick?' Call: '+pick.toISOString()+' ('+tz+').':''} Texts: ${$('#tx').checked?'yes':'no'}`,utm_source:u('source'),utm_medium:u('medium'),utm_campaign:[u('campaign'),u('content')].filter(Boolean).join(' / '),page_url:location.href,referrer:document.referrer,user_agent:''}};
// the thank-you page takes this page's place in the history, so Back can't bring up a form that would book them twice
const done=(id,t)=>{if(gone)return;gone=1;try{sessionStorage.setItem('zs_booked',JSON.stringify({id:String(id||Date.now()),start:t?new Date(t).toISOString():'',tz,name:txt('#n').slice(0,120),site:txt('#w').slice(0,120),kind:val('fit')}))}catch(x){}location.replace(demo?'booked/index.html':'booked/')};
const reserve=async()=>{const base={start:pick.toISOString(),eventTypeSlug:slug,username:user,attendee:{name:txt('#n'),email:txt('#e'),timeZone:tz,phoneNumber:mob(),language:'en'}},ex={...(txt('#w')&&{website:txt('#w')}),...($('#tx').checked&&{'text-ok':true})};
const send=b=>fetch(API+'bookings',{method:'POST',headers:{'cal-api-version':'2024-08-13','content-type':'application/json'},body:JSON.stringify(b)}).then(async r=>({ok:r.ok,s:r.status,j:await r.json().catch(()=>({}))}));
let r=await send({...base,bookingFieldsResponses:ex});const taken=x=>/not available|already|no longer|conflict|booked/i.test(JSON.stringify(x.j&&x.j.error||''));
// a clear "no" about the extra answers: try once more without them. Never retry after a lost connection, or they could be booked twice.
if(!r.ok&&r.s==400&&!taken(r))r=await send({...base,bookingFieldsResponses:{attendeePhoneNumber:mob()}});
if(r.ok){const d=r.j.data||{};return{id:d.uid,start:d.start||pick}};return taken(r)?'taken':0};
f.addEventListener('submit',async e=>{e.preventDefault();if(at<3){if($('input:checked',fs[at]))go(at+1);return}if(at!=4||busy||!check())return;
if(demo)return done('preview-'+Date.now(),pick);
if($('#hq').value)return;busy=1;const b=$('.btn',f),t=b.textContent;b.disabled=true;b.textContent='Booking…';
const sent=fetch(f.dataset.to,{method:'POST',keepalive:true,body:JSON.stringify(lead())}).then(r=>r.ok?r.json():0).then(r=>{if(r&&r.ok)tell('form_sent')}).catch(()=>{});
try{const r=await reserve();if(r=='taken'){free=null;pick='';go(3);st.textContent='Someone just took that time. Pick another one.'}else if(r){await Promise.race([sent,new Promise(x=>setTimeout(x,2500))]);done(r.id,r.start)}else embed()}catch(x){embed()}
busy=0;b.disabled=false;b.textContent=t});
// the backup: Cal.com's own calendar in this card, then Google's if that is blocked too
function embed(){const b=$('#calbox');fs.forEach(x=>x.hidden=true);bk.hidden=true;b.hidden=false;$('.pg',f).textContent='Pick A Time';bar.style.setProperty('--p',1);
const google=()=>{const i=document.createElement('iframe');i.title='Pick a time for your call';i.src=f.dataset.cal;b.replaceChildren(i)};if(!cc)return google();
const back=e=>{const d=e&&e.detail&&e.detail.data||{},k=d.booking||{},s=[d.startTime,k.startTime,d.date].find(x=>/T.*(Z|[+-]\d\d:?\d\d)$/.test(x||'')&&!isNaN(Date.parse(x)));done(d.uid||k.uid,s)};
if(!window.Cal){((C,A,L)=>{const p=(a,ar)=>a.q.push(ar),d=C.document;C.Cal=C.Cal||function(){const cal=C.Cal,ar=arguments;if(!cal.loaded){cal.ns={};cal.q=cal.q||[];const s=d.createElement('script');s.src=A;s.onerror=google;d.head.appendChild(s);cal.loaded=true}if(ar[0]===L){const api=function(){p(api,arguments)},n=ar[1];api.q=api.q||[];if(typeof n==='string'){cal.ns[n]=cal.ns[n]||api;p(cal.ns[n],ar);p(cal,['initNamespace',n])}else p(cal,ar);return}p(cal,ar)}})(window,'https://app.cal.com/embed/embed.js','init');
Cal('init','builders',{origin:'https://app.cal.com'});Cal.ns.builders('ui',{theme:'light',layout:'month_view',hideEventTypeDetails:true,cssVarsPerTheme:{light:{'cal-brand':'#0A0A0A'}}});['bookingSuccessfulV2','bookingSuccessful'].forEach(a=>Cal.ns.builders('on',{action:a,callback:back}))}
const t=document.createElement('div');t.id='calin';b.replaceChildren(t);Cal.ns.builders('inline',{elementOrSelector:'#calin',calLink:cc,config:{layout:'month_view',theme:'light','cal.tz':tz,...(txt('#n')&&{name:txt('#n')}),...(txt('#e')&&{email:txt('#e')}),...(txt('#ph')&&{attendeePhoneNumber:mob()}),...(txt('#w')&&{website:txt('#w')})}})}
go(0,0)}
// the two phones: the chat plays, then the search, then the page
{const x=$('.frd');if(x&&!still){x.classList.add('pre');new IntersectionObserver(([e],o)=>{if(e.isIntersecting){x.classList.remove('pre');x.classList.add('go');o.disconnect();setTimeout(()=>{const v=$('.pgv video',x);v.currentTime=0;v.play().catch(()=>{})},8300)}},{threshold:.3}).observe($('.ips',x))}}
