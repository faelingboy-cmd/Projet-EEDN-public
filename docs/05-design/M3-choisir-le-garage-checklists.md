# Écran M3 : choisir le garage : checklists appliquées

Maquette : version 1 sur le canevas « Outil de Marc · style graphique et maquettes », page « M3 Choisir le garage · maquette v1 » (7 planches mobiles, 07/12).
Checklists : design-system/checklists/rgaa.md et rgpd.md. Passées avec Claude le 07/12 ; contrastes calculés à partir des tokens (formule WCAG), pas encore mesurés avec WebAIM.

## Accessibilité
| # | Thème clair | Thème sombre | Constat | Décision |
|---|---|---|---|---|
| 1. Texte lisible | Conforme | Conforme | Noms des garages 17,1:1 sur la carte ; texte d'exemple « Tapez le nom du garage » et « (actuel) » en `couleur-texte-2` 7,1:1 ; texte d'étape 6,3:1 sur le fond. Sombre : 10,8:1 et 6,3:1 | |
| 2. Éléments visibles | Conforme | Conforme | Bordures du champ et de la liste, icône 🔍 et chevrons au-dessus de 10:1 ; focus au-dessus de 10:1 | |
| 3. Couleur seule | Conforme | Conforme | Garage actuel signalé par le texte « (actuel) » ; aucun résultat : icône et texte | |
| 4. Libellés visibles | Conforme | Conforme | « Rechercher un garage » au-dessus du champ, pas seulement un texte d'exemple | |
| 5. Messages d'erreur | Sans objet | Sans objet | « Aucun résultat » n'est pas une erreur ; le message dit quoi faire avec « + Nouveau garage » | |
| 6. Ordre et focus | Conforme / à vérifier | Conforme / à vérifier | Focus sur la recherche à l'ouverture ; ligne entière entourée (planche 6). À vérifier : annonce du nombre de résultats pendant la frappe, annonce de « Aucun garage ne correspond… » | À vérifier en semaine 6 |
| 7. Zones à toucher | Conforme | Conforme | Lignes de garage de 56 px sur toute la largeur ; champ 52 px ; « + Nouveau garage » 52 px | |
| 7 bis. Interrupteur de thème | Sans objet | À vérifier | Même composant qu'en M4 | Déjà documenté |

## Données personnelles
| # | Résultat | Justification |
|---|---|---|
| 1 | Oui | Le nom du garage suffit pour le choisir |
| 2 | Sans objet | Rien n'est demandé (le formulaire est en M3b) |
| 3 | Sans objet | Aucun accord demandé |
| 4 | Sans objet | Conservation traitée dans rgpd.md (« à définir ») |
| 5 | Sans objet | La correction d'un garage n'est pas sur cet écran |
| 6 | Sans objet | Code d'accès sur M1 |
| 7 | Oui | Données fictives (« Garage A » à « Garage D », « Garage Z ») |

## Bilan
RGAA : conforme ; annonces de la recherche à vérifier en semaine 6. RGPD : conforme ou sans objet.
