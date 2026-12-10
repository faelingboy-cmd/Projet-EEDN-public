# Écran N5 : confirmation d'enregistrement (demande de prix)

**Objectif** : confirmer que la demande est enregistrée et dire où elle se trouve (sur le téléphone ou synchronisée), pour que Marc reprenne sa visite sans doute (fin du tunnel 1 de l'objectif 2).
**Parcours** : N4 Saisir la demande → [Enregistrer la demande] → **N5 Confirmation** → [+ Nouvelle demande] → N3 ; [Retour à l'accueil] → N2. Le bouton retour du téléphone mène à N2.
**Wireframe** : docs/04-conception/wireframes/wireframes-objectif-2-v4.pdf, page 9 (« N5 »).
**Appareil** : téléphone uniquement (US03).
**Gabarit** : Téléphone · fin (composants.md).

## Même principe que M7
N5 reprend les décisions de M7 (`design-system/ecrans/M7-confirmation-d-enregistrement.md`, 07/12) :
- bandeau « Nouvelle demande », sans bouton ← (on ne revient pas sur une demande déjà enregistrée ; elle se modifie en T4) ; le wireframe met « Demande enregistrée » dans le bandeau : c'est corrigé pour que le message ne soit lu qu'une fois ;
- message « Demande enregistrée » une seule fois, en `texte-titre`, avec l'icône ✓ décorative ;
- état d'enregistrement toujours affiché ; passage automatique à « Demande synchronisée » quand la connexion revient, annoncé.

## Contenu, de haut en bas
1. En-tête mobile : titre « Nouvelle demande », interrupteur de thème.
2. Icône ✓ (cachée aux lecteurs d'écran).
3. « Demande enregistrée ».
4. « Garage A · statut « À traiter » » (« À compléter » est une étiquette, pas un statut ; correction du 07/12) + étiquette « URGENT » si la demande est urgente (fond `couleur-principale`, style-guide.md).
5. État d'enregistrement :
   - hors connexion : « Enregistrée sur le téléphone. Elle sera envoyée dès que la connexion revient. »
   - avec connexion : « Demande synchronisée »
6. Seulement sans référence : rappel ℹ « Cette demande est « À compléter » : la référence manque. » (annotation 3). Pas d'étiquette « À COMPLÉTER » en plus : le rappel le dit déjà.
7. Bouton principal « + Nouvelle demande » (vers N3).
8. Bouton texte « Retour à l'accueil » (vers N2).

Le message est annoncé automatiquement (zone de statut, annotation 5) ; le focus va ensuite sur « + Nouvelle demande ». Aucun prix n'est affiché.

## États à maquetter
- Avec connexion.
- Hors connexion, demande urgente (encart en haut).
- Sans référence (« À compléter »).
- Focus : interrupteur du bandeau, « + Nouvelle demande », « Retour à l'accueil ».
- Thème sombre, demande urgente.

## Desktop et mobile
- Desktop : sans objet.
- Mobile : contenu centré, boutons en bas.

## Composants (voir composants.md)
En-tête mobile, Bloc de fin (téléphone), Étiquette (URGENT), Message (ℹ), Bouton principal, Bouton texte, Encart « Hors connexion ».

## Questions ouvertes
- Aucune.

## Données
Rappel du garage et du statut de la demande ; aucune autre demande, aucun prix. Données fictives (« Garage A »).
