/*
 * card-hover.js
 * Zvýrazní a mierne zväčší článok (kartu), nad ktorým je myš alebo ktorý má focus
 * (klávesnica, Tab). Skript len pridáva / odoberá triedu "karta--aktivna",
 * samotný vzhľad je v css/card-hover.css.
 * Podmienka: každá karta článku má triedu "karta".
 * Používa delegovanie udalostí, takže funguje aj pre karty pridané neskôr.
 */
(() => {
  'use strict';
  const CARD = '.karta';
  const ACTIVE = 'karta--aktivna';

  const activate = (event) => {
    const card = event.target.closest(CARD);
    if (card) card.classList.add(ACTIVE);
  };
  const deactivate = (event) => {
    const card = event.target.closest(CARD);
    if (!card) return;
    if (event.relatedTarget && card.contains(event.relatedTarget)) return;
    card.classList.remove(ACTIVE);
  };

  document.addEventListener('focusin', activate);
  document.addEventListener('focusout', deactivate);
  if (window.matchMedia('(hover: hover)').matches) {
    document.addEventListener('mouseover', activate);
    document.addEventListener('mouseout', deactivate);
  }
})();
