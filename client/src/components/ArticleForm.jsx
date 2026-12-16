import { useState } from 'react';

const CATEGORIES = ['Novinky', 'Recenzie', 'Analýzy', 'Hardvér'];

export default function ArticleForm({ initial = {}, onSubmit, submitLabel = 'Uložiť článok', onCancel }) {
  const [values, setValues] = useState({
    nazov: '',
    kategoria: 'Novinky',
    autor: '',
    perex: '',
    datum_publikovania: new Date().toISOString().slice(0, 10),
    pocet_zobrazeni: 0,
    ...initial,
    hodnotenie: initial.hodnotenie ?? '',
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [sending, setSending] = useState(false);

  function set(name, value) {
    setValues((old) => ({ ...old, [name]: value }));
  }

  async function submit(event) {
    event.preventDefault();
    setServerError('');
    const next = {};

    if (values.nazov.trim().length < 3 || values.nazov.trim().length > 180) next.nazov = 'Názov musí mať 3 až 180 znakov.';
    if (!CATEGORIES.includes(values.kategoria)) next.kategoria = 'Vyberte kategóriu.';
    if (values.autor.trim().length < 2 || values.autor.trim().length > 80) next.autor = 'Autor musí mať 2 až 80 znakov.';
    if (values.perex.trim().length < 5 || values.perex.trim().length > 1000) next.perex = 'Perex musí mať 5 až 1000 znakov.';
    if (!/^\d{4}-\d{2}-\d{2}$/.test(values.datum_publikovania) ||
        Number.isNaN(Date.parse(`${values.datum_publikovania}T00:00:00Z`)) ||
        new Date(`${values.datum_publikovania}T00:00:00Z`).toISOString().slice(0, 10) !== values.datum_publikovania) {
      next.datum_publikovania = 'Zadajte platný dátum.';
    }

    const views = Number(values.pocet_zobrazeni);
    if (!Number.isSafeInteger(views) || views < 0 || views > 2147483647) next.pocet_zobrazeni = 'Zadajte celé číslo od 0 do 2147483647.';

    let rating = null;
    if (values.hodnotenie !== '') {
      rating = Number(values.hodnotenie);
      if (!Number.isFinite(rating) || rating < 0 || rating > 10) next.hodnotenie = 'Hodnotenie musí byť od 0 do 10.';
      else if (values.kategoria !== 'Recenzie') next.hodnotenie = 'Hodnotenie je dostupné iba pre recenzie.';
    }

    setErrors(next);
    if (Object.keys(next).length) return;

    setSending(true);
    try {
      const payload = { ...values };
      delete payload.id;
      await onSubmit({
        ...payload,
        nazov: values.nazov.trim(),
        autor: values.autor.trim(),
        perex: values.perex.trim(),
        pocet_zobrazeni: views,
        hodnotenie: values.kategoria === 'Recenzie' ? rating : null,
      });
    } catch (error) {
      setErrors(error.errors || {});
      setServerError(error.message || 'Uloženie sa nepodarilo.');
    } finally {
      setSending(false);
    }
  }

  return (
    <form className="review-form" onSubmit={submit} noValidate>
      {serverError && <p className="field-error" role="alert">{serverError}</p>}
      <label>
        Názov článku
        <input name="nazov" value={values.nazov} maxLength={180} onChange={(event) => set('nazov', event.target.value)} />
        {errors.nazov && <span className="field-error">{errors.nazov}</span>}
      </label>
      <label>
        Kategória
        <select
          name="kategoria"
          value={values.kategoria}
          onChange={(event) => {
            set('kategoria', event.target.value);
            if (event.target.value !== 'Recenzie') set('hodnotenie', '');
          }}
        >
          {CATEGORIES.map((category) => <option key={category} value={category}>{category}</option>)}
        </select>
        {errors.kategoria && <span className="field-error">{errors.kategoria}</span>}
      </label>
      <label>
        Autor
        <input name="autor" value={values.autor} maxLength={80} onChange={(event) => set('autor', event.target.value)} />
        {errors.autor && <span className="field-error">{errors.autor}</span>}
      </label>
      <label>
        Dátum publikovania
        <input
          name="datum_publikovania"
          type="date"
          value={values.datum_publikovania}
          onChange={(event) => set('datum_publikovania', event.target.value)}
        />
        {errors.datum_publikovania && <span className="field-error">{errors.datum_publikovania}</span>}
      </label>
      <label className="form-field--wide">
        Perex
        <textarea name="perex" rows={4} maxLength={1000} value={values.perex} onChange={(event) => set('perex', event.target.value)} />
        {errors.perex && <span className="field-error">{errors.perex}</span>}
      </label>
      <label>
        Počet zobrazení
        <input
          name="pocet_zobrazeni"
          type="number"
          min="0"
          max="2147483647"
          step="1"
          value={values.pocet_zobrazeni}
          onChange={(event) => set('pocet_zobrazeni', event.target.value)}
        />
        {errors.pocet_zobrazeni && <span className="field-error">{errors.pocet_zobrazeni}</span>}
      </label>
      <label>
        Hodnotenie (0–10)
        <input
          name="hodnotenie"
          type="number"
          min="0"
          max="10"
          step="0.1"
          value={values.hodnotenie}
          disabled={values.kategoria !== 'Recenzie'}
          onChange={(event) => set('hodnotenie', event.target.value)}
        />
        {errors.hodnotenie && <span className="field-error">{errors.hodnotenie}</span>}
      </label>
      <div className="form-actions">
        <button className="button" type="submit" disabled={sending}>{sending ? 'Ukladám…' : submitLabel}</button>
        {onCancel && <button className="button button--quiet" type="button" onClick={onCancel}>Zrušiť</button>}
      </div>
    </form>
  );
}
