# Écran C4 : rapport du relevé (PC)

**Objectif** : montrer le résultat de la comparaison du relevé avec les commandes de Marc, ligne par ligne, et le laisser traiter chaque écart jusqu'à marquer le relevé comme contrôlé (US04, US05). C'est le « rapport de commission fait par l'outil » du diagramme d'activité.
**Parcours** : C3 [Comparer à mes commandes] → **C4** ; C1 [Ouvrir le rapport] → **C4**. [Voir] → C5 Détail d'un écart. [Marquer le relevé comme contrôlé] → C8.
**Wireframe** : docs/04-conception/wireframes/wireframes-objectif-3-v4.pdf, page 10 (« C4 »). Point de passage des deux tunnels de l'objectif 3.
**Appareil** : PC uniquement (objectif 3 tout sur PC).
**Gabarit** : PC · page de travail (composants.md).
**MVP** : inclus (US04, US05).

## Contenu, de haut en bas
1. En-tête PC : menu (« Commissions » actif), engrenage « Réglages », interrupteur de thème.
2. Titre « Rapport du relevé » ; dessous, « Rapport · Fournisseur 1 · [mois] » ; à droite, « Relevé : Contrôlé ✓ » quand il l'est.
3. Résumé par type d'écart : « Commission différente : [n] · Commande absente du relevé : [n] · Ligne inconnue : [n] » (annotation 2, les trois types de `gap.type`). À droite, filtre « Afficher : toutes les lignes · écarts seulement » en boutons radio (annotation 1).
4. Tableau, avec en-têtes de colonnes : « Commande », « Montant (relevé) », « Commission attendue », « Commission versée », « Résultat », puis le lien « Voir » sur chaque écart (annotations 3 et 6). Valeur absente : « — », lue « non présent ». Montants avec leur unité, format à définir.
5. Résultat écrit en toutes lettres, l'icône ne suffit jamais seule : « Conforme ✓ », ou le type d'écart suivi de son état : « Commission différente · À vérifier », « · Réclamé », « · Réglé », « · Non fondé » (décision du 07/12 ; « Réglé » ajouté le 08/12). Les mots du type sont les mêmes que dans le résumé. « Voir » a un nom accessible complet : « Voir l'écart de la commande [n°] ».
6. Bas de page : « [n] écarts à vérifier » (« 1 écart », « 0 écart ») et bouton principal « Marquer le relevé comme contrôlé ».

## Règles (décisions du 07/12)
- **Filtre à l'ouverture** : « écarts seulement » s'il y a au moins un écart ; sinon « toutes les lignes », avec « Aucun écart : toutes les lignes du relevé sont conformes. ».
- **Ordre des lignes** : les écarts d'abord, puis les lignes conformes ; dans chaque groupe, par numéro de commande.
- **« Marquer le relevé comme contrôlé »** : inactif tant qu'il reste un écart « À vérifier », avec « Traitez les [n] écarts à vérifier pour terminer. » (« Traitez l'écart à vérifier pour terminer. » s'il en reste un). Actif à 0. Cohérent avec C1 : un relevé « Contrôlé » n'a plus d'écart à vérifier.
- **Après traitement** : la ligne garde son type et affiche son état ; « Voir » reste disponible.
- **Relevé contrôlé** : consultation ; le bouton est remplacé par « Relevé contrôlé ✓ le [date] ».
- **Accessibilité (décision du 07/12, après vérification)** : changer le filtre annonce « [n] écarts affichés » ou « [n] lignes affichées » (zone d'état invisible) et laisse le focus sur le filtre ; au retour de C5, le focus revient sur le « Voir » de la ligne ouverte ; « Voir » mesure 48 × 48 px (lignes de 48 px), comme les autres zones cliquables.
- **Commission attendue** : règle du fournisseur (C10) appliquée au montant de la ligne du relevé (décision du 07/12). La colonne s'appelle donc « Montant (relevé) ».

## Incohérence relevée dans le wireframe (07/12)
Ligne « Absente du relevé » du wireframe : elle affiche un montant et une commission attendue. Or la commission attendue est calculée sur le montant du relevé, et la commande de l'outil n'a pas de montant (`er-objectif-1.puml` ; aucun prix saisi, Déc. 2). Pour une commande absente du relevé, montant et commission attendue sont donc inconnus : la maquette affiche « — ». Comment estimer la commission perdue : à définir avec un vrai relevé.

## États à maquetter
- Écarts seulement (ouverture avec écarts).
- Toutes les lignes.
- Écarts en cours de traitement (Réclamé, Non fondé, À vérifier).
- Tous les écarts traités : bouton actif.
- Aucun écart.
- Relevé contrôlé (consultation).
- Hors connexion : encart « Hors connexion : les écarts restent lisibles, mais ne peuvent pas être traités. Réessayez quand la connexion revient. » *(proposition)* ; bouton inactif.
- Focus : premier « Voir ».
- Thème sombre.
À l'ouverture, le focus va sur le titre.

## Mesure du temps de contrôle
Début à l'ouverture de C4 (décision du 07/12, fiche C1).

## Desktop et mobile
- Desktop : tableau sur toute la largeur ; nombre de lignes au-delà de l'écran : défilement, comme C3.
- Mobile : sans objet.

## Composants (voir composants.md)
En-tête PC, Menu principal PC, Titre, Filtre (boutons radio), Tableau de données (résultat et « Voir »), Message, Bouton principal, Encart « Hors connexion ».

## Questions ouvertes
- Rapprochement d'une ligne du relevé avec une commande (annotation 5) : on attend un vrai relevé (décision du 07/12).
- Montant de la commande à comparer avec celui du relevé, commission d'une commande absente du relevé : à définir.
- Format des montants : à définir.
- Texte de l'encart « Hors connexion » : proposition à valider.

## Données
Montants et commissions : revenus de Marc, visibles après déverrouillage seulement (annotation 7, P1), sur le PC. Données fictives (« Fournisseur 1 », « [mois] », « [n°] », « [montant] », « [commission] », « [date] »).
