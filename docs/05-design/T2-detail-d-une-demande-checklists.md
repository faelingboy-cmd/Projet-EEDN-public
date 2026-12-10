# Écran T2 : détail d'une demande : checklists appliquées

Maquette : version 1 sur le canevas « Outil de Marc · style graphique et maquettes », page « T2 Détail d'une demande · maquette v1 » (6 planches téléphone, 07/12).
Checklists : design-system/checklists/rgaa.md et rgpd.md. Passées avec Claude le 07/12 ; contrastes calculés à partir des tokens (formule WCAG).

## Accessibilité
| # | Thème clair | Thème sombre | Constat | Décision |
|---|---|---|---|---|
| 1. Texte lisible | Conforme | Conforme | Valeurs 17,1:1 sur la surface ; libellés et date en `couleur-texte-2` 7,1:1 sur la surface, 6,3:1 sur le fond ; boutons inactifs : libellé 7,1:1 | |
| 2. Éléments visibles | Conforme | Conforme | Bordures des boutons actifs en `couleur-texte` ; inactifs bordés `couleur-bordure` mais libellé lisible | |
| 3. Couleur seule | Conforme | Conforme | Inactif dit en texte (« numéro non renseigné ») ; étiquettes écrites | |
| 4. Libellés visibles | Conforme | Conforme | Paires libellé / valeur ; boutons qui ouvrent une autre application le disent dans leur nom accessible | |
| 5. Messages d'erreur | Sans objet | Sans objet | Pas de saisie ; « Coordonnées ajoutées. » annoncé après M3b | |
| 6. Ordre et focus | Conforme / à vérifier | Conforme / à vérifier | Ordre : statut, fiche, contacts, actions ; focus dessiné. À vérifier : retour sur T2 après l'appel ou l'email (le focus reste sur le bouton) ; liste de définitions bien lue | À vérifier en semaine 6 |
| 7. Zones à toucher | Conforme | Conforme | Boutons de 52 px, lien de 48 px | |
| 7 bis. Interrupteur de thème | Conforme | À vérifier | Même composant qu'en M4 | Déjà documenté |

## Données personnelles
| # | Résultat | Justification |
|---|---|---|
| 1 | Oui | Coordonnées utilisées seulement pour joindre le garage |
| 2 | Oui | Ajout des coordonnées sur le téléphone avec la même mention d'information que M3b |
| 3 | Sans objet | Pas d'accord demandé |
| 4 | À vérifier | Durée de conservation des demandes et des coordonnées : à définir (rgpd.md) |
| 5 | Oui | Ajout sur le téléphone ; correction et effacement sur le PC (G1) |
| 6 | Oui | Déverrouillage N1 ; aucun envoi automatique |
| 7 | Oui | Données fictives |

## Bilan
RGAA : conforme ; retour depuis l'application Téléphone ou la messagerie à vérifier en semaine 6. RGPD : rien de nouveau ; ajout des coordonnées sur le téléphone avec la mention de M3b.
