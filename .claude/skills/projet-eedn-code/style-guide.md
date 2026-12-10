# Style guide : Projet EEDN

## Le code fait foi
Les valeurs (couleurs, polices, tailles, espacements) et leurs contrastes sont dans `ihm/css/tokens.css` ; le rendu de chaque composant et de ses états est dans `ihm/styleguide.html`. Ce guide garde le pourquoi : cible, principes, style, règles d'usage et anti-patterns.
Pour changer une valeur ou un composant : `tokens.css` ou `styleguide.html`, jamais ce fichier. Si une valeur écrite ici contredit le code, c'est le code qui a raison.

## 1. Cible et principes
**Pour qui** : Marc, vendeur de pièces auto, pas à l'aise avec l'informatique, doit aller vite.
Toute la journée (6 à 8 garages par jour) sur son smartphone, et le soir (de 20 h à 21 h 30) sur son PC.
Il veut un outil de prise de commande et de note au même endroit sur son smartphone ; le soir, sur le PC, il retransmet ses commandes et vérifie ses commissions.

**Principes** :
1. Gros boutons très faciles à toucher, mais qui donnent une impression de professionnalisme : l'outil n'est pas un gadget.
2. On distingue bien les lignes pour ne pas se tromper dans les écritures : on peut montrer une ligne de commande au garagiste pour qu'il vérifie en un clin d'œil. Une seule commande à la fois, sans prix (Marc ne veut pas qu'un client voie les prix des autres).
3. Accessible par défaut : aucune règle sous les seuils de contraste.

## 2. Style
**Outillage pro** (direction 07 de la planche du 03/12/2026) : noir et jaune vif, bordures franches, fond clair. Deux thèmes : clair (par défaut) et sombre (option, à choisir par un interrupteur dans le bandeau du haut). Le jaune est réservé aux actions principales et à « Urgent ». Pas d'ombres, angles peu arrondis, densité aérée avec de grandes zones tactiles. Polices condensées pour les titres, chasse fixe pour les références.

**Pourquoi** :
- Sérieux et professionnel, ancré dans le métier : ses clients doivent voir que l'outil n'est pas un gadget.
- Agréable à toucher, mais reste pro : de gros boutons faciles à toucher, pour un Marc pressé entre deux garages.
- Un accès rapide et visuel pour distinguer demande et commande sur le téléphone. Les commissions sont sur le PC uniquement.

**Écartés** :
- Le fond sombre **par défaut** : Marc lit dehors en plein jour et montre l'écran au garagiste. Le thème sombre reste disponible **en option**, pour le soir sur le PC (20 h à 21 h 30, fatigué), à condition que Marc le veuille (décision du 03/12).
- Le style « industriel brut » de la première planche : il faisait amateur.

## 3. Couleurs
Un *token* est une valeur de design nommée et réutilisable. Les écrans n'utilisent que ces tokens : aucune valeur écrite en dur. Aucune autre couleur que celles de `ihm/css/tokens.css`.

Contrastes à respecter (`checklists/rgaa.md`, questions 1 et 2) :
- texte courant, y compris le texte secondaire (dates, aides, textes d'exemple) : 4,5:1 minimum avec son fond ; pas de gris clair sur fond blanc ;
- grand texte (environ 24 px, ou 18,5 px en gras) : 3:1 minimum ;
- bordures de champs, icônes, contour de focus : 3:1 minimum avec le fond.

Valeur, rôle et contraste de chaque couleur, dans les deux thèmes : `ihm/css/tokens.css`.

### Thème sombre (option)
Pour le soir sur le PC (20 h à 21 h 30, fatigué), à condition que Marc le veuille. Le thème clair reste le thème par défaut. Mêmes tokens, mêmes composants, mêmes règles : seules les valeurs ci-dessous changent. Les tokens absents de ce tableau gardent leur valeur (`couleur-texte-sur-principale`, `couleur-texte-inverse`, `couleur-focus-inverse`, `couleur-voile`). Valeurs adoucies le 04/12 : gris anthracite plutôt que noir, blanc cassé plutôt que blanc pur, jaune et couleurs d'état moins vifs, pour moins d'éblouissement le soir.

Valeurs sombres et contrastes : `ihm/css/tokens.css`, bloc « Thème sombre ».

## 4. Typographie
Polices gratuites (Google Fonts) : aucun coût dans le budget de 50 €. Aucun texte sous 16 px.

Polices, tailles, hauteurs de ligne et graisses de chaque niveau de texte : `ihm/css/tokens.css`, section « Typographie ».

Hauteur de ligne du texte courant à 1,5 : c'est la valeur que le RGAA demande de pouvoir supporter sans perte de contenu.
Zéro : Overpass Mono a un zéro pointé par défaut, distinct de la lettre O. Pas de réglage à ajouter (vérifié le 04/12 sur la description de la police et sur le PDF de la maquette M4 v3). Au code : vérifier que le texte s'affiche bien en Overpass Mono, sans police de secours.

## 5. Espacements et mise en page
| Token | Valeur | Usage |
Valeur et usage de chaque token d'espacement, de forme et de focus : `ihm/css/tokens.css`, section « Espacements et mise en page ».

**Mise en page** : desktop à définir (écrans D : récapitulatif du soir par fournisseur, commissions ; tout le parcours faisable au clavier) ; mobile en une colonne, bandeau sombre en haut, actions principales en bas de l'écran à portée de pouce ; sur l'accueil commun (M2, wireframes v3 : « + Nouvelle demande de prix » en bas), « Nouvelle commande » et « Nouvelle demande de prix » au même niveau ; le reste à définir.

### Focus
L'état focus montre quel élément le clavier (PC) ou le lecteur d'écran va activer. Tout composant interactif l'a (`composants.md`, règles).
- Le contour de focus n'est jamais supprimé ni rendu transparent (RGAA, critère 10.7 : prise de focus visible).
- Le contour est toujours séparé du composant par `focus-decalage` : il reste visible autour d'un bouton foncé ou jaune bordé de noir.
- Contraste 3:1 minimum entre l'élément avec focus et sans focus, et contre les couleurs voisines (RGAA 3.3 et 10.7 ; WCAG 1.4.11).
- Sur le bandeau sombre, le contour utilise `couleur-focus-inverse`.
- Dans une fenêtre de dialogue de confirmation, le focus arrive sur « Annuler » (wireframes v3 : M6b, D3 et G1c pour l'objectif 1, C5b et C8 pour l'objectif 3).

## 6. Composants
Inventaire et états : composants.md. Rendu de référence de chaque composant et de ses états : `ihm/styleguide.html`.

## 7. Règles d'usage
- Le jaune (`couleur-principale`) est réservé à l'action principale, aux deux boutons de l'accueil (au même niveau) et à « Urgent ». Jamais en couleur de texte, toujours avec une bordure `couleur-texte-sur-principale` de 2 px.
- Thème clair par défaut ; le thème sombre est une option que Marc choisit avec l'interrupteur du bandeau, pour le soir sur le PC (20 h à 21 h 30, fatigué), à condition que Marc le veuille. Le choix est mémorisé sur chaque appareil (téléphone, PC) ; il ne change ni le parcours ni les libellés.
- Aucune information portée par la couleur seule : chaque état a aussi un mot et une icône.
- `couleur-texte-2` n'est jamais utilisé sur le bandeau du haut.
- Chaque carte a une bordure, puisque le fond et la surface se distinguent peu.
- « Hors connexion » (écrans M2 et N2) : information neutre, sans couleur dédiée.
- Aucun texte sous 16 px.
- Les commissions sont sur le PC uniquement : aucun accès aux commissions sur le téléphone.
- Écran montré au garagiste : une seule commande à la fois, sans prix.
- Les parcours et les libellés viennent des wireframes : on ne les change pas sans le proposer à part.
- Aucun envoi automatique : « Appeler » ou « Écrire » ouvre le téléphone ou la messagerie.
- Données fictives uniquement (« Garage A », « Réf. 0000 », « Fournisseur 1 »).

## 8. Anti-patterns
- Texte en jaune, ou élément jaune sans bordure foncée.
- Contour de focus jaune, ou contour de focus foncé sur le bandeau sombre.
- Texte gris clair sur fond blanc.
- Champ sans libellé visible (le texte d'exemple dans le champ ne suffit pas).
- Bouton « OK » ou « Valider » : le libellé dit ce qui va se passer.
- Plus de couleurs que la palette.
- Couleur d'alerte pour « Hors connexion ».
- Thème sombre activé par défaut, ou couleur écrite en dur qui ne suit pas le thème.
- Demander une donnée qui ne sert pas au parcours.
- Faire ressaisir une information déjà connue (double saisie).

## 9. Accessibilité et données
Chaque écran est vérifié avec checklists/rgaa.md et checklists/rgpd.md.
- RGAA : libellé visible pour chaque champ, contrastes notés dans `ihm/css/tokens.css` dans les deux thèmes (clair et sombre), zones tactiles d'au moins `zone-tactile-min`, focus visible partout, messages de confirmation et d'erreur écrits et annoncés aux lecteurs d'écran, tout le parcours faisable au clavier sur PC.
- RGPD : données fictives uniquement dans le dépôt ; seul le nom du garage est obligatoire ; les prix d'un garage ne sont jamais visibles par un autre.

## 10. Journal des modifications
| Date | Modification |
|---|---|
| 03/12/2026 | Style « Outillage pro » (direction 07) retenu. Palette de 12 tokens (ajout de surface, texte-2, bordure, focus, focus-inverse, texte-inverse, désactivé). Typographie sur 5 niveaux avec hauteurs de ligne, tout le texte à 16 px minimum. « Hors connexion » sans couleur dédiée. |
| 03/12/2026 | Guide réorganisé selon le modèle en 10 sections (cible, style, couleurs, typographie, espacements, composants, règles, anti-patterns, accessibilité, journal). |
| 03/12/2026 | Fusion avec le travail du 02/12 : règles de contraste et de focus (`focus-epaisseur`, `focus-style`, `focus-decalage`), zone tactile agrandie autour des petites icônes, accueil commun M2 v1.1. Zone tactile minimale à 48 px (au lieu de 44). |
| 03/12/2026 | Accueil : « Nouvelle commande » et « Nouvelle demande de prix » deviennent deux boutons jaunes au même niveau (décision du 02/12, M2 v1.1). |
| 03/12/2026 | Ajout du token `bordure-erreur` (3 px) pour le champ en erreur. |
| 03/12/2026 | Thème sombre en option, interrupteur dans le bandeau (en haut à droite), clair par défaut : valeurs sombres et contrastes ajoutés ; nouveaux tokens `couleur-bandeau` et `couleur-texte-sur-principale` ; « Écartés » précisé (fond sombre par défaut seulement). Raison : le soir sur le PC (20 h à 21 h 30, fatigué), à condition que Marc le veuille. |
| 04/12/2026 | Thème sombre adouci : fond #1C1E21, surface #26292D, bandeau #121315, texte #DCDEE0, jaune #F2C94C, succès #6CC59A, erreur #F0948A ; tous les contrastes restent au-dessus de 4,5:1 (6,3:1 minimum). |
| 04/12/2026 | Modèle de message d'erreur : le message nomme le champ et dit quoi faire (« Référence : remplissez ce champ. »). |
| 04/12/2026 | Zéro des références : Overpass Mono a un zéro pointé par défaut, distinct du O ; le point « à vérifier » de la section 4 est levé, sans réglage à ajouter. |
| 04/12/2026 | Section 6 : bouton radio et deux modèles de message (message d'écran encadré, message de champ en ligne simple) ajoutés en proposition, relevés à la maquette M5 ; bouton retour nommé « Retour » sur tous les écrans. |
| 04/12/2026 | Token `couleur-voile` (#1A1C1E à 60 %) pour le fond grisé des fenêtres de dialogue ; bouton-icône et fenêtre de dialogue sur téléphone ajoutés en section 6 (proposition), relevés à la maquette M6. |
| 04/12/2026 | Bouton de suppression : bouton secondaire en `couleur-erreur` avec icône corbeille, jamais jaune ; le jaune pousse à confirmer une action définitive (M6b, D3). |
| 08/12/2026 | Section 6 : bouton texte ajouté (texte `texte-section` souligné en `couleur-texte`, sans fond ni bordure, zone tactile `zone-tactile-min`), relevé aux maquettes M4 et M7. |
| 08/12/2026 | Section 6 : touche de pavé ajoutée, sur le modèle du bouton secondaire (`texte-section`, hauteur `zone-tactile-min`), relevée à la maquette M1. |
| 08/12/2026 | Section 4 : token `texte-libelle` (Saira, 16 px / 24 px, graisse 600) créé pour les libellés ; `texte-courant` reste en graisse 400. |
| 08/12/2026 | Section 6 : « Étiquette de statut » remplacée par « Étiquette » : URGENT et À COMPLÉTER seulement, sans icône, en `texte-libelle` (16 px) ; les statuts s'écrivent en texte (décisions du 07/12 et du 08/12, maquette T1). |
| 08/12/2026 | Section 6 : message d'écran de succès (✓) ajouté, bordure et texte `couleur-succes`, comme le message de champ ✓ (exemples M1 « lien envoyé », D2 « toutes les lignes sont saisies »). |
| 08/12/2026 | Section 6 : interrupteur de thème posé sur le fond, sans bandeau (M1 téléphone, comme la maquette) : `couleur-texte`, focus `couleur-focus`. |
| 09/12/2026 | Guide allégé pour la phase de code : tableaux de valeurs (couleurs, typographie, espacements) remplacés par un renvoi vers `ihm/css/tokens.css`, description des composants par un renvoi vers `ihm/styleguide.html` ; section « Le code fait foi » ajoutée. Aucune valeur changée. |
