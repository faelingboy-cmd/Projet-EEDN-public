# Écran M1 : déverrouiller l'application

**Objectif** : protéger les commandes et les prix des garages, données jugées confidentielles, sans ralentir Marc pendant ses visites (Déc. 5 ; NC §5).
**Parcours** : ouverture de l'application → **M1 Déverrouiller** → M2 Accueil (téléphone) ou D1 Récapitulatif du soir (PC, Déc. 4). « Code oublié ? » → lien envoyé par email → choisir un nouveau code → M2 ou D1.
**Wireframe** : docs/04-conception/wireframes/wireframes-objectif-1-v4.pdf, page 5 (« M1 », = N1 et P1). Exemples de focus : page 4 (« F »).
**Appareil** : téléphone (M1 = N1) et PC (P1) : même écran, même règles.
**Gabarit** : Téléphone · déverrouillage ; PC · déverrouillage (composants.md).

## Mode de déverrouillage (décision du 07/12)
- Téléphone : empreinte, avec le code d'accès en secours (« Utiliser le code »).
- PC : code d'accès seul (clavier, touche Entrée).
- Code d'accès à chiffres ; nombre de chiffres : à définir.
- À confirmer avec Marc : son téléphone a-t-il un lecteur d'empreinte, et veut-il l'utiliser ?

## Contenu, de haut en bas (téléphone, saisie du code)
1. Interrupteur de thème en haut à droite (le bandeau reste sans titre ni bouton retour avant le déverrouillage)
2. Nom de l'outil : « [nom de l'outil] » (à définir)
3. Libellé « Code d'accès », puis le champ : un point par chiffre saisi, jamais le code en clair (checklist RGPD, question 6)
4. Message d'erreur sous le champ, si besoin
5. Pavé numérique (chiffres 0 à 9, « Effacer ») ; touches d'au moins `zone-tactile-min` (48 × 48 px)
6. Bouton principal « Déverrouiller »
7. Bouton texte « Code oublié ? »
8. Bouton texte « Utiliser l'empreinte » (téléphone, si l'empreinte est activée)

Aucune donnée métier n'est visible avant le déverrouillage (ni prix, ni garage, ni compteur).

## États à maquetter
- Empreinte (ouverture sur le téléphone) : invite du téléphone « Posez votre doigt sur le lecteur » au-dessus de l'écran ; bouton texte « Utiliser le code ».
- Saisie du code : champ avec les points, pavé numérique, « Déverrouiller ».
- Code faux : « ⚠ Code d'accès : code incorrect, réessayez. » sous le champ, bordure `bordure-erreur` ; le champ se vide, le focus y revient, le message est annoncé (modèle « [Nom du champ] : [ce qu'il faut faire]. »).
- Trop d'essais : après [n] codes faux d'affilée (à définir), message d'écran « ⚠ Trop d'essais. Réessayez dans [durée]. » ; pavé et « Déverrouiller » inactifs pendant l'attente ; le délai s'allonge à chaque nouvelle série (valeurs à définir) ; « Code oublié ? » reste disponible (décision du 07/12).
- Code oublié, lien envoyé : message d'écran « ✓ Un lien pour choisir un nouveau code a été envoyé à [email]. » ; l'adresse est en partie masquée (« m•••@[domaine] »).
- Code oublié, hors connexion : « ⚠ Connexion nécessaire pour recevoir le lien. Réessayez quand le réseau revient. »
- Nouveau code (après le lien) : « Nouveau code d'accès », « Confirmer le code » ; erreur « Confirmer le code : les deux codes sont différents, recommencez. » ; bouton « Enregistrer le code ».
- Focus : sur le champ, sur une touche du pavé, sur « Déverrouiller » (sur PC, focus dans le champ à l'ouverture).
- Thème sombre : valeurs sombres de `style-guide.md` (section 3).
- PC (P1) : « Outil du commercial » en haut, panneau centré, champ code saisi au clavier, « Déverrouiller » ou Entrée ; pas de menu avant le déverrouillage ; pas d'empreinte.

Les textes « Code d'accès : code incorrect, réessayez. », « Trop d'essais… », « Code oublié ? » et les écrans de réinitialisation ne sont pas dans les wireframes v3 : à reporter dans la prochaine version.

## Desktop et mobile
- Desktop (P1) : panneau centré, largeur réduite ; saisie au clavier ; tout le parcours faisable au clavier.
- Mobile : une colonne ; pavé numérique en bas, à portée de pouce ; « Déverrouiller » en pleine largeur.

## Composants (voir composants.md)
Panneau de déverrouillage (champ code, message d'erreur, pavé numérique, bouton principal), Bouton texte, Message, Interrupteur de thème.

## Questions ouvertes
- Nombre de chiffres du code, nombre d'essais avant attente, durées d'attente : à définir.
- Empreinte : lecteur présent sur le téléphone de Marc, et son accord : à confirmer avec Marc.
- Verrouillage automatique après une période sans utilisation : à définir.

## Données
- Code d'accès : donnée de sécurité, jamais affichée en clair, jamais envoyée par email.
- Adresse email de Marc : nouvelle donnée personnelle, nécessaire à la réinitialisation du code (décision du 07/12) ; enregistrée à l'installation, modifiable sur le PC dans R1 « Réglages » (décision du 07/12) ; durée de conservation à définir (checklists/rgpd.md).
- Empreinte : gérée par le téléphone ; l'outil ne la reçoit ni ne la stocke (à vérifier au choix de l'outil technique).
- Données fictives dans les maquettes (« [nom de l'outil] », « m•••@[domaine] »).
