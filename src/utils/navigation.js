// Smooth-scroll helpers used by the navbar and footer links.

export function scrollToId(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  window.history.replaceState(null, '', `#${id}`);
}

export function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
  window.history.replaceState(null, '', window.location.pathname);
}

// "Get Started": scroll to the analyser and put the cursor in the request box.
export function getStarted() {
  scrollToId('get-started');
  setTimeout(() => document.getElementById('request')?.focus({ preventScroll: true }), 450);
}

export const NAV_LINKS = [
  { id: 'features', label: 'Features' },
  { id: 'how-it-works', label: 'How It Works' },
  { id: 'about', label: 'About' },
];
