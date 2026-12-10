# Écran C8 : relevé contrôlé (PC, fenêtre de dialogue)

**Objectif** : terminer le contrôle d'un relevé, avec une confirmation, et le classer dans l'historique (Story 3, annotation 1).
**Parcours** : C4 [Marquer le relevé comme contrôlé] (actif seulement à 0 écart à vérifier) → **C8**. [Annuler] ou Échap → C4, focus sur le bouton. [Marquer comme contrôlé] → C4 en consultation avec le message de fin.
**Wireframe** : docs/04-conception/wireframes/wireframes-objectif-3-v4.pdf, page 15 (« C8 »). Fin du tunnel 2.
**Appareil** : PC uniquement.
**Gabarit** : PC · fenêtre de dialogue (composants.md).
**MVP** : inclus.

## Contenu de la fenêtre
1. Titre « Marquer le relevé comme contrôlé ? ».
2. Rappel : « Fournisseur 1 · [mois] · [n] lignes · [n] écarts réclamés · [n] non fondés ». Pas de « encore à vérifier » : ce nombre vaut toujours 0, le bouton de C4 étant inactif avant (décision C4 du 07/12 ; annotation 2 tranchée).
3. Conséquence écrite : « C'est la fin du contrôle de ce relevé. Il sera classé dans l'historique et restera consultable ; ses écarts réclamés pourront encore être marqués « Réglé ». »
4. « Annuler » (focus à l'ouverture, annotation 4) et « Marquer comme contrôlé ».

## Après confirmation (décisions du 08/12)
- Retour à C4 en consultation : « Relevé : Contrôlé ✓ », « Relevé contrôlé ✓ le [date] ».
- Message annoncé (zone de statut) et écrit : « ✓ Relevé contrôlé. Il est classé dans l'historique : Fournisseur 1 · [mois]. » avec le lien « Voir l'historique des relevés » (C9, annotation 3).
- Dernier relevé du mois : le message ajoute « Tous les relevés de [mois] sont contrôlés. »
- Sur C1, la carte du fournisseur indique « Relevé : Contrôlé ✓ » (annotation 5).
- Temps de contrôle : la mesure s'arrête à la confirmation (elle commence à l'ouverture de C4, fiche C1).
- Pas de retour arrière : un relevé contrôlé ne peut pas être remis « À contrôler » dans le MVP ; seul « Réglé » reste possible sur ses écarts réclamés (décision C5/C7 du 08/12).

## États à maquetter
- Confirmation (focus sur « Annuler »).
- Après confirmation.
- Dernier relevé du mois.
- Thème sombre.
Hors connexion : la fenêtre ne s'ouvre pas (bouton de C4 inactif).

## Composants (voir composants.md)
Fenêtre de dialogue, Bouton secondaire, Bouton principal, Message (avec lien).

## Données
Change `commission_statement.statut` ; enregistre la date de contrôle et la fin du temps de contrôle (rgpd.md, ligne « Temps de contrôle des relevés »). Données fictives.
