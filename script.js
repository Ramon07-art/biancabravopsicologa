const menuToggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('nav');
const themeToggle = document.querySelector('.theme-toggle');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

menuToggle?.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});

document.querySelectorAll('nav a').forEach((link) => link.addEventListener('click', () => {
  menu.classList.remove('open');
  menuToggle?.setAttribute('aria-expanded', 'false');
}));

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeToggle?.setAttribute('aria-label', theme === 'dark' ? 'Alternar para tema claro' : 'Alternar para tema escuro');
  localStorage.setItem('bianca-theme', theme);
}

const savedTheme = localStorage.getItem('bianca-theme');
setTheme(savedTheme || 'dark');

themeToggle?.addEventListener('click', () => {
  setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
});

if (!reduceMotion && window.gsap) {
  gsap.registerPlugin(ScrollTrigger);

  gsap.from('.hero-copy > *', {
    y: 28,
    opacity: 0,
    duration: 0.9,
    stagger: 0.11,
    ease: 'power3.out',
    delay: 0.12,
  });
  gsap.from('.hero-visual', { y: 42, opacity: 0, duration: 1.15, ease: 'power3.out', delay: 0.18 });
  gsap.to('.arch', { y: -18, duration: 3.8, repeat: -1, yoyo: true, ease: 'sine.inOut' });

  if (document.querySelector('.service-hero')) {
    gsap.from('.service-hero__inner > *', { y: 26, opacity: 0, duration: 0.78, stagger: 0.1, ease: 'power3.out', delay: 0.08 });
    gsap.utils.toArray('.detail-card, .disc-banner').forEach((element) => {
      gsap.from(element, { y: 26, opacity: 0, duration: 0.65, ease: 'power3.out', scrollTrigger: { trigger: element, start: 'top 86%', once: true } });
    });
  }

  document.querySelectorAll('[data-reveal]').forEach((heading) => {
    gsap.from(heading, {
      y: 22,
      opacity: 0,
      duration: 0.7,
      ease: 'power3.out',
      scrollTrigger: { trigger: heading, start: 'top 83%', once: true },
    });
  });

  gsap.utils.toArray('.service-card').forEach((card, index) => {
    gsap.from(card, { y: 42, opacity: 0, duration: 0.65, delay: index * 0.06, ease: 'power3.out', scrollTrigger: { trigger: '.service-grid', start: 'top 80%', once: true } });
  });
  gsap.from('.highlight-image', { clipPath: 'inset(0 100% 0 0)', duration: 1.1, ease: 'power4.inOut', scrollTrigger: { trigger: '.highlight', start: 'top 72%', once: true } });
  gsap.from('.pill-list span', { y: 14, opacity: 0, stagger: 0.07, duration: 0.42, ease: 'power2.out', scrollTrigger: { trigger: '.pill-list', start: 'top 85%', once: true } });
  gsap.to('.whatsapp-float', { y: -7, duration: 1.9, repeat: -1, yoyo: true, ease: 'sine.inOut' });
}
