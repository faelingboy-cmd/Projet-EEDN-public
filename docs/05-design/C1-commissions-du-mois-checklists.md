# Écran C1 : commissions du mois (PC) : checklists appliquées

Maquette : version 1 sur le canevas « Outil de Marc · style graphique et maquettes », page « C1 Commissions du mois (PC) · maquette v1 » (6 planches PC, 07/12).
Checklists : design-system/checklists/rgaa.md et rgpd.md. Passées avec Claude le 07/12 ; contrastes calculés à partir des tokens (formule WCAG).

## Accessibilité
| # | Thème clair | Thème sombre | Constat | Décision |
|---|---|---|---|---|
| 1. Texte lisible | Conforme | Conforme | Cartes 17,1:1 ; dates en `couleur-texte-2` 7,1:1 ; « Mois suivant » inactif 6,3:1 sur le fond. Sombre : 10,8:1 et 6,3:1 minimum | |
| 2. Éléments visibles | Conforme | Conforme | Bordures des cartes et des boutons en `couleur-texte` ; trait jaune de la page active | |
| 3. Couleur seule | Conforme | Conforme | États écrits (« À contrôler », « Contrôlé ✓ », « Pas encore de relevé ») | |
| 4. Libellés visibles | Conforme | Conforme | Nom du fournisseur en titre ; boutons nommés avec le fournisseur | |
| 5. Messages d'erreur | Sans objet | Sans objet | Pas de saisie | |
| 6. Ordre et focus | Conforme / à vérifier | Conforme / à vérifier | Ordre : menu, titre, mois, synthèse, cartes ; focus dessiné. À vérifier : changement de mois annoncé ; retour de C4 avec le focus sur le bouton de la carte | À vérifier en semaine 6 |
| 7. Zones à toucher | Conforme | Conforme | Boutons et liens de 48 px | |
| 7 bis. Interrupteur de thème | Sans objet | À vérifier | Même composant qu'en M4 | Déjà documenté |

## Données personnelles
| # | Résultat | Justification |
|---|---|---|
| 1 | Oui | États et nombres seulement |
| 2 à 3 | Sans objet | Pas de saisie |
| 4 | À vérifier | Durée de conservation des relevés : à définir (rgpd.md) ; temps de contrôle mesuré (nouvelle donnée, R1) |
| 5 | Sans objet | Consultation |
| 6 | Oui | Revenus de Marc : sur le PC, après déverrouillage (P1) |
| 7 | Oui | Données fictives |

## Bilan
RGAA : conforme ; annonce du changement de mois à vérifier en semaine 6. RGPD : nouvelle donnée « temps de contrôle » ajoutée à rgpd.md.
