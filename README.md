# Portfolio — Badiane Moustapha

Portfolio de **Badiane Moustapha**, étudiant en **Master 2 Smart & Green Building (SGB)**.

## Architecture

- `frontend/` : application React 19 + Vite + React Router.
- `backend/` : API Node.js 22 + Express 5.
- `backend/data/*.json` : contenu du portfolio, sans base de données.
- `docs/PROMPTS.md` : prompts et consignes de réalisation.

## Lancer en local

Terminal 1 — API :
```bash
cd backend
npm install
npm run dev
``

Terminal 2 — site :
```bash
cd frontend
npm install
npm run dev
``

L'API répond sur `http://localhost:3000/api/sante` et Vite sur `http://localhost:5173`.

## Routes API

- `GET /api/profil`
- `GET /api/projets`
- `GET /api/projets/:slug`
- `GET /api/competences`
- `GET /api/parcours`

## Déploiement Vercel

Créer deux projets Vercel depuis ce dépôt :
1. Backend : Root Directory = `backend`, variable `FRONTEND_URL` = URL publique du frontend.
2. Frontend : Root Directory = `frontend`, variable `VITE_API_URL` = URL publique du backend suivie de `/api`.

Le fichier `frontend/vercel.json` assure le routage des URL React côté client. Le site n'est pas encore publié.

## Contenu à compléter

Les projets, compétences détaillées, coordonnées publiques et CV doivent être renseignés à partir des informations réelles de l'étudiant. Aucun projet ou résultat n'est inventé.
