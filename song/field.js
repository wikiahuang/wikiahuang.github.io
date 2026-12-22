{
  const videos = [...document.querySelectorAll('.physical video')];
  let [first,master] = videos;
  const comparisons = [
    [
      ['Site A · Two people',15,19],
      ['Site B · Three people',38,39],
      ['Site C · Two people',27,28]
    ],
    [
      ['Site C · Crossing',21,23,'The original policy passes directly in front of the pedestrian. After fine-tuning, the Go2 turns right and passes behind him.'],
      ['Site A · Head-on',2,7,'The early run log omits the checkpoint name. The fine-tuned trial follows the original recording label.']
    ],
    [
      ['Site A · Bottleneck',10,14,'At the narrow doorway, the pedestrian steps back for the original policy. The fine-tuned Go2 waits outside until the pedestrian has passed.'],
      ['Site B · Bottleneck',51,48]
    ],
    [
      ['Site C · Queue',32,35,'A person steps aside as the original policy cuts through the queue. The fine-tuned Go2 walks around the back of the line.'],
      ['Site C · Queue',31,34]
    ]
  ];
  const featured = {21:'crossing0',23:'crossing1',10:'passage0',14:'passage1',32:'queue0',35:'queue1'};
  const deck=$('#fieldWindow'), panel=$('.physical');
  let page=0, slides=[], timer, visible=false, userPaused=false;
  function animate(dir){
    panel.getAnimations().forEach(a=>a.cancel());
    deck.querySelectorAll('canvas').forEach(c=>c.remove());
    if(reduce.matches || !dir)return;
    const ghost=document.createElement('canvas');
    const w=panel.clientWidth,h=panel.clientHeight;
    ghost.width=w*2;ghost.height=h*2;
    const ctx=ghost.getContext('2d');
    for(const v of videos){
      if(v.readyState<2)return;
      ctx.drawImage(v,2*v.parentElement.offsetLeft,0,2*v.clientWidth,2*v.clientHeight);
    }
    deck.append(ghost);
    const opts={duration:440,easing:'cubic-bezier(.22,.7,.23,1)'};
    ghost.animate([{transform:'translateX(0)'},{transform:'translateX('+(-102*dir)+'%)'}],opts).onfinish=()=>ghost.remove();
    panel.animate([{transform:'translateX('+(102*dir)+'%)'},{transform:'translateX(0)'}],opts);
  }
  const buttons = [...document.querySelectorAll('#situations button')];
  const control = $('#fieldPlay'), range = $('#fieldRange');
  let running = false, version = 0, frame;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  function display() {
    const t = master.currentTime, end = master.duration;
    if (!Number.isFinite(end)) return;
    range.max = end;
    range.value = t;
    $('#fieldTime').textContent = t.toFixed(1)+' / '+end.toFixed(1)+' s';
    for (const v of videos) v.parentElement.classList.toggle('finished', v.ended);
  }
  function sync() {
    if (!running) return;
    const both = !first.ended;
    const active = videos.filter(v=>!v.ended);
    if (active.some(v=>v.readyState<3 || v.seeking)) {
      active.forEach(v=>{if(!v.paused && v.readyState>=3)v.pause()});
    } else {
      const delta = first.currentTime - master.currentTime;
      if (both && !master.ended && master.currentTime<first.duration && Math.abs(delta)>.085) first.currentTime=master.currentTime;
      for(const v of active) if(v.paused && !v.ended && !v.seeking) {
        const key=version;
        v.play().catch(e=>{if(key===version && e.name!=='AbortError')stop()});
      }
    }
    display();
    frame=requestAnimationFrame(sync);
  }
  function seek(t) {
    for(const v of videos) if(Number.isFinite(v.duration)) v.currentTime=Math.min(t,v.duration);
    display();
  }
  function stop() {
    clearTimeout(timer);
    version++;
    running=false;
    cancelAnimationFrame(frame);
    videos.forEach(v=>v.pause());
    control.textContent='▶';
    control.setAttribute('aria-label','Play physical trials');
    display();
  }
  function start() {
    if (running) return;
    clearTimeout(timer);
    if (videos.every(v=>v.ended || v.currentTime>=v.duration-.03)) seek(0);
    const key=++version;
    running=true;
    control.textContent='Ⅱ';
    control.setAttribute('aria-label','Pause physical trials');
    Promise.all(videos.map(v=>master.currentTime>=v.duration ? null : v.play())).catch(e=>{if(key===version && e.name!=='AbortError')stop()});
    sync();
  }
  function loadPair(play=true) {
    stop();
    const [location,before,after,caption='']=slides[page];
    const ids=[before,after];
    const gate=before===10 || before===51;
    panel.classList.toggle('telemetry',gate);

    $('#slideName').textContent=location;
    $('#slideIndex').textContent=(page+1)+' / '+slides.length;
    $('#finding').textContent=caption;
    range.value=0;
    $('#fieldTime').textContent='0.0 s';
    videos.forEach((v,k)=>{
      const n=ids[k];
      const path='media/'+(featured[n] ? 'plan-'+featured[n] : 'takes/'+String(n).padStart(2,'0'))+(gate?'-steps':'');
      v.parentElement.classList.remove('finished');
      v.poster=path+'.jpg?v=queue10';
      const url=path+'.mp4?v=queue10';
      if(v.getAttribute('src')!==url){v.src=url;v.load()}
      else if(v.readyState) v.currentTime=0;
      $('#enlarge'+k).href=v.src;
    });
    if(play){userPaused=false;start()}
  }
  function choose(i,play=true){
    page=0;slides=comparisons[i];
    buttons.forEach((b,n)=>b.setAttribute('aria-pressed',i===n));
    loadPair(play);
  }
  function advance(dir){
    animate(dir);
    page=(page+dir+slides.length)%slides.length;
    loadPair();
  }
  $('#fieldPrev').onclick=()=>advance(-1);
  $('#fieldNext').onclick=()=>advance(1);
  let touch;
  deck.addEventListener('touchstart',e=>{touch=e.touches[0]}, {passive:true});
  deck.addEventListener('touchend',e=>{
    if(!touch)return;
    const dx=e.changedTouches[0].clientX-touch.clientX;
    if(Math.abs(dx)>50 && Math.abs(dx)>Math.abs(e.changedTouches[0].clientY-touch.clientY)*1.4)advance(dx<0?1:-1);
    touch=null;
  }, {passive:true});
  buttons.forEach((b,i)=>b.onclick=()=>choose(i));
  videos.forEach(v=>{
    v.onloadedmetadata=()=>{
      if(videos.every(w=>w.readyState>0)){
        [first,master]=[...videos].sort((a,b)=>a.duration-b.duration);
        display();
      }
    };
    v.onended=()=>{
      display();
      if(!running || !videos.every(w=>w.ended))return;
      cancelAnimationFrame(frame);
      clearTimeout(timer);
      timer=setTimeout(()=>{
        if(!running || !visible || document.hidden)return;
        if(page+1<slides.length)advance(1);
        else {animate(1);choose((comparisons.indexOf(slides)+1)%comparisons.length)}
      },450);
    };
  });
  control.onclick=()=>{userPaused=running;running?stop():start()};
  range.oninput=()=>{const t=+range.value;userPaused=true;stop();seek(t)};
  $('#fieldReplay').onclick=()=>{userPaused=false;stop();seek(0);start()};
  choose(0,false);
  function auto(){
    if(!visible || document.hidden)stop();
    else if(!userPaused)start();
  }
  document.addEventListener('visibilitychange',auto);
  new IntersectionObserver(([e])=>{
    visible=e.isIntersecting && e.intersectionRatio>=.35;
    auto();
  },{threshold:[0,.35]}).observe(deck);
  const reel = $('#reel'), motion = $('#motion');
  let autoplay = !reduce.matches;
  function updateMotion(){
    motion.textContent=reel.paused?'▶':'Ⅱ';
    motion.setAttribute('aria-label',reel.paused?'Play film':'Pause film');
  }
  reel.onplay=reel.onpause=updateMotion;
  function playFilm(){reel.play().catch(updateMotion)}
  motion.onclick=()=>{
    autoplay=reel.paused;
    if(autoplay)playFilm();else reel.pause();
  };
  new IntersectionObserver(([e])=>{
    if(e.intersectionRatio<.35) reel.pause();
    else if(autoplay) playFilm();
  },{threshold:.35}).observe(reel);

}

{
 const film=$('#reel');
 const cuts=[0,351,597,823,1132,1364,1727,1956,2134,2390];
 const scenes=['Carrying a table frame','Bottleneck','Head-on encounter','Three-person conversation','Crossing','Queue','Bottleneck','Crossing','Two-person conversation'];
 const bars=scenes.map((name,i)=>{
   const button=document.createElement('button');
   button.title=(i+1)+' / 9 · '+name;
   button.setAttribute('aria-label',button.title);
   button.style.flexGrow=cuts[i+1]-cuts[i];
   button.onclick=()=>{film.currentTime=(cuts[i]+1)/30;if(film.paused)$('#motion').click()};
   $('#chapters').append(button);
   return button;
 });
 function drawCuts(){
   const frame=film.currentTime*30;
   const index=Math.max(0,cuts.slice(0,-1).filter(x=>x<=frame+.01).length-1);
   $('#chapter').textContent=bars[index].title;
   bars.forEach((button,i)=>{
     button.setAttribute('aria-current',String(i===index));
     button.style.setProperty('--played',Math.min(100,Math.max(0,100*(frame-cuts[i])/(cuts[i+1]-cuts[i])))+'%');
   });
 }
 film.addEventListener('timeupdate',drawCuts);
 drawCuts();
}
