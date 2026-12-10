# Priorisation et MVP

Source : page Notion « Le MVP ». Le tableau des fonctionnalités (valeur, effort, niveau) est dans la base Notion « Tableau des fonctionnalités ».

## Objectif 1 — Réduire le temps de ressaisie des commandes le soir

**À faire en premier** : mesurer le temps de saisie actuel ; permettre à Marc de noter ses commandes sur son téléphone pendant ses visites, pour retrouver le soir une liste déjà triée par fournisseur, prête à recopier ; vérifier ensuite s'il gagne du temps.

**Phrase** : Le MVP permet à Marc de saisir ses commandes sur son téléphone, puis de les retrouver rassemblées par fournisseur, afin de ne plus perdre de temps avec des notes dispersées.

**Risques**
- Si Marc se trompe en saisissant les commandes, les erreurs actuelles ne diminueront pas.
- Si la solution n'est pas simple, Marc risque de l'abandonner et de revenir à son carnet.
- Si la prise de note n'est pas correcte, la retranscription ne le sera pas non plus.

**Ajouté au MVP (décision du 07/12)** : écran G1 « Garages » sur le PC, commun aux objectifs 1 et 2, pour modifier les coordonnées d'un garage ou les effacer (droit de rectification et d'effacement : les coordonnées peuvent désigner une personne). Un garage qui a un historique garde son nom ; un garage sans historique est supprimé entièrement. Fiche : `design-system/ecrans/G1-garages.md`.

**Ajouté au MVP (décision du 07/12)** : écran R1 « Réglages » sur le PC, commun à tous les objectifs, pour modifier l'adresse email de réinitialisation du code et changer le code d'accès. Sans lui, un changement d'adresse email rendrait « Code oublié ? » inutilisable. Il contient aussi l'historique du temps de saisie du soir (indicateur de l'objectif 1). Fiche : `design-system/ecrans/R1-reglages.md`.

**Hors MVP**
- Envoyer automatiquement les commandes sur les portails : on ne sait pas si les portails le permettent ; il faut d'abord les observer.
- Suggérer des références : il faudrait un historique de commandes ou un catalogue, qui n'existe pas encore.
- Fiche pièce (idée du 04/12) : en touchant « Voir la pièce » (M4, après « Fournisseur proposé », et éventuellement sur les lignes de M6), une fenêtre montre la photo de la pièce, un bouton « Fermer », un bouton « Développer » qui déroule le descriptif et un bouton « Vers le site » qui ouvre la fiche chez le fournisseur ; « Non disponible » si la pièce n'est pas référencée. Évolution possible en v2, priorité basse (« Could have »). Conditions avant de la développer : besoin validé par Marc ; accord des fournisseurs pour reprendre photos et descriptifs ; base remplie au préalable par le Product Builder, avec une personne et un rythme de mise à jour à définir ; « Vers le site » réservé à Marc (les sites affichent les prix). Cette base serait aussi le catalogue qui manque pour suggérer des références.

## Objectif 2 — Ne plus laisser de demande de prix sans réponse

**À faire en premier** : Marc note chaque demande de prix sur son téléphone et voit d'un coup d'œil celles qui attendent encore, avec la date de chaque demande (relance automatique hors MVP, décision du 01/12). On compte les demandes restées sans réponse, pour vérifier qu'il n'en oublie plus.

**Phrase** : Le MVP permet à Marc de noter les demandes de prix de ses clients sur son téléphone, pour les centraliser et ne plus les oublier.

**Risques**
- Si la solution prend mal les notes, Marc répondra mal ou pas du tout, ce qui ébranlera la confiance de ses clients et lui fera perdre des commandes.
- Si la solution est trop compliquée, Marc ne l'utilisera pas.
- Si les notes ne sont pas protégées, des clients pourraient voir les prix accordés à leurs concurrents, ce qui lui ferait perdre en crédibilité.

**Hors MVP**
- Envoyer automatiquement la réponse au garagiste : cela casserait la relation avec ses clients.
- Les commandes et les commissions : le MVP n'étudie qu'une solution à la fois.

## Objectif 3 — Contrôler ses commissions plus vite, sans laisser passer d'erreur

**À faire en premier** : chaque mois, Marc dépose ses trois relevés ; l'outil les compare à ses commandes et lui montre précisément chaque écart. On mesure s'il passe moins d'une demi-journée sur ses commissions et si elles sont correctes.

**Phrase** : Le MVP permet à Marc de vérifier ses commissions auprès de ses 3 fournisseurs, plus rapidement et précisément, afin de ne plus laisser passer d'écart.

**Risques**
- Si la solution n'est pas fiable, Marc risque de perdre encore de l'argent et devra tout revérifier lui-même.
- Si Marc ne fait pas confiance au résultat, il continuera de tout vérifier à la main, ce qui doublera son travail.
- Si le site web du fournisseur est modifié, Marc devra reprendre sa méthode initiale.

**Hors MVP**
- Récupérer automatiquement les relevés dans les mails et sur les portails : Marc les dépose lui-même, une fois par mois.
- Envoyer automatiquement une réclamation : une réclamation injustifiée dégraderait sa relation avec le fournisseur ; l'outil signale, Marc décide.

## Points ouverts

- Le modèle d'exercice demande **un** MVP : choisir l'objectif à traiter en premier, et pourquoi.
- Les phrases doivent contenir une **hypothèse** vérifiable (« … pour tester que … »).
- Les efforts restent à estimer (faible / moyen / fort).
