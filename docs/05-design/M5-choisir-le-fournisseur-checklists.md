# Écran M5 : choisir le fournisseur d'une ligne : checklists appliquées

Maquette : version 1 sur le canevas « Outil de Marc · style graphique et maquettes », page « M5 Choisir le fournisseur · maquette v1 » (6 planches mobiles, 04/12) : cas A et cas B sans choix et avec choix, hors connexion, thème sombre.
Checklists : design-system/checklists/rgaa.md et rgpd.md.
Passées avec Claude le 04/12 ; contrastes calculés à partir des tokens de style-guide.md (formule WCAG), pas encore mesurés avec WebAIM ; écarts décidés par moi.
Pas de version desktop : M5 n'existe que sur le téléphone (wireframe v2, Objectif 1, page 10).

## Accessibilité
| # | Thème clair | Thème sombre | Constat | Décision |
|---|---|---|---|---|
| 1. Texte lisible | Conforme | Conforme | Clair : texte 17,1:1 (cartes) et 15,1:1 (fond) ; texte secondaire (« réf. fournisseur [réf.] », raison du bouton inactif) 7,1:1 ; alerte du cas B 5,7:1 sur la carte ; texte sur jaune 11,7:1 ; bandeau 17,1:1. Sombre : texte 10,8:1 ; secondaire 6,3:1 ; alerte 6,5:1 ; texte sur jaune 10,8:1 ; bandeau 18,6:1 | |
| 2. Éléments visibles | Conforme | Conforme | Cercle des boutons radio, bordures des cartes et des encadrés au-dessus de 10:1 ; bordure de l'alerte 5,7:1 (clair) et 6,5:1 (sombre) ; focus autour du choix au-dessus de 10:1. Séparateurs entre choix 1,5:1 : décoratifs (chaque choix est déjà délimité par sa ligne entière). Bouton inactif : bordure pâle (1,5:1), admise pour un composant inactif (WCAG 1.4.11), et la raison est écrite | |
| 3. Couleur seule | Conforme | Conforme | Choix coché : point plein et libellé en gras ; alerte : ⚠ et texte ; information : ℹ et texte ; bouton inactif : raison écrite ; hors connexion : ⊘ et texte | |
| 4. Libellés visibles | Conforme | Conforme | Intitulé visible du groupe « Fournisseur pour cette ligne » ; chaque choix a son libellé écrit | |
| 5. Messages d'erreur | Conforme | Conforme | Cas B : le message nomme le problème (« Référence inconnue : Réf. 0000. ») et dit quoi faire (« Choisissez le fournisseur. ») ; bouton inactif : « Choisissez un fournisseur pour continuer. ». Pas de champ en erreur sur M5 | |
| 6. Ordre et focus | Conforme / à vérifier | Conforme / à vérifier | Ordre visuel : message, groupe, bouton ; focus dessiné autour du choix coché (planches 2, 4, 6). À vérifier : focus sur le message à l'ouverture, annonce du message (statut pour ℹ, alerte pour ⚠), lien entre le bouton inactif et sa raison pour le lecteur d'écran, retour du focus sur Référence en M4 | À vérifier en semaine 6 |
| 7. Zones à toucher | Conforme | Conforme | Chaque choix est une ligne entière d'au moins 56 px de haut ; bouton principal 56 px ; bouton retour et interrupteur 48 × 48 px | |
| 7 bis. Interrupteur de thème | Sans objet | À vérifier | Même composant qu'en M4 | Déjà documenté : decisions.md (04/12), à tester avec Marc |

## Données personnelles
| # | Résultat | Justification |
|---|---|---|
| 1 | Oui | Référence et fournisseur : nécessaires pour rattacher la ligne (Déc. 1) |
| 2 | Sans objet | Aucune donnée personnelle demandée sur M5 |
| 3 | Sans objet | Aucun accord demandé |
| 4 | Sans objet | Aucune donnée personnelle ; les références enregistrées au cas B sont des données métier |
| 5 | Oui | Le fournisseur d'une ligne se corrige en D3. Écart relevé : la référence inconnue enregistrée avec son fournisseur ne se corrigeait nulle part. Corrigé : changer le fournisseur en D3 corrige aussi le lien enregistré (decisions.md, 04/12) |
| 6 | Sans objet | Code d'accès sur M1, pas sur M5 |
| 7 | Oui | Données fictives (« Réf. 0000 », « Fournisseur 1 », « [réf.] ») ; aucun prix affiché (Déc. 2) |

## Bilan
RGAA : 5 questions conformes, 1 à vérifier en semaine 6 (ordre, focus et annonces), interrupteur de thème déjà documenté. Aucune correction de maquette.
RGPD : conforme ou sans objet ; écart de la question 5 corrigé par décision (correction du lien en D3, 04/12).
