# Écran R1 : réglages (PC) : checklists appliquées

Maquette : version 1 sur le canevas « Outil de Marc · style graphique et maquettes », page « R1 Réglages (PC) · maquette v1 » (8 planches PC, 07/12).
Checklists : design-system/checklists/rgaa.md et rgpd.md. Passées avec Claude le 07/12 ; contrastes calculés à partir des tokens (formule WCAG), pas encore mesurés avec WebAIM.

## Accessibilité
| # | Thème clair | Thème sombre | Constat | Décision |
|---|---|---|---|---|
| 1. Texte lisible | Conforme | Conforme | Textes des sections 17,1:1 sur la surface ; raisons et textes secondaires 7,1:1 ; erreur en `couleur-erreur` 5,7:1. Sombre : 10,8:1 et 6,3:1 minimum | |
| 2. Éléments visibles | Conforme | Conforme | Bordures des sections, champs et boutons en `couleur-texte` ; trait jaune de page active sur le bandeau 12,7:1 | |
| 3. Couleur seule | Conforme | Conforme | Page active : trait jaune et `aria-current` ; erreurs : ⚠ et texte ; attente de confirmation écrite | |
| 4. Libellés visibles | Conforme | Conforme | Libellés au-dessus des champs ; engrenage nommé « Réglages » | |
| 5. Messages d'erreur | Conforme | Conforme | Modèle de M1 : « Code actuel : code incorrect, réessayez. », « Confirmer le code : les deux codes sont différents, recommencez. », « Nouvel email : vérifiez l'adresse. » ; boutons inactifs hors connexion avec la raison | |
| 6. Ordre et focus | Conforme / à vérifier | Conforme / à vérifier | Ordre : bandeau, titre, code, email, historique ; focus dans les fenêtres, retour sur le bouton d'origine. À vérifier : arrivée depuis D4 avec le focus sur « Temps de saisie du soir » ; champs masqués annoncés sans lire les chiffres | À vérifier en semaine 6 |
| 7. Zones à toucher | Conforme | Conforme | Engrenage 48 × 48 px ; boutons et liens de 48 px de haut | |
| 7 bis. Interrupteur de thème | Sans objet | À vérifier | Même composant qu'en M4 | Déjà documenté |

## Données personnelles
| # | Résultat | Justification |
|---|---|---|
| 1 | Oui | Code, email et temps de saisie : chacun sert une seule fonction (déverrouiller, réinitialiser, mesurer l'objectif 1) |
| 2 | À vérifier | Usage de l'email et du temps de saisie à dire à Marc à l'installation (texte à rédiger) |
| 3 | Sans objet | Pas d'accord demandé |
| 4 | À vérifier | Durées de conservation de l'email et du temps de saisie : à définir (rgpd.md) ; lien de confirmation valable 30 minutes (07/12) |
| 5 | Oui | Correction du code et de l'email ; suppression d'une soirée de l'historique (07/12) |
| 6 | Oui | Codes toujours masqués ; code actuel demandé avant tout changement ; email affiché en partie masqué |
| 7 | Oui | Données fictives (« m•••@[domaine] », « [date] », « [n] », « [durée] ») |

## Bilan
RGAA : conforme ; arrivée depuis D4 et champs masqués à vérifier en semaine 6. RGPD : correction de l'email réglée (point ouvert de M1) ; suppression d'une soirée possible ; information à l'installation et durées de conservation restent à traiter.
