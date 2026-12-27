# MedRDV

**Gestion des rendez-vous médicaux et prévention des absences**

Projet fil rouge de Tariq Bahaz · Formation Intelligence Artificielle · YouCode

Lorsqu’un patient manque un rendez-vous sans prévenir, le cabinet perd un créneau qu’un autre patient aurait pu utiliser. MedRDV vise à repérer les rendez-vous qui nécessitent une confirmation et à faciliter leur reprogrammation.

À terme, le personnel pourra consulter le risque d’absence et les principaux facteurs qui expliquent le score. Le patient pourra confirmer, déplacer ou annuler son rendez-vous. Si un créneau se libère, le secrétariat pourra le proposer à une personne sur liste d’attente. Toute décision de surréservation restera soumise à la validation du personnel.

## État du projet

Le socle technique fonctionne. La page React interroge FastAPI toutes les dix secondes et affiche l’état de la connexion. Un premier notebook permet d’examiner les données de rendez-vous. Les modules métier sont en place, mais leurs routes restent à développer.

| Composant | Disponible aujourd’hui | Prochaines étapes |
| --- | --- | --- |
| [Interface](frontend/src/App.tsx) | React, TypeScript, Tailwind CSS et suivi de la connexion avec TanStack Query | Planning, espace patient et tableaux de bord |
| [API](backend/app/main.py) | FastAPI, route de santé et documentation Swagger | Authentification, gestion des créneaux et persistance PostgreSQL |
| [Machine learning](ML/notebooks/01_exploration.ipynb) | Chargement du CSV avec pandas et aperçu des cinq premières lignes | Préparation des données, entraînement, évaluation et explication des prédictions avec SHAP |

## Démarrage local

Prérequis : **uv**, **Python 3.12** et **Node.js avec npm**. Exécuter les commandes depuis la racine du dépôt. L’interface de suivi de la connexion fonctionne sans base de données, jeu de données ni clé d’API.

### 1. Installer les dépendances

```bash
uv sync --locked
npm ci --prefix frontend
```

Le backend et les notebooks partagent l’environnement Python `.venv`. Les groupes optionnels `etl` et `evaluation` s’installent avec `uv sync --locked --group etl --group evaluation`.

### 2. Lancer FastAPI

```bash
uv run uvicorn backend.app.main:app --reload
```

Ouvrir [la route de santé](http://127.0.0.1:8000/v1/health) pour vérifier que l’API répond `{"status":"ok"}`. La [documentation interactive Swagger](http://127.0.0.1:8000/docs) permet également de tester la route.

### 3. Lancer React

Laisser FastAPI tourner et lancer Vite dans un deuxième terminal.

```bash
npm --prefix frontend run dev
```

Ouvrir [MedRDV](http://localhost:5173). Le message **API connectée** confirme que le navigateur atteint FastAPI via le proxy de Vite.

### 4. Explorer les données

Cette étape est indépendante de l’application web. Le CSV brut est exclu de Git. Créer le dossier suivant, puis y placer le fichier extrait de l’archive sous le nom exact `noshowappointements.csv`.

```bash
mkdir -p ML/data/raw
```

Une fois le fichier disponible dans `ML/data/raw/noshowappointements.csv`, ouvrir le notebook avec JupyterLab.

```bash
uv run jupyter lab ML/notebooks/01_exploration.ipynb
```

Exécuter les cellules dans l’ordre avec le noyau Python du projet. Le notebook cherche le CSV dans `../data/raw` depuis `ML/notebooks/`. Avant de partager un notebook, effacer les sorties qui contiennent des identifiants de patients.

## Architecture du backend

MedRDV utilise un **monolithe modulaire**. Une seule application FastAPI assemble six modules métier. Chaque module possède son routeur et expose une interface publique aux autres modules.

| Module | Responsabilité prévue |
| --- | --- |
| `identity` | Comptes, rôles et consentement |
| `appointments` | Rendez-vous, créneaux, liste d’attente et propositions de surréservation |
| `predictions` | Estimation du risque d’absence et explication du score |
| `reminders` | Rappels personnalisés par SMS et e-mail simulés |
| `assistant` | Réponses aux questions pratiques et reprogrammation avec confirmation du patient |
| `analytics` | Suivi des absences et des performances du modèle |

Les futures routes métier utiliseront le préfixe `/api/v1`. La route de santé reste accessible sur `/v1/health`. Le [guide du backend](backend/README.md) précise comment organiser les échanges entre modules.

## Vérifications

```bash
uv run ruff check backend
uv run pytest backend/tests
npm --prefix frontend run build
```

Ces commandes vérifient le code Python, testent la réponse de la route de santé et compilent l’interface après vérification des types TypeScript.
