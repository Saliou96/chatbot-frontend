# 🤖 Chatbot Frontend

Interface moderne de chat avec IA, inspirée de WhatsApp, développée avec React, TypeScript et Vite.

## ✨ Fonctionnalités

### 🎨 Interface utilisateur
- **Design moderne** inspiré de WhatsApp avec bulles de messages
- **Interface responsive** qui s'adapte aux mobiles et desktop
- **Animations fluides** pour l'apparition des messages
- **Indicateur de frappe** animé pendant les réponses du bot
- **Scroll automatique** vers les nouveaux messages

### 💬 Fonctionnalités de chat
- **Historique des conversations** chargé automatiquement
- **Messages en temps réel** avec horodatage
- **Gestion des erreurs** avec messages d'erreur conviviaux
- **Envoi avec Entrée** (Shift+Entrée pour nouvelle ligne)
- **États de chargement** pendant l'envoi des messages

### 🔧 Configuration technique
- **Proxy de développement** pour éviter les problèmes CORS
- **TypeScript** pour un code robuste et maintenable
- **Axios** pour les requêtes HTTP
- **CSS moderne** avec animations et transitions

## 🚀 Installation et démarrage

### Prérequis
- Node.js (version 16 ou supérieure)
- npm ou yarn
- Backend du chatbot en cours d'exécution sur `http://localhost:3000`

### Installation des dépendances
```bash
npm install
```

### Démarrage en mode développement
```bash
npm run dev
```

L'application sera accessible sur `http://localhost:5173`

### Build de production
```bash
npm run build
```

### Prévisualisation du build
```bash
npm run preview
```

## 📁 Structure du projet

```
frontend/
├── src/
│   ├── App.tsx          # Composant principal de l'application
│   ├── App.css          # Styles de l'interface de chat
│   ├── main.tsx         # Point d'entrée de l'application
│   └── index.css        # Styles globaux
├── public/              # Assets statiques
├── vite.config.ts       # Configuration Vite avec proxy
├── package.json         # Dépendances et scripts
└── README.md           # Documentation
```

## 🔌 Configuration du backend

### Endpoints requis
Le frontend s'attend à ce que votre backend expose les endpoints suivants :

- `GET /chat/history` - Récupération de l'historique des conversations
- `POST /chat/ask` - Envoi d'un message et réception de la réponse

### Format des données

#### Historique des messages
```json
[
  {
    "id": "unique_id",
    "prompt": "Message de l'utilisateur",
    "answer": "Réponse du bot",
    "createdAt": "2024-01-01T12:00:00.000Z"
  }
]
```

#### Envoi de message
```json
{
  "prompt": "Message à envoyer"
}
```

#### Réponse du bot
```json
{
  "answer": "Réponse du bot"
}
```

## 🎨 Personnalisation

### Couleurs
Les couleurs principales peuvent être modifiées dans `src/App.css` :

```css
/* Couleur principale WhatsApp */
--primary-color: #25d366;
--primary-dark: #128c7e;

/* Couleurs des bulles de messages */
--user-bubble: linear-gradient(135deg, #dcf8c6 0%, #c8e6c9 100%);
--bot-bubble: white;
```

### Styles
- **Header** : Modifiez `.chat-header` pour changer l'apparence de l'en-tête
- **Messages** : Ajustez `.message-bubble` pour les bulles de messages
- **Zone de saisie** : Personnalisez `.chat-input-wrapper` pour l'input

## 🔧 Configuration avancée

### Proxy de développement
Le proxy est configuré dans `vite.config.ts` pour rediriger les requêtes `/api/*` vers `http://localhost:3000/*` :

```typescript
server: {
  proxy: {
    '/api': {
      target: 'http://localhost:3000',
      changeOrigin: true,
      rewrite: (path) => path.replace(/^\/api/, '')
    }
  }
}
```

### Variables d'environnement
Créez un fichier `.env` pour configurer l'URL du backend :

```env
VITE_API_URL=http://localhost:3000
```

## 🐛 Dépannage

### Erreurs CORS
Si vous rencontrez des erreurs CORS :
1. Vérifiez que le backend est en cours d'exécution sur `http://localhost:3000`
2. Assurez-vous que le proxy Vite est correctement configuré
3. Redémarrez le serveur de développement avec `npm run dev`

### Messages qui ne s'affichent pas
1. Vérifiez la console du navigateur pour les erreurs
2. Assurez-vous que le format des données du backend correspond à celui attendu
3. Vérifiez que les endpoints `/chat/history` et `/chat/ask` fonctionnent

### Problèmes de style
1. Videz le cache du navigateur
2. Redémarrez le serveur de développement
3. Vérifiez que tous les fichiers CSS sont bien chargés

## 📱 Responsive Design

L'interface s'adapte automatiquement aux différentes tailles d'écran :

- **Desktop** : Interface centrée avec largeur maximale
- **Tablet** : Adaptation automatique de la largeur
- **Mobile** : Interface plein écran sans bordures arrondies

## 🤝 Contribution

1. Fork le projet
2. Créez une branche pour votre fonctionnalité (`git checkout -b feature/AmazingFeature`)
3. Committez vos changements (`git commit -m 'Add some AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrez une Pull Request

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 🆘 Support

Pour toute question ou problème :
1. Consultez la section [Dépannage](#-dépannage)
2. Vérifiez les issues existantes
3. Créez une nouvelle issue avec une description détaillée du problème

---

**Développé avec ❤️ en React + TypeScript**
