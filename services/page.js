// services page
// films and their stills load as you get near them. Phones get their own framing of every film, and iPhones get the same
// picture in a file about half the size (if one can't read it, it falls back)
const phone=matchMedia('(max-width:640px)').matches,hv=/iP(hone|ad|od)/.test(navigator.userAgent)&&document.createElement('video').canPlayType('video/mp4; codecs="hvc1.1.6.L123.B0"');
const near=v=>{if(!v.dataset.src)return;if(phone&&v.dataset.p){const [n,w,h]=v.dataset.p.split(',');v.dataset.src=`i/${n}.mp4`;v.dataset.poster=`i/${n}.webp`;v.width=w;v.height=h}let {src,poster}=v.dataset;if(phone&&!v.dataset.r&&v.matches('.flm video,#hero video')){src=src.replace('/s','/p');poster=poster.replace('/s','/p');const f=src;if(hv){src=src.replace('i/','i/h/');v.addEventListener('error',()=>{v.src=f;v.play().catch(()=>{})},{once:true})}}delete v.dataset.src;v.poster=poster;v.src=src};
{const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){o.unobserve(e.target);near(e.target)}}),{root:document,rootMargin:'1400px 0px'});const V=$$('video[data-src]');V.forEach(v=>o.observe(v));
 // films far behind or ahead are let go, so a phone never holds more than a few at once
 const far=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target,s=v.getAttribute('src');if(e.isIntersecting||!s||!v.muted)return;v.pause();v.dataset.src=s;v.dataset.poster=v.getAttribute('poster');v.dataset.r=1;v.removeAttribute('src');v.load();o.observe(v)}),{root:document,rootMargin:'2600px 0px'});V.forEach(v=>far.observe(v));
 requestAnimationFrame(()=>requestAnimationFrame(()=>near($('#hero video'))))}
// (the top film waits for the first paint: Safari can leave it blank if it starts any sooner)
// what a tap changes has to be on screen: if it isn't, bring it there
const show=el=>{const q=el.getBoundingClientRect(),H=innerHeight,top=innerWidth<901?16:84;if(q.top>=top-8&&q.bottom<=H-6)return;let d=q.bottom-H+18;if(q.top-d<top)d=q.top-top;if(Math.abs(d)>6)scrollBy({top:d,behavior:still?'auto':'smooth'})};
const seen=(el,fn,m='0px 0px -28% 0px')=>new IntersectionObserver(([e],o)=>{if(e.isIntersecting){o.disconnect();fn()}},{root:document,rootMargin:m}).observe(el);
$$('#list li').forEach(l=>seen(l,()=>l.classList.add('in'),'0px 0px -12% 0px'));
// the three rows take turns: in step with the film while it plays, on their own clock once it has scrolled away
$$('.ch').forEach(c=>{const v=$('video',c),r=$$('.rw li,.sg li,.tp li,.sk li,.pg3 li,.dr li',c);if(!r.length)return;let pk=-1,pt=0;const set=t=>r.forEach((l,i)=>{const h=pk>=0&&performance.now()<pt,p=h?+(i==pk):Math.max(0,Math.min(1,t*3-i));l.style.setProperty('--p',p);l.classList.toggle('on',h?i==pk:p>0&&p<1||t>=1&&i==2)});r.forEach((l,i)=>l.addEventListener('click',()=>{pk=i;pt=performance.now()+4500;set(0)}));if(still)return set(1);
 let vis=0;const go=n=>{if(!vis)return;set(v.duration&&!v.paused?Math.min(1,v.currentTime/(v.duration-1.6)):n/9000%1.1);requestAnimationFrame(go)};new IntersectionObserver(([e])=>{const w=vis;vis=e.isIntersecting;if(vis&&!w)requestAnimationFrame(go)}).observe(r[0].parentNode)});
