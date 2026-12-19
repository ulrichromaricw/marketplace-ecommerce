# Contrat de données

**À lire avant de coder.** Ce fichier donne le nom exact de chaque information du site. Tout le monde écrit les mêmes noms, sinon les pages ne se comprennent pas entre elles.

> Dans un vrai site, ce contrat serait le schéma de la base de données (les tables et leurs colonnes). Ici, il n'y a pas de serveur : les données sont dans le dossier `data/`, puis dans la mémoire du navigateur, et on y accède uniquement avec les fonctions de `js/storage.js`.

## 1. Les règles

1. **On lit et on écrit les données uniquement avec `js/storage.js`.** Jamais `localStorage` directement dans vos pages.
2. **Les noms s'écrivent exactement comme ici**, accents et majuscules compris : `prixAvant`, pas `prix_avant` ni `prixavant`.
3. **Les éléments sont reliés par leur `id`** : un produit dit à quelle boutique il appartient (`boutiqueId`), une boutique dit qui est son vendeur (`vendeurId`).
4. **Les prix sont des nombres entiers, en FCFA**, sans espace ni « FCFA » : `22400`. Pour l'affichage, `formaterPrix(22400)` donne « 22 400 FCFA ».

## 2. Un produit (`data/produits.json`, 100 produits)

| Nom | Type | Ce que c'est | Exemple |
| --- | --- | --- | --- |
| `id` | texte | Numéro unique, de `p001` à `p100` | `"p001"` |
| `nom` | texte | Nom affiché | `"Montre connectée sport"` |
| `prix` | nombre | **Le prix à payer**, en FCFA | `22400` |
| `prixAvant` | nombre ou `null` | L'ancien prix, si le produit est en promo ; sinon `null` | `28000` |
| `categorie` | texte | Une des 5 catégories (voir plus bas) | `"Électronique"` |
| `boutiqueId` | texte | L'`id` de la boutique qui le vend | `"b02"` |
| `image` | texte | Chemin de la photo | `"assets/images/p001.jpg"` |
| `description` | texte | Une ou deux phrases | `"Montre étanche avec suivi du sommeil…"` |
| `stock` | nombre | Quantité disponible ; `0` = rupture de stock | `18` |
| `note` | nombre | Note des clients, de 0 à 5 | `4.5` |

**Promo :** un produit est en promo quand `prixAvant` n'est pas `null`. On affiche alors `prixAvant` barré à côté de `prix`. Le pourcentage de réduction se calcule ainsi : `Math.round((1 - prix / prixAvant) * 100)`. Pour p001, ça donne 20 %.

**Les 5 catégories**, à écrire exactement ainsi (liste `CATEGORIES` dans `storage.js`) :
`Mode`, `Électronique`, `Beauté`, `Maison`, `Sport`.

## 3. Une boutique (`data/boutiques.json`, 5 boutiques)

| Nom | Type | Ce que c'est | Exemple |
| --- | --- | --- | --- |
| `id` | texte | Numéro unique, `b01` à `b05` (les nouvelles boutiques ont un `id` créé par `genererId('b')`) | `"b01"` |
| `nom` | texte | Nom de la boutique | `"NumériCam"` |
| `description` | texte | Ce qu'elle vend | `"Téléphones, ordinateurs et accessoires…"` |
| `logo` | texte | Chemin du logo | `"assets/images/b01.png"` |
| `ville` | texte | Ville de la boutique | `"Douala"` |
| `vendeurId` | texte | L'`id` de l'utilisateur qui la possède | `"u01"` |

## 4. Un utilisateur (`data/utilisateurs.json`, 7 utilisateurs)

| Nom | Type | Ce que c'est | Exemple |
| --- | --- | --- | --- |
| `id` | texte | Numéro unique, `u01` à `u07` (les nouveaux comptes ont un `id` créé par `genererId('u')`) | `"u01"` |
| `nom` | texte | Prénom et nom | `"Paul Mbarga"` |
| `email` | texte | Sert à se connecter | `"paul.mbarga@example.com"` |
| `motDePasse` | texte | Mot de passe | `"test1234"` |
| `role` | texte | `"vendeur"` ou `"client"` | `"vendeur"` |

