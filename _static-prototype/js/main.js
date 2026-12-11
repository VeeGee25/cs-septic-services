/* CS Septic & Services — small progressive enhancements (no dependencies) */
(() => {
  const header = document.querySelector('[data-header]');
  const nav = document.querySelector('[data-nav]');
  const toggle = document.querySelector('[data-nav-toggle]');

  /* Header: solid background once the page scrolls */
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 24);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* Mobile menu */
  const setMenu = (open) => {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  toggle.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
  document.addEventListener('click', (e) => {
    if (!header.contains(e.target)) setMenu(false);
  });

  /* Highlight the nav link of the section in view */
  const links = [...document.querySelectorAll('.nav__list a')];
  const sections = links
    .map((a) => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === `#${entry.target.id}`));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach((s) => io.observe(s));
  }

  /* Service tiles pre-select the matching option in the estimate form */
  const select = document.getElementById('f-service');
  document.querySelectorAll('[data-service]').forEach((tile) => {
    tile.addEventListener('click', () => { select.value = tile.dataset.service; });
  });

  /* Estimate form — front-end validation only (no backend yet) */
  const form = document.querySelector('[data-estimate-form]');
  const status = document.querySelector('[data-form-status]');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let firstInvalid = null;

    form.querySelectorAll('[required]').forEach((field) => {
      let valid = field.value.trim() !== '';
      if (field.type === 'tel') valid = field.value.replace(/\D/g, '').length >= 10;
      field.closest('.field').classList.toggle('is-invalid', !valid);
      field.setAttribute('aria-invalid', String(!valid));
      if (!valid && !firstInvalid) firstInvalid = field;
    });

    if (firstInvalid) {
      status.textContent = 'Please add your name, a valid phone number, and the service you need.';
      status.classList.add('is-error');
      firstInvalid.focus();
      return;
    }

    // TODO: connect to a form backend (e.g. Formspree, Netlify Forms, or a CRM webhook).
    status.classList.remove('is-error');
    status.textContent = 'Thanks! We’ve received your request and will call you shortly.';
    form.reset();
  });

  form.addEventListener('input', (e) => {
    const field = e.target.closest('.field');
    if (field && field.classList.contains('is-invalid')) {
      field.classList.remove('is-invalid');
      e.target.removeAttribute('aria-invalid');
    }
  });

  const year = document.querySelector('[data-year]');
  if (year) year.textContent = new Date().getFullYear();
})();
