const scrollLink = document.querySelector('.hero-scroll');

scrollLink?.addEventListener('click', (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;

  const target = document.getElementById(scrollLink.hash.slice(1));
  if (!target) return;

  event.preventDefault();
  if (window.location.hash !== scrollLink.hash) {
    window.history.pushState(null, '', scrollLink.hash);
  }

  const heading = document.getElementById(target.getAttribute('aria-labelledby'));
  heading?.focus({ preventScroll: true });
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
});
