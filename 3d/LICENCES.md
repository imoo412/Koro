# Licences des éléments 3D (koro-forest.js)

Aucun modèle, aucune texture et aucune image téléchargés. Sapins, branches, herbe, rochers, maisons du village, terrain, brume, pollen et images d'ambiance sont **générés en code** dans `koro-forest.js` : ils appartiennent au projet Kōro.

| Élément | Origine | Licence |
|---|---|---|
| `koro-forest.js` | écrit pour Kōro | propriété du projet |
| three.js 0.170 (+ `Sky.js`, `BufferGeometryUtils.js`) | cdn.jsdelivr.net/npm/three | MIT : usage commercial autorisé |
| pdf-lib 1.17.1 (export PDF des cours) | cdn.jsdelivr.net/npm/pdf-lib | MIT : usage commercial autorisé |
| pdf.js 4.10 (lecture des cours) | cdn.jsdelivr.net/npm/pdfjs-dist | Apache 2.0 : usage commercial autorisé |
| GSAP 3.13.0 + ScrollTrigger (site) | cdn.jsdelivr.net/npm/gsap | Licence GSAP standard, gratuite même pour un produit payant (depuis la 3.13) |

Pour tout futur modèle ou toute texture : noter ici le fichier, sa source, son auteur et sa licence (CC0 ou licence commerciale achetée uniquement).

## Scènes d'ambiance (src/3d/koro-scenes.js)
Café, cheminée, bureau, chambre, hublot, train, fond marin, aurore, bol chantant, nébuleuse, dunes, mer, mer rose, neige :
tout est généré en code (formes, textures dessinées sur canvas, lumière). Aucune photo, aucun modèle, aucune texture téléchargée.
Seule dépendance : three.js 0.170 (MIT), déjà listé.

## Ambiances « Lieux » (app/sons/*.mp3)

Les 8 ambiances ont été fabriquées le 18/12/2026 avec earshot :
- de nouvelles prises calculées à partir d'enregistrements du domaine public ;
- trois d'entre elles (forêt sous la pluie, lac au matin, orage) combinent plusieurs enregistrements.

Licence : libres d'usage, y compris commercial, sans attribution obligatoire.

Format : boucles de 45 s, MP3 96 kbit/s, volume harmonisé à -24 LUFS.

## Sons ajoutés en v56 (21/12/2026)
Six nouveaux lieux dans `app/sons/`, faits avec earshot à partir d'enregistrements du domaine public, libres d'usage (y compris commercial) sans mention obligatoire. 45 s chacun, normalisés à -24 LUFS, MP3 96 kb/s :
`ruisseau.mp3` (stream/brook), `vent-arbres.mp3` (wind/trees), `pluie-tente.mp3` (rain/tent), `pluie-tole.mp3` (rain/tin_roof), `nuit-tropicale.mp3` (jungle/night), `sous-l-eau.mp3` (underwater/deep).
