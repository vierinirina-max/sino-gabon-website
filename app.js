const ids=['home','about','services','study','faq','contact','apply','thanks'];
let L='fr',step=0,result='',data={},files=[];try{L=localStorage.lang||'fr'}catch(e){}
let T;
const wa=(t='')=>`https://wa.me/${CFG.wa}?text=${encodeURIComponent(t)}`;
const sec=(h,cls='')=>`<section class="${cls}"><div class="w">${h}</div></section>`;
const items=a=>`<div class="grid">${a.map(x=>`<div class="item"><h3>${x[0]}</h3><p>${x[1]}</p></div>`).join('')}</div>`;
const photo=(i,s='')=>`<div class="ph" role="img" aria-label="${T.ph[i]}" style="${CFG.photos[i]?`background-image:url('${CFG.photos[i]}');`:''}${s}">${CFG.photos[i]?'':'Photo: '+T.ph[i]}</div>`;
const btn=()=>`<div class="row"><a class="b" href="#apply">${T.apply}</a><a class="b g" href="${wa()}" target="_blank" rel="noopener">${T.talk}</a></div>`;
const steps=()=>`<h2>${T.wt}</h2><ol class="steps">${T.w.map(x=>`<li><h3>${x[0]}</h3>${x[1]}</li>`).join('')}</ol>`;
const why=()=>`<div class="split"><div><h2>${T.yt}</h2>${T.y.map(x=>`<p><b>${x[0]}.</b> ${x[1]}</p>`).join('')}</div>${photo(6)}</div>`;
const faq=n=>T.f.slice(0,n).map(x=>`<details><summary>${x[0]}</summary><p>${x[1]}</p>${x===T.f[7]?docList():''}</details>`).join('');
const countries=()=>{const g=['linear-gradient(#009e60 33%,#fcd116 33% 66%,#3a75c4 66%)','linear-gradient(90deg,#f77f00 33%,#fff 33% 66%,#009e60 66%)','linear-gradient(90deg,#007a5e 33%,#ce1126 33% 66%,#fcd116 66%)'];return `<h2>${T.ct}</h2><div class="grid">${T.cn.map((n,i)=>`<div><div class="flag" style="background:${g[i]}">${i==2?'★':''}</div><h3>${n}</h3></div>`).join('')}</div>`};
const field=(s,key)=>{const[n,t='text']=s.split('|'),o=t.replace('?',''),r=t.endsWith('?')||(o=='file'&&files.length)?'':'required',v=data[key]?.[1]||'',e=v.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;'),a=`name="${key}" data-l="${n}" ${r}`;
return `<label>${n}${r?' *':''}${o=='area'?`<textarea rows="4" ${a}>${e}</textarea>`:o=='file'?`<input type="file" multiple accept=".pdf,.jpg,.jpeg,.png" ${a}>${files.length?`<small>${v}</small>`:''}`:o.includes(',')?`<select ${a}><option value="">…</option>${o.split(',').map((x,i)=>`<option value="${i}" ${v===String(i)?'selected':''}>${x}</option>`).join('')}</select>`:`<input type="${o}" value="${e}" ${a}>`}</label>`};
const consent=`<label><input type="checkbox" required> `;
const summary=()=>Object.values(data).map(([l,v,x])=>l+': '+(x||v)).join('\n');
const outcome=()=>`<p class="note" role="alert">${T.pv}</p><div class="row"><a class="b" href="mailto:${CFG.email}?subject=${CFG.name}&body=${encodeURIComponent(summary())}">${T.mail}</a><a class="b g" target="_blank" rel="noopener" href="${wa(summary())}">WhatsApp</a></div>`;
function send(contact){if(!/^http/.test(location.protocol)||/claude/.test(location.hostname)){result='preview';render();return}
const f=document.createElement('form');f.method='POST';f.action='https://formsubmit.co/'+CFG.email;f.enctype='multipart/form-data';f.hidden=true;
const add=(n,v)=>{const i=document.createElement('input');i.type='hidden';i.name=n;i.value=v;f.append(i)};
add('_subject',CFG.name+(contact?' : question':' : candidature'));add('_template','table');add('_next',location.origin+location.pathname+'#thanks');
add('email',(data[contact?'c1':'0-7']||[])[1]||'');Object.values(data).forEach(([l,v,x])=>add(l,x||v));
if(!contact)files.forEach((file,n)=>{const i=document.createElement('input');i.type='file';i.name='attachment'+(n+1);const d=new DataTransfer;d.items.add(file);i.files=d.files;f.append(i)});
document.body.append(f);f.submit()}
function form(contact){if(result)return `<form>${outcome()}</form>`;
if(contact)return `<form data-contact>${[T.fl[0][0],T.fl[0][7],T.msg+'|area'].map((s,i)=>field(s,'c'+i)).join('')}${consent}${T.ok}</label><button class="b">${T.sm}</button></form>`;
return `<form><progress max="5" value="${step+1}"></progress><h3>${step+1}/5 · ${T.steps[step]}</h3>${step<4?T.fl[step].map((s,i)=>field(s,step+'-'+i)).join(''):consent+T.ok+' *</label>'}<div class="row">${step?`<button type="button" class="b g" data-back>${T.back}</button>`:''}<button class="b">${step<4?T.next:T.send}</button></div></form>`}
const gallery=()=>sec(`<h2>${T.gt}</h2>`,'gh')+`<div class="mq"><div>${[...GAL,...GAL].map((u,i)=>`<img src="${u}" alt="" loading="lazy" ${i<GAL.length?'':'aria-hidden="true"'}>`).join('')}</div></div>`;
const docList=()=>`<ol class="dl">${T.dl.map(x=>`<li>${x}</li>`).join('')}</ol><p>${T.dn}</p>`;
const papers=()=>`<h2>${T.ex}</h2><p>${T.exn}</p><div class="docs">${DOCS.map((u,i)=>`<img src="${u}" alt="${T.dal[i]}" tabindex="0" loading="lazy">`).join('')}</div>`;
const quotes=()=>`<div class="grid">${T.q.map(x=>`<figure class="item"><blockquote>${x}</blockquote><figcaption>${T.qn}</figcaption></figure>`).join('')}</div>`;
const prices=()=>`<h2>${T.pt}</h2><div class="grid">${T.pf.map(([n,pr,l])=>`<div class="item"><h3>${n}</h3><p class="price">${pr}</p><ul>${l.map(x=>`<li>${x}</li>`).join('')}</ul></div>`).join('')}</div><p class="note">${T.pn}</p>${btn()}`;
const chats=()=>`<h2>${T.ch}</h2><p>${T.cn2}</p><div class="docs chats">${CHATS.map((u,i)=>`<figure><img src="${u}" alt="${T.cc[i]}" tabindex="0" loading="lazy"><figcaption>${T.cc[i]}</figcaption></figure>`).join('')}</div>`;
const HERO='/assets/img/fond-accueil.jpg';
const hero=()=>{const sl=[CFG.photos[0],CFG.photos[1],GAL[4]];return `<div class="hw"><div class="hero" style="--bg-img:url('${HERO}')">
<p class="eye">${T.ek}</p><h1><span>${T.h[0]}</span> <b>${T.h[1]}</b><br><span>${T.h[2]}</span> <b>${T.h[3]}</b></h1>
<div class="stage"><div class="side"><h3>${T.ct}</h3><p>${T.cx}</p><div class="row"><a class="b" href="#apply">${T.apply}</a><a class="b g" href="#services">${T.disc}</a></div></div>
<div class="arch"><img src="${CFG.photos[2]}" alt="${T.ph[2]}"><div class="glass tag"><strong>${T.d3}</strong><small>${T.pv3}</small></div></div>
<div class="glass slider">${sl.map((u,i)=>`<figure class="${i?'':'on'}"><img src="${u}" alt=""><figcaption><b>${T.sl[i]}</b>${T.sd[i]}</figcaption></figure>`).join('')}<div class="ctl"><button type="button" data-slide="-1" aria-label="${T.prev}">‹</button><button type="button" data-slide="1" aria-label="${T.nxt}">›</button></div></div></div></div></div>`};
function slide(d){const a=[...app.querySelectorAll('.slider figure')];if(!a.length)return;const i=a.findIndex(x=>x.classList.contains('on'));a[i].classList.remove('on');a[(i+d+a.length)%a.length].classList.add('on')}
setInterval(()=>{const q=app.querySelector('.slider');if(q&&!q.matches(':hover,:focus-within')&&!matchMedia('(prefers-reduced-motion:reduce)').matches)slide(1)},4500);
addEventListener('click',e=>{if(e.target.dataset.slide)slide(+e.target.dataset.slide)});
addEventListener('scroll',()=>{const h=document.documentElement;h.style.setProperty('--sp',scrollY/Math.max(1,h.scrollHeight-innerHeight));h.classList.toggle('sc',scrollY>30)},{passive:true});
function page(p){
if(p=='thanks')return sec(`<h1>${T.done}</h1>${btn()}`,'c');
const end=sec(`<h2>${T.end}</h2><p>${T.endp}</p>${btn()}`,'dark c');
if(p=='apply')return sec(`<h1 class="c">${T.apply}</h1>${form()}`);
if(p=='about')return sec(`<div class="split"><div><h1>${T.at}</h1><p>${T.a}</p></div>${photo(5)}</div>`)+sec(items(T.m),'soft')+gallery()+end;
if(p=='services')return sec(`<h1>${T.st}</h1>${items(T.s)}`)+sec(prices(),'soft')+end;
if(p=='study')return sec(`<h1>${T.nav[3]}</h1>${why()}`)+sec(`<h2>${T.kt}</h2>${items(T.k)}`,'soft')+sec(steps())+sec(`<h2>${T.dh}</h2>${docList()}`,'soft')+sec(papers())+end;
if(p=='faq')return sec(`<h1>${T.ft}</h1>${faq(9)}`)+end;
if(p=='contact')return sec(`<h1 class="c">${T.nav[5]}</h1><div class="c"><p>${CFG.email}</p><p><a href="https://www.tiktok.com/@sinogabon" target="_blank" rel="noopener">TikTok @sinogabon</a></p><div class="row"><a class="b" target="_blank" rel="noopener" href="${wa()}">WhatsApp +241 062888654</a></div></div>${form(true)}`)+sec(countries(),'soft');
return hero()
+sec(`<h2>${T.vt}</h2>${items(T.v)}`,'soft')+sec(`<h2>${T.st}</h2>${items(T.s)}`)+gallery()+sec(steps(),'soft')+sec(prices())+sec(why())+sec(countries(),'soft')
+sec(`<h2>${T.tt}</h2>${quotes()}`)+sec(chats(),'soft')+sec(`<h2>${T.ft}</h2>${faq(4)}<p><a href="#faq">${T.all}</a></p>`,'soft')+sec(papers())+end}
function render(){T=C[L];document.documentElement.lang=L;const p=ids.includes(location.hash.slice(1))?location.hash.slice(1):'home';
const links=T.nav.map((n,i)=>`<a href="#${ids[i]}" ${ids[i]==p?'aria-current="page"':''}>${n}</a>`).join('');
app.innerHTML=`<header><div class="w"><a class="logo" href="#home"><img src="${LOGO}" alt="Logo ${CFG.name}"></a><nav>${links}</nav><button class="b g" data-lang aria-label="FR / EN">${L=='fr'?'EN':'FR'}</button><a class="b" href="#apply">${T.apply}</a></div></header><main>${page(p)}</main>
<footer class="dark"><div class="w grid"><div><img src="${LOGO}" width="100" height="100" alt=""><p>${T.desc}</p></div><div>${T.nav.map((n,i)=>`<a href="#${ids[i]}">${n}</a><br>`).join('')}</div><div>${T.s.map(x=>x[0]).join('<br>')}</div><div><b>Contact</b><p>${CFG.email}<br>+241 062888654<br><a href="https://www.tiktok.com/@sinogabon" target="_blank" rel="noopener">TikTok @sinogabon</a></p></div><small>© 2026 ${CFG.name}</small></div></footer><a class="b wa" target="_blank" rel="noopener" href="${wa()}">WhatsApp</a>`;reveal()}
function reveal(){const o=new IntersectionObserver(a=>a.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');o.unobserve(x.target)}}));app.querySelectorAll('main section:not(:first-child),.item,ol.steps li').forEach((el,i)=>{el.classList.add('rv');el.style.transitionDelay=(i%4)*90+'ms';el.addEventListener('transitionend',()=>el.style.transitionDelay='0s',{once:true});o.observe(el)})}
function save(f){f.querySelectorAll('[name]').forEach(x=>{if(x.type=='file'){if(x.files.length){files=[...x.files];data[x.name]=[x.dataset.l,files.map(a=>a.name).join(', ')]}}else data[x.name]=[x.dataset.l,x.value,x.tagName=='SELECT'?x.selectedOptions[0].text:'']})}
addEventListener('submit',e=>{e.preventDefault();const f=e.target,c='contact'in f.dataset;save(f);
if(files.reduce((n,x)=>n+x.size,0)>1e7){alertBox(f);return}
if(!c&&step<4){step++;render();scrollTo(0,0);return}send(c)});
function alertBox(f){let n=f.querySelector('.err');if(!n){n=document.createElement('p');n.className='note err';n.role='alert';f.append(n)}n.textContent=T.big}
addEventListener('click',e=>{const t=e.target;if('lang'in t.dataset){const f=app.querySelector('form');f&&save(f);L=L=='fr'?'en':'fr';try{localStorage.lang=L}catch(x){}render()}if('back'in t.dataset){save(t.form);step--;render()}});
addEventListener('hashchange',()=>{data={};files=[];step=0;result='';const go=()=>{render();scrollTo({top:0,behavior:'instant'})};document.startViewTransition?document.startViewTransition(go):go()});render();
