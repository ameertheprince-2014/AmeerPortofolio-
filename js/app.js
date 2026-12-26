import {builds, email, github, login} from './content.js';
import {workGrid, project, recent, projectLinks, external, escape as e} from './layout.js';
import {model, sync, projects, webURL} from './github.js';
import {icon as i} from './icons.js';
import {galleries} from './media.js';

const $=(query,base=document)=>base.querySelector(query);
const $$=(query,base=document)=>Array.from(base.querySelectorAll(query));
const modal=$('#modal');
const getItem=id=>projects().find(p=>p.id===id)||project(id);
let filter='All projects',timer,draft='',lightbox;
function notify(msg){
  $('#notice').textContent=msg;
  clearTimeout(timer);timer=setTimeout(()=>$('#notice').textContent='',2800);
}
function autoTheme(){const hour=new Date().getHours();return hour>=7&&hour<19?'light':'dark';}
function applyTheme(value,manual=false){
  const root=document.documentElement;
  if(value==='toggle')value=root.dataset.theme==='light'?'dark':'light';
  root.dataset.theme=value;
  $('meta[name=theme-color]').content=value==='dark'?'#000000':'#eeeeee';
  $$('.themes button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.set===value));
  if(manual){try{localStorage.setItem('ameer-color-manual',value);}catch{}}
}
function theme(value){
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(document.startViewTransition&&!reduced){document.startViewTransition(()=>applyTheme(value,true));}
 else applyTheme(value,true);
}
applyTheme(localStorage.getItem('ameer-color-manual')||autoTheme());
setInterval(()=>{try{if(!localStorage.getItem('ameer-color-manual'))applyTheme(autoTheme());}catch{}},60000);

function portraits() {
  const image=webURL(model.source.profile.avatar_url);
  if(image && new URL(image).hostname==='avatars.githubusercontent.com'){
    $$('[data-avatar]').forEach(node=>{
      if(node.src===image) return;
      node.onerror=()=>{node.onerror=null;node.src='/media/ameer.jpg';};
      node.src=image;
    });
  }
}
function showGrid(){
  if(!$('#grid'))return;
  $('#grid').innerHTML=workGrid(filter);
  $$('[data-group]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.group===filter));
}
function renderPublic(){
  const p=model.source.profile,n=projects().length;
  $$('[data-recent]').forEach(node=>node.innerHTML=recent());
  $$('[data-links]').forEach(node=>node.outerHTML=projectLinks(project(node.dataset.links)));
  showGrid();
  const fields={'project-count':n+(n===1?' project':' projects'),count:n,name:p.name||'Ameer Marwan',
    repos:p.public_repos,followers:p.followers,location:p.location?.trim()||'Saudi Arabia'};
  for(const [key,text] of Object.entries(fields))$$('[data-'+key+']').forEach(node=>node.textContent=text);
  portraits();
}
async function refresh(force=false){
  const old=model.source;
  if(force && model.status==='loading')return;
  const promise=sync(force);
  for(const button of $$('[data-sync]')){button.disabled=true;button.textContent='Syncing…';}
  await promise;
  if(document.activeElement?.matches('[data-sync]'))document.activeElement.blur();
  if(old!==model.source || force || old.checked) renderPublic();
  else $$('[data-recent]').forEach(node=>node.innerHTML=recent());
  if(force)notify(model.status==='synced'?'Updated from GitHub':'GitHub unavailable. Showing saved data.');
}
refresh();
setInterval(()=>{if(!document.hidden)refresh();},2*60*1000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&Date.now()-(model.source.checked||0)>120000)refresh();});
function present(title,html,style='',action=''){
 modal.className=style;
 modal.innerHTML=`<div class="dialoghead"><b>${e(title)}</b><div class="row">${action}<button class="circle" data-close aria-label="Close">${i('x')}</button></div></div>${html}`;
 if(!modal.open)modal.showModal();
}
function photo(id,at){
 const p=project(id),items=galleries[id].images,k=(at+items.length)%items.length;
 lightbox={id,k};
 present(p.name,`<img class="large" src="/media/${items[k]}" alt="${p.name} image ${k+1}">
 <div class="row between image-nav"><button aria-label="Previous image" data-slide="-1" class="circle flip">${i('chevron-right')}</button><span aria-live="polite">${k+1} / ${items.length}</span><button aria-label="Next image" data-slide="1" class="circle">${i('chevron-right')}</button></div>`,'media',`<a class="button" href="${p.projectURL}">View project</a>`);
}
async function copy(value){
 try{await navigator.clipboard.writeText(value);}
 catch {
  const area=document.createElement('textarea');area.value=value;area.style.position='fixed';area.style.top='0';
  document.body.appendChild(area);area.select();const copied=document.execCommand('copy');area.remove();
  if(!copied){window.prompt('Copy this text',value);return;}
 }
 notify('Copied to clipboard');
}
function closeModal(){if(modal.open)modal.close();}
modal.addEventListener('close',()=>{modal.replaceChildren();lightbox=undefined;});
modal.addEventListener('click',ev=>{if(ev.target===modal){const r=modal.getBoundingClientRect();if(ev.clientX<r.left||ev.clientX>r.right||ev.clientY<r.top||ev.clientY>r.bottom)closeModal();}});
const requested=new URLSearchParams(location.search).get('project');
const form=$('#brief');
if(form){
 const updateTime=()=>$('#clock').textContent=new Date().toLocaleTimeString('en-US',{timeZone:'Asia/Riyadh',hour:'numeric',minute:'2-digit'})+' · Saudi Arabia';
 updateTime();setInterval(updateTime,30000);
 function answers(){
   $('#answers').textContent=$$('input:checked',form).map(x=>x.value).join(' · ')||'Your answers will collect here';
 }
 if(requested){
   const item=projects().find(x=>x.name===requested);
   if(item){form.elements.Topic.value='Project feedback';form.elements.Message.value='Hi Ameer, I’m writing about '+item.name+'. ';answers();}
 }
 form.addEventListener('change',answers);
 form.addEventListener('input',()=>$('#draft').hidden=true);
 form.addEventListener('submit',event=>{
   event.preventDefault();
   const values=Object.fromEntries(new FormData(form));
   const subject='Portfolio · '+(values.Topic||'Get in touch')+' · '+values.Name.replace(/[\r\n]/g,'');
   const context=['Topic','Focus','Timing'].filter(key=>values[key]).map(key=>key+' — '+values[key]).join('\n');
   draft=[values.Message,context,values.Name+'\n'+values.Email].filter(Boolean).join('\n\n');
   $('#draft').hidden=false;
   $('#draft pre').textContent=draft;
   $('#draft').focus();
   $('#draft').scrollIntoView({block:'center'});
   $('#email-draft').href='mailto:'+email+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(draft);
 });
}
document.addEventListener('click',event=>{
 const b=event.target.closest('button');if(!b)return;
 const d=b.dataset;
 if(d.set)theme(d.set);

 if(d.group){filter=d.group;showGrid();}


 if(d.share){
  closeModal();
  const p=getItem(d.share);
  copy(new URL(d.share==='tour'?'/':p.projectURL,location.origin).href);
 }
 if('sync'in d)refresh(true);
 if('close'in d)closeModal();
 if('photo'in d)photo(d.id,+d.photo);
 if(d.slide)photo(lightbox.id,lightbox.k+Number(d.slide));


 if('next'in d){
   const target=$$('fieldset',form)[Number(d.next)+1];
   target.scrollIntoView({block:'center'});$('input',target).focus({preventScroll:true});
 }
 if('draft'in d)copy(draft);
});
document.addEventListener('keydown',ev=>{
 if(ev.target.matches('input,textarea,select'))return;
 if(modal.open&&lightbox&&['ArrowLeft','ArrowRight'].includes(ev.key)){
  ev.preventDefault();photo(lightbox.id,lightbox.k+(ev.key==='ArrowRight'?1:-1));

 }
});
for(const node of $$('.stories,.categories,.filters')){
 node.addEventListener('wheel',event=>{
  if(Math.abs(event.deltaX)>=Math.abs(event.deltaY)||event.shiftKey)return;
  if((event.deltaY<0&&node.scrollLeft>0)||(event.deltaY>0&&node.scrollLeft+node.clientWidth<node.scrollWidth-2)){
   node.scrollLeft+=event.deltaY;event.preventDefault();
  }
 },{passive:false});
}



