const failureCases=[
  {
    "id": "social_phone_841861_06",
    "scene": "841861",
    "category": "Crowd Navigation",
    "outcome": "Pedestrian collision",
    "start": 3.26,
    "end": 16.86
  },
  {
    "id": "social_phone_840178_11",
    "scene": "840178",
    "category": "Crowd Navigation",
    "outcome": "Pedestrian collision",
    "start": 0.52,
    "end": 14.12
  },
  {
    "id": "anchored_social_840137_301",
    "scene": "840137",
    "category": "Crowd Navigation",
    "outcome": "Pedestrian collision",
    "start": 0.08,
    "end": 11.28
  },
  {
    "id": "anchored_social_840084_07",
    "scene": "840084",
    "category": "Crowd Navigation",
    "outcome": "Pedestrian collision",
    "start": 0.08,
    "end": 13.48
  },
  {
    "id": "anchored_social_839878_14",
    "scene": "839878",
    "category": "Crowd Navigation",
    "outcome": "Pedestrian collision",
    "start": 10.0,
    "end": 23.6
  },
  {
    "id": "social_phone_839877_08",
    "scene": "839877",
    "category": "Crowd Navigation",
    "outcome": "Pedestrian collision",
    "start": 0.02,
    "end": 8.42
  },
  {
    "id": "social_phone_840148_09",
    "scene": "840148",
    "category": "Crowd Navigation",
    "outcome": "Pedestrian collision",
    "start": 0.0,
    "end": 13.1
  },
  {
    "id": "social_phone_841859_01",
    "scene": "841859",
    "category": "Crowd Navigation",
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
const expertDemos=[
  {"id": "t0", "scene": "840025", "category": "Conversation", "start": 0, "end": 12.4, "people": 2},
  {"id": "t1", "scene": "839911", "category": "Conversation", "start": 0, "end": 15.3, "people": 3},
  {"id": "t3", "scene": "841867", "category": "Conversation", "start": 0, "end": 13.0, "people": 2},
  {"id": "t19", "scene": "839888", "category": "Conversation", "start": 0, "end": 13.2, "people": 3},
  {"id": "t9", "scene": "840116", "category": "Conversation", "start": 0, "end": 11.3, "people": 2},
  {"id": "e0", "scene": "841783", "category": "Encounter", "start": 0, "end": 9.7, "people": 1},
  {"id": "x426", "scene": "840043", "category": "Encounter", "start": 0, "end": 6.5, "people": 1},
  {"id": "e67", "scene": "839926", "category": "Encounter", "start": 0, "end": 10.3, "people": 1},
  {"id": "x32", "scene": "839887", "category": "Encounter", "start": 0, "end": 5.9, "people": 1},
  {"id": "x158", "scene": "839934", "category": "Encounter", "start": 0, "end": 6.5, "people": 1},
  {"id": "b84", "scene": "839903", "category": "Bottleneck", "start": 0, "end": 9.3, "people": 1},
  {"id": "b256", "scene": "840010", "category": "Bottleneck", "start": 0, "end": 11.7, "people": 1},
  {"id": "b50", "scene": "839892", "category": "Bottleneck", "start": 0, "end": 10.9, "people": 1},
  {"id": "b119", "scene": "839940", "category": "Bottleneck", "start": 0, "end": 16.3, "people": 1},
  {"id": "q2", "scene": "840139", "category": "Queue", "start": 0, "end": 13.8, "people": 5},
  {"id": "q8", "scene": "839984", "category": "Queue", "start": 0, "end": 12.9, "people": 5},
  {"id": "q5", "scene": "840118", "category": "Queue", "start": 0, "end": 19.8, "people": 4},
  {"id": "q20", "scene": "840119", "category": "Queue", "start": 0, "end": 19.9, "people": 5},
  {"id": "q17", "scene": "840120", "category": "Queue", "start": 0, "end": 21.1, "people": 4},
  {"id": "c53", "scene": "841576", "category": "Crowd Navigation", "start": 0, "end": 22.9, "people": 10, "activities": [[0, "Conversation"], [4, "On the sofa"], [7, "Sitting down"], [10, "Looking at art"]]},
  {"id": "c65", "scene": "839961", "category": "Crowd Navigation", "start": 0, "end": 22.3, "people": 12, "activities": [[0, "Browsing clothes"], [4, "Caf\u00e9 seating"], [8, "Passing by"], [15, "Conversation"]]},
  {"id": "c183", "scene": "840024", "category": "Crowd Navigation", "start": 0, "end": 26.3, "people": 10, "activities": [[0, "Lounge"], [5, "Reception line"], [12, "Water dispenser"], [18, "Bookshelf"]]},
  {"id": "c156", "scene": "839953", "category": "Crowd Navigation", "start": 0, "end": 21.9, "people": 11, "activities": [[0, "Seated diners"], [4, "Conversation"], [10, "Passing by"], [14, "Entrance line"]]},
  {"id": "c55", "scene": "839979", "category": "Crowd Navigation", "start": 0, "end": 26.3, "people": 12, "activities": [[5, "Conversation"], [11, "Passing by"], [18, "Seated guests"], [21, "Shelves"]]},
  {"id": "c113", "scene": "840163", "category": "Crowd Navigation", "start": 0, "end": 17.9, "people": 13, "activities": [[0, "Conversation"], [4, "Gym equipment"], [7, "Crossing"], [10, "Resting"]]}
];
function mountGallery(id, items, folder){
  const expert=id==="tasks";
  const root=document.getElementById(id), find=s=>root.querySelector(s);
  const tabs=[...root.querySelectorAll('.caseTabs button')];
  const player=find('video'), windowEl=find('.caseWindow'), track=find('.caseTrack');
  const mobile=matchMedia('(max-width:640px)'), reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const map=find('canvas'), paint=map.getContext('2d'), seek=find('input'), play=find('.casePlay');
  const groups=tabs.map(tab=>items.filter(c=>c.category===tab.textContent));
  let resume=false,group=0,index=0,active=false,paused=false,timer,frame,start;
  let lastCue=-1;
  function tick(){
    if(mobile.matches && player.readyState>=2)paint.drawImage(player,960,0,960,720,0,0,960,720);
    seek.value=player.currentTime;
    const c=groups[group][index];
    if(expert&&c.activities){
      const cue=c.activities.filter(([t])=>t<=player.currentTime).length-1;
      if(cue!==lastCue){
        [...find('.sceneActions').children].forEach((b,i)=>b.setAttribute('aria-current',String(i===cue)));
        lastCue=cue;
      }
    }
    find('output').textContent=Math.min(c.end,c.start+player.currentTime).toFixed(1)+' / '+c.end.toFixed(1)+' s';
  }
  function pause(){
    clearTimeout(timer);cancelAnimationFrame(frame);player.pause();
  }
  const nextPoster=new Image();
  function warmNext(){
    if(navigator.connection?.saveData)return;
    const next=groups[group][index+1]||groups[(group+1)%groups.length][0];
    const tag=next.category==='Crowd Navigation'?(expert?'?v=activity19':'?v=crowd20'):'';
    nextPoster.src='media/'+folder+'/'+next.id+'.jpg'+tag;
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
    play.setAttribute('aria-label',player.paused?'Play replay':'Pause replay');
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
    const c=groups[g][i],file='media/'+folder+'/'+c.id;
    const version=c.category==='Crowd Navigation'?(expert?'?v=activity19':'?v=crowd20'):'';
    tabs.forEach((t,n)=>t.setAttribute('aria-pressed',n===group));
    let detail='';
    if(expert){
      const caption=find('.sceneActions');
      caption.hidden=!c.activities;
      lastCue=-1;caption.replaceChildren();
      for(const [at,label] of c.activities||[]){
        const b=document.createElement('button'),time=document.createElement('span');
        time.textContent='0:'+String(at).padStart(2,'0');
        b.append(time,label);
        b.onclick=()=>{clearTimeout(timer);player.currentTime=at;paused=false;run()};
        caption.append(b);
      }
      find('.restaged').hidden=!c.activities;
      if(c.category==='Conversation')detail=c.people===2?'Two people':'Three people';
      if(c.category==='Queue'||c.category==='Crowd Navigation')detail=c.people+' people';
      if(c.category==='Encounter')detail=c.id.startsWith('e')?'Head-on':'Crossing';
    }
    find('strong').textContent='Scene '+c.scene+(detail?' · '+detail:'');
    find('.caseCount').textContent=(i+1)+' / '+groups[g].length;
    if(!expert){
      find('.outcome').textContent=c.outcome;
      find('.caseNote').textContent=c.id==='social_phone_839877_08'?'Background gestures and seating adapted for replay.':c.category==='Crowd Navigation'?'Background gestures reanimated on recorded paths.':'';
    }
    find('.caseLink').href=file+'.mp4'+version;
    find('.caseLink').setAttribute('aria-label','Open full-size replay of scene '+c.scene);
    seek.max=(c.end-c.start).toFixed(2);seek.value=0;
    map.style.backgroundImage='url('+file+'.jpg'+version+')';paint.clearRect(0,0,960,720);
    player.poster=file+'.jpg'+version;player.src=file+'.mp4'+version;
    player.setAttribute('aria-label',c.category+', scene '+c.scene+', '+(expert?'expert demonstration':c.outcome));
    player.load();tick();controls();run();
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
  root.addEventListener('keydown',e=>{
    if(e.target===seek || e.altKey || e.ctrlKey || e.metaKey)return;
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();move(e.key==='ArrowLeft'?-1:1)}
  });
  find('.caseAgain').onclick=()=>{pause();player.currentTime=0;paused=false;run()};
  seek.onpointerdown=()=>{resume=!player.paused};
  seek.onchange=()=>{if(resume){paused=false;run()}resume=false};
  seek.oninput=()=>{paused=true;pause();player.currentTime=+seek.value;tick()};
  player.onloadeddata=player.onseeked=tick;
  player.onplay=()=>{warmNext();controls();cancelAnimationFrame(frame);function paintFrame(){tick();if(!player.paused)frame=requestAnimationFrame(paintFrame)}paintFrame()};
  player.onpause=controls;
  player.onended=()=>{tick();timer=setTimeout(()=>{if(active&&!paused&&!document.hidden)move(1)},850)};
  track.ontouchstart=e=>{start=e.touches[0]};
  track.ontouchcancel=()=>{start=null};
  track.ontouchend=e=>{
    if(!start)return;
    const t=e.changedTouches[0],dx=t.clientX-start.clientX;
    if(Math.abs(dx)>45&&Math.abs(dx)>1.4*Math.abs(t.clientY-start.clientY))move(dx<0?1:-1);
    start=null;
  };
  mobile.addEventListener('change',tick);
  document.addEventListener('visibilitychange',()=>document.hidden?pause():run());
  const initial=new URLSearchParams(location.search).get(expert?'expert':'failure');
  const startGroup=groups.findIndex(list=>list.some(c=>c.id===initial||c.scene===initial));
  if(startGroup<0)show(0,0,0);
  else show(startGroup,groups[startGroup].findIndex(c=>c.id===initial||c.scene===initial),0);
  new IntersectionObserver(([e])=>{
    active=e.intersectionRatio>=.3;
    if(active)run();else pause();
  },{threshold:[0,.3]}).observe(windowEl);
}

mountGallery('tasks',expertDemos,'experts17');
mountGallery('failures',failureCases,'cases');
