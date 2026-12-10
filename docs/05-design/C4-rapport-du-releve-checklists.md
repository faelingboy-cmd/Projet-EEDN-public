# Écran C4 : rapport du relevé (PC) : checklists appliquées

Maquette : version 1 sur le canevas « Outil de Marc · style graphique et maquettes », page « C4 Rapport du relevé (PC) · maquette v1 » (9 planches PC, 07/12).
Checklists : design-system/checklists/rgaa.md et rgpd.md. Passées avec Claude le 07/12 ; contrastes calculés à partir des tokens (formule WCAG).

## Accessibilité
| # | Thème clair | Thème sombre | Constat | Décision |
|---|---|---|---|---|
| 1. Texte lisible | Conforme | Conforme | Tableau 17,1:1 ; aide et bouton inactif en `couleur-texte-2` 7,1:1. Sombre : 10,8:1 et 6,3:1 minimum | |
| 2. Éléments visibles | Conforme | Conforme | Tableau et boutons radio bordés en `couleur-texte` | |
| 3. Couleur seule | Conforme | Conforme | Résultat écrit (type + état), icône en plus ; aucune couleur pour distinguer un écart (annotation 6) | |
| 4. Libellés visibles | Conforme | Conforme | Vrai tableau (`th scope="col"`, légende) ; « Voir » nommé « Voir l'écart de la commande [n°] » ; « — » lu « non présent » ; filtre en groupe de boutons radio nommé « Afficher » | |
| 5. Messages d'erreur | Sans objet | Sans objet | Pas de saisie ; la raison du bouton inactif est écrite | |
| 6. Ordre et focus | Conforme / à tester | Conforme / à tester | Ordre : menu, titre, résumé, filtre, tableau, bouton ; focus dessiné. Vérifié le 07/12 : le changement de filtre est annoncé (« [n] écarts affichés » / « [n] lignes affichées », zone d'état dans la maquette) et le focus reste sur le filtre ; retour de C5 : focus sur le « Voir » de la ligne ouverte (écrit dans la fiche). Une maquette ne s'écoute pas : test au lecteur d'écran sur le prototype | Spécifié ; test en semaine 6 |
| 7. Zones à toucher | Conforme | Conforme | Boutons radio et bouton de 48 à 52 px ; « Voir » agrandi à 48 × 48 px le 07/12 (il faisait 40 px de haut) | Corrigé |
| 7 bis. Interrupteur de thème | Sans objet | À vérifier | Même composant qu'en M4 | Déjà documenté |

## Données personnelles
| # | Résultat | Justification |
|---|---|---|
| 1 | Oui | Le rapport est la raison d'être de l'objectif 3 |
| 2 à 3 | Sans objet | Pas de saisie |
| 4 | À vérifier | Durée de conservation des relevés et des écarts : à définir (rgpd.md) |
| 5 | Sans objet | Consultation ; le traitement se fait en C5 et C6 |
| 6 | Oui | Montants visibles après déverrouillage seulement (annotation 7) |
| 7 | Oui | Données fictives |

## Bilan
RGAA : conforme ; « Voir » agrandi à 48 px, annonce du filtre et retour de focus spécifiés le 07/12, à tester au lecteur d'écran sur le prototype (semaine 6). RGPD : rien de nouveau.