// something that keeps going while you look at it, and rests when you don't
const beat=(el,fn,ms)=>{let t;if(still)return;new IntersectionObserver(([e])=>{clearInterval(t);if(e.isIntersecting)t=setInterval(fn,ms)},{threshold:.2}).observe(el)};
// wrong facts get put right, one after another, then again
$$('[data-seq]').forEach(b=>{const k=$$('dl div',b),q=k.length?k:[b];let T=[];const run=()=>{T.forEach(clearTimeout);q.forEach(x=>x.classList.remove('ok'));T=q.map((x,i)=>setTimeout(()=>x.classList.add('ok'),900+i*850))};if(still)return q.forEach(x=>x.classList.add('ok'));seen(b,run);beat(b,run,q.length*850+5200)});
// tabs of client work take turns until someone picks one
const turns=(el,b,n,go,ms)=>{let k=0,hit;b.forEach((x,i)=>x.addEventListener('click',()=>{hit=1;go(k=i,1)}));beat(el,()=>hit||go(k=(k+1)%n),ms)};
const press=(b,i)=>b.forEach((x,j)=>x.setAttribute('aria-pressed',j==i));
// stacks of films where only the one on top plays
const stack=(el,V)=>{let vis,k=0;const go=i=>{k=i;V.forEach(l=>l.forEach((x,j)=>{x.classList.toggle('on',j==i);if(!x.play)return;if(j==i&&vis){near(x);if(!still)x.play().catch(()=>{})}else x.pause()}))};new IntersectionObserver(([e])=>{vis=e.isIntersecting;go(k)},{rootMargin:'200px 0px'}).observe(el);return go};
{const w=$('.scr'),b=$$('.sho .tb button'),P=$$('.wp>*',w),g=stack(w,[$$('.wv>*',w),P]),go=i=>{press(b,i);w.classList.toggle('solo',!P[i].play);g(i)};go(0);turns(w,b,5,(i,u)=>{go(i);u&&show(w)},6500)}
// client videos play while you can see them
if(!still)$$('video.rv').forEach(v=>{if(v.closest('.scr,.stg'))return;new IntersectionObserver(([e])=>{if(e.isIntersecting)v.play().catch(()=>{});else{v.pause();v.muted||hush(v)}},{threshold:.15}).observe(v)});
// the ad wall's columns pass each other as you scroll
{const w=$('.wl'),c=$$('.wl>div');if(!still){let on;const f=()=>{if(!on)return;const r=w.getBoundingClientRect(),t=(innerHeight/2-r.top-r.height/2)/innerHeight;c.forEach((x,i)=>x.style.setProperty('--y',(Math.max(-1,Math.min(1,t))*(innerWidth<901?(i%2?26:-14):(i%2?70:-40))).toFixed(1)));requestAnimationFrame(f)};new IntersectionObserver(([e])=>{const o=on;on=e.isIntersecting;if(on&&!o)f()}).observe(w)}}
// they type it, then they see it
{const b=$$('.ty3 button'),T=b.map(x=>$('span',x).textContent);let k=0,hit,t;const go=i=>{k=i;clearInterval(t);b.forEach((x,j)=>{x.classList.toggle('on',j==i);const s=$('span',x);s.textContent=T[j];s.classList.remove('t')});if(still)return;const s=$('span',b[i]);let n=0;s.setAttribute('aria-hidden','true');s.classList.add('t');s.textContent='\u00a0';t=setInterval(()=>{s.textContent=T[i].slice(0,++n);if(n>=T[i].length){clearInterval(t);s.removeAttribute('aria-hidden')}},55)};b.forEach((x,i)=>{x.setAttribute('aria-label','Search: '+T[i]);x.onclick=()=>{hit=1;if(k==i&&x.dataset.o)return view(x.querySelector('img,video'));b.forEach(y=>delete y.dataset.o);x.dataset.o=1;go(i);setTimeout(()=>show($('.ty3')),still?0:60)}});beat($('.ty3'),()=>hit||go((k+1)%3),4800)}
// five-second test: two real pages, five seconds each
{const g=$('#pg'),v=$('.pv',g),im=$$('.pp img',g),cv=document.createElement('div'),Q=[['What Would They Help You Do?',['Buy A Home','Sell Furniture','Plan A Trip'],'Buying a home. The headline says it before anything else does.'],['Who Is It For?',['People With Pets','People With Kids','Robot Engineers'],'People with pets. The dogs told you before the words did.']];cv.className='cv';cv.setAttribute('aria-hidden','true');cv.textContent='5';$('.pp',g).append(cv);let n=0,ok=0,t;
 const ask=()=>{g.classList.remove('go');cv.textContent='?';const [q,a,why]=Q[n];v.innerHTML='<p>'+q+'</p><div>'+a.map(x=>`<button type="button">${x}</button>`).join('')+'</div>';$$('button',v).forEach((x,i)=>x.onclick=()=>{const y=!i;ok+=y;g.classList.add('go');n++;v.innerHTML='<p>'+(n<2?y?'Got It.':'Not Quite.':ok==2?'Two For Two. That’s A Clear Page.':'Now You Know What To Look For.')+'</p><p class="vs">'+why+(n<2?'':' Now try it on yours, with someone who’s never seen it.')+'</p>'+(n<2?'<button class="btn" type="button">Next Page</button>':'<a class="btn" href="'+$('.fol .nx a').getAttribute('href')+'">Send Us Your Page</a><button type="button">Play Again</button>');const z=$$('button',v).pop();z.onclick=()=>{if(n>1)n=ok=0;run()};show(g)})};
 const run=()=>{clearInterval(t);im.forEach((x,i)=>x.classList.toggle('on',i==n));g.classList.add('go');let k=5;v.innerHTML='<p>Look Now.</p><p class="ct5" aria-hidden="true">5</p>';show(g);t=setInterval(()=>{k--;if(k<1){clearInterval(t);ask()}else $('.ct5',v).textContent=k},1000)};$('#t5').onclick=run}
