/*
 * comments.js – prepojenie front-endu s back-endom (fetch).
 * Načíta komentáre (GET /api/comments) a odosiela nový (POST /api/comments).
 * Text komentárov sa vkladá cez textContent (nie innerHTML) => ochrana proti XSS.
 * Potrebuje beh servera (server/server.js); stránka musí byť otvorená cez http://localhost:3000.
 */
(() => {
  'use strict';
  const root = document.querySelector('[data-comments]');
  if (!root) return;

  const article = root.dataset.comments;
  const PAGE = 20;
  const list = root.querySelector('[data-comments-list]');
  const count = root.querySelector('[data-comments-count]');
  const form = root.querySelector('[data-comments-form]');
  const status = root.querySelector('[data-comments-status]');
  const more = root.querySelector('[data-comments-more]');
  const submit = form.querySelector('button[type="submit"]');
  let loaded = 0;
  let total = 0;

  const setStatus = (text, type) => {
    status.textContent = text;
    status.dataset.type = type || '';
  };

  const fmtDate = (iso) =>
    new Date(iso).toLocaleString('sk-SK', { dateStyle: 'medium', timeStyle: 'short' });

  const render = (c) => {
    const li = document.createElement('li');
    li.className = 'comment';
    const head = document.createElement('div');
    head.className = 'comment-head';
    const author = document.createElement('span');
    author.className = 'comment-author';
    author.textContent = c.author;
    const date = document.createElement('time');
    date.className = 'comment-date';
    date.dateTime = c.created_at;
    date.textContent = fmtDate(c.created_at);
    head.append(author, date);
    const body = document.createElement('p');
    body.className = 'comment-body';
    body.textContent = c.body;
    li.append(head, body);
    return li;
  };

  const updateMeta = () => {
    count.textContent = String(total);
    more.hidden = loaded >= total;
  };

  async function load(reset) {
    if (reset) { loaded = 0; list.replaceChildren(); }
    try {
      const url = `/api/comments?article=${encodeURIComponent(article)}&limit=${PAGE}&offset=${loaded}`;
      const res = await fetch(url, { headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      total = data.total;
      data.items.forEach((c) => list.append(render(c)));
      loaded += data.items.length;
      updateMeta();
      if (!total) setStatus('Zatiaľ žiadne komentáre. Buďte prvý!', '');
      else if (reset) setStatus('', '');
    } catch (err) {
      setStatus('Komentáre sa nepodarilo načítať. Beží server (npm start v priečinku server)?', 'error');
    }
  }

  const clearErrors = () => {
    form.querySelectorAll('[data-error-for]').forEach((el) => { el.textContent = ''; });
    form.querySelectorAll('[aria-invalid]').forEach((el) => el.removeAttribute('aria-invalid'));
  };
  const showErrors = (fields) => {
    Object.entries(fields || {}).forEach(([name, msg]) => {
      const out = form.querySelector(`[data-error-for="${name}"]`);
      const input = form.elements[name];
      if (out) out.textContent = msg;
      if (input) input.setAttribute('aria-invalid', 'true');
    });
    const first = form.querySelector('[aria-invalid="true"]');
    if (first) first.focus();
  };

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    clearErrors();
    if (!form.checkValidity()) { form.reportValidity(); return; }

    const payload = {
      article,
      author: form.elements.author.value,
      email: form.elements.email.value,
      body: form.elements.body.value,
    };
    submit.disabled = true;
    setStatus('Odosielam…', '');
    try {
      const res = await fetch('/api/comments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (res.status === 201) {
        list.prepend(render(data));
        loaded += 1; total += 1;
        updateMeta();
        form.reset();
        setStatus('Ďakujeme, komentár bol pridaný.', 'ok');
      } else if (res.status === 400) {
        showErrors(data.fields);
        setStatus('Opravte zvýraznené polia.', 'error');
      } else {
        setStatus(data.error || 'Komentár sa nepodarilo odoslať.', 'error');
      }
    } catch (err) {
      setStatus('Server nie je dostupný. Skúste to neskôr.', 'error');
    } finally {
      submit.disabled = false;
    }
  });

  more.addEventListener('click', () => load(false));
  load(true);
})();
