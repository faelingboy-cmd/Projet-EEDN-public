# Écran 4 : ajouter une source

**Objectif** : ajouter une source à suivre, rangée dans un thème.
**Parcours** : menu principal → Ajouter une source → [Ajouter la source] → Source ajoutée → [Voir mes articles] ou [Ajouter une autre source].
**Wireframe** : docs/04-conception/wireframes/wireframes-story-2-ajouter-une-source.pdf, version 3 (écrans 01 à 10 ; l'écran 11 est l'écran 6).
**Gabarit** : Formulaire plein écran (composants.md) ; écran de fin : Écran de fin.

## Contenu, de haut en bas
1. Lien d'évitement « Aller au contenu »
2. Header : nom « Veille » (sans logo), sélecteur de thème, Liens de menu (Ajouter une source en page actuelle), Adresse de l'utilisateur et bouton icône « Se déconnecter » avec infobulle (décision du 4 décembre 2026) ; Bouton Menu en mobile
3. Bouton secondaire « Retour à mes articles », avant le titre (la saisie est perdue, sans confirmation)
4. Titre h1 : « Ajouter une source » et phrase « Tous les champs sont obligatoires, sauf mention (facultatif). »
5. Formulaire « Ajouter une source » :
   - Groupe de champ « Adresse de la source », Texte d'aide avec le format (http:// ou https://) et un exemple
   - Sélecteur d'émoticône à gauche de la Liste avec recherche et création « Thème » (décision du 4 décembre 2026), Compteur « n / 150 », option « Créer le thème « … » » (émoticône tirée au hasard), options précédées de leur émoticône
   - Sélecteur d'étiquettes « Étiquettes (facultatif) », Compteur « n / 50 », option « Créer l'étiquette « … » » (couleur tirée au hasard, `palette-etiquettes.md`)
   - Mention RGPD
   - Bouton principal « Ajouter la source », seul
6. Pied de page

Le nom de la source n'est pas demandé : il est récupéré depuis l'adresse.

## États à maquetter
- **01 Formulaire vide**.
- **02 Thème : liste ouverte** : thèmes qui contiennent la saisie (partie saisie en gras), « Créer le thème « … » » en dernier, absent si le thème existe ; nombre de propositions annoncé.
- **03 Thème créé** : saisie convertie en minuscules, Badge « Nouveau » (le thème n'est créé qu'avec la source).
- **04 Étiquettes** : Puces d'étiquette retirables « Retirer l'étiquette [nom] » ; ajout et retrait annoncés.
- **05 Erreurs de saisie** : Récapitulatif d'erreurs (un lien par champ, focus), message sous chaque champ ; titre de page préfixé « Erreur : » ; saisie conservée. Messages : « Saisissez l'adresse de la source » ; « Adresse non valide : elle doit commencer par http:// ou https:// » ; « Choisissez un thème ou créez-en un » ; « Le thème ne doit pas dépasser 150 caractères » ; « Une étiquette ne doit pas dépasser 50 caractères ».
- **06 Vérification** : Message de statut « Vérification de l'adresse en cours… » au-dessus du bouton, bouton « Vérification… » (aria-disabled). Délai maximal : à définir.
- **07 L'adresse ne répond pas** : sous le champ « Cette adresse ne répond pas : vérifiez-la ou réessayez plus tard », focus sur le champ, saisie conservée.
- **08 Source déjà dans la liste** : Bandeau d'information « Cette source est déjà dans votre liste, dans le thème « [thème] ». », lien « Voir la source » (vers l'écran 6) ; il reçoit le focus.
- **09 Service indisponible** : Bandeau d'erreur « Le service est momentanément indisponible. Votre saisie est conservée : réessayez dans quelques minutes. » ; il reçoit le focus.
- **10 Source ajoutée** : Bloc de confirmation, titre h1 « Source ajoutée » (focus), « « [nom] » a été ajoutée au thème « [thème] ». » avec les étiquettes ; Paire d'actions « Voir mes articles » (principal) et « Ajouter une autre source » (secondaire).

## Desktop et mobile
- Desktop (1440 px) : formulaire en une colonne de 720 px au plus, centré (style-guide.md §5 et PDF §6) ; marges `espace-10` ; écran de fin centré.
- Mobile (375 px) : marges `espace-4` ; champ adresse en type URL ; listes pleine largeur sous le champ, options de `hauteur-controle` ; bouton « Ajouter la source » pleine largeur, hauteur `hauteur-controle` de 44 px sur mobile (style-guide.md §5 ; le PDF indiquait 48 px, décision du 4 décembre 2026) ; écran de fin aligné à gauche, boutons empilés.
- Liens de création et options : hauteur `hauteur-controle` : 36 px sur desktop, 44 px sur mobile (décision du 4 décembre 2026, style-guide.md §5).
- Thèmes clair et sombre : mêmes états, mêmes libellés.

## Tokens à appliquer (style-guide.md, version 6)
- Alertes (décision du 4 décembre 2026) : croix de fermeture en haut à droite (bouton fantôme ✕ de 32 px, zone sensible de 44 px sur mobile, « Fermer le message »), sauf sur le récapitulatif d'erreurs et les messages « en cours » ; après fermeture, le focus revient à l'élément qui a déclenché le message s'il existe encore, sinon au titre principal de la page ; une alerte qui reçoit le focus ne montre l'anneau qu'après une navigation au clavier (décision du 4 décembre 2026).
- Titre h1 : `titre-page` ; titre du récapitulatif : `texte-petit` `graisse-moyenne` (alerte d'erreur).
- Formulaire : libellés `texte-petit` `graisse-moyenne` ; saisie `texte-courant` (mobile) ou `texte-petit` (desktop) ; aide et compteur `texte-petit` en `muted-foreground` ; erreurs de champ `texte-petit` en `destructive` avec icône.
- Bouton principal : `primary` ; en cours : libellé « Vérification… ».
- Doublon : alerte d'information (bleu) avec icône info ; erreurs : alerte d'erreur (rouge), bordure de champ `destructive`.
- Source ajoutée : alerte de succès (vert), icône validation.
- Focus : bordure `ring` et `anneau` plein de 2 px en `foreground`, décalé de 2 px (décision du 4 décembre 2026).

## Données
Aucune donnée personnelle demandée (adresse d'un éditeur). Mention RGPD près du formulaire : finalité en une phrase et lien « Données personnelles » (PDF, R1). Voir checklists/rgpd.md.
