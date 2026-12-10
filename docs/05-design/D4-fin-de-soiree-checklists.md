# Écran D4 : fin de soirée (PC) : checklists appliquées

Maquette : version 1 sur le canevas « Outil de Marc · style graphique et maquettes », page « D4 Fin de soirée (PC) · maquette v1 » (3 planches PC, 07/12).
Checklists : design-system/checklists/rgaa.md et rgpd.md. Passées avec Claude le 07/12 ; contrastes calculés à partir des tokens (formule WCAG), pas encore mesurés avec WebAIM.

## Accessibilité
| # | Thème clair | Thème sombre | Constat | Décision |
|---|---|---|---|---|
| 1. Texte lisible | Conforme | Conforme | Message de fin et temps 17,1:1 sur la surface ; synchronisation 6,3:1 sur le fond. Sombre : 10,8:1 et 6,3:1 minimum | |
| 2. Éléments visibles | Conforme | Conforme | Bordure du bloc de fin, des cartes et de la barre en `couleur-texte` ; barre pleine 17,1:1 contre son fond (10,7:1 sombre) | |
| 3. Couleur seule | Conforme | Conforme | Fin écrite en texte ; coche verte doublée du message ; avancement écrit | |
| 4. Libellés visibles | Conforme | Conforme | « Temps de saisie ce soir : » avant la durée ; « Voir l'historique des soirées » dit où il mène | |
| 5. Messages d'erreur | Sans objet | Sans objet | Pas de saisie | |
| 6. Ordre et focus | Conforme / à vérifier | Conforme / à vérifier | Message de fin annoncé (zone de statut, wireframe annotation 3) et focus dessus à l'ouverture ; focus dessiné sur le lien et sur « Ouvrir » (planche 2). À vérifier : la durée est lue en entier (« 1 heure 05 minutes » plutôt que « 1 h 05 ») | À vérifier en semaine 6 |
| 7. Zones à toucher | Conforme | Conforme | Lien et boutons de 48 px de haut | |
| 7 bis. Interrupteur de thème | Sans objet | À vérifier | Même composant qu'en M4, dans le bandeau PC | Déjà documenté |

## Données personnelles
| # | Résultat | Justification |
|---|---|---|
| 1 | Oui | Le temps de saisie sert à mesurer l'indicateur de l'objectif 1, rien d'autre |
| 2 | À vérifier | Nouvelle donnée sur l'activité de Marc : à lui dire à l'installation (texte à rédiger) |
| 3 | Sans objet | Mesure faite pour Marc, utilisateur unique ; pas de partage |
| 4 | À vérifier | Durée de conservation du temps de saisie : à définir (rgpd.md) |
| 5 | Oui | Consulter l'historique et supprimer une soirée : dans R1 « Réglages » (décision du 07/12) |
| 6 | Oui | Visible seulement après déverrouillage (P1) |
| 7 | Oui | Données fictives (« [durée] », « [n] », « Fournisseur 1 » à « Fournisseur 3 ») |

## Bilan
RGAA : conforme ; lecture de la durée à vérifier en semaine 6. RGPD : nouvelle donnée (temps de saisie) ajoutée à rgpd.md ; information de Marc et durée de conservation à traiter ; suppression d'une soirée possible dans R1.
