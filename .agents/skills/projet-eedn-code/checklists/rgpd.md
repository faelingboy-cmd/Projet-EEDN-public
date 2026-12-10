# Checklist données personnelles : à appliquer à chaque écran

Inspirée du RGPD (minimisation, transparence, consentement, conservation, droits, sécurité).
Ce n'est pas un avis juridique : les points « à vérifier » sont transmis au responsable du traitement.
Pour chaque écran : oui, non, à vérifier, sans objet.

| # | Question | Résultat | Justification ou action |
|---|---|---|---|
| 1 | Chaque donnée demandée est-elle nécessaire à l'objectif de l'écran ? | | |
| 2 | L'utilisateur sait-il pourquoi on la demande (phrase + lien vers la politique) ? | | |
| 3 | Si un accord est demandé : case non pré-cochée, un accord par usage, refus possible ? | | |
| 4 | La durée de conservation est-elle écrite « à définir » (jamais inventée) ? | | |
| 5 | L'utilisateur peut-il accéder à ses données, les corriger, les supprimer ? | | |
| 6 | Aucun mot de passe affiché en clair par défaut ? | | |
| 7 | Les exemples et maquettes n'utilisent que des données fictives ? | | |

## Partie B : dans le code

À passer sur la page construite dans `ihm/`. Pour chaque écran : oui, non, à vérifier, sans objet.

| # | Question | Résultat | Justification ou action |
|---|---|---|---|
| B1 | Aucun appel réseau : pas de CDN ni de police en ligne ; Alpine.js et les polices sont dans `ihm/` (`conventions-code.md` §1) ? | | |
| B2 | Données fictives seulement, écrites dans le HTML ou dans `app.js` (`conventions-code.md` §6) ? | | |
| B3 | Code d'accès en `type="password"`, jamais affiché, jamais gardé après la page, jamais envoyé ? | | |
| B4 | Rien n'est gardé sur l'appareil, sauf le choix du thème (`localStorage`) ; les données d'un parcours restent dans la mémoire de l'onglet (`sessionStorage`) ? | | |
| B5 | Aucun envoi automatique : ni email, ni message, ni appel réseau ? | | |
| B6 | Email de Marc affiché en partie masqué (`m•••@[domaine]`) ? | | |
| B7 | Durées de conservation écrites « à définir » dans les textes de l'interface, jamais inventées ? | | |

## Données personnelles du projet
Responsable du traitement : à vérifier (Marc, agent commercial indépendant, est le seul utilisateur).
Durées de conservation : à définir pour toutes les données ci-dessous.

| Donnée | Écrans | Personnelle ? | Règle |
|---|---|---|---|
| Nom du garage | M3, M3b, N3, et partout où le garage est rappelé | À vérifier (peut contenir le nom d'une personne si le garage est une entreprise individuelle) | Seul champ obligatoire du garage (Déc. 6) |
| Adresse, téléphone, email du garage | M3b, T2 | À vérifier (oui si ce sont les coordonnées directes d'une personne) | Facultatifs, « facultatif » écrit dans le libellé ; servent seulement à appeler ou écrire depuis T2 ; mention d'information sous le formulaire, texte exact à valider avec Marc |
| Note libre d'une demande | N4, T2, T4 | Possible (texte libre) | Ne contenir que l'utile à la demande (minimisation) |
| Prix donnés aux garages, commandes | M4 à M6, T3, D2 | Non, mais confidentiel | Protégés par le déverrouillage (M1, N1, P1 : empreinte ou code sur le téléphone, code sur le PC ; décision du 07/12) ; un garage ne voit jamais les prix ni les demandes d'un autre (écran montré au garagiste : une seule commande ou demande à la fois) |
| Relevés de commissions | C1 à C10 | Oui : revenus de Marc | Conservés dans l'outil, accessibles uniquement après déverrouillage (C2) ; sur le PC uniquement |
| Code d'accès | M1, N1, P1 | Donnée de sécurité | Jamais affiché en clair ni envoyé par email ; erreur écrite en texte ; attente après plusieurs codes faux (07/12) |
| Adresse email de Marc | M1 (« Code oublié ? »), R1 | Oui | Nécessaire à la réinitialisation du code (07/12) ; affichée en partie masquée ; modifiable dans R1 avec le code actuel et un lien de confirmation valable 30 minutes (07/12) ; durée de conservation à définir |
| Empreinte | M1 (téléphone) | Oui (donnée biométrique) | Gérée par le téléphone, ni reçue ni stockée par l'outil (à vérifier au choix de l'outil technique) |
| Temps de saisie du soir | D4, R1 (historique des soirées) | Oui (activité de Marc) | Mesuré automatiquement pour l'indicateur de l'objectif 1 (07/12), visible par Marc seul après déverrouillage ; chaque soirée peut être supprimée dans R1 (07/12) ; à dire à Marc à l'installation ; durée de conservation à définir |
| Temps de contrôle des relevés | C4 à C8, R1 | Oui (activité de Marc) | Mesuré automatiquement pour l'indicateur de l'objectif 3 (07/12), visible par Marc seul après déverrouillage ; à dire à Marc à l'installation ; durée de conservation à définir |

Maquettes et dépôt : données fictives uniquement (« Garage A », « Réf. 0000 », « Fournisseur 1 »).
