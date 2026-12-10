# Écran 7 : vue en cartes

**Objectif** : parcourir ses articles en grille de cartes, regroupés et triés comme Roland le choisit.
**Parcours** : Mes articles (écran 1) ou Articles gardés (écran 2) → commutateur [Cartes] → vue en cartes ; [Liste] → retour à la vue en liste.
**Wireframe** : aucun (« Pas encore de wireframe », docs/04-conception/5-wireframes.md). Cette fiche s'appuie sur 5-wireframes.md (écran 7), le cahier des charges (story 6) et composants.md.
**Gabarit** : Liste par thème (composants.md), variante en grille (à confirmer).

## Contenu, de haut en bas
1. Lien d'évitement « Aller au contenu »
2. Header : nom « Veille » (sans logo), sélecteur de thème, Liens de menu, Adresse de l'utilisateur et bouton icône « Se déconnecter » avec infobulle (décision du 4 décembre 2026) ; Bouton Menu en mobile
3. Titre h1 de la page d'origine (« Mes articles » ou « Articles gardés »)
4. Commutateur Liste / Cartes, « Cartes » choisi (aria-selected)
5. Réglages :
   - « Regrouper par » : Thème, Étiquette, Aucun
   - « Trier par » : date récente d'abord, date ancienne d'abord, source de A à Z, titre de A à Z
   - composant des réglages : à définir (Liste déroulante native, hypothèse)
6. Groupes :
   - Par thème : un bloc par thème (nom, nombre d'articles, « Tout voir »)
   - Par étiquette : Puces d'étiquette avec leur nombre pour filtrer, un bloc par étiquette ; un article à plusieurs étiquettes apparaît dans chaque groupe
7. Carte d'article (cartes) en grille : image du flux relayée par l'application, ou zone avec l'émoticône du thème (décision du 5 décembre 2026), titre, source, Date de publication, Émoticône de thème avec infobulle, Puces d'étiquette dans leur couleur (décision du 4 décembre 2026), Bouton Garder
8. Pied de page

## États à maquetter
- Regroupé par thème ; regroupé par étiquette ; sans regroupement.
- Carte sans image (ou image qui ne se charge pas) : zone de même format que l'image, fond `muted`, émoticône du thème en grand au centre, masquée au lecteur d'écran ; toutes les cartes gardent la même structure (décision du 5 décembre 2026).
- Carte gardée : Bouton Garder en état « Gardé ».
- Chargement, état vide, erreur : reprendre ceux des écrans 1 et 2 (hypothèse).

## Desktop et mobile
- Point intermédiaire (768 px) et desktop (1024 px, `conventions-code.md` §4) : la vue sort de la colonne de 720 px (largeur maximale à définir) ; 2 colonnes dès 768 px, 3 dès 1024 px, 4 dès 1280 px, donc 4 à 1440 px (décision du 5 décembre 2026, style-guide.md §5).
- Mobile (375 px) : une colonne, marges `espace-4`, écart entre cartes `espace-6` ; regroupé par étiquette ou sans regroupement : nom du thème en texte après l'émoticône, sur sa propre ligne sous la source et la date, coupé par « … » (largeur maximale à définir) ; regroupé par thème : émoticône seule, le titre du bloc porte le nom (décision du 4 décembre 2026).
- Le choix de vue, de regroupement et de tri est mémorisé dans le navigateur (décision du 2 décembre 2026).
- Thèmes clair et sombre : mêmes états, mêmes libellés.

## Tokens à appliquer (style-guide.md, version 6)
- Alertes (décision du 4 décembre 2026) : croix de fermeture en haut à droite (bouton fantôme ✕ de 32 px, zone sensible de 44 px sur mobile, « Fermer le message »), sauf sur le récapitulatif d'erreurs et les messages « en cours » ; après fermeture, le focus revient à l'élément qui a déclenché le message s'il existe encore, sinon au titre principal de la page ; une alerte qui reçoit le focus ne montre l'anneau qu'après une navigation au clavier (décision du 4 décembre 2026).
- Commutateur : onglets « Liste » et « Cartes » (Tabs, variante line) ; vue choisie : texte `foreground` et trait sous l'onglet (aria-selected), pas la couleur seule.
- Carte : carte shadcn (`card`, `border`, `rayon-xl`, `ombre-sm`), intérieur `espace-6`.
- Titre d'article plus visible que l'image (règle de la version 1, à reprendre dans style-guide.md). Image : 16:9 dans la maquette (à confirmer), décorative (texte alternatif vide), relayée par l'application (décision du 5 décembre 2026).
- Focus : bordure `ring` et `anneau` plein de 2 px en `foreground`, décalé de 2 px (décision du 4 décembre 2026).

## Données
Préférences d'affichage stockées dans le navigateur, pas dans la base (docs/decisions.md, 2 décembre 2026). Aucune donnée saisie.
