# Écran M6b : supprimer une ligne de la commande : checklists appliquées

Maquette : version 1 sur le canevas « Outil de Marc · style graphique et maquettes », page « M6b Supprimer une ligne · maquette v1 » (4 planches mobiles, 04/12).
Checklists : design-system/checklists/rgaa.md et rgpd.md.
Passées avec Claude le 04/12 ; contrastes calculés à partir des tokens de style-guide.md (formule WCAG), pas encore mesurés avec WebAIM ; écarts décidés par moi.
Pas de version desktop : sur PC, la suppression se fait en D3.

## Accessibilité
| # | Thème clair | Thème sombre | Constat | Décision |
|---|---|---|---|---|
| 1. Texte lisible | Conforme | Conforme | Clair, sur la fenêtre (`couleur-surface`) : texte 17,1:1 ; « Cette action est définitive. » 7,1:1 ; « Supprimer la ligne » en `couleur-erreur` 5,7:1. Sombre : texte 10,8:1 ; secondaire 6,3:1 ; erreur 6,5:1 | |
| 2. Éléments visibles | Conforme | Conforme | Bordure du bouton de suppression 5,7:1 (clair) et 6,5:1 (sombre) ; bordure d'« Annuler » et de la fenêtre au-dessus de 10:1 ; focus au-dessus de 10:1. Le voile est décoratif | |
| 3. Couleur seule | Conforme | Conforme | Le bouton de suppression se distingue par son libellé et l'icône corbeille, pas seulement par le rouge ; conséquence écrite en toutes lettres | |
| 4. Libellés visibles | Sans objet | Sans objet | Aucun champ | |
| 5. Messages d'erreur | Sans objet | Sans objet | Aucune saisie ; la conséquence est écrite (« Cette action est définitive. », « C'est la dernière ligne : la commande sera vide. ») | |
| 6. Ordre et focus | Conforme / à vérifier | Conforme / à vérifier | Focus dessiné sur « Annuler » à l'ouverture (planche 1) et sur « Supprimer la ligne » (planche 3). À vérifier : titre lu en premier, focus enfermé dans la fenêtre, fermeture par le retour du téléphone, focus après suppression | À vérifier en semaine 6 |
| 7. Zones à toucher | Conforme | Conforme | Boutons de 52 px de haut, pleine largeur, séparés de 12 px | |
| 7 bis. Interrupteur de thème | Sans objet | À vérifier | Sous le voile, non actif pendant la fenêtre | Déjà documenté : decisions.md (04/12) |

## Données personnelles
| # | Résultat | Justification |
|---|---|---|
| 1 | Oui | Le rappel de la ligne (garage, référence, quantité, fournisseur) sert à confirmer la bonne ligne |
| 2 | Sans objet | Aucune donnée personnelle demandée |
| 3 | Sans objet | Aucun accord demandé |
| 4 | Sans objet | Rien n'est enregistré avant « Enregistrer la commande » |
| 5 | Oui | La suppression est le droit de corriger appliqué à une ligne ; « Annuler » permet de revenir en arrière |
| 6 | Sans objet | Code d'accès sur M1 |
| 7 | Oui | Données fictives (« Garage A », « Réf. 0000 », « Fournisseur 1 », « [n] ») ; aucun prix |

## Bilan
RGAA : conforme ; ordre, focus et annonces de la fenêtre à vérifier en semaine 6. Aucune correction de maquette.
RGPD : conforme ou sans objet.
