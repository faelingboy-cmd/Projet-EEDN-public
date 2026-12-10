# Écran M6b : supprimer une ligne de la commande

**Objectif** : confirmer la suppression d'une ligne avant l'enregistrement de la commande, sans risque de supprimer par erreur (CdC S1, supprimer une ligne).
**Parcours** : M6 Résumé → [corbeille d'une ligne] → **M6b Supprimer une ligne** (fenêtre ancrée en bas, au-dessus de M6) → [Supprimer la ligne] → M6 sans la ligne, ou M4 « liste vide » si c'était la dernière ligne ; [Annuler] → M6, rien ne change.
**Wireframe** : docs/04-conception/wireframes/wireframes-objectif-1-v4.pdf, page 12 (« M6b »). Version PC du même principe : page 16 (« D3 »). Exemples de focus : page 4 (« F », exemple 10).
**Appareil** : téléphone uniquement (US01).
**Gabarit** : Téléphone · fenêtre de dialogue (composants.md) : M6 en fond, sous `couleur-voile`.

## Contenu de la fenêtre, de haut en bas
1. Titre : « Supprimer cette ligne ? »
2. Rappel de la ligne : « Garage A · Réf. 0000 · quantité [n] · Fournisseur 1 »
3. Conséquence écrite : « Cette action est définitive. »
4. Boutons empilés, pleine largeur :
   - « Supprimer la ligne » : bouton de suppression (bouton secondaire en `couleur-erreur`, icône corbeille ; décision du 04/12)
   - « Annuler » : bouton secondaire

Derrière la fenêtre : M6 sous `couleur-voile`, comme dans le wireframe (« écran grisé »). Aucun prix n'est affiché (Déc. 2).

## États à maquetter
- Normal : focus sur « Annuler » à l'ouverture (action sans risque) ; le titre est lu en premier par le lecteur d'écran (wireframe p. 12, annotation 3).
- Dernière ligne de la commande : même fenêtre, avec en plus, sous « Cette action est définitive. », la phrase « C'est la dernière ligne : la commande sera vide. » (décision du 04/12).
- Focus : sur « Annuler » (état d'ouverture) et sur « Supprimer la ligne » (contour `couleur-focus`, `focus-decalage`).
- Thème sombre : valeurs sombres de `style-guide.md` (section 3) ; `couleur-voile` garde la même valeur.
- Hors connexion : sans effet sur la fenêtre (la suppression se fait sur le téléphone ; rien n'est encore enregistré).

## Après la fenêtre
- « Annuler », ou le bouton retour du téléphone : la fenêtre se ferme, rien ne change ; le focus revient sur la corbeille de la ligne.
- « Supprimer la ligne » : M6 s'affiche sans la ligne, avec le message de champ « Ligne supprimée », annoncé (wireframe p. 12, annotation 4) ; le focus va sur le ✎ de la ligne suivante, ou de la précédente si c'était la dernière de la liste.
- « Supprimer la ligne » sur la seule ligne : la commande est vidée ; retour à M4 dans l'état « liste vide », garage gardé, focus sur Référence (décision du 04/12). Rien n'ayant été enregistré, aucun numéro de commande n'est consommé.

La phrase « C'est la dernière ligne : la commande sera vide. » et le bouton de suppression (contour, jamais l'action principale) sont reportés dans les wireframes v3 (07/12, M6b) ; le focus après suppression reste décrit dans cette fiche seulement.

## Desktop et mobile
- Desktop : sans objet ; sur PC, la suppression se fait en D3 (même principe, fenêtre centrée, même bouton de suppression).
- Mobile : fenêtre ancrée en bas, pleine largeur ; boutons empilés à portée de pouce, d'au moins `zone-tactile-min` (48 px) de haut, séparés pour éviter de toucher le mauvais.

## Composants (voir composants.md)
Fenêtre de dialogue (téléphone), Titre, Message (conséquence écrite), Bouton de suppression, Bouton secondaire ; en fond : l'écran M6 sous `couleur-voile`.

## Questions ouvertes
- Aucune (la question de la dernière ligne est tranchée, décision du 04/12).

## Données
Données métier uniquement : garage, référence, quantité, fournisseur. Aucune donnée personnelle demandée. Données fictives (« Garage A », « Réf. 0000 », « Fournisseur 1 », « [n] »). Voir checklists/rgpd.md.
