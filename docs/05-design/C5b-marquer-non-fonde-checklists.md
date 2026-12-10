# Écran C5b : marquer un écart « Non fondé » (PC) : checklists appliquées

Maquette : version 1 sur le canevas « Outil de Marc · style graphique et maquettes », page « C5b Marquer « Non fondé » (PC) · maquette v1 » (5 planches PC, 08/12).
Checklists : design-system/checklists/rgaa.md et rgpd.md. Passées avec Claude le 08/12.

## Accessibilité
| # | Thème clair | Thème sombre | Constat | Décision |
|---|---|---|---|---|
| 1. Texte lisible | Conforme | Conforme | Textes 17,1:1, phrase d'annulation en `couleur-texte-2` 7,1:1 ; sombre 10,8:1 et 6,3:1 minimum | |
| 2. Éléments visibles | Conforme | Conforme | Fenêtre et boutons bordés, fond grisé | |
| 3. Couleur seule | Conforme | Conforme | Statut d'avant et d'après écrits | |
| 4. Libellés visibles | Conforme | Conforme | Le bouton dit ce qu'il fait ; rappel de l'écart écrit | |
| 5. Messages d'erreur | Sans objet | Sans objet | Pas de saisie | |
| 6. Ordre et focus | Conforme / à tester | Conforme / à tester | Focus sur « Annuler » à l'ouverture, Échap ferme, focus revient sur le bouton de C5 ; message de confirmation annoncé (annotation 4) | Test au lecteur d'écran en semaine 6 |
| 7. Zones à toucher | Conforme | Conforme | Boutons 52 px | |
| 7 bis. Interrupteur de thème | Sans objet | À vérifier | Même composant qu'en M4 | Déjà documenté |

## Données personnelles
| # | Résultat | Justification |
|---|---|---|
| 1 à 4 | Sans objet | Pas de nouvelle donnée |
| 5 | Oui | Confirmation avant changement ; annulable ensuite |
| 6 | Oui | Sur le PC, après déverrouillage |
| 7 | Oui | Données fictives |

## Bilan
RGAA : conforme ; piège du focus et annonce à tester en semaine 6. RGPD : rien de nouveau.
