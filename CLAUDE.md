# Portfolio de Mattéo Vandenesse (vdnsocialstudio.com)

Mattéo est français : réponds en français, en le tutoyant. Chaque push sur `main` part en ligne automatiquement (Cloudflare).

## Comment le site est construit

`index.html` est **généré**. Ne le modifie jamais à la main : modifie les sources dans `_src/`, puis lance

```
python3 _src/build.py
```

Ce script réécrit `index.html` à la racine.

- `_src/tun.html` : les données. Il contient `PROJECTS` (fiches projets), `LIVE` (vidéos des matchs) et `POSTS` (posts LinkedIn). C'est là qu'on ajoute un projet ou un post.
- `_src/v1.html` : la page de base (structure, sections, styles, dictionnaire anglais `EN` et règles `RULES`).
- `_src/li.js`, `_src/li.css` : les 7 applis VDN (`APPS` en fin de fichier : Tube, Stories, Reels, Post, Link, Design, Photos). Chaque contenu est rangé dans l'appli de son format ; un nouveau contenu s'ajoute dans la liste `items` de la bonne appli. Icônes et noms des applis dans `media/apps/`.
- VDN Photos : séries dans la liste `PHOTOSETS` (`_src/li.js`), photos dans `media/photos/<id>/` numérotées `01.jpg`… (1600 px max) avec miniatures `01-t.jpg` (560 px) ; mettre à jour `n`. Grille + visionneuse plein écran (flèches, Échap, glisser).
- `_src/ig.js`, `_src/ig.css` : le feed Instagram.
- `_src/u*.js`, `_src/u*.css`, `_src/tint.css` : retouches d'interface.
- `_src/tun-en.json`, `_src/extra-en.json` : les traductions anglaises (clé = texte français exact). **À chaque texte ajouté, ajoute sa traduction dans `extra-en.json`**, sinon il reste en français sur la version anglaise.
- `_src/fix.json` : remplacements appliqués à la construction.
- `_src/habitants.js` : les petits personnages de Mattéo posés sur les titres (liste `CAST` : sélecteur, mot précis `word`, ou bord d'un bloc `edge`). Poses dans `media/hab/`. Le placement est calculé pour ne jamais recouvrir un texte ou une image.
- Haut de page : titre « Des contenus qui font bouger. » et logo badge ovale (`logo/vdn-logo-blanc.svg`), injecté par `build.py` à la place de l'ancien mur défilant.
- Arrière-plan : grain de pellicule + halos jaunes flous qui bougent lentement (`.amb`, injecté par `build.py`).
- `_src/intro.js` + `_src/intro-strokes.json` : l'animation d'ouverture (personnage de Mattéo qui court, tague « VDN Social Studio » et saute dans une plaque d'égout). Poses dans `media/intro/`. Jouée à la 1re visite seulement (version courte sur mobile), `?intro=1` pour la revoir.
- Titres des fiches projet : images dans `media/titres/<id>.webp` (style VDN Tube : tag blanc + lettres bulles à la couleur du projet, faites avec ChatGPT). Liste `TT` dans `projectSheet` (`_src/v1.html`) ; sans image, le titre texte s'affiche.
- Les images et vidéos vont dans `media/`, en JPG d'environ 1600 px de large au plus.

`_src/` et ce fichier ne sont pas mis en ligne (voir `.assetsignore`).

## Vérifier avant de publier

1. Sers le site en local : `python3 -m http.server 8840`.
2. Teste avec Playwright, sur ordi (1440 px) et sur mobile (390 px), en français et avec `?lang=en`. Il ne doit y avoir aucune erreur de page.
3. Commit en français, puis push sur `main`.

## Règles du site

- Aucune miniature n'est cliquable (sauf les bulles « En direct des matchs », qui ouvrent les stories du match comme des stories à la une). On voit les contenus uniquement en ouvrant une appli (VDN Tube, Stories, Reels, Post, Link, Design), rangés par format et non par source. YO Agency et École renvoient vers les applis filtrées sur leurs projets.
- Icônes des applis : stickers dans la DA du logo (tag VDN blanc, script ou lettres bulles jaunes #F2B33D, contours épais). Ne reproduis pas de vrais logos de marques.
- Pas de clients, de chiffres ni de témoignages inventés. L'alternance n'est pas du freelance. S'il manque une info, signale-la au lieu de l'inventer.
- Pour chaque photo ou visuel qui n'est pas de Mattéo, indique le crédit (par exemple « Photos : Levallois Metropolitans »).
- Respecte `prefers-reduced-motion` et garde le focus clavier visible.
- Ne supprime pas de pages, de médias ou de fonctionnalités sans son accord.
- L'adresse e-mail et le sujet ntfy du formulaire de contact sont déjà dans les sources : ne les recopie pas ailleurs et ne les partage pas.
