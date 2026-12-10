# Écran 1 : mes articles

**Objectif** : parcourir les nouveaux articles de toutes les sources, regroupés par thème, et garder ceux qui comptent.
**Parcours** : Se connecter (C1) ou menu principal → Mes articles → titre d'un article → site d'origine (nouvel onglet) ; [Garder] sur la carte → article gardé, sans quitter la page.
**Wireframe** : docs/04-conception/wireframes/wireframes-story-3-liste-unique.pdf (écrans 01 à 08) ; geste « Garder » : wireframes-story-4-garder-un-article.pdf (écrans 01 à 09).
**Gabarit** : Liste par thème (composants.md).

## Contenu, de haut en bas
1. Lien d'évitement « Aller au contenu »
2. Header : nom « Veille » (sans logo), sélecteur de thème, Liens de menu (Mes articles en page actuelle, Articles gardés, Mes sources, Ajouter une source, Importer mon fichier OPML), Adresse de l'utilisateur et bouton icône « Se déconnecter » avec infobulle (décision du 4 décembre 2026) ; Bouton Menu en mobile
3. Titre h1 : « Mes articles », Texte secondaire avec le nombre de nouveaux articles « [n] »
4. Bandeau d'information permanent (ne reçoit pas le focus) : « Les articles que vous avez vus et non gardés sont supprimés à votre prochaine visite. « Garder » conserve un article avec le thème et les étiquettes de sa source. »
5. Commutateur Liste / Cartes (vers l'écran 7 ; pas encore dessiné)
6. Liste d'articles par thème :
   - Titre h2 du thème, précédé de son émoticône (décision du 4 décembre 2026), avec le nombre d'articles
   - Carte d'article (liste) : Lien d'article (titre h3, nouvel onglet), nom de la source, Date de publication, Bouton Garder
   - Message de statut de chargement, Fin de liste
7. Pied de page

## États à maquetter (story 3)
- **01 Normal** : articles par thème, du plus récent au plus ancien.
- **02 Chargement de la suite** : Emplacements de chargement (masqués au lecteur d'écran), Message de statut « Chargement d'articles… ».
- **03 Fin de la liste** : « Vous avez vu tous les nouveaux articles. », lien « Revenir en haut de la liste ».
- **04 Sources en erreur** : Bandeau d'information « [n] sources ne répondent pas : [noms]. Leurs nouveaux articles ne peuvent pas être affichés. », lien « Voir mes sources ».
- **05 Aucun nouvel article** : État vide « Aucun nouvel article pour le moment. Revenez plus tard, ou ajoutez des sources pour élargir votre veille. », actions « Voir mes articles gardés » et « Ajouter une source ».
- **06 Aucune source** : État vide « Vous n'avez encore aucune source. », actions « Ajouter une source » et « Importer mon fichier OPML ». C'est aussi l'arrivée après « Créer mon compte » (C2).
- **07 Service indisponible** : Bandeau d'erreur « Impossible de charger vos articles : le service est momentanément indisponible. Réessayez dans quelques minutes. », bouton « Réessayer » ; il reçoit le focus. Titre de page préfixé « Erreur : ».
- **08 Échec de la suite** : en bas de la liste, « Le chargement des articles suivants a échoué. Les articles déjà affichés restent disponibles. », bouton « Réessayer ».

## Garder un article (carte d'article, story 4)
Valable aussi sur les écrans 2 et 6.
- **Non gardé** : Bouton Garder, signet vide, libellé « Garder » (nom accessible « Garder l'article « [titre] » »).
- **Gardé en un clic** : un seul clic, sans fenêtre. Bouton Garder en état « Gardé » (bouton plein `primary`, signet plein), Émoticône de thème (nom en texte masqué et en infobulle) et Puces d'étiquette de la source, dans leur couleur (décision du 4 décembre 2026). Message de statut dans la carte « Article gardé dans « [thème] », avec les étiquettes de la source. » ; focus sur « Modifier le classement ». Boutons « Modifier le classement » (bouton secondaire) et « Retirer des articles gardés » (bouton lien).
- **Modifier le classement** : Panneau « Modifier le classement » sous l'article. Thème prérempli (Sélecteur d'émoticône et Liste avec recherche et création, « Créer le thème » avec une émoticône tirée au hasard), étiquettes préremplies (Sélecteur d'étiquettes, « Créer une étiquette »), bouton principal « Enregistrer le classement », bouton lien « Fermer ». Un seul panneau ouvert à la fois.
  - Thème manquant : « Choisissez un thème ou créez-en un » sous le champ, focus sur le champ.
  - Longueurs : « Le thème ne doit pas dépasser 150 caractères » / « Une étiquette ne doit pas dépasser 50 caractères ».
  - Échec : bandeau dans le panneau « Le classement n'a pas pu être enregistré : le service est momentanément indisponible. Vos modifications sont conservées : réessayez dans quelques minutes. »
  - Réussite : panneau refermé, Message de statut « Classement enregistré : « [thème] ». »
- **Échec du clic** : message dans la carte « L'article n'a pas pu être gardé : le service est momentanément indisponible. Réessayez dans quelques minutes. », le signet reste vide.
- **Retirer des articles gardés** : Fenêtre de confirmation « Retirer « [titre] » de vos articles gardés ? L'article sera supprimé. Cette action est définitive. », boutons « Retirer l'article » et « Garder l'article » (Échap ferme). Réussite : Message de statut « Article retiré de vos articles gardés. », retour au Bouton Garder. Échec : « Le service est momentanément indisponible. L'article n'a pas été retiré : réessayez dans quelques minutes. »

## Desktop et mobile
- Desktop (1440 px) : liste en une colonne, Bouton Garder (`hauteur-controle`) à droite du titre ; bandeaux à la largeur du contenu ; marges `espace-10`. Panneau : thème et étiquettes côte à côte.
- Mobile (375 px) : marges `espace-4` ; Bouton Garder sous les informations de l'article, hauteur `hauteur-controle` ; bandeaux pleine largeur ; boutons des états vides empilés. Panneau : champs empilés, boutons pleine largeur. Fenêtre de confirmation en pleine largeur moins les marges `espace-4`, boutons empilés.
- Défilement infini : chargement annoncé (role=status) sans déplacer le focus ; aucun décalage de mise en page (emplacements de chargement).
- Thèmes clair et sombre : mêmes états, mêmes libellés.

## Tokens à appliquer (style-guide.md, version 6)
- Alertes (décision du 4 décembre 2026) : croix de fermeture en haut à droite (bouton fantôme ✕ de 32 px, zone sensible de 44 px sur mobile, « Fermer le message »), sauf sur le récapitulatif d'erreurs et les messages « en cours » ; après fermeture, le focus revient à l'élément qui a déclenché le message s'il existe encore, sinon au titre principal de la page ; une alerte qui reçoit le focus ne montre l'anneau qu'après une navigation au clavier (décision du 4 décembre 2026).
- Titres : `titre-page` (h1), `titre-section` (thème, état vide), `titre-article` (titre d'article).
- Source et date : `texte-petit` en `muted-foreground` ; lien d'article visité en `muted-foreground` (exception assumée, style-guide.md §3).
- Bouton Garder : bouton contour, signet vide ; gardé : bouton principal (`primary`), signet plein, libellé « Gardé » (style-guide.md §7).
- Alerte permanente et sources en erreur : alerte d'information (bleu) avec icône info ; service indisponible : alerte d'erreur (rouge) ; « Classement enregistré » : alerte de succès (vert).
- Panneau « Modifier le classement » : carte (`card`, `border`, `rayon-xl`), intérieur `espace-6`. Fenêtre : `voile` derrière, bouton « Retirer l'article » destructif.
- Articles en liste : lignes séparées par un `border`, intérieur vertical `espace-4`, sans carte (style-guide.md §7, « Ligne d'article »).
- Focus : bordure `ring` et `anneau` plein de 2 px en `foreground`, décalé de 2 px (décision du 4 décembre 2026).

## Données
Les articles gardés révèlent les centres d'intérêt : conservation à définir (checklists/rgpd.md). Les articles vus et non gardés sont supprimés à la visite suivante. Aucune donnée saisie sur cet écran, sauf le classement.
