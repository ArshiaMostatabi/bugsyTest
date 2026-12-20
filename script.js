'use strict';

// Contact: Telegram @monarch_mst | phone 09358980112.
// Every phone is live HTML, so the brand and messages can be edited without images.
const bunny = '<span class="logo-art " aria-hidden="true"><img src="assets/bugsy-original.jpeg" alt="" width="1000" height="1000"></span>';
const contacts = [
  ['س','سارا','پس ساعت ۵ می‌بینمت؟ ☕','۱۲:۲۸','۲'],
  ['ب','باگزی','به باگزی خوش اومدی!','۱۲:۲۰','۱'],
  ['م','محمد','یه ایدهٔ خوب دارم…','۱۱:۴۵',''],
  ['خ','خانواده','مامان: منتظرت هستیم ❤️','۱۰:۳۰','۳'],
  ['ن','نیما','پیام صوتی · ۰:۱۲','دیروز',''],
  ['ت','تیم طراحی','فایل جدید رو فرستادم.','دیروز',''],
  ['آ','آوا','این استیکر خود خودته 😂','دیروز','']
];
const screens = {
  list: () => `<div class="screen-heading"><span>باگزی</span>${bunny}</div><div class="screen-search">⌕ &nbsp; جست‌وجو در گفت‌وگوها</div>${contacts.map((c,i)=>`<div class="chat-row"><span class="avatar tone-${i%4}">${i===1?bunny:c[0]}</span><div class="row-copy"><b>${c[1]}</b><p>${c[2]}</p></div><span class="row-meta">${c[3]}${c[4]?`<span class="unread">${c[4]}</span>`:''}</span></div>`).join('')}<div class="screen-tabs"><span>◉ گفت‌وگوها</span><span>♧ مخاطبین</span><span>⚙ تنظیمات</span></div>`,
  chat: () => `<div class="chat-top"><span>→</span><span class="avatar tone-1">س</span><div><strong>سارا</strong><br><small>آنلاین</small></div><b>♧</b></div><div class="chat-body"><span class="date-pill">امروز</span><div class="chat-bubble">سلام! چه خبر؟<small>۱۲:۲۴</small></div><div class="chat-bubble outgoing">سلام، آماده‌ای بریم؟<small>۱۲:۲۵ ✓✓</small></div><div class="chat-bubble voice-bubble">▶ ııllııılııllııı <small>۰:۰۶ &nbsp; ۱۲:۲۶</small></div><span class="logo-art chat-sticker" role="img" aria-label="استیکر خرگوش باگزی"><img src="assets/bugsy-original.jpeg" alt="" width="1000" height="1000"></span><div class="chat-bubble">باگزی هم باهامون میاد؟ 🐰<small>۱۲:۲۷</small></div><div class="chat-bubble outgoing">معلومه! همیشه همراهمونه.<small>۱۲:۲۸ ✓✓</small></div></div><div class="chat-composer">☺ &nbsp; یک پیام بنویس… <span>➤</span></div>`,
  profile: () => `<div class="profile-screen"><div class="avatar">${bunny}</div><h3>باگزی</h3><p>همیشه نزدیک، همیشه همراه</p><div class="profile-actions"><span>♧<br>پیام</span><span>☎<br>تماس</span><span>▣<br>تصویری</span></div><div class="profile-info"><small>نام کاربری</small><p dir="ltr">@bugsy</p><small>درباره من</small><p>یه سلام، شروع یه داستان تازه‌ست. 🐰</p></div><div class="gift-grid"><span>✳</span><span>♡</span><span>✦</span></div><div class="profile-info"><small>رسانه‌ها و فایل‌های مشترک</small><p>همهٔ خاطره‌ها، همین‌جا.</p></div></div>`
};
document.querySelectorAll('[data-screen]').forEach(phone=>{
  phone.append(document.querySelector('#phone-template').content.cloneNode(true));
  phone.querySelector('.phone-content').innerHTML = screens[phone.dataset.screen]();
});

// A second, identical screen reveals its dark palette along the scroll timeline.
// Keeping both skins in one phone avoids a jump when the side phones disappear.
const centerPhone = document.querySelector('.phone-center');
const darkSkin = document.createElement('div');
darkSkin.className = 'phone-dark-skin dark-phone';
darkSkin.setAttribute('aria-hidden', 'true');
darkSkin.innerHTML = centerPhone.innerHTML;
centerPhone.append(darkSkin);