**Comptes de test** (mot de passe `test1234` pour tous) : 5 vendeurs, de `u01` à `u05`, un par boutique, et 2 clients, `u06` Marie Essomba (`marie.essomba@example.com`) et `u07` Kevin Tchoua.

> Le mot de passe est écrit en clair : c'est acceptable pour une démonstration sans serveur, jamais dans un vrai site.

## 5. Comment les éléments sont reliés

```
utilisateur (u01) ──possède──> boutique (b01, vendeurId: "u01") ──vend──> produits (boutiqueId: "b01")
```

Exemple : le produit `p001` a `boutiqueId: "b02"`, donc il est vendu par la boutique **Sono & Loisirs**, dont le `vendeurId` est `"u02"`, c'est-à-dire **Clarisse Ngo**.

```js
const produit = getProduit('p001');
const boutique = getBoutique(produit.boutiqueId);     // Sono & Loisirs
const vendeur = getUtilisateur(boutique.vendeurId);   // Clarisse Ngo
```

## 6. Ce qui est rangé dans la mémoire du navigateur

| Clé | Contenu | Forme |
| --- | --- | --- |
| `produits` | Tous les produits | liste de produits (section 2) |
| `boutiques` | Toutes les boutiques | liste de boutiques (section 3) |
| `utilisateurs` | Tous les utilisateurs | liste d'utilisateurs (section 4) |
| `panier` | Le panier en cours | liste de lignes : `{ produitId: "p011", quantite: 2 }` |
| `session` | La personne connectée | `{ utilisateurId: "u06" }`, absente si personne n'est connecté |
| `commandes` | Les commandes passées | liste vide au départ ; la forme d'une commande sera ajoutée ici avec le suivi des commandes |

Le panier ne garde que l'`id` du produit et la quantité. Le nom, la photo et le prix se retrouvent avec `getProduit(produitId)`.

## 7. Les fonctions de `storage.js`

| Fonction | Ce qu'elle fait |
| --- | --- |
| `initDonnees()` | Au premier lancement, copie les fichiers `data/` dans la mémoire du navigateur. À appeler une fois au chargement de chaque page. |
| `lire(cle)` / `ecrire(cle, valeur)` | Lit ou enregistre une des clés de la section 6. |
| `getProduit(id)` / `getBoutique(id)` / `getUtilisateur(id)` | Retrouve un élément par son `id`. |
| `prixActuel(produit)` | Le prix à payer (le champ `prix`). |
| `formaterPrix(montant)` | `22400` → « 22 400 FCFA ». |
| `lireParametre(nom)` | Lit la fin de l'adresse : `produit.html?id=p012` → `lireParametre('id')` vaut `"p012"`. |
| `genererId(prefixe)` | Crée un `id` unique pour un nouvel élément. |
| `getUtilisateurConnecte()` / `setUtilisateurConnecte(id)` / `deconnecter()` | La personne connectée. |
| `getPanier()`, `ajouterAuPanier(produitId, quantite)`, `modifierQuantite(produitId, quantite)`, `retirerDuPanier(produitId)`, `viderPanier()`, `compterArticles()` | Le panier. |

## 8. Ce qui n'existe pas (encore)

- **Les photos** : les chemins `assets/images/p001.jpg`… sont prévus, mais le dossier est encore vide. Les photos viendront plus tard (Canva).
- **Pas de champ `actif`** : tous les produits sont affichés.
- **Pas de champs `tailles`, `photos` (galerie), `zonesLivraison`** : ils servent à des options prévues pour la semaine supplémentaire. S'ils sont ajoutés, ce contrat sera mis à jour d'abord.
- **Le canevas demandait 20 produits** : le projet en contient 100, pour que le catalogue, la recherche et les filtres soient plus réalistes.

**Une donnée manque ou un nom vous gêne ?** On ne change pas un nom dans son coin : on le demande à Romaric, qui met à jour ce contrat, puis chacun suit.