// one picture squeezed everywhere, then laid out properly
{const b=$$('.szs .tb button'),f=$('.sz3'),go=i=>{press(b,i);f.classList.toggle('crop',!i)};go(0);turns(f,b,2,(i,u)=>{go(i);u&&show(f)},3400)}
// pick the searches worth paying for
{const T=[['roof leak help today',1],['roofing jobs near me',0],['roofer near me',1],['how to patch a roof myself',0],['cost to replace a roof',1],['roofing nails',0],['emergency roofer',1],['roof rack for a car',0]],w=$('.tl'),s=$('.terms .vd'),c=$('#tm');
 w.innerHTML=T.map(([t],i)=>`<button type="button" aria-pressed="false" style="--r:${[-5,7,-8,5][i%4]}deg">${t}</button>`).join('');const b=$$('button',w);let hs,hk=0;beat(w,()=>{b.forEach(x=>x.classList.remove('hi'));if(!hs&&!w.dataset.d)b[hk++*3%8].classList.add('hi')},1100);w.addEventListener('pointerdown',()=>{hs=1;b.forEach(x=>x.classList.remove('hi'))});b.forEach(x=>x.onclick=()=>{hs=1;if(w.dataset.d){delete w.dataset.d;b.forEach(y=>{y.className='';y.setAttribute('aria-pressed','false')});s.textContent='';c.textContent='Check My Picks'}x.setAttribute('aria-pressed',x.getAttribute('aria-pressed')!='true')});
 c.onclick=()=>{if(w.dataset.d){b[0].click();b[0].setAttribute('aria-pressed','false');return}w.dataset.d=1;let bad=0,miss=0;b.forEach((x,i)=>{const p=x.getAttribute('aria-pressed')=='true';if(p&&!T[i][1])bad++;if(!p&&T[i][1])miss++;setTimeout(()=>x.className=T[i][1]?'yes':'no',still?0:i*90)});s.textContent=bad?(bad==1?'One of those will':['Two','Three','Four','Five','Six','Seven','Eight'][bad-2]+' of those will')+' never buy a roof from you. You’d have paid for '+(bad==1?'the click.':'every click.'):miss?'Nothing wasted. The green ones you skipped are buyers too.':'Spot on. You’d make a good media buyer.';c.textContent='Try Again'}}
// things that light up one after another
if(!still){const h=$('.how ol'),l=$$('li',h).filter(x=>x.parentNode==h);h.classList.add('mo2');$$('.qs,.rd',h).forEach(u=>$$('li',u).forEach((x,i)=>x.style.setProperty('--i',i)));let k=-1;const go=()=>{k=(k+1)%5;if(k<4)l.forEach((x,i)=>{x.classList.toggle('lit',i==k);x.classList.toggle('was',i<k)})};seen(h,go);beat(h,go,2300);
 const e=$$('.els li');let j=0;beat($('.els ul'),()=>{e.forEach((x,i)=>x.classList.toggle('lit',i==j));j=(j+1)%e.length},1700)}
