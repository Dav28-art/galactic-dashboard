import React, { useState, useEffect, useRef } from 'react';
import '../styles/AlertSystem.css';

// ── Liste de faux événements "temps réel" pour la simulation ──
const FAKE_EVENTS = [
  { type: 'launch',   msg: '🚀 Nouveau lancement détecté : Starlink Group 6-52' },
  { type: 'launch',   msg: '🚀 Lancement confirmé : Dragon CRS-30 en orbite !' },
  { type: 'alert',    msg: '⚡ Alerte météo : Fenêtre de lancement reportée de 48h' },
  { type: 'success',  msg: '✅ Atterrissage réussi du booster B1076 sur ASOG' },
  { type: 'launch',   msg: '🚀 T-10 minutes : Lancement Falcon 9 depuis LC-39A' },
  { type: 'alert',    msg: '📡 Signal reçu : Telemetrie nominale pour Falcon Heavy' },
  { type: 'success',  msg: '✅ Déploiement des satellites Starlink confirmé' },
];

const AlertSystem = () => {
  const [notifications, setNotifications] = useState([]);
  const intervalRef = useRef(null);
  const idRef = useRef(0);

  // ── Simulation WebSocket avec setInterval ──
  // En production réelle, on utiliserait :
  //   const socket = io("https://votre-serveur.com");
  //   socket.on("new_launch", (data) => addNotification(data));
  useEffect(() => {
    const addNotification = () => {
      // Événement aléatoire parmi la liste
      const event = FAKE_EVENTS[Math.floor(Math.random() * FAKE_EVENTS.length)];
      const newNotif = {
        id: ++idRef.current,
        ...event,
        timestamp: new Date().toLocaleTimeString('fr-FR'),
      };

      setNotifications(prev => [newNotif, ...prev].slice(0, 3)); // Max 3 notifs visibles

      // Auto-suppression après 6 secondes
      setTimeout(() => {
        setNotifications(prev => prev.filter(n => n.id !== newNotif.id));
      }, 6000);
    };

    // Simule un serveur WebSocket qui "pousse" un événement toutes les 30s
    // (première notification après 8 secondes pour ne pas surprendre au chargement)
    const firstTimeout = setTimeout(() => {
      addNotification();
      intervalRef.current = setInterval(addNotification, 30000);
    }, 8000);

    // Nettoyage (équivalent de socket.off() en WebSocket réel)
    return () => {
      clearTimeout(firstTimeout);
      clearInterval(intervalRef.current);
    };
  }, []);

  const dismiss = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  if (notifications.length === 0) return null;

  return (
    <div className="alert-stack" role="alert" aria-live="polite">
      {notifications.map(notif => (
        <div key={notif.id} className={`toast toast-${notif.type}`}>
          <div className="toast-body">
            <span className="toast-dot" />
            <span className="toast-msg">{notif.msg}</span>
            <span className="toast-time">{notif.timestamp}</span>
          </div>
          <button
            className="toast-close"
            onClick={() => dismiss(notif.id)}
            aria-label="Fermer"
          >
            ✕
          </button>
        </div>
      ))}
    </div>
  );
};

export default AlertSystem;
