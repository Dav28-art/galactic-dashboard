import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, NavLink } from 'react-router-dom';
import Home from './pages/Home';
import MissionDetail from './pages/MissionDetail';
import AlertSystem from './components/AlertSystem';
import './styles/App.css';

function App() {
  return (
    <Router>
      {/* Système d'alerte global - toujours visible en haut */}
      <AlertSystem />

      {/* Barre de Navigation */}
      <nav className="navbar">
        <div className="navbar-brand">
          <span className="brand-icon">🚀</span>
          <span className="brand-text">SpaceX Tracker</span>
        </div>
        <div className="navbar-links">
          <NavLink
            to="/"
            className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
            end
          >
            Accueil
          </NavLink>
        </div>
      </nav>

      {/* Zone de contenu principal */}
      <main className="main-content">
        <Routes>
          {/* Route principale : liste des lancements */}
          <Route path="/" element={<Home />} />

          {/* Route dynamique : détail d'une mission via son ID */}
          <Route path="/mission/:id" element={<MissionDetail />} />

          {/* Route 404 */}
          <Route
            path="*"
            element={
              <div className="not-found">
                <span className="not-found-icon">🛸</span>
                <h2>404 — Mission perdue dans l'espace</h2>
                <p>Cette route n'existe pas dans notre système.</p>
                <Link to="/" className="btn-primary">← Retour à la base</Link>
              </div>
            }
          />
        </Routes>
      </main>

      {/* Pied de page */}
      <footer className="footer">
        <p>Données fournies par <a href="https://github.com/r-spacex/SpaceX-API" target="_blank" rel="noreferrer">SpaceX API (r/spacex)</a> · Module 4 TP — Routage, REST &amp; WebSockets</p>
      </footer>
    </Router>
  );
}

export default App;
