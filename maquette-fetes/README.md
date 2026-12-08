# Maquette : thèmes des fêtes

La même maquette que `maquette/`, avec des thèmes qui changent selon les fêtes, sans changer le design.

- Ouvrir `Themes.html` pour voir tous les thèmes, ou `index.html` pour l'accueil.
- Le bouton « Thème » en bas à droite permet de passer d'un thème à l'autre sur n'importe quelle page. Le choix est gardé d'une page à l'autre.
- « Automatique » choisit le thème selon la date du jour.
- On peut aussi forcer un thème dans l'adresse : `index.html?theme=noel`.

## Ce qu'un thème change, et ce qu'il ne change pas

| Change | Ne change jamais |
| --- | --- |
| La couleur des boutons et des liens (`--accent`) | L'effet verre |
| Les teintes du halo de fond (`--halo-1`, `--halo-2`, `--halo-3`) | La mise en page |
| Un bandeau avec le message et le code promo de la fête | La police et les espaces |
| Une seule décoration légère (neige, confettis, cœurs, étoiles) | Le contenu des pages |

Les petites touches en plus :

- **Noël** : bonnet de Noël sur le logo et sur le titre de chaque page, guirlande lumineuse qui clignote sous le bandeau, neige posée sur la grande photo de l'accueil, flocons.
- **Nouvel An** : chapeau de fête doré sur le logo et les titres, guirlande dorée, confettis.
- **Saint-Valentin, Fête nationale, Ramadan et Tabaski** : un petit signe à côté du logo (cœur, étoile, croissant).

Tout est fait en CSS, sans image à télécharger. Les animations se coupent toutes seules si le téléphone demande moins d'animations.

## Les thèmes

| Thème | Période | Code promo |
| --- | --- | --- |
| Noël | 1er – 26 décembre | NOEL10 |
| Nouvel An | 27 décembre – 3 janvier | BONNEANNEE |
| Fête de la Jeunesse | 5 – 11 février | JEUNESSE |
| Saint-Valentin | 12 – 14 février | LOVE14 |
| Fête nationale | 15 – 20 mai | 20MAI |
| Ramadan et Tabaski | dates à saisir chaque année dans `theme.js` (`DATES_AID`) | FETE |
| Rentrée scolaire | 25 août – 10 septembre | RENTREE |

## Pour le vrai site

1. Dans nos pages, toujours écrire les couleurs avec les variables : `color: var(--accent)`, jamais `#0F766E` en dur. Sinon le thème ne s'applique pas.
2. `themes.css` et `theme.js` iront dans `css/` et `js/` du site, chargés dans le `<head>` de chaque page.
3. Le sélecteur de thème sert seulement à la démo : on le retire du vrai site.
