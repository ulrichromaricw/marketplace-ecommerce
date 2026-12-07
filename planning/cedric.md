# Cédric · Membre 3 · Panier et commande

**Tes pages** : Panier, Commande, Confirmation, et en semaine supplémentaire Annonces. Dans la maquette : [Panier](https://ulrichromaricw.github.io/marketplace-ecommerce/maquette/Panier.html), [Commande](https://ulrichromaricw.github.io/marketplace-ecommerce/maquette/Commande.html), [Confirmation](https://ulrichromaricw.github.io/marketplace-ecommerce/maquette/Confirmation.html), [Annonces](https://ulrichromaricw.github.io/marketplace-ecommerce/maquette/Annonces.html).

**Tes fichiers** : `panier.html`, `commande.html`, `confirmation.html`, `js/panier.js`, `js/commande.js`, `css/panier.css`.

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
5. **PR d'entraînement** : suis le cycle avec la branche `docs/cedric`. Ajoute dans `README.md` la ligne `- Membre 3 : Cédric, panier et commande`, puis commit, push et PR.
6. 21 h : tes deux lignes dans le groupe.

### Jour 3 · Mercredi 9 décembre · F06 Gestion du panier (tâche #9)
1. Lis `CONTRAT.md` (Romaric le publie ce matin) : la forme exacte d'une ligne de panier et d'une commande.
2. Suis le cycle avec la branche `feature/F06-panier`.
3. Dans `js/panier.js`, lis le panier et affiche les articles **groupés par boutique**, avec photo, nom, détail (taille, couleur) et prix.
4. Ajoute les boutons − et +, Retirer et Vider le panier.

### Jour 4 · Jeudi 10 décembre · fin de F06
1. Ajoute le récapitulatif : sous-total et total, recalculés à chaque changement.
2. **Test** : changer une quantité met à jour la ligne et le total, et le panier reste le même après rechargement de la page.
3. PR avec `Closes #9`.

### Jour 5 · Vendredi 11 décembre · F08 Formulaire de commande (tâche #11)
1. Suis le cycle avec la branche `feature/F08-commande`.
2. Dans `commande.html`, les champs nom, téléphone, ville, quartier, tous obligatoires.
3. Dans `js/commande.js`, un message d'erreur sous chaque champ mal rempli (exemple : « Indiquez un numéro à 9 chiffres »).
4. Frais de livraison par région (option E16) : le tarif est lu dans `zonesLivraison` de la boutique ; une région absente utilise le tarif par défaut.

### Jour 6 · Samedi 12 décembre · fin de F08 et rattrapage
1. **Test** : envoyer le formulaire vide affiche une erreur sous chaque champ ; changer de région change les frais et le total.
2. PR avec `Closes #11`, puis termine ce qui est en retard.

### Jour 7 · Dimanche 13 décembre · point d'équipe
1. Point d'équipe de 30 minutes : montre le panier et le formulaire.
2. Rattrapage si besoin.

## Semaine 2

### Jour 8 · Lundi 14 décembre · F09 Validation de la commande (tâche #12)
1. Suis le cycle avec la branche `feature/F09-validation`.
2. Choix du paiement, MTN Mobile Money ou Orange Money (simulé), et récapitulatif : articles, livraison, total à payer (option E17).
3. Au clic sur Payer, enregistre la commande avec le statut `payee` et un numéro `WF-2026-0001`, `WF-2026-0002`…, puis vide le panier.

### Jour 9 · Mardi 15 décembre · fin de F09
1. `confirmation.html` affiche le numéro, le montant et « Payée · argent bloqué ».
2. **Test** : après paiement, la commande apparaît dans le stockage avec le statut `payee`, et le panier est vide.
3. PR avec `Closes #12`.

### Jour 10 · Mercredi 16 décembre · aide sur le panier
1. Aide Anthonix à relier son bouton Ajouter (F05) à ton panier : vous utilisez la même fonction d'ajout.
2. Rattrapage si besoin.

### Jour 11 · Jeudi 17 décembre · « Commande reçue et correcte »
1. Suis le cycle avec la branche `feature/commande-recue`.
2. Dans `js/commande.js`, écris `confirmerReception(idCommande)`, qui appelle `changerStatut(idCommande, 'terminee')` (fonction de Romaric, disponible depuis mardi).
3. Donne la fonction à Marc : il place le bouton dans le détail d'une commande, dans « Mon compte ».

### Jour 12 · Vendredi 18 décembre · tests croisés
1. Teste les pages de **Marc** (connexion, mon compte, boutiques) en suivant les tests écrits dans ses tâches.
2. Pour chaque bug : une nouvelle tâche sur GitHub (onglet Issues, New issue), avec une capture d'écran.

### Jour 13 · Samedi 19 décembre · version 1
1. Corrige les bugs trouvés sur tes pages, avant midi.
2. Romaric met le site en ligne.

## Semaine supplémentaire (dates annoncées plus tard)

| Jour | Ce que tu fais |
| --- | --- |
| Jours 1 et 2 | Code promo F20 (tâche #23) et cartes promo (E18) : −10 % si le client n'a encore aucune commande |
| Jours 3 à 5 | Petites annonces (E19) : nouvelle page `annonces.html` et `js/annonces.js`, publier exige d'être vendeur connecté |
| Jour 6 | Formulaire « Signaler un problème » (E30) avec `ouvrirLitige()`, fourni par Romaric |
| Jour 7 | Tests et corrections |
