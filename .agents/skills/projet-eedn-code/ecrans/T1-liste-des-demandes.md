# Écran T1 : liste des demandes de prix

**Objectif** : quand Marc a un moment, voir les demandes de prix à traiter, les plus urgentes et les plus anciennes d'abord, et en ouvrir une (US03, tunnel 2).
**Parcours** : N2 Accueil (= M2) → [Voir les demandes] → **T1 Liste des demandes** → [une demande] → T2 Détail → T3 Enregistrer la réponse → retour à T1. Quand plus rien n'est à traiter : T5 (état de T1). Retour « ← » → N2.
**Wireframe** : docs/04-conception/wireframes/wireframes-objectif-2-v4.pdf, page 10 (« T1 »).
**Appareil** : téléphone uniquement (Q7 : tout se fait sur le téléphone).
**Gabarit** : Téléphone · liste (composants.md).

## Contenu, de haut en bas
1. En-tête mobile : « ← » (« Retour »), titre « Demandes de prix », interrupteur de thème.
2. Onglets par statut (annotation 1) : « À traiter ([n]) », « Répondues », « Non disponibles ». Libellés jamais abrégés ; si les onglets ne tiennent pas, la barre défile. Onglet actif : texte en gras, trait de 4 px en `couleur-texte` dessous, annoncé (« sélectionné »). Le trait n'est pas jaune : sur le fond clair, le jaune ne serait pas assez contrasté (style-guide.md, le jaune ne sert pas de couleur de trait sur fond clair).
3. Liste de lignes de demande ; chaque ligne entière est tactile (annotation 6) :
   - garage (en gras) + étiquettes « URGENT » (fond jaune) et « À COMPLÉTER » (bordure en pointillés) ;
   - « Réf. 0000 · qté [n] », ou « Sans référence · qté [n] » ; une quantité non précisée s'affiche « — » (décision du 07/12, N4) ;
   - « Demandée le [date] » (annotation 4 ; la relance automatique est hors MVP) ;
   - « › ».

## Ordre (décision du 07/12)
- Onglet « À traiter » : urgentes d'abord, puis les autres ; dans chaque groupe, **de la plus ancienne à la plus récente** (annotation 5 tranchée).
- Onglets « Répondues » et « Non disponibles » : de la plus récente à la plus ancienne, avec « Répondue le [date] » ou « Marquée non disponible le [date] » (décision du 07/12 : c'est un historique, la dernière réponse est la plus utile).

## États
- À traiter, avec des demandes urgentes et à compléter.
- Onglet « Répondues ».
- Onglet vide : « Aucune demande répondue. » / « Aucune demande non disponible. », annoncé.
- Plus rien à traiter dans « À traiter » : T5.
- Hors connexion : encart ; la liste vient du téléphone.
- Focus : sur un onglet, sur une ligne entière.
- Thème sombre.

À l'ouverture, le focus va sur l'onglet actif. Aucun prix n'est affiché dans la liste.

## Desktop et mobile
- Desktop : sans objet.
- Mobile : lignes pleine largeur d'au moins 48 px ; barre d'onglets qui défile si besoin.

## Composants (voir composants.md)
En-tête mobile, Onglet, Liste des demandes, Ligne de demande, Étiquette (URGENT, À COMPLÉTER), Message, Encart « Hors connexion ».

## Questions ouvertes
- Aucune.

## Données
Demandes (garage, référence, quantité, urgence, date, statut). Données fictives (« Garage A » à « Garage D », « Réf. 0000 », « [n] », « [date] »).
