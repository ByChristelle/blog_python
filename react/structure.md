Architecture et Standards Frontend (React + Vite)
Pour le projet Mini-Blog FastAPI
1. Principes Fondamentaux à respecter
Règle d'or : 80 lignes maximum par fichier. Si un fichier dépasse, c'est qu'il fait trop de choses. Il faut le diviser (créer un sous-composant ou un hook).
Une seule responsabilité : Un composant = une seule tâche.
Séparation stricte : Ne jamais mélanger la logique métier (appels API, calculs) avec l'affichage (HTML/CSS).
Zéro appel API direct : Les requêtes HTTP ne doivent jamais être écrites directement dans un composant .jsx. Elles passent par le dossier api/.
Réutilisabilité maximale : Les boutons, inputs, et modales doivent être génériques et centralisés.
Lisibilité avant tout : Les noms de variables, fichiers et fonctions doivent être explicites. Un bon code se lit comme de l'anglais.
2. L'Architecture de notre projet
mini_blog_projects/
└── frontend/
    ├── .env                 # Variables d'environnement (ex: VITE_API_URL)
    ├── package.json         # Dépendances (React, React Router, Axios...)
    ├── vite.config.js       # Configuration du bundler Vite
    │
    └── src/
        ├── App.jsx          # Composant racine, configure le Routeur
        ├── main.jsx         # Point de montage de React
        ├── index.css        # Styles CSS globaux
        │
        ├── api/             # Centralisation des appels FastAPI
        │   ├── axios.js     # Configuration globale (BaseURL, intercepteurs)
        │   ├── auth.api.js  # login(), register()
        │   └── posts.api.js # getPosts(), createPost()...
        │
        ├── components/      # Les blocs d'interface utilisateur (sans appels API)
        │   ├── ui/          # Blocs génériques (réutilisables sur n'importe quel site)
        │   │   ├── BaseButton.jsx
        │   │   ├── BaseModal.jsx
        │   │   └── BaseInput.jsx
        │   │
        │   └── blog/        # Blocs spécifiques à notre blog
        │       ├── PostCard.jsx
        │       └── CategoryTag.jsx
        │
        ├── context/         # Gestion de l'état global
        │   └── AuthContext.jsx # Stocke l'utilisateur connecté pour toute l'appli
        │
        ├── hooks/           # Fonctions réutilisables contenant de la logique React
        │   └── useAuth.js   # Permet d'accéder rapidement au AuthContext
        │
        ├── pages/           # Vues complètes (écrans de l'application)
        │   ├── Home.jsx     # Liste des articles
        │   ├── Login.jsx    # Formulaire de connexion
        │   └── PostDetail.jsx # Lecture d'un article
        │
        ├── routes/          # Gestion de la navigation
        │   ├── PrivateRoute.jsx # Bloque l'accès si non connecté
        │   └── PublicRoute.jsx
        │
        ├── services/        # Services Javascript purs (indépendants de React)
        │   └── token.service.js # setToken(), getToken() dans le LocalStorage
        │
        └── utils/           # Fonctions utilitaires diverses
            └── formatDate.js # ex: transforme "2023-10-12" en "12 Oct 2023"
3. Le flux de responsabilité (La Règle d'or en action)
1. La Page (Home.jsx) 
   ↳ Appelle le Hook personnalisé
      2. Le Hook (ex: useFetchPosts)
         ↳ Gère le "loading", les "erreurs", et appelle l'API
         3. Le fichier API (posts.api.js)
            ↳ Appelle la fonction Axios
            4. Axios (axios.js)
               ↳ Formate la requête et l'envoie à FastAPI
Le composant Home.jsx ne fait qu'une chose : prendre les données que lui donne le Hook et les donner aux composants d'affichage (PostCard.jsx).

4. Gestion de la sécurité et des Tokens
Jamais de confiance aveugle : Le frontend ne fait jamais confiance aux données. Toute validation cruciale se fait aussi côté backend (FastAPI).
Isolation du Token : Les composants React ne touchent jamais au LocalStorage. Ils demandent le token au token.service.js ou au AuthContext.
Axios automatique : Le fichier api/axios.js s'occupera d'ajouter automatiquement le Token de sécurité à chaque requête sortante, pour ne pas avoir à l'écrire à chaque fois.
5. Style de code Javascript/React
Utiliser const par défaut, let uniquement en cas de réassignation.
Privilégier les fonctions fléchées : const MyComponent = () => { ... }
Utiliser le Lazy Loading (chargement différé) pour les routes afin que le site se charge instantanément.
Supprimer impitoyablement le code mort (commenté ou non utilisé).
Ne commenter que la logique complexe (le "Pourquoi"). Le code doit expliquer le "Comment".

 
 