# MAESTRIA — site web

Site vitrine du cabinet MAESTRIA (conseil, formation et accompagnement en culture de service, Abidjan).

Site statique : HTML, CSS et JavaScript, sans étape de compilation.

## Pages

- `index.html` : accueil
- `cabinet.html` : le cabinet
- `formations.html` : catalogue des formations
- `conseil.html` : conseil et accompagnement
- `contact.html` : contact

Les fichiers `*-apercu*.html` et le dossier `_propositions/` sont des pistes de travail, pas des pages publiées.

## Réglages

- `js/data.js` : contenus partagés, coordonnées (provisoires) et palette (`"cacao"` pour la version officielle, `"ebene"` pour l'ancienne version noir et or).
- `css/styles.css` : styles, basés sur 3 couleurs (`--c-dark`, `--c-light`, `--c-accent`).
- `css/motion-plus.css` et `js/motion-plus.js` : animations, désactivées si le visiteur préfère moins d'animations.

## Voir le site en local

Ouvrir le dossier avec un petit serveur, par exemple :

```
npx serve .
```

## En ligne

Hébergé sur Netlify, relié à ce dépôt : chaque modification poussée sur `main` est publiée automatiquement.

- Version officielle (cacao, choix de la cliente) : https://maestriaci.netlify.app, depuis `main`
- Ancienne version noir et or : https://ebene--maestriaci.netlify.app, depuis la branche `ebene`
- L'ancienne adresse https://cacao--maestriaci.netlify.app (branche `cacao`) affiche aussi la version cacao, pour les liens déjà envoyés.

Les branches `ebene` et `cacao` doivent rester identiques à `main` : après chaque mise à jour, pousser aussi `git push origin main:ebene main:cacao`. On ne la modifie jamais séparément. La palette est choisie d'après l'adresse du site (`js/data.js`).

Le site n'est pas référencé par les moteurs de recherche (`netlify.toml` et `robots.txt`) tant qu'il est en validation.
