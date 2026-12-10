# Écran 6 : mes articles filtrés sur une source

**Objectif** : voir les articles d'une seule source.
**Parcours** : « Voir la source » (message de doublon, écran 4) ou clic sur le nom d'une source → Mes articles : [nom de la source] → [Retirer le filtre] → Mes articles (écran 1).
**Wireframe** : docs/04-conception/wireframes/wireframes-story-2-ajouter-une-source.pdf (écran 11).
**Gabarit** : Liste par thème (composants.md).

## Contenu, de haut en bas
1. Lien d'évitement « Aller au contenu »
2. Header : nom « Veille » (sans logo), sélecteur de thème, Liens de menu, Adresse de l'utilisateur et bouton icône « Se déconnecter » avec infobulle (décision du 4 décembre 2026) ; Bouton Menu en mobile
3. Titre h1 : « Mes articles : [nom de la source] » ; il reçoit le focus à l'arrivée
4. Filtre actif : « Source : [nom] », bouton « Retirer le filtre » (nom accessible « Retirer le filtre Source : [nom] »)
5. Liste d'articles par thème : articles de la source regroupés sous leur thème, Carte d'article avec Bouton Garder (voir l'écran 1, « Garder un article »)
6. Pied de page

## États à maquetter
- **11 Normal** : articles de la source.
- Chargement, fin de liste, échec et service indisponible : non dessinés pour cet écran ; reprendre les états de l'écran 1 (hypothèse).
- Source sans article : non dessiné ; message à définir.

## Desktop et mobile
- Desktop (1440 px) : comme l'écran 1.
- Mobile (375 px) : cartes en une colonne, Bouton Garder pleine largeur (PDF) ; marges `espace-4`.
- Thèmes clair et sombre : mêmes états, mêmes libellés.

## Tokens à appliquer (style-guide.md, version 6)
- Alertes (décision du 4 décembre 2026) : croix de fermeture en haut à droite (bouton fantôme ✕ de 32 px, zone sensible de 44 px sur mobile, « Fermer le message »), sauf sur le récapitulatif d'erreurs et les messages « en cours » ; après fermeture, le focus revient à l'élément qui a déclenché le message s'il existe encore, sinon au titre principal de la page ; une alerte qui reçoit le focus ne montre l'anneau qu'après une navigation au clavier (décision du 4 décembre 2026).
- Comme l'écran 1. Bouton « Retirer le filtre » : bouton fantôme, icône ✕ (`icone`), taille `hauteur-controle`.

## Données
Titre de page : « Mes articles : [nom de la source] – Veille » (PDF, §8). Aucune donnée saisie.