// Accessible full-screen menu: inert background, focus containment and Escape.
const menuButton = document.querySelector('.menu-toggle');
const menu = document.querySelector('#menu');
const main = document.querySelector('main');
const footer = document.querySelector('.footer-wrap');
function setMenu(open){
  document.body.classList.toggle('menu-open',open);
  menuButton.setAttribute('aria-expanded',String(open));
  menu.inert = !open;
  main.inert = open;
  footer.inert = open;
  if(open) menu.querySelector('a').focus({preventScroll:true});
  else menuButton.focus({preventScroll:true});
}
menuButton.addEventListener('click',()=>setMenu(menuButton.getAttribute('aria-expanded')!=='true'));
menu.querySelectorAll('a').forEach((a,i)=>{
  a.style.transitionDelay = `${i*35}ms`;
  a.addEventListener('click',()=>setMenu(false));
});
document.querySelectorAll('.header a').forEach(link=>link.addEventListener('click',()=>{
  if(menuButton.getAttribute('aria-expanded')==='true') setMenu(false);
}));
document.addEventListener('keydown',event=>{
  if(menuButton.getAttribute('aria-expanded')!=='true') return;
  if(event.key==='Escape') setMenu(false);
  if(event.key==='Tab'){
    const focusable=[...document.querySelectorAll('.header a,.header button,#menu a')].filter(el=>el.getClientRects().length);
    const first=focusable[0],last=focusable.at(-1);
    if(event.shiftKey && document.activeElement===first){event.preventDefault();last.focus();}
    else if(!event.shiftKey && document.activeElement===last){event.preventDefault();first.focus();}
  }
});

// No fabricated download links or forms: unpublished destinations get a clear notice.
const dialog = document.querySelector('.notice-dialog');
document.querySelectorAll('[data-notice]').forEach(button=>button.addEventListener('click',()=>{
  document.querySelector('#notice-title').textContent=button.dataset.notice;
  dialog.showModal();
}));
document.querySelectorAll('.dialog-close,.dialog-dismiss').forEach(button=>button.addEventListener('click',()=>dialog.close()));
dialog.addEventListener('click',event=>{
  const rect=dialog.getBoundingClientRect();
  if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom) dialog.close();
});

document.querySelectorAll('[data-theme]').forEach(button=>button.addEventListener('click',()=>{
  document.querySelectorAll('[data-theme]').forEach(item=>{
    const active=item===button;
    item.classList.toggle('active',active);
    item.setAttribute('aria-pressed',String(active));
  });
  document.querySelector('.experience-phone').classList.toggle('dark-phone',button.dataset.theme==='dark');
  document.querySelector('.experience-back').classList.toggle('dark-phone',button.dataset.theme!=='dark');
}));

const wave = document.querySelector('.waveform');
for(let i=0;i<34;i++){
  const bar=document.createElement('i');
  bar.style.setProperty('--bar-height',`${7+Math.sin(i*1.7)**2*27}px`);
  bar.style.setProperty('--bar-delay',`${-i*.13}s`);
  wave.append(bar);
}
const callCard=document.querySelector('.call-card');
const callButton=document.querySelector('.call-toggle');
const callStatus=document.querySelector('.call-status');
let callStarted=0;
let callTimer;
callButton.addEventListener('click',()=>{
  const connected=callCard.classList.toggle('connected');
  clearInterval(callTimer);
  callButton.setAttribute('aria-label',connected?'پایان پیش‌نمایش تماس':'پخش پیش‌نمایش تماس');
  if(connected){
    callStarted=Date.now();
    const tick=()=>{
      const seconds=Math.floor((Date.now()-callStarted)/1000);
      callStatus.textContent=`${String(Math.floor(seconds/60)).padStart(2,'0')}:${String(seconds%60).padStart(2,'0')}`.replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d]);
    };
    tick();callTimer=setInterval(tick,1000);
  }else callStatus.textContent='تماس پایان یافت — دوباره امتحان کن';
});
document.querySelector('.mic-toggle').addEventListener('click',event=>{
  const muted=callCard.classList.toggle('muted-call');
  event.currentTarget.setAttribute('aria-pressed',String(muted));
  event.currentTarget.setAttribute('aria-label',muted?'فعال کردن صدای پیش‌نمایش':'بی‌صدا کردن پیش‌نمایش');
});
document.querySelector('.video-toggle').addEventListener('click',event=>{
  const video=callCard.classList.toggle('video');
  event.currentTarget.setAttribute('aria-pressed',String(video));
  event.currentTarget.setAttribute('aria-label',video?'تغییر پیش‌نمایش به تماس صوتی':'تغییر پیش‌نمایش به تماس تصویری');
  document.querySelector('.call-type').textContent=video?'تماس تصویری':'تماس صوتی';
});

