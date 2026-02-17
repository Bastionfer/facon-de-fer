# Images des Métiers

Ce dossier contient les images pour chaque métier de Façon de Fer.

## Structure des dossiers

```
public/images/metiers/
├── construction-metallique/
│   ├── image1.jpg
│   ├── image2.jpg
│   ├── image3.jpg
│   ├── image4.jpg
│   └── image5.jpg
├── clos-couvert-etancheite/
│   ├── image1.jpg
│   ├── image2.jpg
│   └── ...
├── metallerie-serrurerie/
│   ├── image1.jpg
│   └── ...
├── renovation-entretien/
│   ├── image1.jpg
│   └── ...
├── desamiantage/
│   ├── image1.jpg
│   └── ...
└── sous-traitance-pose/
    ├── image1.jpg
    └── ...
```

## Format des images

- **Format recommandé** : JPG ou PNG
- **Taille recommandée** : 1200x900px (ratio 4:3)
- **Poids maximum** : 500KB par image pour de bonnes performances

## Ajout d'images

1. Créez un dossier pour chaque métier (si ce n'est pas déjà fait)
2. Placez vos images dans le dossier correspondant
3. Nommez-les `image1.jpg`, `image2.jpg`, etc.
4. Mettez à jour le fichier `data/metiersImages.ts` avec les chemins corrects

## Exemple

Pour le métier "Construction Métallique", les images doivent être dans :
```
public/images/metiers/construction-metallique/image1.jpg
public/images/metiers/construction-metallique/image2.jpg
...
```

Et dans `data/metiersImages.ts` :
```typescript
'construction-metallique': [
  '/images/metiers/construction-metallique/image1.jpg',
  '/images/metiers/construction-metallique/image2.jpg',
  ...
]
```








