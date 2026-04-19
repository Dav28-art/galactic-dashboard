# 🚀 Galactic Dashboard — Projet Module 4

> Tableau de bord des missions spatiales SpaceX  
> **Module 4 : Routage Client · API REST · WebSockets**

---

## 📋 Présentation

Ce projet met en pratique les trois piliers du Module 4 :

| Concept | Outil | Fichier principal |
|---|---|---|
| Routage client | React Router v6 | `App.js`, `pages/` |
| Consommation API REST | Axios + JSONPlaceholder SpaceX | `Home.js`, `MissionDetail.js` |
| Temps réel (WebSockets) | Simulation `setInterval` / prêt pour Socket.io | `AlertSystem.js` |

---

## 🗂️ Structure du projet

```
galactic-dashboard/
├── public/
│   └── index.html
├── src/
│   ├── App.js                  ← Routeur principal + Layout
│   ├── index.js                ← Point d'entrée React
│   ├── pages/
│   │   ├── Home.js             ← Liste des 20 derniers lancements
│   │   └── MissionDetail.js    ← Détail d'une mission (useParams)
│   ├── components/
│   │   ├── AlertSystem.js      ← Notifications temps réel simulées
│   │   ├── FavoriteButton.js   ← Défi bonus : bouton favoris
│   │   └── Loader.js           ← Spinner de chargement réutilisable
│   └── styles/
│       ├── index.css           ← Variables CSS + Reset global
│       ├── App.css             ← Navbar + Layout
│       ├── Home.css            ← Grille de cartes
│       ├── MissionDetail.css   ← Page détail
│       ├── AlertSystem.css     ← Toasts de notification
│       ├── FavoriteButton.css  ← Bouton favoris animé
│       └── Loader.css          ← Animation de chargement
└── package.json
```

---

## 🚀 Installation et démarrage

```bash
# 1. Installer les dépendances
npm install

# 2. Lancer en développement
npm start

# 3. Build pour la production
npm run build
```

**Dépendances clés :**
- `react-router-dom` v6 — Routage côté client
- `axios` — Requêtes HTTP avec gestion d'erreurs

---

## 📚 Concepts illustrés

### 1. Routage avec React Router v6

```jsx
// App.js — Configuration des routes
<Routes>
  <Route path="/"            element={<Home />} />
  <Route path="/mission/:id" element={<MissionDetail />} />
  <Route path="*"            element={<NotFound />} />
</Routes>
```

```jsx
// MissionDetail.js — Lecture du paramètre dynamique :id
const { id } = useParams();
// Si l'URL est /mission/abc123, alors id = "abc123"
```

**Pourquoi `<Link>` et pas `<a>` ?**  
`<a href="...">` recharge toute la page (perte du state React).  
`<Link to="...">` change uniquement le composant affiché → navigation "In-App".

---

### 2. Consommation d'API REST (Axios)

```jsx
// Home.js — Cycle de vie d'une requête
const [data, setData]       = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError]     = useState(null);

useEffect(() => {
  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await axios.get('https://api.spacexdata.com/v4/launches');
      setData(res.data.slice(-20).reverse());
    } catch (err) {
      setError('Erreur réseau');
    } finally {
      setLoading(false);
    }
  };
  fetchData();
}, []); // [] = s'exécute une seule fois au montage
```

**Les 3 états obligatoires :**
- `isLoading` → affiche le spinner
- `data` → affiche les cartes
- `error` → affiche le message d'erreur

---

### 3. WebSockets (simulation + structure prête)

```jsx
// AlertSystem.js — Version simulée (setInterval)
useEffect(() => {
  const timer = setInterval(() => {
    // Simule un événement "poussé" par le serveur
    addNotification(FAKE_EVENTS[Math.random() * ...]);
  }, 30000);

  return () => clearInterval(timer); // Nettoyage !
}, []);

// ── Pour passer en WebSocket réel, remplacer par : ──
// const socket = io("https://votre-serveur.com");
// socket.on("new_launch", (data) => addNotification(data));
// return () => socket.off("new_launch"); // Nettoyage
```

---

### 4. Défi Bonus — Bouton Favoris

`FavoriteButton.js` :
- ☆ État inactif → fond transparent
- ⭐ État actif → fond jaune animé
- Persistance via `sessionStorage` (sans back-end)
- Feedback visuel à chaque clic

---

## 🌐 API utilisée

**SpaceX API v4** (open source, sans clé API)
- Liste : `GET https://api.spacexdata.com/v4/launches`
- Détail : `GET https://api.spacexdata.com/v4/launches/{id}`

Documentation : [github.com/r-spacex/SpaceX-API](https://github.com/r-spacex/SpaceX-API)

---

## ✅ Checklist du TP

- [x] Installer `react-router-dom`
- [x] Créer `Home.js` (liste) et `MissionDetail.js` (détail)
- [x] Configurer route dynamique `/mission/:id`
- [x] Barre de navigation avec `NavLink`
- [x] Récupérer 20 derniers lancements via Axios
- [x] Gérer état Loading, Error, Success
- [x] Créer `<Link>` sur chaque carte vers l'ID
- [x] Extraire l'ID avec `useParams()` dans MissionDetail
- [x] Appel API ciblé `launches/{id}`
- [x] Afficher patch, nom, date, détails, liens
- [x] Composant `AlertSystem` avec simulation temps réel
- [x] Route 404 personnalisée
- [x] **Défi bonus** : Bouton Favoris avec changement de couleur
