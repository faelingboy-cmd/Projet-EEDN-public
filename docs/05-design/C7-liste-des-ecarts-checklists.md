# Écran C7 : liste des écarts par fournisseur (PC) : checklists appliquées

Maquette : version 1 sur le canevas « Outil de Marc · style graphique et maquettes », page « C7 Liste des écarts (PC) · maquette v1 » (9 planches PC, 08/12).
Checklists : design-system/checklists/rgaa.md et rgpd.md. Passées avec Claude le 08/12.

## Accessibilité
| # | Thème clair | Thème sombre | Constat | Décision |
|---|---|---|---|---|
| 1. Texte lisible | Conforme | Conforme | Tableau 17,1:1 ; onglets inactifs en `couleur-texte` ; bouton inactif en `couleur-texte-2` 7,1:1 ; sombre 10,8:1 et 6,3:1 minimum | |
| 2. Éléments visibles | Conforme | Conforme | Onglet actif : gras + trait de 4 px ; tableau et boutons bordés | |
| 3. Couleur seule | Conforme | Conforme | Statut et type écrits en texte (annotation 5) | |
| 4. Libellés visibles | Conforme | Conforme | Vrai tableau avec en-têtes ; listes déroulantes avec libellé ; chaque bouton « Réglé » et « Voir » nommé avec la commande | |
| 5. Messages d'erreur | Sans objet | Sans objet | Pas de saisie ; message de confirmation annoncé avec « Annuler » | |
| 6. Ordre et focus | Conforme / à tester | Conforme / à tester | Ordre : menu, titre, filtres, onglets, tableau ; onglets au clavier (flèches) ; après « Réglé », focus sur « Annuler » du message | Test en semaine 6 |
| 7. Zones à toucher | Conforme | Conforme | Onglets 48 px, boutons « Réglé » 44 px de haut (PC), « Voir » 48 px | |
| 7 bis. Interrupteur de thème | Sans objet | À vérifier | Même composant qu'en M4 | Déjà documenté |

## Données personnelles
| # | Résultat | Justification |
|---|---|---|
| 1 | Oui | Suivi des écarts à réclamer (US04) |
| 2 à 3 | Sans objet | Pas de saisie |
| 4 | À vérifier | Durée de conservation des écarts : à définir (rgpd.md) |
| 5 | Oui | « Réglé » annulable |
| 6 | Oui | Sur le PC, après déverrouillage |
| 7 | Oui | Données fictives |

## Bilan
RGAA : conforme ; navigation des onglets et focus après « Réglé » à tester en semaine 6. RGPD : rien de nouveau.
