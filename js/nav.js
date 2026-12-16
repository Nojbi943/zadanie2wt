/*
 * nav.js – ovládanie hamburger menu na mobile.
 * Tlačidlo [data-nav-toggle] otvára / zatvára navigáciu (id je v aria-controls).
 * Prístupnosť: aria-expanded, Esc zatvorí menu a vráti focus na tlačidlo,
 * klik mimo menu alebo na odkaz menu zatvorí, pri zväčšení okna sa menu vynuluje.
 */
(() => {
  'use strict';
  const toggle = document.querySelector('[data-nav-toggle]');
  if (!toggle) return;
  const nav = document.getElementById(toggle.getAttribute('aria-controls'));
  if (!nav) return;

  const setOpen = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Zavrieť menu' : 'Otvoriť menu');
    nav.classList.toggle('is-open', open);
  };
  const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';

  toggle.addEventListener('click', () => setOpen(!isOpen()));
  nav.addEventListener('click', (event) => {
    if (event.target.closest('a')) setOpen(false);
  });
  document.addEventListener('click', (event) => {
    if (isOpen() && !nav.contains(event.target) && !toggle.contains(event.target)) setOpen(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen()) {
      setOpen(false);
      toggle.focus();
    }
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 480 && isOpen()) setOpen(false);
  });
})();
