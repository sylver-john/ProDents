# ProDents — Développement des dents

Application web pédagogique et animée qui explique comment les dents se forment et se mettent en place, en trois pages :

| Page | Contenu |
|---|---|
| **Odontogenèse** | Le développement d’une dent en coupe, en 7 étapes : initiation, bourgeon, cupule, cloche, apposition, racine, éruption. Schéma légendé et tableau du devenir de chaque partie du germe. |
| **Denture temporaire** | Des premiers germes (7e semaine in utero) aux 20 dents de lait vers 2 ans ½, sur une hémi-arcade vue de côté, avec le diagramme des âges d’éruption. |
| **Denture permanente** | Des germes permanents aux dents de sagesse vers 20 ans : chute des dents temporaires, denture mixte, 32 dents. |

Sur chaque page, on peut lancer la lecture automatique, avancer étape par étape (boutons ou flèches ← → du clavier), cliquer sur une étape ou faire glisser le curseur.

## Voir le site en local

Aucune installation ni compilation : le site tient en deux fichiers statiques.

- Le plus simple : ouvrir `site/index.html` dans un navigateur.
- Ou lancer un petit serveur local depuis la racine du projet :

  ```bash
  python -m http.server 8000 --directory site
  ```

  puis ouvrir <http://localhost:8000>.

## Mise en ligne avec GitHub Pages

Le dépôt contient un workflow (`.github/workflows/pages.yml`) qui publie automatiquement le dossier `site/` à chaque push sur la branche `main`.

1. **Créer le dépôt sur GitHub** (par exemple `ProDents`), sans README ni licence pour éviter un conflit au premier push.
2. **Pousser le projet** depuis le dossier `ProDents` :

   ```bash
   git init
   git add .
   git commit -m "Premier commit"
   git branch -M main
   git remote add origin https://github.com/<votre-compte>/ProDents.git
   git push -u origin main
   ```

3. **Activer Pages** : sur GitHub, *Settings → Pages → Build and deployment → Source* : choisir **GitHub Actions**.
4. **Lancer le déploiement** : il démarre au prochain push. Pour le lancer tout de suite, onglet *Actions → Déploiement GitHub Pages → Run workflow*.
5. Le site est en ligne après une à deux minutes à l’adresse :
   `https://<votre-compte>.github.io/ProDents/`

Chaque `git push` sur `main` met ensuite le site à jour.

> Si votre branche principale s’appelle `master`, remplacez `main` par `master` dans `.github/workflows/pages.yml`.
>
> Le dépôt doit être **public** pour utiliser GitHub Pages avec un compte gratuit.

## Structure du projet

```
ProDents/
├── .github/workflows/pages.yml   # déploiement automatique sur GitHub Pages
├── site/
│   ├── index.html                # les trois pages, textes et styles
│   ├── app.js                    # animations SVG, lecteur, navigation
│   └── .nojekyll                 # désactive Jekyll si on publie le dossier autrement
├── .gitignore
└── README.md
```

## Fonctionnement technique

- HTML, CSS et JavaScript natifs, sans dépendance ni étape de build.
- Les schémas sont dessinés en SVG et animés en JavaScript (`requestAnimationFrame`).
- Navigation par ancre (`#odontogenese`, `#temporaire`, `#permanente`) : chaque page a son propre lien partageable, et tout fonctionne depuis un sous-dossier comme celui de GitHub Pages.
- Thème clair et sombre automatique selon les préférences du système (`light-dark()`), animations réduites si l’utilisateur l’a demandé (`prefers-reduced-motion`).
- Seule ressource externe : les polices Source Sans 3 et Source Serif 4, chargées depuis Google Fonts.
- Navigateurs récents conseillés (Chrome/Edge 123+, Firefox 120+, Safari 17.5+), à cause de `light-dark()`.

## Sources

- Âges d’éruption : American Dental Association.
- Minéralisation, formation des racines et chute des dents temporaires : d’après Logan et Kronfeld, révisé par Lunt et Law (1974).

Les schémas sont simplifiés, et les proportions comme les âges sont indicatifs : ils varient selon la dent et d’un enfant à l’autre.
