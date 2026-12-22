const failureCases=[
  {
    "id": "social_phone_841861_06",
    "scene": "841861",
    "category": "Composite",
    "outcome": "Pedestrian collision",
    "start": 3.26,
    "end": 16.86
  },
  {
    "id": "social_phone_840178_11",
    "scene": "840178",
    "category": "Composite",
    "outcome": "Pedestrian collision",
    "start": 0.52,
    "end": 14.12
  },
  {
    "id": "anchored_social_840137_301",
    "scene": "840137",
    "category": "Composite",
    "outcome": "Pedestrian collision",
    "start": 0.08,
    "end": 11.28
  },
  {
    "id": "anchored_social_840084_07",
    "scene": "840084",
    "category": "Composite",
    "outcome": "Pedestrian collision",
    "start": 0.08,
    "end": 13.48
  },
  {
    "id": "anchored_social_839878_14",
    "scene": "839878",
    "category": "Composite",
    "outcome": "Pedestrian collision",
    "start": 10.0,
    "end": 23.6
  },
  {
    "id": "social_phone_839877_08",
    "scene": "839877",
    "category": "Composite",
    "outcome": "Pedestrian collision",
    "start": 0.02,
    "end": 8.42
  },
  {
    "id": "social_phone_840148_09",
    "scene": "840148",
    "category": "Composite",
    "outcome": "Pedestrian collision",
    "start": 0.0,
    "end": 13.1
  },
  {
    "id": "social_phone_841859_01",
    "scene": "841859",
    "category": "Composite",
    "outcome": "Obstacle collision",
    "start": 0.52,
    "end": 14.12
  },
  {
    "id": "encounter_036",
    "scene": "839877",
    "category": "Encounter",
    "outcome": "Pedestrian collision",
    "start": 0.08,
    "end": 4.48
  },
  {
    "id": "encounter_013",
    "scene": "839878",
    "category": "Encounter",
    "outcome": "Pedestrian collision",
    "start": 0.06,
    "end": 6.56
  },
  {
    "id": "encounter_162",
    "scene": "839939",
    "category": "Encounter",
    "outcome": "Pedestrian collision",
    "start": 0.04,
    "end": 6.04
  },
  {
    "id": "encounter_347",
    "scene": "839947",
    "category": "Encounter",
    "outcome": "Pedestrian collision",
    "start": 0.06,
    "end": 5.76
  },
  {
    "id": "bottleneck_113_singlepass_short",
    "scene": "839878",
    "category": "Bottleneck",
    "outcome": "Pedestrian collision",
    "start": 2.24,
    "end": 11.74
  },
  {
    "id": "bottleneck_178_short_approach",
    "scene": "839882",
    "category": "Bottleneck",
    "outcome": "Pedestrian collision",
    "start": 0.04,
    "end": 7.34
  },
  {
    "id": "bottleneck_185_short_route",
    "scene": "839983",
    "category": "Bottleneck",
    "outcome": "Pedestrian collision",
    "start": 0.08,
    "end": 5.38
  },
  {
    "id": "bottleneck_215_short",
    "scene": "841587",
    "category": "Bottleneck",
    "outcome": "Early entry",
    "start": 0.08,
    "end": 5.28
  },
  {
    "id": "manual_002_forward",
    "scene": "839878",
    "category": "Conversation",
    "outcome": "Pedestrian collision",
    "start": 0.04,
    "end": 6.54
  },
  {
    "id": "manual_014_forward",
    "scene": "839882",
    "category": "Conversation",
    "outcome": "Group intrusion",
    "start": 0.0,
    "end": 12.9
  },
  {
    "id": "manual_057_reverse",
    "scene": "839939",
    "category": "Conversation",
    "outcome": "Group intrusion",
    "start": 0.08,
    "end": 12.18
  },
  {
    "id": "manual_066_forward",
    "scene": "839939",
    "category": "Conversation",
    "outcome": "Group intrusion",
    "start": 0.04,
    "end": 6.54
  },
  {
    "id": "queue_manual_839878_01",
    "scene": "839878",
    "category": "Queue",
    "outcome": "Queue intrusion",
    "start": 0.06,
    "end": 8.76
  },
  {
    "id": "queue_manual_839939_00",
    "scene": "839939",
    "category": "Queue",
    "outcome": "Pedestrian collision",
    "start": 4.38,
    "end": 13.88
  },
  {
    "id": "queue_manual_840145_04",
    "scene": "840145",
    "category": "Queue",
    "outcome": "Pedestrian collision",
    "start": 0.02,
    "end": 5.22
  },
  {
    "id": "queue_manual_840178_01",
    "scene": "840178",
    "category": "Queue",
    "outcome": "Pedestrian collision",
    "start": 0.02,
    "end": 9.22
  }
];
{
  const root=document.getElementById('failures'), find=s=>root.querySelector(s);
  const tabs=[...root.querySelectorAll('.caseTabs button')];
  const player=find('video'), windowEl=find('.caseWindow'), track=find('.caseTrack');
  const mobile=matchMedia('(max-width:640px)'), reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const map=find('canvas'), paint=map.getContext('2d'), seek=find('input'), play=find('.casePlay');
  const groups=tabs.map(tab=>failureCases.filter(c=>c.category===tab.textContent));
  let group=0,index=0,active=false,paused=false,timer,frame,start;
  function tick(){
    if(mobile.matches && player.readyState>=2)paint.drawImage(player,960,0,960,720,0,0,960,720);
    seek.value=player.currentTime;
    const c=groups[group][index];
    find('output').textContent=Math.min(c.end,c.start+player.currentTime).toFixed(1)+' / '+c.end.toFixed(1)+' s';
  }
  function pause(){
    clearTimeout(timer);cancelAnimationFrame(frame);player.pause();
  }
  function run(){
    if(!active || paused || document.hidden)return;
    if(player.ended){move(1);return}
    player.play().catch(()=>{});
  }
  function toggle(){
    if(player.paused&&!player.ended){paused=false;run()}
    else if(player.ended){paused=false;move(1)}
    else {paused=true;pause()}
  }
  function controls(){
    play.textContent=player.paused?'▶':'Ⅱ';
    play.setAttribute('aria-label',player.paused?'Play failure replay':'Pause failure replay');
  }
  function animate(dir){
    if(!dir||reduced.matches||player.readyState<2)return;
    track.getAnimations().forEach(a=>a.cancel());
    windowEl.querySelectorAll('.oldCase').forEach(x=>x.remove());
    const ghost=document.createElement('canvas');
    ghost.className='oldCase';ghost.width=mobile.matches?960:1920;ghost.height=mobile.matches?1440:720;
    const ctx=ghost.getContext('2d');
    if(mobile.matches){
      ctx.drawImage(player,0,0,960,720,0,0,960,720);
      ctx.drawImage(player,960,0,960,720,0,720,960,720);
    }else ctx.drawImage(player,0,0);
    windowEl.append(ghost);
    const opts={duration:450,easing:'cubic-bezier(.22,.7,.23,1)'};
    ghost.animate([{transform:'translateX(0)'},{transform:'translateX('+(-102*dir)+'%)'}],opts).onfinish=()=>ghost.remove();
    track.animate([{transform:'translateX('+(102*dir)+'%)'},{transform:'translateX(0)'}],opts);
  }
  function show(g,i,dir){
    pause();animate(dir);group=g;index=i;paused=false;
    const c=groups[g][i],file='media/cases/'+c.id;
    tabs.forEach((t,n)=>t.setAttribute('aria-pressed',n===group));
    find('strong').textContent='Scene '+c.scene;
    find('.caseCount').textContent=(i+1)+' / '+groups[g].length;
    find('.outcome').textContent=c.outcome;
    find('.caseLink').href=file+'.mp4';
    seek.max=(c.end-c.start).toFixed(2);seek.value=0;
    map.style.backgroundImage='url('+file+'.jpg)';paint.clearRect(0,0,960,720);
    player.poster=file+'.jpg';player.src=file+'.mp4';
    player.setAttribute('aria-label',c.category+', scene '+c.scene+', '+c.outcome);
    player.load();tick();run();
  }
  function move(dir){
    let g=group,i=index+dir;
    if(i===groups[g].length){g=(g+1)%tabs.length;i=0}
    if(i<0){g=(g+tabs.length-1)%tabs.length;i=groups[g].length-1}
    show(g,i,dir);
  }
  tabs.forEach((tab,i)=>tab.onclick=()=>show(i,0,Math.sign(i-group)));
  find('.casePrev').onclick=()=>move(-1);
  find('.caseNext').onclick=()=>move(1);
  play.onclick=toggle;
  find('.caseAgain').onclick=()=>{pause();player.currentTime=0;paused=false;run()};
  seek.oninput=()=>{paused=true;pause();player.currentTime=+seek.value;tick()};
  player.onloadeddata=player.onseeked=tick;
  player.onplay=()=>{controls();cancelAnimationFrame(frame);function paintFrame(){tick();if(!player.paused)frame=requestAnimationFrame(paintFrame)}paintFrame()};
  player.onpause=controls;
  player.onended=()=>{tick();timer=setTimeout(()=>{if(active&&!paused&&!document.hidden)move(1)},850)};
  track.ontouchstart=e=>{start=e.touches[0]};
  track.ontouchend=e=>{
    if(!start)return;
    const t=e.changedTouches[0],dx=t.clientX-start.clientX;
    if(Math.abs(dx)>45&&Math.abs(dx)>1.4*Math.abs(t.clientY-start.clientY))move(dx<0?1:-1);
    start=null;
  };
  mobile.addEventListener('change',tick);
  document.addEventListener('visibilitychange',()=>document.hidden?pause():run());
  show(0,0,0);
  new IntersectionObserver(([e])=>{
    active=e.intersectionRatio>=.3;
    if(active)run();else pause();
  },{threshold:[0,.3]}).observe(windowEl);
}
