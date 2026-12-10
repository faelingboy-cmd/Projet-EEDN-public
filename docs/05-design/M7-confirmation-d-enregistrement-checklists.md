# Écran M7 : confirmation d'enregistrement : checklists appliquées

Maquette : version 1 sur le canevas « Outil de Marc · style graphique et maquettes », page « M7 Confirmation d'enregistrement · maquette v1 » (4 planches mobiles, 07/12).
Checklists : design-system/checklists/rgaa.md et rgpd.md.
Passées avec Claude le 07/12 ; contrastes calculés à partir des tokens de style-guide.md (formule WCAG), pas encore mesurés avec WebAIM ; écarts décidés par moi.
Pas de version desktop : M7 n'existe que sur le téléphone (wireframe v2, Objectif 1, page 13).

## Accessibilité
| # | Thème clair | Thème sombre | Constat | Décision |
|---|---|---|---|---|
| 1. Texte lisible | Conforme | Conforme | Clair : « Commande enregistrée » 15,1:1 ; « Commande synchronisée » en succès 4,67:1 sur le fond (AA de peu, même valeur mesurée qu'en M4) ; « [n] lignes ajoutées… » 6,3:1 ; texte sur jaune 11,7:1. Sombre : texte 12,4:1 ; succès 8,0:1 ; secondaire 7,2:1 | |
| 2. Éléments visibles | Conforme | Conforme | Icône ✓ 4,67:1 (clair) et 8,0:1 (sombre), au-dessus de 3:1 ; focus au-dessus de 10:1, focus inverse 17,1:1 sur le bandeau | |
| 3. Couleur seule | Conforme | Conforme | Confirmation par l'icône ✓ et le texte ; hors connexion : ⊘ et texte | |
| 4. Libellés visibles | Sans objet | Sans objet | Aucun champ | |
| 5. Messages d'erreur | Sans objet | Sans objet | Aucune saisie | |
| 6. Ordre et focus | Conforme / à vérifier | Conforme / à vérifier | Focus dessiné sur « + Nouvelle commande », « Retour à l'accueil » et l'interrupteur (planche 3). À vérifier : annonce automatique de « Commande enregistrée » à l'ouverture, focus ensuite sur « + Nouvelle commande », annonce de « Commande synchronisée » quand la connexion revient, retour du téléphone vers M2 | À vérifier en semaine 6 |
| 7. Zones à toucher | Conforme | Conforme | « + Nouvelle commande » 56 px ; « Retour à l'accueil » 48 px de haut ; interrupteur 48 × 48 px | |
| 7 bis. Interrupteur de thème | Sans objet | À vérifier | Même composant qu'en M4 | Déjà documenté : decisions.md (04/12) |

## Données personnelles
| # | Résultat | Justification |
|---|---|---|
| 1 | Oui | Seul le nombre de lignes est affiché |
| 2 | Sans objet | Aucune donnée personnelle demandée |
| 3 | Sans objet | Aucun accord demandé |
| 4 | Sans objet | Conservation des commandes traitée dans rgpd.md (« à définir ») |
| 5 | Oui | La commande enregistrée se corrige le soir en D2 / D3 (décision du 07/12) |
| 6 | Sans objet | Code d'accès sur M1 |
| 7 | Oui | Données fictives (« [n] ») ; aucun prix |

## Bilan
RGAA : conforme ; annonces et focus à vérifier en semaine 6. Aucune correction de maquette.
RGPD : conforme ou sans objet.
