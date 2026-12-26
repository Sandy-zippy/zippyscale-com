// services page
// films and their stills load as you get near them. Phones get their own framing of every film, and iPhones get the same
// picture in a file about half the size (if one can't read it, it falls back)
const phone=matchMedia('(max-width:640px)').matches,hv=/iP(hone|ad|od)/.test(navigator.userAgent)&&document.createElement('video').canPlayType('video/mp4; codecs="hvc1.1.6.L123.B0"');
const near=v=>{if(!v.dataset.src)return;if(phone&&v.dataset.p){const [n,w,h]=v.dataset.p.split(',');v.dataset.src=`i/${n}.mp4`;v.dataset.poster=`i/${n}.webp`;v.width=w;v.height=h}let {src,poster}=v.dataset;if(phone&&v.matches('.flm video,#hero video')){src=src.replace('/s','/p');poster=poster.replace('/s','/p');const f=src;if(hv){src=src.replace('i/','i/h/');v.addEventListener('error',()=>{v.src=f;v.play().catch(()=>{})},{once:true})}}delete v.dataset.src;v.poster=poster;v.src=src};
{const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){o.unobserve(e.target);near(e.target)}}),{root:document,rootMargin:'1400px 0px'});$$('video[data-src]').forEach(v=>o.observe(v));requestAnimationFrame(()=>requestAnimationFrame(()=>near($('#hero video'))))}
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
// sites we built: they scroll by themselves and take turns until someone picks one
{const w=$('.shop'),b=$$('.st button',w),D=$$('.bv>*',w),P=$$('.ph>*',w),im=D[0];let k=0,hit,sc,vis;if(!still){const m=100*(1-1000*.625/2865);sc=im.animate([{transform:'none'},{transform:`translateY(-${m}%)`}],{duration:30000,iterations:1/0,direction:'alternate',easing:'ease-in-out'});sc.pause()}
 const go=i=>{k=i;$('.scr2',w).classList.toggle('solo',i>3);b.forEach((x,j)=>x.setAttribute('aria-pressed',j==i));[D,P].forEach(l=>l.forEach((x,j)=>{x.classList.toggle('on',j==i);if(x.play&&!still){if(j==i&&vis)x.play().catch(()=>{});else{x.pause();x.currentTime=0}}}));sc&&(i==0&&vis?sc.play():sc.pause())};b.forEach((x,i)=>x.onclick=()=>{hit=1;go(i);show($('.scr2',w))});
 new IntersectionObserver(([e])=>{vis=e.isIntersecting;go(k)}).observe($('.scr2',w));beat($('.scr2',w),()=>hit||go((k+1)%5),5600)}
// client videos play while you can see them
if(!still)$$('video.rv').forEach(v=>{if(v.closest('.shop'))return;new IntersectionObserver(([e])=>{e.isIntersecting?v.play().catch(()=>{}):v.pause()},{threshold:.15}).observe(v)});
if(!still)$$('.read,.thru,.open3,.tools,.fd').forEach(e=>{e.classList.add('mo');$$('figure,li,.fg>*',e).forEach((x,i)=>x.style.setProperty('--i',i));seen(e.querySelector('.qa2,ol,ul,.fg'),()=>e.classList.add('in'),'0px 0px -14% 0px')});
{const l=$$('.thru li');let k=0;beat($('.thru ol'),()=>{l.forEach((x,i)=>x.classList.toggle('lit',i==k));k=(k+1)%4},1900)}
// the ad wall's columns pass each other as you scroll
{const w=$('.wl'),c=$$('.wl>div');if(!still){let on;const f=()=>{if(!on)return;const r=w.getBoundingClientRect(),t=(innerHeight/2-r.top-r.height/2)/innerHeight;c.forEach((x,i)=>x.style.setProperty('--y',(Math.max(-1,Math.min(1,t))*(innerWidth<901?(i%2?26:-14):(i%2?70:-40))).toFixed(1)));requestAnimationFrame(f)};new IntersectionObserver(([e])=>{const o=on;on=e.isIntersecting;if(on&&!o)f()}).observe(w)}}
// they type it, then they see it
{const b=$$('.ty3 button'),T=b.map(x=>$('span',x).textContent);let k=0,hit,t;const go=i=>{k=i;clearInterval(t);b.forEach((x,j)=>{x.classList.toggle('on',j==i);const s=$('span',x);s.textContent=T[j];s.classList.remove('t')});if(still)return;const s=$('span',b[i]);let n=0;s.setAttribute('aria-hidden','true');s.classList.add('t');s.textContent='\u00a0';t=setInterval(()=>{s.textContent=T[i].slice(0,++n);if(n>=T[i].length){clearInterval(t);s.removeAttribute('aria-hidden')}},55)};b.forEach((x,i)=>{x.setAttribute('aria-label','Search: '+T[i]);x.onclick=()=>{hit=1;if(k==i&&x.dataset.o)return view(x.querySelector('img,video'));b.forEach(y=>delete y.dataset.o);x.dataset.o=1;go(i);setTimeout(()=>show($('.ty3')),still?0:60)}});beat($('.ty3'),()=>hit||go((k+1)%3),4800)}
// five-second test
{const g=$('#pg'),v=$('.pv',g),b=$('#t5'),s=$('.five .vd');let t;const ask=()=>{g.classList.remove('go');b.disabled=false;b.textContent='Show it again';v.innerHTML='<p>What was it selling?</p><div>'+['Dental care','Office chairs','No idea'].map(x=>`<button type="button">${x}</button>`).join('')+'</div>';$$('button',v).forEach(x=>x.onclick=()=>{const t=x.textContent;v.innerHTML='<p>'+(t=='No idea'?'Exactly.':'It was a clinic.')+'</p><p class="vs">'+(t=='No idea'?'Your customers wouldn’t know either. The page never says.':t=='Dental care'?'You guessed from the photo. The page never says it.':'Fair. The chairs were the clearest thing on it.')+'</p>'})};
 b.onclick=()=>{s.textContent='';b.disabled=true;v.innerHTML='';g.classList.add('go','dn');if(g.getBoundingClientRect().bottom>innerHeight)g.scrollIntoView({block:'center',behavior:still?'auto':'smooth'});clearTimeout(t);t=setTimeout(ask,5000)}}
