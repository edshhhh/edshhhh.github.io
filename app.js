(() => {
  // normalise svg line lengths for draw animation
  document.querySelectorAll('.draw').forEach(p => p.setAttribute('pathLength', '1'));

  // hero intro
  requestAnimationFrame(() => {
    document.body.classList.add('loaded');
    document.querySelectorAll('.hero .reveal').forEach((el, i) => setTimeout(() => el.classList.add('in'), 150 + i * 110));
    document.querySelectorAll('.hero .draw').forEach(p => p.classList.add('go'));
  });

  // scroll reveals
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    e.target.querySelectorAll?.('.draw').forEach(p => p.classList.add('go'));
    io.unobserve(e.target);
  }), { threshold: 0, rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.reveal:not(.hero .reveal), .mask, .textme').forEach(el => io.observe(el));
  // safety: never leave content hidden
  setTimeout(() => document.querySelectorAll('.reveal, .mask').forEach(el => el.classList.add('in')), 3500);


  // reels: grow while scrolling, play when visible, sound toggle
  document.querySelectorAll('.reel').forEach(reel => {
    const frame = reel.querySelector('.reel__frame'), vid = reel.querySelector('.reel__video'), btn = reel.querySelector('.reel__sound');
    if (!frame || !vid) return;
    const upd = () => {
      const r = reel.getBoundingClientRect(), span = r.height - innerHeight;
      const p = Math.min(1, Math.max(0, -r.top / (span * .7)));
      frame.style.setProperty('--s', (.62 + .38 * p).toFixed(3));
    };
    addEventListener('scroll', () => requestAnimationFrame(upd), { passive: true }); upd();
    new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? vid.play().catch(()=>{}) : vid.pause()), { threshold: .1 }).observe(vid);
    // fallback: if the phone blocked autoplay (low power mode), start on first tap
    frame.addEventListener('click', () => { if (vid.paused) vid.play().catch(()=>{}); });
    addEventListener('touchstart', () => { if (vid.paused && reel.getBoundingClientRect().top < innerHeight) vid.play().catch(()=>{}); }, { passive: true, once: true });
    btn?.addEventListener('click', () => {
      vid.muted = !vid.muted;
      if (!vid.muted) vid.play().catch(()=>{});
      btn.setAttribute('aria-pressed', String(!vid.muted));
      btn.querySelector('b').textContent = vid.muted ? 'play with sound' : 'sound off';
    });
  });

  // mobile menu
  const mb = document.querySelector('.nav__btn'), mm = document.querySelector('.mm');
  if (mb && mm) {
    const set = open => {
      document.documentElement.classList.toggle('mm-open', open);
      mm.inert = !open;
      mb.setAttribute('aria-expanded', String(open));
      mb.textContent = open ? 'закрыть' : 'меню';
    };
    mb.addEventListener('click', () => set(mm.inert));
    mm.addEventListener('click', e => e.target.closest('a') && set(false));
    addEventListener('keydown', e => e.key === 'Escape' && set(false));
    matchMedia('(max-width:820px)').addEventListener('change', e => e.matches || set(false));
  }
})();