import {initExperience} from './experience.js';
initExperience({model,projects,builds,email,github,refresh,notify,present,icon:i});

const feedback=document.querySelector('#feedback');
feedback?.addEventListener('submit',event=>{event.preventDefault();const data=new FormData(feedback);const status=document.createElement('p');status.className='feedback-success';status.textContent='Thanks for your feedback — it has been recorded on this page.';feedback.querySelector('.feedback-success')?.remove();feedback.append(status);feedback.reset();try{localStorage.setItem('ameer-feedback',JSON.stringify({rating:data.get('rating'),comment:data.get('comment'),savedAt:Date.now()}));}catch{}});

if(document.body.dataset.page==='watch'){
  let saved={};
  try{saved=JSON.parse(localStorage.getItem('ameer-watch-state')||'{}')||{};}catch{saved={};}
  saved.watchlist=Array.isArray(saved.watchlist)?saved.watchlist:[];
  const persist=()=>localStorage.setItem('ameer-watch-state',JSON.stringify(saved));
  document.querySelectorAll('[data-watch-post]').forEach(post=>{
    const id=post.dataset.watchPost; const state=saved[id]||{};
    const count=post.querySelector('[data-like-count]'); if(count)count.textContent=state.likes||0;
    if(state.liked){post.querySelector('[data-watch-like]')?.classList.add('is-liked');post.querySelector('[data-watch-like]')?.setAttribute('aria-pressed','true');}
    if(state.saved){post.querySelector('[data-watch-save]')?.classList.add('is-saved');post.querySelector('[data-watch-save]')?.setAttribute('aria-pressed','true');}
    (state.comments||[]).forEach(text=>{const p=document.createElement('p');p.textContent=text;post.querySelector('.watch-comments')?.append(p);});
  });
  document.addEventListener('click',event=>{
    const post=event.target.closest('[data-watch-post]'); if(!post)return; const id=post.dataset.watchPost; saved[id] ||= {likes:0,comments:[]};
    if(event.target.closest('[data-watch-play]')){const media=post.querySelector('.watch-media');const video=media.querySelector('video');if(video){if(video.paused){video.play().catch(()=>{});media.classList.add('is-playing');}else{video.pause();media.classList.remove('is-playing');}}else{media.classList.toggle('is-playing');}notify(media.classList.contains('is-playing')?'Preview playing':'Preview paused');}
    if(event.target.closest('[data-watch-like]')){saved[id].liked=!saved[id].liked;saved[id].likes=Math.max(0,(saved[id].likes||0)+(saved[id].liked?1:-1));const button=post.querySelector('[data-watch-like]');post.querySelector('[data-like-count]').textContent=saved[id].likes;button.classList.toggle('is-liked',saved[id].liked);button.setAttribute('aria-pressed',String(saved[id].liked));notify(saved[id].liked?'Liked and saved':'Like removed');persist();}
    if(event.target.closest('[data-watch-save]')){saved[id].saved=!saved[id].saved;const button=post.querySelector('[data-watch-save]');button.classList.toggle('is-saved',saved[id].saved);button.setAttribute('aria-pressed',String(saved[id].saved));saved.watchlist=saved.watchlist.filter(x=>x!==id);if(saved[id].saved)saved.watchlist.push(id);if(!saved[id].saved&&document.querySelector('[data-watch-mode="watchlist"].is-active'))post.hidden=true;notify(saved[id].saved?'Added to Watchlist':'Removed from Watchlist');persist();}
    if(event.target.closest('[data-watch-comment]')){const form=post.querySelector('.watch-comment-form');form.hidden=!form.hidden;if(!form.hidden)form.querySelector('input').focus();}
    if(event.target.closest('[data-watch-copy]'))copy(location.href+'#'+id);
    if(event.target.closest('[data-watch-share]')){copy(location.href+'#'+id);notify('Share link copied');}
  });
  document.querySelectorAll('.watch-comment-form').forEach(form=>form.addEventListener('submit',event=>{event.preventDefault();const post=form.closest('[data-watch-post]'),id=post.dataset.watchPost,text=form.elements.comment.value.trim();if(!text)return;saved[id] ||= {likes:0,comments:[]};saved[id].comments.push(text);const p=document.createElement('p');p.textContent=text;post.querySelector('.watch-comments').append(p);form.reset();form.hidden=true;persist();}));
  if('IntersectionObserver' in window){
    const watchObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
      const video=entry.target.querySelector('video'); if(!video)return;
      if(entry.isIntersecting && entry.intersectionRatio>.65){
        document.querySelectorAll('[data-watch-post] video').forEach(other=>{if(other!==video){other.pause();other.closest('.watch-media')?.classList.remove('is-playing');}});
        video.play().then(()=>entry.target.querySelector('.watch-media')?.classList.add('is-playing')).catch(()=>{});
      }else{video.pause();entry.target.querySelector('.watch-media')?.classList.remove('is-playing');}
    }),{threshold:[.65,.9]});
    document.querySelectorAll('[data-watch-post]').forEach(post=>watchObserver.observe(post));
  }
}
if(document.body.dataset.page==='work'){
  const page=$('.projects-page');
  if(page&&!$('.project-showcase',page)){
    page.insertAdjacentHTML('afterbegin',`<section class="project-showcase"><div class="showcase-copy"><span class="eyebrow">SELECTED BUILD · 01</span><h2>AstraForge, then and now.</h2><p>Drag the divider to see how the first space guide evolved into an immersive lunar experience.</p><a class="button primary" href="/work/astraforge/">Open AstraForge ${i('arrow-up-right',15)}</a></div><div class="project-compare" style="--split:50%"><div class="compare-before" aria-hidden="true"><h3>Explore the Final Frontier 🚀</h3><p>Welcome to AstraForge, your simple guide to stars and space! ⭐</p><span class="compare-launch">Launch Mission</span><div class="compare-panel"><b>🪐 Planets</b><p>From rocky Mars to giant Jupiter, check out our solar system! 🌍</p></div><div class="compare-panel"><b>🛰️ Missions</b><p>Follow the rockets and telescopes exploring deep space. 🔭</p></div></div><div class="compare-after"><img src="/media/astraforge.jpg" alt="Current AstraForge: astronaut on the Moon looking toward Earth" loading="lazy"><span class="compare-after-title">ASTRAFORGE</span></div><span class="compare-label compare-label-before">First version</span><span class="compare-label compare-label-after">Current version</span><span class="compare-divider" aria-hidden="true"><span>‹ ›</span></span><input class="compare-range" type="range" min="0" max="100" value="50" aria-label="Compare the first and current AstraForge designs"></div></section>`);
    const compare=page.querySelector('.project-compare');
    compare.querySelector('.compare-range').addEventListener('input',event=>compare.style.setProperty('--split',event.target.value+'%'));
  }
}

