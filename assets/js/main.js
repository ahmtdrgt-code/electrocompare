document.addEventListener('DOMContentLoaded', () => {
  document.body.classList.add('js-ready');
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  const path = window.location.pathname.replace(/\/$/, '') || '/index.html';
  document.querySelectorAll('.site-nav a').forEach((a) => {
    const href = a.getAttribute('href');
    if (!href) return;
    const normalized = href.replace(/\/$/, '');
    if (path.endsWith(normalized) || (normalized === 'index.html' && (path === '/' || path.endsWith('/index.html')))) {
      a.classList.add('active');
    }
  });

  const revealTargets = document.querySelectorAll('.card, .panel, .pick, .hero-card, .table-wrap, .faq details, .note');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealTargets.forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${(i % 4) * 0.08}s`;
    observer.observe(el);
  });
});