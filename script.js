const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}));

document.querySelector('#year').textContent = new Date().getFullYear();

// Reveal each main section two seconds after it first enters the viewport.
const pageSections = [...document.querySelectorAll('main > section')];
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduceMotion && 'IntersectionObserver' in window) {
  pageSections.forEach(section => section.classList.add('reveal-section'));
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting || entry.target.dataset.revealQueued) return;
      entry.target.dataset.revealQueued = 'true';
      revealObserver.unobserve(entry.target);
      window.setTimeout(() => entry.target.classList.add('is-visible'), 2000);
    });
  }, { threshold: 0.04, rootMargin: '0px 0px -8% 0px' });
  pageSections.forEach(section => revealObserver.observe(section));
}

document.querySelector('#quote-form').addEventListener('submit', event => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const subject = encodeURIComponent(`Biltransport: ${data.get('from')} til ${data.get('to')}`);
  const body = encodeURIComponent(`Navn: ${data.get('name')}\nKontakt: ${data.get('contact')}\nHentes fra: ${data.get('from')}\nLeveres til: ${data.get('to')}\n\nOm bilen:\n${data.get('message') || 'Ikke oppgitt'}`);
  window.location.href = `mailto:autobruktbil@outlook.com?subject=${subject}&body=${body}`;
  document.querySelector('#form-note').textContent = 'E-postutkastet er klart. Send meldingen fra e-postprogrammet ditt.';
});
