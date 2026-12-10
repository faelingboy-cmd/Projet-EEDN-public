# Écran C6 : réclamer l'écart (PC, fenêtre de dialogue)

**Objectif** : donner à Marc de quoi réclamer l'écart au bon fournisseur, hors de l'outil, puis enregistrer qu'il l'a fait (Story 3, CdC S3).
**Parcours** : C5 [Réclamer cet écart] → **C6** (au-dessus du détail grisé). [Annuler] ou Échap → C5. [Marquer comme « Réclamé »] → C5 avec « Écart marqué « Réclamé ». » (annoncé), statut « Réclamé », « Réclamé le [date]. ».
**Wireframe** : docs/04-conception/wireframes/wireframes-objectif-3-v4.pdf, page 13 (« C6 »).
**Appareil** : PC uniquement.
**Gabarit** : PC · fenêtre de dialogue (composants.md).
**MVP** : inclus. Réclamation automatique exclue (mvp-priorisation.md).

## Contenu de la fenêtre
1. Titre « Réclamer l'écart ».
2. Rappel de l'écart (annotation 1) : « Fournisseur 1 · Commande [n°] · [mois] » ; « Type : [type] · Différence : [différence] », avec les mots de C5.
3. « Contacter Fournisseur 1 » :
   - « Téléphone [numéro] — appel depuis votre téléphone » : le numéro est affiché, sans bouton (décision du 08/12 ; sur PC l'outil ne peut pas appeler, annotation 2) ;
   - « Email [email] » et bouton « Écrire un email (ouvre votre messagerie) » : ouvre la messagerie avec l'adresse, l'objet et le texte préremplis (fournisseur, commande, mois, différence) ; Marc relit et envoie lui-même (annotation 3, décision du 08/12). Texte exact de l'email : à définir.
4. Coordonnée manquante (annotation 4, décision du 08/12) : le champ s'affiche dans la fenêtre (« Téléphone de Fournisseur 1 (non renseigné) » ou « Email de Fournisseur 1 (non renseigné) ») avec « Enregistrer » ; la valeur est enregistrée dans la fiche du fournisseur (`supplier.telephone`, `supplier.email`). Email mal formé : « Adresse incomplète : écrivez-la sous la forme nom@domaine.fr. ».
5. « Avez-vous réclamé cet écart au fournisseur ? » puis « Annuler » (secondaire) et « Marquer comme « Réclamé » » (principal). Le statut ne change qu'à ce clic (annotation 5) ; possible même sans coordonnées (Marc a pu réclamer autrement).

## Incohérence relevée (08/12)
Le wireframe prévoyait un lien « Ajouter les coordonnées du fournisseur » ; aucun écran ne permet de modifier un fournisseur (pas d'entrée « Fournisseurs » dans le menu PC, G1 ne concerne que les garages). Remplacé par le champ dans la fenêtre.

## Accessibilité
À l'ouverture, le focus va dans la fenêtre (sur le premier bouton) ; Échap ou « Annuler » la ferme, le focus revient sur « Réclamer cet écart » ; le bouton qui ouvre la messagerie le dit (annotation 6). Statut écrit en texte, sans étiquette (décision C5).

## États à maquetter
- Coordonnées connues (focus sur « Écrire un email »).
- Téléphone non renseigné.
- Email non renseigné.
- Email incomplet (erreur).
- Après confirmation : C5 « Réclamé ».
- Thème sombre.
Hors connexion : la fenêtre ne s'ouvre pas (bouton de C5 inactif).

## Composants (voir composants.md)
Fenêtre de dialogue, Champ de formulaire, Bouton secondaire, Bouton principal, Message.

## Questions ouvertes
- Texte préremplis de l'email : à définir (à valider avec Marc).

## Données
Coordonnées professionnelles du fournisseur (téléphone, email). L'email part de la messagerie de Marc, envoyé par lui. Données fictives (« Fournisseur 1 », « [numéro] », « [email] »).
