# Écran N4 : saisir la demande de prix : checklists appliquées

Maquette : version 1 sur le canevas « Outil de Marc · style graphique et maquettes », page « N4 Saisir la demande · maquette v1 » (7 planches téléphone, 07/12).
Checklists : design-system/checklists/rgaa.md et rgpd.md. Passées avec Claude le 07/12 ; contrastes calculés à partir des tokens (formule WCAG), pas encore mesurés avec WebAIM.

## Accessibilité
| # | Thème clair | Thème sombre | Constat | Décision |
|---|---|---|---|---|
| 1. Texte lisible | Conforme | Conforme | Libellés et saisies 17,1:1 sur la surface ; texte d'étape en `couleur-texte-2` 6,3:1 sur le fond ; message ℹ en `couleur-texte` 17,1:1 sur la surface (composant Message ; la v1 de la checklist le donnait en `couleur-texte-2`, corrigé le 09/12 d'après la page HTML) ; alerte en `couleur-erreur` 5,7:1 sur la surface. Sombre : 10,8:1 et 6,3:1 minimum | |
| 2. Éléments visibles | Conforme | Conforme | Bordures des champs, de la zone de note et du rail de l'interrupteur en `couleur-texte` ; curseur de l'interrupteur contrasté dans les deux états | |
| 3. Couleur seule | Conforme | Conforme | État de l'urgence écrit (« Oui » / « Non ») en plus de la position du curseur ; erreurs avec ⚠ et texte | |
| 4. Libellés visibles | Conforme | Conforme | « (facultatif) » écrit dans les libellés ; interrupteur nommé « Demande urgente » ; « − » et « + » nommés | |
| 5. Messages d'erreur | Conforme | Conforme | « Indiquez une référence ou une note pour enregistrer la demande. » dit quoi faire ; focus sur Référence | |
| 6. Ordre et focus | Conforme / à vérifier | Conforme / à vérifier | Ordre : garage, référence, quantité, note, urgence, enregistrer ; focus dessiné sur Référence, « + », l'interrupteur, le bouton. Vérifié le 09/12 sur la page HTML : champ quantité vide annoncé « Quantité non précisée. ». À vérifier avec TalkBack : état de l'interrupteur annoncé (« activé / désactivé ») | À vérifier en semaine 6 |
| 7. Zones à toucher | Conforme | Conforme | Ligne de l'interrupteur, « − », « + » et champs de 48 px de haut au moins | |
| 7 bis. Interrupteur de thème | Conforme | À vérifier | Même composant qu'en M4 | Déjà documenté |

## Données personnelles
| # | Résultat | Justification |
|---|---|---|
| 1 | Oui | Référence, quantité, note, urgence : ce qu'il faut pour répondre au garagiste |
| 2 | Sans objet | Pas de donnée personnelle demandée |
| 3 | Sans objet | Pas d'accord demandé |
| 4 | À vérifier | Durée de conservation des demandes : à définir (rgpd.md) |
| 5 | Oui | Demande modifiable en T4 |
| 6 | Oui | Le garagiste peut voir l'écran : aucune autre demande ni aucun prix affiché |
| 7 | Oui | Données fictives (« Garage A », « Réf. 0000 », note d'exemple) ; la note libre ne doit contenir que l'utile (minimisation) |

## Bilan
RGAA : conforme ; annonce de la quantité vide vérifiée le 09/12 ; annonce de l'interrupteur à vérifier avec TalkBack. RGPD : rien de nouveau ; durée de conservation des demandes à définir.
