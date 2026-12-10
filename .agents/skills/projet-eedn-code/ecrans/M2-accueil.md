# Écran M2 : accueil commun

**Objectif** : après le déverrouillage, démarrer une commande ou une demande de prix en un geste, et voir d'un coup d'œil ce qui attend (lignes à saisir ce soir, demandes à traiter).
**Parcours** : M1 Déverrouiller → **M2 Accueil** → [+ Nouvelle commande] → M3 ; [+ Nouvelle demande de prix] → N3 ; [Voir les demandes] → T1. M7 et N5 reviennent à M2 avec « Retour à l'accueil ».
**Wireframe** : docs/04-conception/wireframes/wireframes-objectif-1-v4.pdf, page 6 (« M2 », commun aux objectifs 1 et 2 ; = N2, wireframes-objectif-2-v4.pdf, page 6). Exemples de focus : page 4 (« F »).
**Appareil** : téléphone uniquement (US01, US02, US03).
**Gabarit** : Téléphone · accueil (composants.md).

## Contenu, de haut en bas
1. En-tête mobile : titre « Accueil », interrupteur de thème en haut à droite (nom accessible « Thème sombre : désactivé ») ; pas de bouton retour (premier écran après le déverrouillage)
2. Encart « Hors connexion » (seulement sans réseau) : « Hors connexion : vos commandes et demandes sont enregistrées sur le téléphone. »
3. Bloc « Ce soir » : une ligne de compteur par fournisseur, « Fournisseur 1 · [n] lignes à saisir » (lecture seule, sans action ; wireframe p. 6, annotation 4)
4. Bloc « Demandes de prix » : « À traiter [n] », « dont urgentes [n] », « dont à compléter [n] », puis le bouton secondaire « Voir les demandes » (vers T1 ; annotation 5)
5. État de synchronisation : « Dernière synchronisation : [date] [heure] »
6. Deux boutons principaux identiques, jaunes, pleine largeur, en bas à portée de pouce (décisions du 02/12 et du 03/12) :
   - « + Nouvelle commande » (au-dessus)
   - « + Nouvelle demande de prix » (tout en bas, là où le pouce arrive le plus facilement : une demande se note en quelques secondes, US03 ; décision du 07/12)

Les compteurs sont écrits en texte, jamais par une pastille seule (annotation 6). Aucun prix n'est affiché (Déc. 2).

## États à maquetter
- Normal, avec connexion : trois fournisseurs avec des lignes à saisir, demandes à traiter, dernière synchronisation.
- Hors connexion : encart en haut ; la dernière synchronisation reste écrite.
- Rien à saisir ce soir : le bloc « Ce soir » affiche « Rien à saisir ce soir. » à la place des lignes.
- Aucune demande à traiter : le bloc « Demandes de prix » affiche « Aucune demande à traiter. » ; « Voir les demandes » reste disponible (historique des demandes).
- Focus : sur « Voir les demandes », sur chacun des deux boutons jaunes ; `couleur-focus-inverse` sur l'interrupteur du bandeau. À l'ouverture, le focus va sur le titre « Accueil ».
- Thème sombre : valeurs sombres de `style-guide.md` (section 3) ; interrupteur sur « Thème sombre : activé ».

Les textes « Rien à saisir ce soir. » et « Aucune demande à traiter. » et l'ordre des boutons sont reportés dans les wireframes v3 (07/12, annotations de M2).

## Desktop et mobile
- Desktop : sans objet ; sur PC, l'application s'ouvre sur D1 (Récapitulatif du soir), avec le menu principal.
- Mobile : une colonne ; blocs de compteurs en haut, défilables si besoin ; les deux boutons jaunes restent visibles en bas ; chaque bouton d'au moins `zone-tactile-min` (48 px) de haut, séparés pour éviter de toucher le mauvais.

## Composants (voir composants.md)
En-tête mobile (sans bouton retour), Encart « Hors connexion », Bloc de compteurs d'accueil (Ligne de compteur), Bouton secondaire, État de synchronisation, Bloc d'accès rapide (deux boutons principaux identiques).

## Questions ouvertes
- Aucune (l'ordre des deux boutons est tranché le 07/12).

## Données
Aucune donnée personnelle affichée : noms des fournisseurs et compteurs. Données fictives (« Fournisseur 1 » à « Fournisseur 3 », « [n] », « [date] [heure] »). Voir checklists/rgpd.md.
