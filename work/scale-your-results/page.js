// films: w2.mp4 w3.mp4 w4.mp4 w5.mp4 w6.mp4, first pictures w3.webp w4.webp w5.webp w6.webp
// one voice at a time: turning one film's sound on turns every other one off
const lab=(b,o)=>{if(b){b.setAttribute('aria-pressed',o);b.textContent=o?'Sound Off':b.dataset.on||'Sound On'}},
hush=x=>$$('main video').forEach(v=>{if(v==x)return;if(v.id=='jv')v.pause();else if(!v.muted){v.muted=true;lab($('.snd',v.parentNode),false)}});
$$('.fv .snd').forEach(b=>{const v=$('video',b.parentNode),tw=b.closest('.twin');
b.onclick=()=>{const o=v.muted;hush(v);v.muted=!o;lab(b,o);if(o)(tw?$$('video',tw):[v]).forEach(y=>{y.currentTime=0;y.play().catch(()=>0)})};
new IntersectionObserver(([e])=>{if(!e.isIntersecting&&!v.muted){v.muted=true;lab(b,false)}}).observe(v)});
// tap what bugs you: that ad plays, with sound
{const v=$('#st'),b=$$('.pick li button'),n=$('#sn');let seen=0,off=still;const snd=o=>{hush(v);v.muted=!o;lab(n,o)};
b.forEach(x=>x.onclick=()=>{b.forEach(y=>y.setAttribute('aria-pressed',y==x));v.poster='i/'+x.dataset.w+'.webp';v.src='i/'+x.dataset.w+'.mp4';snd(true);off=0;v.play().catch(()=>0);
const r=v.getBoundingClientRect();if(r.top<70||r.top>innerHeight*.5)$('.stage').scrollIntoView({block:'start',behavior:still?'auto':'smooth'})});
n.onclick=()=>{snd(v.muted);off=0;v.play().catch(()=>0)};
new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(seen&&!off)v.play().catch(()=>0);else{v.pause();if(!v.muted){v.muted=true;lab(n,false)}}},{threshold:.25}).observe(v)}
// Julie's film, with whatever is being said set big underneath
{const v=$('#jv'),b=$('#jb'),l=$('#jl'),c=$('.scr'),T=[[15.6,'So close to getting rid of this phone.'],[19.9,'I just can&#39;t keep up.'],[22.4,'What if you didn&#39;t have to?'],[24.5,'Wait. What do you mean? How?'],[32,'Hi, I&#39;m Julie.'],[34.4,'Your new 24/7 inside sales assistant.'],[36.2,'I don&#39;t just work hard. I outwork.'],[40,'You&#39;re seeing this?'],[41.5,'Everything you don&#39;t have time for.'],[47.4,'Your only job? Close the deal.'],[50,'Is this for real?'],[51.6,'Try me.'],[52.8,'Hi Sami, this is Julie.'],[56.1,'I&#39;m calling regarding your inquiry.'],[62,'What attracted you to this project?'],[66.5,'So listen.'],[71.8,'All you gotta do is click the link.'],[74,'Relax and watch Netflix.'],[76,'She does all the heavy lifting.']];let k=-1;
v.ontimeupdate=()=>{let i=-1;T.forEach((x,j)=>{if(v.currentTime>=x[0])i=j});if(i!=k&&i>=0){k=i;l.innerHTML='&ldquo;'+T[i][1]+'&rdquo;'}};
b.onclick=()=>{if(v.paused){hush(v);v.play().catch(()=>0)}else v.pause()};v.onclick=()=>b.click();
v.onplay=()=>{c.classList.add('on');b.textContent='Pause'};v.onpause=()=>{c.classList.remove('on');b.textContent=v.ended?'Watch It Again':'Keep Watching'};
new IntersectionObserver(e=>{if(!e[0].isIntersecting)v.pause()}).observe(v)}
// a phone saving its battery won't start films by itself: the first touch starts the ones on screen
if(!still)for(const t of['touchend','click'])addEventListener(t,()=>$$('video[data-v]').forEach(v=>{const r=v.getBoundingClientRect();if(v.paused&&!v.ended&&r.width&&r.bottom>0&&r.top<innerHeight)v.play().catch(()=>0)}),{passive:true});
