const btn = document.querySelector('.menu-icon');
const menuOverlay = document.querySelector('.menu-overlay');
const body = document.body;
const mobileMenuLinks = document.querySelectorAll('.mobile-menu a');

const toggleMobileMenu = (forceState) => {
  if (!btn || !menuOverlay) return;
  const shouldOpen = typeof forceState === 'boolean' ? forceState : !menuOverlay.classList.contains('open');
  btn.classList.toggle('active', shouldOpen);
  menuOverlay.classList.toggle('open', shouldOpen);
  body.classList.toggle('no-scroll', shouldOpen);
  btn.setAttribute('aria-expanded', String(shouldOpen));
  menuOverlay.setAttribute('aria-hidden', String(!shouldOpen));
};

btn?.addEventListener('click', () => {
  toggleMobileMenu();
});

mobileMenuLinks.forEach((link) => {
  link.addEventListener('click', () => toggleMobileMenu(false));
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    toggleMobileMenu(false);
  }
});

const reveals = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver(
    (entries, obs) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active")
                obs.unobserve(entry.target)
            }
        })
    },
    { threshold: 0.4 }
)

reveals.forEach(reveal => {
  observer.observe(reveal);
});

