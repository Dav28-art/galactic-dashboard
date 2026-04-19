import React from 'react';
import '../styles/Loader.css';

/**
 * Composant Loader réutilisable
 * Gère l'état "isLoading" du cycle de vie d'une requête API
 */
const Loader = ({ message = 'Chargement...' }) => (
  <div className="loader-container">
    <div className="loader-rocket">
      <span className="rocket-emoji">🚀</span>
      <div className="rocket-trail">
        <span></span><span></span><span></span>
      </div>
    </div>
    <p className="loader-message">{message}</p>
  </div>
);

export default Loader;
