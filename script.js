'use strict';
// Número preservado exatamente como informado: +55 31 8633-3487.
const whatsapp = '553186333487';
const defaultMessage = 'Olá, Aline! Conheci a Mentes em Foco pelo site e gostaria de informações sobre avaliação neuropsicológica.';
document.querySelectorAll('[data-wa]').forEach(link => {
  link.href = `https://wa.me/${whatsapp}?text=${encodeURIComponent(link.dataset.message || defaultMessage)}`;
});
const toggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('#menu');
function closeMenu() {
  menu.classList.remove('is-open');
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-label', 'Abrir menu');
}
toggle.addEventListener('click', () => {
  const isOpen = menu.classList.toggle('is-open');
  toggle.setAttribute('aria-expanded', String(isOpen));
  toggle.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
});
menu.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
document.querySelector('#year').textContent = new Date().getFullYear();
