# Écran C3b : relevé illisible ou incomplet (PC)

**Objectif** : dire à Marc, en texte, pourquoi le relevé n'a pas pu être utilisé et quoi faire, sans rien enregistrer (US05).
**Parcours** : C2 [Lire le relevé] (lecture en échec) → **C3b** ; C3 [Les lignes ne correspondent pas au PDF] → **C3b**. [Déposer un autre fichier] → C2 (fournisseur et mois gardés). [Annuler] → C1. [Contrôlé hors de l'outil] → fenêtre de confirmation → C1.
**Wireframe** : docs/04-conception/wireframes/wireframes-objectif-3-v4.pdf, page 9 (« C3b »). Remplace C3 quand le PDF ne peut pas être lu.
**Appareil** : PC uniquement (objectif 3 tout sur PC).
**Gabarit** : PC · page de travail (composants.md), comme C3.
**MVP** : inclus (US05). Pas de saisie manuelle des lignes dans le MVP (annotation 3).

## Contenu, de haut en bas
1. En-tête PC : menu (« Commissions » actif), engrenage « Réglages », interrupteur de thème.
2. Titre « Relevé illisible » (ou « Lecture incorrecte » quand Marc vient de C3) ; dessous, « Relevé · Fournisseur 3 · [mois] ».
3. Bloc d'erreur bloquante, annoncé, focus placé dessus à l'ouverture (annotation 5) :
   - « Le relevé n'a pas pu être lu entièrement. » (ou « Vous avez signalé que les lignes lues ne correspondent pas au PDF. ») ;
   - « Cause : » fichier illisible · fichier incomplet · colonnes « montant » ou « commission » introuvables · lecture incorrecte signalée (annotation 2 ; causes exactes à définir avec le format réel des relevés) ;
   - « Aucune ligne n'a été enregistrée. Vérifiez que vous avez déposé le bon relevé, complet, au format PDF. » (annotation 4).
4. Groupe d'actions : à gauche, « Pas de relevé lisible ? Contrôlez ce relevé vous-même, puis indiquez-le : » et le bouton texte « Contrôlé hors de l'outil » ; à droite, « Annuler » (secondaire) et « Déposer un autre fichier » (principal).

## Contrôlé hors de l'outil (décision du 07/12)
Quand la lecture échoue ou est fausse, Marc peut déposer un autre PDF ou contrôler ce relevé lui-même, hors de l'outil. Dans ce cas :
- fenêtre « Marquer le relevé de [mois] comme contrôlé hors de l'outil ? » : « Aucune ligne de ce relevé ne sera enregistrée : l'outil ne pourra pas trouver d'écart pour Fournisseur 3 en [mois]. » « Vous pourrez encore ajouter le relevé plus tard depuis « Commissions ». » Boutons « Annuler » (focus à l'ouverture) et « Marquer comme contrôlé » ;
- retour à C1 ; la carte du fournisseur affiche « Relevé : Contrôlé hors de l'outil », « marqué le [date] », « Pas d'écart suivi dans l'outil », et garde « + Ajouter le relevé » ;
- ce mois n'est plus « manquant » pour la règle d'ouverture de C1 ;
- le temps de contrôle n'est pas mesuré pour ce relevé (le contrôle se fait hors de l'outil).
Raison : sans cela, un mois contrôlé à la main resterait « Pas encore de relevé » et C1 s'ouvrirait toujours sur ce mois.

## États à maquetter
- Fichier illisible (focus sur le bloc d'erreur).
- Fichier incomplet.
- Colonnes introuvables.
- Lecture incorrecte signalée (depuis C3).
- Contrôlé hors de l'outil : fenêtre de confirmation.
- Hors connexion : encart « Hors connexion : « Contrôlé hors de l'outil » ne peut pas être enregistré. Réessayez quand la connexion revient. » *(proposition)* ; « Contrôlé hors de l'outil » et « Déposer un autre fichier » inactifs.
- Focus : « Contrôlé hors de l'outil ».
- Thème sombre (`couleur-erreur` sombre #F0948A).

## Desktop et mobile
- Desktop : bloc d'erreur sur toute la largeur.
- Mobile : sans objet.

## Composants (voir composants.md)
En-tête PC, Menu principal PC, Titre, Bloc d'erreur bloquante, Bouton texte, Bouton secondaire, Bouton principal, Groupe d'actions, Fenêtre de dialogue, Encart « Hors connexion ».

## Questions ouvertes
- Causes exactes de l'échec de lecture : à définir avec le format réel des relevés.
- Texte de l'encart « Hors connexion » : proposition à valider.

## Données
Aucune ligne enregistrée. « Contrôlé hors de l'outil » enregistre seulement le fournisseur, le mois et la date du marquage. Données fictives (« Fournisseur 3 », « [mois] », « [date] »).
