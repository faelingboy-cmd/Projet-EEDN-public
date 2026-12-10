# Écran R1 : réglages (PC)

**Objectif** : permettre à Marc de changer son code d'accès, de modifier l'adresse email qui sert à réinitialiser le code, et de suivre son temps de saisie du soir (indicateur de l'objectif 1).
**Parcours** : icône « Réglages » dans le bandeau PC (sur tous les écrans PC) → **R1 Réglages**. Depuis D4, « Voir l'historique des soirées » ouvre R1 directement sur la section « Temps de saisie du soir ». « Changer le code d'accès » et « Modifier l'email » ouvrent une fenêtre de dialogue → retour à R1.
**Wireframe** : docs/04-conception/wireframes/wireframes-objectif-1-v4.pdf, page 20 (« R1 », ajouté en v4 le 08/12).
**Appareil** : PC uniquement. Le nouveau code vaut aussi sur le téléphone.
**Gabarit** : PC · page de travail ; fenêtres : PC · fenêtre de dialogue (composants.md).
**MVP** : inclus (décision du 07/12, `docs/02-cadrage/mvp-priorisation.md`).

## Accès (décision du 07/12)
Bouton-icône engrenage dans le bandeau, à gauche de l'interrupteur de thème, nom accessible « Réglages », 48 × 48 px. Sur R1, il est marqué comme page active (trait jaune dessous, `aria-current`) et aucun lien du menu n'est actif. Le menu garde ses 6 liens.

## Contenu, de haut en bas
1. En-tête PC (icône « Réglages » active). Titre de page « Réglages » (titre de niveau 1).
2. Section « Code d'accès » (titre de niveau 2) :
   - « Le code sert à déverrouiller l'outil sur le téléphone et sur le PC. »
   - bouton secondaire « Changer le code d'accès ».
3. Section « Email de réinitialisation » (titre de niveau 2) :
   - « Adresse utilisée par « Code oublié ? » : m•••@[domaine] » (adresse en partie masquée, comme M1) ;
   - bouton secondaire « Modifier l'email ».
   - En attente de confirmation : « En attente de confirmation : n•••@[domaine]. L'adresse actuelle reste active jusque-là. » ; boutons texte « Renvoyer le lien » et « Annuler le changement ».
4. Section « Temps de saisie du soir » (titre de niveau 2 ; historique des soirées, décision du 07/12) :
   - « Avant l'outil : [durée mesurée] par soirée » (chronométrage de départ, roadmap ; tant qu'il n'est pas saisi : « Avant l'outil : pas encore mesuré. ») ;
   - tableau « Date », « Lignes saisies », « Temps de saisie », « Actions », une ligne par soirée, la plus récente en haut ; 3 soirées affichées (décision du 07/12), puis bouton texte « Afficher les soirées précédentes » ;
   - « Supprimer » sur chaque soirée (bouton texte, nom accessible « Supprimer la soirée du [date] » ; décision du 07/12) → fenêtre « Supprimer cette soirée ? » ;
   - sans soirée mesurée : « Aucune soirée mesurée pour l'instant. »
   Le temps est mesuré comme décrit dans la fiche D4.

