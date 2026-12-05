# CITADELLE Banque

Application locale de gestion des comptes fictifs du Hub CITADELLE.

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

## Déployer sur Netlify

Créez un site relié à ce dépôt et définissez son répertoire de package sur `apps/banque` en conservant le répertoire de base à la racine du dépôt. Le fichier `netlify.toml` du package construit les fichiers statiques et publie le résultat dans `dist/netlify/banque`. Pour les liens vers les autres applications, configurez les variables `NEXT_PUBLIC_HUB_URL`, `NEXT_PUBLIC_VOYAGES_URL`, `NEXT_PUBLIC_DECLARATION_URL` et `NEXT_PUBLIC_PAY_URL` dans les paramètres de build du site.
