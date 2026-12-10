# Écran N4 : saisir la demande de prix

**Objectif** : noter une demande de prix pendant la visite aussi vite qu'avec le carnet (CdC ENF Rapidité), même quand le garagiste ne connaît pas la référence (US03).
**Parcours** : N3 Choisir le garage → [un garage] → **N4 Saisir la demande** → [Enregistrer la demande] → N5 Confirmation. « Changer » → liste des garages (« Changer de garage », N3) → retour à N4 avec la saisie gardée. Retour « ← » → N3.
**Wireframe** : docs/04-conception/wireframes/wireframes-objectif-2-v4.pdf, page 8 (« N4 »).
**Appareil** : téléphone uniquement (US03, Q7).
**Gabarit** : Téléphone · étape de saisie (composants.md), bouton principal en bas.

## Contenu, de haut en bas
1. En-tête mobile : « ← » (« Retour »), titre « Nouvelle demande · Détail », interrupteur de thème.
2. Texte d'étape : « Étape 2 sur 2 · Demande ».
3. Rappel du garage : « Garage A » + bouton texte « Changer » (nom accessible « Changer le garage, actuellement Garage A »), comme M4.
4. Champ « Référence de la pièce (facultatif) », en chasse fixe (`texte-reference`).
5. « Quantité (facultatif) » : « − », champ, « + » (« Diminuer la quantité », « Augmenter la quantité »). Le champ est vide au départ (quantité non précisée) ; « + » sur un champ vide met 1 ; « − » sur 1 revient à vide (décision du 07/12). Une quantité vide s'affiche « — » dans T1 et T2.
6. « Note (facultatif) » : zone de texte libre sur plusieurs lignes ; Marc peut dicter avec le micro du clavier du téléphone (l'outil n'a pas de dictée ; annotation 4).
7. Interrupteur « Demande urgente », état écrit à côté : « Non » au départ (décision du 07/12), « Oui » quand il est activé. Une demande urgente apparaît en premier dans T1 (annotation 5).
8. Message ℹ (seulement si la référence est vide et la note remplie) : « Sans référence, la demande sera enregistrée « À compléter ». » (annotation 6).
9. Bouton principal en bas : « Enregistrer la demande ».

La quantité n'est pas obligatoire (décision du 07/12, annotation 3 tranchée).

## Règle d'enregistrement (décision du 07/12)
Il faut au moins une référence ou une note. Si les deux sont vides au moment d'« Enregistrer la demande » : message d'écran ⚠ en haut du contenu « Indiquez une référence ou une note pour enregistrer la demande. », annoncé ; le focus va sur le champ Référence ; rien n'est enregistré.
À l'enregistrement : date et heure ajoutées automatiquement ; statut « À traiter » ; sans référence, la demande porte en plus l'étiquette « À COMPLÉTER » (« À compléter » est une étiquette, pas un statut : wireframe T4, annotation 4 ; correction du 07/12) (annotation 7).

À l'ouverture, le focus va sur le champ Référence. Aucun prix n'est affiché ; l'écran ne montre aucune autre demande (le garagiste peut voir l'écran ; annotation 8).

## États à maquetter
- Normal : référence et note remplies, quantité vide, urgente « Non ».
- Sans référence : note remplie, message ℹ « À compléter ».
- Rien de rempli, après « Enregistrer la demande » : message ⚠.
- Demande urgente activée (« Oui ») et quantité à 1.
- Hors connexion : encart ; l'enregistrement fonctionne, la demande reste sur le téléphone jusqu'à la synchronisation.
- Focus : sur l'interrupteur, sur « + », sur « Enregistrer la demande ».
- Thème sombre.

## Desktop et mobile
- Desktop : sans objet.
- Mobile : une colonne ; zones tactiles d'au moins 48 px ; le clavier ne cache pas le champ actif ; « Enregistrer la demande » reste visible en bas.

## Composants (voir composants.md)
En-tête mobile, Texte d'étape, Rappel du garage (avec « Changer »), Champ de formulaire (référence), Sélecteur de quantité (vide possible), Zone de texte (note), Interrupteur (état écrit), Message (ℹ), Message d'écran (⚠), Bouton principal, Encart « Hors connexion ».

## Questions ouvertes
- Aucune.

## Données
Demande (garage, référence, quantité, note, urgence, date, statut). La note est un texte libre : ne contenir que l'utile à la demande (minimisation ; checklists/rgpd.md). Données fictives (« Garage A », « Réf. 0000 », « [n] », note d'exemple).
