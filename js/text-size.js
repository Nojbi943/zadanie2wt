/*
 * text-size.js – úloha 5(a)
 * Zmena veľkosti obsahu (písma, medzier a obrázkov) v sekcii #sekcia_zmena.
 * Tri spôsoby aktivácie (všetky menia ten istý stav):
 *   1) tlačidlá A− / A / A+                (atribút data-size-action)
 *   2) klávesové skratky                   Alt + ↑ alebo Alt + +  (zväčší)
 *                                          Alt + ↓ alebo Alt + −  (zmenší)
 *                                          Alt + 0                (pôvodná veľkosť)
 *   3) posuvník (input type="range")       (atribút data-size-slider)
 * Mierka sa ukladá do CSS premennej --zmena-scale na elemente sekcie.
 * CSS potom používa: font-size: calc(1.0625rem * var(--zmena-scale, 1));
 * Všetko vnútri sekcie je preto napísané v jednotkách em, aby sa škálovalo
 * (aj šírka obrázka). Zvolená veľkosť sa uloží do localStorage.
 */
(() => {
  'use strict';
  const SECTION_ID = 'sekcia_zmena';
  const STORAGE_KEY = 'sekcia_zmena_mierka';
  const MIN = 80;      // %
  const MAX = 200;     // %
  const STEP = 10;     // %
  const DEFAULT = 100; // %

  const section = document.getElementById(SECTION_ID);
  if (!section) return;

  const slider = section.querySelector('[data-size-slider]');
  const output = section.querySelector('[data-size-output]');
  const status = section.querySelector('[data-size-status]');
  const buttons = section.querySelectorAll('[data-size-action]');
  let current = DEFAULT;

  const clamp = (value) => Math.min(MAX, Math.max(MIN, value));

  const loadSaved = () => {
    try {
      const saved = Number(localStorage.getItem(STORAGE_KEY));
      return saved >= MIN ? clamp(saved) : DEFAULT;
    } catch (e) {
      return DEFAULT; // localStorage nemusí byť dostupný (napr. súkromný režim)
    }
  };
  const save = () => {
    try {
      localStorage.setItem(STORAGE_KEY, String(current));
    } catch (e) { /* nič – ukladanie je len bonus */ }
  };

  const updateButtons = () => {
    buttons.forEach((btn) => {
      const action = btn.dataset.sizeAction;
      btn.disabled =
        (action === 'bigger' && current >= MAX) ||
        (action === 'smaller' && current <= MIN);
    });
  };

  const setScale = (percent, announce = true) => {
    current = clamp(Math.round(percent / STEP) * STEP);
    section.style.setProperty('--zmena-scale', String(current / 100));
    if (slider) slider.value = String(current);
    if (slider) slider.setAttribute('aria-valuetext', `${current} %`);
    if (output) output.textContent = `${current} %`;
    if (announce && status) status.textContent = `Veľkosť obsahu: ${current} %`;
    updateButtons();
    save();
  };

  const actions = {
    bigger: () => setScale(current + STEP),
    smaller: () => setScale(current - STEP),
    reset: () => setScale(DEFAULT),
  };

  // 1) tlačidlá
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const run = actions[btn.dataset.sizeAction];
      if (run) run();
    });
  });

  // 2) klávesové skratky (Alt + šípky / + / − / 0)
  document.addEventListener('keydown', (event) => {
    if (!event.altKey || event.ctrlKey || event.metaKey) return;
    const tag = event.target.tagName;
    if (tag === 'TEXTAREA' || (tag === 'INPUT' && event.target.type === 'text')) return;
    const key = event.key;
    const code = event.code;
    if (key === 'ArrowUp' || code === 'Equal' || code === 'NumpadAdd' || key === '+') {
      event.preventDefault();
      actions.bigger();
    } else if (key === 'ArrowDown' || code === 'Minus' || code === 'NumpadSubtract' || key === '-') {
      event.preventDefault();
      actions.smaller();
    } else if (code === 'Digit0' || code === 'Numpad0') {
      event.preventDefault();
      actions.reset();
    }
  });

  // 3) posuvník
  if (slider) {
    slider.min = String(MIN);
    slider.max = String(MAX);
    slider.step = String(STEP);
    slider.addEventListener('input', () => setScale(Number(slider.value)));
  }

  setScale(loadSaved(), false);
})();
