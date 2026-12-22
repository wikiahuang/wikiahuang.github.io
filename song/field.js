{
  const clips = [
    ['conversation', 'The original policy walks between two people talking. After fine-tuning on SONG, the Go2 goes around the pair.', 8],
    ['crossing', 'The original policy passes directly in front of the pedestrian. After fine-tuning, the Go2 turns right and passes behind him.', 7],
    ['passage', 'At the narrow doorway, the pedestrian steps back for the original policy. The fine-tuned Go2 waits outside until the pedestrian has passed.', 2],
    ['queue', 'A person steps aside as the original policy cuts through the queue. The fine-tuned Go2 walks around the back of the line.', 9]
  ];
  const videos = [...document.querySelectorAll('.physical video')];
  let [first,master] = videos;
  const sites = [
    [[8,'Site C · Two people',[30,27],[29,28]], [3,'Site A · Two people',[15,16],[19,17,18,20]], [6,'Site B · Three people',[38,37],[39,40,41]]],
    [[7,'Site C · Crossing',[21,22],[23,24,25,26]], [4,'Site B · Crossing',[42,43,44],[45,46,47]]],
    [[2,'Site A · Bottleneck',[10,11,12],[14,13]], [5,'Site B · Bottleneck',[51,50],[48,49]]],
    [[9,'Site C · Queue',[32,31,33],[35,34,36]]],
    [[1,'Site A · Head-on',[2,0,1],[7,3,4,5,6,8,9]]]
  ];
  const featured = {30:'conversation0',29:'conversation1',21:'crossing0',23:'crossing1',10:'passage0',14:'passage1',32:'queue0',35:'queue1'};
  const onboard = id => id in featured || [2,7,15,19,38,39,51,48].includes(id);
  const site=$('#fieldSite'), takes=[$('#take0'),$('#take1')];
  let task=0;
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
  function loadPair(play=true) {
    stop();
    const [id,location]=sites[task][site.selectedIndex];
    const ids=takes.map(s=>Number(s.value));
    const primary=task<clips.length && !site.selectedIndex && takes.every(s=>!s.selectedIndex);
    $('#finding').textContent=primary ? clips[task][1] : location+' · '+(ids.every(onboard) ? 'Both recordings include onboard predictions.' : 'Camera-only recordings show the external view.');
    show(id-1);
    range.value=0;
    $('#fieldTime').textContent='0.0 s';
    videos.forEach((v,k)=>{
      const n=ids[k];
      const path='media/'+(featured[n] ? 'plan-'+featured[n] : 'takes/'+String(n).padStart(2,'0'));
      v.parentElement.classList.toggle('external', !onboard(n));
      v.parentElement.classList.remove('finished');
      v.poster=path+'.jpg?v=library4';
      const url=path+'.mp4?v=library4';
      if(v.getAttribute('src')!==url){v.src=url;v.load()}
      else if(v.readyState) v.currentTime=0;
      $('#enlarge'+k).href=v.src;
    });
    if(play)start();
  }
  function setSite(play=true) {
    const group=sites[task][site.selectedIndex];
    takes.forEach((s,k)=>{
      const list=group[k+2];
      s.replaceChildren(...list.map((id,i)=>new Option('Take '+(i+1)+' / '+list.length+' · '+(onboard(id)?'Onboard':'Camera only'),id)));
    });
    loadPair(play);
  }
  function choose(i,play=true){
    task=i;
    buttons.forEach((b,n)=>b.setAttribute('aria-pressed',i===n));
    site.replaceChildren(...sites[i].map(([id,label,a,b])=>new Option(label+' ('+(a.length+b.length)+')',id)));
    site.disabled=sites[i].length===1;
    setSite(play);
  }
  site.onchange=()=>setSite();
  takes.forEach(s=>s.onchange=()=>loadPair());
  buttons.forEach((b,i)=>b.onclick=()=>choose(i));
  videos.forEach(v=>{
    v.onloadedmetadata=()=>{
      if(videos.every(w=>w.readyState>0)){
        [first,master]=[...videos].sort((a,b)=>a.duration-b.duration);
        display();
      }
    };
    v.onended=()=>{if(v===master)stop();else display()};
  });
  control.onclick=()=>running?stop():start();
  range.oninput=()=>{const t=+range.value;stop();seek(t)};
  $('#fieldReplay').onclick=()=>{stop();seek(0);start()};
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  new IntersectionObserver(([entry])=>{if(!entry.isIntersecting)stop()}).observe($('.physical'));
  choose(0,false);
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