// one ad, three shapes: changes by itself until someone picks
{const b=$$('.size .tb button'),f=$('.fm');let k=0,t;const go=i=>{k=i;b.forEach((x,j)=>x.setAttribute('aria-pressed',j==i));f.className='fm f'+i};b.forEach((x,i)=>x.onclick=()=>{clearInterval(t);t=0;go(i);setTimeout(()=>show(f.parentNode),still?0:60)});if(!still)new IntersectionObserver(([e])=>{if(t===0)return;clearInterval(t);t=e.isIntersecting?setInterval(()=>go((k+1)%3),2600):undefined},{threshold:.4}).observe(f.parentNode)}
// pick the searches worth paying for
{const T=[['roof leak help today',1],['roofing jobs near me',0],['roofer near me',1],['how to patch a roof myself',0],['cost to replace a roof',1],['roofing nails',0],['emergency roofer',1],['roof rack for a car',0]],w=$('.tl'),s=$('.terms .vd'),c=$('#tm');
 w.innerHTML=T.map(([t],i)=>`<button type="button" aria-pressed="false" style="--r:${[-5,7,-8,5][i%4]}deg">${t}</button>`).join('');const b=$$('button',w);let hs,hk=0;beat(w,()=>{b.forEach(x=>x.classList.remove('hi'));if(!hs&&!w.dataset.d)b[hk++*3%8].classList.add('hi')},1100);w.addEventListener('pointerdown',()=>{hs=1;b.forEach(x=>x.classList.remove('hi'))});b.forEach(x=>x.onclick=()=>{hs=1;if(w.dataset.d){delete w.dataset.d;b.forEach(y=>{y.className='';y.setAttribute('aria-pressed','false')});s.textContent='';c.textContent='Check my picks'}x.setAttribute('aria-pressed',x.getAttribute('aria-pressed')!='true')});
 c.onclick=()=>{if(w.dataset.d){b[0].click();b[0].setAttribute('aria-pressed','false');return}w.dataset.d=1;let bad=0,miss=0;b.forEach((x,i)=>{const p=x.getAttribute('aria-pressed')=='true';if(p&&!T[i][1])bad++;if(!p&&T[i][1])miss++;setTimeout(()=>x.className=T[i][1]?'yes':'no',still?0:i*90)});s.textContent=bad?(bad==1?'One of those will':['Two','Three','Four','Five','Six','Seven','Eight'][bad-2]+' of those will')+' never buy a roof from you. You’d have paid for '+(bad==1?'the click.':'every click.'):miss?'Nothing wasted. The green ones you skipped are buyers too.':'Spot on. You’d make a good media buyer.';c.textContent='Try again'}}
