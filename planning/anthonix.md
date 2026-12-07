# Anthonix · Membre 2 · Catalogue et fiche produit

**Tes pages** : Catalogue, Fiche produit. Dans la maquette : [Catalogue](https://ulrichromaricw.github.io/marketplace-ecommerce/maquette/Catalogue.html) et [Fiche produit](https://ulrichromaricw.github.io/marketplace-ecommerce/maquette/Produit.html).

**Tes fichiers** : `catalogue.html`, `produit.html`, `js/catalogue.js`, `js/produit.js`, `css/catalogue.css`.

**Le cycle** en 8 étapes et les règles sont dans [README.md](README.md).

---

## Semaine 1

### Jour 1 · Lundi 7 décembre (ce soir)
1. Crée ton compte sur github.com (bouton Sign up).
2. Envoie ton pseudo GitHub à Romaric sur WhatsApp.
3. Télécharge **GitHub Desktop** sur desktop.github.com et installe-le. Si le site ne charge pas, passe sur les données mobiles le temps du téléchargement.
4. Ouvre GitHub Desktop et clique sur **Sign in to GitHub.com** pour te connecter.

### Jour 2 · Mardi 8 décembre
1. Accepte l'invitation au dépôt (mail de GitHub ou github.com/notifications, bouton Accept invitation).
2. Installe **VS Code** (code.visualstudio.com), puis l'extension **Live Server** (icône des 4 carrés, cherche Live Server, Install).
3. Dans GitHub Desktop : File, Clone repository, onglet GitHub.com, `marketplace-ecommerce`, Clone.
4. Repository, Open in Visual Studio Code. Clic droit sur `maquette/index.html`, Open with Live Server : regarde tes deux pages en détail.
5. **PR d'entraînement** : suis le cycle avec la branche `docs/anthonix`. Ajoute dans `README.md` la ligne `- Membre 2 : Anthonix, catalogue et fiche produit`, puis commit, push et PR.
6. 21 h : tes deux lignes dans le groupe.

### Jour 3 · Mercredi 9 décembre · F01 Affichage du catalogue (tâche #4)
1. Lis `CONTRAT.md` (Romaric le publie ce matin) : ce sont les noms exacts des champs des produits.
2. Suis le cycle avec la branche `feature/F01-catalogue`.
3. Dans `js/catalogue.js`, lis les produits avec `lire('produits')` et affiche une carte par produit `actif` : photo, nom de la boutique, nom, prix.
4. Dans `catalogue.html`, mets la grille comme sur la maquette (classe `grid`).
5. **Test** : le catalogue montre tous les produits actifs, chacun avec le nom de sa boutique.

### Jour 4 · Jeudi 10 décembre · fin de F01, début de F02
1. Termine F01, puis commit, push et PR avec `Closes #4`.
2. Suis le cycle avec la branche `feature/F02-recherche` (tâche #5).
3. Ajoute la barre de recherche : la liste se filtre pendant la saisie.
4. Ajoute les onglets **Tout / Produits / Boutiques** au-dessus des résultats (option E09).

### Jour 5 · Vendredi 11 décembre · F02, puis F03 Filtres et tri (tâche #6)
1. **Test F02** : en tapant « robe », seuls les produits qui contiennent « robe » restent ; l'onglet Boutiques montre les boutiques. Puis PR avec `Closes #5`.
2. Suis le cycle avec la branche `feature/F03-filtres`.
3. Ajoute les onglets de catégories (option E08) : un onglet par catégorie qui a au moins un produit actif.
4. Ajoute les filtres prix minimum et maximum, boutique, et le tri (prix croissant, décroissant, nouveautés).

### Jour 6 · Samedi 12 décembre · fin de F03 et rattrapage
1. **Test F03** : choisir « Mode » puis « Prix croissant » donne les produits de mode du moins cher au plus cher. Puis PR avec `Closes #6`.
2. Termine tout ce qui est en retard.

### Jour 7 · Dimanche 13 décembre · point d'équipe
1. Point d'équipe de 30 minutes : montre F01, F02 et F03.
2. Rattrapage si besoin.

## Semaine 2

### Jour 8 · Lundi 14 décembre · F04 Fiche produit (tâche #7)
1. Suis le cycle avec la branche `feature/F04-fiche`.
2. Dans `js/produit.js`, lis l'`id` dans l'adresse (`produit.html?id=p12`) et affiche le bon produit.
3. Ajoute le prix barré et le badge, **seulement si** `prixAvant` est plus grand que `prix`, le lien « Voir la boutique » et le bouton Favori (option E10).
4. **Test** : `produit.html?id=p12` affiche bien le produit p12.

### Jour 9 · Mardi 15 décembre · fin de F04
1. Sélecteur de taille **seulement si** `tailles` n'est pas vide ; l'ajout au panier attend qu'une taille soit choisie (option E11).
2. Galerie de miniatures **seulement si** `photos` contient plus d'une image (option E12).
3. PR avec `Closes #7`.

### Jour 10 · Mercredi 16 décembre · F05 Ajout au panier (tâche #8)
1. Suis le cycle avec la branche `feature/F05-panier`. Cédric t'aide pour le lien avec son panier.
2. Bouton Ajouter sur les cartes et sur la fiche ; le compteur du panier dans l'en-tête se met à jour.
3. Le bouton devient **− 1 +** dès que le produit est au panier, redevient Ajouter à 0 et ne dépasse pas le `stock` (option E07).

### Jour 11 · Jeudi 17 décembre · fin de F05
1. **Test** : ajouter 2 produits fait passer le compteur de l'en-tête à 2, même après rechargement de la page.
2. PR avec `Closes #8`, puis rattrapage.

### Jour 12 · Vendredi 18 décembre · tests croisés
1. Teste les pages de **Cédric** (panier, commande, confirmation) en suivant les tests écrits dans ses tâches.
2. Pour chaque bug : une nouvelle tâche sur GitHub (onglet Issues, New issue), avec une capture d'écran.

### Jour 13 · Samedi 19 décembre · version 1
1. Corrige les bugs trouvés sur tes pages, avant midi.
2. Romaric met le site en ligne.

## Semaine supplémentaire (dates annoncées plus tard)

| Jour | Ce que tu fais |
| --- | --- |
| Jours 1 et 2 | Aperçu rapide (E13) : une fenêtre par-dessus le catalogue, sur écran d'ordinateur seulement |
| Jours 3 et 4 | Variantes de couleur (E14) : des pastilles qui changent la photo, seulement si `couleurs` n'est pas vide |
| Jour 5 | Compléter le look (E15) : les produits qui partagent le même `look` |
| Jour 6 | Affichage des ventes flash (E28) avec `prixActuel()` et `tempsRestant()`, fournis par Romaric |
| Jour 7 | Tests et corrections |
