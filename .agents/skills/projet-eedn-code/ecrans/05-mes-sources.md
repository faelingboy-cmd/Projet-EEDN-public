# Écran 5 : mes sources

**Objectif** : voir ses sources par thème et retirer celles qui ne servent plus.
**Parcours** : menu principal → Mes sources → [Retirer] ou cases + [Retirer la sélection] → fenêtre de confirmation → [Retirer la source] → Mes sources mis à jour.
**Wireframe** : docs/04-conception/wireframes/wireframes-story-2-retirer-une-source.pdf (écrans 01 à 08).
**Gabarit** : Liste par thème (composants.md), Fenêtre de confirmation au-dessus.

## Contenu, de haut en bas
1. Lien d'évitement « Aller au contenu »
2. Header : nom « Veille » (sans logo), sélecteur de thème, Liens de menu (Mes sources en page actuelle), Adresse de l'utilisateur et bouton icône « Se déconnecter » avec infobulle (décision du 4 décembre 2026) ; Bouton Menu en mobile
3. Titre h1 : « Mes sources » ; liens « Ajouter une source » et « Importer mon fichier OPML »
4. Barre de sélection : « Aucune source sélectionnée » ou « [n] sources sélectionnées », bouton principal « Retirer la sélection ([n]) »
5. Liste de sources par thème :
   - Sélecteur d'émoticône du thème (« Changer l'émoticône du thème [nom] ») (décision du 4 décembre 2026), Titre h2 du thème avec le nombre de sources, Case à cocher « Tout sélectionner dans [thème] »
   - Ligne de source : Case à cocher, nom, adresse, Puces d'étiquette, État de source (« Répond » / « Ne répond pas »), bouton secondaire « Retirer »
6. Pied de page

## États à maquetter
- **01 Normal** : aucune sélection ; « Retirer la sélection » indisponible mais atteignable (aria-disabled).
- **02 Sources sélectionnées** : lignes cochées sur fond `muted`, adresse en `foreground`, « [n] sources sélectionnées » annoncé, bouton « Retirer la sélection ([n]) ».
- **03 Aucune sélection** : sous la barre, « Sélectionnez au moins une source à retirer. » ; focus sur le message.
- **04 Confirmation, une source** : Fenêtre de confirmation « Retirer la source « [nom] » ? », « Les articles non gardés de cette source seront supprimés. Vos articles gardés restent disponibles dans Articles gardés. Cette action est définitive. », boutons « Retirer la source » et « Ne pas retirer » ; Échap ferme ; focus sur le titre à l'ouverture, retour au bouton d'origine à la fermeture.
- **05 Confirmation, plusieurs sources** : « Retirer [n] sources ? », liste des sources, mêmes conséquences, bouton « Retirer les [n] sources ».
- **06 Service indisponible** : Bandeau d'erreur « Le service est momentanément indisponible. Aucune source n'a été retirée : réessayez dans quelques minutes. », sélection conservée.
- **07 Sources retirées** : Bandeau de succès « [n] sources retirées. Leurs articles gardés restent dans Articles gardés. » ; il reçoit le focus.
- **Changer l'émoticône d'un thème** (décision du 4 décembre 2026, état proposé, sans wireframe) : sélecteur emoji-picker-element ouvert sous le bouton (recherche, couleur de peau, catégories, grille, favoris ; décision du 5 décembre 2026) ; le choix s'applique tout de suite et est annoncé (role=status) « Émoticône du thème « [nom] » modifiée. » ; Échap ferme et rend le focus au bouton.
- **08 Aucune source** : État vide « Vous n'avez encore aucune source. », actions « Ajouter une source » et « Importer mon fichier OPML ».

## Desktop et mobile
- Desktop (1440 px) : une ligne par source ; barre de sélection sur une ligne ; « Tout sélectionner » à droite du titre du thème ; fenêtre centrée.
- Mobile (375 px) : marges `espace-4` ; un bloc par source, « Retirer » sous les informations, aligné à droite ; barre : nombre puis bouton ; « Tout sélectionner » sous le titre ; fenêtre en pleine largeur moins les marges `espace-4`, boutons empilés pleine largeur.
- Cases à cocher et boutons : hauteur `hauteur-controle` : 36 px sur desktop, 44 px sur mobile (décision du 4 décembre 2026, style-guide.md §5).
- Thèmes clair et sombre : mêmes états, mêmes libellés.

## Tokens à appliquer (style-guide.md, version 6)
- Alertes (décision du 4 décembre 2026) : croix de fermeture en haut à droite (bouton fantôme ✕ de 32 px, zone sensible de 44 px sur mobile, « Fermer le message »), sauf sur le récapitulatif d'erreurs et les messages « en cours » ; après fermeture, le focus revient à l'élément qui a déclenché le message s'il existe encore, sinon au titre principal de la page ; une alerte qui reçoit le focus ne montre l'anneau qu'après une navigation au clavier (décision du 4 décembre 2026).
- Titres : `titre-page` (h1), `titre-section` (thème) ; titre de la fenêtre : 1,125rem `graisse-forte` (Alert Dialog) ; « Retirer la source » en bouton destructif, « Ne pas retirer » en bouton contour ; mobile : boutons empilés, action en haut.
- Ligne cochée : fond `muted` ; adresse en `foreground`, jamais `muted-foreground` sur `muted` (style-guide.md §3, décision du 4 décembre 2026).
- État de source : « Répond » icône validation et texte `foreground` ; « Ne répond pas » icône erreur et texte `destructive`.
- Bouton indisponible : opacité 50 %, reste atteignable (aria-disabled).
- Alerte de succès : alerte de succès (vert) avec icône validation. Fenêtre : bordure `border`, `voile` derrière, bouton « Retirer la source » destructif.
- Focus : bordure `ring` et `anneau` plein de 2 px en `foreground`, décalé de 2 px (décision du 4 décembre 2026).

## Données
Retirer une source supprime ses articles non gardés ; les articles gardés restent (décision du 1er décembre 2026, docs/decisions.md). Pas de donnée personnelle saisie sur cet écran.
