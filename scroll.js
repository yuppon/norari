const scrollLink = document.querySelector('.hero-scroll');
const concept = document.querySelector('#concept');
const conceptHeading = document.querySelector('#statement-title');

scrollLink.addEventListener('click', (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;

  event.preventDefault();
  if (window.location.hash !== scrollLink.hash) {
    window.history.pushState(null, '', scrollLink.hash);
  }

  conceptHeading.focus({ preventScroll: true });
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  concept.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
});
