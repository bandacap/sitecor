# Corazen — Site statique

Site web complet de Corazen prêt à déployer sur Vercel via GitHub.

## Structure

```
corazen-vercel/
├── index.html          → Page d'accueil
├── histoire.html       → Mon histoire
├── methode.html        → La méthode
├── programme.html      → Le club
├── temoignages.html    → Témoignages
├── tarifs.html         → Les Pass
├── faq.html            → FAQ
├── corazen.css         → Tous les styles + animations
├── corazen.js          → Interactions (menu, reveal scroll, toggle Pass)
├── vercel.json         → Configuration Vercel (URLs propres, cache)
├── .gitignore          → Fichiers à ignorer par Git
└── README.md           → Ce fichier
```

## Déploiement rapide sur Vercel

### 1. Créer un repository GitHub

1. Va sur https://github.com et connecte-toi
2. Clique le bouton **+** en haut à droite → **New repository**
3. Nom : `corazen-site` (ou ce que tu veux)
4. Visibilité : **Private** ou **Public**, comme tu préfères
5. Clique **Create repository**

### 2. Uploader les fichiers

1. Sur la page du repo GitHub qui vient d'être créé, clique **uploading an existing file** (dans le message bleu au centre)
2. Sur ton ordinateur, ouvre le dossier `corazen-vercel/` sur ton bureau
3. **Sélectionne tous les fichiers ET dossiers à l'intérieur** (Ctrl+A)
4. **Glisse-dépose-les** dans la zone GitHub
5. Attends que tous les fichiers soient uploadés (barres vertes)
6. En bas, clique **Commit changes**

### 3. Connecter à Vercel

1. Va sur https://vercel.com et connecte-toi (avec ton compte GitHub c'est le plus rapide)
2. Sur le dashboard Vercel, clique **Add New...** → **Project**
3. Trouve ton repo `corazen-site` dans la liste → clique **Import**
4. Vercel détecte automatiquement que c'est un site statique
5. Laisse tous les réglages par défaut
6. Clique **Deploy**
7. Attends ~30 secondes

### 4. C'est en ligne

Vercel te donne une URL du type `corazen-site.vercel.app`.

Ton site s'affiche avec **toutes les animations, couleurs, polices**.

### 5. Brancher ton domaine `corazen.fr`

Dans Vercel :
1. Sur ton projet → onglet **Settings** → **Domains**
2. Ajoute `corazen.fr`
3. Vercel te donne les enregistrements DNS à ajouter chez ton registrar (Gandi, OVH, etc.)
4. Ajoute-les → attends la propagation DNS (5 min à 1h)
5. C'est bon

## Pour modifier le site plus tard

1. Modifie les fichiers `.html`, `.css` ou `.js` sur ton ordinateur
2. Va sur ton repo GitHub → onglet **Code** → clique sur le fichier à modifier → l'icône **crayon** (Edit) → colle la nouvelle version → **Commit changes**

OU plus simple :

1. Refais un upload de fichiers via GitHub (glisse-dépose)
2. Choisis "Replace existing files" si demandé
3. Commit

Vercel redéploie automatiquement en ~30 secondes à chaque push.

## Pourquoi ça marche cette fois

- **`corazen.css` inclus** → toutes les couleurs, la palette rose/wine/cream
- **`corazen.js` inclus** → animations reveal-on-scroll, menu mobile, toggle Pass
- **Tailwind CSS via CDN** → toutes les classes utilitaires (déjà chargé dans le `<head>` des HTML)
- **Google Fonts via CDN** → Cormorant Garamond + Inter Tight
- **Phosphor Icons via CDN** → toutes les icônes
- **`vercel.json`** → URLs propres et cache long pour les assets

Le site est 100% statique, aucun build nécessaire, aucune dépendance à installer.
