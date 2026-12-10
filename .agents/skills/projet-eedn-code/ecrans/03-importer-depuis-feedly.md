# Écran 3 : importer mon fichier OPML

**Objectif** : importer ses sources depuis un fichier OPML exporté de Feedly ou d'une autre plateforme (décision du 4 décembre 2026), en donnant un thème à chacune.
**Parcours** : menu principal ou Mes sources → Importer mon fichier OPML → étape 1 [Analyser le fichier] → étape 2 [Continuer] → étape 3 [Importer [n] sources] → Import terminé → [Voir mes articles] ou [Voir mes sources].
**Wireframe** : docs/04-conception/wireframes/wireframes-story-1-importer-depuis-feedly.pdf, version 3 (écrans 01 à 11).
**Gabarit** : Parcours en étapes (composants.md) ; écran de fin : Écran de fin.

## Contenu, de haut en bas
1. Lien d'évitement « Aller au contenu »
2. Header : nom « Veille » (sans logo), sélecteur de thème, Liens de menu (Importer mon fichier OPML en page actuelle), Adresse de l'utilisateur et bouton icône « Se déconnecter » avec infobulle (décision du 4 décembre 2026) ; Bouton Menu en mobile
3. Bouton secondaire « Retour à mes articles » (étape 1) ou « Étape précédente » (étapes 2 et 3), en haut de page
4. Titre h1 : « Importer mon fichier OPML » ; « Tous les champs sont obligatoires, sauf mention (facultatif). »
5. Indicateur d'étapes : Fichier, Personnaliser, Vérifier et importer
6. Mention : « Rien n'est enregistré avant la fin de l'étape 3 : vous pouvez quitter à tout moment. »
7. Contenu de l'étape :
   - **Étape 1** : Champ fichier avec nom « Fichier OPML », Texte d'aide « Exportez vos sources au format OPML depuis Feedly ou une autre plateforme, puis choisissez le fichier (.opml ou .xml). Les catégories du fichier ne seront pas reprises : vous choisirez un thème pour chaque source à l'étape 2. », bouton « Choisir un fichier », Mention RGPD
   - **Étape 2** : Liste des flux écartés « Flux écartés ([n]) » (source, adresse, raison : Ne répond pas, Doublon dans le fichier, Déjà dans vos sources) ; « Sources à importer ([n]) » et Texte d'aide ; une Carte de source à importer par source (nom, adresse, « Catégorie dans le fichier : [catégorie] (non reprise) », Sélecteur d'émoticône et « Thème », « Étiquettes (facultatif) », Compteur « n / 150 caractères », Case à cocher « Ne pas importer « [Nom de la source] » »)
   - **Étape 3** : Récapitulatif avant import « [n] sources seront importées », un bloc par thème, titre précédé de son émoticône (sources et étiquettes), « Non importées » (par votre choix, flux écartés à l'analyse)
8. Bouton principal, seul : « Analyser le fichier » (étape 1), « Continuer » (étape 2), « Importer [n] sources » (étape 3)
9. Pied de page

## États à maquetter
- **01 Étape 1** : « Aucun fichier choisi ».
- **02 Fichier choisi** : nom du fichier à côté du bouton.
- **03 Fichier invalide** : Récapitulatif d'erreurs « 1 erreur empêche l'analyse du fichier » ; sous le champ : « Ce fichier n'est pas un fichier OPML valide : exportez à nouveau vos sources au format OPML. » Sans fichier : « Choisissez un fichier OPML ».
- **04 Analyse en cours** : Message de statut « Analyse du fichier en cours : vérification des flux [x] sur [n]… », Barre de progression, bouton « Analyse… » (aria-disabled).
- **Analyse impossible** : Bandeau « Le service est momentanément indisponible. Réessayez dans quelques minutes. » ; ou « Aucune source de ce fichier ne peut être importée. » avec la liste des flux écartés.
- **05 Étape 2** : flux écartés et cartes vides.
- **06 Personnalisation en cours** : thème choisi, liste ouverte avec « + Créer le thème « … » » et « 1 thème trouvé. », source cochée « Ne pas importer » (champs remplacés par « Cette source ne sera pas importée. »).
- **07 Erreurs de l'étape 2** : Récapitulatif « 2 erreurs empêchent de continuer », une ligne par source « [Nom de la source] : choisissez un thème ou créez-en un » ; message dans la carte. Autres messages : « Sélectionnez au moins une source à importer » ; longueurs (150 / 50 caractères).
- **08 Étape 3** : récapitulatif par thème.
- **09 Import en cours** : Message de statut « Import en cours… », bouton « Import… » (aria-disabled).
- **10 Service indisponible** : Bandeau d'erreur « Le service est momentanément indisponible. Aucune source n'a été importée : réessayez dans quelques minutes. », récapitulatif conservé.
- **11 Import terminé** : Bloc de confirmation, titre h1 « Import terminé » (focus), « Vos sources sont enregistrées avec leur thème et leurs étiquettes. », Lignes de bilan (Sources importées, Non importées par votre choix, Flux qui ne répondent pas, Doublons dans le fichier, Déjà dans vos sources : [n]), Paire d'actions « Voir mes articles » et « Voir mes sources ».

## Desktop et mobile
- Desktop (1440 px) : indicateur d'étapes en ligne ; flux écartés en tableau ; thème et étiquettes côte à côte ; formulaire de 720 px au plus (style-guide.md §5) ; écran de fin centré.
- Mobile (375 px) : marges `espace-4` ; « Étape x sur 3 : [nom] », « Étape suivante : [nom] » et barre de progression ; un bloc par flux écarté avec « Raison : … » ; champs empilés ; bouton d'action pleine largeur ; écran de fin aligné à gauche, boutons empilés.
- Thèmes clair et sombre : mêmes états, mêmes libellés.

## Tokens à appliquer (style-guide.md, version 6)
- Alertes (décision du 4 décembre 2026) : croix de fermeture en haut à droite (bouton fantôme ✕ de 32 px, zone sensible de 44 px sur mobile, « Fermer le message »), sauf sur le récapitulatif d'erreurs et les messages « en cours » ; après fermeture, le focus revient à l'élément qui a déclenché le message s'il existe encore, sinon au titre principal de la page ; une alerte qui reçoit le focus ne montre l'anneau qu'après une navigation au clavier (décision du 4 décembre 2026).
- Numéro d'étape : cercle bordé `border` ; actuelle : fond `primary`, numéro `primary-foreground` ; terminée : icône validation.
- Compteur : `texte-petit` en `muted-foreground` ; dépassé : `destructive` avec icône.
- Badge « Nouveau » (`default`) pour un thème créé ; étiquettes en Badge de leur couleur, sans bordure ; option « Créer » en dernier, précédée de « + » ; un thème créé reçoit une émoticône tirée au hasard (décision du 4 décembre 2026).
- Cartes de source à importer : carte (`card`, `border`, `rayon-xl`).
- Import terminé : alerte de succès (vert), icône validation.
- Bouton principal : `primary`. Focus : bordure `ring` et `anneau` plein de 2 px en `foreground`, décalé de 2 px (décision du 4 décembre 2026).

## Données
Mention RGPD : « Le fichier sert uniquement à lire la liste de vos sources ; il n'est pas conservé. En savoir plus sur vos données personnelles ». Taille maximale du fichier et nombre maximal de sources : à définir. Délai maximal de l'analyse : à définir.
