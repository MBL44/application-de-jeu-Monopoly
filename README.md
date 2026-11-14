# MONOPOLY Hub et applications

Prototype web en français comprenant le Hub, le plateau et les applications MONOPOLY Banque, Voyages, Déclaration, Pay et Parties.

## Lancer le prototype local

Node.js 18 ou plus récent et npm.

À la racine du dépôt :

```sh
npm install
npm start
```

Ouvrez `http://127.0.0.1:4173`. Pour ouvrir directement une application, utilisez `npm run start:banque`, `npm run start:voyages`, `npm run start:declaration`, `npm run start:pay` ou `npm run start:parties`. Chaque commande sert l'application sur cette même adresse et ce même port; arrêtez le serveur en cours avant d'en démarrer une autre.

Les parties multijoueur utilisent WebSocket, un code d'invitation et un fichier de persistance local dans `.runtime/`. Pour permettre l'accès depuis un réseau local, lancez le serveur avec `HOST=0.0.0.0` et `PORT=4173` (par exemple `$env:HOST="0.0.0.0"; npm start` dans PowerShell), puis partagez l'adresse réseau de l'hôte. N'exposez pas le prototype sur Internet : les règles sont encore validées en partie côté navigateur et le serveur n'est pas une autorité anti-triche.

Les autres données sont enregistrées dans le stockage local du navigateur et les données de partie sont séparées par identifiant de partie. Les sessions de reprise sont liées au navigateur qui a rejoint la partie.

## Fondation de déploiement Vercel

Le dépôt inclut une application Next.js App Router, des routes API serverless pour les salons et parties, une persistance MongoDB Atlas et un cron de maintenance. Démarrez cette version avec `npm run dev` et compilez-la avec `npm run build`. Copiez `.env.example` vers `.env.local` pour le développement; ne renseignez jamais les secrets dans le dépôt.

Configurez dans chaque environnement Vercel `MONGODB_URI`, `MONGODB_DB`, `SESSION_SECRET` (au moins 32 caractères), `SESSION_COOKIE_DOMAIN` (par exemple `.exemple.fr`) et `CRON_SECRET`. Utilisez des identifiants Atlas distincts pour Preview et Production. Les déploiements qui partagent les sessions doivent utiliser le même `SESSION_SECRET` et le même domaine parent. Le cron `/api/cron/maintenance` s'exécute chaque minute.

La synchronisation serverless utilise des requêtes HTTP de polling plutôt qu'une connexion WebSocket persistante. À ce stade, le dépôt contient la fondation API/Next.js, mais les interfaces historiques ne sont pas encore toutes portées en pages React/Next.js ni isolées dans un projet Vercel par application. Le serveur local et son WebSocket restent disponibles pendant cette migration; ce dépôt n'est donc pas encore le déploiement modulaire final décrit dans le cahier des charges.

## Applications autonomes

- [MONOPOLY Banque](apps/banque/README.md) — comptes de jeu, épargne, suivi des paiements et historique exportable.
- [MONOPOLY Voyages](apps/voyages/README.md) — séjours, portefeuille immobilier, loyers, constructions, hypothèques, négociations et enchères.
- [Déclaration de monopole](apps/declaration/README.md) — formulaire guidé, brouillons, statuts et historique local des dossiers.
- [MONOPOLY Pay](apps/pay/README.md) — paiements fictifs comptants ou échelonnés pour les propriétés.
- [MONOPOLY Parties](apps/parties/README.md) — salons privés/publics, pseudonymes, spectateurs, reprise, chat et synchronisation prototype.

Toutes les fonctions sont des simulations. Aucun compte distant, service administratif, fournisseur de voyages ou moyen de paiement n'est connecté; aucun argent réel n'est utilisé. Les notifications push, FranceConnect-Monopoly, récompenses de profil et minuteurs dédiés aux actions achat/enchère/loyer ne sont pas inclus dans ce prototype.
