/*
 * image-zoom.js – úloha 5(b)
 * Natívny JavaScript (bez jQuery): obrázok s atribútom data-zoom-image
 *   - sa po kliknutí (alebo Enter / medzerník, alebo tlačidlom [data-zoom-trigger])
 *     zväčší 2-NÁSOBNE,
 *   - a umiestni na stred OBRAZOVKY (position: fixed; top/left 50 %; translate -50 %),
 *     nie na stred sekcie ani odseku.
 * Zatvorenie: ďalší klik na obrázok, klik na pozadie, Esc alebo to isté tlačidlo.
 * Trik: pri zväčšení sa obrázok presunie do <body>, aby naňho nemali vplyv
 * žiadne rodičovské elementy (transform, overflow a pod.), a na jeho pôvodné
 * miesto sa vloží prázdny zástupný element, aby sa nepohol text okolo.
 */
(() => {
  'use strict';
  const FACTOR = 2;
  const img = document.querySelector('[data-zoom-image]');
  if (!img) return;
  const triggers = document.querySelectorAll('[data-zoom-trigger]');

  const originalStyle = img.getAttribute('style');
  let zoomed = false;
  let placeholder = null;
  let backdrop = null;
  let lastFocus = null;

  const setTriggers = (pressed) => {
    triggers.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(pressed));
      if (btn.dataset.labelOn && btn.dataset.labelOff) {
        btn.textContent = pressed ? btn.dataset.labelOn : btn.dataset.labelOff;
      }
    });
  };

  const zoomIn = () => {
    lastFocus = document.activeElement;
    const rect = img.getBoundingClientRect();

    // zástupný element drží miesto v texte
    placeholder = document.createElement('div');
    placeholder.style.width = `${rect.width}px`;
    placeholder.style.height = `${rect.height}px`;
    img.before(placeholder);

    // tmavé pozadie cez celú obrazovku
    backdrop = document.createElement('div');
    backdrop.style.cssText =
      'position:fixed;inset:0;background:rgba(0,0,0,.7);z-index:1000;';
    backdrop.addEventListener('click', zoomOut);
    document.body.append(backdrop);

    // obrázok do <body>: 2× väčší a v strede obrazovky
    document.body.append(img);
    Object.assign(img.style, {
      position: 'fixed',
      top: '50%',
      left: '50%',
      width: `${rect.width * FACTOR}px`,
      height: `${rect.height * FACTOR}px`,
      maxWidth: 'none',
      maxHeight: 'none',
      transform: 'translate(-50%, -50%)',
      zIndex: '1001',
      cursor: 'zoom-out',
    });
    img.setAttribute('aria-pressed', 'true');
    img.focus();
    setTriggers(true);
    zoomed = true;
  };

  const zoomOut = () => {
    if (!zoomed) return;
    placeholder.replaceWith(img);
    backdrop.remove();
    placeholder = null;
    backdrop = null;
    if (originalStyle === null) img.removeAttribute('style');
    else img.setAttribute('style', originalStyle);
    img.setAttribute('aria-pressed', 'false');
    setTriggers(false);
    zoomed = false;
    // focus späť na prvok, ktorý zväčšenie spustil (tlačidlo alebo obrázok)
    if (lastFocus && document.contains(lastFocus) && lastFocus !== document.body) lastFocus.focus();
    else img.focus();
  };

  const toggle = () => (zoomed ? zoomOut() : zoomIn());

  img.addEventListener('click', toggle);
  img.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      toggle();
    }
  });
  triggers.forEach((btn) => btn.addEventListener('click', toggle));

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') zoomOut();
  });

  // pri zmene šírky okna (otočenie telefónu) radšej zatvor, aby obrázok nepretŕčal
  let lastWidth = window.innerWidth;
  window.addEventListener('resize', () => {
    if (window.innerWidth !== lastWidth) {
      lastWidth = window.innerWidth;
      zoomOut();
    }
  });
})();
