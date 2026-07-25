# 🚀 Feuille de Route - Lancement E-Commerce Open Source

## 📋 Vue d'ensemble

Ce document compile toutes les étapes **hors code** nécessaires au lancement réussi d'un projet e-commerce open source. Il complète l'implémentation technique déjà réalisée (Next.js, Medusa, Stripe) par les aspects administratifs, légaux et opérationnels.

---

## 1. 🏦 Comptes & Services Tiers (À créer en premier)

### 💳 Paiement — Stripe

**Actions requises :**
- [ ] Créer un compte professionnel sur [Stripe](https://stripe.com/fr)
- [ ] Valider l'identité de votre entreprise :
  - KBIS / SIRET
  - Pièce d'identité du dirigeant
  - RIB (Relevé d'Identité Bancaire)
- [ ] Activer les moyens de paiement souhaités :
  - Carte bancaire (Visa, Mastercard, Amex)
  - Apple Pay / Google Pay
  - Klarna / Scalapay (pour du 3x sans frais)
- [ ] Récupérer les clés API :
  - **Clé publique** : `pk_live_...` (pour le frontend)
  - **Clé secrète** : `sk_live_...` (pour le backend)
- [ ] Configurer les webhooks pour les événements :
  - `payment_intent.succeeded`
  - `payment_intent.failed`
  - `charge.refunded`

**Configuration technique :**
```env
# .env.local (frontend)
NEXT_PUBLIC_STRIPE_KEY=pk_live_...

# Backend Medusa
STRIPE_API_KEY=sk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...
```

---

### 🌐 Hébergement & Infrastructure

#### Frontend (Next.js)
- [ ] **Option 1 - Vercel** (Recommandé pour Next.js)
  - Créer un compte sur [vercel.com](https://vercel.com)
  - Connecter le repository GitHub
  - Configurer les variables d'environnement
  - Déploiement automatique à chaque push

- [ ] **Option 2 - Netlify**
  - Créer un compte sur [netlify.com](https://netlify.com)
  - Connecter le repository
  - Configurer le build command : `npm run build`
  - Configurer le publish directory : `.next`

#### Backend (Medusa.js) & Base de données (PostgreSQL)
- [ ] **Option 1 - Railway** (Recommandé)
  - Créer un compte sur [railway.app](https://railway.app)
  - Créer un nouveau projet
  - Ajouter PostgreSQL (template disponible)
  - Déployer le backend Medusa
  - Configurer les variables d'environnement

- [ ] **Option 2 - Render**
  - Créer un compte sur [render.com](https://render.com)
  - Créer un service Web pour le backend
  - Créer une base PostgreSQL
  - Configurer les variables d'environnement

- [ ] **Option 3 - Supabase**
  - Créer un compte sur [supabase.com](https://supabase.com)
  - Créer un nouveau projet
  - Utiliser la base PostgreSQL incluse
  - Déployer Medusa sur un service séparé

#### Nom de domaine
- [ ] **Registrars recommandés :**
  - [OVH](https://www.ovh.com) (Français, bon support)
  - [Gandi](https://www.gandi.net) (Éthique, transparence)
  - [Cloudflare Registrar](https://www.cloudflare.com/products/registrar/) (Prix coûtant)
  - [Namecheap](https://www.namecheap.com) (Bon rapport qualité/prix)

- [ ] **Configuration DNS :**
  ```
  # Enregistrements A
  @ → IP du frontend (Vercel/Netlify)
  api → IP du backend (Railway/Render)

  # Enregistrements CNAME
  www → votre-domaine.com
  ```

---

### 📧 E-mails Transactionnels

**Services recommandés :**
- [ ] **Resend** (Recommandé pour les développeurs)
  - Créer un compte sur [resend.com](https://resend.com)
  - Vérifier le domaine
  - Créer une clé API
  - Intégrer avec Medusa pour les e-mails de commande

- [ ] **SendGrid** (Alternative robuste)
  - Créer un compte sur [sendgrid.com](https://sendgrid.com)
  - Vérifier le domaine
  - Configurer les templates d'e-mails

**Configuration DNS requise :**
```
# Enregistrements TXT pour SPF
v=spf1 include:resend.com ~all

# Enregistrements TXT pour DKIM
resend._domainkey → clé DKIM fournie par Resend
resend._domainkey.pub → clé publique DKIM

# Enregistrement TXT pour DMARC
_dmarc → v=DMARC1; p=none; rua=mailto:admin@votre-domaine.com
```

---

## 2. ⚖️ Juridique, Légal & Conformité (Obligatoire)

### 📄 Rédaction des documents légaux

#### Conditions Générales de Vente (CGV)
**Contenu obligatoire :**
- [ ] Identification du vendeur (SIRET, adresse, RCS)
- [ ] Caractéristiques des produits
- [ ] Prix (TTC, TVA, frais de livraison)
- [ ] Délais de livraison
- [ ] Délai de rétractation (14 jours - loi Hamon)
- [ ] Conditions de retour et remboursement
- [ ] Garanties légales (conformité, vices cachés)
- [ ] Modalités de paiement
- [ ] Litiges et droit applicable

**Ressources :**
- Modèles gratuits : [Service-Public.fr](https://www.service-public.fr/professionnels-entreprises/vosdroits/F23254)
- Générateur de CGV : [LegalPlace](https://www.legalplace.fr), [Legalstart](https://www.legalstart.fr)

#### Mentions Légales
**Informations à afficher :**
- [ ] Dénomination sociale de l'entreprise
- [ ] Forme sociale (SARL, SAS, etc.)
- [ ] Capital social
- [ ] Adresse du siège social
- [ ] SIRET / RCS
- [ ] Numéro de TVA intracommunautaire
- [ ] Nom du directeur de publication
- [ ] Coordonnées de l'hébergeur
- [ ] Email de contact

**Exemple de structure :**
```markdown
## Mentions Légales

**Éditeur du site :**
[Nom de l'entreprise]
[SAS/SARL au capital de X €]
[SIRET : XXX XXX XXX XXXXX]
[RCS de [Ville] sous le numéro XXX XXX XXX]
[Adresse du siège]
[Email : contact@votre-domaine.com]
[Directeur de publication : Nom Prénom]

**Hébergeur :**
[Vercel Inc.]
[Adresse de l'hébergeur]

**Propriété intellectuelle :**
Tous les contenus (textes, images, vidéos) sont protégés par le droit d'auteur.
```

#### Politique de Confidentialité (RGPD)
**Points obligatoires :**
- [ ] Identité du responsable de traitement
- [ ] Finalités du traitement des données
- [ ] Base légale du traitement
- [ ] Destinataires des données
- [ ] Durée de conservation
- [ ] Droits des utilisateurs (accès, rectification, suppression)
- [ ] Droit d'introduire une réclamation auprès de la CNIL
- [ ] Cookies et traceurs

**Ressources :**
- Générateur RGPD : [CNIL - Kit de conformité](https://www.cnil.fr/fr/outils-pour-les-site-web)
- [Cookiebot](https://www.cookiebot.com) (Solution payante automatisée)
- [Axeptio](https://www.axeptio.eu) (Solution française)

---

### 🍪 Gestion des Cookies / Bannière RGPD

**Obligations légales :**
- [ ] Consentement préalable pour les cookies non essentiels
- [ ] Information claire sur les types de cookies utilisés
- [ ] Possibilité de refuser les cookies
- [ ] Mémorisation du choix de l'utilisateur

**Solutions recommandées :**
- [ ] **Axeptio** (Français, conforme CNIL)
- [ ] **Cookiebot** (International, automatique)
- [ ] **Tarteaucitron.js** (Open source, gratuit)

**Intégration technique :**
```typescript
// Exemple avec Axeptio
import { useEffect } from 'react';

useEffect(() => {
  // Charger le script Axeptio
  const script = document.createElement('script');
  script.src = 'https://axelike.axept.io/sdk.js';
  script.async = true;
  document.body.appendChild(script);
}, []);
```

---

## 3. 🎨 Préparation du Contenu (La partie Vitrine)

### 🎯 Branding & Design

**Identité visuelle :**
- [ ] **Logo**
  - Format vectoriel `.svg` (pour le web)
  - Format `.png` fond transparent
  - Déclinaisons : version claire, version sombre, icône seule
  - Outils : [Figma](https://www.figma.com), [Canva](https://www.canva.com)

- [ ] **Charte graphique**
  - Palette de couleurs (codes HEX, RGB, CMYK)
    - Couleur primaire : `#XXXXXX`
    - Couleur secondaire : `#XXXXXX`
    - Couleur d'accent : `#XXXXXX`
  - Typographies :
    - Titres : [Nom de la police]
    - Corps : [Nom de la police]
  - Styles visuels (ombres, arrondis, espacements)

- [ ] **Favicon**
  - Format `.ico` (16x16, 32x32)
  - Format `.png` (192x192, 512x512 pour PWA)
  - Apple Touch Icon (180x180)

**Intégration dans Next.js :**
```
frontend/public/
├── favicon.ico
├── apple-touch-icon.png
├── logo.svg
└── images/
    └── logo/
        ├── logo-light.svg
        └── logo-dark.svg
```

---

### 📸 Média & Photographie Produit

**Standards de qualité :**
- [ ] **Photos catalogue** (pour les fiches produits)
  - Format : JPG ou PNG
  - Résolution : minimum 2000x2000px
  - Fond : blanc pur (#FFFFFF) ou neutre
  - Éclairage : uniforme, sans ombres portées
  - Outils de fond blanc : [Remove.bg](https://www.remove.bg), [Photopea](https://www.photopea.com)

- [ ] **Photos lifestyle** (pour page d'accueil)
  - Mise en situation des produits
  - Ambiance de marque
  - Résolution : 1920x1080px minimum

- [ ] **Optimisation des images**
  - Convertir en `.webp` (format moderne, gain de 25-50%)
  - Outils : [Squoosh](https://squoosh.app), [TinyPNG](https://tinypng.com)
  - Compression sans perte de qualité visible
  - Lazy loading pour les images hors écran

**Structure de stockage :**
```
frontend/public/
└── products/
    ├── product-1/
    │   ├── main.webp
    │   ├── image-2.webp
    │   └── image-3.webp
    └── product-2/
        └── ...
```

---

### ✍️ Rédaction (Copywriting)

**Pages institutionnelles :**
- [ ] **Page "À propos"**
  - Histoire de la marque
  - Valeurs et mission
  - Équipe (si pertinent)
  - Témoignages clients

- [ ] **Page FAQ**
  - Questions fréquentes sur les produits
  - Livraison et retours
  - Paiement et sécurité
  - Contact et support

- [ ] **Page Contact**
  - Formulaire de contact
  - Adresse e-mail
  - Numéro de téléphone
  - Réseaux sociaux

**Descriptions produits :**
- [ ] Caractéristiques techniques détaillées
- [ ] Dimensions et poids
- [ ] Matériaux utilisés
- [ ] Conseils d'entretien
- [ ] Cas d'usage
- [ ] Mots-clés SEO (2-3 par produit)

**Ton et voix de la marque :**
- Définir le ton (professionnel, décontracté, luxe, etc.)
- Créer un guide de style rédactionnel
- Utiliser un vocabulaire cohérent sur tout le site

---

## 4. 📦 Organisation Logistique & Opérationnelle

### 🚚 Modes et tarifs de livraison

**Choix des transporteurs :**
- [ ] **Transporteurs français**
  - Colissimo (La Poste) - Standard
  - Mondial Relay - Points relais
  - Chronopost - Express
  - DHL - International

- [ ] **Transporteurs internationaux** (si nécessaire)
  - DHL Express
  - FedEx
  - UPS

**Grille tarifaire :**
- [ ] **Options à définir :**
  - Livraison standard (3-5 jours) : X€
  - Livraison express (24h) : Y€
  - Point relais : Z€
  - Livraison gratuite à partir de : XXX€

- [ ] **Intégration dans Medusa :**
```typescript
// Créer les shipping options dans Medusa
{
  name: "Livraison Standard",
  region_id: "region-id",
  data: {
    carrier: "colissimo",
    price: 499 // en centimes
  }
}
```

**Gestion des retours :**
- [ ] Politique de retour (14 jours légaux)
- [ ] Qui paye les frais de retour ? (Client / Marchand)
- [ ] Processus de retour (étiquettes, procédure)
- [ ] Remboursement ou échange ?

---

### 📦 Gestion des stocks & Emballage

**Matériel d'emballage :**
- [ ] Cartons de différentes tailles
- [ ] Enveloppes à bulles
- [ ] Papier de soie / calage
- [ ] Scotch de qualité
- [ ] Étiquettes et stickers de marque

**Équipement logistique :**
- [ ] Imprimante thermique pour bordereaux (si volume important)
  - Modèles : Zebra, Dymo, Brother
- [ ] Balance électronique pour pesée des colis
- [ ] Scanner de codes-barres (optionnel)

**Gestion des stocks :**
- [ ] Système de suivi des inventaires
- [ ] Alertes de stock bas
- [ ] Procédure de réapprovisionnement
- [ ] Emplacement de stockage (local, entrepôt, fulfillment)

---

## 5. 📊 SEO & Outils de Tracking (Avant le lancement)

### 🔍 Outils d'analyse

#### Google Search Console
- [ ] Créer un compte sur [search.google.com/search-console](https://search.google.com/search-console)
- [ ] Ajouter la propriété (site web)
- [ ] Vérifier la propriété (via DNS ou fichier HTML)
- [ ] Soumettre le sitemap.xml
- [ ] Configurer les cibles géographiques (si pertinent)

**Intégration dans Next.js :**
```typescript
// app/layout.tsx
export const metadata = {
  verification: {
    google: "votre-code-verification-google",
  },
};
```

#### Google Analytics 4 (GA4)
- [ ] Créer un compte [Google Analytics](https://analytics.google.com)
- [ ] Créer une propriété GA4
- [ ] Récupérer le Measurement ID (G-XXXXXXXXXX)
- [ ] Intégrer dans le site

**Intégration technique :**
```typescript
// app/layout.tsx
import Script from "next/script";

export default function RootLayout({ children }) {
  return (
    <html>
      <head>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-XXXXXXXXXX');
          `}
        </Script>
      </head>
      <body>{children}</body>
    </html>
  );
}
```

**Événements à tracker :**
- [ ] `view_item` - Consultation produit
- [ ] `add_to_cart` - Ajout au panier
- [ ] `begin_checkout` - Début du checkout
- [ ] `purchase` - Achat confirmé
- [ ] `search` - Recherches sur le site

#### Alternatives à GA4
- [ ] **Plausible** (Open source, respectueux de la vie privée)
  - [plausible.io](https://plausible.io)
  - À partir de 9€/mois
  - Conforme RGPD

- [ ] **Matomo** (Auto-hébergé, gratuit)
  - [matomo.org](https://matomo.org)
  - Nécessite un serveur dédié
  - Contrôle total des données

---

### 📱 Réseaux sociaux & Marketing

**Réservation des noms d'utilisateurs :**
- [ ] Instagram : @votre-marque
- [ ] TikTok : @votre-marque
- [ ] LinkedIn : /company/votre-marque
- [ ] Facebook : /votre-marque
- [ ] Pinterest : /votre-marque
- [ ] Twitter/X : @votre-marque

**Publicité payante (optionnel mais recommandé) :**
- [ ] **Meta Pixel** (Facebook/Instagram Ads)
  - Créer un compte [Meta Business](https://business.facebook.com)
  - Créer le Pixel
  - Intégrer dans le site

- [ ] **Pinterest Tag**
  - Créer un compte [Pinterest Business](https://business.pinterest.com)
  - Créer le Tag
  - Intégrer pour le tracking des conversions

**Intégration technique du Pixel Meta :**
```typescript
// app/layout.tsx
<Script id="facebook-pixel" strategy="afterInteractive">
  {`
    !function(f,b,e,v,n,t,s)
    {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};
    if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
    n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t,s)}(window, document,'script',
    'https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', 'VOTRE_PIXEL_ID');
    fbq('track', 'PageView');
  `}
</Script>
```

---

## ✅ Checklist Synthétique "Avant Mise en Ligne"

### 📝 Documents administratifs
- [ ] SIRET & Kbis actifs
- [ ] Compte bancaire professionnel ouvert
- [ ] Compte Stripe validé (Mode Production activé)
- [ ] CGV rédigées et intégrées au site
- [ ] Mentions Légales rédigées et intégrées
- [ ] Politique de Confidentialité RGPD rédigée
- [ ] Bannière cookies configurée et fonctionnelle

### 🌐 Infrastructure
- [ ] Nom de domaine acheté
- [ ] DNS configurés (Frontend + Backend)
- [ ] Hébergement frontend déployé (Vercel/Netlify)
- [ ] Hébergement backend déployé (Railway/Render)
- [ ] Base de données PostgreSQL opérationnelle
- [ ] Certificat SSL actif (HTTPS)

### 📧 Services tiers
- [ ] Compte Resend/SendGrid créé
- [ ] DKIM/SPF/DMARC configurés
- [ ] Templates d'e-mails configurés
- [ ] E-mail de test reçu et fonctionnel

### 🎨 Contenu
- [ ] Logo et charte graphique finalisés
- [ ] Favicon configuré
- [ ] Photos produits compressées (.webp)
- [ ] Descriptions produits rédigées
- [ ] Pages institutionnelles créées (À propos, FAQ, Contact)

### 🚚 Logistique
- [ ] Grille de tarifs de livraison définie
- [ ] Transporteurs contractés
- [ ] Stock initial préparé
- [ ] Matériel d'emballage prêt
- [ ] Procédure de retour définie

### 📊 Tracking & SEO
- [ ] Google Search Console configuré
- [ ] Google Analytics 4 installé
- [ ] Sitemap.xml généré et soumis
- [ ] Fichier robots.txt configuré
- [ ] Balises meta (title, description) sur toutes les pages
- [ ] Structured Data (Schema.org) pour les produits
- [ ] Réseaux sociaux créés

### 🔒 Sécurité
- [ ] Variables d'environnement sécurisées
- [ ] HTTPS activé partout
- [ ] Sauvegardes automatiques configurées
- [ ] Monitoring des performances (UptimeRobot, etc.)

---

## 🎯 Priorisation des actions

### Phase 1 - CRITIQUE (Avant tout développement)
1. ✅ Compte Stripe + clés API
2. ✅ Nom de domaine
3. ✅ Hébergement (Frontend + Backend)
4. ✅ SIRET + Kbis
5. ✅ CGV + Mentions Légales

### Phase 2 - IMPORTANTE (Avant lancement)
1. ✅ Politique de Confidentialité RGPD
2. ✅ Bannière cookies
3. ✅ Photos produits optimisées
4. ✅ E-mails transactionnels (Resend)
5. ✅ Google Analytics + Search Console

### Phase 3 - AMÉLIORATION (Post-lancement)
1. ⭕ Réseaux sociaux actifs
2. ⭕ Publicité payante (Meta Ads)
3. ⭕ Programme de fidélité
4. ⭕ Blog / Content Marketing
5. ⭕ Avis clients (Trustpilot, Avis Vérifiés)

---

## 📞 Support & Ressources

### Documentation officielle
- [Medusa.js Docs](https://docs.medusajs.com)
- [Stripe Docs](https://stripe.com/docs)
- [Next.js Docs](https://nextjs.org/docs)
- [CNIL - Guide e-commerce](https://www.cnil.fr/fr/guide-du-responsable-de-traitement)

### Communautés
- [Medusa Discord](https://discord.gg/medusajs)
- [Stripe Discord](https://discord.gg/stripe)
- [Next.js Discord](https://discord.gg/nextjs)

### Outils utiles
- [Squoosh](https://squoosh.app) - Compression d'images
- [Remove.bg](https://www.remove.bg) - Suppression de fond
- [LegalPlace](https://www.legalplace.fr) - Documents légaux
- [Axeptio](https://www.axeptio.eu) - Gestion des cookies

---

## 🎉 Félicitations !

Vous avez maintenant une feuille de route complète pour lancer votre projet e-commerce open source. 

**Rappel des étapes clés :**
1. ✅ Code technique (déjà réalisé)
2. ⏳ Services tiers (Stripe, hébergement, e-mails)
3. ⏳ Cadre légal (CGV, RGPD)
4. ⏳ Contenu (photos, textes)
5. ⏳ Logistique (livraison, stock)
6. ⏳ Tracking (Analytics, SEO)

**Prochaine étape recommandée :**
Commencer par la **Phase 1 - Comptes & Services Tiers**, en priorisant Stripe et l'hébergement.

Bonne chance pour votre lancement ! 🚀

---

*Document généré le 25 juillet 2025 - Dernière mise à jour : 25 juillet 2025*