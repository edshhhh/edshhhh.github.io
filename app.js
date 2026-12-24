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


  // reel: grows while scrolling, sound toggle
  const reel = document.querySelector('.reel'), frame = document.querySelector('.reel__frame'), vid = document.querySelector('.reel__video');
  const btn = document.querySelector('.reel__sound');
  if (reel && frame) {
    const upd = () => {
      const r = reel.getBoundingClientRect(), span = r.height - innerHeight;
      const p = Math.min(1, Math.max(0, -r.top / (span * .7)));
      frame.style.setProperty('--s', (.62 + .38 * p).toFixed(3));
    };
    addEventListener('scroll', () => requestAnimationFrame(upd), { passive: true }); upd();
    const vo = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? vid.play().catch(()=>{}) : vid.pause()), { threshold: .1 });
    vo.observe(vid);
  }
  btn?.addEventListener('click', () => {
    vid.muted = !vid.muted;
    if (!vid.muted) vid.play().catch(()=>{});
    btn.setAttribute('aria-pressed', String(!vid.muted));
    btn.querySelector('b').textContent = vid.muted ? 'play with sound' : 'sound off';
  });

  // case videos: play when visible, sound toggle
  document.querySelectorAll('.fav__vid').forEach(v => {
    new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? v.play().catch(()=>{}) : v.pause()), { threshold: .25 }).observe(v);
    const b = v.parentElement.querySelector('.vsound');
    b?.addEventListener('click', () => {
      v.muted = !v.muted;
      if (!v.muted) v.play().catch(()=>{});
      b.setAttribute('aria-pressed', String(!v.muted));
      b.querySelector('b').textContent = v.muted ? 'play with sound' : 'sound off';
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
