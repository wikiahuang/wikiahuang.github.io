{
  const root=$('#replays'), videos=[...root.querySelectorAll('video')];
  const tabs=[...root.querySelectorAll('#examples button')];
  const play=$('#play'), slider=$('#timeline');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const descriptions={
    Conversation:'The original policy reaches the goal by crossing the conversation space. The fine-tuned policy goes around the group.',
    Encounter:'The original policy collides with the oncoming pedestrian. The fine-tuned policy passes without contact and reaches the goal.',
    Bottleneck:'The original policy enters too early and collides with the pedestrian. The fine-tuned policy lets the pedestrian clear the passage first.'
  };
  let index=0, active=false, visible=false, paused=false, frame, timer, generation=0;
  function draw(){
    const t=Math.max(...videos.map(v=>v.currentTime));
    slider.value=t;
    $('#time').textContent=t.toFixed(1)+' / '+Number(slider.max).toFixed(1)+' s';
  }
  function stop(){
    active=false;generation++;
    cancelAnimationFrame(frame);clearTimeout(timer);
    videos.forEach(v=>v.pause());
    play.textContent='▶';play.setAttribute('aria-label','Play');
  }
  function seek(t){
    for(const v of videos)if(Number.isFinite(v.duration))v.currentTime=Math.min(t,v.duration);
    draw();
  }
  function tick(){
    if(!active)return;
    draw();
    const remaining=videos.filter(v=>!v.ended);
    if(!remaining.length){
      if(index===trials.length-1){paused=true;stop();return}
      timer=setTimeout(()=>select(index+1),650);
      return;
    }
    if(remaining.some(v=>v.readyState<3||v.seeking)){
      remaining.forEach(v=>{if(!v.paused&&v.readyState>=3)v.pause()});
    }else{
      if(remaining.length===2){
        const [a,b]=videos;
        if(Math.abs(a.currentTime-b.currentTime)>.09)a.currentTime=Math.min(b.currentTime,a.duration);
      }
      const id=generation;
      remaining.forEach(v=>{
        if(v.paused&&!v.seeking)v.play().catch(e=>{if(id===generation&&e.name!=='AbortError')stop()});
      });
    }
    frame=requestAnimationFrame(tick);
  }
  function start(){
    if(active)return;
    if(videos.every(v=>v.ended))seek(0);
    active=true;play.textContent='Ⅱ';play.setAttribute('aria-label','Pause');
    const id=++generation;
    videos.forEach(v=>{
      if(v.readyState===0)v.preload='auto';
      if(!v.ended)v.play().catch(e=>{if(id===generation&&e.name!=='AbortError')stop()});
    });
    tick();
  }
  function select(i,autoplay=true){
    stop();index=(i+trials.length)%trials.length;paused=false;
    const trial=trials[index];
    tabs.forEach(tab=>tab.setAttribute('aria-pressed',tab.textContent===trial.task));
    $('#simScene').textContent='Scene '+trial.scene;
    $('#simIndex').textContent=(index+1)+' / '+trials.length;
    $('#explain').textContent=descriptions[trial.task];
    slider.max=Math.max(...trial.logs.map(l=>l.t));
    videos.forEach((v,k)=>{
      const l=trial.logs[k];
      v.poster='media/'+l.file.replace('.mp4','.jpg');
      v.src='media/'+l.file;v.load();
      $(k?'#after':'#before').textContent=l.outcome+' · '+l.t.toFixed(2)+' s';
    });
    draw();if(autoplay)start();
  }
  tabs.forEach(tab=>tab.onclick=()=>select(trials.findIndex(t=>t.task===tab.textContent)));
  $('#simPrev').onclick=()=>select(index-1);
  $('#simNext').onclick=()=>select(index+1);
  play.onclick=()=>{paused=active;if(active)stop();else start()};
  $('#restart').onclick=()=>{stop();paused=false;seek(0);start()};
  slider.oninput=()=>{paused=true;stop();seek(+slider.value)};
  function auto(){if(!visible||document.hidden)stop();else if(!paused&&!reduced.matches)start()}
  document.addEventListener('visibilitychange',auto);
  select(0,false);
  new IntersectionObserver(([e])=>{visible=e.intersectionRatio>=.3;auto()},{threshold:[0,.3]}).observe(root.querySelector('.viewer'));
}
