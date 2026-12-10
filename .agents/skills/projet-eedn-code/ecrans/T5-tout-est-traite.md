# Écran T5 : tout est traité (fin du tunnel 2)

**Objectif** : dire à Marc qu'il n'a plus aucune demande à traiter (objectif 2 atteint pour le jour).
**Parcours** : T3 → dernière réponse enregistrée → **T5** (état de T1 quand l'onglet « À traiter » est vide). « Retour à l'accueil » → N2 ; les onglets « Répondues » et « Non disponibles » restent consultables.
**Wireframe** : docs/04-conception/wireframes/wireframes-objectif-2-v4.pdf, page 14 (« T5 »).
**Appareil** : téléphone uniquement (Q7).
**Gabarit** : Téléphone · liste, état vide (Liste des demandes, vide).

## Contenu, de haut en bas
1. En-tête mobile : « ← », « Demandes de prix », interrupteur de thème.
2. Onglets de T1, « À traiter (0) » actif.
3. Bloc de fin, annoncé (zone de statut, annotation 3) : icône ✓ décorative, « Aucune demande à traiter », « Toutes vos demandes ont reçu une réponse. », « Les demandes traitées restent dans « Répondues » et « Non disponibles ». » (annotation 2).
4. Bouton texte « Retour à l'accueil ».

## Indicateur de l'objectif 2 (décision du 07/12)
La question du wireframe (annotation 4) est tranchée : le nombre de demandes restées sans réponse est compté dans l'outil et affiché dans R1 « Réglages », section « Demandes sans réponse » (fiche R1). T5 ne l'affiche pas.

## États à maquetter
- Normal ; hors connexion ; focus sur « Retour à l'accueil » ; thème sombre.

## Desktop et mobile
- Desktop : sans objet.

## Composants (voir composants.md)
En-tête mobile, Onglet, Bloc de fin (téléphone), Bouton texte, Encart « Hors connexion ».

## Questions ouvertes
- Aucune.

## Données
Aucune donnée affichée en dehors des compteurs.
