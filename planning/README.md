# Planning du projet marketplace

Objectif : le site en ligne le **samedi 19 décembre** avec les 18 fonctionnalités indispensables, puis les options pendant une **semaine supplémentaire** (dates annoncées plus tard).

## Qui fait quoi

| Membre | Nom | Rôle | Sa fiche |
| --- | --- | --- | --- |
| Membre 1 | Romaric | Orchestrateur : base commune, accueil, contact, base de données, relecture et fusion | [romaric.md](romaric.md) |
| Membre 2 | Anthonix | Catalogue et fiche produit | [anthonix.md](anthonix.md) |
| Membre 3 | Cédric | Panier, commande, confirmation, annonces | [cedric.md](cedric.md) |
| Membre 4 | Marc | Connexion, mon compte, boutiques | [marc.md](marc.md) |
| Membre 5 | Sarah | Espace vendeur | [sarah.md](sarah.md) |


La maquette de toutes les pages : https://ulrichromaricw.github.io/marketplace-ecommerce/maquette/

Ouvre ta fiche chaque matin : elle dit exactement quoi faire ce jour-là, dans l'ordre.

## Le calendrier

| Période | Ce qu'on fait | Rendez-vous |
| --- | --- | --- |
| Lun 7 – Mar 8 déc. | Installation et PR d'entraînement | Mardi soir : tout le monde a fait sa PR d'entraînement |
| Mer 9 – Sam 12 déc. | Les premières fonctionnalités | Dimanche 13 : point d'équipe de 30 min |
| Lun 14 – Jeu 17 déc. | Les fonctionnalités restantes | Mardi 15 : le cycle des commandes est disponible |
| Ven 18 – Sam 19 déc. | Tests croisés et corrections | Samedi 19 : version 1 en ligne |
| Semaine supplémentaire | Les options (dates annoncées plus tard) | Fin de semaine : version 2 en ligne |

## Le cycle, pour chaque fonctionnalité

Une fonctionnalité = une branche = une pull request. Dans les fiches, « suis le cycle » renvoie à ces 8 étapes.

1. **Récupérer la dernière version** : dans GitHub Desktop, « Current branch » doit indiquer `main`, puis Fetch origin, puis Pull origin s'il apparaît.
2. **Créer sa branche** : Current branch, New branch, le nom donné dans ta fiche, base `main`, Create branch, puis Publish branch.
3. **Coder** : Repository, Open in Visual Studio Code. Ne touche qu'à tes fichiers (listés dans ta fiche).
4. **Tester** : clic droit sur ta page, Open with Live Server, puis vérifie le test écrit dans ta fiche.
5. **Commit** : dans GitHub Desktop, écris un résumé court en bas à gauche (exemple : `ajout : affichage du catalogue`), puis Commit. Un commit par petit morceau qui marche.
6. **Push** : clique sur Push origin.
7. **Pull request** : Create Pull Request, puis dans la description écris `Closes #` suivi du numéro de la tâche, puis Create pull request. Préviens le groupe.
8. **Fusion** : Romaric relit et fusionne. Reviens sur `main`, Pull origin, et passe à la suite.

## Les règles

- **Chaque soir à 21 h**, deux lignes dans le groupe : ce que j'ai fini, ce qui me bloque.
- **Rattrapage** : une tâche pas finie le jour prévu passe « en retard ». Le lendemain, on la termine **avant** de commencer la tâche du jour.
- **Bloqué plus de 30 minutes** : capture d'écran dans le groupe, avec le jour et l'étape où ça coince.
- **Chacun ses fichiers.** Pour changer `style.css`, `main.js` ou `storage.js`, on demande d'abord à Romaric.
- **Push au moins une fois par jour de travail**, pour ne rien perdre.
- **On comprend tout ce qu'on envoie** : à la soutenance, chacun explique son propre code.
