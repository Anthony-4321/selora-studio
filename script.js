const contactForm = document.querySelector('.contact-form');

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  alert('Formularz działa poprawnie. To wersja demonstracyjna — wiadomość nie została wysłana.');
  contactForm.reset();
});