$$('.els li').forEach(x=>x.addEventListener('click',()=>{$$('.els li').forEach(y=>y.classList.toggle('lit',y==x))}));
{const b=$$('.eng .tb button'),p=$$('.et2 p');turns($('.eng'),b,4,i=>{press(b,i);p.forEach((x,j)=>x.classList.toggle('on',i==j))},6500)}
// the same lead, side by side, against the clock
{const r=$('.rc'),L=$$('.ln2',r).map(x=>$$('li',x)),T=L[1].map(x=>$('time',x).textContent),c=$('.clk');if(!still){r.classList.add('mo2');let k=-1;const go=()=>{k=(k+1)%8;const n=Math.min(k,4);c.textContent=T[n];L.forEach(l=>l.forEach((x,i)=>x.classList.toggle('on',i<=n)))};seen(r,go);beat(r,go,1700)}else c.textContent=T[4]}
// how much of the ad has played by the end of its first second
if(!still)$$('.fst .hp').forEach(h=>{const v=$('video',h);let on;const f=()=>{if(!on)return;const t=v.currentTime;h.style.setProperty('--o',Math.min(1,t));h.classList.toggle('one',t<1);requestAnimationFrame(f)};new IntersectionObserver(([e])=>{const w=on;on=e.isIntersecting;if(on&&!w)f()}).observe(h)});
// strips rest while they are off screen
if(!still)$$('.mq').forEach(m=>new IntersectionObserver(([e])=>m.classList.toggle('ps',!e.isIntersecting)).observe(m));
// sound: one film at a time, only when asked
const hush=v=>{v.muted=true;v.classList.remove('snds');const b=v._b;if(b){b.setAttribute('aria-pressed','false');b.textContent='Play It With Sound'}};
$$('.snd').forEach(b=>{const v=$('video',b.parentNode);v._b=b;b.onclick=()=>{if(!v.muted){hush(v);if(still)v.pause();return}$$('video').forEach(x=>x.muted||hush(x));near(v);v.muted=false;v.currentTime=0;v.classList.add('snds');v.play().catch(()=>{});b.setAttribute('aria-pressed','true');b.textContent='Turn The Sound Off'};v.addEventListener('click',()=>b.click())});

// the list: the row you are on shows its work beside it
{const l=$$('#list li'),g=stack($('.lg2'),[$$('.stg>*')]);let k=0,hold;const go=i=>{k=i;l.forEach((x,j)=>x.classList.toggle('hi',j==i));g(i)};go(0);l.forEach((x,i)=>['pointerenter','focusin'].forEach(e=>x.addEventListener(e,()=>{hold=1;go(i)})));$('#list ul').addEventListener('pointerleave',()=>hold=0);beat($('.lg2'),()=>hold||go((k+1)%8),3000)}
// before you hand it over: the scene follows the open question
{const d=$$('.qa details'),g=stack($('.fs'),[$$('.fs video')]);d.forEach((x,i)=>x.addEventListener('toggle',()=>x.open&&g(i)))}
// pick one
{const b=$$('.pks button'),a=$$('.pka>div');turns($('.pks'),b,8,(i,u)=>{press(b,i);a.forEach((x,j)=>x.classList.toggle('on',i==j));u&&innerWidth<901&&show($('.pka'))},4200)}
// each film waits for its reader, plays, idles, rewinds itself and goes again; it rests while off screen
if(!still)$$('.flm video,#hero video').forEach(v=>{let on=0;v.addEventListener('play',()=>{if(!on)v.pause()});new IntersectionObserver(([e])=>{if(e.intersectionRatio>=.45){if(!on){on=1;v.play().catch(()=>{})}}else if(!e.isIntersecting){on=0;v.pause();v.currentTime=0}},{threshold:[0,.45]}).observe(v)});
$$('.jn').forEach(e=>seen(e,()=>e.classList.add('in'),'0px 0px -12% 0px'));$$('.pg3').forEach(e=>seen(e,()=>e.classList.add('in')));

