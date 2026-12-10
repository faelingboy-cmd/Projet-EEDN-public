# Wireframes : index des écrans (v4)

Les wireframes v4 sont les trois PDF de ce dossier : c'est eux qui font foi pour le parcours et les libellés. Ils remplacent la v3 du 07/12 et intègrent les décisions des 07 et 08/12 prises avec les fiches et les maquettes des trois objectifs (`docs/decisions.md`, `design-system/ecrans/`) : titre de page dans la page sur PC (plus dans le bandeau), engrenage « Réglages » dans l'en-tête PC et nouvel écran R1 « Réglages », D1 à D4 (date des lignes, « Remettre à saisir », boutons radio, temps de saisie), N4, N5, T1 à T5 (quantité facultative, « À compléter » étiquette, ordre, objet de l'email, « Remettre à traiter »), C1 à C10 (statuts « Contrôlé hors de l'outil » et « Réglé », règles du rapport, une règle de commission par fournisseur). La v3 reprenait la v2 du 02/12 et les décisions du 03 au 07/12 (zones tactiles de 48 × 48 px, interrupteur de thème, modèle des messages d'erreur, G1 « Garages »).
Pour les tailles, les couleurs et les espacements, `design-system/style-guide.md` l'emporte : les wireframes restent sans charte.
Les fiches d'écran (`design-system/ecrans/`) restent plus détaillées que les wireframes : tous les états, les textes exacts des messages, le focus après chaque action. En cas d'écart entre un wireframe v4 et une fiche, signaler l'incohérence ; les décisions de `docs/decisions.md` font foi.
Ce fichier n'est qu'un index, pour trouver un écran vite (et le donner à Claude Design avec la bonne page du PDF).
Niveau : basse fidélité, sans charte graphique. Données fictives (« Garage A », « Réf. 0000 », « Fournisseur 1 »).

Chaque PDF commence par la page de garde (p. 1), le mode d'emploi (p. 2), la vue d'ensemble des tunnels (p. 3) et la page **F « États focus et zones tactiles »** (p. 4), et se termine par la page **S « Synthèse »** (points à valider avec Marc et conformité).

Écrans communs : M1 = N1 = P1 (déverrouillage) ; M2 = N2 (accueil commun, M2 v1.1). Sur PC, un menu commun mène à tous les écrans D, C et G (Récapitulatif du soir, Commissions, Écarts, Historique des relevés, Règles de commission, Garages) ; l'engrenage de l'en-tête ouvre R1 « Réglages ».

## Objectif 1 : réduire le temps de saisie des commandes le soir

PDF : `wireframes-objectif-1-v4.pdf` · US01 (saisir une commande), US02 (classer par fournisseur, récapitulatif).

| Écran | Titre | Appareil | Tunnel | Page | Parcours |
|---|---|---|---|---|---|
| M1 | Déverrouiller l'application | Téléphone et PC | Commun aux tunnels | p. 5 | Entrée → M2 (téléphone) ou D1 (PC) |
| M2 | Accueil commun (objectifs 1 et 2) | Téléphone | 1 | p. 6 | M1 → « Nouvelle commande » → M3 ; « Nouvelle demande de prix » → N3 ; « Voir les demandes » → T1 |
| M3 | Choisir le garage | Téléphone | 1 · Saisir une commande pendant la visite | p. 7 | M2 → M4 ; « Nouveau garage » → M3b |
| M3b | Ajouter un nouveau garage (deux états, dont le champ en erreur) | Téléphone | 1 (cas particulier) | p. 8 | M3 → M4 |
| M4 | Ajouter les lignes de la commande | Téléphone | 1 (écran principal) | p. 9 | M3 → M6 ; si plusieurs fournisseurs ou référence inconnue → M5 ; « Changer » → M3 → M4 |
| M5 | Choisir le fournisseur d'une ligne (deux cas) | Téléphone | 1 | p. 10 | M4 → « Choisir ce fournisseur » → M4 |
| M6 | Résumé de la commande | Téléphone | 1 | p. 11 | M4 → « Enregistrer la commande » → M7 ; « Supprimer » une ligne → M6b |
| M6b | Supprimer une ligne de la commande (fenêtre de dialogue) | Téléphone | 1 | p. 12 | M6 → M6 |
| M7 | Confirmation d'enregistrement | Téléphone | 1 | p. 13 | M6 → « Nouvelle commande » → M3, ou « Retour à l'accueil » → M2 |
| D1 | Récapitulatif du soir, par fournisseur | PC | 2 · Saisir les commandes sur les sites, le soir | p. 14 | M1 → « Ouvrir » → D2 (sur PC, l'application s'ouvre sur D1) |
| D2 | Détail d'un fournisseur | PC | 2 | p. 15 | D1 → D1 (fournisseur suivant) ; « Modifier » ou « Supprimer » → D3 |
| D3 | Modifier ou supprimer une ligne (fenêtres de dialogue) | PC | 2 | p. 16 | D2 → D2 |
| D4 | Fin de soirée : tout est saisi | PC | 2 | p. 17 | D1, quand toutes les lignes sont saisies |
| G1 | Garages (liste, modifier, effacer les coordonnées) | PC | Menu commun (objectifs 1 et 2) | p. 18 | Menu « Garages » ; « ✎ Modifier » → G1b ; « Supprimer » → G1c |
| G1b · G1c | Modifier, effacer ou supprimer un garage (fenêtres de dialogue) | PC | Menu commun | p. 19 | G1 → G1 |
| R1 | Réglages (code d'accès, email, indicateurs des trois objectifs) | PC | Engrenage de l'en-tête | p. 20 | Engrenage « Réglages » ; D4 « Voir l'historique des soirées » → R1 |

## Objectif 2 : ne plus laisser de demande de prix sans réponse

PDF : `wireframes-objectif-2-v4.pdf` · US03 (noter une demande de prix en quelques secondes), Story 2 du cahier des charges. Tout se fait sur le téléphone.

| Écran | Titre | Appareil | Tunnel | Page | Parcours |
|---|---|---|---|---|---|
| N1 | Déverrouiller l'application (= M1) | Téléphone | Commun | p. 5 | Entrée → N2 |
| N2 | Accueil commun (= M2) | Téléphone | 1 et 2 | p. 6 | N1 → « Nouvelle demande de prix » → N3 ; « Voir les demandes » → T1 |
| N3 | Choisir le garage | Téléphone | 1 · Noter une demande pendant la visite | p. 7 | N2 → N4 ; « Nouveau garage » → M3b (objectif 1) |
| N4 | Saisir la demande | Téléphone | 1 (écran principal) | p. 8 | N3 → « Enregistrer la demande » → N5 |
| N5 | Confirmation d'enregistrement | Téléphone | 1 | p. 9 | N4 → « Nouvelle demande » → N3, ou « Retour à l'accueil » → N2 |
| T1 | Liste des demandes à traiter | Téléphone | 2 · Traiter les demandes plus tard | p. 10 | N2 → T2 |
| T2 | Détail d'une demande (deux cas) | Téléphone | 2 | p. 11 | T1 → « Enregistrer la réponse » → T3 ; « Compléter ou modifier » → T4 |
| T3 | Enregistrer la réponse (deux cas) | Téléphone | 2 | p. 12 | T2 → T1 |
| T4 | Compléter ou modifier une demande | Téléphone | 2 | p. 13 | T2 → T2 ; le garage se change avec « Changer » |
| T5 | Fin : tout est traité | Téléphone | 2 | p. 14 | État de T1 quand plus rien n'est à traiter |

## Objectif 3 : contrôler ses commissions plus vite, sans laisser passer d'erreur

PDF : `wireframes-objectif-3-v4.pdf` · US04 (signaler les écarts), US05 (trier les lignes de chaque relevé), Story 3 du cahier des charges. Tout se fait sur le PC.

| Écran | Titre | Appareil | Tunnel | Page | Parcours |
|---|---|---|---|---|---|
| P1 | Déverrouiller l'application (= M1) | PC | Commun | p. 5 | Entrée → D1 (puis menu commun) |
| C1 | Commissions du mois | PC | 1 · Ajouter les relevés du mois | p. 6 | Menu → « Ajouter le relevé » → C2 ; « Ouvrir le rapport » → C4 |
| C2 | Ajouter un relevé | PC | 1 | p. 7 | Depuis C1 ; lecture réussie → C3, lecture en échec → C3b ; relevé déjà contrôlé → lien vers C9 |
| C3 | Vérifier les lignes lues | PC | 1 | p. 8 | « Comparer à mes commandes » → C4 ; mauvais fichier → C2 ; lecture incorrecte → C3b ; règle manquante → C10 |
| C3b | Relevé illisible ou incomplet | PC | 1 (cas d'erreur) | p. 9 | Depuis C2 ou C3 ; « Déposer un autre fichier » → C2 ; annulation ou contrôle hors de l'outil confirmé → C1 |
| C4 | Rapport du relevé | PC | 1 et 2 | p. 10 | Depuis C1, C3 ou C9 ; « Voir » un écart → C5 ; « Marquer le relevé comme contrôlé » → C8 |
| C5 | Détail d'un écart (trois cas) | PC | 2 · Contrôler et réclamer les écarts | p. 11 | Depuis C4 ou C7 ; retour vers le rapport ou la liste d'origine ; « Réclamer cet écart » → C6 ; « Non fondé » → C5b |
| C5b | Marquer un écart « Non fondé » (fenêtre de dialogue) | PC | 2 | p. 12 | C5 → C5 |
| C6 | Réclamer l'écart (fenêtre de dialogue) | PC | 2 | p. 13 | Depuis C5 ; retour à C5 après annulation ou passage au statut « Réclamé » |
| C7 | Liste des écarts par fournisseur | PC | 2 | p. 14 | Menu « Écarts » ; « Voir » → C5 ; le passage au statut « Réglé » se fait sur C7 |
| C8 | Fin : relevé contrôlé (fenêtre de dialogue) | PC | 2 | p. 15 | C4 → C8 → C4 ; après confirmation, rapport en consultation avec un lien vers C9 |
| C9 | Historique des relevés | PC | Consultation (menu) | p. 16 | Depuis le menu, C2 ou la confirmation de C8 affichée sur C4 ; « Ouvrir le rapport » → C4 |
| C10 | Règles de commission | PC | Paramétrage (menu) | p. 17 | Depuis le menu ou C3 ; après enregistrement, reprise possible du relevé en cours si ouvert depuis C3 |

La [décision du 09/12](../../decisions.md) complète les planches v4. C5 revient au rapport lorsqu'il est ouvert depuis C4, ou à la liste des écarts avec ses filtres lorsqu'il est ouvert depuis C7. Après l'enregistrement sur C10, « Reprendre la vérification » (libellé proposé) ramène au relevé en cours lorsque Marc est arrivé depuis C3.

## Écrans principaux des tunnels

- Objectif 1, tunnel 1 : **M4 Ajouter les lignes de la commande** (fiche : `design-system/ecrans/M4-ajouter-les-lignes.md`).
- Objectif 2, tunnel 1 : N4 Saisir la demande (fiche : `design-system/ecrans/N4-saisir-la-demande.md`).
- Objectif 3 : C4 Rapport du relevé, point de passage des deux tunnels (fiche : `design-system/ecrans/C4-rapport-du-releve.md`).
