# Écran D2 : détail d'un fournisseur (PC)

**Objectif** : Marc recopie, fournisseur par fournisseur, les lignes à saisir sur le site du fournisseur ouvert à côté, puis les marque comme saisies (US02).
**Parcours** : D1 Récapitulatif du soir → « Ouvrir » une carte → **D2 Détail du fournisseur** → « ← Récapitulatif du soir » → D1. « ✎ Modifier » ou « Supprimer » une ligne → fenêtres D3 → retour à D2. Quand plus aucune ligne n'est à saisir nulle part, le récapitulatif affiche D4.
**Wireframe** : docs/04-conception/wireframes/wireframes-objectif-1-v4.pdf, page 15 (« D2 »). Fenêtres : page 16 (« D3 »).
**Appareil** : PC uniquement, avec le site du fournisseur dans un autre onglet ou une autre fenêtre.
**Gabarit** : PC · page de travail (composants.md).
**MVP** : inclus (US02).

## Contenu, de haut en bas
1. En-tête PC : « Outil du commercial », menu principal PC (« Récapitulatif du soir » reste la page active), interrupteur de thème. Titre de page dans le contenu (décision du 07/12).
2. Bouton texte « ← Récapitulatif du soir » (retour à D1).
3. Titre de page « Fournisseur 1 » (titre de niveau 1), avec « [n] lignes à saisir » dessous ; à droite : bouton secondaire « Ouvrir le site de Fournisseur 1 (nouvel onglet) ↗ » (le libellé dit qu'un onglet s'ouvre ; wireframe, annotation 1).
4. Tableau de données, colonnes :
   - case à cocher (en-tête : case « Tout sélectionner », qui ne coche que les lignes « À saisir » ; décision du 07/12) ;
   - « Garage » ;
   - « Date » (date de la commande ; décision du 07/12 sur les lignes d'avant aujourd'hui) ;
   - « Réf. fournisseur » (chasse fixe, `texte-reference`) ;
   - « Quantité » ;
   - « Statut » : « À saisir » ou « Saisie ✓ » (écrit en texte) ;
   - « Actions » : « ✎ Modifier » et « Supprimer » pour une ligne « À saisir » ; « Remettre à saisir » pour une ligne « Saisie » (décision du 07/12). Noms accessibles complets : « Modifier Garage A · Réf. [réf.] », « Remettre à saisir Garage C · Réf. [réf.] ».
   Ordre : lignes « À saisir » d'abord, par garage puis par date ; lignes « Saisie » ensuite, dans le même ordre (décision du 07/12). Une ligne « Saisie » n'a pas de case à cocher (« — »).
   La ligne du tableau (garage et référence) sert de libellé à sa case (wireframe, annotation 6).
5. Barre d'actions en bas : « [n] lignes sélectionnées » à gauche ; bouton principal « Marquer comme saisies » à droite. Sans ligne cochée, le bouton est inactif, lisible, avec la raison écrite « Cochez au moins une ligne pour continuer. » (même modèle que M4 et M5).

Aucun prix n'est affiché (Déc. 2).

## Comportements
- « Marquer comme saisies » : les lignes cochées passent « Saisie ✓ » et descendent sous les lignes « À saisir » ; message de champ ✓ « [n] lignes marquées comme saisies. », annoncé, sous la barre d'actions ; le compteur « [n] lignes à saisir » se met à jour ; le focus va sur le message.
- « Remettre à saisir » : immédiat, sans fenêtre de confirmation (l'action se défait en la marquant de nouveau) ; la ligne remonte parmi les lignes « À saisir » ; message ✓ « Ligne remise à saisir : Garage C · Réf. [réf.] », annoncé ; le focus va sur la case de la ligne.
- Plus aucune ligne à saisir pour ce fournisseur : Marc reste sur D2 ; message d'écran ✓ en haut du contenu « Fournisseur 1 : toutes les lignes sont saisies. » et bouton principal « Retour au récapitulatif » (décision du 07/12) ; la barre d'actions disparaît. S'il ne reste plus rien chez aucun fournisseur, le récapitulatif affiche D4.
- « ✎ Modifier », « Supprimer » : ouvrent les fenêtres D3 (fiche D3).
- Retour à D1 : le focus revient sur le « Ouvrir » de la carte du fournisseur (checklist de D1, point 6).

À l'ouverture, le focus va sur le titre « Fournisseur 1 ».

## États à maquetter
- Normal : quatre lignes « À saisir » (Garage A ×2, Garage B, une d'avant aujourd'hui), deux cochées ; une ligne « Saisie » en bas.
- Aucune ligne cochée : « Marquer comme saisies » inactif avec la raison écrite.
- Après « Marquer comme saisies » : message « [n] lignes marquées comme saisies. », lignes descendues.
- Après « Remettre à saisir » : message « Ligne remise à saisir : … ».
- Fournisseur terminé : message « Fournisseur 1 : toutes les lignes sont saisies. » + « Retour au récapitulatif ».
- Focus : sur une case, sur « Ouvrir le site… », sur « Remettre à saisir ».
- Thème sombre : état normal.

## Desktop et mobile
- Desktop : page de travail, tableau sur toute la largeur, barre d'actions collée en bas de la page ; la page doit rester lisible quand la fenêtre est réduite à la moitié de l'écran (site du fournisseur à côté) : largeur minimale à définir.
- Mobile : sans objet.

## Composants (voir composants.md)
En-tête PC, Menu principal PC, Bouton texte (retour, actions de ligne), Titre, Bouton secondaire (site du fournisseur), Tableau de données (sélection et action groupée), Case à cocher (dont « Tout sélectionner »), Barre d'actions, Bouton principal (inactif avec raison), Message de champ, Message d'écran, Encart « Hors connexion ».

## Questions ouvertes
- Hors connexion sur le PC : tranché le 09/12 (oui, avec l'encart de D1 ; à valider avec Marc), voir decisions.md.
- Largeur minimale de la page quand elle partage l'écran avec le site du fournisseur : à définir.

## Données
Lignes de commande (garage, date, référence, quantité, statut) : le nom du garage apparaît (déjà enregistré en M3 / M3b) ; pas de nouvelle donnée personnelle. Lien vers le site du fournisseur (donnée du fournisseur). Données fictives (« Fournisseur 1 », « Garage A » à « Garage C », « [réf.] », « [n] », « [date] »).
