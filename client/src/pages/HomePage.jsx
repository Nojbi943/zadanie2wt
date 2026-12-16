import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api.js';

function formatDate(value) {
  const date = new Date(`${value}T00:00:00`);
  return Number.isNaN(date.getTime()) ? value : new Intl.DateTimeFormat('sk-SK').format(date);
}

function ArticleArtwork({ category, featured = false }) {
  return (
    <div className={featured ? 'feature-art' : 'article-art'} aria-hidden="true">
      <span>BAJTOVŇA</span>
      <strong>{category}</strong>
    </div>
  );
}

function ArticleCard({ article }) {
  return (
    <li>
      <article className="article-card">
        <ArticleArtwork category={article.kategoria} />
        <div className="article-card-body">
          <p className="eyebrow">{article.kategoria}</p>
          <h3><Link to="/vypis-udajov">{article.nazov}</Link></h3>
          <p className="article-summary">{article.perex}</p>
          <p className="meta">{article.autor} · {formatDate(article.datum_publikovania)}</p>
        </div>
      </article>
    </li>
  );
}

export default function HomePage() {
  const [articles, setArticles] = useState([]);
  const [popular, setPopular] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.listArticles({ sort: 'datum_publikovania', order: 'desc', page: 1, limit: 7 }),
      api.popularArticles(5),
    ])
      .then(([latest, mostRead]) => {
        setArticles(latest.data);
        setPopular(mostRead);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const featured = articles[0];

  return (
    <main id="main-content" className="site-main">
      {error && <p className="notice notice--error" role="alert">{error}</p>}
      <div className="home-layout">
        <div className="home-stream">
          {featured && (
            <article className="feature-article">
              <ArticleArtwork category={featured.kategoria} featured />
              <div className="feature-copy">
                <p className="eyebrow">{featured.kategoria}</p>
                <h1>{featured.nazov}</h1>
                <p className="lead">{featured.perex}</p>
                <p className="meta">
                  {featured.autor} · {formatDate(featured.datum_publikovania)}
                  {' · '}{Number(featured.pocet_zobrazeni).toLocaleString('sk-SK')} zobrazení
                </p>
                <Link className="button" to="/vypis-udajov">Všetky články</Link>
              </div>
            </article>
          )}

          <section aria-labelledby="latest-heading">
            <div className="section-heading">
              <p className="eyebrow">Zo sveta techniky</p>
              <h2 id="latest-heading">Najnovšie články</h2>
            </div>
            {loading && <p className="loading-state">Načítavam články…</p>}
            {!loading && !error && articles.length === 0 && <p className="empty-state">Zatiaľ tu nie sú žiadne články.</p>}
            {articles.length > 1 && (
              <ul className="article-grid">
                {articles.slice(1).map((article) => <ArticleCard key={article.id} article={article} />)}
              </ul>
            )}
          </section>
        </div>

        <aside className="popular-card" aria-labelledby="popular-heading">
          <p className="eyebrow">Podľa čítanosti</p>
          <h2 id="popular-heading">Najpopulárnejšie</h2>
          {loading && <p className="loading-state">Načítavam…</p>}
          {!loading && !error && popular.length === 0 && <p className="empty-state">Zatiaľ bez článkov.</p>}
          <ol>
            {popular.map((article, index) => (
              <li key={article.id}>
                <span aria-hidden="true">{index + 1}</span>
                <Link to="/vypis-udajov">{article.nazov}</Link>
              </li>
            ))}
          </ol>
        </aside>
      </div>
    </main>
  );
}
