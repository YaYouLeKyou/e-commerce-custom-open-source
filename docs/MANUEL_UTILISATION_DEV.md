# 📖 Manuel d'Utilisation — E-Commerce Open Source

> **Version du document :** 1.0  
> **Date :** 25 juillet 2026  
> **Projet :** e-commerce-custom-open-source  
> **Stack :** Next.js 16 (frontend) + Medusa.js v2 (backend) + Stripe (paiement)

---

## 📋 Table des Matières

1. [Vue d'ensemble du projet](#1-vue-densemble-du-projet)
2. [Architecture technique](#2-architecture-technique)
3. [Prérequis](#3-prérequis)
4. [Installation & configuration locale](#4-installation--configuration-locale)
5. [Démarrage des services](#5-démarrage-des-services)
6. [Structure du projet](#6-structure-du-projet)
7. [Configuration des variables d'environnement](#7-configuration-des-variables-denvironnement)
8. [Fonctionnalités & parcours utilisateur](#8-fonctionnalités--parcours-utilisateur)
9. [API & endpoints](#9-api--endpoints)
10. [Administration (Medusa Admin)](#10-administration-medusa-admin)
11. [Gestion des produits & du catalogue](#11-gestion-des-produits--du-catalogue)
12. [Paiement & commandes](#12-paiement--commandes)
13. [Déploiement](#13-déploiement)
14. [Sécurité](#14-sécurité)
15. [Dépannage & FAQ](#15-dépannage--faq)
16. [Ressources utiles](#16-ressources-utiles)

---

## 1. Vue d'ensemble du projet

Ce projet est une **plateforme e-commerce headless open-source** basée sur :

- **Frontend** : Next.js 16 (React 19) avec Tailwind CSS — une interface web moderne, responsive et performante
- **Backend** : Medusa.js v2 — une API REST complète pour la gestion des produits, du panier, des commandes et des paiements
- **Base de données** : PostgreSQL 15 (via Docker)
- **Cache** : Redis 7 (via Docker)
- **Paiement** : Stripe (clé publique côté frontend, clé secrète côté backend)

### Produits de démonstration (seed)

Le backend est livré avec un script de seed qui crée 3 produits d'exemple :

| Produit | Prix |
|---|---|
| Premium Wireless Headphones | 149,99 € |
| Ergonomic Office Chair | 299,99 € |
| Smart Watch Pro | 399,99 € |

---

## 2. Architecture technique

```
┌─────────────────────────────────────────────────────────┐
│                    Utilisateur (Browser)                 │
└──────────────────────┬──────────────────────────────────┘
                       │ HTTPS
┌──────────────────────▼──────────────────────────────────┐
│              Frontend — Next.js 16 (Vercel)             │
│  • Pages produit, panier, checkout                      │
│  • Appels API vers Medusa                               │
│  • Intégration Stripe (client-side)                     │
└──────────────────────┬──────────────────────────────────┘
                       │ HTTP (API REST)
┌──────────────────────▼──────────────────────────────────┐
│            Backend — Medusa.js v2 (Railway)             │
│  • Gestion produits, panier, commandes                  │
│  • Intégration Stripe (serveur)                         │
│  • Webhooks Stripe                                      │
└──────────────────────┬──────────────────────────────────┘
                       │
         ┌─────────────┼─────────────┐
         ▼             ▼             ▼
   PostgreSQL 15   Redis 7      Stripe API
   (Docker)       (Docker)     (cloud)
```

---

## 3. Prérequis

### Logiciels requis

| Outil | Version minimale |
|---|---|
| Node.js | 18.x |
| npm | 9.x |
| Docker & Docker Compose | 24.x |
| Git | 2.30+ |

### Comptes externes (à créer avant le lancement)

| Service | Utilité |
|---|---|
| [Stripe](https://stripe.com/fr) | Paiement par carte bancaire |
| [Vercel](https://vercel.com) | Hébergement du frontend |
| [Railway](https://railway.app) ou [Render](https://render.com) | Hébergement du backend |
| [Resend](https://resend.com) ou [SendGrid](https://sendgrid.com) | E-mails transactionnels |

> 📌 Voir le document [LAUNCH_ROADMAP.md](LAUNCH_ROADMAP.md) pour la procédure détaillée de création de ces comptes.

---

## 4. Installation & configuration locale

### 4.1 Cloner le repository

```bash
git clone https://github.com/YaYouLeKyou/e-commerce-custom-open-source.git
cd e-commerce-custom-open-source
```

### 4.2 Démarrer les services Docker (PostgreSQL + Redis)

```bash
cd backend
docker-compose up -d
```

Vérifier que les conteneurs sont en cours d'exécution :

```bash
docker-compose ps
```

### 4.3 Installer les dépendances du backend

```bash
cd backend
npm install
```

### 4.4 Initialiser la base de données

```bash
npm run build
npm run seed
```

> Le script `seed` crée 3 produits d'exemple dans la base de données.

### 4.5 Démarrer le backend Medusa

```bash
npm run dev
```

Le serveur Medusa sera accessible sur : **http://localhost:9000**

### 4.6 Installer les dépendances du frontend

```bash
cd ../frontend
npm install
```

### 4.7 Configurer les variables d'environnement du frontend

Copier le fichier modèle et le configurer :

```bash
cp .env.example .env.local
```

Éditer `.env.local` :

```env
# Backend Medusa
NEXT_PUBLIC_MEDUSA_BACKEND_URL=http://localhost:9000

# Stripe (clé publique uniquement)
NEXT_PUBLIC_STRIPE_KEY=pk_test_...
```

> ⚠️ **Jamais** mettre la clé secrète Stripe (`sk_...`) dans le frontend. Elle doit rester sur le backend uniquement.

### 4.8 Démarrer le frontend Next.js

```bash
npm run dev
```

L'application sera accessible sur : **http://localhost:3000**

---

## 5. Démarrage des services

### Résumé des commandes

```bash
# Terminal 1 — Backend (Docker)
cd backend
docker-compose up -d

# Terminal 2 — Backend (Medusa)
cd backend
npm run dev

# Terminal 3 — Frontend (Next.js)
cd frontend
npm run dev
```

### Accès aux interfaces

| Service | URL |
|---|---|
| Frontend (client) | http://localhost:3000 |
| API Medusa (store) | http://localhost:9000/store |
| API Medusa (admin) | http://localhost:9000/app |
| Documentation API | http://localhost:9000/docs |
| PostgreSQL | localhost:5432 (user: postgres, password: postgres) |
| Redis | localhost:6379 |

---

## 6. Structure du projet

```
e-commerce-custom-open-source/
├── backend/                          # API Medusa.js v2
│   ├── src/
│   │   └── scripts/
│   │       └── seed.ts              # Script de seed (3 produits)
│   ├── docker-compose.yml           # PostgreSQL + Redis
│   ├── .env                         # Variables d'environnement
│   ├── package.json
│   ├── tsconfig.json
│   └── README.md
│
├── frontend/                        # Application Next.js 16
│   ├── src/
│   │   ├── app/                     # Routes (Next.js App Router)
│   │   │   ├── page.tsx             # Page d'accueil
│   │   │   ├── products/
│   │   │   │   └── [handle]/
│   │   │   │       └── page.tsx     # Page produit dynamique
│   │   │   ├── checkout/
│   │   │   │   ├── page.tsx         # Page de checkout
│   │   │   │   ├── actions.ts       # Server actions (API Medusa)
│   │   │   │   └── success/
│   │   │   │       └── page.tsx     # Page de confirmation
│   │   │   └── api/
│   │   │       └── checkout/
│   │   │           ├── update-address/route.ts
│   │   │           ├── shipping-methods/route.ts
│   │   │           ├── set-shipping-method/route.ts
│   │   │           ├── initiate-payment/route.ts
│   │   │           └── complete-order/route.ts
│   │   ├── components/
│   │   │   ├── header.tsx
│   │   │   ├── footer.tsx
│   │   │   ├── product-card.tsx
│   │   │   ├── cart-sheet.tsx       # Panier latéral
│   │   │   └── checkout/
│   │   │       ├── checkout-form.tsx
│   │   │       └── payment-form.tsx
│   │   ├── context/
│   │   │   └── cart-context.tsx     # Gestion du panier (React Context)
│   │   └── lib/
│   │       ├── validation.ts        # Validation & sanitisation
│   │       └── medusa/
│   │           ├── client.ts        # Types & config
│   │           └── products.ts      # API produits
│   ├── .env.example                 # Modèle de variables d'environnement
│   ├── .env.local                   # Variables réelles (à créer)
│   ├── package.json
│   ├── next.config.ts
│   ├── tailwind.config.js
│   └── tsconfig.json
│
├── docs/
│   ├── LAUNCH_ROADMAP.md            # Feuille de route de lancement
│   └── MANUEL_UTILISATION_CLIENT.md # Ce document
│
├── .gitignore
└── README.md
```

---

## 7. Configuration des variables d'environnement

### Frontend (`frontend/.env.local`)

```env
# URL du backend Medusa
NEXT_PUBLIC_MEDUSA_BACKEND_URL=http://localhost:9000

# Clé publique Stripe (jamais la clé secrète !)
NEXT_PUBLIC_STRIPE_KEY=pk_test_...
```

### Backend (`backend/.env`)

```env
# Base de données
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/medusa-db

# Redis
REDIS_URL=redis://localhost:6379

# Sécurité (à changer en production !)
JWT_SECRET=supersecret
COOKIE_SECRET=supersecret

# Port
PORT=9000

# CORS
STORE_CORS=http://localhost:3000
ADMIN_CORS=http://localhost:3000

# Stripe (clé secrète — uniquement sur le backend)
STRIPE_API_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
```

> ⚠️ Le fichier `.env.local` est dans `.gitignore` et ne doit **jamais** être commité.

---

## 8. Fonctionnalités & parcours utilisateur

### 8.1 Parcours client type

```
1. Accueil (page.tsx)
   → Hero + produits vedettes

2. Parcourir les produits
   → /products (liste)
   → /products/[handle] (fiche produit)

3. Ajouter au panier
   → Bouton "Ajouter au panier" sur la fiche produit
   → Le panier est synchronisé avec Medusa (localStorage)

4. Consulter le panier
   → Cliquer sur l'icône du panier (header)
   → CartSheet latérale (modifier quantité, supprimer, vider)

5. Passer commande
   → /checkout
   → Étape 1 : Informations de livraison
   → Étape 2 : Choix du mode de livraison
   → Étape 3 : Paiement par carte bancaire (Stripe)

6. Confirmation
   → /checkout/success
   → Affichage du numéro de commande, récapitulif, adresse
   → E-mail de confirmation envoyé
```

### 8.2 Fonctionnalités détaillées

#### Page d'accueil (`/`)
- **Section Hero** : bannière principale avec appel à l'action
- **Produits Vedettes** : 8 premiers produits en grille responsive (1 à 4 colonnes)
- **Section Fonctionnalités** : Qualité garantie, Livraison 24/48h, Paiement sécurisé

#### Fiche produit (`/products/[handle]`)
- **Galerie d'images** : image principale + miniatures cliquables
- **Informations produit** : titre, prix, description
- **Sélection des variantes** : boutons radio pour choisir les options (taille, couleur, etc.)
- **Catégories** : tags affichés sous forme de badges
- **Avantages** : checkmarks pour qualité, livraison, paiement
- **Produits similaires** : section en bas de page

#### Panier (`CartSheet`)
- **Liste des articles** : image, titre, prix unitaire, quantité (±), sous-total
- **Modification** : bouton + pour augmenter, - pour diminuer, X pour supprimer
- **Totaux** : sous-total, frais de livraison (calculés à l'étape suivante), total
- **Actions** : "Procéder au paiement" (désactivé si panier vide), "Continuer mes achats"

#### Checkout (`/checkout`)
- **3 étapes** avec indicateur de progression visuel :
  1. **Livraison** (icône 👤) : prénom, nom, email, adresse, ville, code postal, pays
  2. **Mode de livraison** (icône 🚚) : sélection parmi les options disponibles (RadioGroup)
  3. **Paiement** (icône 💳) : formulaire Stripe Elements intégré
- **Récapitulatif de commande** : affiché en colonne latérale droit

#### Page de confirmation (`/checkout/success`)
- **Icône de succès** (✓ vert)
- **Numéro de commande** affiché
- **Récapitulatif** : articles, quantités, totaux
- **Adresse de livraison** affichée
- **Message d'envoi d'email** de confirmation
- **Boutons** : "Continuer mes achats" et "Retour à l'accueil"

---

## 9. API & endpoints

### 9.1 API Store (Medusa)

| Méthode | Endpoint | Description |
|---|---|---|
| GET | `/store/products` | Liste tous les produits |
| GET | `/store/products/{handle}` | Détails d'un produit par handle |
| GET | `/store/categories` | Liste toutes les catégories |
| POST | `/store/carts` | Crée un nouveau panier |
| GET | `/store/carts/{id}` | Récupère un panier par ID |
| POST | `/store/carts/{id}/line-items` | Ajoute un article au panier |
| DELETE | `/store/carts/{id}/line-items/{item_id}` | Supprime un article du panier |
| POST | `/store/carts/{id}/line-items/{item_id}` | Met à jour la quantité d'un article |
| GET | `/store/carts/{id}/shipping-options` | Liste les modes de livraison disponibles |
| POST | `/store/carts/{id}/shipping-options` | Sélectionne un mode de livraison |
| POST | `/store/carts/{id}/payment-sessions` | Initialise une session de paiement Stripe |
| POST | `/store/carts/{id}/complete` | Finalise la commande |

### 9.2 API du frontend (Next.js API Routes)

| Méthode | Endpoint | Description |
|---|---|---|
| POST | `/api/checkout/update-address` | Met à jour l'adresse de livraison du panier |
| GET | `/api/checkout/shipping-methods` | Récupère les modes de livraison |
| POST | `/api/checkout/set-shipping-method` | Sélectionne un mode de livraison |
| POST | `/api/checkout/initiate-payment` | Initialise le paiement Stripe |
| POST | `/api/checkout/complete-order` | Finalise la commande |

---

## 10. Administration (Medusa Admin)

Medusa.js fournit un **panel d'administration** accessible via l'API admin.

### Accès

- **URL locale** : http://localhost:9000/app
- **Identifiants** : créés lors de l'initialisation (seed)

### Fonctionnalités de l'admin

- **Gestion des produits** : créer, modifier, supprimer des produits
- **Gestion des catégories** : organiser les produits par catégorie
- **Gestion des commandes** : voir, modifier, expédier les commandes
- **Gestion des clients** : consulter les comptes clients
- **Paramètres** : configurer les zones, les taxes, les méthodes de livraison
- **Moyens de paiement** : configurer Stripe et autres providers

> 💡 Pour accéder à l'admin en production, il faut créer un compte via la CLI Medusa :
> ```bash
> medusa user:create --email admin@votredomaine.com --password motdepasse
> ```

---

## 11. Gestion des produits & du catalogue

### 11.1 Structure d'un produit (Medusa)

```typescript
interface Product {
  id: string;
  title: string;
  handle: string;            // URL slug (ex: "premium-wireless-headphones")
  description?: string;
  thumbnail?: string;        // Image principale
  images?: { url: string }[]; // Galerie d'images
  variants?: {
    id: string;
    title?: string;          // Ex: "Noir / 256GB"
    prices?: {
      amount: number;        // En centimes (ex: 14999 = 149,99 €)
      currency_code: string; // Ex: "eur"
    }[];
  }[];
  categories?: {
    id: string;
    name: string;
    handle: string;
  }[];
}
```

### 11.2 Comment ajouter un produit

Via l'admin Medusa :

1. Se connecter à l'admin
2. Aller dans **Catalogue → Produits**
3. Cliquer sur **Créer un produit**
4. Remplir les champs :
   - **Titre** : nom du produit
   - **Description** : description détaillée
   - **Handle** : slug URL (généré automatiquement)
   - **Prix** : montant en centimes
   - **Images** : télécharger les images
   - **Catégories** : assigner à une ou plusieurs catégories
5. Cliquer sur **Enregistrer**

### 11.3 Format des prix

Les prix dans Medusa sont stockés en **centimes** (entier) :

| Montant affiché | Valeur stockée |
|---|---|
| 149,99 € | 14999 |
| 299,99 € | 29999 |
| 399,99 € | 39999 |

La fonction `formatPrice()` convertit automatiquement :

```typescript
// frontend/src/lib/medusa/products.ts
export function formatPrice(amount: number, currencyCode: string = "eur"): string {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: currencyCode.toUpperCase(),
  }).format(amount / 100);
}
```

---

## 12. Paiement & commandes

### 12.1 Flux de paiement Stripe

```
Client → Frontend (Next.js) → Backend (Medusa) → Stripe API
                                                   ↓
                                          Webhook (payment_intent.succeeded)
                                                   ↓
                                          Medusa → Commande créée
                                                   ↓
                                          Frontend → Page de succès
```

### 12.2 Étapes du checkout

1. **Création du panier** : le panier est créé automatiquement lors du premier ajout
2. **Ajout d'adresse** : l'adresse de livraison est envoyée via `/api/checkout/update-address`
3. **Sélection du transporteur** : les modes de livraison sont récupérés via `/api/checkout/shipping-methods`
4. **Initialisation du paiement** : une session Stripe est créée via `/api/checkout/initiate-payment`
5. **Paiement** : le client saisit ses informations bancaires dans le formulaire Stripe Elements
6. **Confirmation** : la commande est finalisée via `/api/checkout/complete-order`

### 12.3 Webhooks Stripe

Les webhooks suivants doivent être configurés dans le dashboard Stripe :

| Événement | Description |
|---|---|
| `payment_intent.succeeded` | Paiement réussi → commande confirmée |
| `payment_intent.failed` | Paiement échoué → commande annulée |
| `charge.refunded` | Remboursement effectué |

URL du webhook : `https://votre-backend.com/webhooks/stripe`

Secret du webhook : `whsec_...` (à récupérer dans le dashboard Stripe)

---

## 13. Déploiement

### 13.1 Frontend (Next.js) — Vercel (recommandé)

1. Créer un compte sur [vercel.com](https://vercel.com)
2. Connecter le repository GitHub
3. Configurer les variables d'environnement :
   ```
   NEXT_PUBLIC_MEDUSA_BACKEND_URL=https://votre-backend.com
   NEXT_PUBLIC_STRIPE_KEY=pk_live_...
   ```
4. Déployer → déploiement automatique à chaque push sur `main`

### 13.2 Backend (Medusa) — Railway (recommandé)

1. Créer un compte sur [railway.app](https://railway.app)
2. Créer un nouveau projet
3. Ajouter PostgreSQL (template disponible)
4. Déployer le backend Medusa
5. Configurer les variables d'environnement :
   ```
   DATABASE_URL=postgresql://...
   REDIS_URL=redis://...
   JWT_SECRET=...
   COOKIE_SECRET=...
   STRIPE_API_KEY=sk_live_...
   STRIPE_WEBHOOK_SECRET=whsec_...
   ```

### 13.3 Configuration DNS

```
# Enregistrements A
@ → IP du frontend (Vercel/Netlify)
api → IP du backend (Railway/Render)

# Enregistrements CNAME
www → votre-domaine.com
```

---

## 14. Sécurité

### 14.1 Bonnes pratiques implémentées

| Mesure | Description |
|---|---|
| **Validation des entrées** | Toutes les entrées utilisateur sont validées et sanitizées (`validation.ts`) |
| **Pas de clé secrète dans le frontend** | Seule la clé publique Stripe est exposée |
| **Cookies sécurisés** | Les cookies Medusa utilisent `credentials: "include"` |
| **Limitation de quantité** | Maximum 99 articles par ligne de panier |
| **Sanitisation XSS** | Les chaînes sont nettoyées des balises HTML |

### 14.2 À faire en production

- [ ] Changer `JWT_SECRET` et `COOKIE_SECRET`
- [ ] Activer le HTTPS (SSL/TLS)
- [ ] Configurer les en-têtes de sécurité (CSP, HSTS)
- [ ] Mettre en place un WAF
- [ ] Configurer les sauvegardes automatiques
- [ ] Activer le monitoring (UptimeRobot, Sentry)

### 14.3 Fichier `.gitignore`

Le fichier `.gitignore` exclut :
- `node_modules/`
- `.env.local`, `.env`
- `.next/` (build Next.js)
- `dist/` (build backend)

---

## 15. Dépannage & FAQ

### 15.1 Problèmes courants

#### Le frontend ne peut pas se connecter au backend

**Symptôme** : Erreur `fetch failed` ou `CORS error` dans la console.

**Solution** :
1. Vérifier que le backend est démarré (`npm run dev` dans `backend/`)
2. Vérifier `NEXT_PUBLIC_MEDUSA_BACKEND_URL` dans `.env.local`
3. Vérifier les paramètres CORS dans le backend (`STORE_CORS`)

#### Le paiement Stripe échoue

**Symptôme** : Erreur "Your card was declined" ou "Invalid API key".

**Solution** :
1. Vérifier que `NEXT_PUBLIC_STRIPE_KEY` est correcte (clé publique `pk_...`)
2. Vérifier que la clé secrète Stripe est configurée côté backend
3. Vérifier que le webhook Stripe est configuré avec le bon secret

#### Le panier est vide après rafraîchissement

**Symptôme** : Les articles disparaissent du panier après un rafraîchissement de page.

**Solution** : Le panier est synchronisé avec Medusa via `localStorage`. Vérifier que :
1. Le backend est accessible
2. Le `cartId` est bien stocké dans `localStorage`

#### Aucun produit n'apparaît

**Symptôme** : La page affiche "Aucun produit disponible pour le moment."

**Solution** :
1. Vérifier que le backend est démarré
2. Exécuter `npm run seed` dans le dossier `backend/`
3. Vérifier que la base de données contient des produits

### 15.2 FAQ

**Q : Comment changer le nom de la boutique ?**  
R : Modifier le texte "E-Commerce" dans `frontend/src/components/header.tsx` et `frontend/src/components/footer.tsx`.

**Q : Comment ajouter une nouvelle page ?**  
R : Créer un fichier dans `frontend/src/app/` (ex: `frontend/src/app/a-propos/page.tsx`). Next.js génère automatiquement la route.

**Q : Comment modifier les couleurs du thème ?**  
R : Les couleurs sont définies via Tailwind CSS dans `frontend/src/app/globals.css` et les classes CSS.

**Q : Comment ajouter un nouveau produit ?**  
R : Via l'admin Medusa (http://localhost:9000/app) ou en exécutant un script de seed personnalisé.

**Q : Comment vider la base de données ?**  
R : `docker-compose down -v` puis `docker-compose up -d` puis `npm run build` puis `npm run seed`.

---

## 16. Ressources utiles

### Documentation officielle

| Service | Lien |
|---|---|
| Medusa.js v2 | https://docs.medusajs.com |
| Next.js 16 | https://nextjs.org/docs |
| Stripe | https://stripe.com/docs |
| Tailwind CSS | https://tailwindcss.com/docs |
| React 19 | https://react.dev |

### Communautés

| Plateforme | Lien |
|---|---|
| Medusa Discord | https://discord.gg/medusajs |
| Stripe Discord | https://discord.gg/stripe |
| Next.js Discord | https://discord.gg/nextjs |

### Outils recommandés

| Outil | Utilité | Lien |
|---|---|---|
| [Squoosh](https://squoosh.app) | Compression d'images | |
| [Remove.bg](https://www.remove.bg) | Suppression de fond | |
| [Figma](https://www.figma.com) | Design & prototypage | |
| [Vercel](https://vercel.com) | Hébergement frontend | |
| [Railway](https://railway.app) | Hébergement backend | |
| [Resend](https://resend.com) | E-mails transactionnels | |

### Documents associés

| Document | Description |
|---|---|
| [README.md](../README.md) | Vue d'ensemble du projet |
| [backend/README.md](../backend/README.md) | Guide d'installation du backend |
| [frontend/README.md](../frontend/README.md) | Guide d'installation du frontend |
| [LAUNCH_ROADMAP.md](LAUNCH_ROADMAP.md) | Feuille de route de lancement |

---

## 🎉 Conclusion

Ce manuel couvre l'ensemble des aspects de l'application e-commerce : installation, configuration, utilisation, administration et déploiement.

Pour toute question ou support supplémentaire :
- Consulter la documentation officielle des technologies utilisées
- Vérifier le fichier [LAUNCH_ROADMAP.md](LAUNCH_ROADMAP.md) pour les aspects opérationnels
- Ouvrir une issue sur le repository GitHub

---

*Document généré le 25 juillet 2026 — e-commerce-custom-open-source*
