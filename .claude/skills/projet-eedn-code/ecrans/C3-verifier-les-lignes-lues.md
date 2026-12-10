# Écran C3 : vérifier les lignes lues (PC)

**Objectif** : montrer à Marc ce que l'outil a compris du relevé PDF avant toute comparaison, pour qu'il vérifie que rien ne manque ni n'est mal lu (US05).
**Parcours** : C2 [Lire le relevé] → **C3** → [Comparer à mes commandes] → C4 Rapport du relevé. [Ce n'est pas le bon fichier] → C2, sans rien enregistrer. [Les lignes ne correspondent pas au PDF] → C3b avec la cause « Lecture incorrecte signalée », sans rien enregistrer.
**Wireframe** : docs/04-conception/wireframes/wireframes-objectif-3-v4.pdf, page 8 (« C3 »).
**Appareil** : PC uniquement (objectif 3 tout sur PC).
**Gabarit** : PC · page de travail (composants.md), comme C2.
**MVP** : inclus (US05).

## Contenu, de haut en bas
1. En-tête PC : menu (« Commissions » actif), engrenage « Réglages », interrupteur de thème.
2. Titre « Vérifier les lignes lues » ; dessous, « Relevé · Fournisseur 3 · [mois] » et, à droite, « [n] lignes lues » (annotation 1).
3. Tableau en lecture seule, avec en-têtes de colonnes « Commande », « Montant », « Commission versée » ; présentation identique pour tous les fournisseurs (annotation 2) ; montants alignés à droite et écrits avec leur unité « [montant] € » (annotation 6). Format des montants : à définir.
4. Ligne « Total du relevé » en pied de tableau, seulement si le relevé contient des totaux (annotation 3).
5. Groupe d'actions : à gauche, bouton texte « Les lignes ne correspondent pas au PDF » ; à droite, bouton secondaire « Ce n'est pas le bon fichier » et bouton principal « Comparer à mes commandes » (annotations 4 et 5).

## Totaux du relevé (décision du 07/12, annotation 3)
- Le relevé contient des totaux et ils correspondent à la somme des lignes : ligne « Total du relevé », rien d'autre.
- Ils ne correspondent pas : alerte au-dessus du tableau : « La somme des lignes ne correspond pas au total du relevé : une ligne a peut-être été mal lue. Vérifiez les lignes avec le PDF. » « Comparer à mes commandes » reste disponible (Marc décide).
- Pas de total dans le relevé : « Le relevé n'indique pas de total. » sous le tableau.
Présence de totaux sur un relevé réel : à vérifier avec Marc.

## Ligne mal lue (décision du 07/12)
Pas de modification des lignes dans le MVP : le PDF du fournisseur fait foi. Si la lecture est fausse, Marc clique « Les lignes ne correspondent pas au PDF » (C3b) ; il dépose un autre PDF ou contrôle ce relevé lui-même, hors de l'outil, et le marque « Contrôlé hors de l'outil » (C3b). Une erreur du fournisseur dans son relevé n'est pas une lecture fausse : elle devient un écart en C4.

## Enregistrement (décision du 07/12)
Le relevé et ses lignes ne sont enregistrés qu'au clic sur « Comparer à mes commandes ». Quitter C3 par un autre bouton ou par le menu n'enregistre rien (annotation 4 ; C3b annotation 4).

## Relevé long (décision du 07/12)
Le tableau défile avec ses en-têtes de colonnes fixes ; pas de pagination. Nombre de lignes d'un relevé réel : à définir.

## États à maquetter
- Normal avec totaux.
- Totaux différents (alerte).
- Relevé sans total.
- Relevé long (défilement).
- Comparaison en cours : « Comparaison avec vos commandes en cours… » (annoncé), boutons inactifs.
- Hors connexion : encart « Hors connexion : le relevé ne peut pas être comparé à vos commandes. Réessayez quand la connexion revient. » *(proposition)* ; « Comparer à mes commandes » inactif.
- Focus : « Les lignes ne correspondent pas au PDF ».
- Thème sombre.
- Fournisseur sans règle de commission (planche 9, ajoutée le 08/12 avec C10) : alerte « Aucune règle de commission pour Fournisseur 3 : la commission attendue ne peut pas être calculée. Ajoutez la règle avant de comparer. », lien « Ajouter la règle de Fournisseur 3 » (C10), « Comparer à mes commandes » inactif. Raison : comparer sans règle produirait des écarts faux.
À l'ouverture, le focus va sur le titre.

## Desktop et mobile
- Desktop : tableau sur toute la largeur.
- Mobile : sans objet.

## Composants (voir composants.md)
En-tête PC, Menu principal PC, Titre, Tableau de données (lecture seule avec totaux), Message (alerte, état en cours), Bouton texte, Bouton secondaire, Bouton principal, Groupe d'actions, Encart « Hors connexion ».

## Questions ouvertes
- Le relevé réel contient-il des totaux ? À vérifier avec Marc.
- Format des montants : à définir.
- Nombre de lignes d'un relevé : à définir.
- Texte de l'encart « Hors connexion » : proposition à valider.

## Données
Lignes du relevé : revenus de Marc (rgpd.md), sur le PC, après déverrouillage. Données fictives (« Fournisseur 3 », « [mois] », « [n°] », « [montant] », « [commission] »).
