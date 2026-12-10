# Écran D1 : récapitulatif du soir, par fournisseur (PC)

**Objectif** : en arrivant sur le PC le soir, Marc voit d'un coup d'œil ce qu'il reste à saisir chez chaque fournisseur, et sait que les commandes du téléphone sont bien arrivées (US02).
**Parcours** : M1 (= P1) Déverrouiller → **D1 Récapitulatif du soir** (écran d'arrivée sur le PC, Déc. 4) → « Ouvrir » une carte → D2 Détail du fournisseur → retour à D1. Quand plus aucune ligne n'est à saisir après une soirée de saisie : D4. Le menu principal PC mène aussi à D1 (« Récapitulatif du soir »).
**Wireframe** : docs/04-conception/wireframes/wireframes-objectif-1-v4.pdf, page 14 (« D1 »). Fin de soirée : page 17 (« D4 »).
**Appareil** : PC uniquement (le soir, 20 h à 21 h 30, avec le site du fournisseur à côté). Sur le téléphone, l'équivalent en lecture seule est le bloc « Ce soir » de M2.
**Gabarit** : PC · page de travail (composants.md).
**MVP** : inclus (US02).

## Contenu, de haut en bas
1. En-tête PC : « Outil du commercial », menu principal PC (6 liens, « Récapitulatif du soir » actif : en gras, souligné d'un trait), interrupteur de thème en haut à droite. Le titre de la page n'est pas répété dans le bandeau (décision du 07/12).
2. Encart « Hors connexion » (seulement sans réseau) : « Hors connexion : le récapitulatif affiche les commandes reçues jusqu'à la dernière synchronisation. » (décision du 07/12)
   Alerte de synchronisation (seulement si la dernière synchronisation du téléphone ne date pas d'aujourd'hui) : « Le téléphone ne s'est pas synchronisé aujourd'hui : des commandes peuvent manquer. Ouvrez l'outil sur le téléphone avec du réseau. » (message d'alerte ⚠, annoncé ; décision du 07/12)
3. Titre de page « Récapitulatif du soir » (titre de niveau 1) ; à droite : « Dernière synchronisation : [date] [heure] ».
4. Avancement écrit : barre d'avancement + « Lignes saisies : [n] sur [n] » (décision du 07/12 : la barre est toujours doublée du texte ; la barre seule n'est jamais la seule information).
5. Une carte par fournisseur, côte à côte (trois fournisseurs), dans un ordre fixe (Fournisseur 1, 2, 3) pour que Marc retrouve chaque carte à la même place tous les soirs :
   - titre : nom du fournisseur (titre de niveau 2) ;
   - « [n] lignes à saisir » ;
   - « [n] garages » (`couleur-texte-2`) ;
   - « dont [n] d'avant aujourd'hui » (seulement s'il y en a ; décision du 07/12) ;
   - bouton secondaire « Ouvrir » (nom accessible « Ouvrir Fournisseur 1 »), vers D2.
   Une carte sans ligne à saisir affiche « 0 ligne à saisir » ; « Ouvrir » reste disponible (pour revoir les lignes déjà saisies).

Toutes les lignes « à saisir » apparaissent, quelle que soit leur date (soirée sautée : rien ne se perd ; décision du 07/12). D2 affiche la date de chaque ligne.

Les boutons « Ouvrir » sont secondaires : D1 n'a pas d'action principale unique, et le jaune est réservé aux actions principales (style-guide.md, section 1). Aucun prix n'est affiché (Déc. 2).

À l'ouverture, le focus va sur le titre « Récapitulatif du soir ».

## États à maquetter
- Normal : trois fournisseurs avec des lignes à saisir, dont un avec « dont [n] d'avant aujourd'hui » ; avancement en cours.
- En cours de soirée : un fournisseur à « 0 ligne à saisir », les deux autres avec des lignes.
- Rien à saisir ce soir (Marc n'a rien commandé) : message « Rien à saisir ce soir. » à la place des cartes, même texte que M2 ; pas de barre d'avancement. D4 reste réservé à la fin d'une soirée où des lignes ont été saisies (décision du 07/12).
- Hors connexion : encart en haut ; la dernière synchronisation reste écrite.
- Téléphone pas synchronisé aujourd'hui : alerte en haut, cartes affichées normalement.
- Focus : sur un « Ouvrir », sur un lien du menu (`couleur-focus-inverse` sur le bandeau), sur l'interrupteur de thème.
- Thème sombre : valeurs sombres de style-guide.md (section 3).

## Desktop et mobile
- Desktop : page de travail ; titre et synchronisation sur une ligne, avancement en dessous, trois cartes de même largeur.
- Mobile : sans objet (bloc « Ce soir » de M2 sur le téléphone).

## Composants (voir composants.md)
En-tête PC, Menu principal PC (6 liens), Lien de menu, Interrupteur de thème, Encart « Hors connexion », Message d'écran (alerte), Titre, État de synchronisation, Avancement écrit (Barre d'avancement), Carte fournisseur (récapitulatif, vide), Bouton secondaire, Message.

## Questions ouvertes
- Aucune (encart et alerte tranchés le 07/12).

## Données
Commandes (lignes, fournisseur, garage, statut, date) : pas de donnée personnelle nouvelle ; les noms de garages n'apparaissent pas sur D1 (seulement leur nombre). Données fictives (« Fournisseur 1 » à « Fournisseur 3 », « [n] », « [date] [heure] »).
