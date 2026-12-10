# Écran C2 : ajouter un relevé (PC) : checklists appliquées

Maquette : version 1 sur le canevas « Outil de Marc · style graphique et maquettes », page « C2 Ajouter un relevé (PC) · maquette v1 » (9 planches PC, 07/12).
Checklists : design-system/checklists/rgaa.md et rgpd.md. Passées avec Claude le 07/12 ; contrastes calculés à partir des tokens (formule WCAG).

## Accessibilité
| # | Thème clair | Thème sombre | Constat | Décision |
|---|---|---|---|---|
| 1. Texte lisible | Conforme | Conforme | Textes 17,1:1 ; « ou », aide et boutons inactifs en `couleur-texte-2` 7,1:1 ; message d'erreur en `couleur-erreur`, comme D3. Sombre : 10,8:1 et 6,3:1 minimum | |
| 2. Éléments visibles | Conforme | Conforme | Listes, zone de dépôt (pointillés) et boutons bordés en `couleur-texte` ; zone en erreur en `couleur-erreur`, 3 px | |
| 3. Couleur seule | Conforme | Conforme | Erreur : icône triangle + texte ; refus du relevé contrôlé écrit en toutes lettres | |
| 4. Libellés visibles | Conforme | Conforme | « Fournisseur », « Mois du relevé », « Fichier du relevé (PDF) » au-dessus des champs ; nom du fichier choisi écrit | |
| 5. Messages d'erreur | Conforme | Conforme | Message sous la zone, qui nomme le problème et la solution, annoncé (role alert) | |
| 6. Ordre et focus | Conforme / à vérifier | Conforme / à vérifier | Ordre : menu, titre, fournisseur, mois, « Choisir un fichier », actions ; focus dessiné ; fenêtre « Remplacer » : focus sur « Annuler ». À vérifier : le glisser-déposer a son équivalent clavier (« Choisir un fichier ») ; annonce de « Lecture du relevé en cours… » | À vérifier en semaine 6 |
| 7. Zones à toucher | Conforme | Conforme | Champs et boutons de 48 à 52 px | |
| 7 bis. Interrupteur de thème | Sans objet | À vérifier | Même composant qu'en M4 | Déjà documenté |

## Données personnelles
| # | Résultat | Justification |
|---|---|---|
| 1 | Oui | Le relevé est nécessaire au contrôle des commissions (US05) |
| 2 | Oui | Seuls le fournisseur, le mois et le fichier sont demandés |
| 3 | Oui | Mention d'information sous la zone de dépôt (texte à valider avec Marc) |
| 4 | À vérifier | Durée de conservation des relevés : à définir (rgpd.md) |
| 5 | Oui | Remplacement d'un relevé non contrôlé avec confirmation ; relevé contrôlé non remplaçable (trace des réclamations) |
| 6 | Oui | Revenus de Marc : sur le PC, après déverrouillage |
| 7 | Oui | Données fictives |

## Bilan
RGAA : conforme ; équivalent clavier du dépôt et annonce de la lecture à vérifier en semaine 6. RGPD : rien de nouveau dans rgpd.md (ligne « Relevés de commissions » déjà présente) ; durée de conservation toujours à définir.
