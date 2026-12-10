# Écran T2 : détail d'une demande de prix

**Objectif** : relire une demande, contacter le garagiste (appel ou email, hors de l'outil), puis enregistrer la réponse ou corriger la demande (US03, tunnel 2).
**Parcours** : T1 Liste → [une demande] → **T2 Détail** → [Enregistrer la réponse] → T3 ; [Compléter ou modifier] → T4 ; [Ajouter les coordonnées du garage] → M3b en mode « Compléter le garage » → T2. Retour « ← » → T1.
**Wireframe** : docs/04-conception/wireframes/wireframes-objectif-2-v4.pdf, page 11 (« T2 », cas A et cas B).
**Appareil** : téléphone uniquement (Q7).
**Gabarit** : Téléphone · fiche (composants.md : Fiche demande).

## Contenu, de haut en bas
1. En-tête mobile : « ← » (« Retour »), titre « Demande · Garage A », interrupteur de thème.
2. « Demandée le [date] · statut « À traiter » » (ou « Répondue », « Non disponible ») + étiquettes « URGENT », « À COMPLÉTER » (« À compléter » est une étiquette, pas un statut ; correction du 07/12).
3. Paires libellé / valeur : Garage, Référence (« Non renseignée » si vide), Quantité (« — » si non précisée, décision du 07/12 en N4), Note.
4. Boutons de contact (secondaires, pleine largeur) :
   - « Appeler le garage » : ouvre l'application Téléphone avec le numéro ; nom accessible « Appeler le garage (ouvre l'application Téléphone) » (annotations 1 et 5) ;
   - « Écrire un email » : ouvre la messagerie du téléphone avec l'adresse du garage et l'objet prérempli « Demande de prix · Réf. [réf.] », ou « Demande de prix » sans référence (décision du 07/12, annotation 6 tranchée) ; Marc écrit et envoie lui-même, aucun envoi automatique ; nom accessible « Écrire un email (ouvre la messagerie) ».
5. Bouton principal « Enregistrer la réponse » (vers T3) et bouton secondaire « Compléter ou modifier » (vers T4), en bas.

## Cas B : coordonnées absentes (décision du 07/12)
- Les boutons sans coordonnée sont inactifs, lisibles, et disent pourquoi : « Appeler · numéro non renseigné », « Écrire un email · email non renseigné » (annotation 3).
- Bouton texte « Ajouter les coordonnées du garage » : ouvre le formulaire de M3b en mode « Compléter le garage » (titre « Compléter le garage », nom gardé, téléphone et email à ajouter, bouton « Enregistrer les coordonnées »), puis revient sur T2 avec les boutons actifs et le message ✓ « Coordonnées ajoutées. », annoncé.
- Sur le téléphone, on ajoute seulement : la correction et l'effacement des coordonnées restent sur le PC (G1, décision du 07/12).

Aucun prix n'est affiché. À l'ouverture, le focus va sur le titre de l'en-tête.

## Demande « Répondue » ou « Non disponible » (décision du 07/12)
Ouverte depuis les onglets « Répondues » ou « Non disponibles » de T1 : statut écrit, bloc « Réponse donnée » (« Pièce disponible · [prix] € » ou « Pièce non disponible », « Répondue le [date] »), boutons de contact, et un seul bouton en bas : « Remettre à traiter » (secondaire). Après : la demande revient dans « À traiter » avec le message ✓ « Demande remise à traiter. » ; la réponse précédente reste visible jusqu'à la nouvelle réponse.

## États à maquetter
- Cas A : coordonnées renseignées, demande urgente.
- Cas B : coordonnées absentes, boutons inactifs, lien d'ajout.
- Sans référence (« À compléter »).
- Hors connexion : appel et email restent possibles (applications du téléphone) ; encart en haut.
- Focus : « Appeler le garage », « Compléter ou modifier ».
- Thème sombre.
- Demande répondue, avec « Remettre à traiter ».
Le formulaire « Compléter le garage » est la variante de M3b décrite ci-dessus (même composant, maquette de M3b).

## Desktop et mobile
- Desktop : sans objet.
- Mobile : boutons pleine largeur d'au moins 52 px ; actions principales en bas.

## Composants (voir composants.md)
En-tête mobile, Fiche demande (paires libellé / valeur), Étiquette, Bouton secondaire (contact, inactif avec raison), Bouton texte, Bouton principal, Message, Encart « Hors connexion ».

## Questions ouvertes
- Aucune.

## Données
Coordonnées du garage (téléphone, email : à vérifier si ce sont celles d'une personne ; checklists/rgpd.md) : utilisées seulement pour appeler ou écrire depuis T2. Données fictives (« Garage A », « Réf. 0000 », « [n] », note d'exemple).
