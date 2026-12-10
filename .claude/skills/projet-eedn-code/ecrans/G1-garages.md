# Écran G1 : garages (PC)

**Objectif** : permettre à Marc de corriger les coordonnées d'un garage et d'effacer celles d'un garage qu'il ne suit plus, sans casser l'historique (droit de rectification et d'effacement, checklist RGPD de M3b, question 5).
**Parcours** : menu principal PC → [Garages] → **G1 Garages** ; « ✎ Modifier » ouvre la fenêtre **G1b Modifier le garage** ; « Supprimer » ouvre la fenêtre **G1c Effacer ou supprimer le garage**. Retour à G1 après chaque fenêtre.
**Wireframe** : docs/04-conception/wireframes/wireframes-objectif-1-v4.pdf, page 18 (« G1 ») et page 19 (« G1b · G1c »), ajoutées le 07/12. Modèles repris : D2 (tableau avec actions par ligne, wireframe Objectif 1, page 15), D3 (fenêtres de dialogue sur PC, page 16), M3b (formulaire garage, page 8).
**Appareil** : PC uniquement (le soir, avec le reste de l'administratif). Pas de version téléphone : le tunnel du téléphone ne change pas.
**Gabarit** : PC · page de travail ; PC · fenêtre de dialogue pour G1b et G1c (composants.md).
**Codes** : G1, G1b, G1c (G pour « garages », commun aux objectifs 1 et 2 ; décision du 07/12).
**MVP** : inclus (décision du 07/12).

## Contenu de G1, de haut en bas
1. En-tête PC : « Outil du commercial », titre de page « Garages », menu principal PC avec un sixième lien « Garages » (page active), interrupteur de thème en haut à droite
2. Titre de page « Garages » ; à droite : « [n] garages »
3. Tableau de données, par ordre alphabétique (comme M3), colonnes :
   - « Garage » (nom)
   - « Adresse »
   - « Téléphone »
   - « Email »
   - « Historique » : « [n] commandes · [n] demandes » ou « Aucune »
   - « Actions » : « ✎ Modifier » et « Supprimer » (boutons texte, noms accessibles « Modifier Garage A », « Supprimer Garage A »)
   Une coordonnée absente s'écrit « — ».

Aucun prix n'est affiché (Déc. 2).

## G1b : fenêtre « Modifier le garage »
- Titre : « Modifier le garage · Garage A »
- Mêmes champs et mêmes règles que M3b : « Nom du garage (obligatoire) », « Adresse (facultatif) », « Téléphone (facultatif) », « Email (facultatif) » ; mention d'information de M3b
- Boutons côte à côte, à droite : « Enregistrer le garage » (principal), « Annuler » (secondaire)
- Erreurs : mêmes messages que M3b (« Nom du garage : remplissez ce champ. », « Téléphone : vérifiez le numéro. », « Email : vérifiez l'adresse. », « Un garage porte déjà ce nom : [nom]. »)
- Après « Enregistrer le garage » : message de champ « Garage modifié : Garage A », annoncé ; le focus revient sur « ✎ Modifier » de la ligne

## G1c : fenêtre « Effacer ou supprimer le garage »
- Garage avec un historique (au moins une commande ou une demande) :
  - titre « Effacer les coordonnées de Garage A ? »
  - rappel : « Garage A · [n] commandes · [n] demandes »
  - conséquence : « Le nom reste dans l'historique (récapitulatifs, commissions). L'adresse, le téléphone et l'email sont effacés et le garage disparaît de la liste du téléphone. Cette action est définitive. »
  - boutons : « Effacer les coordonnées » (bouton de suppression), « Annuler » (secondaire, focus à l'ouverture)
  - après : le garage disparaît de G1 ; message « Coordonnées effacées : Garage A », annoncé
- Garage sans historique :
  - titre « Supprimer Garage D ? »
  - conséquence : « Ce garage n'a aucune commande ni demande : il est supprimé entièrement. Cette action est définitive. »
  - boutons : « Supprimer le garage » (bouton de suppression), « Annuler » (focus à l'ouverture)
  - après : message « Garage supprimé : Garage D », annoncé

## États à maquetter
- G1 normal : quatre garages, dont un sans coordonnées et un sans historique.
- G1b : fenêtre de modification ; G1b avec l'erreur « Email : vérifiez l'adresse. ».
- G1c avec historique (effacer les coordonnées) ; G1c sans historique (supprimer).
- Après effacement : G1 sans le garage, message « Coordonnées effacées : Garage A ».
- Focus : sur « ✎ Modifier », sur un lien du menu, sur « Annuler » dans G1c.
- Thème sombre : G1 normal avec les valeurs sombres.
- Aucun garage enregistré : phrase d'aide « Aucun garage enregistré. Les garages s'ajoutent depuis le téléphone, au début d'une commande ou d'une demande de prix. »

Ajouter un garage depuis le PC n'est pas prévu : l'ajout se fait sur le téléphone (M3b). Évolution possible, hors MVP.

## Desktop et mobile
- Desktop : page de travail, tableau sur toute la largeur ; fenêtres G1b et G1c centrées, page grisée par `couleur-voile`.
- Mobile : sans objet.

## Composants (voir composants.md)
En-tête PC, Menu principal PC (6 liens), Lien de menu, Tableau de données, Bouton texte, Message, Fenêtre de dialogue (PC), Formulaire garage, Champ de formulaire, Bouton principal, Bouton secondaire, Bouton de suppression.

## Questions ouvertes
- Aucune.

## Données
Coordonnées des garages (adresse, téléphone, email) : données personnelles possibles (gérant d'un petit garage), facultatives ; cet écran est celui où elles se corrigent et s'effacent. Durée de conservation : à définir (checklists/rgpd.md). Données fictives (« Garage A » à « Garage D », « [adresse] », « [téléphone] », « [email] », « [n] »).
