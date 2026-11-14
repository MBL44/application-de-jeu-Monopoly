# MONOPOLY Banque

Application locale de gestion des comptes fictifs du Hub MONOPOLY.

## Démarrer

Depuis la racine du dépôt :

```sh
npm run start:banque
```

Ouvrez l'adresse affichée dans le terminal. Node.js est le seul prérequis; aucune dépendance externe n'est utilisée.

## Fonctionnalités

- Création d'une partie de 2 à 6 joueurs et définition du capital de départ.
- Compte courant, Livret A fictif et épargne projets avec progression vers un objectif.
- Virements entre ses comptes, entre joueurs et vers ou depuis la Banque.
- Carte fictive verrouillable, paiements limités à 3 000 M par mois, recherche et export CSV de l'historique.
- Annulation de la dernière opération, y compris les opérations de propriétés ou de réservation prises en charge.
- Sauvegarde locale partagée avec les autres applications du prototype.

Tous les montants sont des unités de jeu. Aucun moyen de paiement ni argent réel n'est utilisé.
