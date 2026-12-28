// The link also opens the current recording on browsers without native full screen.
function addFullScreen(host, video, suspend, resume) {
  const link = document.createElement('a');
  link.className = 'fullScreen';
  link.target = '_blank';
  link.rel = 'noopener';
  link.title = 'Full screen';
  link.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 9V4h5m6 0h5v5m0 6v5h-5M9 20H4v-5"/></svg>';
  host.append(link);
  function update() {
    link.href = video.src;
    link.setAttribute('aria-label', 'Full screen for ' + video.getAttribute('aria-label'));
  }
  video.addEventListener('loadstart', update);
  update();

  link.addEventListener('click', async event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const standard = document.fullscreenEnabled && video.requestFullscreen;
    if (!standard && !video.webkitEnterFullscreen) return;
    event.preventDefault();
    const play = !video.paused || video.ended;
    video.controls = true;
    suspend();

    function exit() {
      if (document.fullscreenElement === video) return;
      document.removeEventListener('fullscreenchange', exit);
      video.removeEventListener('webkitendfullscreen', exit);
      video.controls = false;
      const playing = !video.paused || video.ended;
      video.pause();
      resume(playing);
    }
    try {
      if (standard) {
        document.addEventListener('fullscreenchange', exit);
        await video.requestFullscreen();
      } else {
        video.addEventListener('webkitendfullscreen', exit);
        video.webkitEnterFullscreen();
      }
      if (play && video.controls) video.play().catch(() => {});
    } catch {
      exit();
      window.open(video.src, '_blank', 'noopener');
    }
  });
}

// Do not stream videos from sections crossed during a jump or fast scroll.
function onApproach(target, init) {
  let timer, mounted = false;
  const mount = () => {
    if (mounted) return;
    mounted = true;
    observer.disconnect();
    target.removeEventListener('focusin',mount);
    target.removeEventListener('pointerdown',mount,true);
    init();
  };
  const observer = new IntersectionObserver(([e]) => {
    clearTimeout(timer);
    if (e.isIntersecting) timer = setTimeout(mount,110);
  },{rootMargin:'40px 0px'});
  target.addEventListener('focusin',mount);
  target.addEventListener('pointerdown',mount,true);
  observer.observe(target);
}
window.addEventListener('load',()=>requestAnimationFrame(()=>document.documentElement.classList.remove('landing')));
