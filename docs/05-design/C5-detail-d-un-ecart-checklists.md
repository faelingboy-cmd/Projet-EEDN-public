# Écran C5 : détail d'un écart (PC) : checklists appliquées

Maquette : version 1 sur le canevas « Outil de Marc · style graphique et maquettes », page « C5 Détail d'un écart (PC) · maquette v1 » (9 planches PC, 08/12).
Checklists : design-system/checklists/rgaa.md et rgpd.md. Passées avec Claude le 08/12 ; contrastes calculés à partir des tokens (formule WCAG).

## Accessibilité
| # | Thème clair | Thème sombre | Constat | Décision |
|---|---|---|---|---|
| 1. Texte lisible | Conforme | Conforme | Valeurs 17,1:1 ; libellés, phrases d'explication et « aucune trouvée » en `couleur-texte-2` 7,1:1. Sombre : 10,8:1 et 6,3:1 minimum | |
| 2. Éléments visibles | Conforme | Conforme | Blocs et boutons bordés en `couleur-texte` | |
| 3. Couleur seule | Conforme | Conforme | Statut et type écrits ; différence écrite en mots | |
| 4. Libellés visibles | Conforme | Conforme | Paires libellé / valeur en liste de définitions (`dl`) ; titres de niveau 1, 2, 3 ; boutons qui disent ce qu'ils font (annotation 7) | |
| 5. Messages d'erreur | Sans objet | Sans objet | Pas de saisie | |
| 6. Ordre et focus | Conforme / à tester | Conforme / à tester | Ordre : menu, retour, titre, statut, type, blocs, actions ; focus dessiné ; retour à C4 sur le « Voir » de la ligne (spécifié) | Test au lecteur d'écran en semaine 6 |
| 7. Zones à toucher | Conforme | Conforme | Lien retour 48 px de haut, boutons 52 px | |
| 7 bis. Interrupteur de thème | Sans objet | À vérifier | Même composant qu'en M4 | Déjà documenté |

## Données personnelles
| # | Résultat | Justification |
|---|---|---|
| 1 | Oui | Le détail est nécessaire pour décider de réclamer |
| 2 à 3 | Sans objet | Pas de saisie |
| 4 | À vérifier | Durée de conservation des écarts : à définir (rgpd.md) |
| 5 | Oui | « Non fondé » confirmé (C5b) et annulable |
| 6 | Oui | Revenus visibles après déverrouillage seulement |
| 7 | Oui | Données fictives |

## Bilan
RGAA : conforme ; retour de focus à tester en semaine 6. RGPD : rien de nouveau.
