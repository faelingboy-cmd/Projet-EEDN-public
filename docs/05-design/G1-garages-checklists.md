# Écran G1 : garages (PC) : checklists appliquées

Maquette : version 1 sur le canevas « Outil de Marc · style graphique et maquettes », page « G1 Garages (PC) · maquette v1 » (8 planches PC, 07/12).
Checklists : design-system/checklists/rgaa.md et rgpd.md. Passées avec Claude le 07/12 ; contrastes calculés à partir des tokens (formule WCAG), pas encore mesurés avec WebAIM.

## Accessibilité
| # | Thème clair | Thème sombre | Constat | Décision |
|---|---|---|---|---|
| 1. Texte lisible | Conforme | Conforme | Tableau 17,1:1 ; colonne « Historique » et textes secondaires 7,1:1 sur la carte ; menu blanc sur le bandeau 17,1:1 ; erreur 5,7:1 ; « Effacer les coordonnées » en `couleur-erreur` 5,7:1. Sombre : 10,8:1, 6,3:1, 18,6:1 | |
| 2. Éléments visibles | Conforme | Conforme | Bordures du tableau, des champs et des fenêtres au-dessus de 10:1 ; trait de la page active en jaune sur le bandeau 12,7:1 ; focus au-dessus de 10:1 | |
| 3. Couleur seule | Conforme | Conforme | Page active : gras et trait ; erreurs : icône et texte ; bouton de suppression : libellé et corbeille | |
| 4. Libellés visibles | Conforme | Conforme | En-têtes de colonnes du tableau ; libellés au-dessus des champs ; actions avec le nom du garage dans le nom accessible (« Modifier Garage A ») | |
| 5. Messages d'erreur | Conforme | Conforme | Mêmes messages que M3b | |
| 6. Ordre et focus | Conforme / à vérifier | Conforme / à vérifier | Focus sur « Annuler » à l'ouverture de G1c ; focus dessiné sur « ✎ Modifier » et sur un lien du menu (planche 7). À vérifier : tableau lu avec ses en-têtes, focus enfermé dans les fenêtres, Échap ferme, retour du focus | À vérifier en semaine 6 |
| 7. Zones à toucher | Conforme | Conforme | Actions et liens de menu de 48 px de haut ; boutons 48 px | |
| 7 bis. Interrupteur de thème | Sans objet | À vérifier | Même composant qu'en M4, dans le bandeau PC | Déjà documenté |

## Données personnelles
| # | Résultat | Justification |
|---|---|---|
| 1 | Oui | Seules les coordonnées utiles à la relation avec le garage, déjà facultatives en M3b |
| 2 | Oui | Téléphone et email possiblement personnels : cet écran permet de les corriger et de les effacer |
| 3 | À vérifier | Mention d'information reprise de M3b, texte à valider avec Marc |
| 4 | À vérifier | Durée de conservation des coordonnées : à définir (rgpd.md) ; l'effacement manuel existe désormais |
| 5 | Oui | Rectification (G1b) et effacement (G1c) : c'est la raison d'être de l'écran |
| 6 | Sans objet | Code d'accès sur M1 / P1 |
| 7 | Oui | Données fictives (« Garage A » à « Garage D », « [adresse] », « [téléphone] », « [email] », « [n] ») |

## Bilan
RGAA : conforme ; lecture du tableau et focus des fenêtres à vérifier en semaine 6. RGPD : l'écran répond à l'écart de M3b ; restent le texte de la mention et la durée de conservation.
