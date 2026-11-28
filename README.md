# Playlist UI

Interface Angular 19 pour https://github.com/wiemtaleb/playlist-api.

## Lancer

1. Démarrer l'API (voir le README du backend), sur http://localhost:8080
2. `npm install`
3. `npx ng serve`, puis ouvrir http://localhost:4200

L'adresse de l'API est dans `src/environments/environment.development.ts` (local) et `src/environments/environment.ts` (production).

## Fonctionnalités

- Liste, création et suppression de playlists ; démarrage rapide (création, remplissage par genre, mélange, lecture)
- Détail : ajout et retrait de titres, réordonnancement par glisser-déposer, choix du mode de mélange
- Recommandations avec score et raisons, ajout en un clic
- Export JSON, M3U et CSV
- Barre de lecture globale (précédent, pause, suivant, arrêt), visible sur toutes les pages

## Build

`npx ng build` : fichiers générés dans `dist/`.
