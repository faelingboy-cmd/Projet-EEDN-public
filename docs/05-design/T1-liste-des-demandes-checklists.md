# Écran T1 : liste des demandes : checklists appliquées

Maquette : version 1 sur le canevas « Outil de Marc · style graphique et maquettes », page « T1 Liste des demandes · maquette v1 » (6 planches téléphone, 07/12).
Checklists : design-system/checklists/rgaa.md et rgpd.md. Passées avec Claude le 07/12 ; contrastes calculés à partir des tokens (formule WCAG).

## Accessibilité
| # | Thème clair | Thème sombre | Constat | Décision |
|---|---|---|---|---|
| 1. Texte lisible | Conforme | Conforme | Lignes 17,1:1 sur la surface ; dates et onglets inactifs en `couleur-texte-2` 7,1:1 sur la surface, 6,3:1 sur le fond ; « URGENT » 12,7:1. Sombre : 10,8:1 et 6,3:1 minimum | |
| 2. Éléments visibles | Conforme | Conforme | Trait de l'onglet actif en `couleur-texte` (17,1:1) ; bordures des étiquettes et de la liste | |
| 3. Couleur seule | Conforme | Conforme | Étiquettes écrites (« URGENT », « À COMPLÉTER ») ; onglet actif en gras + trait + annoncé | |
| 4. Libellés visibles | Conforme | Conforme | Onglets non abrégés, compteur écrit | |
| 5. Messages d'erreur | Sans objet | Sans objet | Pas de saisie ; onglets vides avec un texte | |
| 6. Ordre et focus | Conforme / à vérifier | Conforme / à vérifier | Ordre : onglets, liste ; ligne entière entourée au focus. À vérifier : onglets en rôle « tablist », flèches gauche/droite ; nom de la ligne lu en entier (garage, étiquettes, référence, date) | À vérifier en semaine 6 |
| 7. Zones à toucher | Conforme | Conforme | Onglets de 48 px ; lignes de plus de 48 px | |
| 7 bis. Interrupteur de thème | Conforme | À vérifier | Même composant qu'en M4 | Déjà documenté |

## Données personnelles
| # | Résultat | Justification |
|---|---|---|
| 1 | Oui | Ce qu'il faut pour choisir la demande à traiter |
| 2 à 5 | Sans objet | Pas de saisie |
| 6 | Oui | Liste vue par Marc seul (le traitement se fait hors visite) ; déverrouillage N1 |
| 7 | Oui | Données fictives |

## Bilan
RGAA : conforme ; comportement des onglets au clavier à vérifier en semaine 6. RGPD : rien de nouveau.
