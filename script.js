// ============================================
// Isuru Madusara — Portfolio interactions
// ============================================

// Current year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// --- Sticky nav background on scroll ---
const nav = document.getElementById('nav');
const onScroll = () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// --- Mobile menu toggle ---
const navToggle = document.getElementById('navToggle');
const navLinks = document.querySelector('.nav__links');

const closeMenu = () => {
  navLinks.classList.remove('open');
  navToggle.classList.remove('open');
  navToggle.setAttribute('aria-expanded', 'false');
};

navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.classList.toggle('open', isOpen);
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

navLinks.querySelectorAll('a').forEach((link) =>
  link.addEventListener('click', closeMenu)
);

// --- Scroll reveal via IntersectionObserver ---
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
  );
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('is-visible'));
}

// --- Subtle parallax on the enso circle ---
const enso = document.querySelector('.enso');
if (enso && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  window.addEventListener(
    'scroll',
    () => {
      const y = window.scrollY * 0.05;
      enso.style.transform = `rotate(${30 + y}deg)`;
    },
    { passive: true }
  );
}

// --- GitHub link reminder (username not yet provided) ---
// Update the href below with your GitHub profile URL, e.g.
// document.querySelector('[data-github]').href = 'https://github.com/your-username';
const githubLink = document.querySelector('[data-github]');
if (githubLink && githubLink.getAttribute('href') === 'https://github.com/') {
  githubLink.addEventListener('click', (e) => {
    // Still opens github.com; replace href with your profile when ready.
  });
}
