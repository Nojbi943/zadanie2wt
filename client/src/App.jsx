import { Link, NavLink, Navigate, Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage.jsx';
import InsertPage from './pages/InsertPage.jsx';
import VypisPage from './pages/VypisPage.jsx';

export default function App() {
  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">Preskočiť na obsah</a>
      <header className="site-header">
        <div className="header-inner">
          <Link className="brand" to="/" aria-label="Bajtovňa – domov">
            <span className="brand-mark" aria-hidden="true">B</span>
            <span>Bajtovňa</span>
          </Link>
          <nav className="site-nav" aria-label="Hlavná navigácia">
            <ul>
              <li><NavLink to="/" end>Novinky</NavLink></li>
              <li><NavLink to="/vypis-udajov">Články</NavLink></li>
              <li><a href="/#onas">O nás</a></li>
              <li><a href="/zmeny.html">Zmeny</a></li>
              <li><NavLink to="/insert">Pridať článok</NavLink></li>
              <li><NavLink to="/vypis-udajov">Výpis údajov</NavLink></li>
            </ul>
          </nav>
        </div>
      </header>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/app" element={<HomePage />} />
        <Route path="/insert" element={<InsertPage />} />
        <Route path="/vypis-udajov" element={<VypisPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <footer className="site-footer">
        <p id="onas">© 2026 Bajtovňa · Technika bez zbytočného šumu</p>
        <p>Nezávislé recenzie a novinky zo sveta techniky.</p>
      </footer>
    </div>
  );
}
