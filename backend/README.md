# Backend Medusa.js v2

Projet e-commerce headless basé sur Medusa.js v2 avec PostgreSQL.

## Prérequis

- Node.js >= 18.x
- Docker et Docker Compose
- npm ou yarn

## Installation

1. Cloner le repository et naviguer dans le dossier backend :
   ```bash
   cd backend
   ```

2. Installer les dépendances :
   ```bash
   npm install
   ```

## Configuration

Les variables d'environnement sont définies dans le fichier `.env`. Voici les paramètres principaux :

- `DATABASE_URL` : URL de connexion PostgreSQL
- `REDIS_URL` : URL de connexion Redis
- `JWT_SECRET` : Clé secrète pour les tokens JWT
- `COOKIE_SECRET` : Clé secrète pour les cookies
- `PORT` : Port du serveur (défaut: 9000)
- `STORE_CORS` : Origines CORS pour le storefront
- `ADMIN_CORS` : Origines CORS pour le panel admin

## Démarrage avec Docker Compose

### 1. Lancer PostgreSQL et Redis

```bash
docker-compose up -d
```

Cette commande démarre :
- PostgreSQL sur le port 5432
- Redis sur le port 6379

Pour vérifier que les services sont en cours d'exécution :
```bash
docker-compose ps
```

Pour arrêter les services :
```bash
docker-compose down
```

Pour arrêter les services et supprimer les volumes (données) :
```bash
docker-compose down -v
```

### 2. Initialiser la base de données

```bash
npm run build
```

### 3. Peupler la base de données avec des données de test

```bash
npm run seed
```

Ce script va créer 3 produits d'exemple :
- Premium Wireless Headphones (149.99 EUR)
- Ergonomic Office Chair (299.99 EUR)
- Smart Watch Pro (399.99 EUR)

### 4. Démarrer le serveur Medusa

Mode développement (avec rechargement automatique) :
```bash
npm run dev
```

Mode production :
```bash
npm run build
npm run start
```

Le serveur sera accessible sur `http://localhost:9000`.

## Accès aux interfaces

- **API Store** : `http://localhost:9000/store`
- **API Admin** : `http://localhost:9000/app`
- **Documentation API** : `http://localhost:9000/docs`

## Structure du projet

```
backend/
├── src/
│   └── scripts/
│       └── seed.ts          # Script de seed de test
├── .env                      # Variables d'environnement
├── docker-compose.yml        # Configuration Docker
├── package.json
├── tsconfig.json
└── README.md
```

## Commandes disponibles

- `npm run dev` : Démarrer le serveur en mode développement
- `npm run build` : Construire le projet
- `npm run start` : Démarrer le serveur en mode production
- `npm run seed` : Exécuter le script de seed

## Notes importantes

- Changez les valeurs de `JWT_SECRET` et `COOKIE_SECRET` en production
- Les identifiants PostgreSQL par défaut sont `postgres` / `postgres`
- La base de données est stockée dans un volume Docker nommé `postgres-data`
- Redis est utilisé pour le cache et les événements

## Dépannage

### Erreur de connexion à PostgreSQL

Vérifiez que le service PostgreSQL est bien démarré :
```bash
docker-compose ps
```

Si nécessaire, redémarrez les services :
```bash
docker-compose restart postgres
```

### Erreur de migration

Supprimez la base de données et recréez-la :
```bash
docker-compose down -v
docker-compose up -d
npm run build
```

## Ressources

- [Documentation Medusa.js v2](https://docs.medusajs.com/)
- [GitHub Medusa](https://github.com/medusajs/medusa)