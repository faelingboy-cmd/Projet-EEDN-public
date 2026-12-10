# Écran C10 : règles de commission (PC) : checklists appliquées

Maquette : version 1 sur le canevas « Outil de Marc · style graphique et maquettes », page « C10 Règles de commission (PC) · maquette v1 » (7 planches PC, 08/12), plus la planche C3-9.
Checklists : design-system/checklists/rgaa.md et rgpd.md. Passées avec Claude le 08/12.

## Accessibilité
| # | Thème clair | Thème sombre | Constat | Décision |
|---|---|---|---|---|
| 1. Texte lisible | Conforme | Conforme | Textes 17,1:1 ; phrase d'aide en `couleur-texte-2` 7,1:1 ; erreur en `couleur-erreur` | |
| 2. Éléments visibles | Conforme | Conforme | Champs bordés en `couleur-texte` ; en lecture (hors connexion) bordure `couleur-fine`, texte `couleur-texte-2` | |
| 3. Couleur seule | Conforme | Conforme | « Aucune règle » écrit, icône en plus | |
| 4. Libellés visibles | Conforme | Conforme | Libellés au-dessus, unité « (%) » dans le libellé (annotation 6) ; chaque carte a un titre de niveau 2 avec le fournisseur | |
| 5. Messages d'erreur | Conforme | Conforme | Dit quoi écrire, sous le champ | |
| 6. Ordre et focus | Conforme / à tester | Conforme / à tester | Ordre : titre, cartes de gauche à droite, bouton ; message « Règles enregistrées. » annoncé | Test en semaine 6 |
| 7. Zones à toucher | Conforme | Conforme | Champs 48 px, bouton 52 px | |
| 7 bis. Interrupteur de thème | Sans objet | À vérifier | Même composant qu'en M4 | Déjà documenté |

## Données personnelles
| # | Résultat | Justification |
|---|---|---|
| 1 | Oui | Nécessaire au calcul de la commission attendue |
| 2 | Oui | Une description et un taux, rien d'autre |
| 3 | Sans objet | Paramètre saisi par Marc |
| 4 | À vérifier | Durée de conservation des règles : à définir (rgpd.md) |
| 5 | Oui | Modifiable à tout moment ; les relevés passés gardent leur règle |
| 6 | Oui | Sur le PC, après déverrouillage |
| 7 | Oui | Données fictives |

## Bilan
RGAA : conforme ; à tester en semaine 6. RGPD : rien de nouveau.
