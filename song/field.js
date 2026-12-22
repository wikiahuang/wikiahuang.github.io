{
  const clips = [
    ['conversation', 'The original policy walks between two people talking. After fine-tuning on SONG, the Go2 goes around the pair.', 8],
    ['crossing', 'The original policy passes directly in front of the pedestrian. After fine-tuning, the Go2 turns right and passes behind him.', 7],
    ['passage', 'At the narrow doorway, the pedestrian steps back for the original policy. The fine-tuned Go2 waits outside until the pedestrian has passed.', 2],
    ['queue', 'A person steps aside as the original policy cuts through the queue. The fine-tuned Go2 walks around the back of the line.', 9]
  ];
  const videos = [...document.querySelectorAll('.physical video')];
  const master = videos[1], first = videos[0];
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
    const both = !Number.isFinite(first.duration) || master.currentTime < first.duration;
    const active = both ? videos : [master];
    if (active.some(v=>v.readyState<3 || v.seeking)) {
      active.forEach(v=>{if(!v.paused && v.readyState>=3)v.pause()});
    } else {
      const delta = first.currentTime - master.currentTime;
      if (both && Math.abs(delta)>.085) first.currentTime=master.currentTime;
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
    if (master.ended || master.currentTime>=master.duration-.03) seek(0);
    const key=++version;
    running=true;
    control.textContent='Ⅱ';
    control.setAttribute('aria-label','Pause physical trials');
    Promise.all(videos.map(v=>master.currentTime>=v.duration ? null : v.play())).catch(e=>{if(key===version && e.name!=='AbortError')stop()});
    sync();
  }
  function choose(i) {
    stop();
    const [name,text,id]=clips[i];
    buttons.forEach((b,n)=>b.setAttribute('aria-pressed',i===n));
    $('#finding').textContent=text;
    show(id-1);
    range.value=0;
    videos.forEach((v,k)=>{
      v.poster='media/plan-'+name+k+'.jpg?v=guide3';
      v.src='media/plan-'+name+k+'.mp4?v=guide3';
      document.getElementById("enlarge"+k).href=v.src;
      v.load();
    });
    start();
  }
  buttons.forEach((b,i)=>b.onclick=()=>choose(i));
  master.onloadedmetadata=display;
  master.onended=stop;
  control.onclick=()=>running?stop():start();
  range.oninput=()=>{const t=+range.value;stop();seek(t)};
  $('#fieldReplay').onclick=()=>{stop();seek(0);start()};
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  new IntersectionObserver(([entry])=>{if(!entry.isIntersecting)stop()}).observe($('.physical'));
  $('#finding').textContent=clips[0][1];
  show(7);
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
  const compareObserver=new IntersectionObserver(([e])=>{
    if(e.intersectionRatio>.55 && !reduce.matches){
      compareObserver.disconnect();
      if(!running && !master.currentTime)start();
    }
  },{threshold:.55});
  compareObserver.observe($('.physical'));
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
