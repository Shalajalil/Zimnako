const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Lukk meny' : 'Åpne meny');
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Åpne meny');
}));

document.querySelector('#year').textContent = new Date().getFullYear();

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

document.querySelector('#quote-form').addEventListener('submit', event => {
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

document.querySelector('#contact-method').addEventListener('input', event => {
  event.currentTarget.setCustomValidity('');
});
