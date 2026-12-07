# Romaric · Membre 1 · Orchestrateur

**Tes pages** : Accueil, Contact. Dans la maquette : [Accueil](https://ulrichromaricw.github.io/marketplace-ecommerce/maquette/index.html), [Contact](https://ulrichromaricw.github.io/marketplace-ecommerce/maquette/Contact.html).

**Tes fichiers** : `index.html`, `contact.html`, `css/style.css`, `css/responsive.css`, `js/main.js`, `js/storage.js`, `data/`, `CONTRAT.md`, `bd/`.

**Chaque jour** : relire et fusionner les pull requests le matin, lire les deux lignes de chacun à 21 h.

---

## Semaine 1

### Jour 1 · Lundi 7 décembre
1. Fusionne les pull requests #1, #2 et #3, dans cet ordre.
2. Envoie le message au groupe avec le lien de ce dossier `planning`.
3. Dès qu'un pseudo arrive : Settings, Collaborators, Add people.

### Jour 2 · Mardi 8 décembre
1. Attribue les tâches : onglet Issues, filtre par étiquette « Membre 2 » à « Membre 5 », Assign.
2. Relis et fusionne les PR d'entraînement.
3. `css/style.css` : les couleurs, la police et les classes verre de la maquette (E01), le pied de page (E03) et la barre d'onglets du téléphone (E05).

### Jour 3 · Mercredi 9 décembre (avant 10 h)
1. **Contrat de données (E00)** : `data/produits.json` (20 produits) et `data/boutiques.json` (5 boutiques) avec tous les champs, une fonction de lecture par clé dans `storage.js`, et `CONTRAT.md`.
2. Fusionne-le et préviens le groupe : « Lisez CONTRAT.md avant de coder ».
3. Le grand bandeau de l'accueil (E02).

### Jours 4 à 6 · Jeudi 10 au samedi 12 décembre
1. Chaque matin : relis et fusionne. Jeudi soir, vérifie que la connexion de Marc (F11) est bien fusionnée.
2. La base de données : les tables jeudi, les jointures vendredi.
3. Samedi : vérifie le site en ligne et note les retards de chacun.

### Jour 7 · Dimanche 13 décembre · point d'équipe
1. 30 minutes : chacun montre ce qu'il a fusionné (5 minutes par personne).
2. Les retards passent en tête de la semaine suivante.

## Semaine 2

### Jours 8 et 9 · Lundi 14 et mardi 15 décembre · le cycle des commandes (E29)
1. `js/commandes.js` : `changerStatut()`, qui refuse tout passage interdit et remplit `historique`.
2. `soldeVendeur()`, pour le portefeuille.
3. Fusionne mardi au plus tard et explique aux autres quelle fonction appeler.

### Jours 10 et 11 · Mercredi 16 et jeudi 17 décembre
1. L'apparition en fondu des sections (E04) et les écrans de bienvenue (E06).
2. Relis et fusionne chaque matin.

### Jour 12 · Vendredi 18 décembre
1. Teste le site entier, sur téléphone et sur ordinateur.
2. Classe les bugs trouvés par les tests croisés.

### Jour 13 · Samedi 19 décembre · version 1
1. Fusionne les dernières corrections avant 14 h.
2. Onglet Releases, Draft a new release, `v1.0`.
3. Annonce dans le groupe que la version 1 est en ligne.

## Semaine supplémentaire (dates annoncées plus tard)

| Jour | Ce que tu fais |
| --- | --- |
| Jour 1 | Module des litiges (E30) : `ouvrirLitige()` et `resoudreLitige()` |
| Jour 2 | Logique des ventes flash (E28) : `prixActuel()` et `tempsRestant()` |
| Jour 3 | Sections de l'accueil (E31) : plus vendus, nouveautés, pour vous |
| Jours 4 et 5 | Vitrine portant (E32) |
| Jour 6 | Statuts des boutiques (E33) |
| Jour 7 | Tests, puis release `v2.0` |
