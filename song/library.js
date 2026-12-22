(() => {
  const groups = [["Conversation",["conversation_speaker_subtle__00","conversation_speaker_subtle__01","conversation_speaker_subtle__02","conversation_speaker_subtle__03"]],["Handshake",["handshake_right__00","handshake_right__01","handshake_right__02","handshake_right__03"]],["Sitting down",["seated_bench_brief","seated_high_brief","seated_053_brief"]],["Reaching for an item",["reach_pick_item__00","reach_pick_item__shelf_095","reach_pick_item__shelf_115","reach_pick_item__shelf_135","reach_pick_item__shelf_155","reach_pick_item__shelf_170"]],["Bending to pick up an item",["bend_pick_item__045","bend_pick_item__065","bend_pick_item__085","bend_pick_item__105"]],["Moving up in line",["queue_advance__00","queue_advance__01","queue_advance__02","queue_advance__03"]],["Waiting in line",["queue_wait__00","queue_wait__01","queue_wait__02","queue_wait__03"]],["Seated with a phone",["seated_phone__00"]],["Checking a phone",["idle_phone__00"]],["Standing",["idle_neutral__00","idle_neutral__01","idle_neutral__02","idle_neutral__03"]],["Walking",["walk_normal__00","walk_normal__01","walk_normal__02","walk_normal__03"]],["Slow walk",["walk_slow__00","walk_slow__01","walk_slow__02","walk_slow__03"]],["Brisk walk",["walk_fast__00","walk_fast__01","walk_fast__02","walk_fast__03"]],["Starting to walk",["idle_to_walk__00","idle_to_walk__01","idle_to_walk__02","idle_to_walk__03"]],["Stopping",["walk_to_idle__00","walk_to_idle__01","walk_to_idle__02","walk_to_idle__03"]],["Sidestep left",["step_aside_left_face_forward__00","step_aside_left_face_forward__01","step_aside_left_face_forward__03"]],["Sidestep right",["step_aside_right_face_forward__00","step_aside_right_face_forward__01","step_aside_right_face_forward__03"]],["Left turn",["turn_left__00","turn_left__01","turn_left__02","turn_left__03"]],["Right turn",["turn_right__00","turn_right__01","turn_right__02","turn_right__03"]],["Turning around",["turn_around__00","turn_around__01","turn_around__02","turn_around__03"]]];
  const root = document.getElementById('assets');
  const get = selector => root.querySelector(selector);
  const tabs = [...root.querySelectorAll('.caseTabs button')];
  const grid = get('.libGrid'), variants = get('.libVariants');
  const canvas = get('canvas'), ctx = canvas.getContext('2d'), video = get('video');
  const toggle = get('.libToggle'), hint = get('.libHint');
  const status = get('.libStatus'), title = get('strong'), detail = get('.libAngle');
  const params = new URLSearchParams(location.search);
  const groupIndex = groups.findIndex(([,ids]) => ids.includes(params.get('motion')));
  let motion = params.has('motion');
  let actor = Math.max(0, Math.min(246, (parseInt(params.get('avatar'), 10)||1)-1));
  let group = Math.max(0, groupIndex), variant = Math.max(0, groups[group][1].indexOf(params.get('motion')));
  let frame = 0, sheet = null, drag = null, visible = false, pending = null;
  const paused = [0,1].map(()=>matchMedia('(prefers-reduced-motion: reduce)').matches);
  const pad = n => String(n+1).padStart(3,'0');
  function draw(){
    if(!sheet)return;
    ctx.drawImage(sheet, frame%6*288, Math.floor(frame/6)*480, 288,480, 0,0,288,480);
    detail.textContent = frame*10+'°';
    canvas.setAttribute('aria-valuenow',frame*10);
    canvas.setAttribute('aria-valuetext',frame*10+' degrees');
  }
  function rotate(delta){
    frame = (frame+delta+3600)%36;
    draw();
  }
  function playback(){
    const stopped = paused[+motion], action = motion?'motion':'rotation';
    toggle.textContent = stopped?'▶':'Ⅱ';
    toggle.setAttribute('aria-label',(stopped?'Play ':'Pause ')+action);
    clearInterval(pending);
    const play = visible && !stopped && !document.hidden;
    if(!motion || !play) video.pause();
    else video.play().catch(e => {
      if(e.name==='NotAllowedError'){ paused[1]=true;playback() }
    });
    if(!motion && play) pending=setInterval(()=>rotate(1),160);
  }
  function turntable(){
    const pic = new Image(), id = actor;
    status.textContent = '';
    title.textContent = 'Avatar '+pad(id);
    canvas.setAttribute('aria-label','Rotate avatar '+pad(id));
    hint.textContent = '↔ Drag to rotate';
    detail.textContent = '';
    frame = 0;sheet = null;ctx.clearRect(0,0,288,480);
    canvas.style.background = 'url(media/heads/'+pad(id)+'.webp?v=mv21) center / contain no-repeat';
    pic.onload = () => {
      if(actor!==id||motion)return;
      canvas.style.background='none';
      frame=0;sheet=pic;draw();
    };
    pic.onerror = () => { if(actor===id && !motion)status.textContent='Turntable unavailable' };
    pic.src = 'media/avatars/'+pad(id)+'.webp?v=mv21';
  }
  function clip(){
    const [name,ids] = groups[group], id = ids[variant];
    title.textContent = name;
    let description = (variant+1)+' / '+ids.length;
    const height = id.match(/(?:shelf_|bend_pick_item__)(\d+)$/);
    if(height) description = parseInt(height[1],10)+' cm shelf';
    if(id.startsWith('seated_')&&!id.includes('phone'))description = ['38.5','70','53'][variant]+' cm seat';
    detail.textContent = description;
    video.src = 'media/motions/'+id+'.mp4';
    status.textContent = ids.length===1?'1 clip':ids.length+' variants';
    hint.textContent = '';
    if(variants.dataset.group !== name){
      variants.dataset.group=name;variants.replaceChildren();
      ids.forEach((_,i)=>{
        const button = document.createElement('button');
        button.textContent = i+1;
        button.setAttribute('aria-label',name+', clip '+(i+1));
        button.onclick = () => {variant=i;paused[1]=false;clip();playback()};
        variants.append(button);
      });
    }
    [...variants.children].forEach((b,i)=>b.setAttribute('aria-pressed',i===variant));
    video.loop = false;
  }
  function select(n){
    if(motion){ group=n;variant=0;paused[1]=false;clip() }
    else{ actor=n;turntable() }
    [...grid.children].forEach(b=>b.setAttribute('aria-pressed',+b.dataset.id===n));
    playback();
  }
  function page(){
    const total = motion?groups.length:247, size = motion?8:12;
    const active = motion?group:actor;
    const start = Math.floor(active/size)*size, stop=Math.min(total,start+size);
    get('.libRange').textContent = (motion?'Actions ':'Avatars ')+(start+1)+'–'+stop+' of '+total;
    grid.replaceChildren();
    for(let i=start;i<stop;i++){
      const b = document.createElement('button'), img = document.createElement('img');
      b.dataset.id=i;img.alt='';b.append(img);
      if(motion){
        const text = document.createElement('span');
        text.textContent=groups[i][0];b.append(text);
        img.src='media/motions/'+groups[i][1][0]+'.webp';
      }else{
        img.src='media/heads/'+pad(i)+'.webp?v=mv21';
        b.setAttribute('aria-label','Avatar '+pad(i));b.title='Avatar '+pad(i);
      }
      b.setAttribute('aria-pressed',i===active);
      b.onclick=()=>select(i);
      grid.append(b);
    }
  }
  function change(next){
    motion=next;root.classList.toggle('libMotion',motion);
    tabs.forEach((b,i)=>b.setAttribute('aria-pressed',i===+motion));
    video.hidden=variants.hidden=!motion;
    canvas.hidden=get('.libAll').hidden=motion;
    page();
    if(motion)clip();
    else turntable();
    playback();
  }
  function move(direction){
    const total=motion?groups.length:247, size=motion?8:12;
    const pages=Math.ceil(total/size);
    const start=(Math.floor((motion?group:actor)/size)+direction+pages)%pages*size;
    select(start);page();
  }
  get('.libBack').onclick=()=>move(-1);
  get('.libMore').onclick=()=>move(1);
  get('.libAll').onclick=()=>{select((actor+1+Math.floor(Math.random()*246))%247);page()};
  toggle.onclick=()=>{paused[+motion]=!paused[+motion];playback()};
  tabs.forEach((t,i)=>t.onclick=()=>change(!!i));
  video.onended=()=>{
    if(!motion||paused[1])return;
    variant++;
    if(variant===groups[group][1].length){
      const next=(group+1)%groups.length;
      const flip=Math.floor(group/8)!==Math.floor(next/8);
      select(next);
      if(flip)page();
      return;
    }
    clip();playback();
  };
  canvas.onpointerdown=e=>{
    if(!e.isPrimary)return;
    canvas.setPointerCapture(e.pointerId);
    drag={x:e.clientX,f:frame};
  };
  canvas.onpointermove=e=>{
    if(!e.isPrimary||!drag)return;
    const d=Math.round((drag.x-e.clientX)*36/canvas.clientWidth);
    if(!d&&!paused[0])return;
    if(!paused[0]){paused[0]=true;playback()}
    rotate(d+drag.f-frame);
  };
  canvas.onlostpointercapture=()=>{drag=null};
  canvas.onkeydown=e=>{
    if(!['ArrowRight','ArrowLeft','Home','End',' '].includes(e.key))return;
    e.preventDefault();
    if(e.key===' '){toggle.click();return}
    paused[0]=true;playback();
    rotate(({ArrowRight:1,ArrowLeft:-1,Home:-frame,End:35-frame})[e.key]);
  };
  let mounted=false;
  new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting;
    if(!mounted&&visible){mounted=true;change(motion)}
    else if(mounted)playback();
  },{rootMargin:'0px',threshold:.15}).observe(root);
  document.addEventListener('visibilitychange',()=>{if(mounted)playback()});
})();
