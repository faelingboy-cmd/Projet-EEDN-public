# Écran T3 : enregistrer la réponse : checklists appliquées

Maquette : version 1 sur le canevas « Outil de Marc · style graphique et maquettes », page « T3 Enregistrer la réponse · maquette v1 » (6 planches téléphone, 07/12).
Checklists : design-system/checklists/rgaa.md et rgpd.md. Passées avec Claude le 07/12 ; contrastes calculés à partir des tokens (formule WCAG).

## Accessibilité
| # | Thème clair | Thème sombre | Constat | Décision |
|---|---|---|---|---|
| 1. Texte lisible | Conforme | Conforme | Libellés et choix 17,1:1 ; date et raison en `couleur-texte-2` 6,3:1 ; erreur 5,7:1 | |
| 2. Éléments visibles | Conforme | Conforme | Bordures des boutons radio et du champ en `couleur-texte` ; champ en erreur bordé `couleur-erreur` 3 px | |
| 3. Couleur seule | Conforme | Conforme | Choix coché : point plein et texte en gras ; erreur avec ⚠ et texte | |
| 4. Libellés visibles | Conforme | Conforme | Intitulé du groupe ; « (obligatoire) » dans le libellé du prix ; le bouton dit le statut enregistré | |
| 5. Messages d'erreur | Conforme | Conforme | « Prix donné au garagiste : indiquez le prix. » ; bouton inactif avec la raison | |
| 6. Ordre et focus | Conforme / à vérifier | Conforme / à vérifier | Focus sur le groupe à l'ouverture ; apparition du champ prix après le choix. À vérifier : le champ qui apparaît est annoncé ; message de confirmation annoncé sur T1 | À vérifier en semaine 6 |
| 7. Zones à toucher | Conforme | Conforme | Lignes de boutons radio et champ de 52 px | |
| 7 bis. Interrupteur de thème | Conforme | À vérifier | Même composant qu'en M4 | Déjà documenté |

## Données personnelles
| # | Résultat | Justification |
|---|---|---|
| 1 | Oui | Réponse et prix : ce qui a été dit au garagiste |
| 2 à 3 | Sans objet | Pas de donnée personnelle demandée |
| 4 | À vérifier | Durée de conservation des demandes et réponses : à définir (rgpd.md) |
| 5 | Oui | « Remettre à traiter » depuis T2 |
| 6 | Oui | Prix confidentiel, visible après déverrouillage, jamais montré au garagiste |
| 7 | Oui | Données fictives |

## Bilan
RGAA : conforme ; annonce du champ prix à vérifier en semaine 6. RGPD : rien de nouveau ; prix confidentiel déjà couvert par rgpd.md.
