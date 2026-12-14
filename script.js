// lukaswardega.com — small interactions, no dependencies
(function () {
  document.documentElement.classList.remove('no-js');

  // ---- Warsaw clock ----
  const clocks = document.querySelectorAll('[data-clock]');
  const fmt = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Warsaw' });
  const tick = () => clocks.forEach(el => (el.textContent = fmt.format(new Date())));
  tick();
  setInterval(tick, 15000);

  // ---- year ----
  document.querySelectorAll('[data-year]').forEach(el => (el.textContent = new Date().getFullYear()));

  // ---- menu ----
  const toggle = document.querySelector('.menu-toggle');
  const menu = document.getElementById('menu');
  const setMenu = open => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.querySelector('.menu-label').textContent = open ? 'Close' : 'Menu';
    menu.hidden = !open;
    document.body.style.overflow = open ? 'hidden' : '';
  };
  toggle.addEventListener('click', () => setMenu(menu.hidden));
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) setMenu(false); });

  // ---- numbered rows (click; hover too where data-hover) ----
  document.querySelectorAll('[data-rows]').forEach(list => {
    const rows = [...list.querySelectorAll(':scope > .row')];
    const counter = document.querySelector(`[data-counter="${list.dataset.rows}"]`);
    const activate = i => {
      rows.forEach((r, j) => {
        r.classList.toggle('is-active', i === j);
        r.querySelector('.row-head').setAttribute('aria-expanded', String(i === j));
      });
      if (counter && i >= 0) counter.textContent = String(i + 1).padStart(2, '0');
    };
    rows.forEach((r, i) => {
      const head = r.querySelector('.row-head');
      head.addEventListener('click', () => activate(r.classList.contains('is-active') && !list.hasAttribute('data-hover') ? -1 : i));
      if (list.hasAttribute('data-hover') && matchMedia('(hover: hover)').matches) {
        head.addEventListener('mouseenter', () => activate(i));
      }
    });
  });

  // ---- reveal on scroll ----
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  // ---- highlight current section in nav ----
  const links = [...document.querySelectorAll('.nav-desktop a[href^="#"]')];
  const spy = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      links.forEach(l => l.classList.toggle('is-current', l.getAttribute('href') === '#' + e.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('section[id]').forEach(s => spy.observe(s));
})();
