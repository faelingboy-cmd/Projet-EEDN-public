# Écran N3 : choisir le garage (demande de prix)

**Objectif** : identifier en quelques secondes le garage qui fait une demande de prix, première étape de la saisie pendant la visite (US03).
**Parcours** : N2 Accueil (= M2) → [Nouvelle demande] → **N3 Choisir le garage** → [un garage] → N4 Saisir la demande ; [+ Nouveau garage] → M3b Ajouter un nouveau garage → N4. Retour « ← » → N2. Depuis « Changer » en N4 ou en T4 : même liste, titre « Changer de garage », retour à l'écran d'origine (wireframe, annotation 5).
**Wireframe** : docs/04-conception/wireframes/wireframes-objectif-2-v4.pdf, page 7 (« N3 »). Le wireframe le dit : « Même principe que M3 (objectif 1) ».
**Appareil** : téléphone uniquement (US03, Q7).
**Gabarit** : Téléphone · étape de saisie (composants.md), sans bouton principal en bas.

## Même écran que M3
N3 reprend la fiche `design-system/ecrans/M3-choisir-le-garage.md` et toutes ses décisions (ordre alphabétique, aucun résultat avec le nom repris dans M3b, première utilisation, « Changer de garage » avec « (actuel) », focus, thème sombre, hors connexion). Seuls changent :
- le titre de l'en-tête : « Nouvelle demande · Garage » ;
- le texte d'étape : « Étape 1 sur 2 · Garage » (la demande a deux étapes : garage, puis demande) ;
- l'écran suivant : N4 Saisir la demande ; M3b ouvert depuis N3 revient à N4 avec le garage sélectionné (wireframe, annotation 3) ;
- « Changer de garage » s'ouvre depuis N4 et T4.
Toute évolution de M3 s'applique à N3 (un seul composant « Liste de garages »).

Aucun prix n'est affiché (Déc. 2).

## États à maquetter
Les mêmes que M3 : normal (focus sur la recherche), recherche en cours, aucun résultat, aucun garage enregistré, depuis « Changer » (N4, T4), focus, thème sombre.

## Desktop et mobile
- Desktop : sans objet.
- Mobile : comme M3.

## Composants (voir composants.md)
En-tête mobile, Texte d'étape, Liste de garages (Champ de recherche, Ligne de garage, bouton « Nouveau garage »), Bouton secondaire, Message, Encart « Hors connexion ».

## Questions ouvertes
- Aucune.

## Données
Comme M3 : nom du garage (donnée professionnelle, à vérifier si entreprise individuelle, checklists/rgpd.md). Données fictives (« Garage A » à « Garage D »).
