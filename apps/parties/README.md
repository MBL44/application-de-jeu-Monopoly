# MONOPOLY Parties

L'application Parties crée des salons privés ou publics pour 2 à 6 joueurs, avec pseudonymes, codes d'invitation, places IA, options de partie rapide/asynchrone, spectateurs, chat et reprise après déconnexion.

## Démarrer

À la racine du dépôt, installez la dépendance WebSocket et lancez le serveur :

```sh
npm install
npm run start:parties
```

Ouvrez `http://127.0.0.1:4173`. Les parties sont enregistrées dans `.runtime/multiplayer-state.json`; les identifiants de reprise restent dans le stockage local du navigateur qui a rejoint le salon. Une déconnexion conserve le siège pendant cinq minutes.

## Limites du prototype

Le serveur synchronise et persiste l'état, mais une partie des règles et mutations est encore initiée par les applications du navigateur. Ce n'est pas un serveur de jeu anti-triche et il ne doit pas être exposé sur Internet. Les notifications push, récompenses de profil, FranceConnect-Monopoly et minuteurs distincts pour les achats, enchères et loyers ne sont pas implémentés.
