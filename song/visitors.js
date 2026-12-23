// Save only the last counted Shanghai day. No visitor identifier is needed.
(() => {
  if (location.origin !== 'https://wikiahuang.github.io' || window.top !== window ||
      navigator.globalPrivacyControl || navigator.doNotTrack === '1') return;
  const key = 'song.visitor.day';
  const endpoint = 'https://song-uv.weiqihuang124.workers.dev/';
  const today = () => new Date(Date.now()+8*3600000).toISOString().slice(0,10);

  async function count() {
    const previous = localStorage.getItem(key);
    if (previous === today()) return;
    // Check storage access before reporting so blocked storage cannot count every reload.
    localStorage.setItem(key, previous || '');
    const response = await fetch(endpoint+(previous ? 'return' : 'first'), {
      method:'POST', credentials:'omit', referrerPolicy:'no-referrer', keepalive:true,
      signal:AbortSignal.timeout(10000)
    });
    if (!response.ok) return;
    const day = await response.text();
    if (/^\d{4}-\d{2}-\d{2}$/.test(day)) localStorage.setItem(key,day);
  }

  async function visit() {
    if (document.visibilityState !== 'visible') return;
    try {
      if (navigator.locks) await navigator.locks.request(key,count);
      else await count();
    } catch { /* Unavailable storage or a blocked request must not affect the page. */ }
  }
  document.addEventListener('visibilitychange',visit);
  visit();
})();
