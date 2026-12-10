# Écran C3b : relevé illisible ou incomplet (PC) : checklists appliquées

Maquette : version 1 sur le canevas « Outil de Marc · style graphique et maquettes », page « C3b Relevé illisible (PC) · maquette v1 » (8 planches PC, 07/12), plus la planche C1-7 (« Contrôlé hors de l'outil »).
Checklists : design-system/checklists/rgaa.md et rgpd.md. Passées avec Claude le 07/12 ; contrastes calculés à partir des tokens (formule WCAG).

## Accessibilité
| # | Thème clair | Thème sombre | Constat | Décision |
|---|---|---|---|---|
| 1. Texte lisible | Conforme | Conforme | Message en `couleur-erreur` 5,7:1 sur surface ; phrase d'aide en `couleur-texte-2` 6,3:1 sur le fond. Sombre : `couleur-erreur` #F0948A 6,5:1 sur surface | Corrigé avant publication : la planche sombre utilisait d'abord l'erreur claire (#C12F2F), illisible sur fond sombre |
| 2. Éléments visibles | Conforme | Conforme | Bloc bordé de 3 px en `couleur-erreur` | |
| 3. Couleur seule | Conforme | Conforme | Icône triangle + texte + « Cause : » écrit | |
| 4. Libellés visibles | Conforme | Conforme | Le bouton texte est précédé d'une phrase qui dit à quoi il sert | |
| 5. Messages d'erreur | Conforme | Conforme | Dit ce qui s'est passé, pourquoi, et quoi faire (annotations 1, 2) | |
| 6. Ordre et focus | Conforme / à vérifier | Conforme / à vérifier | Focus sur le bloc d'erreur à l'ouverture (annotation 5), puis bouton texte, « Annuler », « Déposer un autre fichier » ; fenêtre : focus sur « Annuler ». À vérifier : annonce du bloc à l'ouverture | À vérifier en semaine 6 |
| 7. Zones à toucher | Conforme | Conforme | Boutons de 52 px, bouton texte de 48 px | |
| 7 bis. Interrupteur de thème | Sans objet | À vérifier | Même composant qu'en M4 | Déjà documenté |

## Données personnelles
| # | Résultat | Justification |
|---|---|---|
| 1 | Oui | Aucune ligne enregistrée en cas d'échec (annotation 4) |
| 2 à 3 | Sans objet | Pas de saisie |
| 4 | À vérifier | Marquage « Contrôlé hors de l'outil » (fournisseur, mois, date) : même durée de conservation que les relevés, à définir |
| 5 | Oui | Le marquage n'empêche pas d'ajouter le relevé plus tard |
| 6 | Oui | Sur le PC, après déverrouillage |
| 7 | Oui | Données fictives |

## Bilan
RGAA : conforme après correction de la couleur d'erreur en thème sombre ; annonce du bloc à vérifier en semaine 6. RGPD : marquage couvert par la ligne « Relevés de commissions » de rgpd.md.
