# Portfolio — Badiane Moustapha

Portfolio personnel réalisé dans le cadre du Master 2 Smart & Green Building.

## Architecture

- `frontend/` : application React 19, Vite et React Router.
- `backend/` : API Node.js 22 et Express 5.
- `backend/data/*.json` : données du profil, du parcours, des compétences et des projets.
- `docs/PROMPTS.md` : contexte et règles de réalisation.

## Lancer le projet en local

Prérequis : Node.js 22 ou version compatible.

Terminal 1 — API :
```bash
cd backend
npm install
npm run dev
```

Terminal 2 — application :
```bash
cd frontend
npm install
npm run dev
```

L'API est disponible sur `http://localhost:3000` et le site sur `http://localhost:5173`. En développement, Vite transmet les appels `/api` au backend.

## Routes de l'API

| Méthode | Route | Description |
|---|---|---|
| GET | `/api/sante` | Vérifier que l'API répond |
| GET | `/api/profil` | Lire le profil |
| GET | `/api/projets` | Lister les projets |
| GET | `/api/projets/:slug` | Lire un projet |
| GET | `/api/competences` | Lire les compétences |
| GET | `/api/parcours` | Lire le parcours |

## Déploiement sur Vercel

Le dépôt est prévu pour deux projets Vercel :

1. **API** : dossier racine `backend`. Définir `FRONTEND_URL` avec le domaine du site.
2. **Frontend** : dossier racine `frontend`. Définir `VITE_API_URL` avec l'URL de l'API suivie de `/api`.

Le routage SPA est configuré dans `frontend/vercel.json`. Le déploiement doit encore être réalisé et testé sur les comptes Vercel.

## Vérifications avant la remise finale

- Vérifier les dates, intitulés et établissements du parcours.
- Ajouter les visuels des projets (images optimisées, moins de 200 Ko chacune).
- Ajouter le CV PDF final dans `frontend/public/` et renseigner son chemin dans `backend/data/profil.json`.
- Ajouter et vérifier les coordonnées publiques souhaitées dans `backend/data/profil.json`.
- Vérifier le site sur mobile et tester les liens, la recherche, les filtres et le thème clair/sombre.
- Déployer les deux projets Vercel et tester les URL publiques.

Les données de contact ne sont pas publiées par défaut. Les informations factuelles du profil et du parcours doivent être relues et validées avant diffusion.
