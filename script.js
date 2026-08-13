const nav = document.querySelector('.nav');
const menu = document.querySelector('.menu-button');
const links = document.querySelector('.nav-links');
menu?.addEventListener('click', () => { const open = nav.classList.toggle('menu-open'); menu.setAttribute('aria-expanded', open); });
links?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => { nav.classList.remove('menu-open'); menu?.setAttribute('aria-expanded', 'false'); }));
addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 20), { passive: true });
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduced) {
  const observer = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) entry.target.classList.add('shown'); }), { threshold: .12 });
  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
  const glow = document.querySelector('.cursor-glow');
  addEventListener('pointermove', (e) => { glow.style.transform = `translate(${e.clientX - 180}px, ${e.clientY - 180}px)`; }, { passive: true });
  document.querySelectorAll('.tilt-card').forEach((card) => card.addEventListener('pointermove', (e) => { const r = card.getBoundingClientRect(), x = (e.clientX-r.left)/r.width-.5, y = (e.clientY-r.top)/r.height-.5; card.style.transform = `rotateX(${-y*5}deg) rotateY(${x*7}deg)`; }));
  document.querySelectorAll('.tilt-card').forEach((card) => card.addEventListener('pointerleave', () => card.style.transform = ''));
} else document.querySelectorAll('.reveal').forEach((el) => el.classList.add('shown'));
