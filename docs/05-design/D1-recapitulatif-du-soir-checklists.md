# Écran D1 : récapitulatif du soir (PC) : checklists appliquées

Maquette : version 1 sur le canevas « Outil de Marc · style graphique et maquettes », page « D1 Récapitulatif du soir (PC) · maquette v1 » (7 planches PC, 07/12).
Checklists : design-system/checklists/rgaa.md et rgpd.md. Passées avec Claude le 07/12 ; contrastes calculés à partir des tokens (formule WCAG), pas encore mesurés avec WebAIM.

## Accessibilité
| # | Thème clair | Thème sombre | Constat | Décision |
|---|---|---|---|---|
| 1. Texte lisible | Conforme | Conforme | Titres et « [n] lignes à saisir » 17,1:1 sur la carte ; « [n] garages » et « Dernière synchronisation » en `couleur-texte-2` 7,1:1 sur la carte, 6,3:1 sur le fond ; menu blanc sur le bandeau 17,1:1. Sombre : 10,8:1 et 6,3:1 minimum, menu 18,6:1 | |
| 2. Éléments visibles | Conforme | Conforme | Bordures des cartes, des boutons « Ouvrir » et de la barre d'avancement en `couleur-texte` (17,1:1 clair, 10,8:1 sombre) ; remplissage de la barre contre son fond 17,1:1 clair, 10,7:1 sombre ; trait de la page active en jaune 12,7:1 | |
| 3. Couleur seule | Conforme | Conforme | Avancement écrit en texte (« Lignes saisies : [n] sur [n] »), la barre est masquée aux lecteurs d'écran ; page active en gras et soulignée ; cartes vides écrites « 0 ligne à saisir » | |
| 4. Libellés visibles | Conforme | Conforme | Nom du fournisseur en titre de niveau 2 sur chaque carte ; « Ouvrir » complété dans le nom accessible (« Ouvrir Fournisseur 1 ») | |
| 5. Messages d'erreur | Sans objet | Sans objet | Pas de saisie sur D1 ; « Rien à saisir ce soir. » et l'encart « Hors connexion » sont des messages d'état annoncés (zone de statut) ; l'alerte de synchronisation est annoncée (⚠ + texte) | |
| 6. Ordre et focus | Conforme / à vérifier | Conforme / à vérifier | Ordre : menu, titre, avancement, cartes de gauche à droite ; focus sur le titre à l'ouverture ; focus dessiné sur un lien du menu et sur « Ouvrir » (planche 5). À vérifier : retour du focus sur le « Ouvrir » de la carte en revenant de D2 | À vérifier en semaine 6 |
| 7. Zones à toucher | Conforme | Conforme | Liens de menu et boutons « Ouvrir » de 48 px de haut | |
| 7 bis. Interrupteur de thème | Sans objet | À vérifier | Même composant qu'en M4, dans le bandeau PC | Déjà documenté |

## Données personnelles
| # | Résultat | Justification |
|---|---|---|
| 1 | Oui | Seulement des nombres de lignes et de garages, par fournisseur |
| 2 | Sans objet | Aucun nom de garage ni coordonnée sur D1 |
| 3 | Sans objet | Pas de nouvelle donnée collectée |
| 4 | À vérifier | Durée de conservation des commandes : à définir (rgpd.md) ; les lignes anciennes restent tant qu'elles ne sont pas saisies |
| 5 | Sans objet | Corrections des lignes en D3, des garages en G1 |
| 6 | Oui | Code d'accès sur P1 avant D1 |
| 7 | Oui | Données fictives (« Fournisseur 1 » à « Fournisseur 3 », « [n] », « [date] [heure] ») |

## Bilan
RGAA : conforme ; retour du focus depuis D2 à vérifier en semaine 6. RGPD : rien de nouveau ; durée de conservation des commandes toujours à définir.
