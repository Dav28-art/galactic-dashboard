import React, { useState, useEffect } from 'react';
import '../styles/FavoriteButton.css';

/**
 * Défi Bonus : Bouton Favoris
 * - Change de couleur au clic (état local React)
 * - Persiste dans le sessionStorage (simulation sans back-end)
 * - Affiche un petit feedback animé
 */
const FavoriteButton = ({ missionId, missionName }) => {
  const [isFavorite, setIsFavorite] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);

  // Lecture de l'état depuis sessionStorage au montage
  useEffect(() => {
    const saved = sessionStorage.getItem(`fav_${missionId}`);
    if (saved === 'true') setIsFavorite(true);
  }, [missionId]);

  const handleToggle = () => {
    const newState = !isFavorite;
    setIsFavorite(newState);
    sessionStorage.setItem(`fav_${missionId}`, String(newState));

    // Feedback visuel temporaire
    setShowFeedback(true);
    setTimeout(() => setShowFeedback(false), 1800);
  };

  return (
    <div className="fav-wrapper">
      <button
        className={`fav-btn ${isFavorite ? 'fav-active' : 'fav-inactive'}`}
        onClick={handleToggle}
        title={isFavorite ? 'Retirer des favoris' : 'Ajouter aux favoris'}
        aria-pressed={isFavorite}
      >
        <span className="fav-star">{isFavorite ? '⭐' : '☆'}</span>
        <span className="fav-label">
          {isFavorite ? 'Dans vos favoris' : 'Ajouter aux favoris'}
        </span>
      </button>

      {showFeedback && (
        <span className="fav-feedback">
          {isFavorite ? '✅ Ajouté !' : '🗑️ Retiré'}
        </span>
      )}
    </div>
  );
};

export default FavoriteButton;
