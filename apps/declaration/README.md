# Déclaration de propriété

Application locale de signalement et de suivi de situations fictives dans une partie CITADELLE.

## Démarrer

Depuis la racine du dépôt :

```sh
npm run start:declaration
```

Ouvrez l'adresse affichée. Créez d'abord une partie dans CITADELLE Banque pour choisir un joueur concerné.

## Fonctionnalités

- Parcours guidé en cinq étapes pour choisir le déclarant, le marché, le joueur visé, les faits et les pièces justificatives.
- Brouillon local, reprise et complément d'un dossier à compléter; seules les métadonnées des pièces sont conservées.
- Référence, date, statuts de démonstration et historique des changements générés localement.
- Limitation à une déclaration par joueur visé et par tour de plateau.

Le service n'a aucune fonction administrative réelle et ne transmet aucun dossier à un tiers.

## Déployer sur Netlify

Créez un site relié à ce dépôt et définissez son répertoire de package sur `apps/declaration` en conservant le répertoire de base à la racine du dépôt. Le fichier `netlify.toml` du package construit les fichiers statiques et publie le résultat dans `dist/netlify/declaration`. Pour les liens vers les autres applications, configurez les variables `NEXT_PUBLIC_HUB_URL`, `NEXT_PUBLIC_BANQUE_URL`, `NEXT_PUBLIC_VOYAGES_URL` et `NEXT_PUBLIC_PAY_URL` dans les paramètres de build du site.