5. Section « Demandes sans réponse » (titre de niveau 2 ; indicateur de l'objectif 2, décision du 07/12), sous l'historique (la page défile) :
   - « Demandes restées « À traiter » depuis plus de [délai à définir] : [n] » ;
   - « Avant l'outil : [nombre mesuré] » (point de départ à compter à la main avant la mise en service, roadmap) ;
   - « Compté chaque jour, pour suivre l'objectif « ne plus laisser de demande sans réponse ». » ;
   - pas de lien vers la liste : R1 est sur le PC et la liste des demandes (T1) n'existe que sur le téléphone (Q7) ; seul le nombre est affiché (décision du 07/12).

6. Section « Temps de contrôle des relevés » (indicateur de l'objectif 3, décision du 07/12), après « Demandes sans réponse » :
   - « Avant l'outil : [durée mesurée] par mois » (une demi-journée aujourd'hui, `docs/02-cadrage/objectifs.md` ; à chronométrer avant la mise en service) ;
   - tableau « Mois », « Relevés contrôlés », « Temps de contrôle » ; mesure décrite dans la fiche C1.

Les boutons de section sont secondaires : la page n'a pas d'action principale unique ; le bouton principal (jaune) n'apparaît que dans les fenêtres.

À l'ouverture, le focus va sur le titre « Réglages » ; depuis D4, sur le titre « Temps de saisie du soir ».

## Fenêtre « Changer le code d'accès » (décision du 07/12)
- Champs masqués (un point par chiffre, jamais en clair) : « Code actuel », « Nouveau code d'accès », « Confirmer le code ».
- Boutons : « Annuler » (secondaire), « Enregistrer le nouveau code » (principal).
- Erreurs (modèle de M1, message sous le champ, annoncé, focus sur le champ) :
  - « Code actuel : code incorrect, réessayez. » ; après [n] codes faux (à définir), même attente que M1 : « Trop d'essais. Réessayez dans [durée]. »
  - « Nouveau code d'accès : [n] chiffres attendus. » (nombre à définir)
  - « Confirmer le code : les deux codes sont différents, recommencez. »
- Après l'enregistrement : la fenêtre se ferme ; message ✓ dans la section « Code d'accès changé. Il vaut aussi sur le téléphone. » ; le focus revient sur « Changer le code d'accès ».

## Fenêtre « Modifier l'email » (décision du 07/12)
- Champs : « Code actuel » (masqué), « Nouvel email ».
- Boutons : « Annuler » (secondaire), « Envoyer le lien de confirmation » (principal).
- Erreurs : « Code actuel : code incorrect, réessayez. » ; « Nouvel email : vérifiez l'adresse. » (même texte que M3b).
- Après l'envoi : la fenêtre se ferme ; message ✓ « Lien envoyé à n•••@[domaine]. Ouvrez-le pour confirmer la nouvelle adresse. » ; la section passe « En attente de confirmation ». L'ancienne adresse reste celle de « Code oublié ? » jusqu'à la confirmation ; le lien est valable 30 minutes (décision du 07/12) ; passé ce délai, « Renvoyer le lien ».
- Lien ouvert : la nouvelle adresse remplace l'ancienne ; message ✓ « Email de réinitialisation modifié. » au prochain affichage de R1.

## Fenêtre « Supprimer cette soirée ? » (décision du 07/12)
- Rappel : « Soirée du [date] · [n] lignes saisies · [durée] »
- Conséquence : « Cette action est définitive : la soirée ne comptera plus dans le suivi du temps de saisie. »
- Boutons : « Annuler » (secondaire, focus à l'ouverture), « Supprimer la soirée » (bouton de suppression, décision du 04/12).
- Après : message ✓ « Soirée du [date] supprimée. » sous le tableau, annoncé ; le focus va sur « Supprimer » de la soirée suivante, ou sur le titre de la section s'il n'en reste plus.
- Les lignes de commande de cette soirée ne sont pas touchées : seul le temps mesuré est supprimé.

## Hors connexion
Les changements de code et d'email ont besoin du réseau : les deux boutons de section sont inactifs, avec la raison « Connexion nécessaire pour modifier ces réglages. » ; encart « Hors connexion » en haut ; l'historique reste lisible, sans « Supprimer » (« — »).

## États à maquetter
- Réglages : les trois sections, historique avec des soirées.
- Fenêtre « Changer le code d'accès » : erreur « Confirmer le code : les deux codes sont différents, recommencez. ».
- Fenêtre « Modifier l'email ».
- Email en attente de confirmation (message après l'envoi).
- Historique vide et point de départ pas encore mesuré.
- Hors connexion.
- Thème sombre.
- Fenêtre « Supprimer cette soirée ? ».
- Bas de page : sections « Demandes sans réponse » et « Temps de contrôle des relevés ».

## Desktop et mobile
- Desktop : page de travail, sections l'une sous l'autre, largeur de lecture limitée.
- Mobile : sans objet (le code se change sur le PC ; « Code oublié ? » reste disponible sur le téléphone, M1).

## Composants (voir composants.md)
En-tête PC, Bouton-icône (Réglages), Titre, Bouton secondaire, Bouton texte, Tableau de données (historique), Fenêtre de dialogue (PC), Bouton de suppression, Champ de formulaire (code masqué, email), Bouton principal, Message de champ, Message d'écran, Encart « Hors connexion ».

## Questions ouvertes
- Délai au-delà duquel une demande compte comme « sans réponse » : à définir avec Marc.

## Données
Code d'accès (donnée de sécurité, jamais affichée), adresse email de Marc (masquée), temps de saisie par soirée : données personnelles de Marc (checklists/rgpd.md) ; durées de conservation à définir. Données fictives (« m•••@[domaine] », « [date] », « [n] », « [durée] »).
