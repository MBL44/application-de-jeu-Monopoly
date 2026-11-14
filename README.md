# MONOPOLY Hub et applications

Prototype web local en français comprenant un Hub de partie ainsi que trois applications autonomes : MONOPOLY Banque, MONOPOLY Voyages et Déclaration de monopole. Le Hub ajoute également un plateau de jeu, les propriétés, MONOPOLY Pay et une vue d'administration de démonstration.

## Prérequis

Node.js 16 ou plus récent. Aucune dépendance externe ni installation (`npm install`) n'est nécessaire.

## Lancer le prototype

À la racine du dépôt :

```sh
npm start
```

Ouvrez `http://127.0.0.1:4173`. Pour lancer directement une application autonome, utilisez `npm run start:banque`, `npm run start:voyages`, `npm run start:declaration` ou `npm run start:pay`. Chaque commande sert l'application sur cette même adresse et ce même port; arrêtez le serveur en cours avant d'en démarrer une autre. Le serveur lit les fichiers du dépôt sans les modifier.

Les applications utilisent le stockage local du navigateur. Les comptes de la Banque sont partagés avec Voyages, Déclaration et le Hub quand ils sont ouverts depuis la même origine. Pour repartir de zéro, effacez les données locales du site ou utilisez le bouton de nouvelle partie dans Banque.

## Applications autonomes

- [MONOPOLY Banque](apps/banque/README.md) — comptes de jeu, épargne, suivi des paiements et historique exportable.
- [MONOPOLY Voyages](apps/voyages/README.md) — séjours, portefeuille immobilier, loyers, constructions, hypothèques, négociations et enchères.
- [Déclaration de monopole](apps/declaration/README.md) — formulaire guidé, brouillons, statuts et historique local des dossiers.
- [MONOPOLY Pay](apps/pay/README.md) — paiements fictifs comptants ou échelonnés pour les propriétés.

Toutes les fonctions sont des simulations. Aucun compte distant, service administratif, fournisseur de voyages ou moyen de paiement n'est connecté; aucun argent réel n'est utilisé.
