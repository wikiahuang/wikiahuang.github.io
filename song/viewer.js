{
  const root=$('#replays'), videos=[...root.querySelectorAll('video')];
  const tabs=[...root.querySelectorAll('#examples button')];
  const play=$('#play'), slider=$('#timeline');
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
    tabs.forEach(tab=>tab.setAttribute('aria-pressed',tab.textContent===trial.model));
    $('#simScene').textContent=trial.task+' · Scene '+trial.scene+(trial.scene==='839877'?' · 1.3×':'');
    $('#simIndex').textContent=(index+1)+' / '+trials.length;
    const before=trial.logs[0].outcome;
    const change=trial.task==='Conversation'
      ? (before==='Intrusion'?'cuts through the conversation':'collides with a group member')+' before fine-tuning and goes around the group afterward.'
      : trial.task==='Encounter'?'collides with the pedestrian before fine-tuning and passes safely afterward.'
      :'collides with the pedestrian before fine-tuning. Afterward, it lets the pedestrian clear the passage first.';
    $('#explain').textContent=trial.model+' '+change;
    slider.max=Math.max(...trial.logs.map(l=>l.t));
    videos.forEach((v,k)=>{
      const l=trial.logs[k];
      v.poster='media/'+l.file.replace('.mp4','.jpg')+'?v=mv21';
      v.defaultPlaybackRate=trial.scene==='839877'?1.3:1;
      v.src='media/'+l.file+'?v=mv21';v.load();v.playbackRate=v.defaultPlaybackRate;
      $(k?'#after':'#before').textContent=l.outcome+' · '+l.t.toFixed(2)+' s';
    });
    draw();if(autoplay)start();
  }
  tabs.forEach(tab=>tab.onclick=()=>select(trials.findIndex(t=>t.model===tab.textContent)));
  $('#simPrev').onclick=()=>select(index-1);
  $('#simNext').onclick=()=>select(index+1);
  play.onclick=()=>{paused=active;if(active)stop();else start()};
  $('#restart').onclick=()=>{stop();paused=false;seek(0);start()};
  slider.oninput=()=>{paused=true;stop();seek(+slider.value)};
  function auto(){if(!visible||document.hidden)stop();else if(!paused)start()}
  document.addEventListener('visibilitychange',auto);
  select(0,false);
  new IntersectionObserver(([e])=>{visible=e.intersectionRatio>=.3;auto()},{threshold:[0,.3]}).observe(root.querySelector('.viewer'));
}
