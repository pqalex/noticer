(() => {
  if (/Android/i.test(navigator.userAgent)) { document.documentElement.classList.add('android'); document.querySelectorAll('.get span').forEach(s => { s.textContent = 'iPhone only for now'; }); const m = document.querySelector('.mini'); if (m) m.remove(); }
  const seen = (el, fn, threshold) => new IntersectionObserver(es => fn(es[0].isIntersecting), { threshold }).observe(el);

  // Power blocks loop only while on screen, and start from the top each time they come back.
  document.querySelectorAll('.pw').forEach(pw => seen(pw, v => {
    if (v && !pw.classList.contains('in')) {
      pw.querySelectorAll('*').forEach(e => { const a = e.getAnimations ? e.getAnimations() : []; a.forEach(x => { x.currentTime = 0; }); });
    }
    pw.classList.toggle('in', v);
  }, .35));

  // Dock: on once the hero button has scrolled away, off at the end.
  const dock = document.querySelector('.dock');
  const end = document.getElementById('end');
  let ctaSeen = true, endSeen = false;
  const update = () => dock.classList.toggle('on', !ctaSeen && !endSeen);
  seen(document.getElementById('cta'), v => { ctaSeen = v; update(); }, 0);
  seen(end, v => { endSeen = v; if (v) end.classList.add('seen'); update(); }, .25);
})();
