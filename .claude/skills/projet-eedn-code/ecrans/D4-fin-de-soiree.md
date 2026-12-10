# Écran D4 : fin de soirée, tout est saisi (PC)

**Objectif** : dire à Marc qu'il a fini (toutes les lignes sont saisies sur les sites des fournisseurs) et lui montrer combien de temps la saisie lui a pris ce soir, l'indicateur de l'objectif 1 (« temps passé chaque soir à ressaisir les commandes », 1 h 30 aujourd'hui, `docs/02-cadrage/objectifs.md`).
**Parcours** : D2 → « Marquer comme saisies » sur les dernières lignes → retour au récapitulatif → **D4** (état de D1 quand plus aucune ligne n'est « à saisir » après une soirée de saisie). « Voir l'historique des soirées » → R1 Réglages, section « Temps de saisie du soir » (décision du 07/12). Si Marc remet une ligne à saisir (D2), le récapitulatif redevient D1.
**Wireframe** : docs/04-conception/wireframes/wireframes-objectif-1-v4.pdf, page 17 (« D4 »). La question de l'annotation 4 (mesurer le temps dans l'outil ou à part) est tranchée le 07/12 : dans l'outil.
**Appareil** : PC uniquement.
**Gabarit** : PC · page de travail (composants.md).
**MVP** : inclus (US02 ; mesure de l'indicateur de l'objectif 1).

## Contenu, de haut en bas
1. En-tête PC : « Outil du commercial », menu (« Récapitulatif du soir » actif), interrupteur de thème. Titre de page dans le contenu.
2. Titre « Récapitulatif du soir » ; à droite « Dernière synchronisation : [date] [heure] ». L'alerte « Le téléphone ne s'est pas synchronisé aujourd'hui… » et l'encart « Hors connexion » de D1 s'affichent aussi ici, aux mêmes conditions.
3. Bloc de fin (version PC, message en tête de page), annoncé (zone de statut) :
   - « ✓ Toutes les lignes sont saisies sur les sites des fournisseurs. » (wireframe, annotation 1) ;
   - « Temps de saisie ce soir : [durée] » (décision du 07/12) ;
   - bouton texte « Voir l'historique des soirées ».
4. Avancement écrit, terminé : barre pleine + « Lignes saisies : [n] sur [n] ».
5. Les trois cartes fournisseur à « 0 ligne à saisir », « Ouvrir » toujours disponible (règle de D1).

À l'ouverture, le focus va sur le message de fin. Aucun prix n'est affiché (Déc. 2).

## Mesure du temps de saisie (décisions du 07/12)
- **Début** : au premier « Ouvrir » d'un fournisseur dans la soirée (D1 → D2). Ouvrir D1 pour regarder ne compte pas.
- **Pauses** : sans action dans l'outil pendant [durée à définir], le temps s'arrête ; il reprend à l'action suivante. Le seuil doit être assez long pour ne pas compter comme pause le temps passé sur le site du fournisseur : à régler avec Marc.
- **Fin** : quand la dernière ligne à saisir est marquée « Saisie » (arrivée sur D4). Si Marc remet une ligne à saisir puis la marque de nouveau, le temps s'ajoute à celui de la soirée.
- **Soirée** : une date du calendrier ; une saisie qui passe minuit : à définir.
- La mesure est automatique : Marc n'a rien à démarrer ni à arrêter.
- **Limite** : l'outil ne mesure que les soirées avec l'outil. Le point de départ (1 h 30) reste à chronométrer à la main avant la mise en service (roadmap, « Situation de départ mesurée »).

## Historique des soirées
Un tableau simple, une ligne par soirée : « Date », « Lignes saisies », « Temps de saisie ». Rappel du point de départ au-dessus : « Avant l'outil : [durée mesurée] par soirée » (valeur du chronométrage de départ, à saisir quand elle sera connue). Section de R1 « Réglages » (décision du 07/12, fiche R1).

## États à maquetter
- Fin de soirée : message, temps de saisie, avancement plein, cartes à 0.
- Focus : sur « Voir l'historique des soirées », sur un « Ouvrir ».
- Thème sombre.

## Desktop et mobile
- Desktop : page de travail, comme D1.
- Mobile : sans objet.

## Composants (voir composants.md)
En-tête PC, Menu principal PC, Bloc de fin (PC), Bouton texte, Avancement écrit (terminé), Carte fournisseur (vide), Bouton secondaire.

## Questions ouvertes
- Seuil d'inactivité qui met le temps en pause : à définir avec Marc.
- Saisie qui passe minuit : à quelle soirée l'attribuer ? À définir.

## Données
Temps de saisie par soirée : donnée sur l'activité de Marc (nouvelle donnée personnelle, checklists/rgpd.md) ; mesurée pour lui, visible par lui seul après déverrouillage ; durée de conservation à définir. Données fictives (« Fournisseur 1 » à « Fournisseur 3 », « [n] », « [durée] », « [date] [heure] »).
