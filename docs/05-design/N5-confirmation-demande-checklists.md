# Écran N5 : confirmation (demande) : checklists appliquées

Maquette : version 1 sur le canevas « Outil de Marc · style graphique et maquettes », page « N5 Confirmation (demande) · maquette v1 » (5 planches téléphone, 07/12).
Checklists : design-system/checklists/rgaa.md et rgpd.md. Passées avec Claude le 07/12 ; contrastes calculés à partir des tokens (formule WCAG).

## Accessibilité
| # | Thème clair | Thème sombre | Constat | Décision |
|---|---|---|---|---|
| 1. Texte lisible | Conforme | Conforme | Textes 17,1:1 sur le fond (10,8:1 sombre) ; rappel ℹ en `couleur-texte-2` 6,3:1 ; « URGENT » noir sur jaune 12,7:1 | |
| 2. Éléments visibles | Conforme | Conforme | Icône ✓ décorative ; étiquette bordée de 2 px | |
| 3. Couleur seule | Conforme | Conforme | Enregistrement dit en texte ; urgence écrite « URGENT » | |
| 4. Libellés visibles | Conforme | Conforme | Boutons qui disent où ils mènent | |
| 5. Messages d'erreur | Sans objet | Sans objet | Pas de saisie | |
| 6. Ordre et focus | Conforme / à vérifier | Conforme / à vérifier | Message annoncé (zone de statut), rappel « À compléter » compris (choix de Jimmy du 09/12), focus ensuite sur « + Nouvelle demande » ; pas de ← dans le bandeau. À vérifier : annonce du passage à « Demande synchronisée » | À vérifier en semaine 6 |
| 7. Zones à toucher | Conforme | Conforme | Bouton et lien de 48 px de haut (token `zone-tactile-min` ; la v1 de la checklist indiquait 56 px pour le bouton, valeur absente de tokens.css, corrigé le 09/12 d'après la page HTML) | |
| 7 bis. Interrupteur de thème | Conforme | À vérifier | Même composant qu'en M4 | Déjà documenté |

## Données personnelles
| # | Résultat | Justification |
|---|---|---|
| 1 | Oui | Rappel minimal : garage, statut, urgence |
| 2 à 5 | Sans objet | Pas de saisie |
| 6 | Oui | Le garagiste peut voir l'écran : aucune autre demande, aucun prix |
| 7 | Oui | Données fictives (« Garage A ») |

## Bilan
RGAA : conforme ; annonce de la synchronisation à vérifier en semaine 6. RGPD : rien de nouveau.
