import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api.js';
import ArticleForm from '../components/ArticleForm.jsx';

const CATEGORIES = ['Novinky', 'Recenzie', 'Analýzy', 'Hardvér'];

function formatDate(value) {
  const date = new Date(`${value}T00:00:00`);
  return Number.isNaN(date.getTime()) ? value : new Intl.DateTimeFormat('sk-SK').format(date);
}

export default function VypisPage() {
  const [result, setResult] = useState({ data: [], total: 0, page: 1, pages: 1 });
  const [params, setParams] = useState({
    text: '',
    category: '',
    number_column: 'pocet_zobrazeni',
    min: '',
    max: '',
    sort: 'datum_publikovania',
    order: 'desc',
    page: 1,
    limit: 10,
  });
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  async function load(query = params) {
    try {
      setResult(await api.listArticles(query));
      setError('');
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => { load(params); }, [params]);

  async function remove(article) {
    if (!window.confirm(`Zmazať článok „${article.nazov}“?`)) return;
    try {
      await api.removeArticle(article.id);
      setNotice('Článok bol zmazaný.');
      load();
    } catch (err) {
      setError(err.message);
    }
  }

  async function update(values) {
    const saved = await api.updateArticle(editing.id, values);
    setEditing(null);
    setNotice(`Článok „${saved.nazov}“ bol upravený.`);
    load();
  }

  function set(name, value) {
    setParams((old) => ({ ...old, [name]: value, page: name === 'page' ? value : 1 }));
  }

  return (
    <main id="main-content" className="site-main">
      <header className="page-heading page-heading--row">
        <div>
          <p className="eyebrow">VYPIS ÚDAJOV</p>
          <h1>Články z databázy</h1>
          <p className="page-lead">Vyhľadajte a zoraďte novinky, recenzie, analýzy a hardvér.</p>
        </div>
        <Link className="button" to="/insert">+ Pridať článok</Link>
      </header>
      {notice && <p className="notice" role="status">{notice}</p>}
      {error && <p className="notice notice--error" role="alert">{error}</p>}

      <section className="content-card filter-card" aria-labelledby="filter-heading">
        <div className="card-heading">
          <h2 id="filter-heading">Filter a zoradenie</h2>
          <p>Hľadajte v názve, autorovi alebo perexe a filtrujte podľa číselných údajov.</p>
        </div>
        <div className="filter-grid">
          <label className="form-field">Hľadať článok
            <input type="search" value={params.text} onChange={(event) => set('text', event.target.value)} placeholder="Názov, autor alebo text" />
          </label>
          <label className="form-field">Kategória
            <select value={params.category} onChange={(event) => set('category', event.target.value)}>
              <option value="">Všetky kategórie</option>
              {CATEGORIES.map((category) => <option key={category} value={category}>{category}</option>)}
            </select>
          </label>
          <label className="form-field">Číselný údaj
            <select value={params.number_column} onChange={(event) => set('number_column', event.target.value)}>
              <option value="pocet_zobrazeni">Počet zobrazení</option>
              <option value="hodnotenie">Hodnotenie</option>
            </select>
          </label>
          <label className="form-field">Minimum
            <input type="number" min="0" value={params.min} onChange={(event) => set('min', event.target.value)} placeholder="Bez minima" />
          </label>
          <label className="form-field">Maximum
            <input type="number" min="0" value={params.max} onChange={(event) => set('max', event.target.value)} placeholder="Bez maxima" />
          </label>
          <label className="form-field">Zoradiť podľa
            <select value={params.sort} onChange={(event) => set('sort', event.target.value)}>
              <option value="datum_publikovania">Dátum</option>
              <option value="nazov">Názov</option>
              <option value="pocet_zobrazeni">Počet zobrazení</option>
              <option value="hodnotenie">Hodnotenie</option>
            </select>
          </label>
          <label className="form-field">Poradie
            <select value={params.order} onChange={(event) => set('order', event.target.value)}>
              <option value="desc">Zostupne</option><option value="asc">Vzostupne</option>
            </select>
          </label>
        </div>
      </section>

      <section className="content-card results-card" aria-label="Články">
        <div className="results-heading">
          <div>
            <h2>Nájdené články</h2>
            <p>{result.total} {result.total === 1 ? 'článok' : 'článkov'}</p>
          </div>
        </div>
        <div className="table-scroll">
          <table className="records-table">
            <thead>
              <tr>
                <th>Názov</th><th>Kategória</th><th>Autor</th><th>Dátum</th>
                <th>Zobrazenia</th><th>Hodnotenie</th><th>Akcie</th>
              </tr>
            </thead>
            <tbody>
              {result.data.map((article) => (
                <tr key={article.id}>
                  <td className="article-title-cell">
                    <strong>{article.nazov}</strong>
                    <span>{article.perex}</span>
                  </td>
                  <td><span className="category-tag">{article.kategoria}</span></td>
                  <td>{article.autor}</td>
                  <td>{formatDate(article.datum_publikovania)}</td>
                  <td>{Number(article.pocet_zobrazeni).toLocaleString('sk-SK')}</td>
                  <td>{article.hodnotenie === null ? '—' : `${article.hodnotenie}/10`}</td>
                  <td className="row-actions-cell">
                    <div className="row-actions">
                      <button className="button button--small button--quiet" type="button" onClick={() => setEditing(article)}>Upraviť</button>
                      <button className="button button--small button--danger" type="button" onClick={() => remove(article)}>Zmazať</button>
                    </div>
                  </td>
                </tr>
              ))}
              {!result.data.length && (
                <tr><td className="empty-state" colSpan={7}>Nenašli sa žiadne články. Skúste upraviť filtre.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <div className="pagination">
        <button className="button button--quiet" type="button" disabled={params.page <= 1} onClick={() => set('page', Number(params.page) - 1)}>← Predošlá</button>
        <span>Strana {result.page} z {result.pages}</span>
        <button className="button button--quiet" type="button" disabled={params.page >= result.pages} onClick={() => set('page', Number(params.page) + 1)}>Ďalšia →</button>
        <label className="page-size">Zobraziť
          <select value={params.limit} onChange={(event) => set('limit', Number(event.target.value))}>
            <option value={5}>5</option><option value={10}>10</option><option value={20}>20</option>
          </select>
        </label>
      </div>

      {editing && (
        <section className="content-card edit-panel">
          <div className="card-heading">
            <p className="eyebrow">ÚPRAVA</p>
            <h2>Upraviť článok #{editing.id}</h2>
          </div>
          <ArticleForm initial={editing} onSubmit={update} submitLabel="Uložiť zmeny" onCancel={() => setEditing(null)} />
        </section>
      )}
    </main>
  );
}
