# Design System Couleurs - Façon de Fer

## 🎨 Palette de Couleurs

### Couleurs de Fond (70% - Dominantes)

- **Background Primary** (`bg-bg-primary`): `#1F1F1F`
  - Gris foncé industriel (fond principal)
  
- **Background Secondary** (`bg-bg-secondary`): `#222222`
  - Gris très foncé alternatif (sections, header/footer)
  
- **Background Light** (`bg-bg-light`): `#F5F5F5`
  - Blanc cassé / gris très clair (fond secondaire)
  
- **Background Alt** (`bg-bg-alt`): `#FAFAFA`
  - Alternative blanc cassé

### Couleur d'Accent Identité (10% - Usage strict)

- **Accent** (`bg-accent` / `text-accent`): `#93C166`
  - Vert accent UI (base) - **NE PAS MODIFIER**
  - Utilisation : Boutons CTA, liens actifs, icônes, badges
  
- **Accent Hover** (`bg-accent-hover`): `#7FB054`
  - Variante plus dense pour hover/active

### Couleurs Texte

- **Text Primary** (`text-text-primary`): `#1F1F1F`
  - Texte principal sur fond clair
  
- **Text Secondary** (`text-text-secondary`): `#555555`
  - Texte secondaire
  
- **Text On Dark** (`text-text-on-dark`): `#FFFFFF`
  - Texte sur fond sombre
  
- **Text On Dark Secondary** (`text-text-on-dark-secondary`): `#E5E5E5`
  - Texte secondaire sur fond sombre

### Gris Industriels

- `industrial-50` à `industrial-900` : Palette complète pour bordures, séparateurs, etc.

## 📐 Règles d'Utilisation

### ✅ À FAIRE

- Utiliser le vert `#93C166` uniquement comme accent (boutons, liens hover, badges)
- Respecter le ratio 70% gris / 20% blanc / 10% vert
- Utiliser les gris foncés pour les fonds principaux
- Maintenir les contrastes WCAG

### ❌ À ÉVITER

- **NE PAS** utiliser le vert comme couleur de fond dominante
- **NE PAS** créer de dégradés
- **NE PAS** saturer excessivement les couleurs
- **NE PAS** modifier le vert du logo (#93C166)

## 🧩 Composants

### Boutons

```tsx
// Bouton primaire (vert accent)
<button className="btn-primary">Action</button>

// Bouton secondaire (transparent avec bordure)
<button className="btn-secondary">Action</button>

// Bouton outline
<button className="btn-outline">Action</button>
```

### Liens

```tsx
// Lien standard avec hover vert
<Link href="/" className="text-text-primary hover:text-accent transition-colors">
  Lien
</Link>

// Lien actif (vert)
<Link href="/" className="text-accent">
  Lien actif
</Link>
```

### Cards

```tsx
<div className="card">
  {/* Contenu */}
</div>
```

## 📊 Ratio de Couleurs

- **70%** : Gris foncé / gris clair (fond)
- **20%** : Blanc / blanc cassé (sections)
- **10%** : Vert (accent uniquement)

## 🎯 Identité Visuelle

Le design system évoque :
- Le métal
- La structure
- La solidité
- L'industrie
- La rigueur technique

**Aucun effet "écolo", "startup", ou "marketing"**








