# Écran T4 : compléter ou modifier une demande

**Objectif** : compléter une demande floue (ajouter la référence) ou corriger une erreur de saisie, y compris le garage et l'urgence (US03, CdC S2 « corriger ses demandes »).
**Parcours** : T2 Détail → [Compléter ou modifier] → **T4** → [Enregistrer les modifications] → T2 (message ✓) ; [Annuler] ou « ← » → T2 sans rien changer. « Changer » → liste des garages (« Changer de garage », N3) → retour à T4, focus sur « Changer ».
**Wireframe** : docs/04-conception/wireframes/wireframes-objectif-2-v4.pdf, page 13 (« T4 »).
**Appareil** : téléphone uniquement (Q7).
**Gabarit** : Téléphone · étape de saisie ; même formulaire que N4 (composants.md : Formulaire demande, variante modification).

## Contenu, de haut en bas
1. En-tête mobile : « ← », titre « Compléter ou modifier », interrupteur de thème.
2. Seulement sans référence : message ℹ « Cette demande est « À compléter » : ajoutez la référence. » (annotation 1).
3. Rappel du garage + « Changer » (nom accessible « Changer le garage, actuellement Garage A »).
4. Champs de N4, préremplis : « Référence de la pièce (facultatif) », « Quantité (facultatif) » (vide possible), « Note (facultatif) », interrupteur « Demande urgente » (état écrit).
5. Bouton principal « Enregistrer les modifications » ; bouton texte « Annuler ».

## Règles
- Mêmes règles que N4 (décisions du 07/12) : quantité facultative, au moins une référence ou une note, sinon « Indiquez une référence ou une note pour enregistrer la demande. ».
- Dès qu'une référence est ajoutée, l'étiquette « À COMPLÉTER » disparaît ; le statut ne change pas (« À traiter » reste « À traiter » ; annotation 4).
- « Annuler » ou « ← » : retour à T2 sans confirmation, rien n'est enregistré (décision du 07/12).
- Après « Enregistrer les modifications » : retour à T2, message ✓ « Demande modifiée. », annoncé ; focus sur « Compléter ou modifier ».
À l'ouverture, le focus va sur le champ Référence s'il est vide, sinon sur le titre.

## États à maquetter
- Demande à compléter (message ℹ, référence vide).
- Référence ajoutée (plus de message).
- Rien de rempli : message ⚠.
- Focus : « Changer », « Annuler ».
- Thème sombre.

## Desktop et mobile
- Desktop : sans objet.
- Mobile : comme N4.

## Composants (voir composants.md)
En-tête mobile, Message (ℹ), Message d'écran (⚠), Rappel du garage, Champ de formulaire, Sélecteur de quantité, Zone de texte, Interrupteur libellé, Bouton principal, Bouton texte.

## Questions ouvertes
- Aucune.

## Données
Comme N4. Données fictives (« Garage A », « Réf. 0000 », note d'exemple).
