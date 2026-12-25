const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
if (menuButton && nav) menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Lukk meny' : 'Åpne meny');
});
if (menuButton && nav) nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Åpne meny');
}));

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

const desiredDate = document.querySelector('#desired-date');
if (desiredDate) {
  const today = new Date();
  desiredDate.min = [today.getFullYear(), String(today.getMonth() + 1).padStart(2, '0'), String(today.getDate()).padStart(2, '0')].join('-');
}

document.querySelectorAll('[data-contact-card]').forEach(card => {
  const goToContact = () => {
    window.location.hash = 'kontakt';
    document.querySelector('#name').focus({ preventScroll: true });
  };
  card.addEventListener('click', event => {
    if (event.target.closest('a')) return;
    goToContact();
  });
  card.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      goToContact();
    }
  });
});

// Reveal sections once on scroll; keep the opening view and anchor navigation immediate.
const revealSections = [...document.querySelectorAll('main > section')];
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!prefersReducedMotion && 'IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      const section = entry.target;
      if (!entry.isIntersecting || section.dataset.revealQueued) return;
      section.dataset.revealQueued = 'true';
      revealObserver.unobserve(section);
      window.setTimeout(() => section.classList.add('is-visible'), 500);
    });
  }, { threshold: 0.04, rootMargin: '0px 0px -6% 0px' });

  revealSections.forEach(section => {
    section.classList.add('scroll-reveal');
    const bounds = section.getBoundingClientRect();
    if (bounds.top < window.innerHeight && bounds.bottom > 0) {
      section.classList.add('is-visible');
    } else {
      revealObserver.observe(section);
    }
  });

  document.addEventListener('click', event => {
    const anchor = event.target.closest('a[href^="#"]');
    const card = event.target.closest('[data-contact-card]');
    const targetId = anchor?.getAttribute('href') || (card ? '#kontakt' : null);
    if (!targetId || targetId === '#') return;
    const target = document.querySelector(targetId);
    target?.closest('main > section')?.classList.add('is-visible');
  });
}

const quoteForm = document.querySelector('#quote-form');
if (quoteForm) quoteForm.addEventListener('submit', event => {
  event.preventDefault();
  const form = event.currentTarget;
  const contactField = form.querySelector('[name="contact"]');
  const contactValue = contactField.value.trim();
  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactValue);
  const phoneDigits = contactValue.replace(/\D/g, '');
  const isPhone = phoneDigits.length >= 8 && phoneDigits.length <= 15;
  contactField.setCustomValidity(isEmail || isPhone ? '' : 'Skriv inn en gyldig e-postadresse eller et telefonnummer.');
  if (!form.reportValidity()) return;

  const submitButton = form.querySelector('[type="submit"]');
  const formNote = document.querySelector('#form-note');
  submitButton.disabled = true;
  form.setAttribute('aria-busy', 'true');
  formNote.textContent = 'Sender forespørselen …';

  fetch(form.action, {
    method: 'POST',
    body: new FormData(form),
    headers: { Accept: 'application/json' }
  })
    .then(response => {
      if (!response.ok) throw new Error('Form submission failed');
      form.reset();
      formNote.textContent = 'Takk! Forespørselen er sendt. Vi tar kontakt med deg.';
    })
    .catch(() => {
      formNote.textContent = 'Forespørselen kunne ikke sendes nå. Prøv igjen eller ring oss på 485 09 054.';
    })
    .finally(() => {
      submitButton.disabled = false;
      form.removeAttribute('aria-busy');
    });
});

const contactMethod = document.querySelector('#contact-method');
if (contactMethod) contactMethod.addEventListener('input', event => {
  event.currentTarget.setCustomValidity('');
});
