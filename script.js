const menuButton = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const form = document.querySelector('.contact-form');
const formMessage = document.querySelector('.form-message');
const year = document.querySelector('#year');

year.textContent = new Date().getFullYear();

menuButton.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => navLinks.classList.remove('active'));
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  formMessage.textContent = 'Gracias. Este formulario es una demo visual.';
  form.reset();
});
