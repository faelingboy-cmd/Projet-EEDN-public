# Écran M6 : résumé de la commande : checklists appliquées

Maquette : version 1 sur le canevas « Outil de Marc · style graphique et maquettes », page « M6 Résumé de la commande · maquette v1 » (8 planches mobiles, 04/12).
Checklists : design-system/checklists/rgaa.md et rgpd.md.
Passées avec Claude le 04/12 ; contrastes calculés à partir des tokens de style-guide.md (formule WCAG), pas encore mesurés avec WebAIM ; écarts décidés par moi.
Pas de version desktop : M6 n'existe que sur le téléphone (wireframe v2, Objectif 1, page 11).

## Accessibilité
| # | Thème clair | Thème sombre | Constat | Décision |
|---|---|---|---|---|
| 1. Texte lisible | Conforme | Conforme | Clair : texte 17,1:1 (cartes) et 15,1:1 (fond) ; secondaire 6,3:1 sur le fond et 7,1:1 sur la fenêtre ; « Ligne modifiée » et « Ligne supprimée » en succès 4,67:1 sur le fond (même valeur mesurée qu'en M4, AA de peu) ; erreur 5,7:1 dans la fenêtre ; texte sur jaune 11,7:1. Sombre : texte 10,8:1 à 12,4:1 ; secondaire 7,2:1 ; succès 8,0:1 | |
| 2. Éléments visibles | Conforme | Conforme | Icônes ✎ et corbeille en `couleur-texte` (au-dessus de 10:1) ; bordures des cartes, de la fenêtre et des boutons radio au-dessus de 10:1 ; bordure d'erreur 5,7:1 ; focus au-dessus de 10:1, focus inverse 17,1:1 sur le bandeau ; séparateurs décoratifs | |
| 3. Couleur seule | Conforme | Conforme | Messages avec ✓ ou ⚠ et texte ; fournisseur coché : point plein et gras ; hors connexion : ⊘ et texte | |
| 4. Libellés visibles | Conforme | Conforme | « Quantité » et « Fournisseur » au-dessus des champs de la fenêtre ; boutons-icônes avec nom accessible complet (« Modifier la ligne Réf. 0000 », « Supprimer la ligne Réf. 0000 ») | Le nom accessible devra contenir la vraie référence et, si deux lignes ont la même, un autre repère (à vérifier au code) |
| 5. Messages d'erreur | Conforme | Conforme | Fenêtre : « Quantité : indiquez au moins 1. » nomme le champ et dit quoi faire, bordure `bordure-erreur` et icône | |
| 6. Ordre et focus | Conforme / à vérifier | Conforme / à vérifier | Focus dessiné sur ✎, « + Ajouter une ligne », bouton principal et interrupteur (planche 2) ; retour du focus sur ✎ après modification (planche 5). À vérifier : focus enfermé dans la fenêtre, fermeture par le retour du téléphone, annonce des messages, focus après une suppression | À vérifier en semaine 6 |
| 7. Zones à toucher | Conforme | Conforme | ✎ et corbeille : 48 × 48 px chacun, séparés de 8 px ; lignes de 68 px ; « + Ajouter une ligne » 48 px de haut ; boutons 52 à 56 px | |
| 7 bis. Interrupteur de thème | Sans objet | À vérifier | Même composant qu'en M4 | Déjà documenté : decisions.md (04/12) |

## Données personnelles
| # | Résultat | Justification |
|---|---|---|
| 1 | Oui | Garage, date, références, quantités, fournisseurs : nécessaires pour vérifier la commande |
| 2 | Sans objet | Aucune donnée personnelle demandée sur M6 (le garage est seulement rappelé) |
| 3 | Sans objet | Aucun accord demandé |
| 4 | Sans objet | Conservation des commandes traitée dans rgpd.md (« à définir ») |
| 5 | Oui | Chaque ligne se modifie (fenêtre « Modifier la ligne ») ou se supprime (M6b) avant l'enregistrement |
| 6 | Sans objet | Code d'accès sur M1, pas sur M6 |
| 7 | Oui | Données fictives (« Garage A », « Réf. 0000 », « Fournisseur 1 », « [date] », « [n] ») ; aucun prix affiché (Déc. 2) |

## Bilan
RGAA : 6 questions conformes, ordre et focus de la fenêtre à vérifier en semaine 6 ; une réserve au code sur le nom accessible des boutons-icônes quand deux lignes ont la même référence. Aucune correction de maquette.
RGPD : conforme ou sans objet.
