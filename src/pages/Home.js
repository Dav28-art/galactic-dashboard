import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import Loader from '../components/Loader';
import '../styles/Home.css';

const Home = () => {
  // ── États pour le cycle de vie des données ──
  const [missions, setMissions]   = useState([]);
  const [loading, setLoading]     = useState(true);
  const [error, setError]         = useState(null);
  const [searchQuery, setSearch]  = useState('');

  // ── Appel API SpaceX au montage du composant ──
  useEffect(() => {
    const fetchMissions = async () => {
      try {
        setLoading(true);
        const response = await axios.get('https://api.spacexdata.com/v4/launches');

        // On prend les 20 derniers et on les inverse (plus récent en premier)
        setMissions(response.data.slice(-10).reverse());
        setLoading(false);
      } catch (err) {
        setError('Erreur lors de la connexion à la base de données SpaceX. Vérifiez votre connexion.');
        setLoading(false);
        console.error('Détails erreur:', err.message);
      }
    };

    fetchMissions();
  }, []); // [] = s'exécute UNE SEULE FOIS au montage

  // ── Filtre de recherche (côté client) ──
  const filteredMissions = missions.filter(m =>
    m.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // ── Rendu conditionnel : Chargement ──
  if (loading) return <Loader message="Analyse de la télémétrie en cours..." />;

  // ── Rendu conditionnel : Erreur ──
  if (error) return (
    <div className="error-container">
      <span className="error-icon">⚠️</span>
      <p>{error}</p>
      <button className="btn-primary" onClick={() => window.location.reload()}>
        Réessayer
      </button>
    </div>
  );

  // ── Rendu principal : liste des missions ──
  return (
    <div className="home-container">
      <header className="home-header">
        <h1>GALACTIC DASHOARD</h1>
        <p className="home-subtitle">
          {filteredMissions.length} mission{filteredMissions.length > 1 ? 's' : ''} affichée{filteredMissions.length > 1 ? 's' : ''}
        </p>

        {/* Barre de recherche */}
        <div className="search-bar">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Rechercher une mission..."
            value={searchQuery}
            onChange={e => setSearch(e.target.value)}
            className="search-input"
          />
          {searchQuery && (
            <button className="search-clear" onClick={() => setSearch('')}>✕</button>
          )}
        </div>
      </header>

      {/* Grille des cartes de missions */}
      {filteredMissions.length === 0 ? (
        <div className="no-results">
          <p>🔭 Aucune mission ne correspond à « {searchQuery} »</p>
        </div>
      ) : (
        <div className="missions-grid">
          {filteredMissions.map(mission => (
            <MissionCard key={mission.id} mission={mission} />
          ))}
        </div>
      )}
    </div>
  );
};

// ── Sous-composant : Carte de mission ──
const MissionCard = ({ mission }) => {
  const date = new Date(mission.date_utc).toLocaleDateString('fr-FR', {
    year: 'numeric', month: 'long', day: 'numeric'
  });

  const statusClass = mission.success === true
    ? 'status-success'
    : mission.success === false
      ? 'status-failure'
      : 'status-unknown';

  const statusLabel = mission.success === true
    ? '✅ Succès'
    : mission.success === false
      ? '❌ Échec'
      : '⏳ Inconnu';

  return (
    <div className="mission-card">
      {/* Patch de la mission */}
      <div className="card-patch">
        {mission.links?.patch?.small ? (
          <img src={mission.links.patch.small} alt={`Patch ${mission.name}`} />
        ) : (
          <div className="patch-placeholder">🚀</div>
        )}
      </div>

      {/* Contenu de la carte */}
      <div className="card-body">
        <h3 className="card-title">{mission.name}</h3>
        <p className="card-date">📅 {date}</p>
        <p className="card-flight">Vol n° {mission.flight_number}</p>

        <span className={`card-status ${statusClass}`}>{statusLabel}</span>

        {mission.details && (
          <p className="card-details">
            {mission.details.length > 100
              ? mission.details.slice(0, 100) + '…'
              : mission.details}
          </p>
        )}
      </div>

      {/* Lien vers la page de détail (React Router Link) */}
      <Link to={`/mission/${mission.id}`} className="card-link">
        Voir les détails →
      </Link>
    </div>
  );
};

export default Home;
