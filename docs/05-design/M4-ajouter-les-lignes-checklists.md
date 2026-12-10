# Écran M4 : ajouter les lignes de la commande : checklists appliquées

Maquette : M4-ajouter-les-lignes.pdf (5 planches mobiles, thème clair, version du 03/12) et planches de comparaison des thèmes sur le canevas « Outil de Marc · style graphique et maquettes », page « M4 Ajouter les lignes · thèmes clair et sombre » (04/12).
Checklists : design-system/checklists/rgaa.md et rgpd.md.
Passées avec Claude le 04/12 (contrastes calculés à partir des tokens de style-guide.md) ; écarts décidés par moi.
Mesures WebAIM Contrast Checker (04/12) : « Fournisseur proposé » #1E7B45 sur #F1F1EF : 4,67:1 (AA réussi pour le texte courant, de peu) ; « Étape 2 sur 3 » #55595D sur #F1F1EF : 6,24:1 (AA réussi).
Pas de version desktop : M4 n'existe que sur le téléphone (wireframe v2, page 9).

## Accessibilité
| # | Thème clair | Thème sombre | Constat | Décision |
|---|---|---|---|---|
| 1. Texte lisible | Conforme | Conforme | Clair : texte 15,1:1 (fond) et 17,1:1 (cartes) ; secondaire 6,3:1 ; texte sur jaune 11,7:1 ; succès 4,67:1 sur le fond (mesuré) ; secondaire 6,24:1 sur le fond (mesuré) ; erreur 5,0:1. Sombre : texte 12,4:1 ; secondaire 7,2:1 ; succès 8,0:1 ; erreur 7,4:1 (calculés à partir des tokens) | |
| 2. Éléments visibles | Conforme | Conforme | Bordures des champs et des cartes au-dessus de 10:1 ; bordure d'erreur 5,0:1 (clair) et 7,4:1 (sombre) ; focus au-dessus de 10:1, séparé du champ ; séparateurs décoratifs (1,5:1) | |
| 3. Couleur seule | Conforme | Conforme | Erreur : ⚠ et texte ; succès : ✓ et texte ; bouton inactif : raison écrite ; hors connexion : ⊘ et texte | |
| 4. Libellés visibles | Conforme | Conforme | « Référence » et « Quantité » au-dessus des champs | |
| 5. Messages d'erreur | Écart | Conforme | Planche 4 : « Référence : ce champ est vide. » nomme le problème, pas la solution ; pas de planche « quantité à zéro » | Corrigé : fiche d'écran (« Référence : remplissez ce champ. », « Quantité : indiquez au moins 1. ») et style guide (modèle de message) ; maquette à régénérer |
| 6. Ordre et focus | Conforme / à vérifier | Conforme / à vérifier | Ordre visuel de haut en bas ; focus dessiné sur Référence ; ordre de tabulation, retour du focus et annonces des messages | À vérifier en semaine 6 |
| 7. Zones à toucher | Écart | Écart | Boutons, champs, « − » et « + » : 52 px. « Changer » : lien texte d'environ 24 px de haut | Documenté : decisions.md (04/12), zone de 48 px à intégrer dans le code, à vérifier en semaine 6 |
| 7 bis. Interrupteur de thème | Sans objet | À vérifier | Zone de 48 px conforme ; état écrit seulement dans le nom accessible ; lune / soleil peuvent se lire comme l'état ou comme l'action | Documenté : decisions.md (04/12), à tester avec Marc ; lecture par le lecteur d'écran à vérifier en semaine 6 |

## Données personnelles
| # | Résultat | Justification |
|---|---|---|
| 1 | Oui | Référence, quantité, fournisseur : nécessaires à la commande ; le garage vient de M3 |
| 2 | Sans objet | Aucune donnée personnelle demandée sur M4 (le garage est seulement rappelé) |
| 3 | Sans objet | Aucun accord demandé |
| 4 | Sans objet | Conservation des commandes traitée dans rgpd.md (« à définir ») |
| 5 | Oui | Une ligne se modifie ou se supprime en M6 et M6b |
| 6 | Sans objet | Code d'accès sur M1, pas sur M4 |
| 7 | Oui | Données fictives (« Garage A », « Réf. 0000 », « Fournisseur 1 », « [n] ») ; aucun prix affiché (Déc. 2) |
