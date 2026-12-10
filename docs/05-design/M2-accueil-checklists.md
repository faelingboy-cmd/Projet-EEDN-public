# Écran M2 : accueil commun : checklists appliquées

Maquette : version 1 sur le canevas « Outil de Marc · style graphique et maquettes », page « M2 Accueil commun · maquette v1 » (5 planches mobiles, 07/12).
Checklists : design-system/checklists/rgaa.md et rgpd.md. Passées avec Claude le 07/12 ; contrastes calculés à partir des tokens (formule WCAG), pas encore mesurés avec WebAIM.

## Accessibilité
| # | Thème clair | Thème sombre | Constat | Décision |
|---|---|---|---|---|
| 1. Texte lisible | Conforme | Conforme | Compteurs 17,1:1 sur les cartes ; titres de blocs 15,1:1 ; « Dernière synchronisation » et blocs vides en `couleur-texte-2` 6,3:1 à 7,1:1 ; texte sur jaune 11,7:1. Sombre : 10,8:1 à 12,4:1, secondaire 6,3:1 à 7,2:1 | |
| 2. Éléments visibles | Conforme | Conforme | Bordures des blocs au-dessus de 10:1 ; séparateurs décoratifs ; focus au-dessus de 10:1, focus inverse 17,1:1 | |
| 3. Couleur seule | Conforme | Conforme | Compteurs écrits ; deux boutons jaunes distingués par leur libellé ; connexion écrite | |
| 4. Libellés visibles | Sans objet | Sans objet | Aucun champ ; blocs titrés (« Ce soir », « Demandes de prix ») | |
| 5. Messages d'erreur | Sans objet | Sans objet | Aucune saisie | |
| 6. Ordre et focus | Conforme / à vérifier | Conforme / à vérifier | Ordre : blocs, synchronisation, puis les deux boutons ; focus dessiné (planche 4). À vérifier : lecture des compteurs (libellé et valeur ensemble), focus sur le titre à l'ouverture | À vérifier en semaine 6 |
| 7. Zones à toucher | Conforme | Conforme | Boutons jaunes 56 px, séparés de 10 px ; « Voir les demandes » 52 px ; lignes de compteur non interactives | |
| 7 bis. Interrupteur de thème | Sans objet | À vérifier | Même composant qu'en M4 | Déjà documenté |

## Données personnelles
| # | Résultat | Justification |
|---|---|---|
| 1 | Oui | Compteurs et noms des fournisseurs seulement |
| 2 | Sans objet | Aucune donnée personnelle demandée |
| 3 | Sans objet | Aucun accord demandé |
| 4 | Sans objet | Rien n'est conservé par cet écran |
| 5 | Sans objet | Pas de donnée à corriger ici |
| 6 | Sans objet | Code d'accès sur M1, juste avant |
| 7 | Oui | Données fictives (« Fournisseur 1 » à « Fournisseur 3 », « [n] », « [date] [heure] ») |

## Bilan
RGAA : conforme ; lecture des compteurs à vérifier en semaine 6. RGPD : conforme ou sans objet. Ordre des boutons à faire confirmer par Marc au premier test.
