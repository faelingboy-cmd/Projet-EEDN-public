# Écran C3 : vérifier les lignes lues (PC) : checklists appliquées

Maquette : version 1 sur le canevas « Outil de Marc · style graphique et maquettes », page « C3 Vérifier les lignes lues (PC) · maquette v1 » (8 planches PC, 07/12).
Checklists : design-system/checklists/rgaa.md et rgpd.md. Passées avec Claude le 07/12 ; contrastes calculés à partir des tokens (formule WCAG).

## Accessibilité
| # | Thème clair | Thème sombre | Constat | Décision |
|---|---|---|---|---|
| 1. Texte lisible | Conforme | Conforme | Lignes 17,1:1 ; « Le relevé n'indique pas de total. » et bouton inactif en `couleur-texte-2` 7,1:1 ; alerte en `couleur-erreur`, comme C2. Sombre : 10,8:1 et 6,3:1 minimum | |
| 2. Éléments visibles | Conforme | Conforme | Tableau bordé en `couleur-texte`, séparateurs de lignes en `couleur-fine` (décoratifs) | |
| 3. Couleur seule | Conforme | Conforme | Alerte : icône triangle + texte | |
| 4. Libellés visibles | Conforme | Conforme | Vrai tableau : en-têtes de colonnes (`th scope="col"`), légende pour les lecteurs d'écran, ligne de total en `th scope="row"` (annotation 6) | |
| 5. Messages d'erreur | Conforme | Conforme | Alerte des totaux annoncée, nomme le problème et la consigne | |
| 6. Ordre et focus | Conforme / à vérifier | Conforme / à vérifier | Ordre : menu, titre, nombre de lignes, tableau, actions ; focus dessiné. À vérifier : défilement du tableau au clavier ; annonce de « Comparaison … en cours » | À vérifier en semaine 6 |
| 7. Zones à toucher | Conforme | Conforme | Boutons de 52 px, bouton texte de 48 px | |
| 7 bis. Interrupteur de thème | Sans objet | À vérifier | Même composant qu'en M4 | Déjà documenté |

## Données personnelles
| # | Résultat | Justification |
|---|---|---|
| 1 | Oui | Lignes nécessaires à la comparaison (US05) |
| 2 à 3 | Sans objet | Pas de saisie |
| 4 | À vérifier | Durée de conservation des relevés : à définir (rgpd.md) ; rien n'est enregistré avant « Comparer à mes commandes » |
| 5 | Oui | Abandon possible sans trace (« Ce n'est pas le bon fichier », lecture incorrecte) |
| 6 | Oui | Revenus de Marc : sur le PC, après déverrouillage |
| 7 | Oui | Données fictives |

## Bilan
RGAA : conforme ; défilement au clavier et annonce de la comparaison à vérifier en semaine 6. RGPD : rien de nouveau dans rgpd.md.
