import { useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api.js';
import ArticleForm from '../components/ArticleForm.jsx';

export default function InsertPage() {
  const [notice, setNotice] = useState('');

  async function create(values) {
    const saved = await api.createArticle(values);
    setNotice(`Článok „${saved.nazov}“ bol pridaný (ID ${saved.id}).`);
  }

  return (
    <main id="main-content" className="site-main page-main page-main--narrow">
      <header className="page-heading">
        <p className="eyebrow">INSERT</p>
        <h1>Pridať článok</h1>
        <p className="page-lead">Doplňte novinku do databázy Bajtovne. Článok sa zobrazí na titulke a vo výpise.</p>
      </header>
      {notice && <p className="notice" role="status">{notice}</p>}
      <section className="content-card">
        <div className="card-heading">
          <h2>Údaje o článku</h2>
          <p>Vyplňte názov, kategóriu, autora a krátky perex.</p>
        </div>
        <ArticleForm onSubmit={create} submitLabel="Pridať článok" />
      </section>
      <Link className="back-link" to="/vypis-udajov">Pozrieť všetky články <span aria-hidden="true">→</span></Link>
    </main>
  );
}