seen($('.ads'),()=>$('.ads').classList.add('in'),'0px 0px -35% 0px');
// what a message turns into: four pieces of paper nobody had to type
{const li=a=>'<ul>'+a.map(([x,y,n])=>`<li${n?' class="n"':''}><span>${x}</span><b>${y}</b></li>`).join('')+'</ul>',Y='<i class="ty"></i>',
 M=[[['Stock checked','<div class="sh"><svg viewBox="0 0 235 115" aria-hidden="true">'+Array.from({length:32},(_,k)=>'<rect x="'+k%8*30+'" y="'+(k>>3)*30+'" width="25" height="25" rx="3"'+(k>9&&k<14?' class="n"':'')+'/>').join('')+'</svg></div><p>On the shelf and set aside.</p>'],['Order written',li([['White roses','6 buckets'],['Eucalyptus','4 boxes'],['Extra eucalyptus','2 boxes',1]])],['Invoice sent',li([['For','The flower shop'],['Price','No change'],['Due','Friday']])+'<u class="bk">In your books</u>'],['Driver told','<ol class="rt"><li>Bakery on Main</li><li class="n">Your new stop</li><li>Back to the shop</li></ol>']],
 [['Marked urgent','<strong>Today</strong><p>Leak under the sink.</p>'],['Reply sent','<q>We can be there at 3. Is that ok?</q>'],['Booked in','<div class="cal"><i>1</i><i>2</i><i class="n">3</i><i>4</i><i>5</i></div><p>On the crew’s calendar.</p>'],['Job sheet ready',li([['Address',Y],['Photos',Y],['What they said',Y]])]],
 [['Question read','<q>Blue paint. Ok outside?</q>'],['Product list checked',li([['Color','Blue'],['Inside','Yes'],['Outside','Doesn’t say',1]])],['Over to you','<strong>Your call</strong><p>It isn’t sure, so it asks a person before it answers.</p>',1]]],b=$$('.ms button'),t=$('.tk');let hit;
 let T=[];const sheet=([a,c,h])=>{const d=document.createElement('div');d.className='tc'+(h?' hu':'');d.innerHTML=`<h4>${a}</h4>${c}`;return d};
 const go=i=>{T.forEach(clearTimeout);b.forEach((x,j)=>x.setAttribute('aria-pressed',j==i));t.setAttribute('aria-live',hit?'polite':'off');const m=M[i].map(sheet),n=m.length,now=still||!t.children.length;if(now)return t.replaceChildren(...m);
  T=m.map((d,k)=>setTimeout(()=>{const o=[...t.children];if(o[k])o[k].replaceWith(d);else t.append(d);if(k==n-1)[...t.children].slice(n).forEach(x=>x.remove())},k*300))};
 // the panel keeps the height of its tallest answer, so nothing below it moves
 let W;const fit=()=>{if(W==innerWidth)return;W=innerWidth;t.style.minHeight='';const keep=[...t.children];const H=M.map(m=>{t.replaceChildren(...m.map(sheet));return t.offsetHeight});t.replaceChildren(...keep);t.style.minHeight=Math.max(...H)+'px'};addEventListener('resize',fit,{passive:true});document.fonts&&document.fonts.ready.then(()=>{W=0;fit()});b.forEach((x,i)=>x.onclick=()=>{hit=1;go(i);show(t)});go(0);fit();let mk=0;beat(t,()=>hit||go(mk=(mk+1)%3),6500)}

// the list of jobs lights up one at a time
if(!still){const l=$$('#list li');let k=0,t;new IntersectionObserver(([e])=>{clearInterval(t);if(e.isIntersecting)t=setInterval(()=>{l.forEach((x,i)=>x.classList.toggle('hi',i==k));k=(k+1)%l.length},1300)},{threshold:.2}).observe($('#list ul'))}
// each film waits for its reader, plays, idles, rewinds itself and goes again; it rests while off screen
if(!still)$$('.flm video,#hero video').forEach(v=>{let on=0;v.addEventListener('play',()=>{if(!on)v.pause()});new IntersectionObserver(([e])=>{if(e.intersectionRatio>=.45){if(!on){on=1;v.play().catch(()=>{})}}else if(!e.isIntersecting){on=0;v.pause();v.currentTime=0}},{threshold:[0,.45]}).observe(v)});
if(!still)$$('.qa video').forEach(v=>new IntersectionObserver(([e])=>{e.isIntersecting?v.play().catch(()=>{}):v.pause()}).observe(v));
$$('.jn').forEach(e=>seen(e,()=>e.classList.add('in'),'0px 0px -12% 0px'));$$('.pg3').forEach(e=>seen(e,()=>e.classList.add('in')));$$('.sk li').forEach(e=>seen(e,()=>e.classList.add('in'),'0px 0px -4% 0px'));

