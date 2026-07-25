# e-commerce-custom-open-source

Projet e-commerce headless open-source avec backend Medusa.js v2.

## Structure du projet

```
e-commerce-custom-open-source/
├── backend/                    # API Medusa.js v2
│   ├── src/
│   │   └── scripts/
│   │       └── seed.ts        # Script de seed avec 3 produits
│   ├── .env                   # Variables d'environnement
│   ├── docker-compose.yml     # PostgreSQL + Redis
│   ├── package.json
│   ├── tsconfig.json
│   └── README.md
└── README.md                  # Ce fichier
```

## Backend

Voir [backend/README.md](backend/README.md) pour les instructions détaillées.

### Démarrage rapide

```bash
cd backend
docker-compose up -d
npm install
npm run build
npm run seed
npm run dev
```

## Stack technique

- **Backend** : Medusa.js v2 (Node.js/TypeScript)
- **Base de données** : PostgreSQL 15
- **Cache** : Redis 7
- **Conteneurisation** : Docker Compose

## License

MIT