if(document.body.dataset.page==='watch'){
  document.addEventListener('click',event=>{
    const button=event.target.closest('[data-watch-prev],[data-watch-next]'); if(!button)return;
    const feed=document.querySelector('.watch-feed'); const cards=[...document.querySelectorAll('[data-watch-post]')]; if(!feed||!cards.length)return;
    const current=cards.findIndex(card=>{const box=card.getBoundingClientRect();return box.top>=-20&&box.top<innerHeight*.45;});
    const direction=button.hasAttribute('data-watch-next')?1:-1;
    const target=cards[Math.max(0,Math.min(cards.length-1,(current<0?0:current)+direction))];
    target?.scrollIntoView({behavior:'smooth',block:'start'});
  });
}

if(document.body.dataset.page==='watch'){
  const page=document.querySelector('.watch-page');
  const feed=page?.querySelector('.watch-feed');
  if(page&&feed){
    feed.querySelectorAll('.watch-actions').forEach(actions=>{if(!actions.querySelector('[data-watch-copy]')){const button=document.createElement('button');button.type='button';button.dataset.watchCopy='';button.setAttribute('aria-label','Copy video link');button.textContent='⧉';actions.append(button);}});
    const tabs=document.createElement('div');
    tabs.className='watch-mode-switch';
    tabs.innerHTML='<button type="button" class="is-active" data-watch-mode="videos">Videos</button><button type="button" data-watch-mode="posts">Posts</button>';
    page.prepend(tabs);
    const posts=[
      ['codeverse-post','Codeverse','A coding space where ideas become interactive worlds.','codeverse.jpg'],
      ['agripulse-post','AgriPulse','Technology that helps us understand and care for the systems that feed us.','agripulse.jpg'],
      ['astraforge-post','AstraForge','A space-focused experiment built to make exploration feel tangible.','astraforge.jpg'],
      ['opcode-post','Opcode','A focused coding study shaped around rhythm, clarity and useful detail.','opcode.jpg'],
      ['atlasia-post','Atlasia','A visual journey through places, stories and the details that make them memorable.','castle.jpg']
    ];
    const postsWrap=document.createElement('div');
    postsWrap.className='watch-posts';
    postsWrap.hidden=true;
    postsWrap.innerHTML=posts.map(([id,title,copy,image])=>`<article class="watch-post-card" data-watch-post="${id}"><div class="watch-post-author"><img class="portrait" width="42" height="42" src="/media/ameer.jpg" alt="Ameer Marwan"><div><b>Ameer Marwan</b><small>@ameertheprince · Creative developer</small></div><span class="watch-post-more">•••</span></div><p class="watch-post-copy">${copy}</p><img class="watch-post-image" src="/media/${image}" alt="${title} project image"><div class="watch-post-card-body"><div class="watch-post-card-actions"><button type="button" data-watch-comment aria-label="Comment on ${title}">${i('comment',18)}</button><button type="button" data-watch-share aria-label="Share ${title}">${i('send',18)}</button><button type="button" data-watch-like aria-label="Like ${title}">${i('heart',18)}<span data-like-count>0</span></button><button type="button" data-watch-save aria-label="Save ${title}">${i('bookmark',18)}</button></div><form class="watch-comment-form" hidden><input name="comment" maxlength="240" placeholder="Write a comment…"><button class="button" type="submit">Post</button></form><div class="watch-comments" aria-live="polite"></div></div></article>`).join('');
    page.append(postsWrap);
    postsWrap.querySelectorAll('.watch-comment-form').forEach(form=>form.addEventListener('submit',event=>{event.preventDefault();const post=form.closest('[data-watch-post]'),text=form.elements.comment.value.trim();if(!text)return;let saved={};try{saved=JSON.parse(localStorage.getItem('ameer-watch-state')||'{}')||{};}catch{}const id=post.dataset.watchPost;saved[id] ||= {likes:0,comments:[]};saved[id].comments.push(text);const item=document.createElement('p');item.textContent=text;post.querySelector('.watch-comments').append(item);form.reset();form.hidden=true;localStorage.setItem('ameer-watch-state',JSON.stringify(saved));}));
    const applyMode=mode=>{let saved={};try{saved=JSON.parse(localStorage.getItem('ameer-watch-state')||'{}')||{};}catch{};tabs.querySelectorAll('button').forEach(item=>item.classList.toggle('is-active',item.dataset.watchMode===mode));feed.hidden=mode==='posts';postsWrap.hidden=mode!=='posts';page.querySelector('.watch-feed-nav')?.toggleAttribute('hidden',true);feed.querySelectorAll('[data-watch-post]').forEach(card=>card.hidden=mode==='watchlist'&&!saved[card.dataset.watchPost]?.saved);};
    tabs.addEventListener('click',event=>{const button=event.target.closest('[data-watch-mode]');if(!button)return;applyMode(button.dataset.watchMode);});
  }
}

