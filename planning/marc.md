# Marc · Membre 4 · Comptes et boutiques

**Tes pages** : Connexion, Mon compte, Boutiques, Page d'une boutique. Dans la maquette : [Connexion](https://ulrichromaricw.github.io/marketplace-ecommerce/maquette/Connexion.html), [Mon compte](https://ulrichromaricw.github.io/marketplace-ecommerce/maquette/Compte.html), [Boutiques](https://ulrichromaricw.github.io/marketplace-ecommerce/maquette/Boutiques.html), [Page d'une boutique](https://ulrichromaricw.github.io/marketplace-ecommerce/maquette/Boutique.html).

**Tes fichiers** : `connexion.html`, `compte.html`, `boutiques.html`, `boutique.html`, `js/auth.js`, `js/compte.js`, `js/boutiques.js`, `css/compte.css`.

**Le cycle** en 8 étapes et les règles sont dans [README.md](README.md).

**Important :** Cédric et Sarah ont besoin de ta connexion (F11) pour avancer. Elle doit être fusionnée **jeudi 10 au soir**.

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
5. **PR d'entraînement** : suis le cycle avec la branche `docs/marc`. Ajoute dans `README.md` la ligne `- Membre 4 : Marc, comptes et boutiques`, puis commit, push et PR.
6. 21 h : tes deux lignes dans le groupe.

### Jour 3 · Mercredi 9 décembre · F11 Inscription et connexion (tâche #14)
1. Lis `CONTRAT.md` (Romaric le publie ce matin) : les champs d'un utilisateur et la clé `session`.
2. Suis le cycle avec la branche `feature/F11-connexion`.
3. Dans `connexion.html`, les deux onglets Connexion et Inscription, comme sur la maquette.
4. Dans `js/auth.js`, l'inscription enregistre l'utilisateur ; la connexion vérifie l'email et le mot de passe, puis remplit `session`.
5. Règles du mot de passe affichées en direct (option E20) : 8 caractères, une majuscule, une minuscule, un chiffre, chacune cochée quand elle est respectée.

### Jour 4 · Jeudi 10 décembre · fin de F11 (PR ce soir)
1. « Se souvenir de moi » : coché, la session reste après fermeture du navigateur ; décoché, elle s'efface (option E21).
2. « Mot de passe oublié ? » affiche un message de confirmation (simulé).
3. Ajoute dans `js/auth.js` une fonction `utilisateurConnecte()` que les autres pourront appeler.
4. **Test** : s'inscrire, se déconnecter, se reconnecter ; un mauvais mot de passe affiche une erreur.
5. **PR ce soir** avec `Closes #14`, et préviens le groupe que `utilisateurConnecte()` est disponible.

### Jour 5 · Vendredi 11 décembre · F12 Mon compte (tâche #15)
1. Suis le cycle avec la branche `feature/F12-compte`.
2. Dans `compte.html`, le menu (Mes commandes, Mes favoris, Mes informations, Ouvrir ma boutique, Se déconnecter).
3. Mes commandes en onglets **En attente / En transit / Livrées / Litiges**, lus depuis le `statut` de chaque commande, avec un badge de nombre (option E22).

### Jour 6 · Samedi 12 décembre · fin de F12 et rattrapage
1. **Test** : une commande au statut `expediee` apparaît dans l'onglet En transit.
2. PR avec `Closes #15`, puis termine ce qui est en retard.

### Jour 7 · Dimanche 13 décembre · point d'équipe
1. Point d'équipe de 30 minutes : montre la connexion et Mon compte.
2. Rattrapage si besoin.

## Semaine 2

### Jour 8 · Lundi 14 décembre · F17 Boutiques publiques (tâche #20)
1. Suis le cycle avec la branche `feature/F17-boutiques`.
2. `boutiques.html` : une carte par boutique (bannière, logo, nom, ville, catégorie).
3. Badges **Vérifiée** et **Sponsorisée**, seulement si `verifiee` ou `sponsorisee` vaut vrai (option E24).

### Jour 9 · Mardi 15 décembre · fin de F17
1. `boutique.html?id=b3` : la page d'une boutique, avec ses produits et ses zones de livraison.
2. **Test** : cliquer sur une boutique ouvre sa page, avec seulement ses produits.
3. PR avec `Closes #20`.

### Jour 10 · Mercredi 16 décembre · F18 Accès protégé (tâche #21)
1. Suis le cycle avec la branche `feature/F18-acces`.
2. Sans connexion, ouvrir `compte.html`, `vendeur.html`, `creer-boutique.html` ou `produit-form.html` renvoie vers `connexion.html`.
3. **Test** : déconnecté, l'adresse `vendeur.html` mène à la connexion. PR avec `Closes #21`.

### Jour 11 · Jeudi 17 décembre · le bouton de réception
1. Place dans le détail d'une commande livrée le bouton **« Commande reçue et correcte »**, qui appelle `confirmerReception()` de Cédric.
2. **Test** : après le clic, la commande passe dans l'onglet Livrées avec le statut Terminée.
3. PR, puis rattrapage.

### Jour 12 · Vendredi 18 décembre · tests croisés
1. Teste les pages de **Sarah** (créer ma boutique, tableau de bord, formulaire produit) en suivant les tests écrits dans ses tâches.
2. Pour chaque bug : une nouvelle tâche sur GitHub (onglet Issues, New issue), avec une capture d'écran.

### Jour 13 · Samedi 19 décembre · version 1
1. Corrige les bugs trouvés sur tes pages, avant midi.
2. Romaric met le site en ligne.

## Semaine supplémentaire (dates annoncées plus tard)

| Jour | Ce que tu fais |
| --- | --- |
| Jours 1 et 2 | Suivi de commande en frise (E23) : une étape par entrée de `historique` |
| Jours 3 et 4 | Recherche de boutiques F25 (tâche #28) avec filtres catégorie et ville (E25) |
| Jours 5 et 6 | Onglet Litiges de Mon compte (E30), qui lit le litige de chaque commande |
| Jour 7 | Tests et corrections |
