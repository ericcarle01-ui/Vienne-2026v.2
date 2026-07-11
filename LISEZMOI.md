# Vienne 2026 — version corrigée

## Fichiers

- `index.html` — l'application (autonome : Leaflet et les polices sont intégrés au fichier)
- `sw.js` — cache hors ligne (page + tuiles déjà consultées)
- `manifest.webmanifest` — icône et mode plein écran

Les trois fichiers doivent rester **dans le même dossier**.

## Mise en ligne

Déposer les trois fichiers à la racine d'un dépôt GitHub Pages (ex. `theHistory74/vienne2026`),
puis ouvrir l'adresse `https://thehistory74.github.io/vienne2026/` sur l'iPhone.

**Important :** le cache hors ligne et la géolocalisation ne fonctionnent qu'en `https`.
Ouvrir le fichier depuis l'app Fichiers ou depuis un courriel (`file://`) désactive
la mémorisation des favoris et « Autour de moi ».

Sur l'iPhone : *Partager → Sur l'écran d'accueil* pour obtenir l'icône et le plein écran.

## Ce qui a été corrigé

1. **Ligne de lieu cassée** — la grille à 4 colonnes recevait 5 enfants ; le bouton `×` tombait
   sur une deuxième rangée et « M'y rendre » était écrasé. Les trois actions sont maintenant
   regroupées dans un bloc `.acts` qui passe sous le texte en portrait.
2. **Bandes grises sur la carte** — ajout de `map.invalidateSize()` sur `resize`,
   `orientationchange`, `visualViewport` et retour d'arrière-plan.
3. **Marqueurs de position empilés** — un seul marqueur, réutilisé, avec cercle de précision.
4. **Onglet « Autour de moi » figé** — rendu immédiat avant la demande de géolocalisation ;
   messages d'erreur distincts selon refus ou échec.
5. **Losanges pivotés** — le contenu des badges est contre-pivoté.
6. **Défilement piégé par la carte** — sur écran tactile, la carte démarre verrouillée
   (« Toucher pour activer »), et un bouton permet de la reverrouiller.
7. **Journées** — les étapes renvoient à des lieux explicites, plus à un appariement flou de
   noms ; les épingles sont numérotées et reliées par un tracé en pointillé.
8. **Hors ligne** — plus aucune dépendance à unpkg ni à Google Fonts ; les tuiles consultées
   sont conservées (plafond : 1200).
9. Zones sûres (encoche) en portrait et en paysage, cibles tactiles à 44 px, unités `svh`,
   échappement HTML des textes, `overflow-x` maîtrisé (vérifié de 320 px à 812 px).
