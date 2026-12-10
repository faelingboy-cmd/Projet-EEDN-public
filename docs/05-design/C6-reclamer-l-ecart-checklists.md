# Écran C6 : réclamer l'écart (PC) : checklists appliquées

Maquette : version 1 sur le canevas « Outil de Marc · style graphique et maquettes », page « C6 Réclamer l'écart (PC) · maquette v1 » (6 planches PC, 08/12).
Checklists : design-system/checklists/rgaa.md et rgpd.md. Passées avec Claude le 08/12.

## Accessibilité
| # | Thème clair | Thème sombre | Constat | Décision |
|---|---|---|---|---|
| 1. Texte lisible | Conforme | Conforme | Textes 17,1:1 ; libellés en `couleur-texte-2` 7,1:1 ; erreur en `couleur-erreur` | |
| 2. Éléments visibles | Conforme | Conforme | Champs bordés en `couleur-texte`, en erreur 3 px `couleur-erreur` | |
| 3. Couleur seule | Conforme | Conforme | Erreur : icône + texte | |
| 4. Libellés visibles | Conforme | Conforme | Libellé au-dessus de chaque champ, « (non renseigné) » écrit ; le bouton dit qu'il ouvre la messagerie (annotation 6) | |
| 5. Messages d'erreur | Conforme | Conforme | Dit quoi corriger et donne la forme attendue | |
| 6. Ordre et focus | Conforme / à tester | Conforme / à tester | Focus dans la fenêtre à l'ouverture, Échap ferme, retour sur « Réclamer cet écart » ; message de confirmation annoncé | Test en semaine 6 |
| 7. Zones à toucher | Conforme | Conforme | Champs 48 px, boutons 52 px | |
| 7 bis. Interrupteur de thème | Sans objet | À vérifier | Même composant qu'en M4 | Déjà documenté |

## Données personnelles
| # | Résultat | Justification |
|---|---|---|
| 1 | Oui | Coordonnées du fournisseur nécessaires pour réclamer |
| 2 | Oui | Seuls le téléphone et l'email, et seulement s'ils manquent |
| 3 | Sans objet | Données professionnelles d'une entreprise |
| 4 | À vérifier | Durée de conservation des fournisseurs : à définir (rgpd.md) |
| 5 | Oui | Aucun envoi automatique : Marc relit et envoie lui-même |
| 6 | Oui | Sur le PC, après déverrouillage |
| 7 | Oui | Données fictives |

## Bilan
RGAA : conforme ; focus et annonce à tester en semaine 6. RGPD : rien de nouveau ; l'email préremplis contient la différence de commission, envoyé par Marc lui-même.
