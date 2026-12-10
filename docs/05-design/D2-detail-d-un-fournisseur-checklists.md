# Écran D2 : détail d'un fournisseur (PC) : checklists appliquées

Maquette : version 1 sur le canevas « Outil de Marc · style graphique et maquettes », page « D2 Détail d'un fournisseur (PC) · maquette v1 » (7 planches PC, 07/12).
Checklists : design-system/checklists/rgaa.md et rgpd.md. Passées avec Claude le 07/12 ; contrastes calculés à partir des tokens (formule WCAG), pas encore mesurés avec WebAIM.

## Accessibilité
| # | Thème clair | Thème sombre | Constat | Décision |
|---|---|---|---|---|
| 1. Texte lisible | Conforme | Conforme | Tableau 17,1:1 sur la surface ; lignes « Saisie » en `couleur-texte-2` 7,1:1 ; raison du bouton inactif 6,3:1 sur le fond ; messages de succès en `couleur-succes` (contraste du token, style-guide.md section 3). Sombre : 10,8:1 et 6,3:1 minimum | |
| 2. Éléments visibles | Conforme | Conforme | Cases, bordures du tableau et des boutons en `couleur-texte` ; bouton inactif bordé `couleur-bordure` mais libellé lisible ; focus au-dessus de 10:1 | |
| 3. Couleur seule | Conforme | Conforme | Statut écrit en texte (« À saisir », « Saisie ✓ ») ; ligne saisie sans case (« — ») ; cases cochées avec une coche, pas seulement un fond | |
| 4. Libellés visibles | Conforme | Conforme | En-têtes de colonnes ; la ligne (garage et référence) nomme sa case ; « Tout sélectionner » nommée ; actions avec garage et référence dans le nom accessible ; « (nouvel onglet) » écrit dans le libellé du lien vers le site | |
| 5. Messages d'erreur | Conforme | Conforme | Bouton inactif avec la raison écrite « Cochez au moins une ligne pour continuer. » ; messages après action annoncés (zone de statut) | |
| 6. Ordre et focus | Conforme / à vérifier | Conforme / à vérifier | Ordre : retour, titre, site, tableau, barre d'actions ; focus sur le message après « Marquer comme saisies », sur la case de la ligne après « Remettre à saisir ». À vérifier : tableau lu avec ses en-têtes, état de « Tout sélectionner » quand une partie des lignes est cochée (état mixte) | À vérifier en semaine 6 |
| 7. Zones à toucher | Conforme | Conforme | Cases dans une zone de 48 × 48 px ; actions et boutons de 48 px de haut au moins | |
| 7 bis. Interrupteur de thème | Sans objet | À vérifier | Même composant qu'en M4, dans le bandeau PC | Déjà documenté |

## Données personnelles
| # | Résultat | Justification |
|---|---|---|
| 1 | Oui | Garage, date, référence, quantité, statut : ce qu'il faut pour recopier la commande |
| 2 | Oui | Seul le nom du garage apparaît, pas ses coordonnées |
| 3 | Sans objet | Pas de nouvelle donnée collectée |
| 4 | À vérifier | Durée de conservation des commandes : à définir (rgpd.md) |
| 5 | Oui | Correction et suppression des lignes en D3 ; « Remettre à saisir » corrige un statut |
| 6 | Oui | Code d'accès sur P1 ; le lien vers le site du fournisseur n'envoie aucune donnée de Marc |
| 7 | Oui | Données fictives (« Fournisseur 1 », « Garage A » à « Garage C », « [réf.] », « [n] », « [date] ») |

## Bilan
RGAA : conforme ; lecture du tableau et état mixte de « Tout sélectionner » à vérifier en semaine 6. RGPD : rien de nouveau ; durée de conservation des commandes toujours à définir.
