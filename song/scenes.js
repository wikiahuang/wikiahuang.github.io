(() => {
  const section = document.querySelector('#social-scenes');
  const find = selector => section.querySelector(selector);
  const video = find('video');
  const screen = find('.sceneScreen');
  const list = find('.sceneList');
  const choices = [...list.querySelectorAll('button')];
  const play = find('.scenePlay');
  const start = find('.sceneStart');
  const seek = find('input');
  const error = find('.sceneError');
  const quality = find('.sceneQuality');
  const connection = navigator.connection;
  if (matchMedia('(max-width: 720px)').matches || connection?.saveData ||
      (connection?.downlink > 0 && connection.downlink < 5)) quality.value = '720';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const pad = n => String(n).padStart(2, '0');
  let current = 0, visible = false, resume = !reduced.matches;
  let loaded = false, generation = 0;

  function update() {
    const t = video.currentTime || 0;
    seek.value = t;
    find('output').textContent = t.toFixed(1) + ' / ' + (+seek.max).toFixed(1) + ' s';
    const paused = video.paused || video.ended;
    play.textContent = paused ? '▶' : 'Ⅱ';
    play.setAttribute('aria-label', paused ? 'Play scene' : 'Pause scene');
    start.hidden = !paused || !error.hidden;
  }

  function setSource() {
    const item = choices[current];
    generation++;
    video.setAttribute('aria-label', item.textContent);
    video.poster = item.querySelector('img').src;
    const variant = quality.value === '720' ? '-720' : '';
    video.src = 'media/social/' + item.dataset.clip + variant + '.mp4';
    video.preload = 'metadata';
    loaded = true;
    error.hidden = true;
    update();
  }

  function autoPlay() {
    if (video.controls) return;
    if (!visible || document.hidden || !resume) {
      video.pause();
      return;
    }
    if (!loaded || video.error) setSource();
    const token = generation;
    video.play().catch(e => {
      if (generation === token && e.name !== 'AbortError') {
        resume = false;
        update();
      }
    });
  }

  function select(index, shouldPlay) {
    const before = choices[current];
    current = (index + choices.length) % choices.length;
    const item = choices[current];
    before.setAttribute('aria-pressed', 'false');
    item.setAttribute('aria-pressed', 'true');
    find('.sceneCaption strong').textContent = item.textContent;
    find('.sceneCaption span').textContent = pad(current+1) + ' / ' + pad(choices.length);
    seek.max = item.dataset.frames / 30;
    if (list.scrollWidth > list.clientWidth) {
      const left = item.getBoundingClientRect().left - list.getBoundingClientRect().left;
      if (left < 0 || left + item.clientWidth > list.clientWidth) {
        list.scrollTo({left: list.scrollLeft + left + (item.clientWidth-list.clientWidth)/2,
                       behavior: reduced.matches ? 'auto' : 'smooth'});
      }
    }
    resume = shouldPlay;
    setSource();
    autoPlay();
  }

  quality.onchange = () => {
    const previousTime = video.currentTime;
    setSource();
    const token = generation;
    video.addEventListener('loadedmetadata', () => {
      if (token !== generation) return;
      if (previousTime > 0 && previousTime < video.duration) video.currentTime = previousTime;
      autoPlay();
    }, {once: true});
  };

  function toggle() {
    if (video.controls) return;
    resume = video.paused || video.ended;
    if (video.ended) video.currentTime = 0;
    autoPlay();
  }
  choices.forEach((btn, i) => {
    btn.onclick = () => select(i, true);
    btn.onkeydown = event => {
      const d = {ArrowLeft:-1, ArrowRight:1, ArrowUp:-1, ArrowDown:1}[event.key];
      if (!d) return;
      event.preventDefault();
      select(i+d, true);
      choices[current].focus({preventScroll:true});
    };
  });
  find('.scenePrev').onclick = () => select(current-1, true);
  find('.sceneNext').onclick = () => select(current+1, true);
  play.onclick = start.onclick = video.onclick = toggle;
  error.querySelector('button').onclick = () => select(current, true);
  seek.oninput = () => {
    const t = +seek.value;
    if (!loaded) setSource();
    video.currentTime = t;
    update();
  };
  ['play','pause','timeupdate','loadedmetadata'].forEach(name => video.addEventListener(name,update));
  video.addEventListener('error', () => {
    resume = false;
    error.hidden = false;
    update();
  });
  video.addEventListener('ended', () => {
    if (video.controls) return;
    if (reduced.matches) resume = false;
    if (resume && visible && !document.hidden) select(current+1,true);
    else update();
  });
  document.addEventListener('visibilitychange',autoPlay);
  addFullScreen(screen, video, () => {}, playing => {
    resume = playing;
    if (video.ended && resume && !reduced.matches) select(current+1, true);
    else autoPlay();
  });
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting && entry.intersectionRatio >= .25;
    if (visible && !loaded) setSource();
    autoPlay();
  }, {threshold:[0, .25]}).observe(screen);
  update();
})();
