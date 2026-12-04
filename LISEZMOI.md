# Herbier — plantes médicinales

Application web gratuite, installable sur téléphone et utilisable sans connexion.
Elle ne demande ni compte ni serveur : de simples fichiers suffisent.

## Contenu
- `data.js` : les fiches des plantes (à modifier pour corriger ou ajouter une plante).
- `photos.js` + `images/` : photos Wikimedia Commons, avec auteur et licence.
- `index.html`, `style.css`, `app.js` : l'application.
- `sw.js`, `manifest.webmanifest`, icônes : installation et fonctionnement hors connexion.

## Ajouter une plante
1. Copier une fiche dans `data.js` et l'adapter (garder un `id` unique, sans espace).
2. Ajouter dans `outils/photos.py` la ligne `"id": "Titre de l'article Wikipédia"`,
   puis lancer `python outils/photos.py`.
3. Augmenter le numéro `v=` dans `index.html` et `VERSION` dans `sw.js`.

## Essayer sur l'ordinateur
```
python -m http.server 8765
```
puis ouvrir http://localhost:8765

## Partager
Déposer le dossier (sans `outils/` ni `.claude/`) sur un hébergement gratuit de
sites statiques : Netlify (glisser-déposer), GitHub Pages ou Cloudflare Pages.
On obtient un lien à envoyer ; chacun peut ensuite « Ajouter à l'écran d'accueil ».

Les licences CC BY-SA des photos imposent de garder le nom de l'auteur et la licence :
c'est fait automatiquement sur chaque fiche et dans « À propos ».
