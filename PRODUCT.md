# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Un étudiant en prépa / concours, francophone, qui révise beaucoup d'heures par semaine (plusieurs dizaines). Il l'utilise sur son MacBook surtout, mais aussi sur téléphone et iPad. Il travaille seul, souvent longtemps d'affilée, et cherche de la discipline sans s'ennuyer.

## Product Purpose
Kōro est une app de concentration pour les révisions : Pomodoro, chrono, minuteur, sieste, horloge, ambiances sonores. Elle transforme le temps de travail en progression visible (jardin d'arbres, historique, statistiques semaine/mois, compagnon animal qui grandit) et protège la session en bloquant apps et notifications sur Mac. Réussite : l'étudiant enchaîne ses sessions, voit ses heures s'accumuler et revient chaque jour.

## Positioning
Un seul outil qui réunit le minuteur, la mise à l'abri des distractions (blocage réel d'apps sur Mac), la récompense visuelle façon Forest et un compagnon qui grandit chaque semaine, calibré pour la charge d'une prépa.

## Operating Context
- Longues journées de révision, sessions de 25 à 90 min, pauses courtes.
- Mac : app installée via Claude (capability desktop : fichiers, commandes, notifications, barre des menus). Blocage d'apps par `osascript quit`, notifications via deux Raccourcis macOS créés par l'utilisateur.
- Téléphone et iPad : même page dans le navigateur ou l'app Claude, sans blocage système.
- Pendant les pauses : onglet divertissement (liens légaux vers mangas et animés).

## Capabilities and Constraints
- Fichier HTML unique publié comme artefact Claude. CSP : polices Google Fonts seulement, pas d'images ni d'audio distants ; sons synthétisés en Web Audio ; données en localStorage (préfixe `pomo.`).
- 7 langues : français (défaut), anglais, italien, arabe (RTL), russe, chinois, japonais.
- Seuils calibrés prépa : compagnon par semaine (bébé < 5 h, jeune 5–15 h, adulte 15–30 h, légendaire ≥ 30 h) ; niveaux du jardin sur le total (0, 10, 50, 150, 400, 1000 h).
- Divertissement : uniquement des liens vers des plateformes officielles (MANGA Plus, K Manga, Webtoon, Piccoma, Crunchyroll). Pas de sites pirates (refusé : anime-sama), pas de scans ni d'épisodes intégrés.
- Fond personnalisable par image importée par l'utilisateur.

## Brand Commitments
- Nom : Kōro (choisi par l'utilisateur).
- Base noir et blanc demandée dès le départ ; le fond s'accorde au son d'ambiance choisi ; les styles changent l'horloge (police, animation, forme du minuteur), pas le fond.
- Ton : tutoiement, phrases courtes, encourageant sans être niais.

## Evidence on Hand
Aucune donnée réelle d'usage. Ne pas inventer de sessions, d'avis ou de chiffres ; les écrans vides montrent un état vide honnête.

## Product Principles
1. La session d'abord : le minuteur reste l'écran le plus calme et le plus lisible.
2. Chaque minute travaillée se voit quelque part (arbre, barre, compagnon).
3. Les distractions sont tenues à distance pendant le travail et permises pendant la pause.
4. Rien d'illégal ni de trompeur : liens officiels, limites techniques dites franchement.

## Accessibility & Inclusion
Langue arabe en RTL. Respect de prefers-reduced-motion. Cibles tactiles ≥ 44 px pour téléphone et iPad.
