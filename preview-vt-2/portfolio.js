'use strict';
const $ = (s,root=document)=>root.querySelector(s);
const $$ = (s,root=document)=>Array.from(root.querySelectorAll(s));
const main=$('main'), dialog=$('dialog'), motion=matchMedia('(prefers-reduced-motion: reduce)');
let lang='ru';
try {if(localStorage.getItem('vt2-language')==='en')lang='en'} catch {}
const t=(ru,en)=>lang==='en'?en:ru;
const pad=n=>String(n).padStart(2,'0');
const arrow=`<svg aria-hidden="true" viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><path d="M3 13 13 3M3.5 3H13v9.5"/></svg>`;
const img=(src,alt='',cls='')=>`<img class="${cls}" loading="lazy" decoding="async" src="${src}" alt="${alt}">`;
const media=name=>`media/${name}.webp`;
const ring='https://www.figma.com/design/65jrpa0m6Bm7IWhrwUdAR0/%F0%9F%A9%BB-Smart-Ring-test-Vlad-Tarakanov?node-id=4-740';
const ids=['pin','tv','mail','vaccine'];
function catalog(){
  return {
    pin:{
      title:t('Вход по PIN','PIN sign-in'), brand:'KION', thumb:'face',
      metric:t('20 → 4 сек','20 → 4 sec'),
      desc:t('Перенёс проверку PIN на вход в профиль и добавил биометрию. Теперь можно выбирать фильмы без повторного ввода кода.','I moved the PIN check to profile sign-in and added biometrics. Viewers can now browse movies without entering the code again.'),
      role:t('Ведущий продуктовый дизайнер','Lead product designer'),platform:'iOS · Android',length:t('3 месяца','3 months')
    },
    tv:{
      title:t('Голосовой ассистент для Smart TV','Voice assistant for Smart TV'), brand:t('KION · прототип','KION · prototype'),thumb:'smart',
      metric:t('5 → 1 шаг','5 steps → 1'),
      desc:t('Спроектировал и протестировал голосовой поиск. Вместо пяти действий с пультом зритель может просто назвать фильм.','I designed and tested voice search. A viewer can say a film title instead of navigating five steps with the remote.'),
      platform:'Android TV',role:t('Продуктовый дизайнер','Product designer'),length:t('3 месяца','3 months')
    },
    mail:{
      title:t('Почта и календарь','Mail and calendar'),brand:t('Финтех','Fintech'),thumb:'inbox',
      metric:t('7+ сценариев','7+ flows'),
      desc:t('За квартал перевёл почту на Material 3. С нуля собрал календарь для телефона и планшета, от видов дня и недели до карточек встреч.','In one quarter I moved mail to Material 3 and designed a calendar for phones and tablets, from day and week views to event details.'),
      platform:'Android · iOS',role:t('Продуктовый дизайнер','Product designer'),length:t('4 месяца','4 months')
    },
    vaccine:{
      title:t('Календарь прививок','Vaccination calendar'),brand:t('Концепт','Concept'),thumb:'calendar',metric:'',
      desc:t('Собрал в одном приложении личный график прививок, напоминания и помощника для вопросов о вакцинации.','I brought a personal vaccination schedule, reminders and a Q&A assistant together in a single app.'),
      platform:t('Мобильное приложение','Mobile app'),role:t('Продуктовый дизайнер','Product designer'),length:t('2 недели','2 weeks')
    }
  };
}
function film(id){
  const pin=id==='pin', file=pin?'pin':'assistant';
  return `<div class="film ${id}">
    <a class="stage" href="#${id}" aria-label="${catalog()[id].title}">
      <div class="${pin?'device':'screen'}">
        <video playsinline muted preload="${pin?'auto':'metadata'}" src="media/${file}.mp4" aria-hidden="true"></video>
        <img class="poster" alt="" src="${media(id)}" ${pin?'fetchpriority="high"':''}>
      </div>
    </a>
    <button class="toggle" type="button" aria-label="${t('Пауза','Pause')}"></button>
  </div>`;
}
function hero(id){
  if(id==='pin'||id==='tv')return film(id);
  const title=catalog()[id].title;
  return `<a class="large ${id}" href="#${id}" aria-label="${title}">${img(media(id==='mail'?'pr-mail-cal-tablet':'vaccine'),title)}</a>`;
}
function caption(id){
  const c=catalog()[id];
  return `<div class="description">
    <h2><a href="#${id}">${c.title} <span class="by">${c.brand}</span></a><span class="metric">${c.metric}</span></h2>
    <p>${c.desc}</p><a class="more" href="#${id}">${t('Читать кейс','Read case study')}${arrow}</a>
  </div>`;
}
const star=`<svg viewBox="0 0 42 42" fill="none" stroke="currentColor" stroke-width="6.4" aria-hidden="true"><path d="M21 2v38M4.55 11.5l32.9 19M4.55 30.5l32.9-19"/></svg>`;
const face=`<svg viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" aria-hidden="true">
  <path d="M8 24v-8q0-8 8-8h8M56 8h8q8 0 8 8v8M72 56v8q0 8-8 8h-8M24 72h-8q-8 0-8-8v-8"/>
  <path d="M25 29v7M55 29v7M40 28v13q0 4-4 4M26 53Q40 67 54 53"/></svg>`;
