# UniGestion — Projet de gestion universitaire

Projet composé d'une API Node.js/Express/Sequelize et d'un frontend Vue 3.

## 1. Démarrer le backend

1. Installer Node.js 20+ et MySQL.
2. Créer une base MySQL (nom suggéré : `universite_db`).
3. Dans le dossier racine, copier `.env.example` vers `.env` et adapter `DB_HOST`, `DB_NAME`, `DB_USER`, `DB_PASSWORD` et `JWT_SECRET`.
4. Installer les dépendances et initialiser les données :

```bash
npm install
npm run db:sync
npm run db:seed
npm run dev
```

L'API est disponible sur `http://localhost:3000/api`.

## 2. Démarrer le frontend

Dans un deuxième terminal :

```bash
cd frontend-app
npm install
npm run dev
```

Ouvrir `http://localhost:5173`.

## 3. Frontend livré

- Vue 3 Composition API
- Vue Router et routes protégées
- Pinia pour l'état d'authentification
- Axios et ajout automatique du JWT
- Tableau de bord avec compteurs chargés depuis l'API
- CRUD générique pour étudiants, professeurs, départements, cours, inscriptions, notes et utilisateurs
- Recherche, pagination API, formulaires et validation HTML
- Inscription étudiante et connexion
- Interface responsive

## 4. Notes importantes

- L'API autorise les opérations de création, modification et suppression uniquement au rôle `Administrateur`. Un compte étudiant créé par inscription publique ne peut donc pas administrer les données.
- Pour utiliser le tableau d'administration, se connecter avec un compte ayant le rôle Administrateur déjà présent dans la base.
- Les champs de relation affichés comme « ID étudiant », « ID cours », etc. doivent contenir un identifiant existant.
- L'API attend le port 3000 par défaut. Le frontend peut être configuré avec `VITE_API_URL` dans `frontend-app/.env`.
- Ne jamais publier le fichier `.env` ou une clé JWT réelle sur GitHub.
