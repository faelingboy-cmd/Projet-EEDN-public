# Écran D3 : modifier ou supprimer une ligne (PC) : checklists appliquées

Maquette : version 1 sur le canevas « Outil de Marc · style graphique et maquettes », page « D3 Modifier ou supprimer une ligne (PC) · maquette v1 » (7 planches PC, 07/12).
Checklists : design-system/checklists/rgaa.md et rgpd.md. Passées avec Claude le 07/12 ; contrastes calculés à partir des tokens (formule WCAG), pas encore mesurés avec WebAIM.

## Accessibilité
| # | Thème clair | Thème sombre | Constat | Décision |
|---|---|---|---|---|
| 1. Texte lisible | Conforme | Conforme | Texte de la fenêtre 17,1:1 sur la surface ; erreur et bouton de suppression en `couleur-erreur` 5,7:1 ; raison du bouton inactif 7,1:1 sur la surface. Sombre : 10,8:1 et 6,3:1 minimum | |
| 2. Éléments visibles | Conforme | Conforme | Bordures des champs, des boutons radio et de la fenêtre en `couleur-texte` ; le voile ne sert qu'au fond, le texte se mesure sur la surface de la fenêtre | |
| 3. Couleur seule | Conforme | Conforme | Erreurs : icône ⚠ et texte ; bouton de suppression : libellé et corbeille ; bouton radio coché : point plein et libellé en gras | |
| 4. Libellés visibles | Conforme | Conforme | « Référence (obligatoire) », « Quantité », « Fournisseur » au-dessus des champs ; « − » et « + » nommés « Diminuer la quantité », « Augmenter la quantité » | |
| 5. Messages d'erreur | Conforme | Conforme | Modèle « [Champ] : [ce qu'il faut faire]. » : « Référence : remplissez ce champ. », « Quantité : indiquez au moins 1. » ; référence inconnue signalée par un message d'alerte ; bouton inactif avec la raison écrite | |
| 6. Ordre et focus | Conforme / à vérifier | Conforme / à vérifier | Focus dans la fenêtre à l'ouverture (titre puis Référence ; « Annuler » pour la suppression, planches 5 et 6) ; retour sur le bouton d'origine à la fermeture. À vérifier : focus enfermé dans la fenêtre, Échap ferme, liste des fournisseurs mise à jour sans déplacer le focus | À vérifier en semaine 6 |
| 7. Zones à toucher | Conforme | Conforme | Champs, « − », « + », lignes des boutons radio et boutons de 48 px de haut au moins | |
| 7 bis. Interrupteur de thème | Sans objet | À vérifier | Même composant qu'en M4, dans le bandeau PC | Déjà documenté |

## Données personnelles
| # | Résultat | Justification |
|---|---|---|
| 1 | Oui | Référence, quantité, fournisseur : ce qu'il faut pour corriger la ligne |
| 2 | Oui | Seul le nom du garage apparaît, dans le titre et le rappel |
| 3 | Sans objet | Pas de nouvelle donnée collectée |
| 4 | À vérifier | Durée de conservation des commandes : à définir (rgpd.md) ; une commande vidée est supprimée |
| 5 | Oui | C'est l'écran de correction et de suppression des lignes |
| 6 | Oui | Code d'accès sur P1 |
| 7 | Oui | Données fictives (« Garage A », « [réf.] », « [n] », « Fournisseur 1 » à « Fournisseur 3 ») |

## Bilan
RGAA : conforme ; comportement du focus dans les fenêtres à vérifier en semaine 6. RGPD : rien de nouveau ; une commande sans ligne est supprimée.
