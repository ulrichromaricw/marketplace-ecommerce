# Sarah · Membre 5 · Espace vendeur

**Tes pages** : Créer ma boutique, Tableau de bord vendeur, Formulaire produit. Dans la maquette : [Créer ma boutique](https://ulrichromaricw.github.io/marketplace-ecommerce/maquette/CreerBoutique.html), [Tableau de bord](https://ulrichromaricw.github.io/marketplace-ecommerce/maquette/Vendeur.html), [Formulaire produit](https://ulrichromaricw.github.io/marketplace-ecommerce/maquette/ProduitForm.html).

**Tes fichiers** : `creer-boutique.html`, `vendeur.html`, `produit-form.html`, `js/vendeur.js`, `js/produit-form.js`, `css/vendeur.css`.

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
4. Repository, Open in Visual Studio Code. Clic droit sur `maquette/index.html`, Open with Live Server : regarde tes pages en détail.
5. **PR d'entraînement** : suis le cycle avec la branche `docs/sarah`. Ajoute dans `README.md` la ligne `- Membre 5 : Sarah, espace vendeur`, puis commit, push et PR.
6. 21 h : tes deux lignes dans le groupe.

### Jour 3 · Mercredi 9 décembre · F13 Créer sa boutique (tâche #16)
1. Lis `CONTRAT.md` (Romaric le publie ce matin) : les champs d'une boutique, dont `zonesLivraison`.
2. Suis le cycle avec la branche `feature/F13-boutique`.
3. Dans `creer-boutique.html`, les trois blocs de la maquette : votre boutique (nom, description, catégorie, ville), logo et bannière, zones de livraison.
4. La connexion de Marc arrive jeudi soir : en attendant, fais comme si l'utilisateur `u1` était connecté.

### Jour 4 · Jeudi 10 décembre · fin de F13
1. Ajouter ou retirer une région de livraison (prix et délai).
2. Au clic sur « Créer ma boutique », enregistre la boutique et ouvre `vendeur.html`.
3. **Test** : la boutique créée apparaît dans la liste des boutiques avec ses zones de livraison.
4. PR avec `Closes #16`.

### Jour 5 · Vendredi 11 décembre · F14 Tableau de bord vendeur (tâche #17)
1. Suis le cycle avec la branche `feature/F14-tableau`.
2. Dans `vendeur.html`, les compteurs (option E26) : produits actifs, en rupture (stock à 0), valeur du stock.
3. La liste « Mes produits » de la boutique, avec le stock de chacun.

### Jour 6 · Samedi 12 décembre · fin de F14 et rattrapage
1. **Test** : mettre le stock d'un produit à 0 fait augmenter « en rupture » de 1.
2. PR avec `Closes #17`, puis termine ce qui est en retard.

### Jour 7 · Dimanche 13 décembre · point d'équipe
1. Point d'équipe de 30 minutes : montre la création de boutique et le tableau de bord.
2. Rattrapage si besoin.

## Semaine 2

### Jour 8 · Lundi 14 décembre · F15 Gestion des produits (tâche #18)
1. Suis le cycle avec la branche `feature/F15-produits`.
2. `produit-form.html` : photos, nom, description, catégorie, prix, ancien prix (optionnel), stock, tailles, couleurs, look, comme sur la maquette.
3. Ajouter un produit l'enregistre ; `produit-form.html?id=p12` ouvre le produit pour le modifier.

### Jour 9 · Mardi 15 décembre · fin de F15
1. Le menu ⋯ de chaque produit (option E26) : Modifier, Changer le stock, Désactiver (le produit sort du catalogue), Supprimer.
2. **Test** : un produit désactivé n'apparaît plus dans le catalogue d'Anthonix.
3. PR avec `Closes #18`.

### Jour 10 · Mercredi 16 décembre · F16 Commandes reçues (tâche #19)
1. Suis le cycle avec la branche `feature/F16-commandes`.
2. Le tableau des commandes reçues par la boutique : numéro, client, montant, statut.
3. Les boutons Confirmer, Marquer expédiée et Marquer livrée appellent `changerStatut()` (fonction de Romaric, disponible depuis mardi).

### Jour 11 · Jeudi 17 décembre · fin de F16
1. **Test** : cliquer sur Confirmer puis Marquer expédiée fait passer la commande dans l'onglet En transit du client.
2. PR avec `Closes #19`, puis rattrapage.

### Jour 12 · Vendredi 18 décembre · tests croisés
1. Teste les pages d'**Anthonix** (catalogue, fiche produit) en suivant les tests écrits dans ses tâches.
2. Pour chaque bug : une nouvelle tâche sur GitHub (onglet Issues, New issue), avec une capture d'écran.

### Jour 13 · Samedi 19 décembre · version 1
1. Corrige les bugs trouvés sur tes pages, avant midi.
2. Romaric met le site en ligne.

## Semaine supplémentaire (dates annoncées plus tard)

| Jour | Ce que tu fais |
| --- | --- |
| Jours 1 et 2 | Portefeuille du vendeur (E27) : solde disponible et solde bloqué, calculés par `soldeVendeur()` de Romaric |
| Jours 3 et 4 | Création des ventes flash (E28) dans le formulaire produit : prix flash, quantité, durée de 1 h à 24 h |
| Jours 5 et 6 | Résolution des litiges (E30) : rembourser ou proposer un arrangement, avec `resoudreLitige()` de Romaric |
| Jour 7 | Tests et corrections |
