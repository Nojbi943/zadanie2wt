/*
 * responsive-css.js – úloha 5(c)
 * Dynamicky načíta CSS súbor podľa šírky okna prehliadača:
 *
 *    šírka okna            načítaný súbor
 *    do 480 px             css/dyn/screen-480.css
 *    481 – 768 px          css/dyn/screen-768.css
 *    769 – 1024 px         css/dyn/screen-1024.css
 *    nad 1024 px           css/dyn/screen-1440.css
 *
 * Pri zmene veľkosti okna (otočenie telefónu, zmena okna) sa súbor vymení za
 * správny. Starý súbor sa odstráni až po načítaní nového, aby stránka nebliakala.
 * Skript patrí do <head> (bez defer), aby sa štýly použili pred prvým vykreslením.
 * Je to klasický skript (nie ES modul), takže funguje aj po otvorení súboru cez file://.
 */
(() => {
  'use strict';

  const TIERS = [
    { max: 480, file: 'screen-480.css', label: '480' },
    { max: 768, file: 'screen-768.css', label: '768' },
    { max: 1024, file: 'screen-1024.css', label: '1024' },
    { max: Infinity, file: 'screen-1440.css', label: '1440' },
  ];
  const root = document.documentElement;
  const script = document.currentScript;
  // cesta k css/dyn/ sa odvodí od umiestnenia tohto skriptu (js/ → ../css/dyn/)
  const BASE = script && script.src
    ? new URL('../css/dyn/', script.src)
    : new URL('css/dyn/', document.baseURI);

  let activeFile = null;
  let timer = 0;

  const viewportWidth = () => window.innerWidth || root.clientWidth;
  const pickTier = (width) => TIERS.find((tier) => width <= tier.max);

  const showInfo = () => {
    document.querySelectorAll('[data-css-tier]').forEach((el) => {
      el.textContent = activeFile || '';
    });
  };

  const apply = () => {
    const tier = pickTier(viewportWidth());
    if (tier.file === activeFile) return;
    activeFile = tier.file;

    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = new URL(tier.file, BASE).href;
    link.setAttribute('data-dyn-css', tier.file);

    link.addEventListener('load', () => {
      // po načítaní odstráň všetky staršie dynamické súbory
      document.querySelectorAll('link[data-dyn-css]').forEach((el) => {
        if (el !== link) el.remove();
      });
      root.setAttribute('data-tier', tier.label);
      showInfo();
    });
    link.addEventListener('error', () => {
      // súbor sa nepodarilo načítať – skúsime to pri ďalšej zmene veľkosti
      if (activeFile === tier.file) activeFile = null;
      link.remove();
    });
    document.head.append(link);
  };

  const onResize = () => {
    window.clearTimeout(timer);
    timer = window.setTimeout(apply, 80);
  };

  root.classList.add('js');
  apply();
  window.addEventListener('resize', onResize);
  window.addEventListener('orientationchange', onResize);
  document.addEventListener('DOMContentLoaded', showInfo);
})();
