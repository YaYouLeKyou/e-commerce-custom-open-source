# 🚀 REMINDER & GUIDE DE DÉPLOIEMENT EN PRODUCTION
### Medusa v2 + Next.js + Stripe + Neon + Upstash

---

## 🔗 1. LIENS DIRECTS VERS LES SERVICES CLOUD

- Redis Cloud Gratuit : https://console.upstash.com
- Gestion des Clés & Webhooks Stripe : https://dashboard.stripe.com
- Hébergement Backend (Render) : https://dashboard.render.com
- Hébergement Backend (Railway) : https://railway.app
- Hébergement Frontend (Vercel) : https://vercel.com
- Base de Données PostgreSQL (Neon) : https://console.neon.tech

---

## 📋 2. GUIDE PAS À PAS (CE QU'IL RESTA À FAIRE)

### ⏹️ ÉTAPE 1 : Créer la base Redis gratuite (Upstash)
1. Se connecter sur https://console.upstash.com
2. Cliquer sur "Create Database" -> Choisir "Redis".
3. Donner un nom (ex: medusa-redis) et sélectionner la région la plus proche (eu-central-1).
4. Récupérer l'URL au format :  
   rediss://default:XXXXX@XXXX.upstash.io:6379

---

### ⏹️ ÉTAPE 2 : Configurer Stripe en Mode Production
1. Aller sur le Dashboard Stripe (https://dashboard.stripe.com) et désactiver le Mode Test (basculer en Live).
2. Récupérer les clés d'API (Developers > API Keys) :
   - Clé Publique : pk_live_...
   - Clé Secrète : sk_live_...
3. Configurer le Webhook (Developers > Webhooks) :
   - URL : https://TON-BACKEND-MEDUSA.onrender.com/hooks/payment/stripe_stripe
   - Événements : payment_intent.succeeded et payment_intent.payment_failed
   - Secret de signature récupéré : whsec_...

---

### ⏹️ ÉTAPE 3 : Déployer le Backend Medusa v2 (Render ou Railway)
1. Créer un Web Service connecté au dépôt GitHub (dossier backend).
2. Configurer les commandes :
   - Build Command : npm run build
   - Start Command : npx medusa db:migrate && npm run start
3. Saisir les Variables d'Environnement :

   DATABASE_URL=postgresql://neondb_owner:npg_hHFC5UEA3PYl@ep-billowing-rice-ayop59qn.c-5.us-east-2.aws.neon.tech/neondb?sslmode=require
   REDIS_URL=rediss://default:XXXXX@XXXX.upstash.io:6379
   STRIPE_API_KEY=sk_live_...
   STRIPE_WEBHOOK_SECRET=whsec_...
   JWT_SECRET=chaine_securisee_aleatoire_jwt_123
   COOKIE_SECRET=chaine_securisee_aleatoire_cookie_456
   PORT=9000
   STORE_CORS=https://mon-frontend.vercel.app
   ADMIN_CORS=https://TON-BACKEND-MEDUSA.onrender.com
   AUTH_CORS=https://TON-BACKEND-MEDUSA.onrender.com

4. Déployer et récupérer l'URL de production du backend (ex: https://mon-medusa.onrender.com).

---

### ⏹️ ÉTAPE 4 : Déployer le Frontend Next.js (Vercel)
1. Créer un projet sur Vercel (https://vercel.com) connecté au dossier frontend.
2. Saisir les Variables d'Environnement :

   NEXT_PUBLIC_MEDUSA_BACKEND_URL=https://mon-medusa.onrender.com
   NEXT_PUBLIC_STRIPE_KEY=pk_live_...

3. Déployer et récupérer l'URL du site marchand (ex: https://mon-frontend.vercel.app).

---

### ⏹️ ÉTAPE 5 : Validation Finale & Activation
1. Mettre à jour la variable STORE_CORS sur Render avec la vraie URL Vercel.
2. Ouvrir l'Admin Medusa en ligne (https://mon-medusa.onrender.com/app).
3. Aller dans Settings > Regions -> Modifier la région -> Activer "stripe" dans Payment Providers.
4. Réaliser un paiement de test réel sur le site final.

---

## ⚡ RAPPEL OPTIMISATION POUR LE DEV LOCAL (8 Go RAM)
Pour éviter les ralentissements pendant le développement sur le PC portable :

$env:NODE_OPTIONS="--max-old-space-size=2048"
npm run dev