const tick=`<svg viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><circle cx="40" cy="40" r="32"/><path d="M26 40l10 10 18-21"/></svg>`;
function playtile(key,contents,name){
  return `<figure><button type="button" class="tile ${key}" data-toy="${key}" aria-label="${name}"><span class="playarea">${contents}</span><b hidden></b></button><figcaption>${name}</figcaption></figure>`;
}
function pinPair(){
  return `<div class="duo">${playtile('digits',Array.from({length:4},()=>`<i>${star}</i>`).join(''),t('Ввод PIN','PIN entry'))}
    ${playtile('biometric',`<i>${face}${tick}</i>`,t('Вход с Face ID','Sign in with Face ID'))}</div>`;
}
function tvPair(){
  return `<div class="duo">${playtile('orb','<i>'+ '<b></b>'.repeat(5)+'</i>',t('Голосовой ввод','Voice input'))}
    <figure><button type="button" class="tile weather" data-zoom="../pr-ai-assistant-weather.jpg">${img(media('pr-ai-assistant-weather'),t('Погода поверх фильма','Weather overlay'))}</button>
    <figcaption>${t('Погода поверх фильма','Weather overlay')}</figcaption></figure></div>`;
}
function card(href,src,title,by){
  return `<a class="card" href="${href}" ${href.startsWith('http')?'target="_blank" rel="noopener"':''}><div>${img(media(src))}</div><h3>${title} <span class="by">${by}</span>${arrow}</h3></a>`;
}
function works(){
  return `<section class="stream">
    <article>${hero('pin')}${caption('pin')}${pinPair()}</article>
    <article>${hero('tv')}${caption('tv')}${tvPair()}</article>
    <article>${hero('mail')}${caption('mail')}</article>
    <article class="duo">
      ${card(ring,'ring',t('Умное кольцо','Smart ring'),'Figma')}
      ${card('#vaccine','vaccine',catalog().vaccine.title,t('Концепт','Concept'))}
    </article>
    <article>${card('#lab/drive','dash',t('Приборная панель','Instrument cluster'),t('Покрутить','Try it'))}</article>
    <article>${card('#shots','cinema',t('Фабрика кайфариков','Visual playground'),t('Шоты','Shots'))}</article>
  </section>`;
}
function cases(){
  const data=catalog();
  return `<section class="cases">${ids.map(id=>{
    const c=data[id];
    return `<a class="row" href="#${id}"><div><h2>${c.title}${arrow}</h2><p>${c.desc}</p>
      <small>${c.brand} ${c.metric?' · '+c.metric:''}</small></div>${img(media(c.thumb))}</a>`;
  }).join('')}</section>`;
}
function shots(){
  const list=[
    ['car interface.png','Приборная панель','Instrument cluster','dash',1],
    ['pr-pin-dots.png','Ввод PIN','PIN entry','pr-pin-dots'],
    ['pr-pin-faceid.png','Вход с Face ID','Face ID','face'],
    ['pr-ai-assistant-main.png','Ассистент KION','KION assistant','tv',1],
    ['mob-cinema.png','Онлайн-кинотеатр','Cinema app','cinema'],
    ['cookie.png','Кнопка покупки','Buy button'],
    ['pr-mail-full.png','Входящие','Inbox','mail'],
    ['pr-mail-cal-tablet.png','Календарь','Calendar','pr-mail-cal-tablet'],
    ['sections.png','Круговое меню','Radial menu'],
    ['icons.png','Иконки','Icon set'],
    ['Drive.png','Ночной режим','Night mode',null,1],
    ['design-anons.jpg','Дизайн-анонс','Design poster'],
    ['App.png','Уведомление','Notification'],
    ['mob-pixel.png','Пиксельный интерфейс','Pixel UI',null,1],
    ['web-yamaha.png','Yamaha','Yamaha',null,1]
  ];
  return `<section class="shots duo">${list.map(([f,ru,en,thumb,wide])=>`<button class="${wide?'wide':''} ${['mail','pr-mail-cal-tablet'].includes(thumb)?'fit':''}" data-zoom="../${f}">${img(thumb?media(thumb):'../'+f,t(ru,en))}</button>`).join('')}</section>`;
}
function part(heading,body){
  return `<div class="text"><h3>${heading}</h3><p>${body}</p></div>`;
}
function art(source,ru,en,full=source){
  return `<button class="art" data-zoom="${full}">${img(source,t(ru,en))}</button>`;
}
function compare(items){
  return `<div class="compare"><div class="switcher">${items.map((item,i)=>`<button aria-pressed="${i===0}">${item[0]}</button>`).join('')}</div>
    ${items.map(([name,src,full],i)=>`<div ${i?'hidden':''}>${art(src,name,name,full)}</div>`).join('')}</div>`;
}
function body(id){
  if(id==='pin')return [
    part(t('Где терялось время','Where time was lost'),t('Зритель открывал карточку фильма 18+ и каждый раз видел запрос PIN. Я разобрал обращения в поддержку, отзывы в сторах и путь пользователей с разными настройками профиля.','Opening any 18+ movie brought up a PIN prompt, every time. I went through support tickets, store reviews and journeys for viewers with different profile settings.')),
    compare([[t('Было','Before'),media('pr-pin-old-flow'),'../pr-pin-old-flow.png'],[t('Стало','After'),media('pr-pin-new-flow'),'../pr-pin-new-flow.png']]),
    part(t('Одна проверка на входе','One check at sign-in'),t('Я предложил проверять код при входе в профиль. Вариант требовал больше времени на разработку, поэтому я собрал прототип, проверил его с пользователями и защитил на ревью с арт-директором, продактом и техлидом.','I proposed checking the PIN at profile sign-in. It would take more engineering time, so I prototyped it, tested it with viewers and made the case with our art director, product manager and tech lead.')),
    art('../pr-pin-comparison.png','Ввод кода на карточке фильма и на отдельном экране','PIN entry on a movie page and on a dedicated screen'),
    part(t('Четыре цифры или биометрия','Four digits or biometrics'),t('Для ввода кода я отвёл весь экран. Добавил Face ID и Touch ID, автоподстановку кода из SMS при сбросе и возможность отключить PIN в настройках. Нажми на детали ниже, чтобы увидеть отклик.','I gave the PIN its own screen, added Face ID, Touch ID and SMS autofill for resets, and made it easy to disable the PIN in settings. Tap either detail below to see it respond.')),
    pinPair(),
    part(t('После запуска','After launch'),t('Вход ускорился с 20 до 4 секунд. По этой теме перестали обращаться в поддержку, а команда сэкономила больше 1 000 часов в месяц.','Sign-in dropped from 20 seconds to 4. Support requests about the PIN fell to zero, saving the team over 1,000 hours a month.')),
    `<a class="more" href="https://awdee.ru/entering-pin-code-on-tv-how-to-make-it-safe/" target="_blank" rel="noopener">${t('Статья арт-директора KION о PIN на ТВ','KION art director on TV PIN entry')}${arrow}</a>`
  ].join('');
  if(id==='tv')return [
    part(t('Как искать с дивана','Searching from the sofa'),t('Набирать название фильма стрелками пульта долго. Изучил голосовые интерфейсы ТВ и выбрал три сценария для прототипа. Зритель мог найти фильм, задать вопрос или узнать погоду прямо во время просмотра.','Spelling a title with a remote takes time. After studying TV voice interfaces, I picked three prototype flows. Viewers could find a film, ask a question or check the weather mid-stream.')),
    art('../pr-ai-assistant-research.jpg','Исследование голосовых интерфейсов ТВ','TV voice interface research'),
    part(t('Три слоя поверх видео','A three-layer interface'),t('Оставил изображение фильма в фоне. Затемнил только область ответа градиентом и поверх него разместил индикатор ассистента, текст и доступные действия.','I kept the film visible, shaded the response area with a gradient and placed the assistant indicator, text and available actions on top.')),
    art(media('pr-ai-assistant-explain'),'Видео, градиент и интерфейс ассистента','Video, gradient and assistant UI','../pr-ai-assistant-explain.jpg'),
    tvPair(),
    part(t('Что показали тесты','What the tests showed'),t('Проверял команды в офисе на разных голосах. В прототипе доля распознанных запросов выросла с 30 до 60%, а поиск сократился до одной команды. Компания сменила приоритеты до запуска. Наработки пригодились для других AI-функций.','I tested commands with different voices in the office. Recognition in the prototype improved from 30% to 60%, and search took a single command. Priorities shifted before launch. The work informed other AI features.'))
  ].join('');
  if(id==='mail')return [
    part(t('Почта внутри супераппа','Mail in a larger app'),t('Я был единственным дизайнером в Android-команде из девяти человек. Вместе с разработчиками разобрал, что происходит с письмами без сети, при ошибках и в пустых папках.','I was the only designer in a nine-person Android team. With engineering, I mapped what happens to mail offline, during errors and in empty folders.')),
    compare([[t('Входящие','Inbox'),media('pr-mail-new-old'),'../pr-mail-new-old.png'],[t('Чтение письма','Reading mail'),media('pr-mail-new-old-read'),'../pr-mail-new-old-read.png']]),
    part(t('От двух вкладок к четырём','From two tabs to four'),t('Объединил почту, календарь, звонки и встречи в одной навигации. При чтении письма частые действия перенёс вниз, а файлы заменил миниатюрами вложений.','I put mail, calendar, calls and meetings in a single navigation bar. I moved frequent actions to the bottom of the message view and replaced file lists with previews.')),
    art('../pr-mail-new-old-nav.png','Навигация до и после редизайна','Navigation before and after the redesign'),
    part(t('Умный поиск','Smarter search'),t('Для iOS предложил поиск по смыслу, краткие пересказы писем и быстрые ответы. С Android- и веб-командами согласовал виды календаря и проверял сборки перед демо.','For iOS I proposed semantic search, summaries and quick replies. I aligned calendar views with Android and web teams and reviewed builds before demos.')),
    art('../pr-mail-ai-search-ios.png','Концепт поиска для iOS','Search concept on iOS')
  ].join('');
  return [
    part(t('С чего начать','Where to start'),t('Разобрал, что важно родителям, путешественникам и тем, кто переживает перед прививкой. Главный вопрос для всех трёх групп — когда и куда идти в следующий раз.','I looked at the needs of parents, travellers and people anxious about vaccination. All three groups needed a clear answer on when and where to go next.')),
    art('../pr-vaccine-personas.jpg','Сценарии для трёх групп','Three user groups'),
    part(t('Ближайшая запись','Next appointment'),t('Вынес ближайшую прививку на главный экран. Из календаря можно открыть детали, добавить событие в системный календарь и настроить напоминание.','I put the next appointment on the home screen. From the calendar people can view details, add an event to their phone and set up a reminder.')),
    art(media('pr-vaccine-calendar'),'Личный календарь и выбор даты','Personal calendar and date picker','../pr-vaccine-calendar.jpg'),
    part(t('Помощник внутри приложения','An in-app assistant'),t('В концепте связал календарь с чатом для вопросов, картой пунктов вакцинации и записью в клинику.','The concept connects scheduling with a Q&A chat, a map of vaccination sites and appointment booking.')),
    art(media('pr-vaccine-assistant'),'Чат с помощником','Assistant chat','../pr-vaccine-assistant.jpg')
  ].join('');
}
function detail(id){
  const data=catalog(),c=data[id],next=ids[(ids.indexOf(id)+1)%ids.length];
  const back=history.state?.from==='#work'?'#work':'#cases';
  return `<section class="detail">
    <a class="back" href="${back}" data-return>← ${back==='#work'?t('Работы','Work'):t('Все кейсы','All cases')}</a>
    <h2>${c.title}</h2><p class="meta">${c.brand} · ${c.platform} · ${c.length}</p>
    <p class="meta">${c.role}</p>
    <p class="lead">${c.desc}</p>
    ${id==='mail'?art(media('pr-mail-cal-tablet'),'Календарь на двух устройствах','Calendar on two devices','../pr-mail-cal-tablet.png'):id==='vaccine'?art(media('vaccine'),'Календарь','Calendar','../pr-vaccine-main.jpg'):hero(id)}
    ${body(id)}
    <a class="further" href="#${next}"><span>${t('Следующий кейс','Next case study')}</span>${data[next].title}${arrow}</a>
  </section>`;
}
let cleanup=[];
let current='',portraitIndex=0;
function animate(el,frames,opts){
  if(!motion.matches && el.animate)return el.animate(frames,opts);
}
function showLanguage(){
  document.documentElement.lang=lang;
  $$('[data-en]').forEach(node=>{
    node.dataset.ru??=node.textContent;
    node.textContent=t(node.dataset.ru,node.dataset.en);
  });
  $('.portrait').ariaLabel=t('Сменить портрет','Change portrait');
  $('nav').ariaLabel=t('Портфолио','Portfolio');
  $$('.language button').forEach(el=>el.setAttribute('aria-pressed',el.lang===lang));
  $('#cv').href='../CV_Vladialav_Tarakanov_Product_Designer_'+t('RU','ENG')+'.pdf';
  dialog.ariaLabel=t('Галерея','Gallery');
  $('.close').ariaLabel=t('Закрыть','Close');
  $('.prev').ariaLabel=t('Назад','Previous');
  $('.next').ariaLabel=t('Вперёд','Next');
}
function placeTab(){
  const target=$('nav [aria-current]'), bar=$('nav i');
  if(!target)return;
  bar.style.width=target.offsetWidth+'px';
  bar.style.transform=`translateX(${target.offsetLeft}px)`;
}
new ResizeObserver(placeTab).observe($('nav'));
$('.portrait').onclick=()=>{
  const node=$('.portrait img');
  const files=['normal','brains','skew','bubble','brudda'];
  portraitIndex=(portraitIndex+1)%files.length;
  node.src=media('v-'+files[portraitIndex]);
  animate(node,[{transform:'scale(.81) rotate(-8deg)'},{transform:'scale(1.12) rotate(5deg)',offset:.42},{transform:'scale(.98) rotate(-1deg)',offset:.75},{transform:'none'}],{duration:480,easing:'ease-out'});
};
function mountFilm(el){
  const v=$('video',el), btn=$('.toggle',el), pin=el.classList.contains('pin');
  const title=catalog()[pin?'pin':'tv'].title;
  let visible=false, stopped=motion.matches, frame, timeout, started=false, alive=true;
  const smooth=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
  function tick(){
    if(!alive||v.paused)return;
    const time=v.currentTime;
    if(pin){
      const pan=smooth(time/2.5), light=smooth((time-4.45)/1.1);
      const zoom=1+(.96*(1-pan))+light*.045;
      el.style.setProperty('--zoom',motion.matches?1:zoom);
      el.style.setProperty('--tilt',motion.matches?'0deg':(-5*(1-pan))+'deg');
      el.style.setProperty('--after',light);
    }else{
      el.style.setProperty('--after',smooth((time-3.85)/.55));
    }
    frame=requestAnimationFrame(tick);
  }
  function update(){
    btn.classList.toggle('play',stopped);
    btn.ariaLabel=(stopped?t('Смотреть','Play'):t('Пауза','Pause'))+' · '+title;
  }
  function start(manual=false){
    clearTimeout(timeout);
    update();
    if(stopped||!visible||document.hidden){v.pause();cancelAnimationFrame(frame);return}
    const play=()=>v.play().catch(e=>{if(alive&&e.name!=='AbortError'){stopped=true;update()}});
    if(v.ended && el.classList.contains('running')){
      if(manual)reset();
      else timeout=setTimeout(reset,pin?1850:700);
    }else if(manual||started)play();
    else timeout=setTimeout(play,pin?1420:620);
  }
  v.onplaying=()=>{
    if(!alive)return;
    started=true;
    el.classList.add('running');
    cancelAnimationFrame(frame);tick();
  };
  v.onended=()=>{
    cancelAnimationFrame(frame);
    if(motion.matches)stopped=true;
    start();
  };
  function reset(){
    el.classList.remove('running');
    el.style.removeProperty('--zoom');
    el.style.removeProperty('--tilt');
    el.style.removeProperty('--after');
    started=false;
    start();
  }
  v.onerror=()=>{el.classList.remove('running');btn.hidden=true};
  if(v.error)v.onerror();
  btn.onclick=()=>{stopped=!stopped;start(true)};
  const observer=new IntersectionObserver(([e])=>{
    visible=e.intersectionRatio>=.18;start();
  },{threshold:[0,.18]});
  observer.observe(el);
  const visibility=()=>start();
  const preference=()=>{stopped=motion.matches;start()};
  update();
  document.addEventListener('visibilitychange',visibility);
  motion.addEventListener('change',preference);
  cleanup.push(()=>{
    alive=false;clearTimeout(timeout);cancelAnimationFrame(frame);v.pause();observer.disconnect();
    document.removeEventListener('visibilitychange',visibility);
    motion.removeEventListener('change',preference);
  });
}
function mountDetails(){
  $$('.film').forEach(mountFilm);
  $$('.detail .stage').forEach(el=>{el.removeAttribute('href');el.onclick=()=>$('.toggle',el.parentElement).click()});
  $$('.compare').forEach(el=>{
    const tabs=$$('button',el.firstElementChild);
    tabs.forEach((tab,i)=>tab.onclick=()=>{
      tabs.forEach((node,j)=>{
        node.setAttribute('aria-pressed',i===j);
        el.children[j+1].hidden=i!==j;
      });
      animate(el.children[i+1],[{opacity:.5,transform:'scale(.98)'},{opacity:1,transform:'none'}],{duration:300});
    });
  });
  $$('[data-toy]').forEach(btn=>{
    let timer;
    function play(){
      clearTimeout(timer);
      btn.classList.remove('active');
      void btn.offsetWidth;
      btn.classList.add('active');
      timer=setTimeout(()=>btn.classList.remove('active'),2000);
    }
    btn.onclick=play;
    if(matchMedia('(hover:hover)').matches&&!motion.matches)btn.onmouseenter=play;
    cleanup.push(()=>clearTimeout(timer));
  });
  $$('[data-zoom]').forEach(btn=>btn.onclick=()=>openViewer(btn));
}
let gallery=[],slide,origin;
function displaySlide(index){
  slide=(index+gallery.length)%gallery.length;
  const el=gallery[slide], thumb=$('img',el), photo=$('figure img',dialog);
  photo.src=thumb.src;
  photo.alt=thumb.alt;
  const hi=new Image();
  hi.onload=()=>{if(gallery[slide]===el&&dialog.open)photo.src=hi.src};
  hi.src=el.dataset.zoom;
  $('figcaption',dialog).textContent=thumb.alt+'   ·   '+pad(slide+1)+' / '+pad(gallery.length);
  $$('.next,.prev',dialog).forEach(btn=>btn.hidden=gallery.length<2);
}
function openViewer(el){
  gallery=$$('[data-zoom]').filter(btn=>btn.getClientRects().length);
  origin=el.getBoundingClientRect();
  displaySlide(gallery.indexOf(el));
  dialog.showModal();
  const w=Math.min(origin.width/(innerWidth*.85),1);
  animate($('figure',dialog),[
    {transform:`translate(${origin.left+origin.width/2-innerWidth/2}px,${origin.top+origin.height/2-innerHeight/2}px) scale(${w})`,opacity:.38},
    {transform:'none',opacity:1}
  ],{duration:380,easing:'cubic-bezier(.16,.76,.25,1)'});
}
function changeSlide(d){
  displaySlide(slide+d);
  animate($('figure',dialog),[{transform:`translateX(${22*d}px)`,opacity:.35},{transform:'none',opacity:1}],{duration:240});
}
$('.prev').onclick=()=>changeSlide(-1);
$('.next').onclick=()=>changeSlide(1);
$('.close').onclick=()=>dialog.close();
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
dialog.addEventListener('keydown',e=>{
  if(e.key==='ArrowRight')changeSlide(1);
  if(e.key==='ArrowLeft')changeSlide(-1);
});
let touch;
dialog.ontouchstart=e=>{touch=e.touches[0].clientX};
dialog.ontouchend=e=>{
  const delta=e.changedTouches[0].clientX-touch;
  if(Math.abs(delta)>50)changeSlide(-Math.sign(delta));
};
function render(options={}){
  const key=location.hash.slice(1).split('/')[0];
  const id=[...ids,'work','shots','lab','cases'].includes(key)?key:'work';
  const page=ids.includes(id)?'cases':id;
  if(dialog.open)dialog.close();
  cleanup.forEach(fn=>fn());
  cleanup=[];
  current=location.hash;
  $('.page').classList.toggle('compact',id!=='work');
  $$('nav a').forEach(a=>{
    if(a.hash==='#'+page)a.setAttribute('aria-current','page');
    else a.removeAttribute('aria-current');
  });
  placeTab();
  document.title=(catalog()[id]?.title||t('Продуктовый дизайнер','Product designer'))+' — '+$('h1').textContent;
  if(id==='lab'){
    main.innerHTML=Lab.template(t);
    cleanup.push(Lab.mount(main,t,motion));
  }else{
    main.innerHTML=({work:works,shots,cases}[id]||(()=>detail(id)))();
  }
  mountDetails();
  if(!options.keep){
    window.scrollTo(0,options.y||0);
    if(current==='#lab/drive'&&!options.y)$('#drive').scrollIntoView({block:'center'});
    $$('.stream>article,.row,.shots button,.detail,.lab>article').forEach((el,i)=>{
      if(el.getBoundingClientRect().top<innerHeight)animate(el,[{opacity:.1,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:380,easing:'ease-out',delay:Math.min(i,5)*48,fill:'backwards'});
    });
  }
}
function navigate(hash){
  if(hash===current){scrollTo(0,0);return}
  history.replaceState({...history.state,y:scrollY},'');
  history.pushState({from:current==='#cases'?'#cases':ids.includes(current.slice(1))?history.state?.from||'#cases':'#work'},'',hash);
  render();main.focus({preventScroll:true});
}
document.addEventListener('click',e=>{
  const a=e.target.closest('a[href^="#"]');
  if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  e.preventDefault();
  if(a.hasAttribute('data-return')&&history.state?.from&&history.state?.direct)history.back();
  else{
    const direct=ids.includes(a.hash.slice(1))&&(!current||current==='#work'||current==='#cases');
    navigate(a.hash);
    if(direct)history.replaceState({...history.state,direct:true},'');
  }
});
history.scrollRestoration='manual';
window.addEventListener('popstate',e=>render({y:e.state?.y}));
window.addEventListener('hashchange',()=>{if(current!==location.hash)render()});
$$('.language button').forEach(button=>button.onclick=()=>{
  if(button.lang===lang)return;
  lang=button.lang;
  try {localStorage.setItem('vt2-language',lang)}catch{}
  showLanguage();
  render({keep:true});
  for(const node of [main,$('header')])animate(node,[{opacity:.38},{opacity:1}],{duration:260});
});
showLanguage();
render();