// tap a film to see it again from the start. A phone saving its battery won't start films by itself, so the first touch does it
$$('.flm video,#hero video').forEach(v=>v.addEventListener('click',()=>{v.currentTime=0;v.play().catch(()=>{})}));
if(!still){const go=()=>$$('video').forEach(v=>{const q=v.getBoundingClientRect();if(v.paused&&q.width&&q.bottom>0&&q.top<innerHeight&&getComputedStyle(v).visibility!='hidden')v.play().catch(()=>{})});['touchend','click'].forEach(e=>addEventListener(e,go,{passive:true}))}
// tap any piece of client work to see it full size
const view=(()=>{const D=document.createElement('dialog');D.className='vw';D.innerHTML='<div class="st8"></div><div class="vb"><p aria-live="polite"></p><div><button type="button" class="vp">Back</button><button type="button" class="vn">Next</button><button type="button" class="vc">Close</button></div></div>';document.body.append(D);
 const S=$('.st8',D),C=$('p',D);let G=[],k=0,from;
 const put=d=>{near(G[k]);const o=G[k],vid=o.tagName=='VIDEO',n=document.createElement(vid?'video':'img');n.width=o.getAttribute('width');n.height=o.getAttribute('height');
  if(vid){n.poster=o.poster;n.muted=n.loop=n.playsInline=true;n.preload='auto';n.src=o.getAttribute('src');still?n.controls=true:n.play().catch(()=>{})}else{const f=o.getAttribute('src'),g=f.slice(2);n.src=/^(w4|w5n|w7|f3|f4|f5n|si4|si5)\.webp$/.test(g)?'i/b/'+g:f;n.alt=''}
  S.scrollTop=0;S.replaceChildren(n);C.textContent=o.dataset.al||o.getAttribute('alt')||o.getAttribute('aria-label');
  if(!still){const q=o.getBoundingClientRect(),z=n.getBoundingClientRect();n.animate(d==0&&q.width&&z.width?[{transform:`translate(${q.left+q.width/2-z.left-z.width/2}px,${q.top+q.height/2-z.top-z.height/2}px) scale(${q.width/Math.min(z.width,z.height*o.getAttribute("width")/o.getAttribute("height"))})`},{transform:'none'}]:[{transform:`translateX(${d*60}vw) rotate(${d*4}deg)`},{transform:'none'}],{duration:420,easing:'cubic-bezier(.2,.9,.25,1)'})}};
 const step=d=>{k=(k+d+G.length)%G.length;put(d)};
 $('.vp',D).onclick=()=>step(-1);$('.vn',D).onclick=()=>step(1);$('.vc',D).onclick=()=>D.close();S.onclick=e=>{if(e.target==S)D.close()};
 D.addEventListener('keydown',e=>{if(e.key=='ArrowRight')step(1);if(e.key=='ArrowLeft')step(-1)});let x0,y0;S.addEventListener('touchstart',e=>{x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});S.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-x0,y=e.changedTouches[0].clientY-y0;if(G.length>1&&Math.abs(d)>50&&Math.abs(d)>Math.abs(y)*1.4)step(d<0?1:-1)},{passive:true});
 D.addEventListener('close',()=>{if(D.open)return;S.replaceChildren();document.documentElement.style.overflow='';from&&from.focus({preventScroll:true})});
 return el=>{const w=el.closest('.wl,.fg,.open3,.tools,.read,.thru,.ads,.fm,.kp,.ty3,.bv,.ph');G=w.matches('.bv,.ph')?[el]:$$('img,video',w);k=G.indexOf(el);from=el.closest('[tabindex],button')||el;D.classList.toggle('one',G.length<2);D.classList.toggle('tall',el.getAttribute('height')/el.getAttribute('width')>2.4);document.documentElement.style.overflow='hidden';D.showModal();put(0)}})();
$$('.wl,.fg,.open3,.tools,.read,.thru,.ads,.fm,.kp').forEach(w=>$$('img,video',w).forEach(m=>{const t=m.getAttribute('alt')||m.getAttribute('aria-label');m.dataset.al=t;m.classList.add('zm');m.tabIndex=0;m.setAttribute('role','button');m.setAttribute('aria-label','Open: '+t);m.addEventListener('click',()=>view(m));m.addEventListener('keydown',e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();view(m)}})}));
$$('.shop .bv,.shop .ph').forEach(w=>{w.classList.add('zm');w.addEventListener('click',()=>view($('.on',w)))});

// a service's headline is there before the words under it
$$('.hd h2').forEach(h=>new IntersectionObserver(([e],o)=>{if(e.isIntersecting){h.classList.add('in');o.disconnect()}},{root:document,rootMargin:'0px 0px 40px 0px'}).observe(h));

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
