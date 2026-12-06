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

- `js/data.js` : contenus partagés, coordonnées (provisoires) et palette (`palette: "ebene"` pour la version officielle noir et or, `"cacao"` pour l'alternative).
- `css/styles.css` : styles, basés sur 3 couleurs (`--c-dark`, `--c-light`, `--c-accent`).
- `css/motion-plus.css` et `js/motion-plus.js` : animations, désactivées si le visiteur préfère moins d'animations.

## Voir le site en local

Ouvrir le dossier avec un petit serveur, par exemple :

```
npx serve .
```

## En ligne

Hébergé sur Netlify : https://maestriaci.netlify.app (version cacao : https://cacao--maestriaci.netlify.app).