// tap a film to see it again from the start. A phone saving its battery won't start films by itself, so the first touch does it
$$('.flm video,#hero video').forEach(v=>v.addEventListener('click',()=>{v.currentTime=0;v.play().catch(()=>{})}));
if(!still){const go=()=>$$('video').forEach(v=>{const q=v.getBoundingClientRect();if(v.paused&&q.width&&q.bottom>0&&q.top<innerHeight&&getComputedStyle(v).visibility!='hidden')v.play().catch(()=>{})});['touchend','click'].forEach(e=>addEventListener(e,go,{passive:true}))}
// tap any piece of client work to see it full size
const view=(()=>{const D=document.createElement('dialog');D.className='vw';D.innerHTML='<div class="st8"></div><div class="vb"><p aria-live="polite"></p><div><button type="button" class="vp">Back</button><button type="button" class="vn">Next</button><button type="button" class="vc">Close</button></div></div>';document.body.append(D);
 const S=$('.st8',D),C=$('p',D);let G=[],k=0,from;
 const put=d=>{near(G[k]);const o=G[k],vid=o.tagName=='VIDEO',n=document.createElement(vid?'video':'img');n.width=o.getAttribute('width');n.height=o.getAttribute('height');
  if(vid){n.poster=o.poster;n.muted=n.loop=n.playsInline=true;n.preload='auto';n.src=o.getAttribute('src');still?n.controls=true:n.play().catch(()=>{})}else{const f=o.getAttribute('src');n.src=f;n.alt=''}
  S.scrollTop=0;S.replaceChildren(n);C.textContent=o.dataset.al||o.getAttribute('alt')||o.getAttribute('aria-label');
  if(!still){const q=o.getBoundingClientRect(),z=n.getBoundingClientRect();n.animate(d==0&&q.width&&z.width?[{transform:`translate(${q.left+q.width/2-z.left-z.width/2}px,${q.top+q.height/2-z.top-z.height/2}px) scale(${q.width/Math.min(z.width,z.height*o.getAttribute("width")/o.getAttribute("height"))})`},{transform:'none'}]:[{transform:`translateX(${d*60}vw) rotate(${d*4}deg)`},{transform:'none'}],{duration:420,easing:'cubic-bezier(.2,.9,.25,1)'})}};
 const step=d=>{k=(k+d+G.length)%G.length;put(d)};
 $('.vp',D).onclick=()=>step(-1);$('.vn',D).onclick=()=>step(1);$('.vc',D).onclick=()=>D.close();S.onclick=e=>{if(e.target==S)D.close()};
 D.addEventListener('keydown',e=>{if(e.key=='ArrowRight')step(1);if(e.key=='ArrowLeft')step(-1)});let x0,y0;S.addEventListener('touchstart',e=>{x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});S.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-x0,y=e.changedTouches[0].clientY-y0;if(G.length>1&&Math.abs(d)>50&&Math.abs(d)>Math.abs(y)*1.4)step(d<0?1:-1)},{passive:true});
 D.addEventListener('close',()=>{if(D.open)return;S.replaceChildren();document.documentElement.style.overflow='';from&&from.focus({preventScroll:true})});
 return el=>{const w=el.closest('.wl,.rl,.mix,.sz3,.fst,.ty3,.dw,.dk1,.dk2,.fol,.scr');G=w.matches('.scr')?[el]:$$('img,video',w).filter(x=>!x.matches('.bad,.vsl,.m,.d,[aria-hidden]'));k=G.indexOf(el);from=el.closest('[tabindex],button')||el;D.classList.toggle('one',G.length<2);D.classList.toggle('tall',el.getAttribute('height')/el.getAttribute('width')>2.4);document.documentElement.style.overflow='hidden';D.showModal();put(0)}})();
$$('.wl,.rl,.mix,.sz3,.fst,.dw,.dk1,.dk2,.fol').forEach(w=>$$('img,video',w).filter(x=>!x.matches('.bad,.vsl,.m,.d,[aria-hidden]')).forEach(m=>{const t=m.getAttribute('alt')||m.getAttribute('aria-label');m.dataset.al=t;m.classList.add('zm');m.tabIndex=0;m.setAttribute('role','button');m.setAttribute('aria-label','Open: '+t);m.addEventListener('click',()=>view(m));m.addEventListener('keydown',e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();view(m)}})}));
$$('.wv,.wp').forEach(w=>{w.classList.add('zm');w.addEventListener('click',()=>view($('.on',w)))});

// a service's headline is there before the words under it
$$('.hd h2').forEach(h=>new IntersectionObserver(([e],o)=>{if(e.isIntersecting){h.classList.add('in');o.disconnect()}},{root:document,rootMargin:'0px 0px 40px 0px'}).observe(h));
