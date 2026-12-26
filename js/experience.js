export function initExperience({model,projects,builds,email,github,refresh,notify,present,icon}){
 const $=q=>document.querySelector(q),$$=q=>[...document.querySelectorAll(q)];
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const nav=$('.glass-nav'),links=$('.nav-links'),marker=$('.liquid-selection'),toggle=$('[data-nav-toggle]');
 function mark(target=links.querySelector('[aria-current]')){
  if(!target){marker.hidden=true;return;}marker.hidden=false;
  const a=links.getBoundingClientRect(),b=target.getBoundingClientRect();
  marker.style.setProperty('--nx',(b.left-a.left)+'px');marker.style.setProperty('--ny',(b.top-a.top)+'px');
  marker.style.setProperty('--nw',b.width+'px');marker.style.setProperty('--nh',b.height+'px');
 }
 function position(value,animate=false){
  const first=nav.getBoundingClientRect();document.documentElement.dataset.nav=value;
  try{localStorage.setItem('ameer-nav',value);}catch{}
  toggle.setAttribute('aria-checked',String(value==='left'));
  toggle.setAttribute('aria-label',value==='left'?'Move navigation to bottom':'Move navigation to left');
  toggle.title=value==='left'?'Move navigation to bottom':'Move navigation to left';
  mark();
  if(animate&&!reduced.matches){
   const last=nav.getBoundingClientRect();
   nav.animate([{translate:(first.left-last.left)+'px '+(first.top-last.top)+'px',opacity:.65,scale:'.94'},{translate:'0px 0px',opacity:1,scale:'1'}],{duration:460,easing:'cubic-bezier(.22,1,.36,1)'});
   $('main').animate([{opacity:.7,translate:'0 8px'},{opacity:1,translate:'0 0'}],{duration:350,easing:'ease-out'});
  }
 }
 position(document.documentElement.dataset.nav|| (innerWidth<1200?'bottom':'left'));
 toggle.addEventListener('click',()=>position(document.documentElement.dataset.nav==='left'?'bottom':'left',true));
 new ResizeObserver(()=>mark()).observe(links);
 document.fonts.ready.then(()=>mark());
 links.addEventListener('pointerover',ev=>{const a=ev.target.closest('a');if(a)mark(a);});
 links.addEventListener('pointerleave',()=>mark());
 links.addEventListener('focusin',ev=>{const a=ev.target.closest('a');if(a)mark(a);});
 links.addEventListener('focusout',()=>mark());
 // Reveal content only when it enters the viewport. Content stays readable without JavaScript.
 if(!reduced.matches){
  const seen=new WeakSet();
  const observer=new IntersectionObserver(entries=>entries.forEach(x=>{
   if(x.isIntersecting&&!seen.has(x.target)){seen.add(x.target);x.target.classList.add('reveal-in');observer.unobserve(x.target);}
  }),{threshold:.06});
  $$('.card,.project-card').forEach((node,k)=>{node.style.setProperty('--delay',Math.min(k%3*55,110)+'ms');observer.observe(node);});
  const grid=$('#grid');if(grid)new MutationObserver(()=>grid.querySelectorAll('.project-card').forEach(x=>observer.observe(x))).observe(grid,{childList:true});
 }
 const halo=$('.cursor-halo');let cx=-100,cy=-100,tx=-100,ty=-100,frame=0;
 function draw(){cx+=(tx-cx)*.22;cy+=(ty-cy)*.22;halo.style.transform=`translate(${cx-halo.offsetWidth/2}px,${cy-halo.offsetHeight/2}px)`;if(Math.abs(tx-cx)+Math.abs(ty-cy)>.3)frame=requestAnimationFrame(draw);else frame=0;}
 if(matchMedia('(pointer:fine)').matches){
  const moveCursor=ev=>{
   tx=ev.clientX;ty=ev.clientY;halo.style.opacity=ev.target.closest('input,textarea')?'0':'1';
   halo.classList.toggle('over-link',!!ev.target.closest('a,button,summary'));
   if(!frame)frame=requestAnimationFrame(draw);
   const card=ev.target.closest('.glow');if(card){const r=card.getBoundingClientRect();card.style.setProperty('--mx',(ev.clientX-r.left)+'px');card.style.setProperty('--my',(ev.clientY-r.top)+'px');}
  };
  halo.style.opacity='1';
  document.addEventListener('pointermove',moveCursor,{passive:true});
  document.addEventListener('mousemove',moveCursor,{passive:true});
  document.addEventListener('pointerdown',()=>halo.classList.add('down'));
  document.addEventListener('pointerup',()=>halo.classList.remove('down'));
  document.documentElement.addEventListener('pointerleave',()=>halo.style.opacity=0);
 }
 document.addEventListener('click',ev=>{
  if(ev.target.closest('[data-certificate]'))present('NASA Space Apps · 2026',`<div class="certificate-text"><span class="eyebrow">PARTICIPATION CERTIFICATE</span><h2>Galactic Problem Solver</h2><p>The 2026 NASA Space Apps Challenge proudly presents this certificate to <strong>Ameer Marwan</strong> for outstanding participation and efforts to address challenges we face on Earth and in space.</p><dl><div><dt>Recipient</dt><dd>Ameer Marwan</dd></div><div><dt>Date</dt><dd>November 14–15, 2026</dd></div><div><dt>Presented by</dt><dd>Marc Kuchner<br>Program Scientist, NASA Space Apps Challenge</dd></div></dl><p class="source-note">Transcribed from Ameer’s supplied certificate. The original image can be added to this site when its downloadable file is available.</p><a class="button" href="/work/agripulse/">Explore AgriPulse ${icon('arrow-up-right',15)}</a></div>`);
 });
 const launcher=$('.prince-launch'),chat=$('.prince-chat'),log=$('.chat-history'),input=$('#prince-input');
 let greeted=false;
 function addMessage(text,user=false,actions=[]){
  const bubble=document.createElement('div');bubble.className='chat-bubble'+(user?' user':'');
  bubble.textContent=text;
  for(const [label,url] of actions){
   const anchor=document.createElement('a');anchor.textContent=label;anchor.insertAdjacentHTML('beforeend',icon('arrow-up-right',12));anchor.href=url;
   if(url.startsWith('https://')){anchor.target='_blank';anchor.rel='noopener noreferrer';}
   bubble.appendChild(anchor);
  }
  log.appendChild(bubble);log.scrollTop=log.scrollHeight;
 }
 function openChat(){
  chat.hidden=false;launcher.setAttribute('aria-expanded','true');
  if(!greeted){addMessage('Hi! I’m Prince, Ameer’s portfolio guide. Ask me about his coding languages, projects, vision or NASA Space Apps journey.');greeted=true;}
  input.focus({preventScroll:true});
 }
 function closeChat(){chat.hidden=true;launcher.setAttribute('aria-expanded','false');launcher.focus({preventScroll:true});}
 launcher.addEventListener('click',()=>chat.hidden?openChat():closeChat());
 $('[data-close-prince]').addEventListener('click',closeChat);
 document.addEventListener('keydown',ev=>{if(ev.key==='Escape'&&!chat.hidden)closeChat();});
 function reply(raw){
  const q=raw.toLowerCase().replace(/[’']/g,'').trim();
  const all=projects();
  const selected=builds.find(p=>q.includes(p.name.toLowerCase())||q.includes(p.repo.toLowerCase()));
  if(selected){const item=all.find(x=>x.id===selected.id);return [selected.body,[['Explore '+selected.name,'/work/'+selected.id+'/'],...(item?.url?[['Visit site',item.url]]:[])]];}
  if(/nasa|space app|certificate|galactic|first step|award|achievement/.test(q))return ['Ameer participated in the 2026 NASA Space Apps Challenge. His Galactic Problem Solver certificate recognizes participation and efforts to address challenges on Earth and in space, dated November 14–15, 2026. It is part of the first step in his coding journey.',[['His first step','/vision/#first-step'],['AgriPulse','/work/agripulse/']]];
  if(/language|stack|tool|skill|react|typescript|javascript|html|css|python|framework/.test(q))return ['Ameer’s web projects use HTML, CSS, JavaScript and TypeScript. His toolkit also includes React, Git, Vite, Three.js and TensorFlow.js. You can see how he uses them in his projects.',[['Languages & tools','/about/'],['Projects','/work/']]];
  if(/project|repo|built|work|app|website/.test(q))return [`There are ${all.length} projects in Ameer’s portfolio, including ${all.slice(0,4).map(p=>p.name).join(', ')}. Try CodeVerse for a 3D code city, AstraForge for space exploration, or Royal for an everyday workspace.`,[['Browse projects','/work/']]];
  if(/vision|future|goal|next|dream/.test(q))return ['Ameer wants to make technology easier to understand and use. His next steps include deeper AI experiments, richer interactive worlds and more useful everyday tools.',[['Read his vision','/vision/']]];
  if(/contact|email|hire|collaborat|message|reach/.test(q))return ['You can email Ameer at '+email+' or use the contact page to prepare a message. Tell him what you would like to build.',[['Contact Ameer','/contact/']]];
  if(/who|about|ameer|yourself|prince|hello|^hi\b|where|name|country/.test(q))return ['Ameer Marwan is a creative developer based in Saudi Arabia. He builds interactive websites, AI experiments and useful tools, learning by turning questions into working projects. I’m Prince, a small guide to that work.',[['About Ameer','/about/'],['His vision','/vision/']]];
  if(/age|phone|school|university|degree|salary|years/.test(q))return ['That detail isn’t included in Ameer’s portfolio. You can ask him directly, or I can help you explore his work and coding toolkit.',[['Contact Ameer','/contact/']]];
  return ['I can help with Ameer’s projects, coding languages, vision, contact details and NASA Space Apps certificate. Try asking “What has he built?” or name a project like CodeVerse.',[['About Ameer','/about/'],['Projects','/work/']]];
 }
 let busy=false;
 function ask(text){
  text=text.trim().slice(0,400);if(!text||busy)return;
  addMessage(text,true);input.value='';busy=true;
  const loading=document.createElement('div');loading.className='chat-bubble';loading.textContent='Prince is typing…';loading.setAttribute('aria-hidden','true');log.appendChild(loading);log.scrollTop=log.scrollHeight;
  setTimeout(()=>{loading.remove();const [answer,actions]=reply(text);addMessage(answer,false,actions);busy=false;},reduced.matches?0:420);
 }
 $('#prince-form').addEventListener('submit',ev=>{ev.preventDefault();ask(input.value);});
 $$('.chat-prompts button').forEach(b=>b.addEventListener('click',()=>ask(b.dataset.question)));
 document.documentElement.dataset.ready='true';
}