const scrollProgress=document.querySelector('.scroll-progress span');
function updateScrollProgress(){if(!scrollProgress)return;const max=document.documentElement.scrollHeight-innerHeight;scrollProgress.style.transform=`scaleX(${max>0?scrollY/max:0})`;}
addEventListener('scroll',updateScrollProgress,{passive:true});addEventListener('resize',updateScrollProgress);updateScrollProgress();

const topHeader=document.querySelector('.glass-header');
function updateHeaderGlass(){topHeader?.classList.toggle('is-scrolled',scrollY>18);}
addEventListener('scroll',updateHeaderGlass,{passive:true});updateHeaderGlass();
const revealItems=document.querySelectorAll('main .card,main .heading,main .project-card,main .site-footer');
revealItems.forEach((el,index)=>{el.classList.add('reveal');el.style.transitionDelay=`${Math.min(index*45,360)}ms`;});
if('IntersectionObserver' in window){const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');revealObserver.unobserve(entry.target)}}),{threshold:.08});revealItems.forEach(el=>revealObserver.observe(el));}else revealItems.forEach(el=>el.classList.add('is-visible'));
const footerTop=document.querySelector('.footer-top');
footerTop?.addEventListener('click',event=>{event.preventDefault();window.scrollTo({top:0,behavior:'smooth'});});
const siteIntro=document.querySelector('.site-intro');
document.querySelectorAll('img').forEach(img=>img.addEventListener('error',()=>{
  if(img.dataset.fallback==='1') return;
  img.dataset.fallback='1';
  img.src='/media/about-uploaded.png';
},{once:true}));
if(siteIntro){
  try{
    if(sessionStorage.getItem('ameer-intro-played')==='1') siteIntro.remove();
    else {sessionStorage.setItem('ameer-intro-played','1');setTimeout(()=>siteIntro.remove(),2400);}
  }catch{setTimeout(()=>siteIntro.remove(),2400);}
}

if(document.body.dataset.page==='vision'){
  const hero=document.querySelector('.vision-hero');
  if(hero){
    const journey=document.createElement('section');
    journey.className='card journey-card glow';
    journey.innerHTML='<span class="eyebrow">THE CODING JOURNEY</span><h2>Every milestone becomes a new starting point.</h2><p class="journey-intro">From curiosity at school to ideas built for the future.</p><svg class="journey-route" viewBox="0 0 900 110" preserveAspectRatio="none" aria-hidden="true"><path class="journey-track" d="M10 75 C130 15 190 15 300 70 S490 125 590 55 S760 15 890 70"/><path class="journey-progress" d="M10 75 C130 15 190 15 300 70 S490 125 590 55 S760 15 890 70" pathLength="100"/><circle class="journey-dot" cx="150" cy="36" r="9"/><circle class="journey-dot" cx="450" cy="94" r="9"/><circle class="journey-dot" cx="750" cy="29" r="9"/></svg><div class="journey-timeline"><div class="journey-step"><span>01</span><div><b>Graduate from school</b><p>Build a strong foundation and stay curious about how the world works.</p></div></div><div class="journey-step"><span>02</span><div><b>Take the first coding step</b><p>Turn questions into small experiments, then turn experiments into useful interfaces.</p></div></div><div class="journey-step"><span>03</span><div><b>Build a purposeful future</b><p>Keep learning, collaborate boldly and create technology people can understand.</p></div></div></div>';
    hero.after(journey);
    const route=journey.querySelector('.journey-progress');
    const dots=[...journey.querySelectorAll('.journey-dot')];
    let journeyFrame=0;
    const updateJourney=()=>{journeyFrame=0;const rect=journey.getBoundingClientRect();const progress=Math.max(0,Math.min(1,(innerHeight-rect.top)/(innerHeight+rect.height*.35)));route.style.strokeDashoffset=String(100-progress*100);dots.forEach((dot,index)=>dot.classList.toggle('active',progress>=(index+1)/3-.1));};
    const queueJourney=()=>{if(!journeyFrame)journeyFrame=requestAnimationFrame(updateJourney);};
    if(matchMedia('(prefers-reduced-motion: reduce)').matches){route.style.strokeDashoffset='0';dots.forEach(dot=>dot.classList.add('active'));}
    else{addEventListener('scroll',queueJourney,{passive:true});addEventListener('resize',queueJourney);queueJourney();}
    const learning=document.createElement('section');
    learning.className='card learning-next glow';
    learning.innerHTML='<span class="eyebrow">WHAT I’M LEARNING NEXT</span><h2>Sharper tools. Bigger questions.</h2><p>I’m going deeper into AI-assisted development, 3D experiences, data visualization and accessible product design.</p><div class="learning-tags"><span>AI experiments</span><span>Three.js worlds</span><span>Data storytelling</span><span>Accessible interfaces</span></div>';
    document.querySelector('.principles')?.before(learning);
  }
}
