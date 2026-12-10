# Écran M1 : déverrouiller l'application (= N1, P1) : checklists appliquées

Maquette : version 1 sur le canevas « Outil de Marc · style graphique et maquettes », page « M1 Déverrouiller · maquette v1 » (9 planches téléphone, 2 planches PC, 07/12).
Checklists : design-system/checklists/rgaa.md et rgpd.md. Passées avec Claude le 07/12 ; contrastes calculés à partir des tokens (formule WCAG), pas encore mesurés avec WebAIM.

## Accessibilité
| # | Thème clair | Thème sombre | Constat | Décision |
|---|---|---|---|---|
| 1. Texte lisible | Conforme | Conforme | Texte et touches 15,1:1 à 17,1:1 ; « Invite du téléphone » en `couleur-texte-2` 7,1:1 ; erreurs 5,0:1 à 5,7:1 ; texte sur jaune 11,7:1. Sombre : 10,8:1 à 12,4:1 ; erreurs 6,5:1 à 7,4:1 | |
| 2. Éléments visibles | Conforme | Conforme | Bordures des touches et du champ au-dessus de 10:1 ; bordure d'erreur 3 px ; touches inactives (trop d'essais) en `couleur-bordure`, admis pour un composant inactif, raison écrite | |
| 3. Couleur seule | Conforme | Conforme | Erreurs : icône, bordure plus épaisse, texte ; lien envoyé : ✓ et texte | |
| 4. Libellés visibles | Conforme | Conforme | « Code d'accès », « Nouveau code d'accès », « Confirmer le code » au-dessus des champs | |
| 5. Messages d'erreur | Conforme | Conforme | « Code d'accès : code incorrect, réessayez. », « Confirmer le code : les deux codes sont différents, recommencez. » ; « Trop d'essais. Réessayez dans [durée]. » dit quand réessayer | |
| 6. Ordre et focus | Conforme / à vérifier | Conforme / à vérifier | Focus sur le champ à l'ouverture (PC) et après une erreur ; focus dessiné sur une touche et sur « Déverrouiller ». À vérifier : annonce des points saisis (« 3 chiffres saisis », sans lire les chiffres), annonce du compte à rebours, repli vers le code si l'empreinte échoue | À vérifier en semaine 6 |
| 7. Zones à toucher | Conforme | Conforme | Touches de 52 px de haut sur un tiers de largeur ; « Déverrouiller » 56 px ; liens 48 px | |
| 7 bis. Interrupteur de thème | Sans objet | À vérifier | Hors bandeau avant le déverrouillage | Déjà documenté |

## Données personnelles
| # | Résultat | Justification |
|---|---|---|
| 1 | Oui | Seul le code est demandé ; l'email sert uniquement à la réinitialisation |
| 2 | À vérifier | L'usage de l'email (réinitialisation du code) doit être dit à l'installation : texte à rédiger |
| 3 | Sans objet | Aucun accord demandé sur cet écran ; l'activation de l'empreinte relève du téléphone |
| 4 | À vérifier | Durée de conservation de l'email : à définir (rgpd.md) |
| 5 | Oui | Modifier l'email de réinitialisation : R1 « Réglages » sur le PC (code actuel + lien de confirmation, 07/12) |
| 6 | Oui | Code jamais affiché en clair (points), jamais envoyé par email ; email affiché en partie masqué |
| 7 | Oui | Données fictives (« [nom de l'outil] », « m•••@[domaine] », « [durée] ») |

## Bilan
RGAA : conforme ; annonces (points saisis, attente, repli empreinte) à vérifier en semaine 6.
RGPD : deux points à traiter, un réglé : informer de l'usage de l'email à l'installation ; durée de conservation ; écran pour modifier l'email de réinitialisation : fait (R1 « Réglages »).
