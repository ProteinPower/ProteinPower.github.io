const Lab=(()=>{
'use strict';
const values = {speed:155, night:false, material:0, puzzle:0, vote:null, cells:[]};
const picks=['PEAK','Golf It!','Overcooked! 2'];
function template(t) {
  return `<section class="lab">
    <article>
      <div class="surface" data-skin="${values.material}">
        <canvas width="720" height="420" tabindex="0" aria-label="${t('Потяни мышью или нажми пробел','Drag or press space')}"></canvas>
        <div class="swatches">${[t('Желе','Jelly'),t('Хром','Chrome'),t('Янтарь','Amber')].map((name,i)=>`<button aria-label="${name}" title="${name}" aria-pressed="${values.material===i}"></button>`).join('')}</div>
      </div>
      <h2>${t('Мягкая форма','Soft form')}</h2>
      <p>${t('Потяни форму и отпусти. Переключай материалы, чтобы почувствовать разницу в упругости.','Drag and release the form. Change the material to feel the difference in elasticity.')}</p>
    </article>
    <article class="lab-duo">
      <div>
        <div class="game">
          <div class="score"><span>SU • DO • KAT</span><button class="reset-board">${t('Заново','Reset')}</button></div>
          <div class="board"></div>
          <div class="balls">${[1,2,3,4].map(n=>`<button data-ball="${n}"><span>${n}</span></button>`).join('')}</div>
          <p class="feedback" aria-live="polite"></p>
        </div>
        <h2>${t('Судукат','Sudokat')}</h2>
        <p>${t('Выбери пустую клетку и шар. В каждой строке, столбце и квадрате 2 × 2 нужны все четыре числа.','Pick a cell and a ball. Each row, column and 2 × 2 square needs all four numbers.')}</p>
      </div>
      <div>
        <div class="poll">
          <svg class="vote-art" viewBox="0 0 220 124" fill="none" aria-hidden="true">
            <path d="M37 106 86 42 98 57 142 6 195 106Z" fill="#aaaefb"/>
            <circle cx="65" cy="33" r="20" fill="#ff8758"/>
            <path d="m76 111 60-83 22 32 9-12 44 63Z" fill="#4a41dc"/>
            <path d="m99 101 15-37 34 47H9l30-19 30-2 16-22Z" fill="#201854"/>
            <path d="M97 46c24-21 56 34 68 13 14-22-86-45-84-19 1 11 14 23 37 26" stroke="#fff" stroke-width="2.8" stroke-linecap="round"/>
            <path d="M186 29v15m-7-8h14M26 58v10m-5-5h10" stroke="#272049" stroke-width="3"/>
          </svg>
          <strong>${t('Во что играем?','What are we playing?')}</strong>
          <div class="options"></div>
          <div class="vote-status" aria-live="polite"></div>
        </div>
        <h2>${t('Голосование за игру','Game night poll')}</h2>
        <p>${t('Мини-версия опроса для компании. Голоса друзей здесь для примера, твой выбор виден только тебе.','A small group poll with sample votes. Your pick stays in this tab.')}</p>
      </div>
    </article>
    <article id="drive">
      <div class="dashbox">
        <div class="dashboard">
          <img class="day" loading="lazy" src="media/dash.webp" alt="">
          <img class="night" loading="lazy" src="../Drive.png" alt="">
          <output for="speed"></output>
        </div>
        <div class="dash-controls">
          <button type="button" class="theme"></button>
          <input id="speed" type="range" min="0" max="240" aria-label="${t('Скорость, км/ч','Speed, km/h')}" value="${values.speed}">
        </div>
      </div>
      <h2>${t('Приборная панель','Instrument cluster')}</h2>
      <p>${t('Меняй скорость ползунком и переключай дневной и ночной режимы.','Adjust the speed and switch between light and dark modes.')}</p>
    </article>
  </section>`;
}
function mount(root,t,motion){
  const $=s=>root.querySelector(s);
  const all=s=>[...root.querySelectorAll(s)];
  const speed=$('#speed');
  function drive(){
    $('.dashbox').classList.toggle('dark',values.night);
    $('.theme').textContent=values.night?t('День','Day'):t('Ночь','Night');
    $('output').textContent=values.speed;
    speed.style.setProperty('--pos',(values.speed/240*100)+'%');
  }
  speed.oninput=()=>{values.speed=+speed.value;drive()};
  $('.theme').onclick=()=>{values.night=!values.night;drive()};
  drive();

  const board=$('.board'),prompt=$('.feedback');
  const puzzles=['1004041020404001','2003032010303002'];
  function initial(){return Array.from(puzzles[values.puzzle],Number)}
  let start=initial();
  if(!values.cells.length)values.cells=start.slice();
  let cursor=values.cells.indexOf(0);
  function draw(){
    const wasPlaying=board.contains(document.activeElement);
    board.innerHTML=values.cells.map((n,i)=>`<button ${start[i]?'disabled':''} aria-label="${t('Клетка','Cell')} ${i+1} · ${n||t('пусто','empty')}" aria-pressed="${i===cursor}">${n||''}</button>`).join('');
    all('.board button').forEach((el,i)=>el.onclick=()=>{
      if(!values.cells.includes(0))return;
      cursor=i;prompt.textContent='';
      all('.board button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
    });
    const done=!values.cells.includes(0);
    if(wasPlaying)(done?$('.reset-board'):board.children[cursor]).focus({preventScroll:true});
    if(done)prompt.textContent=t('Готово! Все шары на месте.','Solved! All balls in place.');
    $('.reset-board').textContent=done?t('Ещё раз','Play again'):t('Заново','Reset');
    all('.balls button').forEach(b=>b.disabled=done);
  }
  function place(number){
    if(cursor<0||!values.cells.includes(0))return;
    const x=cursor%4,y=cursor>>2;
    const conflict=values.cells.some((n,i)=>i!==cursor && n===number && (i%4===x || (i>>2)===y || ((i%4)>>1)===(x>>1)&&(i>>3)===(y>>1)));
    if(conflict){
      prompt.textContent=t('Такой шар уже есть рядом','That ball is already in this group');return;
    }
    values.cells[cursor]=number;
    cursor=values.cells.indexOf(0);prompt.textContent='';draw();
  }
  all('.balls button').forEach((b,i)=>b.onclick=()=>place(i+1));
  $('.game').onkeydown=e=>{if(/^[1-4]$/.test(e.key))place(+e.key)};
  $('.reset-board').onclick=()=>{
    if(!values.cells.includes(0))values.puzzle=1-values.puzzle;
    start=initial();values.cells=start.slice();cursor=values.cells.indexOf(0);
    prompt.textContent='';draw();
  };
  draw();
  function poll(){
    const counts=[4,3,2],voted=values.vote!==null;
    if(voted)counts[values.vote]++;
    $('.options').innerHTML=picks.map((name,i)=>`<button aria-pressed="${i===values.vote}" style="--pct:${voted?counts[i]*10:0}%"><span>${name}</span><b>${voted?counts[i]*10+'%':'+'}</b></button>`).join('');
    all('.options button').forEach((button,i)=>button.onclick=()=>{
      values.vote=values.vote===i?null:i;poll();all('.options button')[i].focus({preventScroll:true});
    });
    $('.vote-status').textContent=voted?t('10 голосов · Можно перевыбрать','10 votes · Change your vote'):t('9 голосов · Выбери игру','9 votes · Pick a game');
  }
  poll();
  const scene=soft($('canvas'),motion);
  all('.swatches button').forEach((b,i)=>b.onclick=()=>{
    values.material=i;$('.surface').dataset.skin=i;
    all('.swatches button').forEach((el,j)=>el.setAttribute('aria-pressed',i===j));
    scene.kick();
  });
  return scene.destroy;
}
// A procedurally deformed torus, lit and depth-tested in software for devices without WebGL.
function soft(canvas,motion){
  const ctx=canvas.getContext('2d');
  const w=canvas.width,h=canvas.height,frame=ctx.createImageData(w,h),pixels=frame.data;
  const depth=new Float32Array(w*h),nu=126,nv=48;
  const vertices=Array.from({length:nu*nv},()=>new Float32Array(8));
  const {min,max,sin,cos,hypot,PI}=Math;
  const tau=PI*2;
  let x=0,y=0,vx=0,vy=0,angle=.5,spin=0,down=null,visible=false,raf,last,clock=1.2;
  let elastic=0,kickV=0;
  function triangle(a,b,c){
    const x0=a[0],y0=a[1],bx=b[0]-x0,by=b[1]-y0,cx=c[0]-x0,cy=c[1]-y0;
    const det=bx*cy-cx*by;
    if(det<=.001)return;
    const left=max(0,Math.ceil(min(x0,b[0],c[0]))),right=min(w-1,max(x0,b[0],c[0]));
    const top=max(0,Math.ceil(min(y0,b[1],c[1]))),bottom=min(h-1,max(y0,b[1],c[1]));
    for(let py=top;py<=bottom;py++)for(let px=left;px<=right;px++){
      const u=((px-x0)*cy-(py-y0)*cx)/det,v=(bx*(py-y0)-by*(px-x0))/det,k=1-u-v;
      if(u<-.00001||v<-.00001||k<-.00001)continue;
      const z=a[2]*k+b[2]*u+c[2]*v,idx=py*w+px;
      if(z<=depth[idx])continue;
      depth[idx]=z;
      for(let n=0;n<3;n++)pixels[4*idx+n]=a[3+n]*k+b[3+n]*u+c[3+n]*v;
      pixels[4*idx+3]=255;
    }
  }
  function draw(){
    pixels.fill(0);depth.fill(-10);
    const turn=angle+.35*sin(clock*.65)+.85*x,tilt=.50+.12*cos(clock*.85)+y*1.6;
    const ct=cos(tilt),st=sin(tilt),cr=cos(turn),sr=sin(turn);
    for(let i=0;i<nu;i++){
      const u=tau*i/nu,cu=cos(u),su=sin(u);
      const bend=7*u+clock*.45,local=cu*x+su*y;
      const radius=.68+.095*cos(bend)+elastic*.08*cos(4*u);
      const tube=(.32+.054*cos(bend)+.017*sin(4*u+clock))*(1+elastic*.21);
      for(let j=0;j<nv;j++){
        const v=tau*j/nv,r=radius+tube*cos(v);
        const X=r*cu+x*(.65+.65*local),Y=r*su+y*(.65+.65*local);
        const Z=tube*sin(v)+.15*sin(3*u+clock*.7)+.09*local;
        const Y1=Y*ct-Z*st;
        const p=vertices[i*nv+j];
        p[0]=X*cr-Y1*sr;p[1]=Y1*cr+X*sr;p[2]=Y*st+Z*ct;p[6]=cos(v);p[7]=sin(bend);
      }
    }
    const skin=values.material;
    for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){
      const p=vertices[i*nv+j],l=vertices[((i+nu-1)%nu)*nv+j],r=vertices[((i+1)%nu)*nv+j];
      const b=vertices[i*nv+(j+1)%nv],a=vertices[i*nv+(j+nv-1)%nv];
      const dx=r[0]-l[0],dy=r[1]-l[1],dz=r[2]-l[2],ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2];
      let nx=dy*uz-dz*uy,ny=dz*ux-dx*uz,nz=dx*uy-dy*ux;
      const length=hypot(nx,ny,nz)||1;
      nx/=length;ny/=length;nz/=length;
      const light=max(0,-.52*nx-.65*ny+.55*nz);
      const rim=Math.pow(max(0,1-Math.abs(nz)),2);
      const shine=220*Math.pow(max(0,-.32*nx-.46*ny+.828*nz),44)+150*Math.pow(max(0,.66*nx+.36*ny+.66*nz),50);
      const bounce=max(0,ny)*.55+.24*p[6]+.15*p[2];
      const f=light*.8+rim*.3+bounce*.58;
      if(skin===0){
        p[3]=66+140*f+shine+52*bounce;
        p[4]=28+139*f+shine+86*rim;
        p[5]=164+127*f+shine+26*p[6];
      }else if(skin===1){
        const band=ny*nz*2+.17*sin(5*nx);
        const value=(band<-.06?165+79*Math.cos(band*4):35+166*band)+90*rim+shine+18*p[6];
        p[3]=value*.96;p[4]=value*.99+5;p[5]=value+18;
      }else{
        p[3]=204+130*f+shine;p[4]=52+137*f+shine+52*bounce;p[5]=15+38*f+shine+45*rim;
      }
    }
    for(const p of vertices){
      const size=160/(1-p[2]*.115);
      p[0]=w*.5+p[0]*size;p[1]=h*.49+p[1]*size+sin(clock)*5;
    }
    for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){
      const a=i*nv,b=((i+1)%nu)*nv,k=(j+1)%nv;
      triangle(vertices[a+j],vertices[b+j],vertices[a+k]);
      triangle(vertices[b+j],vertices[b+k],vertices[a+k]);
    }
    ctx.putImageData(frame,0,0);
  }
  function step(now){
    if(!visible)return;
    if(now-last<30){raf=requestAnimationFrame(step);return}
    const dt=min(.045,(now-last)/1000||.03);last=now;
    const stiff=[85,180,122][values.material],drag=[7,16,10][values.material];
    if(!motion.matches)clock+=dt;
    if(!down){
      vx+=(-x*stiff-vx*drag)*dt;vy+=(-y*stiff-vy*drag)*dt;
      x+=vx*dt;y+=vy*dt;
      angle+=spin*dt;spin*=.93;
    }
    kickV+=(-elastic*stiff-kickV*drag)*dt;elastic+=kickV*dt;
    draw();
    if(!motion.matches)raf=requestAnimationFrame(step);
  }
  function request(){
    cancelAnimationFrame(raf);
    last=0;if(visible)raf=requestAnimationFrame(step);
  }
  function kick(){
    if(motion.matches)angle+=.6;
    else {kickV=11;spin=1.7}
    request();
  }
  canvas.onpointerdown=e=>{
    canvas.setPointerCapture(e.pointerId);
    down=[e.clientX,e.clientY];vx=vy=0;spin=0;request();
  };
  canvas.onpointermove=e=>{
    if(!down)return;
    const dx=e.clientX-down[0],dy=e.clientY-down[1];
    x=.65*Math.tanh(dx/130);y=.49*Math.tanh(dy/100);
    if(motion.matches)request();
  };
  canvas.onlostpointercapture=()=>{
    if(!down)return;
    down=null;
    if(motion.matches){x=y=0;kick()}
    else if(hypot(x,y)<.04)kick();
    else spin=x*3;
  };
  canvas.onkeydown=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();kick()}};
  const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;request()});
  observer.observe(canvas);
  motion.addEventListener('change',request);
  return {kick,destroy(){
    visible=false;observer.disconnect();cancelAnimationFrame(raf);
    motion.removeEventListener('change',request);
  }};
}
return {template,mount};
})();
