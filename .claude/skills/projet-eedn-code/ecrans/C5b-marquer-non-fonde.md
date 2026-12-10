# Écran C5b : marquer un écart « Non fondé » (PC, fenêtre de dialogue)

**Objectif** : faire confirmer à Marc qu'un écart n'est pas une erreur avant de changer son statut (US05, annotation 1).
**Parcours** : C5 [Marquer « Non fondé »] → **C5b** (au-dessus du détail grisé). [Annuler] ou Échap → C5, focus sur « Marquer « Non fondé » ». [Marquer « Non fondé »] → C5 avec le message « Écart marqué « Non fondé ». » (annoncé), statut « Non fondé ».
**Wireframe** : docs/04-conception/wireframes/wireframes-objectif-3-v4.pdf, page 12 (« C5b »).
**Appareil** : PC uniquement.
**Gabarit** : PC · fenêtre de dialogue (composants.md).
**MVP** : inclus (US05).

## Contenu de la fenêtre
1. Titre « Marquer cet écart « Non fondé » ? ».
2. Rappel de l'écart (annotation 2) : « Fournisseur 1 · Commande [n°] · [mois] » ; « Type : [type] · Différence : [différence] », avec les mots de C5 (cas A « il manque [montant] € » ou « versé en trop : [montant] € », cas B « inconnue », cas C « sans objet »).
3. Conséquence écrite (annotation 3) : « Le statut passera de « À vérifier » à « Non fondé ». L'écart ne sera plus compté dans les [n] écarts à vérifier. »
4. « Vous pourrez annuler « Non fondé » depuis le détail de l'écart. » (décision du 08/12, annotation 5 tranchée).
5. Boutons « Annuler » (secondaire, focus à l'ouverture, annotation 4) et « Marquer « Non fondé » » (principal, dit exactement ce qu'il fait).

## Règles
- Annuler « Non fondé » depuis C5 ne demande pas de confirmation : l'action est sans perte et se défait aussi (décision du 08/12).
- Hors connexion : la fenêtre ne s'ouvre pas, le bouton de C5 est inactif (fiche C5).

## États à maquetter
- Fenêtre, cas A (focus sur « Annuler »).
- Fenêtre, cas B.
- Fenêtre, cas C.
- Après confirmation : C5 avec le message et le statut « Non fondé ».
- Thème sombre.

## Composants (voir composants.md)
Fenêtre de dialogue, Bouton secondaire, Bouton principal, Message.

## Questions ouvertes
- « Non fondé » annulable : à confirmer avec Marc.

## Données
Change seulement `gap.statut`. Données fictives.
