# Écran D3 : modifier ou supprimer une ligne (PC, fenêtres de dialogue)

**Objectif** : corriger une ligne avant de la recopier sur le site du fournisseur (référence, quantité, fournisseur), ou la supprimer, sans reprendre le téléphone (CdC S1 : corriger, supprimer une ligne ; ACT : « Marc replace la commande dans le bon dossier »).
**Parcours** : D2 Détail du fournisseur → « ✎ Modifier » d'une ligne « À saisir » → **D3 fenêtre « Modifier la ligne »** → D2 ; « Supprimer » → **D3 fenêtre « Supprimer cette ligne ? »** → D2. Les lignes « Saisie » ne se modifient pas (« Remettre à saisir » d'abord, fiche D2).
**Wireframe** : docs/04-conception/wireframes/wireframes-objectif-1-v4.pdf, page 16 (« D3 »). Même principe sur le téléphone : M6 (fenêtre « Modifier la ligne ») et M6b.
**Appareil** : PC uniquement.
**Gabarit** : PC · fenêtre de dialogue (composants.md) : D2 en fond, sous `couleur-voile`, fenêtre centrée.
**MVP** : inclus (US02).

## Fenêtre « Modifier la ligne »
1. Titre : « Modifier la ligne · Garage A · [réf.] »
2. Champ « Référence (obligatoire) », en chasse fixe, prérempli (décision du 07/12 : la référence est modifiable sur le PC, puisqu'on n'y ajoute pas de ligne).
3. Champ « Quantité » avec « − » et « + » (« Diminuer la quantité », « Augmenter la quantité »), saisie directe possible, comme M4.
4. Groupe de boutons radio « Fournisseur » (décision du 07/12, comme M5 et M6 ; remplace la liste déroulante du wireframe) :
   - les fournisseurs qui ont cette référence, le fournisseur actuel coché ;
   - si la référence modifiée existe chez plusieurs fournisseurs : message ℹ « La référence [réf.] existe chez plusieurs fournisseurs. » ; aucun bouton coché si le fournisseur actuel n'en fait pas partie ;
   - si la référence modifiée est inconnue : message ⚠ « Référence inconnue : [réf.]. Choisissez le fournisseur. » et les trois fournisseurs, aucun coché (pas de présélection, comme M5 cas B).
   Le choix met la liste à jour quand Marc quitte le champ Référence, pas pendant la frappe.
5. Boutons côte à côte, à droite : « Annuler » (secondaire), « Enregistrer la ligne » (principal). Sans fournisseur coché, « Enregistrer la ligne » est inactif avec la raison écrite « Choisissez un fournisseur pour continuer. » (comme M5).

Erreurs (modèle M3b / M4, message sous le champ, focus sur le champ, annoncé) :
- « Référence : remplissez ce champ. »
- « Quantité : indiquez au moins 1. »

Après « Enregistrer la ligne » :
- Même fournisseur : la fenêtre se ferme ; message de champ ✓ sous le tableau de D2 « Ligne modifiée : Garage A · Réf. [réf.] · qté [n] », annoncé ; le focus revient sur « ✎ Modifier » de la ligne (comme M6).
- Autre fournisseur : la ligne quitte le tableau et part dans le récapitulatif de l'autre fournisseur ; message ✓ « Ligne déplacée vers Fournisseur 2 : Garage A · Réf. [réf.] », annoncé, avec le bouton texte « Voir Fournisseur 2 » (vers D2 de Fournisseur 2) ; Marc reste sur Fournisseur 1 ; le focus va sur le message (décision du 07/12).
- Si la référence était enregistrée avec un fournisseur (M5 cas B), le lien référence-fournisseur est corrigé en même temps (décision du 04/12). Une nouvelle référence inconnue est enregistrée avec le fournisseur choisi, comme en M5.

## Fenêtre « Supprimer cette ligne ? »
1. Titre : « Supprimer cette ligne ? »
2. Rappel : « Garage A · Réf. [réf.] · quantité [n] · Fournisseur 1 »
3. Conséquence : « Cette action est définitive. »
   Si c'est la dernière ligne de la commande de ce garage : « C'est la dernière ligne de la commande de Garage A : la commande sera supprimée. » (décision du 07/12)
4. Boutons côte à côte, à droite : « Annuler » (secondaire, focus à l'ouverture), « Supprimer la ligne » (bouton de suppression : secondaire en `couleur-erreur` avec la corbeille, jamais l'action principale ; décision du 04/12).

Après « Supprimer la ligne » :
- Message ✓ sous le tableau « Ligne supprimée : Garage A · Réf. [réf.] », annoncé ; le focus va sur la case de la ligne suivante, ou de la précédente si c'était la dernière du tableau (comme M6b).
- Dernière ligne de la commande : la commande est supprimée ; son numéro n'est pas réattribué (décision du 07/12) ; message « Ligne supprimée : Garage A · Réf. [réf.]. La commande de Garage A est supprimée. » *(proposition)*.
- Plus aucune ligne à saisir chez ce fournisseur : état « fournisseur terminé » de D2.

## Pour les deux fenêtres
- À l'ouverture, le focus va dans la fenêtre : sur le titre puis sur le champ Référence (Modifier), sur « Annuler » (Supprimer) ; il reste enfermé dans la fenêtre.
- Échap ou « Annuler » ferme sans rien changer ; le focus revient sur le bouton qui a ouvert la fenêtre.
- Les boutons disent exactement ce qu'ils font (« Enregistrer la ligne », « Supprimer la ligne »).
Aucun prix n'est affiché (Déc. 2).

## États à maquetter
- Modifier : fenêtre ouverte, valeurs actuelles, fournisseur actuel coché.
- Modifier : référence changée, inconnue (message ⚠, trois fournisseurs, aucun coché, bouton inactif avec la raison).
- Modifier : erreur « Quantité : indiquez au moins 1. ».
- Après modification avec changement de fournisseur : D2 sans la ligne, message « Ligne déplacée vers Fournisseur 2 : … » et « Voir Fournisseur 2 ».
- Supprimer : fenêtre ouverte, focus sur « Annuler ».
- Supprimer : dernière ligne de la commande du garage (phrase en plus).
- Thème sombre : fenêtre « Modifier la ligne ».

## Desktop et mobile
- Desktop : fenêtre centrée d'environ la moitié de la largeur, D2 sous `couleur-voile`.
- Mobile : sans objet (M6 et M6b sur le téléphone).

## Composants (voir composants.md)
Fenêtre de dialogue (PC), Titre, Champ de formulaire (référence, en erreur), Sélecteur de quantité, Bouton radio, Message d'écran (ℹ, ⚠), Message de champ, Bouton principal (inactif avec raison), Bouton secondaire, Bouton de suppression, Bouton texte (« Voir Fournisseur 2 »).

## Questions ouvertes
- Texte après suppression de la dernière ligne d'une commande : proposition gardée le 09/12 (à valider avec Marc), voir decisions.md.

## Données
Lignes de commande (garage, référence, quantité, fournisseur) ; lien référence-fournisseur. Pas de donnée personnelle nouvelle. Données fictives (« Garage A », « [réf.] », « [n] », « Fournisseur 1 » à « Fournisseur 3 »).
