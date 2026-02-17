# Façon de Fer - Site Web

Site web modernisé pour Façon de Fer, spécialiste de la construction métallique sur la Côte Basque et le Sud-Ouest.

## 🚀 Technologies

- **Next.js 14** (App Router)
- **TypeScript**
- **TailwindCSS**
- **React 18**

## 📦 Installation

```bash
# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev

# Build de production
npm run build

# Lancer en production
npm start
```

Le site sera accessible sur [http://localhost:3000](http://localhost:3000)

## 📁 Structure du projet

```
├── app/                    # Pages Next.js (App Router)
│   ├── page.tsx           # Page d'accueil
│   ├── layout.tsx         # Layout principal avec SEO
│   ├── contact/           # Page contact
│   ├── recrutement/       # Page recrutement
│   ├── nos-metiers/       # Pages métiers
│   │   └── [slug]/        # Pages dynamiques métiers
│   └── realisations/      # Pages réalisations
│       └── [slug]/        # Pages détail réalisations
├── components/            # Composants réutilisables
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── Hero.tsx
│   └── StructuredData.tsx
├── data/                  # Données du site
│   ├── metiers.ts         # Données des 6 métiers
│   └── realisations.ts    # Données des réalisations
└── styles/                # Styles globaux
```

## ✏️ Édition du contenu

### Métiers

Les métiers sont définis dans `data/metiers.ts`. Chaque métier contient :
- Informations de base (titre, description)
- Bénéfices (3 items)
- FAQ (2-4 questions)

### Réalisations

Les réalisations sont définies dans `data/realisations.ts`. Structure d'une réalisation :
- `title` : Titre du projet
- `type` : industriel / agricole / tertiaire
- `lot` : charpente / bardage / couverture / désamiantage / metallerie
- `location` : Lieu du projet
- `year` : Année
- `description` : Description courte
- `context` : Contexte du projet
- `mission` : Mission réalisée
- `images` : Tableau des chemins d'images
- `metierIds` : IDs des métiers liés

Pour ajouter une nouvelle réalisation, ajoutez un objet dans le tableau `realisations`.

### Images

Les images doivent être placées dans le dossier `public/images/realisations/` avec le nom correspondant défini dans les données.

## 🎨 Design System

Le design system est défini dans :
- `tailwind.config.ts` : Tokens de design (couleurs, espacements, etc.)
- `app/globals.css` : Styles globaux et classes utilitaires

### Composants réutilisables

- `.btn-primary` : Bouton principal (Demander un devis)
- `.btn-secondary` : Bouton secondaire
- `.btn-outline` : Bouton outline
- `.card` : Carte avec ombre et hover
- `.container-custom` : Container avec max-width

## 🔍 SEO

- Metadata sur toutes les pages
- Schema.org LocalBusiness dans le layout principal
- OpenGraph pour le partage social
- Structure sémantique HTML (H1 unique, hiérarchie H2/H3)

## 📝 À compléter

- **Coordonnées** : Mettre à jour les coordonnées dans :
  - `components/Footer.tsx`
  - `app/contact/page.tsx`
  - `app/layout.tsx` (schema.org)
- **Adresse complète** : Ajouter l'adresse complète dans le footer et la page contact
- **Téléphone** : Remplacer les placeholders par le vrai numéro
- **Images** : Ajouter les vraies images des réalisations dans `public/images/realisations/`
- **Logo** : Ajouter le logo de l'entreprise si disponible

## 🚢 Déploiement

Le site peut être déployé sur :
- **Vercel** (recommandé pour Next.js)
- **Netlify**
- Tout hébergeur supportant Node.js

Pour Vercel :
```bash
npm install -g vercel
vercel
```

## 📄 Licence

Propriétaire - Façon de Fer