// One scroll render per animation frame; all scrubbing is reversible.
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
const hero=document.querySelector('.hero');
const heroPin=document.querySelector('.hero-pin');
const heroCopy=document.querySelector('.hero-copy');
const heroMessage=document.querySelector('.hero-message');
const handoffMessage=heroMessage.cloneNode(true);
handoffMessage.className='handoff-message';
document.body.append(handoffMessage);
const experience=document.querySelector('.experience');
const access=document.querySelector('.access');
const header=document.querySelector('.header');
const sections=[...document.querySelectorAll('main section')];
const progress=document.querySelector('.reading-progress');
const clamp=(value,min=0,max=1)=>Math.max(min,Math.min(max,value));
const lerp=(a,b,t)=>a+(b-a)*t;
const phase=(value,start,end)=>{
  const t=clamp((value-start)/(end-start));
  return t*t*(3-2*t);
};
let heroMetrics;
function measureHero(){
  const width=heroPin.clientWidth;
  const height=heroPin.clientHeight;
  const mobile=width<=760;
  const narrow=width<=480;
  const startScale=narrow?.72:mobile?.86:Math.min(1.05,width/1300);
  const targetScale=Math.min(narrow?1.06:1.1,(height-150)/515);
  heroMetrics={
    width,height,
    startX:width*(mobile?.5:.28),
    startY:narrow?Math.max(435,height*.56):mobile?Math.max(390,height*.5):Math.max(105,(height-515*startScale)/2+15),
    startScale,
    targetScale,
    targetY:Math.max(95,(height-515*targetScale)/2),
    zoomScale:Math.max(width/230,height/490)*1.25
  };
}
function renderHero(scroll){
  const m=heroMetrics;
  const travel=Math.max(1,hero.offsetHeight-m.height);
  const p=reducedMotion.matches?0:clamp(scroll/Math.max(1,travel));
  const merge=phase(p,.06,.43);
  const dark=phase(p,.43,.65);
  const zoom=phase(p,.77,1);
  const copyFade=phase(p,0,.24);
  const scale=lerp(lerp(m.startScale,m.targetScale,merge),m.zoomScale,zoom);
  // The final zoom keeps the phone's center fixed in the viewport.
  const stackY=lerp(lerp(m.startY,m.targetY,merge),(m.height-515*scale)/2,zoom);
  heroPin.style.setProperty('--stack-x',`${lerp(m.startX,m.width/2,merge)}px`);
  heroPin.style.setProperty('--stack-y',`${stackY}px`);
  heroPin.style.setProperty('--stack-scale',scale);
  heroPin.style.setProperty('--merge',merge);
  heroPin.style.setProperty('--side-opacity',1-phase(p,.30,.45));
  heroPin.style.setProperty('--copy-opacity',1-copyFade);
  heroPin.style.setProperty('--copy-y',`${copyFade*-100}px`);
  heroPin.style.setProperty('--mark-opacity',1-phase(p,.36,.64));
  heroPin.style.setProperty('--dark-reveal',dark);
  heroPin.style.setProperty('--screen-opacity',1-phase(p,.67,.77));
  heroPin.style.setProperty('--backdrop-opacity',phase(p,.94,1));
  const messageProgress=phase(p,.76,1);
  const messageOpacity=phase(p,.72,.79)*(1-phase(p,.995,1));
  heroPin.style.setProperty('--message-progress',messageProgress);
  heroPin.style.setProperty('--message-opacity',messageOpacity);
  heroPin.style.setProperty('--message-shift',`${messageProgress*m.height*.42}px`);
  heroPin.style.setProperty('--edge-color',`rgb(${lerp(17,18,zoom)} ${lerp(17,18,zoom)} ${lerp(17,18,zoom)})`);
  heroCopy.inert=copyFade>.98;
  hero.dataset.phase=p<.06?'intro':p<.43?'merge':p<.65?'dark-reveal':p<.77?'single-dark':'section-transition';
  // Data reflects the rendered timeline, useful for regression checks at both breakpoints.
  hero.dataset.progress=p.toFixed(3);
  if(scroll<hero.offsetHeight-90 && p>.92) header.classList.add('on-dark');
}
// 01 — مسیر پیام: گره‌ها اندازه‌گیری می‌شوند تا چیدمان واکنشی بماند و فقط پیام روی مسیر حرکت کند.
const routeTrack=document.querySelector('.route-track');
const routeStage=document.querySelector('.route-stage');
const routeScene=document.querySelector('.route-scene');
const routeSvg=document.querySelector('.route-lines');
const routeSegs=document.querySelector('.route-segs');
const packet=document.querySelector('.mg-packet');
const codeText=document.querySelector('.mg-code');
const CIPHER='Q7AIR·R2X9';
const GLYPHS='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
let routePoints=[],routeSteps=[];
let routeVisible=false,routeStarted=false;
function renderHandoff(scroll,view){
  if(reducedMotion.matches||routeStarted||!routePoints.length){
    handoffMessage.style.opacity='0';
    return 0;
  }
  const heroEnd=hero.offsetTop+hero.offsetHeight-view;
  const first=routePoints[0];
  const sceneRect=routeScene.getBoundingClientRect();
  const targetPageY=scroll+sceneRect.top+first.y;
  const finishScroll=targetPageY-view*.55;
  const p=clamp((scroll-heroEnd)/Math.max(view*.45,finishScroll-heroEnd));
  if(scroll<heroEnd){handoffMessage.style.opacity='0';return p;}
  const eased=phase(p,0,1);
  const startX=view===0?0:window.innerWidth*.5;
  const startY=view*.94;
  const targetX=sceneRect.left+first.x;
  const targetY=sceneRect.top+first.y;
  handoffMessage.style.left=`${lerp(startX,targetX,eased)}px`;
  handoffMessage.style.top=`${lerp(startY,targetY,eased)}px`;
  handoffMessage.style.transform=`translate(-50%,-50%) scale(${lerp(.5,.72,eased)})`;
  handoffMessage.style.opacity=p>=1?'0':'1';
  if(p>=1&&routeVisible){routeStarted=true;playRoute();}
  return p;
}
function measureRoute(){
  if(!routeScene)return;
  routeScene.style.setProperty('--mg-scene-h',routeScene.clientHeight+'px');
  routeScene.style.setProperty('--mg-scene-w',routeScene.clientWidth+'px');
  const base=routeScene.getBoundingClientRect();
  const at=sel=>{
    const el=routeScene.querySelector(sel);
    if(!el)return{x:0,y:0};
    const r=el.getBoundingClientRect();
    return{x:r.left-base.left+r.width/2,y:r.top-base.top+r.height/2};
  };
  routePoints=[at('.mg-user-a .mg-at'),at('.mg-phone-a .mg-slot'),at('.mg-server .mg-in'),at('.mg-server .mg-core'),at('.mg-server .mg-out'),at('.mg-phone-b .mg-slot'),at('.mg-user-b .mg-at')];
  routeSteps=[{t:0,i:0},{t:.06,i:0},{t:.26,i:1},{t:.32,i:1},{t:.42,i:1},{t:.52,i:2},{t:.56,i:3},{t:.64,i:3},{t:.69,i:4},{t:.86,i:5},{t:.90,i:5},{t:1,i:6}];
  routeScene.style.setProperty('--mg-ready','1');
  drawRoute();
}
function drawRoute(){
  if(!routeSvg||!routePoints.length)return;
  routeSvg.setAttribute('viewBox',`0 0 ${routeScene.clientWidth} ${routeScene.clientHeight}`);
  routeSegs.textContent='';
  for(let i=0;i<routePoints.length-1;i++){
    const a=routePoints[i],b=routePoints[i+1];
    const line=document.createElementNS('http://www.w3.org/2000/svg','line');
    line.setAttribute('x1',a.x.toFixed(1));line.setAttribute('y1',a.y.toFixed(1));
    line.setAttribute('x2',b.x.toFixed(1));line.setAttribute('y2',b.y.toFixed(1));
    line.setAttribute('class','route-line');
    if(i===routePoints.length-2)line.setAttribute('marker-end','url(#mg-arrow)');
    routeSegs.append(line);
  }
}
// Replay while the route is visible without holding the page in place.
let routeFrame=0;
function playRoute(){
  if(routeFrame)return;
  if(reducedMotion.matches){renderRoute(1);return;}
  const start=performance.now();
  const duration=6000;
  const hold=900;
  function frame(now){
    const elapsed=(now-start)%(duration+hold);
    renderRoute(elapsed < duration ? .07 + .93 * clamp(elapsed / duration) : 1);
    routeFrame=requestAnimationFrame(frame);
  }
  routeFrame=requestAnimationFrame(frame);
}
function renderRoute(p){
  if(!routePoints.length)return;
  let i=0;
  while(i<routeSteps.length-2&&p>routeSteps[i+1].t)i++;
  const a=routeSteps[i],b=routeSteps[i+1];
  const k=clamp((p-a.t)/Math.max(1e-6,b.t-a.t));
  const pa=routePoints[a.i],pb=routePoints[b.i];
  packet.style.transform=`translate3d(${lerp(pa.x,pb.x,k).toFixed(1)}px,${lerp(pa.y,pb.y,k).toFixed(1)}px,0)`;
  const appear=phase(p,0,.07);
  const away=phase(p,.33,.41);
  const back=phase(p,.87,.96);
  routeScene.style.setProperty('--mg-out',(appear*(1-away)).toFixed(3));
  routeScene.style.setProperty('--mg-code',(away*(1-back)).toFixed(3));
  routeScene.style.setProperty('--mg-in',back.toFixed(3));
  routeScene.style.setProperty('--mg-s1',(.72+.28*appear).toFixed(3));
  routeScene.style.setProperty('--mg-s2',(.8+.2*Math.min(away,1-back)).toFixed(3));
  routeScene.style.setProperty('--mg-s3',(.8+.2*back).toFixed(3));
  routeScene.style.setProperty('--mg-lit',(phase(p,.53,.57)-phase(p,.63,.67)).toFixed(3));
  routeScene.style.setProperty('--mg-done',phase(p,.94,.99).toFixed(3));
  const scrambling=(p>.33&&p<.415)||(p>.87&&p<.965);
  const text=scrambling?[...CIPHER].map((ch,n)=>ch==='·'?'·':GLYPHS[(n*7+Math.floor(p/.01)*13)%GLYPHS.length]).join(''):CIPHER;
  if(codeText.textContent!==text)codeText.textContent=text;
}
let scheduled=false;
function renderScroll(){
  scheduled=false;
  const y=window.scrollY,view=window.innerHeight;
  const max=document.documentElement.scrollHeight-view;
  progress.style.transform=`scaleX(${max?y/max:0})`;
  let active=sections[0];
  for(const section of sections){if(section.getBoundingClientRect().top<=90) active=section;}
  header.classList.toggle('on-dark',active.classList.contains('dark'));
  renderHero(Math.max(0,y-hero.offsetTop));
  renderHandoff(y,view);
  if(reducedMotion.matches) return;
  const expRect=experience.getBoundingClientRect();
  const expProgress=clamp((view*.35-expRect.top)/(experience.offsetHeight-view*.45));
  experience.style.setProperty('--exp-x',`${expProgress*105}px`);
  experience.style.setProperty('--exp-r',`${expProgress*13}deg`);
  const accessProgress=clamp((view-access.getBoundingClientRect().top)/access.offsetHeight);
  access.style.setProperty('--access-y',`${(1-accessProgress)*65}px`);
}
function scheduleScroll(){if(!scheduled){scheduled=true;requestAnimationFrame(renderScroll);}}
window.addEventListener('scroll',scheduleScroll,{passive:true});
if('IntersectionObserver' in window){
  const routeObserver=new IntersectionObserver(entries=>{
    routeVisible=entries.some(entry=>entry.isIntersecting);
    if(routeVisible&&routeStarted) playRoute();
    else if(!routeVisible&&routeFrame){cancelAnimationFrame(routeFrame);routeFrame=0;}
    scheduleScroll();
  },{threshold:.1});
  routeObserver.observe(routeScene);
}else{routeVisible=true;scheduleScroll();}
window.addEventListener('resize',()=>{measureHero();measureRoute();scheduleScroll();},{passive:true});
reducedMotion.addEventListener('change',()=>{
  document.documentElement.classList.toggle('js-motion',!reducedMotion.matches);
  if(reducedMotion.matches){
    if(routeFrame){cancelAnimationFrame(routeFrame);routeFrame=0;}
    renderRoute(1);
    ['--exp-x','--exp-r'].forEach(p=>experience.style.removeProperty(p));
    access.style.removeProperty('--access-y');
  }
  measureHero();
  measureRoute();
  scheduleScroll();
});
if('IntersectionObserver' in window){
  document.documentElement.classList.toggle('js-motion',!reducedMotion.matches);
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}});
  },{threshold:.12,rootMargin:'0px 0px -15px 0px'});
  document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
}
try{document.querySelector('#year').textContent=new Intl.DateTimeFormat('fa-IR',{year:'numeric'}).format(new Date());}catch{}
measureHero();
measureRoute();
renderRoute(0);
renderScroll();
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{measureRoute();scheduleScroll();});
window.addEventListener('load',()=>{measureRoute();scheduleScroll();});
