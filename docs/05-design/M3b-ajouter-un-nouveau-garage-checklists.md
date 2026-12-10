# Écran M3b : ajouter un nouveau garage : checklists appliquées

Maquette : version 1 sur le canevas « Outil de Marc · style graphique et maquettes », page « M3b Ajouter un nouveau garage · maquette v1 » (6 planches mobiles, 07/12).
Checklists : design-system/checklists/rgaa.md et rgpd.md. Passées avec Claude le 07/12 ; contrastes calculés à partir des tokens (formule WCAG), pas encore mesurés avec WebAIM.

## Accessibilité
| # | Thème clair | Thème sombre | Constat | Décision |
|---|---|---|---|---|
| 1. Texte lisible | Conforme | Conforme | Libellés 15,1:1 sur le fond ; mention d'information en `couleur-texte-2` 6,3:1 ; messages d'erreur 5,0:1 sur le fond et 5,7:1 sur la carte. Sombre : 12,4:1, 7,2:1, 7,4:1 | |
| 2. Éléments visibles | Conforme | Conforme | Bordures des champs au-dessus de 10:1 ; bordure d'erreur 3 px à 5,7:1 ; focus au-dessus de 10:1 | |
| 3. Couleur seule | Conforme | Conforme | Erreurs : bordure plus épaisse, icône ⚠ et texte | |
| 4. Libellés visibles | Conforme | Conforme | Libellés au-dessus des champs ; « (obligatoire) » et « (facultatif) » écrits dans le libellé | |
| 5. Messages d'erreur | Conforme | Conforme | « Nom du garage : remplissez ce champ. », « Email : vérifiez l'adresse. » : le champ et l'action sont nommés ; doublon : le message propose « Choisir ce garage » | |
| 6. Ordre et focus | Conforme / à vérifier | Conforme / à vérifier | Focus sur le champ en erreur (planches 3, 4), sur « Choisir ce garage » (planche 5), sur « Adresse » quand le nom est prérempli (planche 2). À vérifier : annonce des erreurs, clavier adapté | À vérifier en semaine 6 |
| 7. Zones à toucher | Conforme | Conforme | Champs 52 px, bouton principal 56 px, « Choisir ce garage » 52 px | |
| 7 bis. Interrupteur de thème | Sans objet | À vérifier | Même composant qu'en M4 | Déjà documenté |

## Données personnelles
| # | Résultat | Justification |
|---|---|---|
| 1 | Oui | Seul le nom est obligatoire ; adresse, téléphone, email facultatifs (minimisation, wireframe p. 8, annotation 2) |
| 2 | Oui | Le téléphone et l'email peuvent désigner une personne (gérant d'un petit garage) : données personnelles possibles, facultatives |
| 3 | À vérifier | La mention d'information dit à quoi servent les données ; texte exact à valider avec Marc (annotation 3) |
| 4 | À vérifier | Durée de conservation des coordonnées des garages : à définir (rgpd.md) |
| 5 | Oui (décidé) | Écart relevé : aucun écran ne permettait de modifier ou supprimer un garage. Décision du 07/12 : écran « Garages » sur le PC (menu commun) ; supprimer efface les coordonnées et garde le nom pour l'historique. Écran à concevoir |
| 6 | Sans objet | Code d'accès sur M1 |
| 7 | Oui | Données fictives (« Garage A », « Garage Z », « [email] ») |

## Bilan
RGAA : conforme ; annonces et clavier à vérifier en semaine 6. RGPD : trois points à traiter : texte de la mention à valider avec Marc ; durée de conservation à définir ; modification et suppression d'un garage : décidées le 07/12 (écran « Garages » sur le PC), écran à concevoir.
