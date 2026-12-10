# Conception — parcours et wireframes

Sources : pages Notion « Méthodologie objectif 1, 2, 3 ». Le code de chaque diagramme d'activité est dans le fichier `.puml` correspondant.

## Objectif 1 — Traiter les commandes de la journée (`activite-objectif-1.puml`)

**Story** : En tant que Marc, je veux inscrire sur mon téléphone les commandes passées par les garagistes, afin qu'elles soient classées par fournisseur et que je puisse les entrer le soir sur le site des fournisseurs.

- **Acteurs** : Marc, les garagistes, les fournisseurs, le système qui prend les commandes et les classe.
- **Déclencheur** : Marc ouvre son application de prise de commandes.
- **Étapes** : ouvrir l'application → prendre les commandes avec les bonnes références → l'application classe les commandes ; si la référence existe chez plusieurs fournisseurs ou si elle est inconnue, Marc choisit lui-même le fournisseur de la ligne → le soir, Marc ouvre le dossier de chaque fournisseur, entre les commandes et marque chaque ligne comme saisie.
- **Fin** : Marc a traité toutes ses commandes et a gagné du temps.

> Diagramme réécrit le 01/12 : rattachement automatique quand la référence n'existe que chez un fournisseur, sinon Marc choisit (Déc. 1) ; ajout du garage (Déc. 6) ; correction d'une ligne ; marquage « saisie » ; couloirs « Pendant la visite » / « Le soir ».

## Objectif 2 — Traiter les demandes (`activite-objectif-2.puml`)

**Story** : En tant que Marc, je veux prendre des notes sur mon téléphone pour les demandes de mes clients, afin de les traiter plus tard et d'y répondre.

- **Acteurs** : Marc, les garagistes, les fournisseurs, le système qui prend les notes et les classe.
- **Déclencheur** : Marc ouvre son application de prise de notes.
- **Étapes** : ouvrir l'application → saisir la demande au clavier (le micro du clavier peut servir), préciser l'urgence → l'application classe les demandes par garage et urgence, et les date → quand il a le temps, Marc consulte ses demandes et vérifie prix et disponibilité sur les sites des fournisseurs → il enregistre le prix (ou « Non disponible ») → il rappelle son client ou lui écrit un email depuis l'application (la messagerie s'ouvre ; pas d'envoi programmé ni automatique).
- **Fin** : Marc a traité toutes ses demandes, il est à jour.

## Objectif 3 — Contrôler les commissions (`activite-objectif-3.puml`)

**Story** : En tant que Marc, je veux consulter le rapport de commissions fait par l'outil pour voir s'il y a des écarts ; si oui, vérifier les écarts entre les relevés des fournisseurs et mes commandes, pour pointer les erreurs et rappeler mes fournisseurs le cas échéant.

- **Acteurs** : Marc, les fournisseurs, l'outil qui calcule les écarts, les relevés des fournisseurs, les commandes de Marc.
- **Déclencheur** : Marc ouvre le rapport de commissions fait par l'outil.
- **Étapes** : ouvrir le rapport → s'il y a des écarts, consulter le détail de chacun (ligne du relevé et commande) → appeler le fournisseur concerné → marquer chaque écart « Réclamé » puis « Réglé », ou « Non fondé » → marquer le relevé « contrôlé » ; l'outil le classe par mois et par fournisseur.
- **Fin** : Marc a traité ses commissions et il est à jour.

## Wireframes

Les wireframes v4 (PDF, 8 décembre 2026) sont dans [`wireframes/`](wireframes/) : un fichier par objectif, avec un index des écrans et des pages (`wireframes/wireframes.md`).

La v4 reprend la v3 et intègre les décisions des 07 et 08/12/2026 prises avec les fiches et maquettes des trois objectifs (`docs/decisions.md`, `design-system/ecrans/`) : titre de page dans la page sur PC, engrenage « Réglages » dans l'en-tête PC et nouvel écran R1 « Réglages » (page 20 de l'objectif 1), D1 à D4, N4, N5, T1 à T5, C1 à C10.

La v3 reprend la v2 et intègre les décisions du 03 au 07/12/2026 (`docs/decisions.md`) : zones tactiles de 48 × 48 px, interrupteur de thème, modèle unique des messages d'erreur, états de M2 à M7, fenêtre « Modifier la ligne » (M6), bouton de suppression, écran G1 « Garages » sur PC (pages 18 et 19 de l'objectif 1).

La v2 reprend la v1 (30/11 et 01/12) et intègre les décisions du 02/12/2026 (`docs/decisions.md`) :
- accueil commun sur le téléphone (M2 = N2), « Nouvelle commande » et « Nouvelle demande de prix » au même niveau ;
- menu commun à tous les écrans PC, avec le récapitulatif du soir (D1 à D4, C1 à C10) ;
- confirmations dessinées : M6b (supprimer une ligne, fenêtre de dialogue sur téléphone), C5b (marquer un écart « Non fondé ») ;
- libellés corrigés : « Choisir ce fournisseur » (M5), « Enregistrer la ligne » (D3), « Enregistrer les règles » (C10), « À contrôler » (C1), onglet « Non disponibles » (T1, T5), « Changer » le garage (T4) ;
- état focus dessiné (contour épais) : un exemple par composant à la page F de chaque PDF, et dans les fenêtres de confirmation ;
- champ en erreur dessiné (M3b, cas B), modèle pour toutes les erreurs de saisie ; zones tactiles de 44 × 44 px (`design-system/checklists/rgaa.md`).

La v1, le fichier de compléments du 02/12 et la v2 restent dans l'historique Git.

Les PDF sont produits par le programme de `ressources/wireframes-source/` (mode d'emploi dans son README) : pour une nouvelle version, on modifie ce programme et on régénère, on ne retouche pas les PDF.

Les images `.png` sont générées à partir des fichiers `.puml` (PlantUML).
