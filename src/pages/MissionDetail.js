import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import Loader from '../components/Loader';
import FavoriteButton from '../components/FavoriteButton';
import '../styles/MissionDetail.css';

const MissionDetail = () => {
  // ── useParams : lit l'ID dans l'URL (/mission/:id) ──
  const { id } = useParams();

  const [mission, setMission] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);

  // ── Appel API ciblé sur UNE seule mission ──
  useEffect(() => {
    const fetchMissionDetails = async () => {
      try {
        setLoading(true);
        // On ne télécharge que la mission dont on a l'ID
        const response = await axios.get(
          `https://api.spacexdata.com/v4/launches/${id}`
        );
        setMission(response.data);
        setLoading(false);
      } catch (err) {
        setError('Impossible de charger les détails de cette mission.');
        setLoading(false);
        console.error('Erreur détail:', err.message);
      }
    };

    fetchMissionDetails();
  }, [id]); // ← Se re-déclenche si l'ID change dans l'URL

  // ── Rendu conditionnel ──
  if (loading) return <Loader message="Récupération des données télémétriques..." />;
  if (error)   return (
    <div className="error-container">
      <span className="error-icon">⚠️</span>
      <p>{error}</p>
      <Link to="/" className="btn-primary">← Retour à la liste</Link>
    </div>
  );

  const date = new Date(mission.date_utc).toLocaleDateString('fr-FR', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  });

  const statusInfo = mission.success === true
    ? { icon: '✅', label: 'Succès', cls: 'badge-success' }
    : mission.success === false
      ? { icon: '❌', label: 'Échec', cls: 'badge-failure' }
      : { icon: '⏳', label: 'Résultat inconnu', cls: 'badge-unknown' };

  return (
    <div className="detail-container">

      {/* Bouton retour */}
      <Link to="/" className="back-link">← Retour aux lancements</Link>

      {/* Carte principale */}
      <div className="detail-card">

        {/* En-tête avec patch */}
        <div className="detail-header">
          <div className="detail-patch">
            {mission.links?.patch?.large ? (
              <img
                src={mission.links.patch.large}
                alt={`Patch mission ${mission.name}`}
              />
            ) : (
              <div className="patch-placeholder-lg">🚀</div>
            )}
          </div>

          <div className="detail-title-block">
            <h1 className="detail-title">{mission.name}</h1>
            <div className="detail-meta">
              <span className={`badge ${statusInfo.cls}`}>
                {statusInfo.icon} {statusInfo.label}
              </span>
              <span className="badge badge-flight">
                🔢 Vol n° {mission.flight_number}
              </span>
            </div>
            <p className="detail-date">📅 {date}</p>

            {/* Bouton Favoris (défi bonus) */}
            <FavoriteButton missionId={id} missionName={mission.name} />
          </div>
        </div>

        {/* Description */}
        {mission.details && (
          <section className="detail-section">
            <h2 className="section-title">📋 Description</h2>
            <p className="detail-description">{mission.details}</p>
          </section>
        )}

        {/* Informations techniques */}
        <section className="detail-section">
          <h2 className="section-title">🛠️ Données Techniques</h2>
          <div className="info-grid">
            <InfoItem label="Numéro de vol" value={mission.flight_number} />
            <InfoItem
              label="Date (UTC)"
              value={new Date(mission.date_utc).toUTCString()}
            />
            <InfoItem
              label="Succès"
              value={mission.success === true ? 'Oui' : mission.success === false ? 'Non' : 'N/A'}
            />
            <InfoItem
              label="Précision de la date"
              value={mission.date_precision || 'N/A'}
            />
            <InfoItem
              label="À venir"
              value={mission.upcoming ? 'Oui' : 'Non'}
            />
          </div>
        </section>

        {/* Liens externes */}
        <section className="detail-section">
          <h2 className="section-title">🔗 Liens</h2>
          <div className="links-row">
            {mission.links?.article && (
              <a
                href={mission.links.article}
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
              >
                📰 Lire l'article
              </a>
            )}
            {mission.links?.wikipedia && (
              <a
                href={mission.links.wikipedia}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary"
              >
                📖 Wikipedia
              </a>
            )}
            {mission.links?.webcast && (
              <a
                href={mission.links.webcast}
                target="_blank"
                rel="noreferrer"
                className="btn-accent"
              >
                🎬 Voir la vidéo
              </a>
            )}
            {!mission.links?.article && !mission.links?.wikipedia && !mission.links?.webcast && (
              <p className="no-links">Aucun lien externe disponible pour cette mission.</p>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};

// ── Petit sous-composant pour les infos ──
const InfoItem = ({ label, value }) => (
  <div className="info-item">
    <span className="info-label">{label}</span>
    <span className="info-value">{value}</span>
  </div>
);

export default MissionDetail;
